// What a room is furnished with (src/decor.js), as things in the hall: every piece is built round its own middle on
// the floor, its front towards +z, and set down through a matrix. Colors are painted in as the shapes are made, as
// everywhere in the hall; a soft shadow goes on the floor under each.
import * as THREE from 'three';
import { lin, mul, clamp } from './geo.js';
import { CLAY, GLOSS, UP, patch, stain } from './kit.js';
import { addGift } from './guestGifts.js';

const cl = (hex, k = 1) => mul(lin(hex), CLAY * k);
const gs = (hex, k = 1) => mul(lin(hex), GLOSS * k);
// a box's faces: the top lit, the underside dark
const sides = (hex, k = 1, shade = cl) => f => shade(hex, k * (f[1] > 0 ? 1.12 : f[1] < 0 ? 0.4 : 0.78));
// a turned shape, a little darker towards the floor
const turned = (hex, h, k = 1, shade = cl) => (i, p) => shade(hex, k * (0.62 + 0.5 * clamp(p[1] / h, 0, 1)));
const sub = (m, x, y, z, ry = 0, rx = 0, rz = 0, s = 1) => m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s)));
const rnd = seed => { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };

const BRASS = '#c9a24a', MARBLE = '#e9e4d8', STONE = '#b9b2a4', TERRA = '#b5532a', EARTH = '#3b2a1c', IRON = '#26262a', WALNUT = '#4a2f1e', OAK = '#6b4426';
const LEAF = ['#2f6b3a', '#3f8f5a', '#5f8a2f'];

// ---- parts ----
const pot = (g, r, h, hex = TERRA, shade = cl) => {
  g.lathe([[0, 0], [r * 0.7, 0], [r * 0.78, h * 0.08], [r, h * 0.88], [r * 1.12, h * 0.9], [r * 1.12, h], [r * 0.9, h]], 14, { c: (i, p) => shade(hex, p[1] > h * 0.86 ? 1.15 : 0.55 + 0.6 * p[1] / h) });
  g.lathe([[r * 0.9, h * 0.95], [0, h * 0.95]], 14, { c: cl(EARTH) });
};
const plinth = (g, w, h, hex = MARBLE, x = 0, z = 0) => {
  const a = w / 2;
  g.box([x - a - 0.025, 0, z - a - 0.025], [x + a + 0.025, 0.07, z + a + 0.025], sides(hex, 0.92));
  g.box([x - a, 0.07, z - a], [x + a, h - 0.04, z + a], sides(hex));
  g.box([x - a - 0.02, h - 0.04, z - a - 0.02], [x + a + 0.02, h, z + a + 0.02], sides(hex, 1.05));
};
// a long leaf: a flat pointed shape out from (0, y, 0), turned `ang` round and lifted `tilt`
const leaf = (e, y, ang, tilt, len, wid, hex, k = 1, r0 = 0, x = 0, z = 0) => e.clay(sub(e.m, x, y, z, ang, 0, tilt)).ball([r0 + len / 2, 0, 0], len / 2, 0.012, wid / 2, 8, 4, cl(hex, k));
const stem = (g, pts, r, hex, k = 1, shade = cl) => g.tube(pts, r, 6, shade(hex, k), true);
const legs = (g, hw, hd, h, t, col) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box([sx * hw - t, 0, sz * hd - t], [sx * hw + t, h, sz * hd + t], col); };

