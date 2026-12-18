// The hall itself: a many-sided room under a dome, with an arch in every side.
// One side per room, one for the next room (roped off), one for the way in; any left over are blind arches.
import { K, at } from './plan.js';
import { lin, mul, mix, ramp, smooth, clamp } from './geo.js';
import { dim, gain, stain, C, AH, SP, SLAB, UP, CLAY, GLOSS, bayM, span, outline, archWall, archFill, tunnel, archivolt, strip } from './kit.js';
import { drawPlaque, INK } from './tex.js';

export const EDGE = 0.78;      // how bright the hall's floor is where it meets a passage
// downstairs there is no daylight: the stone is a shade darker and warmer
const LOW = { stone: dim(lin('#dcc8a2'), 0.8), trim: dim(lin('#e6d4ae'), 0.82) };
const STEPS_DOWN = 14;         // steps in a flight of stairs

export function buildHall(plan, Z, sheets) {
  const { N, R, r0, fw, Rc, H, step } = plan;
  const hall = Z('hall');
  const S = plan.low ? LOW.stone : C.stone, T = plan.low ? LOW.trim : C.trim;
  const vr = y => ramp([[0, 0.72], [0.3, 0.8], [1.2, 0.92], [2.6, 1], [H - 0.6, 0.97], [H, 0.86]], y);
  const ao = x => 1 - 0.14 * smooth((Math.abs(x) - (fw - 0.7)) / 0.7);
  const stoneAt = (x, y) => dim(S, vr(y) * ao(x));
  const pw = clamp(1.9 * Math.pow(R / 6.2, 0.8), 1.9, 2 * fw - 1.0), ph = pw * 150 / 682, py = (4.52 + H) / 2;
  const d0 = R - 0.035;

  // a strip of stone floor down the middle of a bay, from da to db
  const floorStrip = (zone, b, da, db, shade) => {
    const rows = span(da, db, 0.9).map(d => [-AH, 0, AH].map(x => { const p = at(b.psi, x, 0, d); return { p, uv: [p[0] / SLAB, p[2] / SLAB], c: dim(C.white, shade(d)) }; }));
    zone.geo('stone').net(rows, { face: UP });
  };

  for (const b of plan.bays) {
    const M = bayM(b.psi), w = b.wing, zone = w ? Z(w.id) : hall;
    archWall(hall.geo('wall', M), { d: R, x0: -fw, x1: fw, y1: H, face: 1, col: stoneAt });
    archivolt(hall.geo('wall', M), { d: R, w: 0.2, proud: 0.035, face: 1, col: (x, y) => dim(T, 0.9 + 0.1 * smooth(y / 4.4)) });
    for (const a of [-fw, AH + 0.2]) strip(hall.geo('wall', M), [a, 0, -R], [1, 0, 0], fw - AH - 0.2, [0, 0, 1], 0, 0.3, 0.04, dim(S, 0.74), dim(S, 0.92));

    if (b.kind === 'wing') {
      // the passage into a room is painted the room's own color
      const ink = lin(w.color), len = r0 - R;
      tunnel(zone.geo('wall', M), { d0, d1: r0 + 0.035, col: (d, x, y) => dim(ink, (0.7 + 0.2 * Math.abs(2 * (d - R) / len - 1)) * (0.82 + 0.18 * smooth(y / 2.2))) });
      floorStrip(zone, b, R, r0, d => EDGE - 0.07 * Math.sin(Math.PI * (d - R) / len));
    } else if (b.kind === 'niche') {
      tunnel(hall.geo('wall', M), { d0, d1: R + 0.4, col: (d, x, y) => dim(S, 0.74 * vr(y)), every: 0.4 });
      archFill(hall.geo('wall', M), { d: R + 0.4, face: 1, col: (x, y) => dim(S, 0.8 * vr(y) * (1 - 0.1 * smooth((Math.abs(x) - 0.8) / 0.6))) });
      floorStrip(hall, b, R, R + 0.4, () => EDGE - 0.1);
    } else if (b.kind === 'link') {
      passage(plan, b, hall, Z, M, floorStrip);
    } else if (b.kind === 'rope') {
      // the next room: its passage runs back into the dark, behind a rope
      const deep = 3.4, fade = d => smooth((d - R) / deep);
      tunnel(hall.geo('wall', M), { d0, d1: R + deep, col: (d, x, y) => mix(dim(C.stone, 0.72 * vr(y)), mul(C.dark, 0.6), fade(d)) });
      archFill(hall.geo('flat', M), { d: R + deep, face: 1, col: () => mul(C.dark, 0.5) });
      floorStrip(hall, b, R, R + deep, d => EDGE * (1 - 0.82 * fade(d)));
      const rope = plan.revealRope ? Z('rope:barrier') : hall, zs = -(R - 0.5);
      for (const sx of [-1.15, 1.15]) {
        rope.geo('gloss', M).lathe([[0.15, 0], [0.15, 0.022], [0.12, 0.04], [0.036, 0.062], [0.022, 0.1], [0.022, 0.9], [0.04, 0.915], [0.047, 0.95], [0.03, 0.985], [0.001, 0.995]], 12, { x: sx, z: zs, c: mul(C.brass, GLOSS) });
        patchUnder(rope, at(b.psi, sx, 0, R - 0.5), 0.3, 0.7);
      }
      const pts = [];
      for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([-1.15 + 2.3 * t, 0.93 - 0.22 * (1 - (2 * t - 1) * (2 * t - 1)), zs]); }
      rope.geo('clay', M).tube(pts, 0.021, 7, mul(C.rope, CLAY));
    } else {
      // the way in: a longer passage, daylight in the doors at its far end
      const de = R + K.vest, t = d => (d - R) / K.vest;
      tunnel(hall.geo('wall', M), { d0, d1: de, col: (d, x, y) => dim(C.trim, (0.74 + 0.22 * t(d) * t(d)) * (0.84 + 0.16 * smooth(y / 2.2))) });
      floorStrip(hall, b, R, de, d => EDGE - 0.08 * Math.sin(Math.PI * t(d)) + 0.1 * t(d) * t(d));
      doors(hall, Z, M, de);
    }

    // the room's name on a board over its arch
    const name = w ? w.x.name : b.kind === 'rope' ? 'Coming soon' : b.kind === 'entry' ? 'Way out' : b.kind === 'link' ? b.link.name : null;
    if (name) {
      const [u0, v0, u1, v1] = sheets.plaque.add(drawPlaque(name, w ? w.color : b.kind === 'rope' ? '#6d7486' : INK, w && w.font));
      const z = -(R - 0.05), o = 0.045, zb = -(R - 0.014);
      const sign = b.kind === 'rope' && plan.revealRope ? Z('rope:sign') : hall;
      sign.geo('plaque', M).quad([-pw / 2, py - ph / 2, z], [pw / 2, py - ph / 2, z], [pw / 2, py + ph / 2, z], [-pw / 2, py + ph / 2, z],
        { uv: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], c: dim(C.white, 0.97), face: [0, 0, 1] });
      sign.geo('flat', M).quad([-pw / 2 + o, py - ph / 2 - o, zb], [pw / 2 + o, py - ph / 2 - o, zb], [pw / 2 + o, py + ph / 2 - o, zb], [-pw / 2 + o, py + ph / 2 - o, zb], { c: C.navy, face: [0, 0, 1] });
    }
  }

  // a column in every corner
  const hS = H - 0.34;
  for (let m = 0; m < N; m++) {
    const th = (m + 0.5) * step, cx = -Math.sin(th) * (Rc - 0.1), cz = -Math.cos(th) * (Rc - 0.1), tc = Math.PI / 2 - th;
    hall.geo('flat').lathe([
      [[0.37, 0], [0.37, 0.3], [0.33, 0.32]],
      [[0.33, 0.32], [0.348, 0.37], [0.33, 0.42], [0.29, 0.46], [0.27, 0.5]],
      [[0.265, 0.5], [0.262, hS * 0.4], [0.24, hS]],
      [[0.24, hS], [0.266, hS + 0.03], [0.25, hS + 0.07], [0.3, hS + 0.2], [0.35, hS + 0.26]],
      [[0.36, hS + 0.26], [0.36, H]]
    ], 14, { x: cx, z: cz, a0: tc - 2.05, a1: tc + 2.05, c: (k, pt, a) => dim(T, (0.76 + 0.24 * Math.cos(a - tc)) * vr(pt[1])) });
  }

  // round the top of the wall: architrave, frieze, cornice; then the dome and its round skylight
  const kc = 1 / Math.cos(Math.PI / N), a0 = -Math.PI / 2 - step / 2, ring = { a0, a1: a0 + Math.PI * 2, sx: kc, sz: kc, flip: true };
  const shade = [0.76, 0.95, 0.82, 0.92, 0.74, 1];
  hall.geo('flat').lathe([
    [[R, H], [R - 0.05, H]],
    [[R - 0.05, H], [R - 0.05, H + 0.2]],
    [[R - 0.05, H + 0.2], [R - 0.02, H + 0.2]],
    [[R - 0.02, H + 0.2], [R - 0.02, H + 0.48]],
    [[R - 0.02, H + 0.48], [R - 0.36, H + 0.5]],
    [[R - 0.36, H + 0.5], [R - 0.36, H + 0.58], [R - 0.44, H + 0.7], [R - 0.46, H + 0.8]]
  ], N, { ...ring, c: (k, pt, a, part) => dim(T, shade[part] * (part === 5 ? 0.92 + 0.08 * k / 3 : 1)) });

  // downstairs the dome is shallow, and a lamp behind glass stands in for the skylight
  const Rb = R - 0.14, Ro = R * K.oculusK, rise = R * K.domeK * (plan.low ? 0.5 : 1), y0 = H + K.corniceH;
  const P = th => [Ro + (Rb - Ro) * Math.cos(th), y0 + rise * Math.sin(th)];
  const facet = r => 2 * r * Math.tan(Math.PI / N), slope = th => Math.hypot((Rb - Ro) * Math.sin(th), rise * Math.cos(th));
  const nc = Math.max(3, Math.round(facet(Rb) / 1.05));
  const rows = [0.09];
  for (let i = 0; i < 5; i++) { const th = rows[rows.length - 1], nx = th + facet(P(th)[0]) / nc / slope(th); if (nx > 1.34) break; rows.push(nx); }
  const th2 = rows[rows.length - 1], cof = [], cv = [];
  rows.forEach((th, i) => { cof.push(P(th)); cv.push(i); if (i < rows.length - 1) { cof.push(P((th + rows[i + 1]) / 2)); cv.push(i + 0.5); } });
  const top = [0, 0.3, 0.6, 0.85, 1].map(t => P(th2 + (Math.PI / 2 - th2) * t));
  hall.geo('dome').lathe([[P(0), P(0.045), P(0.09)], cof, top], N, {
    ...ring,
    uv: (k, j, part) => (part === 1 ? [j * nc, cv[k]] : [0.04, 0.04]),
    c: (k, pt) => { const t = clamp((pt[1] - y0) / rise, 0, 1); return plan.low ? mul(C.warm, Math.pow(ramp([[0, 0.7], [0.5, 0.78], [1, 0.9]], t), 2.2)) : mul(mix(C.warm, C.cool, smooth(t)), Math.pow(ramp([[0, 1], [0.12, 0.9], [0.55, 0.92], [1, 1]], t), 2.2)); }
  });
  const yT = y0 + rise;
  hall.geo('flat').lathe([[Ro, yT], [Ro, yT + 0.12], [Ro - 0.06, yT + 0.12], [Ro - 0.06, yT + 0.4]], N, { ...ring, c: (k) => dim(T, [0.78, 0.86, 0.7, 0.98][k]) });
  const gl = hall.geo('glow'), rg = (Ro - 0.06) * kc, pane = (Ro - 0.06) / 1.5;
  for (let j = 0; j < N; j++) {
    const a = a0 + j * step, b = a + step, pa = [Math.cos(a) * rg, yT + 0.4, Math.sin(a) * rg], pb = [Math.cos(b) * rg, yT + 0.4, Math.sin(b) * rg];
    gl.tri([0, yT + 0.4, 0], pa, pb, { c: plan.low ? dim(lin('#ffd9a0'), 0.95) : C.white, uv: [[0.5, 0.5], [pa[0] / pane + 0.5, pa[2] / pane + 0.5], [pb[0] / pane + 0.5, pb[2] / pane + 0.5]], face: [0, -1, 0] });
  }

  // the floor: polished stone, brightest under the skylight
  const edge = [];
  for (let q = 0; q < N; q++) for (const lx of [fw, AH, 0, -AH]) edge.push(at(q * step, lx, 0, R));
  edge.push(edge[0]);
  const fs = [0, 0.18, 0.4, 0.62, 0.8, 0.92, 1], lightAt = f => (plan.low ? ramp([[0, 0.94], [0.4, 0.9], [0.8, 0.84], [1, EDGE]], f) : ramp([[0, 1.05], [0.4, 1], [0.8, 0.9], [1, EDGE]], f));
  hall.geo('stone').net(fs.map(f => edge.map(p => ({ p: [p[0] * f, 0, p[2] * f], uv: [p[0] * f / SLAB, p[2] * f / SLAB], c: dim(C.white, lightAt(f)) }))), { face: UP });

  // set into it: a band round the edge, a ring in the middle, and a star with one ray for every arch, each in its room's color
  const sh = hall.geo('shade'), y = 0.002;
  const pol = (r, a) => [-Math.sin(a) * r, y, -Math.cos(a) * r];
  for (let q = 0; q < N; q++) {
    const a = (q - 0.5) * step, b = (q + 0.5) * step, c = stain('#5b4a3a', 0.55);
    sh.quad(pol(0.80 * R * kc, a), pol(0.835 * R * kc, a), pol(0.835 * R * kc, b), pol(0.80 * R * kc, b), { c, face: UP });
  }
  for (let j = 0; j < 40; j++) {
    const a = j / 40 * Math.PI * 2, b = (j + 1) / 40 * Math.PI * 2, c = stain('#1c2a4a', 0.6);
    sh.quad(pol(0.128 * R, a), pol(0.158 * R, a), pol(0.158 * R, b), pol(0.128 * R, b), { c, face: UP });
  }
  for (const b of plan.bays) {
    const hex = b.wing ? b.wing.color : b.kind === 'rope' ? '#6d7486' : b.kind === 'entry' || b.kind === 'link' ? '#1c2a4a' : '#a89878';
    const k = b.wing ? 0.72 : 0.5, rw = 0.36 * R, wd = rw * Math.tan(Math.PI / N) * 0.5;
    const tip0 = pol(0.19 * R, b.psi), tip1 = pol(0.765 * R, b.psi), c = at(b.psi, 0, y, rw), L = at(b.psi, -wd, y, rw), Rr = at(b.psi, wd, y, rw);
    sh.tri(tip0, L, c, { c: stain(hex, k), face: UP }); sh.tri(L, tip1, c, { c: stain(hex, k), face: UP });
    sh.tri(tip0, c, Rr, { c: stain(hex, k, 0.86), face: UP }); sh.tri(c, tip1, Rr, { c: stain(hex, k, 0.86), face: UP });
  }
}

