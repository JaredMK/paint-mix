// Gallery lighting is baked once per build. The lamps share the room's existing
// meshes and reflections. No real-time lights or additional shadow passes.
import * as THREE from 'three';
import { K } from './plan.js';
import { lin, mul, smooth } from './geo.js';
import { C, GLOSS, gain, patch } from './kit.js';

const MOODS = {
  warm:     { sky: '#ffda98', room: [1.15, 0.76, 0.46], bounce: [0.052, 0.018, 0.004] },
  dramatic: { sky: '#837676', room: [0.26, 0.22, 0.22], bounce: [0.008, 0.005, 0.006] },
  evening:  { sky: '#7595e9', room: [0.31, 0.43, 0.8], bounce: [0.01, 0.015, 0.065] }
};
const GOLD = mul(C.brass, GLOSS), BRONZE = mul(lin('#945627'), GLOSS);
const BULB = lin('#fffcdb'), EDGE = lin('#ffc566');
const translate = (m, x, y, z) => m.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z));

// Only the shell has been built at this point. Leave paint, captions and
// frame metals in their original light. Blend the passage back to the hall.
export function lightRoom(zone, w, M, roof, ink) {
  const mood = MOODS[w.mood];
  if (mood) {
    const sky = lin(mood.sky), cs = Math.cos(w.psi), sn = Math.sin(w.psi);
    for (const [bucket, { P, C, verts }] of Object.entries(zone.g)) {
      if (bucket === 'shade' || bucket === 'light') continue;
      for (let i = 0; i < verts * 3; i += 3) {
        const d = -P[i] * sn - P[i + 2] * cs, k = smooth(1 + (d - w.r0) / K.neckMin);
        for (let j = 0; j < 3; j++) {
          const c = C[i + j];
          const lit = bucket === 'glow' ? c * sky[j] : c * mood.room[j] + mood.bounce[j];
          C[i + j] += (lit - c) * k;
        }
      }
    }
  }
  if (w.fixture === 'sconces') {
    // Hang lamps between frames, including the title panel on the right.
    for (const side of ['L', 'R']) {
      const s = side === 'L' ? -1 : 1;
      const frames = w.items.filter(it => it.wall === side);
      if (side === 'R') frames.push({ along: w.title.along, ow: w.title.w });
      frames.sort((a, b) => a.along - b.along);
      for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1], b = frames[i], d = (a.along + a.ow / 2 + b.along - b.ow / 2) / 2;
        sconce(zone, translate(M, s * w.hw, 2.7, -w.r0 - d).multiply(new THREE.Matrix4().makeRotationY(-s * Math.PI / 2)));
      }
    }
    for (const s of [-1, 1]) sconce(zone, translate(M, s * (w.hw - 0.7), 2.7, -w.r1));
  } else if (w.fixture === 'chandelier') {
    const count = Math.max(1, Math.round(w.L / 7));
    for (let i = 0; i < count; i++) chandelier(zone, translate(M, 0, 0, -w.r0 - (i + 0.5) * w.L / count), roof);
  }
  return mood ? ink.map((c, j) => c * mood.room[j] + mood.bounce[j]) : ink;
}

// A warm glow on the plaster, behind the artwork even when viewed on edge.
function halo(zone, m, x, y, rx, ry, strength) {
  const wall = translate(m, x, y, 0.002).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
  const c = f => gain(f * strength, f * strength * 0.66, f * strength * 0.29);
  patch(zone.geo('radiance', wall), 0, 0, 0, [[0, c(1)], [0.26, c(0.67)], [0.59, c(0.23)], [1, c(0)]], 16, rx, ry);
}

function sconce(zone, m) {
  const g = zone.geo('gloss', m);
  g.ball([0, -0.09, 0.025], 0.12, 0.24, 0.055, 10, 5, BRONZE);
  g.ball([0, -0.09, 0.052], 0.094, 0.2, 0.05, 10, 5, GOLD);
  g.tube([[0, -0.16, 0.08], [0, -0.22, 0.2], [0, -0.18, 0.32], [0, -0.065, 0.32]], 0.026, 6, GOLD);
  g.lathe([[0, -0.15], [0.065, -0.12], [0.045, -0.06], [0.14, 0], [0.14, 0.028], [0, 0.028]], 12, { z: 0.32, c: GOLD });
  zone.geo('flat', m).lathe([[0.13, 0.02], [0.115, 0.16], [0.098, 0.32], [0, 0.32]], 12,
    { z: 0.32, c: k => k === 0 ? EDGE : BULB });
  g.lathe([[0.103, 0.31], [0.103, 0.334], [0.083, 0.334]], 12, { z: 0.32, c: GOLD });
  halo(zone, m, 0, 0.29, 0.65, 1.14, 0.52);
}

// A concentrated pool of light around the art, including empty frames.
export function dramaticWash(zone, m, it) {
  halo(zone, m, 0, 0.14, it.ow * 0.57 + 0.67, it.oh * 0.57 + 0.75, 0.25);
}

