// What the hall's builders share: the colors, the arch every opening is cut to, and a few ways to lay wall.
import * as THREE from 'three';
import { K } from './plan.js';
import { Geo, lin, mul } from './geo.js';

// a color made `f` times as bright as seen on screen (colors are kept linear)
export const dim = (c, f) => mul(c, Math.pow(Math.max(0, f), 2.2));
const s2l = v => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
// the color of a patch of light or shade: what is behind it is multiplied by this much, as seen on screen
export const gain = (r, g = r, b = r) => [s2l(Math.max(0, r)), s2l(Math.max(0, g)), s2l(Math.max(0, b))];

export const TILE = 1.7;     // metres of wall to one repeat of the plaster
export const SLAB = 3.0;     // metres of stone floor to one repeat (2 x 2 slabs)
export const UP = [0, 1, 0];
// the two lit balls (tex.js) are darker than white, so colors drawn with them are lifted by this much
export const CLAY = 2.0, GLOSS = 3.0;
export const C = {
  stone: lin('#eadfc8'), trim: lin('#f4ecd8'), navy: lin('#1c2a4a'), parch: lin('#f2e6cc'), white: [1, 1, 1],
  brass: lin('#d0a650'), rope: lin('#8f1d2c'), soon: lin('#6d7486'), warm: lin('#fff0d2'), cool: lin('#eef2f6'), dark: lin('#17130f')
};
// The oak finishes share one herringbone texture. Keep their color and scale the same in galleries and wings.
const woodTone = { walnut: [0.5, 0.36, 0.3], bleach: [1.3, 1.24, 1.12] };
export function floorSurface(id) {
  const wood = !id || id === 'walnut' || id === 'bleach';
  const repeat = { stone: SLAB, check: 1.8, terrazzo: 1.1, parquet: 1.4 }[id] || 1.8;
  const tone = woodTone[id] || C.white;
  return {
    material: wood ? 'oak' : id,
    uv: wood ? (x, z) => [(x + z) * 0.7071 / repeat, (z - x) * 0.7071 / repeat] : (x, z) => [x / repeat, z / repeat],
    tone
  };
}
export const AH = K.archW / 2, SP = K.spring, STEPS = 16;
export const LEG = [0, 0.3, 1.1, 2.0, SP];          // heights every arch's upright sides are cut at, so neighbours meet point for point
export const bayM = psi => new THREE.Matrix4().makeRotationY(psi);

// one part of the building: its geometry, sorted by the material it is drawn with
export class Zone {
  constructor(name) { this.name = name; this.g = {}; }
  geo(bucket, m = null) { const g = this.g[bucket] || (this.g[bucket] = new Geo()); return g.xf(m); }
}

// a..b in steps of about `every`, both ends exact
export const span = (a, b, every) => {
  const n = Math.max(1, Math.round(Math.abs(b - a) / every)), out = [];
  for (let i = 0; i < n; i++) out.push(a + (b - a) * i / n);
  out.push(b);
  return out;
};
// the arch's outline from the left foot up and over to the right foot, `grow` wider all round
export const outline = (grow = 0) => {
  const pts = [];
  for (const y of LEG) pts.push([-(AH + grow), y]);
  for (let k = 1; k < STEPS; k++) { const a = Math.PI - k / STEPS * Math.PI; pts.push([Math.cos(a) * (AH + grow), SP + Math.sin(a) * (AH + grow)]); }
  for (let i = LEG.length - 1; i >= 0; i--) pts.push([AH + grow, LEG[i]]);
  return pts;
};

// All of these work in a bay's own frame: x to the right, y up, -z out from the hall's middle (so a point is [x, y, -dist]).