// ---- the pieces: each (e) => void, e: { m, t, seed, clay(m), gloss(m), flat(m), light(m) } ----
const MODELS = {
  // side pieces: `w` long along x, their backs to -z
  bench(e) {
    const t = e.t, L = 0.7, D = 0.23, g = t.gloss ? e.gloss() : e.clay(), sh = t.gloss ? gs : cl, wood = sides(t.wood || OAK, 1, sh), top = t.top || '#1c2a4a';
    legs(g, L - 0.07, D - 0.06, 0.36, 0.035, wood);
    g.box([-L, 0.33, -D], [L, 0.39, D], wood);
    const c = e.clay();
    c.box([-L + 0.02, 0.39, -D + 0.02], [L - 0.02, t.plain ? 0.49 : 0.47, D - 0.02], f => cl(top, f[1] > 0 ? 1.25 : 0.7));
    if (t.plain) for (const k of [-1, 1]) c.box([k * 0.235 - 0.004, 0.39, -D + 0.02], [k * 0.235 + 0.004, 0.492, D - 0.02], cl(top, 0.5));
    else for (let k = -2; k <= 2; k++) c.ball([k * (L - 0.1) / 2, 0.472, 0], 0.018, 0.006, 0.018, 6, 2, cl(top, 0.55));
  },
  slab(e) {
    const g = e.clay();
    for (const s of [-1, 1]) { g.box([s * 0.46 - 0.11, 0, -0.19], [s * 0.46 + 0.11, 0.36, 0.19], sides(MARBLE, 0.9)); g.box([s * 0.46 - 0.13, 0, -0.21], [s * 0.46 + 0.13, 0.05, 0.21], sides(MARBLE, 0.85)); }
    g.box([-0.7, 0.36, -0.23], [0.7, 0.46, 0.23], sides(MARBLE, 1.05));
    g.box([-0.68, 0.33, -0.21], [0.68, 0.36, 0.21], sides(MARBLE, 0.7));
  },
  settee(e) {
    const t = e.t, top = t.top || '#7a2a3a', g = e.clay(), L = 0.75, D = 0.27, up = k => f => cl(top, k * (f[1] > 0 ? 1.2 : f[2] > 0 ? 0.95 : 0.7));
    legs(e.gloss(), L - 0.07, D - 0.06, 0.16, 0.022, gs(t.leg || WALNUT, 0.9));
    g.box([-L, 0.16, -D], [L, 0.3, D], up(0.8));
    g.box([-L + 0.1, 0.3, -D + 0.12], [L - 0.1, 0.42, D], up(1));                               // the seat
    g.box([-L, 0.3, -D], [L, 0.86, -D + 0.12], up(0.95));                                       // the back
    for (const s of [-1, 1]) g.box([s * L - (s > 0 ? 0.1 : 0), 0.3, -D + 0.12], [s * L + (s < 0 ? 0.1 : 0), 0.58, D], up(0.9));
    for (const s of [-1, 1]) g.ball([s * (L - 0.05), 0.58, 0.06], 0.055, 0.04, D - 0.07, 8, 4, cl(top, 1.1));    // rolled arms
    for (let k = -2; k <= 2; k++) for (const y of [0.56, 0.72]) g.ball([k * 0.26, y, -D + 0.122], 0.016, 0.016, 0.006, 6, 2, cl(top, 0.5));
  },
  console(e) {
    const g = e.clay(), wood = sides(WALNUT);
    legs(g, 0.58, 0.14, 0.78, 0.022, wood);
    g.box([-0.64, 0.78, -0.19], [0.64, 0.83, 0.19], wood);
    g.box([-0.6, 0.68, -0.16], [0.6, 0.78, 0.16], sides(WALNUT, 0.8));
    for (const s of [-1, 1]) e.gloss().ball([s * 0.3, 0.73, 0.165], 0.016, 0.016, 0.01, 6, 3, gs(BRASS));
    // a vase of the house blue, and two books
    e.gloss().lathe([[0, 0.83], [0.06, 0.83], [0.11, 0.93], [0.12, 1.02], [0.07, 1.14], [0.045, 1.2], [0.06, 1.24], [0.045, 1.24]], 14, { x: -0.3, c: (i, p) => gs('#2a52b8', 0.7 + 0.5 * (p[1] - 0.83)) });
    const c = e.clay(sub(e.m, 0.32, 0.83, 0.01, 0.25));
    c.box([-0.13, 0, -0.09], [0.13, 0.035, 0.09], sides('#8a2a19')); c.box([-0.11, 0.035, -0.08], [0.12, 0.065, 0.08], sides('#e6d8b8'));
    e.gloss().ball([0.32, 0.935, 0.01], 0.04, 0.04, 0.04, 10, 6, gs(BRASS));
  },
  plinths(e) {
    const g = e.clay();
    plinth(g, 0.26, 0.86, MARBLE, -0.45, 0); plinth(g, 0.26, 1.06, MARBLE, 0, -0.02); plinth(g, 0.26, 0.7, MARBLE, 0.45, 0);
    e.gloss().ball([-0.45, 0.86 + 0.11, 0], 0.11, 0.11, 0.11, 14, 8, gs('#26386a', 1.1));
    e.clay().lathe([[0.1, 1.06], [0.001, 1.36]], 14, { c: (i, p) => cl('#b23a24', 0.8 + 0.5 * (p[1] - 1.06)) });
    e.gloss(sub(e.m, 0.45, 0.7, 0, 0.6)).box([-0.08, 0, -0.08], [0.08, 0.16, 0.08], sides(BRASS, 1, gs));
  },

  // corner pieces
  bush(e) {
    const g = e.clay(), r = rnd(e.seed);
    pot(g, 0.24, 0.58);
    const blobs = [[0, 1.0, 0, 0.36], [0.14, 0.82, 0.1, 0.28], [-0.13, 0.86, -0.08, 0.27], [0.05, 1.24, -0.06, 0.24], [-0.08, 0.7, 0.14, 0.22], [0.1, 0.72, -0.15, 0.22]];
    blobs.forEach(([bx, by, bz, br], i) => g.ball([bx + (r() - 0.5) * 0.05, by, bz + (r() - 0.5) * 0.05], br, br * 0.92, br, 10, 6, cl(LEAF[(i + (e.seed & 3)) % 3], 0.55 + 0.25 * (by - 0.6) + 0.15 * r())));
  },
  fern(e) {
    const r = rnd(e.seed); pot(e.clay(), 0.2, 0.36, '#e6d8b8');
    for (let i = 0; i < 16; i++) { const a = i * 2.4 + r() * 0.4, up = 0.15 + (i % 4) * 0.28; leaf(e, 0.36, a, up, 0.46 + r() * 0.16, 0.13, LEAF[i % 3], 0.6 + 0.4 * r(), 0.02); }
  },
  palm(e) {
    const r = rnd(e.seed); pot(e.clay(), 0.22, 0.42, '#26386a');
    stem(e.clay(), [[0, 0.4, 0], [0.02, 0.8, 0.01], [-0.01, 1.2, 0], [0.01, 1.5, 0]], k => 0.04 - 0.012 * k, '#6b5a3a', 0.8);
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7 + r() * 0.3, up = 0.75 - (i % 3) * 0.38;
      leaf(e, 1.5, a, up, 0.5, 0.15, LEAF[i % 2], 0.75 + 0.3 * r(), 0);
      const cx = Math.cos(a) * Math.cos(up) * 0.48, cz = -Math.sin(a) * Math.cos(up) * 0.48, cy = 1.5 + Math.sin(up) * 0.48;
      leaf(e, cy, a, up - 0.85, 0.42, 0.13, LEAF[i % 2], 0.6 + 0.3 * r(), -0.02, cx, cz);
    }
  },
  flowers(e) {
    const r = rnd(e.seed), g = e.clay(); plinth(g, 0.3, 0.72, MARBLE);
    e.gloss().lathe([[0, 0.72], [0.07, 0.72], [0.1, 0.8], [0.09, 0.92], [0.055, 1.0], [0.07, 1.04], [0.05, 1.04]], 12, { c: (i, p) => gs('#e9ecf2', 0.8 + 0.5 * (p[1] - 0.72)) });
    const tint = ['#a8455f', '#e6d8b8', '#c9781c', '#a8455f', '#7a3f8c'];
    for (let i = 0; i < 6; i++) g.ball([(r() - 0.5) * 0.2, 1.1 + r() * 0.08, (r() - 0.5) * 0.2], 0.1, 0.07, 0.1, 8, 4, cl(LEAF[i % 3], 0.6 + 0.2 * r()));
    for (let i = 0; i < 11; i++) { const a = i * 2.4, rr = 0.05 + (i % 4) * 0.045; g.ball([Math.cos(a) * rr, 1.2 + (i % 3) * 0.055 + r() * 0.03, Math.sin(a) * rr], 0.055, 0.045, 0.055, 8, 4, cl(tint[i % tint.length], 0.9 + 0.3 * r())); }
  },
  topiary(e) {
    const g = e.clay(); pot(g, 0.22, 0.4, '#e6d8b8');
    stem(g, [[0, 0.38, 0], [0, 1.3, 0]], 0.022, '#5a4630', 0.8);
    g.ball([0, 0.78, 0], 0.24, 0.23, 0.24, 14, 8, cl(LEAF[0], 0.8)); g.ball([0, 1.3, 0], 0.17, 0.165, 0.17, 12, 7, cl(LEAF[0], 0.95));
  },
  tree(e) {
    const t = e.t, r = rnd(e.seed), g = e.clay(); pot(g, 0.26, 0.46, t.pot || TERRA);
    stem(g, [[0, 0.44, 0], [0.015, 0.8, 0], [0, 1.12, 0.01]], 0.028, '#5a4630', 0.8);
    const crown = [[0, 1.42, 0, 0.33], [0.13, 1.3, 0.08, 0.24], [-0.12, 1.32, -0.1, 0.24], [0.02, 1.62, -0.04, 0.22]];
    crown.forEach(([x, y, z, rr], i) => g.ball([x, y, z], rr, rr * 0.95, rr, 12, 7, cl(LEAF[i % 2], 0.65 + 0.3 * (y - 1.2))));
    const fr = e.gloss();
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + r(), y = 1.22 + (i % 5) * 0.1, rr = Math.sqrt(Math.max(0.01, 0.33 * 0.33 - (y - 1.42) * (y - 1.42))) * 0.98 + 0.01; fr.ball([Math.cos(a) * rr, y, Math.sin(a) * rr], 0.04, 0.04, 0.04, 8, 5, gs(t.fruit || '#e07a1c', 1.1)); }
  },
  lamp(e) {
    const g = e.gloss();
    g.lathe([[0, 0], [0.15, 0], [0.15, 0.025], [0.03, 0.05], [0.016, 0.1], [0.016, 1.34]], 12, { c: gs(BRASS, 0.9) });
    e.flat().lathe([[0.2, 1.3], [0.12, 1.62]], 16, { c: (i, p) => mul(lin('#ffe2b0'), p[1] > 1.5 ? 1.0 : 1.25) });
    e.flat().lathe([[0.12, 1.62], [0, 1.62]], 16, { c: mul(lin('#ffe2b0'), 0.9) });
    patch(e.light(), 0, 0, 0.004, [[0, [0.3, 0.24, 0.13]], [0.5, [0.14, 0.11, 0.06]], [1.25, [0, 0, 0]]], 18);
  },
  urn(e) {
    const t = e.t, sh = t.gold ? gs : cl, hex = t.gold ? '#d4a93c' : STONE, g = t.gold ? e.gloss() : e.clay();
    e.clay().box([-0.2, 0, -0.2], [0.2, 0.34, 0.2], sides(t.gold ? '#2b2d33' : STONE, 0.9));
    g.lathe([[0, 0.34], [0.13, 0.34], [0.13, 0.38], [0.06, 0.44], [0.05, 0.52], [0.17, 0.62], [0.25, 0.82], [0.26, 0.96], [0.2, 1.04], [0.17, 1.1], [0.24, 1.16], [0.24, 1.19], [0.16, 1.19]], 16, { c: (i, p) => sh(hex, 0.6 + 0.5 * p[1]) });
    for (const s of [-1, 1]) g.tube([[s * 0.24, 0.9, 0], [s * 0.33, 0.96, 0], [s * 0.33, 1.06, 0], [s * 0.2, 1.08, 0]], 0.018, 6, sh(hex, 0.95));
  },
  amphora(e) {
    const t = e.t, sh = t.gloss ? gs : cl, body = t.body || '#b5532a', band = t.band || '#23252b', g = t.gloss ? e.gloss() : e.clay();
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; stem(e.gloss(), [[Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], [Math.cos(a) * 0.12, 0.34, Math.sin(a) * 0.12]], 0.012, IRON, 0.8, gs); }
    e.gloss().tube(Array.from({ length: 13 }, (_, i) => [Math.cos(i * Math.PI / 6) * 0.125, 0.34, Math.sin(i * Math.PI / 6) * 0.125]), 0.012, 6, gs(IRON, 0.8));
    const prof = [[0.01, 0.2], [0.06, 0.26], [0.17, 0.5], [0.22, 0.72], [0.21, 0.88], [0.13, 1.0], [0.07, 1.06], [0.065, 1.2], [0.1, 1.25], [0.08, 1.25]];
    g.lathe(prof, 16, { c: (i, p) => sh(p[1] > 0.6 && p[1] < 0.75 || p[1] > 1.02 && p[1] < 1.1 ? band : body, 0.65 + 0.45 * p[1]) });
    for (const s of [-1, 1]) g.tube([[s * 0.075, 1.18, 0], [s * 0.19, 1.14, 0], [s * 0.21, 1.0, 0], [s * 0.19, 0.9, 0]], 0.016, 6, sh(body, 1));
  },
  stones(e) {
    const g = e.clay(); g.box([-0.24, 0, -0.24], [0.24, 0.1, 0.24], sides('#2b2d33'));
    [[0, 0.3, 0, 0.21, 0.2, 0.18, '#8d8a84'], [0.02, 0.62, 0.01, 0.16, 0.13, 0.15, '#b9b2a4'], [-0.01, 0.84, 0, 0.11, 0.1, 0.1, '#6f6c68'], [0.01, 1.0, 0, 0.07, 0.065, 0.07, '#d8d2c4']].forEach(([x, y, z, rx, ry, rz, hex]) => g.ball([x, y, z], rx, ry, rz, 12, 8, cl(hex, 0.9)));
  },
  globe(e) {
    const g = e.clay();
    for (let i = 0; i < 3; i++) { const a = i * 2.094; stem(g, [[Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25], [Math.cos(a) * 0.05, 0.6, Math.sin(a) * 0.05]], 0.02, WALNUT); }
    g.lathe([[0.07, 0.58], [0.07, 0.64], [0.02, 0.66], [0.02, 0.74]], 10, { c: cl(WALNUT) });
    e.gloss(sub(e.m, 0, 1.0, 0, 0, 0, 0.4)).lathe(Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 12; return [Math.cos(a) * 0.25 + 0.0001, Math.sin(a) * 0.25]; }), 20, { c: (i, p, th) => gs((Math.sin(th * 3 + p[1] * 9) + Math.sin(th * 5 - p[1] * 14 + 1)) > 0.55 ? '#7a8a4a' : '#2f5a86', 0.9) });
    e.gloss(sub(e.m, 0, 1.0, 0, 0, 0, 0.4)).tube(Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 12; return [Math.cos(a) * 0.285, Math.sin(a) * 0.285, 0]; }), 0.012, 6, gs(BRASS));
  },
  bust(e) {
    const t = e.t, hex = t.stone || MARBLE, g = e.clay(); plinth(g, 0.32, 1.0, t.base || '#d8d2c4');
    const sh = t.stone ? gs : cl, s = t.stone ? e.gloss() : g;
    s.lathe([[0.1, 1.0], [0.1, 1.04], [0.07, 1.07]], 12, { c: sh(hex, 0.85) });
    s.ball([0, 1.16, 0], 0.19, 0.11, 0.11, 14, 7, sh(hex, 0.95));                         // shoulders
    s.lathe([[0.055, 1.2], [0.05, 1.32]], 10, { c: sh(hex, 0.9) });
    s.ball([0, 1.41, 0.01], 0.085, 0.11, 0.095, 14, 9, sh(hex, 1.05));                    // the head
    s.ball([0, 1.44, -0.015], 0.09, 0.095, 0.095, 12, 6, sh(hex, 0.9), 0.1, 1);            // hair
    s.ball([0, 1.4, 0.098], 0.014, 0.03, 0.02, 6, 4, sh(hex, 1.05));                      // nose
  },
  ring(e) {
    plinth(e.clay(), 0.3, 0.66, '#2b2d33');
    const pts = Array.from({ length: 25 }, (_, i) => { const a = i * Math.PI / 12; return [Math.cos(a) * 0.27, 1.0 + Math.sin(a) * 0.27, 0]; });
    e.gloss(sub(e.m, 0, 0, 0, 0.6)).tube(pts, k => 0.05 + 0.018 * Math.sin(k * Math.PI * 2), 10, k => gs('#8a5a2a', 0.9 + 0.3 * Math.sin(k * Math.PI)));
  },

  // rugs are flat: see rug()
  // the great hall's centrepieces
  bigpalm(e) {
    const g = e.clay();
    g.lathe([[0, 0], [0.5, 0], [0.52, 0.06], [0.58, 0.56], [0.62, 0.58], [0.62, 0.66], [0.54, 0.66]], 20, { c: turned(STONE, 0.66) });
    g.lathe([[0.54, 0.62], [0, 0.62]], 20, { c: cl(EARTH) });
    const r = rnd(e.seed);
    stem(g, [[0, 0.6, 0], [0.04, 1.3, 0.02], [-0.02, 2.0, 0], [0.02, 2.6, 0]], k => 0.075 - 0.025 * k, '#6b5a3a', 0.8);
    for (let i = 0; i < 14; i++) {
      const a = i * 0.9 + r() * 0.3, up = 0.8 - (i % 4) * 0.33;
      leaf(e, 2.6, a, up, 0.85, 0.24, LEAF[i % 2], 0.75 + 0.3 * r(), 0);
      const cx = Math.cos(a) * Math.cos(up) * 0.82, cz = -Math.sin(a) * Math.cos(up) * 0.82, cy = 2.6 + Math.sin(up) * 0.82;
      leaf(e, cy, a, up - 0.8, 0.7, 0.2, LEAF[i % 2], 0.6 + 0.3 * r(), -0.03, cx, cz);
    }
    for (let i = 0; i < 9; i++) leaf(e, 0.64, i * 0.7, 0.25 + (i % 3) * 0.2, 0.42, 0.14, LEAF[(i + 1) % 3], 0.6 + 0.3 * r(), 0.1);
  },
  armillary(e) {
    const g = e.clay();
    g.lathe([[0, 0], [0.5, 0], [0.5, 0.08], [0.4, 0.12], [0.36, 0.7], [0.44, 0.76], [0.44, 0.84], [0, 0.84]], 20, { c: turned(MARBLE, 0.84) });
    e.gloss().lathe([[0.1, 0.84], [0.04, 0.9], [0.025, 1.05]], 10, { c: gs(BRASS, 0.9) });
    const circle = (rr, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = i * Math.PI * 2 / n; return [Math.cos(a) * rr, Math.sin(a) * rr, 0]; });
    [[0, 0, 0, 0.5], [Math.PI / 2, 0, 0, 0.5], [0, Math.PI / 2, 0, 0.5], [0.5, 0.4, 0.41, 0.43], [1.3, 0.4, 0.41, 0.36]].forEach(([ry, rx, rz, rr]) => e.gloss(sub(e.m, 0, 1.6, 0, ry, rx, rz)).tube(circle(rr), 0.016, 6, gs(BRASS)));
    e.gloss(sub(e.m, 0, 1.6, 0, 0, 0, 0.41)).tube([[0, -0.6, 0], [0, 0.6, 0]], 0.01, 6, gs(BRASS, 0.9), true);
    e.gloss().ball([0, 1.6, 0], 0.11, 0.11, 0.11, 14, 8, gs('#2a52b8'));
  },
  fountain(e) {
    const g = e.clay();
    g.lathe([[0, 0], [1.12, 0], [1.15, 0.05], [1.15, 0.36], [1.19, 0.4], [1.19, 0.47], [1.02, 0.47], [1.0, 0.3]], 32, { c: turned(MARBLE, 0.47) });
    e.gloss().lathe([[1.0, 0.38], [0, 0.38]], 32, { c: (i, p) => gs('#2f6f8f', p[0] > 0.5 ? 0.75 : 1.0) });
    g.lathe([[0.2, 0.3], [0.2, 0.44], [0.13, 0.5], [0.1, 0.9], [0.14, 0.98], [0.34, 1.08], [0.56, 1.2], [0.58, 1.25], [0.5, 1.25], [0.46, 1.19]], 24, { c: turned(MARBLE, 1.25) });
    e.gloss().lathe([[0.46, 1.21], [0, 1.21]], 24, { c: gs('#2f6f8f', 1.05) });
    g.lathe([[0.07, 1.19], [0.05, 1.5], [0.09, 1.54], [0.09, 1.58], [0.001, 1.72]], 12, { c: turned(MARBLE, 1.7, 1.05) });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; e.gloss().tube([[Math.cos(a) * 0.5, 1.2, Math.sin(a) * 0.5], [Math.cos(a) * 0.62, 0.95, Math.sin(a) * 0.62], [Math.cos(a) * 0.68, 0.4, Math.sin(a) * 0.68]], k => 0.012 + 0.01 * k, 5, gs('#9fc4d8', 1.1)); }
  },

  marbleurn(e) {
    const g = e.clay(), marble = turned(MARBLE, 2);
    plinth(g, 0.85, 0.24);
    g.lathe([[0.35, 0.24], [0.36, 0.29], [0.31, 0.36], [0.27, 0.4], [0.25, 0.99],
      [0.28, 1.05], [0.35, 1.1], [0.35, 1.17]], 24, { c: marble });
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8, x = Math.cos(a), z = Math.sin(a);
      g.tube([[x * 0.271, 0.42, z * 0.271], [x * 0.252, 0.99, z * 0.252]],
        0.014, 5, cl('#bdb8ac', 0.88));
    }
    g.lathe([[0, 1.17], [0.18, 1.17], [0.19, 1.25], [0.13, 1.31], [0.25, 1.4],
      [0.34, 1.56], [0.31, 1.69], [0.21, 1.79], [0.19, 1.88], [0.24, 1.94],
      [0.19, 1.94], [0.17, 1.89], [0, 1.87]], 24, { c: marble });
    for (const side of [-1, 1]) g.tube([[side * 0.2, 1.83, 0], [side * 0.38, 1.85, 0],
      [side * 0.44, 1.75, 0], [side * 0.39, 1.58, 0], [side * 0.3, 1.54, 0]],
    0.037, 8, cl(MARBLE, 1.02));
  },
  orrery(e) {
    const stone = e.clay(), metal = e.gloss(), y = 1.36;
    stone.lathe([[0, 0], [0.57, 0], [0.57, 0.09], [0.47, 0.14], [0.37, 0.21],
      [0.32, 0.95], [0.4, 1.02], [0.47, 1.06], [0.47, 1.12], [0, 1.12]],
    24, { c: turned('#30323a', 1.12, 1.3) });
    metal.lathe([[0, 1.12], [0.41, 1.12], [0.41, 1.16], [0.12, 1.16], [0.05, 1.19], [0.05, y]],
      20, { c: gs(BRASS) });
    metal.ball([0, y + 0.12, 0], 0.16, 0.16, 0.16, 20, 12, gs('#e8b745'));
    const planets = [[0.34, 0.1, -0.9, 0.047, '#be6a42'], [0.53, -0.08, 1.2, 0.062, '#3d8194'],
      [0.71, 0.15, 2.9, 0.074, '#df9673'], [0.85, -0.22, 0.36, 0.092, '#e5bd6f']];
    for (const [r, tilt, theta, size, color] of planets) {
      const orbit = e.gloss(sub(e.m, 0, y, 0, 0, tilt));
      const point = a => [r * Math.cos(a), 0, r * Math.sin(a)];
      orbit.tube(Array.from({ length: 33 }, (_, i) => point(i * Math.PI / 16)), 0.012, 5, gs(BRASS));
      orbit.tube([[0, 0, 0], point(theta)], 0.015, 6, gs('#b58736'), true);
      orbit.ball(point(theta), size, size, size, 12, 6, gs(color, 1.1));
    }
  },
  crystalobelisk(e) {
    plinth(e.clay(), 1.05, 0.5, '#262c39');
    e.gloss().lathe([[0.4, 0.5], [0.4, 0.548], [0.34, 0.57], [0, 0.57]], 24,
      { c: gs('#9f8b71') });
    const crystals = [[0, 0, 0.29, 2.38], [-0.29, 0.14, 0.13, 1.49], [0.28, -0.13, 0.14, 1.7]];
    const colors = ['#8c9cd9', '#a4dce8', '#c7edeb', '#74a5c5', '#aec4f1', '#7ca492'];
    for (const [x, z, radius, top] of crystals) {
      const g = e.gloss(), base = 0.57, shoulder = top - 0.34;
      const point = (i, y) => [x + radius * Math.cos(i * Math.PI / 3), y, z + radius * Math.sin(i * Math.PI / 3)];
      for (let i = 0; i < 6; i++) {
        const a = (i + 0.5) * Math.PI / 3, face = [Math.cos(a), 0, Math.sin(a)];
        const pale = gs(colors[i], 1.12), deep = gs(colors[(i + 3) % colors.length], 0.72);
        g.quad(point(i, base), point(i + 1, base), point(i + 1, shoulder), point(i, shoulder),
          { c: [deep, deep, pale, pale], face });
        g.tri(point(i, shoulder), point(i + 1, shoulder), [x + radius * 0.12, top, z],
          { c: gs(colors[(i + 1) % colors.length], 1.18), face });
      }
    }
  },

  // the exhibits' own pieces
  easel(e) {
    const g = e.clay(), wood = cl(OAK, 0.9);
    stem(g, [[-0.26, 0, 0.14], [-0.03, 1.72, -0.04]], 0.02, OAK, 0.9); stem(g, [[0.26, 0, 0.14], [0.03, 1.72, -0.04]], 0.02, OAK, 0.9); stem(g, [[0, 0, -0.26], [0, 1.72, -0.04]], 0.02, OAK, 0.8);
    const c = e.clay(sub(e.m, 0, 0.72, 0.1, 0, -0.13));
    c.box([-0.3, -0.03, -0.01], [0.3, 0, 0.07], () => wood);
    c.box([-0.27, 0, 0], [0.27, 0.7, 0.03], f => cl('#efe7d2', f[2] > 0 ? 1.1 : 0.6));
    const dab = e.flat(sub(e.m, 0, 0.72, 0.1, 0, -0.13));
    [[-0.12, 0.45, 0.1, '#2a52b8'], [0.07, 0.38, 0.13, '#b23a24'], [-0.02, 0.2, 0.09, '#e8b832'], [0.13, 0.55, 0.06, '#3f8f5a']].forEach(([x, y, rr, hex]) => dab.ball([x, y, 0.031], rr, rr * 0.8, 0.002, 12, 3, mul(lin(hex), 0.9)));
  },
  bonsai(e) {
    const g = e.clay(); plinth(g, 0.3, 0.7, '#3a2a22');
    g.box([-0.2, 0.7, -0.13], [0.2, 0.74, 0.13], sides('#1c2a4a', 0.8)); g.box([-0.18, 0.74, -0.11], [0.18, 0.83, 0.11], sides('#26386a')); g.box([-0.16, 0.825, -0.09], [0.16, 0.835, 0.09], () => cl(EARTH));
    stem(g, [[-0.04, 0.83, 0], [-0.08, 0.98, 0.02], [0.03, 1.1, -0.02], [0.1, 1.22, 0.02], [0.04, 1.34, 0]], k => 0.035 - 0.02 * k, '#4a3626', 0.8);
    stem(g, [[0.0, 1.06, 0], [-0.16, 1.14, 0.04]], 0.014, '#4a3626', 0.8);
    [[0.05, 1.38, 0, 0.19, 0.07], [-0.2, 1.17, 0.05, 0.14, 0.055], [0.2, 1.22, 0.02, 0.13, 0.05], [0, 1.47, -0.02, 0.11, 0.05]].forEach(([x, y, z, rr, ry], i) => g.ball([x, y, z], rr, ry, rr * 0.85, 12, 6, cl(LEAF[i % 2], 0.85)));
  },
  column(e) {
    const g = e.clay();
    g.box([-0.24, 0, -0.24], [0.24, 0.09, 0.24], sides(MARBLE, 0.9));
    g.lathe([[0.22, 0.09], [0.24, 0.13], [0.2, 0.18], [0.21, 0.21], [0.17, 0.25]], 16, { c: turned(MARBLE, 0.3, 1.1) });
    g.lathe([[0.165, 0.25], [0.15, 1.05], [0.15, 1.24]], 16, { c: (i, p, th) => cl(MARBLE, (0.7 + 0.35 * p[1]) * (Math.cos(th * 16) > 0.2 ? 1 : 0.8)) });
    g.lathe([[0.15, 1.24], [0.08, 1.3], [0, 1.26]], 16, { c: cl(MARBLE, 0.8) });
    e.clay(sub(e.m, 0.16, 0.13, 0.2, 0.5, 0, 1.4)).lathe([[0, 0], [0.13, 0], [0.13, 0.22], [0, 0.22]], 12, { c: (i, p, th) => cl(MARBLE, Math.cos(th * 16) > 0.2 ? 0.9 : 0.72) });
  },
  lilies(e) {
    const g = e.clay();
    g.lathe([[0, 0], [0.16, 0], [0.16, 0.05], [0.08, 0.1], [0.07, 0.4], [0.2, 0.5], [0.36, 0.6], [0.37, 0.64], [0.32, 0.64], [0.3, 0.6]], 20, { c: turned(STONE, 0.64) });
    e.gloss().lathe([[0.3, 0.61], [0, 0.61]], 20, { c: gs('#3f7a7a') });
    [[0.12, 0.08, 0.1], [-0.13, 0.02, 0.09], [0.0, -0.15, 0.1], [-0.02, 0.14, 0.07], [0.17, -0.1, 0.06]].forEach(([x, z, rr]) => g.lathe([[rr, 0.618], [0, 0.622]], 10, { x, z, a0: 0.5, a1: Math.PI * 2 - 0.1, c: cl(LEAF[1], 0.9) }));
    [[0.12, 0.08], [-0.13, 0.02], [0, -0.15]].forEach(([x, z], i) => { g.ball([x, 0.645, z], 0.045, 0.03, 0.045, 8, 4, cl(i === 1 ? '#f2e6cc' : '#d98aa0', 1.1)); g.ball([x, 0.665, z], 0.018, 0.018, 0.018, 6, 3, cl('#e8b832', 1.1)); });
  },
  postercol(e) {
    const g = e.clay(), inks = ['#b23a24', '#e6d8b8', '#26386a', '#e8b832', '#3f6b5a', '#e6d8b8', '#7a3f8c', '#c9781c'];
    g.lathe([[0, 0], [0.3, 0], [0.3, 0.2], [0.27, 0.24]], 18, { c: turned('#1f3d33', 0.24, 1.2) });
    g.lathe([[0.265, 0.24], [0.265, 1.5]], 24, { c: (i, p, th) => { const k = Math.floor(th / (Math.PI * 2) * 8 + 0.001) % 8, edge = (th / (Math.PI * 2) * 8) % 1; return cl(edge < 0.08 || edge > 0.92 ? '#1f3d33' : inks[k], 0.9); } });
    for (let k = 0; k < 4; k++) g.lathe([[0.267, 0.86 - 0.012], [0.267, 0.86 + 0.012]], 24, { c: cl('#1f3d33', 0.9) });
    g.lathe([[0.265, 1.5], [0.31, 1.53], [0.31, 1.58], [0.24, 1.64], [0.12, 1.8], [0.03, 1.86], [0.03, 1.94], [0.001, 1.98]], 18, { c: turned('#1f3d33', 1.98, 0.9) });
  },
  sunflowers(e) {
    const r = rnd(e.seed), g = e.clay(); plinth(g, 0.3, 0.7, '#e6d8b8');
    g.lathe([[0, 0.7], [0.08, 0.7], [0.13, 0.8], [0.13, 0.92], [0.09, 1.0], [0.1, 1.03], [0.08, 1.03]], 14, { c: (i, p) => cl(p[1] < 0.86 ? '#c9781c' : '#e8c060', 0.95) });
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + r() * 0.3, out = 0.1 + (i % 3) * 0.06, y = 1.22 + (i % 4) * 0.1, x = Math.cos(a) * out, z = Math.sin(a) * out;
      stem(g, [[x * 0.3, 1.0, z * 0.3], [x, y, z]], 0.008, LEAF[0], 0.7);
      const m = sub(e.m, x, y, z, -a + Math.PI / 2, -0.5 - r() * 0.4);
      e.clay(m).ball([0, 0, 0], 0.095, 0.095, 0.012, 12, 4, cl(i % 3 ? '#e8b832' : '#d99a1c', 1.1));
      e.clay(m).ball([0, 0, 0.012], 0.045, 0.045, 0.02, 8, 4, cl('#4a2f1e'));
    }
    for (let i = 0; i < 4; i++) leaf(e, 1.08, i * 1.6 + 0.4, 0.2, 0.2, 0.1, LEAF[0], 0.8, 0.04);
  },
  spheres(e) {
    e.clay().box([-0.3, 0, -0.3], [0.3, 0.08, 0.3], sides('#23252b'));
    const g = e.gloss();
    [[-0.06, 0.3, -0.04, 0.22], [0.16, 0.2, 0.14, 0.12], [-0.16, 0.16, 0.17, 0.08], [0.06, 0.62, -0.02, 0.11], [0.2, 0.13, -0.16, 0.05]].forEach(([x, y, z, rr], i) => g.ball([x, y, z], rr, rr, rr, 16, 10, gs(i === 3 ? '#e8c060' : '#d4a93c', 1.05)));
  },
  books(e) {
    const r = rnd(e.seed), inks = ['#8a2a19', '#26386a', '#3f6b5a', '#c9781c', '#7a3f8c', '#1c2a4a', '#b23a24', '#e6d8b8'];
    let y = 0;
    for (let i = 0; i < 9; i++) {
      const h = 0.07 + r() * 0.05, w = 0.2 - i * 0.008 + r() * 0.03, d = 0.15 - i * 0.004 + r() * 0.02, c = e.clay(sub(e.m, (r() - 0.5) * 0.04, y, (r() - 0.5) * 0.04, (r() - 0.5) * 0.9));
      c.box([-w, 0, -d], [w, h, d], sides(inks[i % inks.length]));
      c.box([-w + 0.012, 0.012, -d + 0.01], [w + 0.004, h - 0.012, d + 0.004], sides('#efe7d2', 0.9));
      y += h;
    }
    e.gloss().lathe([[0, y], [0.05, y], [0.03, y + 0.02], [0.012, y + 0.05], [0.012, y + 0.13], [0.03, y + 0.15], [0.03, y + 0.17]], 10, { c: gs(BRASS) });
    e.flat().ball([0, y + 0.21, 0], 0.014, 0.035, 0.014, 6, 4, mul(lin('#ffd98a'), 1.3));
  },
  planet(e) {
    e.gloss().lathe([[0, 0], [0.2, 0], [0.2, 0.03], [0.04, 0.07], [0.02, 0.14], [0.02, 0.92], [0.05, 0.96]], 12, { c: gs(BRASS, 0.9) });
    const bands = ['#c9a36a', '#e0c08a', '#b5834a', '#e6d0a0', '#c9a36a', '#a87a48', '#e0c08a'];
    const m = sub(e.m, 0, 1.2, 0, 0.4, 0.42);
    e.clay(m).lathe(Array.from({ length: 15 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 14; return [Math.cos(a) * 0.23 + 0.0001, Math.sin(a) * 0.23]; }), 20, { c: i => cl(bands[Math.floor(i / 2) % bands.length], 0.95) });
    const ring = e.clay(m);
    ring.lathe([[0.3, 0.004], [0.44, 0.004]], 28, { c: (i) => cl(i ? '#d8c8a0' : '#a89878', 0.9) }); ring.lathe([[0.3, -0.004], [0.44, -0.004]], 28, { flip: true, c: cl('#a89878', 0.7) });
  },
  branch(e) {
    const r = rnd(e.seed); plinth(e.clay(), 0.3, 0.6, '#efe7d2');
    e.gloss().lathe([[0, 0.6], [0.09, 0.6], [0.14, 0.72], [0.12, 0.9], [0.05, 1.04], [0.04, 1.14], [0.055, 1.16], [0.04, 1.16]], 14, { c: gs('#17181c', 1.4) });
    const g = e.clay(), berry = e.gloss();
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7 + r(), dx = Math.cos(a), dz = Math.sin(a), p1 = [dx * 0.06, 1.42, dz * 0.06], p2 = [dx * 0.2, 1.68 + r() * 0.1, dz * 0.2], p3 = [dx * 0.3 + (r() - 0.5) * 0.1, 1.95 + r() * 0.12, dz * 0.3];
      stem(g, [[0, 1.12, 0], p1, p2, p3], k => 0.012 - 0.007 * k, '#2a211b', 0.8);
      const t2 = [p2[0] - dz * 0.14, p2[1] + 0.16, p2[2] + dx * 0.14]; stem(g, [p2, t2], 0.005, '#2a211b', 0.8);
      for (const q of [p3, t2, [(p2[0] + p3[0]) / 2, (p2[1] + p3[1]) / 2, (p2[2] + p3[2]) / 2]]) for (let k = 0; k < 2; k++) berry.ball([q[0] + (r() - 0.5) * 0.04, q[1] + (r() - 0.5) * 0.04, q[2] + (r() - 0.5) * 0.04], 0.017, 0.017, 0.017, 6, 4, gs('#b2241c', 1.1));
    }
  },
  monstera(e) {
    const r = rnd(e.seed), g = e.clay(); pot(g, 0.25, 0.44, '#efe7d2');
    for (let i = 0; i < 8; i++) {
      const a = i * 0.85 + r() * 0.3, out = 0.16 + (i % 3) * 0.1, y = 0.85 + (i % 4) * 0.2 + r() * 0.08, x = Math.cos(a) * out, z = -Math.sin(a) * out;
      stem(g, [[x * 0.2, 0.42, z * 0.2], [x * 0.7, y * 0.7 + 0.1, z * 0.7], [x, y, z]], 0.011, LEAF[0], 0.7);
      const m = sub(e.m, x, y, z, a, 0.3 * (r() - 0.5), 0.1 + r() * 0.3);
      e.clay(m).ball([0.19, 0, 0], 0.23, 0.012, 0.19, 10, 4, cl(LEAF[i % 2], 0.7 + 0.35 * r()));
      e.clay(m).tube([[0, 0.012, 0], [0.4, 0.012, 0]], 0.006, 4, cl(LEAF[2], 0.9));
    }
  },
  candles(e) {
    const g = e.gloss();
    g.lathe([[0, 0], [0.2, 0], [0.2, 0.03], [0.09, 0.07], [0.03, 0.12], [0.022, 0.5], [0.05, 0.55], [0.022, 0.6], [0.022, 1.15], [0.045, 1.2], [0.02, 1.25], [0.02, 1.36], [0.05, 1.38], [0.05, 1.4]], 12, { c: (i, p) => gs(BRASS, 0.7 + 0.3 * p[1]) });
    const cup = (x, z, y) => { g.lathe([[0.016, y - 0.04], [0.045, y], [0.045, y + 0.015]], 10, { x, z, c: gs(BRASS) }); e.clay().lathe([[0.02, y], [0.02, y + 0.2], [0, y + 0.2]], 8, { x, z, c: cl('#efe7d2', 1.05) }); e.flat().ball([x, y + 0.245, z], 0.013, 0.036, 0.013, 6, 4, mul(lin('#ffd98a'), 1.35)); };
    cup(0, 0, 1.4);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.3, dx = Math.cos(a), dz = Math.sin(a); g.tube([[0, 1.1, 0], [dx * 0.12, 1.04, dz * 0.12], [dx * 0.22, 1.1, dz * 0.22], [dx * 0.24, 1.24, dz * 0.24]], 0.012, 6, gs(BRASS)); cup(dx * 0.24, dz * 0.24, 1.27); }
    patch(e.light(), 0, 0, 0.004, [[0, [0.2, 0.15, 0.07]], [0.5, [0.1, 0.07, 0.03]], [1.0, [0, 0, 0]]], 18);
  },
  blocks(e) {
    e.clay(sub(e.m, 0, 0, 0, 0.3)).box([-0.22, 0, -0.22], [0.22, 0.44, 0.22], sides('#b23a24', 1.05));
    e.clay(sub(e.m, 0.03, 0.44, -0.02, -0.25)).box([-0.16, 0, -0.16], [0.16, 0.32, 0.16], sides('#e8b832', 1.05));
    e.clay(sub(e.m, -0.03, 0.76, 0.02, 0.7)).box([-0.11, 0, -0.11], [0.11, 0.22, 0.11], sides('#2a52b8', 1.05));
    e.clay(sub(e.m, 0.02, 0.98, 0, 0.1)).box([-0.2, 0, -0.03], [0.2, 0.025, 0.03], sides('#17181c'));
    e.clay(sub(e.m, 0.0, 1.005, 0, 0.5)).box([-0.06, 0, -0.06], [0.06, 0.12, 0.06], sides('#efe7d2', 1.05));
  },
  mobile(e) {
    const g = e.gloss(), ink = gs('#17181c', 1.3);
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.3; g.tube([[Math.cos(a) * 0.26, 0, Math.sin(a) * 0.26], [Math.cos(a) * 0.05, 0.6, Math.sin(a) * 0.05], [0, 1.1, 0]], 0.014, 6, ink, true); }
    g.tube([[0, 1.1, 0], [0.02, 1.5, 0], [-0.1, 1.86, 0.02]], 0.01, 6, ink);
    const arm = (pts, discs) => { g.tube(pts, 0.006, 5, ink); for (const [x, y, z, rr, hex, ry] of discs) { const c = e.clay(sub(e.m, x, y, z, ry, 0, 0.25)); c.lathe([[0, 0.004], [rr, 0.004]], 12, { flip: true, c: cl(hex, 1.05) }); c.lathe([[0, -0.004], [rr, -0.004]], 12, { c: cl(hex, 0.6) }); } };
    arm([[-0.1, 1.86, 0.02], [0.12, 1.92, -0.1], [0.3, 1.8, -0.22]], [[0.3, 1.79, -0.22, 0.1, '#b23a24', 0.3]]);
    arm([[-0.1, 1.86, 0.02], [-0.24, 1.8, 0.14], [-0.32, 1.62, 0.2]], [[-0.32, 1.61, 0.2, 0.075, '#e8b832', 1.2]]);
    arm([[-0.24, 1.8, 0.14], [-0.1, 1.66, 0.26], [0.06, 1.5, 0.3]], [[0.06, 1.49, 0.3, 0.06, '#2a52b8', 2], [-0.1, 1.65, 0.26, 0.04, '#17181c', 0.8]]);
  },
  camera(e) {
    const g = e.clay();
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + Math.PI / 2; stem(g, [[Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], [Math.cos(a) * 0.03, 1.18, Math.sin(a) * 0.03]], 0.018, OAK, 0.9); }
    e.gloss().lathe([[0.06, 1.16], [0.06, 1.22]], 10, { c: gs(BRASS, 0.9) });
    const c = e.clay(sub(e.m, 0, 1.22, 0, 0.5));
    c.box([-0.09, 0, -0.16], [0.09, 0.26, 0.16], sides('#23252b', 1.3));
    c.box([-0.095, 0.02, -0.165], [0.095, 0.035, 0.165], sides('#4a2f1e')); c.box([-0.095, 0.225, -0.165], [0.095, 0.24, 0.165], sides('#4a2f1e'));
    const gl = e.gloss(sub(e.m, 0, 1.22, 0, 0.5, Math.PI / 2));
    gl.lathe([[0.05, 0.16], [0.05, 0.25], [0.062, 0.25], [0.062, 0.27], [0.04, 0.27]], 12, { y: 0, z: -0.13, c: gs(BRASS) });
    gl.lathe([[0.04, 0.262], [0, 0.262]], 12, { z: -0.13, c: gs('#1c2a4a', 1.2) });
    for (const [z, y] of [[-0.09, 0.36], [0.1, 0.36]]) { const rl = e.clay(sub(e.m, 0, 1.22, 0, 0.5, 0, Math.PI / 2)); rl.lathe([[0, -0.02], [0.105, -0.02], [0.105, 0.02], [0, 0.02]], 14, { x: y, y: 0, z, c: cl('#23252b', 1.4) }); }
    e.gloss(sub(e.m, 0, 1.22, 0, 0.5)).tube([[0.09, 0.12, 0.05], [0.14, 0.12, 0.05], [0.14, 0.06, 0.05]], 0.008, 5, gs(BRASS));
  },
  obelisk(e) {
    const g = e.clay(), q = Math.PI / 4;
    g.box([-0.24, 0, -0.24], [0.24, 0.14, 0.24], sides('#c9a36a', 0.85));
    g.lathe([[0.235, 0.14], [0.13, 1.62]], 4, { a0: q, a1: q + Math.PI * 2, c: (i, p, th) => cl('#d8b47a', (0.7 + 0.25 * p[1]) * (Math.cos(th - 1.2) > 0 ? 1.1 : 0.8)) });
    e.gloss().lathe([[0.13, 1.62], [0.001, 1.84]], 4, { a0: q, a1: q + Math.PI * 2, c: gs('#d4a93c', 1.1) });
    for (let k = 0; k < 4; k++) e.flat(sub(e.m, 0, 0, 0, k * Math.PI / 2)).box([-0.02, 0.5 + k * 0.07, 0.164 - (0.5 + k * 0.07) * 0.05], [0.02, 0.9 + k * 0.05, 0.166 - (0.5 + k * 0.07) * 0.05], () => mul(lin('#8a6a3a'), 0.9));
  },
  goldensun(e) {
    plinth(e.clay(), 0.46, 0.58, '#282831');
    const gold = e.gloss(), middle = 1.04;
    gold.lathe([[0.1, 0.58], [0.1, 0.62], [0.032, 0.67], [0.032, middle]], 12, { c: gs(BRASS) });
    const rayPoint = (angle, r, z) => [Math.cos(angle) * r, middle + Math.sin(angle) * r, z];
    for (let i = 0; i < 14; i++) {
      const angle = i * Math.PI / 7;
      const baseL = rayPoint(angle - 0.15, 0.17, 0), baseR = rayPoint(angle + 0.15, 0.17, 0);
      const tip = rayPoint(angle, i % 2 ? 0.3 : 0.37, 0), ridge = rayPoint(angle, 0.22, 0.038);
      const front = [0, 0, 1], back = [0, 0, -1];
      gold.tri(baseL, tip, ridge, { c: gs('#ffe48b'), face: front });
      gold.tri(ridge, tip, baseR, { c: gs('#b67c22'), face: front });
      gold.tri(baseL, baseR, tip, { c: gs('#d5a542'), face: back });
    }
    gold.ball([0, middle, 0], 0.192, 0.192, 0.058, 28, 12, gs('#d6a33c'));
    gold.tube(Array.from({ length: 33 }, (_, i) => rayPoint(i * Math.PI / 16, 0.15, 0.041)), 0.007, 6, gs('#ffe48b'));
  },
  diamond(e) {
    plinth(e.clay(), 0.49, 0.65, '#3b4252');
    const g = e.gloss();
    g.lathe([[0.13, 0.65], [0.145, 0.68], [0.13, 0.71], [0.058, 0.78]], 16, { c: gs('#abb5c9') });
    const facets = ['#b4e3fb', '#6d9bc7', '#e2f7fe', '#91bade', '#d3e9fe', '#80c8e2', '#f2fbff', '#9ab8de'];
    const point = (i, r, y) => [Math.cos(i * Math.PI / 4) * r, y, Math.sin(i * Math.PI / 4) * r];
    for (let i = 0; i < facets.length; i++) {
      const angle = (i + 0.5) * Math.PI / 4, face = [Math.cos(angle), 0, Math.sin(angle)];
      const a = point(i, 0.36, 1.22), b = point(i + 1, 0.36, 1.22);
      const c = point(i + 0.5, 0.22, 1.49), d = point(i - 0.5, 0.22, 1.49);
      const tint = facets[i], next = facets[(i + 3) % facets.length];
      g.tri([0, 0.78, 0], a, b, { c: gs(tint, 0.88), face });
      g.tri(a, b, c, { c: gs(next), face });
      g.tri(d, a, c, { c: gs(tint), face });
      g.tri(d, c, [0, 1.49, 0], { c: gs('#daedff', 0.87), face: UP });
    }
  }
};
// the shadow each throws: [across, front to back] on the floor
const SHADOW = { bench: [0.84, 0.39], slab: [0.84, 0.39], settee: [0.9, 0.42], console: [0.76, 0.3], plinths: [0.75, 0.28], bigpalm: [0.9, 0.9], armillary: [0.78, 0.78], fountain: [1.45, 1.45], marbleurn: [0.76, 0.76], orrery: [0.79, 0.79], crystalobelisk: [0.85, 0.85] };

