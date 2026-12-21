import * as THREE from 'three';
import { lin, mul, rng } from './geo.js';
import { CLAY, gain, patch } from './kit.js';
import { persona } from './talk.js';

const tone = list => list.map(h => mul(lin(h), CLAY));
const COATS = tone(['#414763', '#9b4042', '#3c6b56', '#b08454', '#315883', '#7e5176', '#a34e2b', '#36777a']);
const HAIR = tone(['#2a211b', '#3a2a1c', '#6b6258', '#15110e', '#7a5a34', '#b9b2a6']);
const SKIN = tone(['#e8c4a2', '#d2a17c', '#a8754f', '#7a5236', '#f0d2b6']);
const LEGS = tone(['#2a2d36', '#3a3f4a', '#4a4238', '#1f2430', '#5a5f6a']);
const ACCENTS = tone(['#d63745', '#50a8ab', '#e9ac33', '#d1748e', '#f7dbad']);
const [INK, CREAM, GOLD] = tone(['#211c23', '#fff1d5', '#efb144']);
const SHOE = mul(lin('#1d1a18'), CLAY), BAG = mul(lin('#6a4a2c'), CLAY);

// a bent arm or strap: points along the curve from a through (near) b to c
const bend = (a, b, c, n = 5) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), g = 1 - t;
    out.push([g * g * a[0] + 2 * g * t * b[0] + t * t * c[0], g * g * a[1] + 2 * g * t * b[1] + t * t * c[1], g * g * a[2] + 2 * g * t * b[2] + t * t * c[2]]);
  }
  return out;
};

// Each visitor is part of the room's clay mesh, including accessories.
// Keep the vertex boundaries of the moving parts so walks need no extra draws.
// A visitor's shape depends on their seed alone, and the museum is built again whenever a room is done up,
// so each shape is kept once made (a third of the time a rebuild took went on making the same people again).
const made = new Map();
const KEEP = 400;
const shadow = (zone, sc) => {
  const shade = zone.geo('shade'), shadowAt = shade.verts;
  patch(shade, 0, 0, 0.003, [[0, gain(0.52)], [0.2 * sc, gain(0.64)], [0.42 * sc, gain(1)]], 12, 1, 0.8, 0);
  zone.geo('clay');
  return { shadowAt, shadowEnd: shade.verts };
};