// A projecting bronze bracket with a pair of angled, gold-rimmed lamp heads.
export function pictureSpots(zone, m, it) {
  // Raised portraits on the end wall can reach within 42 cm of the cornice.
  const y = Math.min(it.oh / 2 + 0.54, K.rail - 0.14 - it.cy), dx = Math.max(0.13, it.w * 0.26);
  const g = zone.geo('gloss', m), dark = mul(lin('#372b26'), GLOSS);
  g.box([-dx - 0.11, y - 0.052, 0], [dx + 0.11, y + 0.052, 0.07], dark);
  for (const x of [-dx, dx]) {
    g.tube([[x, y, 0.05], [x, y, 0.44]], 0.024, 6, GOLD);
    g.tube([[x, y + 0.075, 0.48], [x, y - 0.16, 0.36]], 0.103, 12, dark, true);
    g.tube([[x, y - 0.14, 0.37], [x, y - 0.18, 0.35]], 0.113, 12, GOLD);
    zone.geo('flat', m).tube([[x, y - 0.16, 0.36], [x, y - 0.205, 0.338]], 0.101, 12, BULB, true);
    // As the beam reaches the wall it widens and softens behind the frame.
    const rows = [[0, 0], [0.12, 0.12], [0.36, 0.31], [0.6, 0.24], [1.2, 0]];
    zone.geo('radiance', m).net(rows.map(([d, k]) => [-1, -0.6, 0, 0.6, 1].map(t => {
      const a = k * (1 - t * t);
      return { p: [x + t * (0.075 + d * 0.76), y - 0.12 - d, 0.002], c: gain(a, a * 0.78, a * 0.44) };
    })), { face: [0, 0, 1] });
  }
}

// A crossbar bridges the skylight. Swept arms hold candles above faceted
// pendants, with a second, lower tier of crystals under the central bowl.
function chandelier(zone, m, roof) {
  const g = zone.geo('gloss', m), glass = zone.geo('flat', m), y = K.galH;
  g.box([-roof.hw, y + 0.015, -0.048], [roof.hw, y + 0.085, 0.048], BRONZE);
  g.lathe([[0, 3.89], [0.23, 4.01], [0.32, 4.1], [0.33, 4.15], [0.14, 4.19], [0.07, 4.32],
    [0.115, 4.46], [0.06, 4.57], [0.18, 4.78], [0.18, 4.82], [0.04, 4.87],
    [0.022, y - 0.12], [0.19, y - 0.04], [0.19, y + 0.025], [0, y + 0.025]], 16, { c: GOLD });

  const ice = [lin('#bad9ff'), C.white, C.warm, lin('#80a1c1'), C.white, lin('#c4efff')];
  function crystal(x, top, z, h) {
    const a = [x, top, z], b = [x, top - h, z];
    const edge = i => [x + h * 0.23 * Math.cos(i * Math.PI / 3), top - h * 0.31, z + h * 0.23 * Math.sin(i * Math.PI / 3)];
    for (let i = 0; i < 6; i++) {
      const u = edge(i), v = edge(i + 1);
      glass.tri(a, v, u, { c: ice[i] });
      glass.tri(b, u, v, { c: [C.white, ice[(i + 2) % 6], ice[(i + 2) % 6]] });
    }
  }
  crystal(0, 3.95, 0, 0.35);
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * Math.PI / 4, cs = Math.cos(a), sn = Math.sin(a), x = cs * 0.77, z = sn * 0.77;
    const arc = pts => pts.map(([r, h]) => [r * cs, h, r * sn]);
    g.tube(arc([[0.27, 4.12], [0.46, 4.05], [0.63, 4.06], [0.75, 4.15], [0.77, 4.28]]), 0.022, 6, GOLD);
    glass.tube(arc([[0.15, 4.8], [0.25, 4.55], [0.38, 4.37], [0.57, 4.28], [0.77, 4.28]]), 0.014, 4, ice[0]);
    g.lathe([[0.03, 4.22], [0.116, 4.28], [0.116, 4.31], [0, 4.31]], 10, { x, z, c: GOLD });
    glass.lathe([[0.049, 4.31], [0.049, 4.46], [0.032, 4.49], [0.052, 4.55], [0, 4.67]], 8,
      { x, z, c: k => k < 2 ? C.parch : k === 4 ? EDGE : BULB });
    crystal(cs * 0.62, 4.06, sn * 0.62, 0.23);
    crystal(cs * 0.27, 4.08, sn * 0.27, 0.31);
    crystal(cs * 0.38, 4.38, sn * 0.38, 0.15);
  }
  patch(zone.geo('light', m), 0, 0, 0.007, [[0, gain(0.35, 0.27, 0.16)], [0.9, gain(0.24, 0.17, 0.09)], [2.38, gain(0)]], 20);
}