export const hasModel = m => m === 'guest' || !!MODELS[m];
// Set a piece down: p from src/decor.js, m the matrix of the place it stands on (its front along that matrix's +z).
export function addPiece(zone, m, p, seed = 1, shadow = true, letters) {
  const fn = MODELS[p.m]; if (!fn && p.m !== 'guest') return;
  if (shadow) {
    const [sx, sz] = SHADOW[p.m] || (p.m === 'guest' && p.w ? [p.w / 2 + 0.12, p.out] : [0.42, 0.42]);
    patch(zone.geo('shade', m), 0, 0, 0.003, [[0, stain('#3b2a1c', 0.55)], [1, [1, 1, 1]]], 14, sx, sz);
  }
  if (p.m === 'guest') return addGift(zone, p.scale ? sub(m, 0, 0, 0, 0, 0, 0, p.scale) : m, p.guest, letters);
  // each handle keeps its own place: a part made through it lands there whatever was made in between
  const part = bucket => mm => { const at = mm || m, h = new Proxy({}, { get: (_, k) => (k === 'm' ? at : (...a) => { const g = zone.geo(bucket, at), r = g[k](...a); return r === g ? h : r; }) }); return h; };
  const e = { m, t: p.t || {}, seed, clay: part('clay'), gloss: part('gloss'), flat: part('flat'), light: part('light') };
  fn(e);
}
export const placeAt = (M, x, z, ry = 0) => (M ? M.clone() : new THREE.Matrix4()).multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z));