// The way to another hall. Each hall draws its own part: level for a wing; for the stairs the upper hall draws the flight
// (a pace of landing, the steps, a pace at the bottom) and the lower hall a level passage up to its foot.
function passage(plan, b, hall, Z, M, floorStrip) {
  const { R } = plan, own = b.link.own, d0 = R - 0.035, d1 = R + own;
  const lit = y => 0.84 + 0.16 * smooth(y / 2.2);
  if (b.link.kind !== 'stairs' || plan.sub) {
    const T = plan.low ? LOW.trim : C.trim;
    tunnel(hall.geo('wall', M), { d0, d1, col: (d, x, y) => dim(T, 0.8 * lit(y)) });
    floorStrip(hall, b, R, d1, d => EDGE - 0.08 * smooth((d - R) / own));
    return;
  }
  // the stairs: nothing of them is copied under the floor
  const zone = Z('stairs'); zone.notwin = true;
  const n = STEPS_DOWN, h = K.drop / n, t = K.stairRun / n, top = R + K.stairLand, foot = top + K.stairRun;
  const down = d => smooth((d - top) / K.stairRun), tone = d => mix(C.trim, LOW.trim, down(d)), stone = d => mix(C.stone, LOW.stone, down(d));
  // the walls and the arched roof go down with the steps, their foot always just under the tread
  const lift = d => -K.drop * clamp((d - top + t) / K.stairRun, 0, 1);
  tunnel(zone.geo('wall', M), { d0, d1, ds: [d0, top - t, ...span(top, foot - t, 0.75), d1], lift, col: (d, x, y) => dim(tone(d), 0.8 * lit(y)) });
  const g = zone.geo('flat', M), q = (da, ya, db, yb, ca, cb, face) => g.quad([-AH, ya, -da], [AH, ya, -da], [AH, yb, -db], [-AH, yb, -db], { c: [ca, ca, cb, cb], face });
  q(R, 0, top, 0, dim(C.stone, EDGE), dim(C.stone, 0.84), UP);
  for (let k = 0; k < n; k++) {
    const da = top + k * t, c = stone(da);
    q(da, -k * h, da, -(k + 1) * h, dim(c, 0.5), dim(c, 0.58), [0, 0, -1]);          // the riser
    q(da, -(k + 1) * h, da + t, -(k + 1) * h, dim(c, 0.66), dim(c, 0.86), UP);       // the tread, lightest at its nose
  }
  q(foot, -K.drop, d1, -K.drop, dim(LOW.stone, 0.8), dim(LOW.stone, 0.74), UP);
  // under the landing: dark, so the polished floor of the hall shows nothing odd where the arch is copied
  g.quad([-AH, -(SP + AH), -(R + 0.04)], [AH, -(SP + AH), -(R + 0.04)], [AH, -0.004, -(R + 0.04)], [-AH, -0.004, -(R + 0.04)], { c: mul(C.dark, 0.5), face: [0, 0, 1] });
  // a brass rail down each wall
  for (const sx of [-1, 1]) {
    const pts = [top - 0.5, top, ...span(top + t, foot, 0.9), foot + 0.4].map(d => [sx * (AH - 0.07), 0.95 - K.drop * clamp((d - top) / K.stairRun, 0, 1), -d]);
    zone.geo('gloss', M).tube(pts, 0.022, 7, mul(C.brass, GLOSS));
  }
}

