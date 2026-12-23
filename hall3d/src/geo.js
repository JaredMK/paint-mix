// A small geometry builder: quads, grids, arches, lathes, tubes, mouldings.
// Everything the hall is made of is pushed through here and comes out as a few merged meshes.
import * as THREE from 'three';

const s2l = v => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
// '#rrggbb' (as drawn on screen) -> linear [r, g, b], the space vertex colors live in
export const lin = hex => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [s2l(((n >> 16) & 255) / 255), s2l(((n >> 8) & 255) / 255), s2l((n & 255) / 255)];
};
export const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
// a table of [x, value] pairs read with straight lines between them
export const ramp = (table, x) => {
  if (x <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) {
    if (x <= table[i][0]) {
      const [x0, v0] = table[i - 1], [x1, v1] = table[i];
      return v0 + (v1 - v0) * ((x - x0) / (x1 - x0 || 1));
    }
  }
  return table[table.length - 1][1];
};
// a seeded random number source (the same hall every time for the same data)
export const rng = seed => {
  let a = (seed >>> 0) || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const hash = str => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const V = { sub, cross, dot, norm, add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], scale: (a, k) => [a[0] * k, a[1] * k, a[2] * k] };

const WHITE = [1, 1, 1];
const _v = new THREE.Vector3();