// ---- rugs: flat on the floor, woven from their own few inks (hw, hl: half the width and the length) ----
const PATTERN = {
  runner(x, z, hw, hl) {
    const ed = Math.min(hw - Math.abs(x), hl - Math.abs(z));
    if (ed < 0.05) return 'c'; if (ed < 0.17) return 'b'; if (ed < 0.21) return 'c';
    const u = Math.abs(((x / 0.36 + 0.5) % 1 + 1) % 1 - 0.5), v = Math.abs(((z / 0.36 + 0.5) % 1 + 1) % 1 - 0.5);
    return u + v < 0.17 ? 'b' : 'a';
  },
  kilim(x, z, hw, hl) {
    const ed = Math.min(hw - Math.abs(x), hl - Math.abs(z)); if (ed < 0.06) return 'c';
    const tri = Math.abs(((x / 0.5) % 1 + 1) % 1 - 0.5) * 2, k = Math.floor((z + hl + 0.2 * tri) / 0.26);
    return ['a', 'b', 'c', 'b', 'd', 'b', 'e', 'b'][((k % 8) + 8) % 8];
  },
  persian(x, z, hw, hl) {
    const ax = Math.abs(x), az = Math.abs(z), ed = Math.min(hw - ax, hl - az);
    if (ed < 0.05) return 'd';
    if (ed < 0.3) { const u = Math.abs((((x + z) / 0.24) % 1 + 1) % 1 - 0.5), v = Math.abs((((x - z) / 0.24) % 1 + 1) % 1 - 0.5); return u < 0.13 && v < 0.13 ? 'b' : 'c'; }
    if (ed < 0.35) return 'd';
    const m = ax / (hw * 0.62) + az / (hl * 0.52);
    if (m < 0.3) return 'b'; if (m < 0.5) return 'c'; if (m < 0.68) return 'd'; if (m < 0.76) return 'b';
    const k = (hw - 0.35 - ax) / (hw * 0.5) + (hl - 0.35 - az) / (hl * 0.34);
    if (k < 0.45) return 'c'; if (k < 0.54) return 'd';
    const u = Math.abs(((x / 0.3 + 0.5) % 1 + 1) % 1 - 0.5), v = Math.abs(((z / 0.3 + 0.5) % 1 + 1) % 1 - 0.5);
    return u + v < 0.12 ? 'd' : 'a';
  }
};
export const rugSize = (p, L) => (p.m === 'guest' ? [0.435, 1.2] : p.m === 'runner' ? [0.62, clamp((L - 3.4) / 2, 1.2, 2.7)] : [1.05, clamp((L - 3.6) / 2, 1.2, 1.95)]);
export function addRug(zone, M, p, x0, z0, hw, hl, y = 0.004, k = 0.82) {
  if (p.m === 'guest') return addGift(zone, sub(M || new THREE.Matrix4(), x0, y, z0), p.guest);
  const fn = PATTERN[p.m]; if (!fn) return;
  const g = zone.geo('rug', M), S = 0.04, cols = {}; for (const key of Object.keys(p.t || {})) cols[key] = mul(lin(p.t[key]), k);
  const nx = Math.round(2 * hw / S), nz = Math.round(2 * hl / S);
  for (let j = 0; j < nz; j++) {
    const za = -hl + j * S, zc = za + S / 2;
    let run = 0, was = fn(-hw + S / 2, zc, hw, hl);
    for (let i = 1; i <= nx; i++) {
      const now = i < nx ? fn(-hw + (i + 0.5) * S, zc, hw, hl) : null;
      if (now === was) continue;
      const xa = -hw + run * S, xb = -hw + i * S;
      g.quad([x0 + xa, y, z0 + za + S], [x0 + xb, y, z0 + za + S], [x0 + xb, y, z0 + za], [x0 + xa, y, z0 + za], { c: cols[was] || [1, 1, 1], face: UP });
      run = i; was = now;
    }
  }
  // the fringe at each end
  for (const s of [-1, 1]) g.quad([x0 - hw, y - 0.001, z0 + s * hl + (s > 0 ? 0.07 : 0)], [x0 + hw, y - 0.001, z0 + s * hl + (s > 0 ? 0.07 : 0)], [x0 + hw, y - 0.001, z0 + s * hl - (s < 0 ? 0.07 : 0)], [x0 - hw, y - 0.001, z0 + s * hl - (s < 0 ? 0.07 : 0)], { c: mul(lin('#e6d8b8'), 0.7), face: UP });
}