// a little shade on the floor under something standing on it
function patchUnder(zone, p, r, k) {
  const g = zone.geo('shade');
  for (let j = 0; j < 12; j++) {
    const a = j / 12 * Math.PI * 2, b = (j + 1) / 12 * Math.PI * 2;
    g.tri([p[0], 0.003, p[2]], [p[0] + Math.cos(a) * r, 0.003, p[2] + Math.sin(a) * r], [p[0] + Math.cos(b) * r, 0.003, p[2] + Math.sin(b) * r], { c: [gain(k), gain(1), gain(1)], face: UP });
  }
}

// what the doors look out on: a pale sky, a line of trees, lawns and a stone path running away from the step
function outside(zone, M, de) {
  const g = zone.geo('flat', M), top = SP + AH, hz = 1.5;
  const sky = [lin('#f3f6f4'), lin('#cfe3ee'), lin('#9fc6e2')];
  archFill(g, { d: de, face: 1, col: (x, y) => { const t = clamp((y - hz) / (top - hz), 0, 1); return t < 0.4 ? mix(sky[0], sky[1], t / 0.4) : mix(sky[1], sky[2], (t - 0.4) / 0.6); } });
  const lay = (k) => -(de - 0.007 * k);
  const quad = (k, a, b, c, d, col) => g.quad([a[0], a[1], lay(k)], [b[0], b[1], lay(k)], [c[0], c[1], lay(k)], [d[0], d[1], lay(k)], { c: col, face: [0, 0, 1] });
  const disc = (k, x, y, rx, ry, col) => {
    for (let j = 0; j < 14; j++) {
      const a = j / 14 * Math.PI * 2, b = (j + 1) / 14 * Math.PI * 2;
      g.tri([x, y, lay(k)], [x + Math.cos(a) * rx, y + Math.sin(a) * ry, lay(k)], [x + Math.cos(b) * rx, y + Math.sin(b) * ry, lay(k)], { c: col, face: [0, 0, 1] });
    }
  };
  const w = AH - 0.02, far = lin('#7f9a7c'), near = lin('#5f8460'), lawnA = lin('#8fb277'), lawnB = lin('#a9c68c'), path = lin('#efe6d2'), edge = lin('#d9cdb4');
  // far trees, soft and pale, then nearer ones; all kept under the spring of the arch
  for (const [x, y, rx, ry] of [[-1.05, 1.78, 0.42, 0.34], [-0.45, 1.86, 0.36, 0.4], [0.2, 1.8, 0.4, 0.33], [0.85, 1.9, 0.38, 0.42], [1.25, 1.76, 0.3, 0.3]]) if (Math.abs(x) + rx < w + 0.25) disc(1, clamp(x, -w + rx * 0.7, w - rx * 0.7), y, rx, ry, far);
  quad(1, [-w, hz], [w, hz], [w, hz + 0.2], [-w, hz + 0.2], far);
  for (const [x, y, rx, ry] of [[-0.95, 1.92, 0.3, 0.42], [1.0, 1.98, 0.32, 0.46]]) { const cx = clamp(x, -w + rx, w - rx); disc(2, cx, y, rx, ry, near); quad(2, [cx - 0.035, hz - 0.02], [cx + 0.035, hz - 0.02], [cx + 0.035, y - ry + 0.1], [cx - 0.035, y - ry + 0.1], lin('#5a4a3a')); }
  // the lawns, lighter towards the door, and the path narrowing to the trees
  quad(1, [-w, 0.7], [w, 0.7], [w, hz], [-w, hz], lawnA);
  quad(1, [-w, 0], [w, 0], [w, 0.7], [-w, 0.7], lawnB);
  quad(2, [-0.95, 0], [0.95, 0], [0.16, hz], [-0.16, hz], edge);
  quad(3, [-0.85, 0], [0.85, 0], [0.13, hz], [-0.13, hz], path);
}