// a wall across a bay at distance d, from x0 to x1 and up to y1, with the arch cut out of its middle.
// face: 1 if it is seen from the hall's side, -1 from the far side. col(x, y) -> color
export function archWall(g, o) {
  const { d, x0, x1, y1, col } = o, z = -d, face = [0, 0, o.face];
  const pt = (x, y) => ({ p: [x, y, z], uv: o.uv ? o.uv(x, y) : [x / TILE, y / TILE], c: col(x, y) });
  const ts = [0, 0.34, 0.67, 1];
  const ys = [...LEG, ...ts.slice(1).map(t => SP + t * (y1 - SP))];
  for (const [a, b] of [[x0, -AH], [AH, x1]]) {
    if (Math.abs(b - a) < 1e-6) continue;
    const xs = span(a, b, 0.7);
    g.net(ys.map(y => xs.map(x => pt(x, y))), { face });
  }
  const rows = ts.map(t => {
    const row = [];
    for (let k = 0; k <= STEPS; k++) {
      const a = Math.PI - k / STEPS * Math.PI, x = Math.cos(a) * AH, ya = SP + Math.sin(a) * AH;
      row.push(pt(x, ya + t * (y1 - ya)));
    }
    return row;
  });
  g.net(rows, { face });
}
// the arch filled in: a wall the shape of the opening, at distance d
export function archFill(g, o) {
  const { d, col } = o, ts = LEG.map(y => y / SP);
  const uv = o.uv || ((x, y) => [x / TILE, y / TILE]);
  const rows = ts.map(t => {
    const row = [];
    for (let k = 0; k <= STEPS; k++) {
      const a = Math.PI - k / STEPS * Math.PI, x = Math.cos(a) * AH, top = SP + Math.sin(a) * AH;
      row.push({ p: [x, t * top, -d], uv: uv(x, t * top), c: col(x, t * top) });
    }
    return row;
  });
  g.net(rows, { face: [0, 0, o.face] });
}
// the inside of an arched passage from d0 to d1. col(d, x, y) -> color
// ds: the distances it is cut at (else every `every`); lift(d): how far the whole arch is raised there (a passage that goes downstairs)
export function tunnel(g, o) {
  const { d0, d1, col } = o, line = outline(0), acc = [0];
  for (let i = 1; i < line.length; i++) acc.push(acc[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const ds = o.ds || span(d0, d1, o.every || 0.8), lift = o.lift || (() => 0);
  g.net(ds.map(d => { const up = lift(d); return line.map(([x, y], i) => ({ p: [x, y + up, -d], uv: [acc[i] / TILE, d / TILE], c: col(d, x, y) })); }), { face: [1, 0, 0] });
}
// the band round an arch: `w` wide, standing `proud` of the wall at distance d
export function archivolt(g, o) {
  const { d, w, proud, col } = o, f = o.face, zf = -d + f * proud, zw = -d;
  const inner = outline(0), outer = outline(w);
  const mk = (q, z, k = 1) => q.map(([x, y]) => ({ p: [x, y, z], uv: [x / TILE, y / TILE], c: k === 1 ? col(x, y) : mul(col(x, y), k) }));
  g.net([mk(inner, zf), mk(outer, zf)], { face: [0, 0, f] });
  g.net([mk(outer, zf, 0.55), mk(outer, zw, 0.55)], { face: [-1, 0, 0] });
}
// a strip standing proud of a wall: from `o` along U for `len`, y0 to y1, out along Nn. Its face and its top.
export function strip(g, o, U, len, Nn, y0, y1, proud, c, cTop) {
  const P = (u, y, n) => [o[0] + U[0] * u + Nn[0] * n, y, o[2] + U[2] * u + Nn[2] * n];
  const cc = typeof c === 'function' ? [c(y0), c(y0), c(y1), c(y1)] : c;
  g.quad(P(0, y0, proud), P(len, y0, proud), P(len, y1, proud), P(0, y1, proud), { c: cc, uv: [[0, y0 / TILE], [len / TILE, y0 / TILE], [len / TILE, y1 / TILE], [0, y1 / TILE]], face: Nn });
  if (cTop) g.quad(P(0, y1, proud), P(len, y1, proud), P(len, y1, 0), P(0, y1, 0), { c: cTop, face: UP });
}
// a flat frame of light or shade: between an inner and an outer rectangle on a wall (centre o, right Rd, out Nd, lifted `lift` off the wall)
export function halo(g, o, Rd, Nd, lift, inner, outer, cIn, cOut) {
  const P = (x, y) => [o[0] + Rd[0] * x + Nd[0] * lift, o[1] + y, o[2] + Rd[2] * x + Nd[2] * lift];
  const [il, ib, ir, it] = inner, [ol, ob, or, ot] = outer;      // left, bottom, right, top
  const ci = typeof cIn[0] === 'number' ? { t: cIn, b: cIn } : cIn;
  const q = (a, b, c, d, ca, cb) => g.quad(a, b, c, d, { c: [ca, cb, cOut, cOut], face: Nd });
  q(P(il, it), P(ir, it), P(or, ot), P(ol, ot), ci.t, ci.t);
  q(P(ir, it), P(ir, ib), P(or, ob), P(or, ot), ci.t, ci.b);
  q(P(ir, ib), P(il, ib), P(ol, ob), P(or, ob), ci.b, ci.b);
  q(P(il, ib), P(il, it), P(ol, ot), P(ol, ob), ci.b, ci.t);
}

// '#rrggbb' as the numbers a screen shows (not linear)
export const srgb = hex => { const n = parseInt(hex.replace('#', ''), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
// a stain for the `shade` material: what is under it goes `k` of the way towards `hex`, then `f` times as bright
export const stain = (hex, k = 1, f = 1) => { const c = srgb(hex); return gain((1 + (c[0] - 1) * k) * f, (1 + (c[1] - 1) * k) * f, (1 + (c[2] - 1) * k) * f); };
// a soft round patch on the floor (for the `shade` or `light` material): `rings` = [[radius, color], ...] from the middle out
export function patch(g, x, z, y, rings, seg = 14, sx = 1, sz = 1, turn = 0) {
  const cs = Math.cos(turn), sn = Math.sin(turn);
  const P = (r, a) => { const px = Math.cos(a) * r * sx, pz = Math.sin(a) * r * sz; return [x + px * cs + pz * sn, y, z - px * sn + pz * cs]; };
  for (let k = 0; k < rings.length - 1; k++) {
    const [r0, c0] = rings[k], [r1, c1] = rings[k + 1];
    for (let j = 0; j < seg; j++) {
      const a = j / seg * Math.PI * 2, b = (j + 1) / seg * Math.PI * 2;
      if (r0 === 0) g.tri(P(0, 0), P(r1, a), P(r1, b), { c: [c0, c1, c1], face: UP });
      else g.quad(P(r0, a), P(r1, a), P(r1, b), P(r0, b), { c: [c0, c1, c1, c0], face: UP });
    }
  }
}