export function addPerson(zone, who) {
  const was = made.get(who.seed);
  if (was) {
    const g = zone.geo('clay'), start = g.verts, { P, N, U, C, I } = was;
    for (let i = 0; i < P.length; i++) { g.P.push(P[i]); g.N.push(N[i]); g.C.push(C[i]); }
    for (let i = 0; i < U.length; i++) g.U.push(U[i]);
    for (let i = 0; i < I.length; i++) g.I.push(I[i] + start);
    who.height = was.height;
    (zone.actors ||= []).push({ who, sc: was.sc, kind: was.kind, bounds: was.bounds.map(v => v + start), pos: P, norm: N, ...shadow(zone, was.sc) });
    return;
  }
  const r = rng(who.seed), pick = list => list[Math.floor(r() * list.length)];
  const { kind } = persona(who);
  const sc = (kind === 'nan' ? 0.86 : 0.89) + r() * 0.16, wd = 0.91 + r() * 0.24;
  const M = new THREE.Matrix4().makeScale(sc * wd, sc, sc * wd);
  const g = zone.geo('clay', M), start = g.verts, first = g.I.length;
  const coat = pick(COATS), hair = kind === 'nan' ? HAIR[5] : pick(HAIR), skin = pick(SKIN), legs = pick(LEGS);
  const accent = pick(ACCENTS), folded = kind === 'grump', formal = kind === 'snob';
  const skirt = kind === 'nan' || kind === 'gush';
  const hem = skirt ? 0.58 : formal ? 0.68 : 0.82, flare = skirt ? 0.235 : 0.2;

  // Jacket, buttons and collar. Long scarves are easy to spot from behind.
  g.lathe([[flare - 0.012, hem - 0.004], [flare, hem], [flare + 0.004, hem + 0.03], [0.178, 1.05], [0.193, 1.22], [0.215, 1.33], [0.19, 1.39], [0.07, 1.435]],
    12, { sz: 0.66, c: (k, pt) => mul(coat, 0.84 + 0.16 * Math.min(1, (pt[1] - hem) / 0.5)) });
  g.tube([[0, 1.39, 0], [0, 1.55, 0]], 0.056, 8, skin);
  if (formal || skirt || kind === 'tired') {
    g.ball([0, 1.43, 0], 0.16, 0.067, 0.129, 10, 4, accent);
    g.tube([[0.09, 1.43, 0.074], [0.097, 1.32, 0.119], [0.058, 1.15, 0.135], [0.092, 1.03, 0.15]], 0.036, 6, accent);
    g.ball([0.092, 1.04, 0.15], 0.038, 0.018, 0.038, 6, 3, CREAM);
  } else {
    g.lathe([[0.14, 1.418], [0.107, 1.455], [0.067, 1.46]], 10, { sz: 0.76, c: accent });
  }
  for (let j = 0; j < 4; j++) g.ball([0, 0.94 + j * 0.118, j < 2 ? -0.126 : -0.138], 0.016, 0.016, 0.012, 5, 2, GOLD);
  if (kind === 'naive' || kind === 'tired') {
    // A little day pack with a pocket and two shoulder straps.
    for (const s of [-1, 1]) g.tube([[s * 0.14, 1.12, -0.07], [s * 0.134, 1.396, -0.075],
      [s * 0.134, 1.42, 0.01], [s * 0.12, 1.26, 0.16]], 0.019, 5, BAG);
    g.ball([0, 1.145, 0.154], 0.16, 0.212, 0.105, 9, 6, accent);
    g.ball([0, 1.085, 0.233], 0.111, 0.074, 0.043, 8, 4, BAG);
    g.ball([0, 1.105, 0.276], 0.016, 0.016, 0.009, 5, 2, GOLD);
  }
  const legsAt = [], armsAt = [];
  for (const s of [-1, 1]) {
    legsAt.push(g.verts);
    g.ball([s * 0.09, 0.048, -0.04], 0.065, 0.049, 0.134, 8, 4, kind === 'wit' ? accent : SHOE);
    g.tube([[s * 0.09, 0.062, 0], [s * 0.09, 0.48, 0.006], [s * 0.094, 0.9, 0]], t => 0.061 + 0.028 * t, 7, legs);
  }
  for (const s of [-1, 1]) {
    armsAt.push(g.verts);
    const sh = [s * 0.2, 1.338, 0];
    let el = [s * 0.254, 1.08, 0.015], ha = [s * 0.244, 0.86, -0.045];
    if (formal) { el = [s * 0.278, 1.03, 0.124]; ha = [s * 0.044, 0.985, 0.166]; }
    if (folded) { el = [s * 0.31, 0.98, -0.17]; ha = [-s * 0.085, 1.17 + 0.038 * s, -0.184]; }
    if (kind === 'gush') { el = [s * 0.29, 1, -0.16]; ha = [s * 0.042, 1.32, -0.196]; }
    g.ball(sh, 0.058, 0.058, 0.058, 7, 4, coat);
    g.tube(bend(sh, el, ha, 7), t => 0.058 - 0.014 * t, 7, t => t > 0.79 ? mul(coat, 0.62) : coat);
    g.ball(ha, 0.046, 0.056, 0.046, 7, 4, skin);
    if (kind === 'nan' && s === 1) {
      g.tube(bend([0.24, 0.78, -0.122], [0.24, 0.97, -0.05], [0.24, 0.78, 0.042]), 0.012, 4, BAG);
      g.ball([0.242, 0.715, -0.046], 0.062, 0.116, 0.14, 8, 5, BAG);
      g.ball([0.303, 0.756, -0.046], 0.012, 0.02, 0.02, 6, 3, GOLD);
    }
  }

  // Faces look down local -Z. Eyes, brows, noses and smiles give each a readable expression.
  const headAt = g.verts, head = [0, 1.61, -0.012], specs = formal || kind === 'nan';
  g.ball(head, 0.127, 0.149, 0.133, 12, 8, skin);
  g.ball([0, 1.586, -0.141], 0.022, 0.019, 0.024, 7, 4, mul(skin, 0.89));
  for (const s of [-1, 1]) {
    g.ball([s * 0.122, 1.592, -0.003], 0.02, 0.034, 0.024, 6, 4, skin);
    g.ball([s * 0.049, 1.612, -0.134], 0.0115, 0.018, 0.01, 6, 4, INK);
    const lift = folded ? -0.014 : kind === 'wit' && s > 0 ? 0.014 : 0;
    g.tube([[s * 0.027, 1.653 + lift, -0.141], [s * 0.051, 1.658, -0.133], [s * 0.075, 1.647, -0.119]], 0.005, 4, hair);
    if (specs) {
      const rim = Array.from({ length: 13 }, (_, j) => [s * 0.051 + 0.04 * Math.cos(j * Math.PI / 6), 1.612 + 0.036 * Math.sin(j * Math.PI / 6), -0.153]);
      g.tube(rim, 0.005, 4, INK);
      g.tube([[s * 0.09, 1.612, -0.153], [s * 0.13, 1.62, -0.02]], 0.005, 4, INK);
    }
  }
  if (specs) g.tube([[-0.013, 1.613, -0.153], [0.013, 1.613, -0.153]], 0.005, 4, INK);
  const smile = folded ? -0.009 : formal || kind === 'tired' ? 0.004 : 0.015;
  g.tube([[-0.032, 1.548 + smile, -0.133], [0, 1.548, -0.135], [0.032, 1.548 + smile, -0.133]], 0.005, 5, INK);
  const tilt = new THREE.Matrix4().makeTranslation(...head).multiply(new THREE.Matrix4().makeRotationX(0.66));
  g.xf(M.clone().multiply(tilt)).ball([0, 0, 0], 0.14, 0.164, 0.148, 12, 6, hair, -0.17, 1);
  g.xf(M);
  if (kind === 'nan') g.ball([0, 1.73, 0.087], 0.085, 0.079, 0.082, 9, 5, hair);
  if (kind === 'gush') for (const s of [-1, 1]) g.ball([s * 0.079, 1.71, 0.089], 0.084, 0.086, 0.079, 8, 5, hair);
  if (kind === 'wit') {
    g.ball([0, 1.678, -0.009], 0.145, 0.14, 0.15, 12, 5, accent, 0);
    g.lathe([[0.149, 1.668], [0.149, 1.701], [0.141, 1.71]], 12, { z: -0.009, c: mul(accent, 0.75) });
    g.ball([0, 1.832, 0], 0.046, 0.046, 0.046, 8, 4, CREAM);
  } else if (formal || folded || kind === 'naive') {
    const felt = formal ? INK : folded ? BAG : accent;
    g.ball([0, 1.701, -0.02], formal ? 0.19 : 0.139, formal ? 0.018 : 0.034, 0.2, 12, 4, felt);
    g.lathe([[0.147, 1.691], [0.151, 1.733], [0.122, formal ? 1.82 : 1.775], [0, formal ? 1.811 : 1.794]], 12, { z: -0.009, c: felt });
    if (formal) g.lathe([[0.153, 1.716], [0.155, 1.742]], 12, { z: -0.009, c: accent });
  } else if (kind === 'tired') g.ball([0, 1.524, 0.084], 0.121, 0.151, 0.075, 10, 6, hair);

  who.height = sc * (kind === 'wit' ? 1.88 : 1.81);
  const bounds = [start, ...legsAt, ...armsAt, headAt, g.verts];
  if (made.size >= KEEP) made.clear();
  // (the unposed points and normals are the ones a visitor walks from, visitors.js: one copy serves both)
  const P = Float32Array.from(g.P.slice(start * 3)), N = Float32Array.from(g.N.slice(start * 3));
  made.set(who.seed, { sc, kind, height: who.height, bounds: bounds.map(v => v - start), P, N,
    U: Float32Array.from(g.U.slice(start * 2)), C: Float32Array.from(g.C.slice(start * 3)), I: Uint16Array.from(g.I.slice(first), v => v - start) });
  (zone.actors ||= []).push({ who, sc, kind, bounds, pos: P, norm: N, ...shadow(zone, sc) });
}