// the doors at the end of the way in: the garden outside seen through their glass, behind dark blue woodwork
// the two doors are built apart from the wall (zones door:L and door:R), so they can be swung open on the way out
function doors(zone, Z, M, de) {
  outside(zone, M, de);
  const g = zone.geo('flat', M), z = -(de - 0.035), navy = dim(C.navy, 1), lite = dim(C.navy, 1.25);
  const rect = (x0, y0, x1, y1, c = navy) => g.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], { c, face: [0, 0, 1] });
  rect(-AH, 0, -AH + 0.1, SP); rect(AH - 0.1, 0, AH, SP);              // the frame
  rect(-AH + 0.1, 2.56, AH - 0.1, 2.7);                                // the bar over the doors
  for (const s of [-1, 1]) {
    const leaf = Z('door:' + (s < 0 ? 'L' : 'R')), lg = leaf.geo('flat', M);
    const rect = (x0, y0, x1, y1, c = navy) => lg.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], { c, face: [0, 0, 1] });
    const xa = s < 0 ? -AH + 0.1 : 0.07, xb = s < 0 ? -0.07 : AH - 0.1;
    rect(s < 0 ? -0.07 : 0, 0, s < 0 ? 0 : 0.07, 2.56);                // where the two doors meet: half on each
    rect(xa, 0, xb, 0.98);                                             // each door's solid lower half
    rect(xa + 0.1, 0.14, xb - 0.1, 0.84, lite);
    rect(xa, 0.98, xa + 0.09, 2.56); rect(xb - 0.09, 0.98, xb, 2.56); rect(xa, 2.44, xb, 2.56);
    rect((xa + xb) / 2 - 0.016, 0.98, (xa + xb) / 2 + 0.016, 2.44); rect(xa, 1.7, xb, 1.732);
    leaf.geo('gloss', M).tube([[s * 0.13, 1.02, z + 0.02], [s * 0.13, 1.04, z + 0.06], [s * 0.13, 1.3, z + 0.06], [s * 0.13, 1.32, z + 0.02]], 0.014, 6, mul(C.brass, GLOSS));
  }
  // the fanlight: a rim round the arch and three spokes
  const outer = outline(0).filter(p => p[1] >= SP), inner = outer.map(([x, y]) => { const l = Math.hypot(x, y - SP) || 1; return [x - x / l * 0.09, y - (y - SP) / l * 0.09]; });
  g.net([outer.map(([x, y]) => ({ p: [x, y, z], c: navy })), inner.map(([x, y]) => ({ p: [x, y, z], c: navy }))], { face: [0, 0, 1] });
  for (const a of [Math.PI / 4, Math.PI / 2, Math.PI * 3 / 4]) {
    const dx = Math.cos(a), dy = Math.sin(a), nx = -dy * 0.016, ny = dx * 0.016, r = AH - 0.05;
    g.quad([nx, 2.7 + ny, z], [dx * r + nx, 2.7 + dy * r + ny * 0 + ny, z], [dx * r - nx, 2.7 + dy * r - ny, z], [-nx, 2.7 - ny, z], { c: navy, face: [0, 0, 1] });
  }
  rect(-AH + 0.1, 2.7, AH - 0.1, 2.73);
}
