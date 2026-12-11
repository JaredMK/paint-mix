// The other visitors: quiet figures seen mostly from behind, each standing at a picture and looking at it.
// Every one is made from a handful of turned and drawn-out shapes, so a hundred of them cost a phone very little.
import * as THREE from 'three';
import { lin, mul, rng } from './geo.js';
import { CLAY, gain, patch } from './kit.js';

const tone = list => list.map(h => mul(lin(h), CLAY));
const COATS = tone(['#3b3f48', '#5a3a34', '#4a5340', '#8a7a62', '#2f3f55', '#6b5a6e', '#7a4a2e', '#39505a']);
const HAIR = tone(['#2a211b', '#3a2a1c', '#6b6258', '#15110e', '#7a5a34', '#b9b2a6']);
const SKIN = tone(['#e8c4a2', '#d2a17c', '#a8754f', '#7a5236', '#f0d2b6']);
const LEGS = tone(['#2a2d36', '#3a3f4a', '#4a4238', '#1f2430', '#5a5f6a']);
const HATS = tone(['#8f1d2c', '#2a52b8', '#c9781c', '#3f8f5a', '#33363f']);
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

// who: { x, z, yaw, seed } - where they stand and which way they look (they face -z in their own frame, +x is their right)
export function addPerson(zone, who) {
  const r = rng(who.seed), pick = list => list[Math.floor(r() * list.length)];
  const sc = 0.92 + r() * 0.14, wd = 0.92 + r() * 0.18;
  const M = new THREE.Matrix4().makeRotationY(who.yaw).setPosition(who.x, 0, who.z).multiply(new THREE.Matrix4().makeScale(sc * wd, sc, sc * wd));
  const g = zone.geo('clay', M);
  const coat = pick(COATS), hair = pick(HAIR), skin = pick(SKIN), legs = pick(LEGS);
  const kind = r(), pose = r(), lean = (r() - 0.5) * 0.05;

  // shoes and legs
  for (const s of [-1, 1]) {
    g.ball([s * 0.088, 0.036, -0.04], 0.05, 0.036, 0.125, 6, 3, SHOE);
    g.tube([[s * 0.088, 0.06, 0], [s * 0.09, 0.48, 0.006], [s * 0.094, 0.9, 0]], t => 0.06 + 0.03 * t, 6, legs);
  }
  // the body: a jacket, a long coat or a dress
  const hem = kind < 0.5 ? 0.8 + r() * 0.04 : kind < 0.8 ? 0.6 + r() * 0.06 : 0.48 + r() * 0.08;
  const flare = kind < 0.5 ? 0.185 : kind < 0.8 ? 0.2 : 0.235;
  g.lathe([[flare - 0.012, hem - 0.004], [flare, hem], [flare + 0.004, hem + 0.03], [0.172, 1.05], [0.184, 1.22], [0.205, 1.36], [0.19, 1.42], [0.12, 1.455], [0.062, 1.475]],
    12, { sx: 1, sz: 0.62, c: (k, pt) => mul(coat, 0.86 + 0.14 * Math.min(1, (pt[1] - hem) / 0.5)) });
  // arms: by the sides, hands behind the back, or folded
  for (const s of [-1, 1]) {
    const sh = [s * 0.212, 1.385, 0];
    let el, ha;
    if (pose < 0.6) { el = [s * 0.25, 1.1, 0.012 + lean]; ha = [s * 0.238, 0.86, -0.02 + lean]; }
    else if (pose < 0.85) { el = [s * 0.275, 1.08, 0.07]; ha = [s * 0.045, 0.985, 0.142]; }
    else { el = [s * 0.26, 1.1, -0.07]; ha = [-s * 0.05, 1.17, -0.185]; }
    g.tube(bend(sh, el, ha, 6), t => 0.054 - 0.014 * t, 6, coat);
    g.ball(ha, 0.04, 0.046, 0.04, 6, 3, skin);
  }
  // neck and head
  const head = [0, 1.615, -0.012];
  g.tube([[0, 1.44, 0.004], [0, 1.54, -0.004]], 0.05, 8, skin);
  g.ball(head, 0.082, 0.106, 0.095, 10, 6, skin);

  // hair: a cap pulled down at the back; some wear it long, some a woollen hat
  const hat = r(), long = r();
  if (hat < 0.12) {
    g.ball([head[0], head[1] + 0.012, head[2]], 0.09, 0.104, 0.103, 10, 4, pick(HATS), 0.02, 1);
    g.ball([head[0], head[1] - 0.012, head[2] + 0.012], 0.086, 0.09, 0.094, 10, 3, hair, -0.2, 0.3);
  } else {
    const tilt = new THREE.Matrix4().makeTranslation(head[0], head[1], head[2]).multiply(new THREE.Matrix4().makeRotationX(0.5)).multiply(new THREE.Matrix4().makeTranslation(-head[0], -head[1], -head[2]));
    zone.geo('clay', M.clone().multiply(tilt)).ball(head, 0.0885, 0.113, 0.102, 10, 5, hair, -0.28, 1);
    zone.geo('clay', M);
    if (long < 0.3) g.ball([0, 1.515, 0.052], 0.08, 0.125 + r() * 0.035, 0.044, 8, 5, hair);
  }
  // something carried
  const carry = r();
  if (carry < 0.18) {
    const s = r() < 0.5 ? -1 : 1;
    g.ball([s * 0.25, 0.84, 0.03], 0.05, 0.13, 0.11, 8, 4, BAG);
    g.tube(bend([s * 0.245, 0.95, 0.04], [s * 0.1, 1.24, 0.2], [-s * 0.17, 1.43, 0.03], 7), 0.012, 4, BAG);
  }
  zone.geo('clay');

  // the shade they stand in
  patch(zone.geo('shade'), who.x, who.z, 0.003, [[0, gain(0.52)], [0.2 * sc, gain(0.64)], [0.42 * sc, gain(1)]], 12, 1, 0.8, who.yaw);
}