export class Geo {
  constructor() {
    // points, normals, uvs and colors in typed arrays that double as they fill (the museum has a million of these numbers,
    // and plain arrays had to be copied over once more in build()). Only the first `verts` are in use.
    this.verts = 0; this.I = [];
    this.P = new Float32Array(192); this.N = new Float32Array(192); this.C = new Float32Array(192); this.U = new Float32Array(128);
    this.m = null; this.nm = null;
  }
  get empty() { return this.I.length === 0; }
  room(n) {
    const need = this.verts + n;
    let cap = this.P.length / 3;
    if (need <= cap) return;
    while (cap < need) cap *= 2;
    for (const [k, size] of [['P', 3], ['N', 3], ['C', 3], ['U', 2]]) { const a = new Float32Array(cap * size); a.set(this[k]); this[k] = a; }
  }
  // points made before (people.js), added as they are
  append({ P, N, U, C, I }) {
    const at = this.verts, n = P.length / 3;
    this.room(n);
    this.P.set(P, at * 3); this.N.set(N, at * 3); this.C.set(C, at * 3); this.U.set(U, at * 2);
    for (let i = 0; i < I.length; i++) this.I.push(I[i] + at);
    this.verts += n;
    return this;
  }
  // every vertex added from now on goes through this matrix (null: none)
  xf(m) {
    this.m = m || null;
    this.nm = m ? new THREE.Matrix3().getNormalMatrix(m) : null;
    return this;
  }
  vert(p, n, uv, c) {
    let x = p[0], y = p[1], z = p[2], nx = n[0], ny = n[1], nz = n[2];
    if (this.m) {
      _v.set(x, y, z).applyMatrix4(this.m); x = _v.x; y = _v.y; z = _v.z;
      _v.set(nx, ny, nz).applyMatrix3(this.nm).normalize(); nx = _v.x; ny = _v.y; nz = _v.z;
    }
    const v = this.verts, i = v * 3, { P, N, C, U } = v * 3 < this.P.length ? this : (this.room(1), this);
    P[i] = x; P[i + 1] = y; P[i + 2] = z;
    N[i] = nx; N[i + 1] = ny; N[i + 2] = nz;
    C[i] = c[0]; C[i + 1] = c[1]; C[i + 2] = c[2];
    U[v * 2] = uv[0]; U[v * 2 + 1] = uv[1];
    return this.verts++;
  }
  // four corners in order round the face; `face` says which way the front must look (it flips the winding if needed)
  quad(a, b, c, d, o = {}) {
    let n = norm(cross(sub(b, a), sub(d, a)));
    let pts = [a, b, c, d];
    let uv = o.uv || [[0, 0], [1, 0], [1, 1], [0, 1]];
    let col = o.c ? (typeof o.c[0] === 'number' ? [o.c, o.c, o.c, o.c] : o.c) : [WHITE, WHITE, WHITE, WHITE];
    if (o.face && dot(n, o.face) < 0) {
      pts = [a, d, c, b]; uv = [uv[0], uv[3], uv[2], uv[1]]; col = [col[0], col[3], col[2], col[1]];
      n = [-n[0], -n[1], -n[2]];
    }
    const ns = o.n || [n, n, n, n];
    const nn = typeof ns[0] === 'number' ? [ns, ns, ns, ns] : (o.face && pts[1] === d ? [ns[0], ns[3], ns[2], ns[1]] : ns);
    const i0 = this.vert(pts[0], nn[0], uv[0], col[0]);
    const i1 = this.vert(pts[1], nn[1], uv[1], col[1]);
    const i2 = this.vert(pts[2], nn[2], uv[2], col[2]);
    const i3 = this.vert(pts[3], nn[3], uv[3], col[3]);
    this.I.push(i0, i1, i2, i0, i2, i3);
    return this;
  }
  tri(a, b, c, o = {}) {
    let n = norm(cross(sub(b, a), sub(c, a)));
    let pts = [a, b, c];
    let col = o.c ? (typeof o.c[0] === 'number' ? [o.c, o.c, o.c] : o.c) : [WHITE, WHITE, WHITE];
    let uv = o.uv || [[0, 0], [1, 0], [0, 1]];
    if (o.face && dot(n, o.face) < 0) { pts = [a, c, b]; col = [col[0], col[2], col[1]]; uv = [uv[0], uv[2], uv[1]]; n = [-n[0], -n[1], -n[2]]; }
    const i0 = this.vert(pts[0], n, uv[0], col[0]), i1 = this.vert(pts[1], n, uv[1], col[1]), i2 = this.vert(pts[2], n, uv[2], col[2]);
    this.I.push(i0, i1, i2);
    return this;
  }
  // a flat sheet: origin o, unit directions U and V, breakpoints us and vs (metres along each),
  // fn(u, v) -> { c, uv } gives each corner its color (shared corners, so shading runs smoothly)
  grid(o, Ud, Vd, us, vs, fn, face) {
    let n = norm(cross(Ud, Vd));
    let flip = false;
    if (face && dot(n, face) < 0) { flip = true; n = [-n[0], -n[1], -n[2]]; }
    const idx = [];
    for (let j = 0; j < vs.length; j++) {
      const row = [];
      for (let i = 0; i < us.length; i++) {
        const u = us[i], v = vs[j];
        const p = [o[0] + Ud[0] * u + Vd[0] * v, o[1] + Ud[1] * u + Vd[1] * v, o[2] + Ud[2] * u + Vd[2] * v];
        const r = fn(u, v, p);
        row.push(this.vert(p, n, r.uv || [u, v], r.c || WHITE));
      }
      idx.push(row);
    }
    for (let j = 0; j < vs.length - 1; j++) {
      for (let i = 0; i < us.length - 1; i++) {
        const a = idx[j][i], b = idx[j][i + 1], c = idx[j + 1][i + 1], d = idx[j + 1][i];
        if (flip) this.I.push(a, c, b, a, d, c); else this.I.push(a, b, c, a, c, d);
      }
    }
    return this;
  }
  // a sheet of points that need not lie flat: rows[j][i] = { p, uv, c }.
  // `face` is roughly where the front of its first cell should look (it settles which way round the whole sheet goes).
  net(rows, o = {}) {
    const nj = rows.length, ni = rows[0].length, Ns = [];
    for (let j = 0; j < nj; j++) {
      const row = [];
      for (let i = 0; i < ni; i++) {
        const a = rows[j][Math.max(0, i - 1)].p, b = rows[j][Math.min(ni - 1, i + 1)].p;
        const c = rows[Math.max(0, j - 1)][i].p, d = rows[Math.min(nj - 1, j + 1)][i].p;
        const n = cross(sub(b, a), sub(d, c)), l = Math.hypot(n[0], n[1], n[2]);
        row.push(l > 1e-12 ? [n[0] / l, n[1] / l, n[2] / l] : [0, 1, 0]);
      }
      Ns.push(row);
    }
    let flip = false;
    if (o.face) {
      // the first cell that is not squashed to nothing says which way round the sheet was given
      find: for (let j = 0; j < nj - 1; j++) for (let i = 0; i < ni - 1; i++) {
        const n0 = cross(sub(rows[j][i + 1].p, rows[j][i].p), sub(rows[j + 1][i].p, rows[j][i].p));
        if (Math.hypot(n0[0], n0[1], n0[2]) > 1e-9) { flip = dot(n0, o.face) < 0; break find; }
      }
    }
    const idx = rows.map((row, j) => row.map((r, i) => {
      const n = Ns[j][i];
      return this.vert(r.p, flip ? [-n[0], -n[1], -n[2]] : n, r.uv || [0, 0], r.c || WHITE);
    }));
    for (let j = 0; j < nj - 1; j++) {
      for (let i = 0; i < ni - 1; i++) {
        const a = idx[j][i], b = idx[j][i + 1], c = idx[j + 1][i + 1], d = idx[j + 1][i];
        if (flip) this.I.push(a, c, b, a, d, c); else this.I.push(a, b, c, a, c, d);
      }
    }
    return this;
  }
  box(min, max, c = WHITE, skip = '') {
    const [x0, y0, z0] = min, [x1, y1, z1] = max;
    const f = (a, b, cc, d, face, k) => { if (!skip.includes(k)) this.quad(a, b, cc, d, { c: typeof c === 'function' ? c(face) : c, face }); };
    f([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], 'f');
    f([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], 'b');
    f([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], 'l');
    f([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], 'r');
    f([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], 't');
    f([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], 'u');
    return this;
  }
  // turn a profile ([[radius, y], ...] bottom to top) round the y axis; `parts` may hold several profiles (a new one = a sharp edge).
  // o: x, y, z (where), sx, sz (squash), a0, a1 (how far round), c (a color, or fn(k, point, angle, part)),
  //    uv (fn(k, j, part) -> [u, v]), flip (seen from inside)
  lathe(parts, seg, o = {}) {
    const cx = o.x || 0, cy = o.y || 0, cz = o.z || 0, sx = o.sx || 1, sz = o.sz || 1;
    const a0 = o.a0 || 0, a1 = o.a1 === undefined ? Math.PI * 2 : o.a1;
    const colOf = typeof o.c === 'function' ? o.c : () => o.c || WHITE;
    const f = o.flip ? -1 : 1;
    const turn = [];
    for (let j = 0; j <= seg; j++) { const th = a0 + (a1 - a0) * (j / seg); turn.push([th, Math.cos(th), Math.sin(th)]); }
    if (typeof parts[0][0] === 'number') parts = [parts];
    parts.forEach((prof, pi) => {
      const rings = [];
      for (let k = 0; k < prof.length; k++) {
        const p0 = prof[Math.max(0, k - 1)], p1 = prof[Math.min(prof.length - 1, k + 1)];
        let tr = p1[0] - p0[0], ty = p1[1] - p0[1];
        const tl = Math.hypot(tr, ty) || 1; tr /= tl; ty /= tl;
        const nr = ty * f, ny = -tr * f;
        const ring = [];
        for (let j = 0; j <= seg; j++) {
          const [th, cs, sn] = turn[j];
          const p = [cx + prof[k][0] * cs * sx, cy + prof[k][1], cz + prof[k][0] * sn * sz];
          const n = norm([nr * cs / sx, ny, nr * sn / sz]);
          ring.push(this.vert(p, n, o.uv ? o.uv(k, j, pi) : [j / seg, k / (prof.length - 1)], colOf(k, prof[k], th, pi)));
        }
        rings.push(ring);
      }
      for (let k = 0; k < prof.length - 1; k++) {
        for (let j = 0; j < seg; j++) {
          const a = rings[k][j], b = rings[k][j + 1], c = rings[k + 1][j + 1], d = rings[k + 1][j];
          if (o.flip) this.I.push(a, b, c, a, c, d); else this.I.push(a, c, b, a, d, c);
        }
      }
    });
    return this;
  }
  // an ellipsoid (rx, ry, rz) at c; `cut` keeps only the part above a height (for hair caps)
  ball(c, rx, ry, rz, seg, rings, col = WHITE, lo = -1, hi = 1) {
    const prof = [];
    for (let k = 0; k <= rings; k++) {
      const t = lo + (hi - lo) * (k / rings), ang = Math.asin(clamp(t, -1, 1));
      prof.push([Math.cos(ang), Math.sin(ang) * ry]);
    }
    return this.lathe(prof, seg, { x: c[0], y: c[1], z: c[2], sx: rx, sz: rz, c: col });
  }
  // a round tube along a list of points
  tube(pts, r, seg, col = WHITE, caps = false) {
    const rings = [], where = [];
    let up = [0, 1, 0];
    for (let i = 0; i < pts.length; i++) {
      const t = norm(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]));
      if (Math.abs(dot(t, up)) > 0.95) up = [1, 0, 0];
      const b = norm(cross(t, up)), n = norm(cross(b, t));
      up = n;
      const rr = typeof r === 'function' ? r(i / (pts.length - 1)) : r;
      const ring = [], spots = [];
      for (let j = 0; j <= seg; j++) {
        const th = (j / seg) * Math.PI * 2, cs = Math.cos(th), sn = Math.sin(th);
        const nn = [n[0] * cs + b[0] * sn, n[1] * cs + b[1] * sn, n[2] * cs + b[2] * sn];
        const p = [pts[i][0] + nn[0] * rr, pts[i][1] + nn[1] * rr, pts[i][2] + nn[2] * rr];
        spots.push(p);
        ring.push(this.vert(p, nn, [j / seg, i / (pts.length - 1)], typeof col === 'function' ? col(i / (pts.length - 1)) : col));
      }
      rings.push(ring); where.push(spots);
    }
    for (let i = 0; i < pts.length - 1; i++) {
      for (let j = 0; j < seg; j++) {
        const a = rings[i][j], b = rings[i][j + 1], c = rings[i + 1][j + 1], d = rings[i + 1][j];
        this.I.push(a, b, c, a, c, d);
      }
    }
    if (caps) {
      for (const [i, s] of [[0, -1], [pts.length - 1, 1]]) {
        const t = norm(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]));
        const n = [t[0] * s, t[1] * s, t[2] * s];
        const c0 = this.vert(pts[i], n, [0.5, 0.5], typeof col === 'function' ? col(i ? 1 : 0) : col);
        // (the ring's own points as given, not read back from the buffer: those have been through the matrix already)
        for (let j = 0; j < seg; j++) {
          const a = this.vert(where[i][j], n, [0, 0], typeof col === 'function' ? col(i ? 1 : 0) : col);
          const b = this.vert(where[i][j + 1], n, [0, 0], typeof col === 'function' ? col(i ? 1 : 0) : col);
          if (s > 0) this.I.push(c0, a, b); else this.I.push(c0, b, a);
        }
      }
    }
    return this;
  }
  // a picture-frame moulding round a w x h opening: profile = [[out, depth], ...] from the sight edge outwards
  // (origin o, right Rd, up Ud, out-of-wall Nd)
  frame(o, Rd, Ud, Nd, w, h, profile, col = WHITE) {
    const at = (x, y, z) => [o[0] + Rd[0] * x + Ud[0] * y + Nd[0] * z, o[1] + Rd[1] * x + Ud[1] * y + Nd[1] * z, o[2] + Rd[2] * x + Ud[2] * y + Nd[2] * z];
    const dir = (x, y, z) => norm([Rd[0] * x + Ud[0] * y + Nd[0] * z, Rd[1] * x + Ud[1] * y + Nd[1] * z, Rd[2] * x + Ud[2] * y + Nd[2] * z]);
    for (let k = 0; k < profile.length - 1; k++) {
      const [o0, z0] = profile[k], [o1, z1] = profile[k + 1];
      const x0 = w / 2 + o0, y0 = h / 2 + o0, x1 = w / 2 + o1, y1 = h / 2 + o1;
      // the slope of this strip of moulding: outward amount vs depth
      const dx = o1 - o0, dz = z1 - z0, l = Math.hypot(dx, dz) || 1;
      const no = -dz / l, nz = dx / l;   // normal in (outward, depth) space, turned to face the room
      const sgn = nz < 0 || (nz === 0 && no < 0 && dz > 0) ? 1 : 1;
      const c = typeof col === 'function' ? col(k) : col;
      // top, right, bottom, left
      this.quad(at(-x0, y0, z0), at(x0, y0, z0), at(x1, y1, z1), at(-x1, y1, z1), { c, n: dir(0, no * sgn, nz * sgn), face: dir(0, no, nz) });
      this.quad(at(x0, y0, z0), at(x0, -y0, z0), at(x1, -y1, z1), at(x1, y1, z1), { c, n: dir(no * sgn, 0, nz * sgn), face: dir(no, 0, nz) });
      this.quad(at(x0, -y0, z0), at(-x0, -y0, z0), at(-x1, -y1, z1), at(x1, -y1, z1), { c, n: dir(0, -no * sgn, nz * sgn), face: dir(0, -no, nz) });
      this.quad(at(-x0, -y0, z0), at(-x0, y0, z0), at(-x1, y1, z1), at(-x1, -y1, z1), { c, n: dir(-no * sgn, 0, nz * sgn), face: dir(-no, 0, nz) });
    }
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.P.slice(0, this.verts * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.N.slice(0, this.verts * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(this.U.slice(0, this.verts * 2), 2));
    g.setAttribute('color', new THREE.BufferAttribute(this.C.slice(0, this.verts * 3), 3));
    g.setIndex(this.verts > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}
