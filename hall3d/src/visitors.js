// The people in the museum: they breathe, shift their weight, look about, lean in at a picture, point things out to each
// other, and wander from one picture to the next. Only the vertices in a visitor's own part of the shared room meshes
// move, and only while someone could see them. The reflection uses the same geometry.
import * as THREE from 'three';
import { smooth, clamp, rng } from './geo.js';
import { at, into, wrap, yawTo, sight } from './plan.js';
import { Body, Walk, clearPath, pathOf } from './motion.js';

const { sin, abs, max, hypot, PI } = Math;
const TICK = 1 / 30;
const HIP = 0.86, WAIST = 0.94;

// joints: turns at the waist (forward, round, to the side) and the head, each arm and leg swinging, and weight to one side
const JOINT = { lean: 0, twist: 1, tilt: 2, nod: 3, glance: 4, cock: 5, armL: 6, armR: 7, legL: 8, legR: 9, sway: 10 };
const STILL_ARMS = ['snob', 'grump', 'gush'];      // folded, behind the back or clasped

const root = new THREE.Matrix4(), low = new THREE.Matrix4(), upper = new THREE.Matrix4(), joint = new THREE.Matrix4();
const back = new THREE.Matrix4(), euler = new THREE.Euler();
const hinge = (m, x, y, z, height) => m.makeRotationFromEuler(euler.set(x, y, z)).setPosition(0, height, 0).multiply(back.makeTranslation(0, -height, 0));

// put a run of vertices where the matrix says; with a second one, those above the waist follow it instead
function put(a, from, to, m, up) {
  const p = a.clay.position.array, n = a.clay.normal.array, { pos, norm } = a, first = a.bounds[0] * 3, e = m.elements;
  const f = up?.elements, waist = WAIST * a.sc - 0.1, over = 1 / (0.24 * a.sc);
  let [a0, a1, a2, , b0, b1, b2, , c0, c1, c2, , d0, d1, d2] = e;
  for (let i = from * 3; i < to * 3; i += 3) {
    const j = i - first, x = pos[j], y = pos[j + 1], z = pos[j + 2], u = norm[j], v = norm[j + 1], w = norm[j + 2];
    if (f) {
      const k = smooth((y - waist) * over), l = 1 - k;
      a0 = e[0] * l + f[0] * k; a1 = e[1] * l + f[1] * k; a2 = e[2] * l + f[2] * k;
      b0 = e[4] * l + f[4] * k; b1 = e[5] * l + f[5] * k; b2 = e[6] * l + f[6] * k;
      c0 = e[8] * l + f[8] * k; c1 = e[9] * l + f[9] * k; c2 = e[10] * l + f[10] * k;
      d0 = e[12] * l + f[12] * k; d1 = e[13] * l + f[13] * k; d2 = e[14] * l + f[14] * k;
    }
    p[i] = a0 * x + b0 * y + c0 * z + d0; p[i + 1] = a1 * x + b1 * y + c1 * z + d1; p[i + 2] = a2 * x + b2 * y + c2 * z + d2;
    n[i] = a0 * u + b0 * v + c0 * w; n[i + 1] = a1 * u + b1 * v + c1 * w; n[i + 2] = a2 * u + b2 * v + c2 * w;
  }
}

function pose(a) {
  const { who, sc, bounds, clay, shade, body } = a, j = body.now, breath = sin(a.time * PI * 2 / a.breath);
  const hip = HIP * sc, sway = j[JOINT.sway];
  root.makeRotationY(body.facing).setPosition(who.x, 0, who.z);
  // feet stay put while the hips go over to one side
  low.identity(); low.elements[4] = sway / hip; low.premultiply(root);
  hinge(upper, j[JOINT.lean] + 0.009 * breath, j[JOINT.twist], j[JOINT.tilt], WAIST * sc);
  upper.elements[12] += sway; upper.elements[13] += 0.004 * breath; upper.premultiply(root);
  const bob = 0.012 * (a.walk ? abs(sin(a.walk.phase)) * a.walk.pace : 0);
  low.elements[13] += bob; upper.elements[13] += bob;
  // torso, left and right leg, left and right sleeve, then head
  put(a, bounds[0], bounds[1], low, upper);
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1;
    put(a, bounds[1 + i], bounds[2 + i], hinge(joint, j[JOINT.legL + i], 0, 0, hip).premultiply(low));
    put(a, bounds[3 + i], bounds[4 + i], hinge(joint, j[JOINT.armL + i], 0, 0.011 * breath * side, 1.338 * sc).premultiply(upper));
  }
  put(a, bounds[5], bounds[6], hinge(joint, j[JOINT.nod], j[JOINT.glance], j[JOINT.cock], 1.49 * sc).premultiply(upper));
  const s = shade.position.array, e = root.elements;
  for (let i = 0, o = a.shadowAt * 3; i < a.shadow.length; i += 3) {
    const x = a.shadow[i], z = a.shadow[i + 2];
    s[o + i] = e[0] * x + e[8] * z + e[12]; s[o + i + 1] = a.shadow[i + 1]; s[o + i + 2] = e[2] * x + e[10] * z + e[14];
  }
  for (const [attr, start, end] of [[clay.position, bounds[0], bounds[6]], [clay.normal, bounds[0], bounds[6]], [shade.position, a.shadowAt, a.shadowEnd]]) {
    attr.addUpdateRange(start * 3, (end - start) * 3);
    attr.needsUpdate = true;
  }
}

// Remember the unposed vertices before positioning everyone for the first frame.
export function bindVisitors(zone, list) {
  if (!zone.actors) return [];
  const geometry = bucket => list.find(m => m.userData.bucket === bucket).geometry;
  const clay = geometry('clay').attributes, shade = geometry('shade').attributes;
  for (const a of zone.actors) {
    const { yaw, seed } = a.who, rand = rng(seed);
    const start = a.bounds[0] * 3, end = a.bounds[6] * 3;
    Object.assign(a, { clay, shade, zone: zone.name, area: zone.area, yaw, rand,
      pos: a.pos || clay.position.array.slice(start, end), norm: a.norm || clay.normal.array.slice(start, end),
      shadow: shade.position.array.slice(a.shadowAt * 3, a.shadowEnd * 3),
      body: new Body(11, yaw), walk: null, time: rand() * 9, breath: 3.2 + rand() * 1.4,
      look: { until: 0, x: 0, y: 0, cock: 0 }, lean: { until: 0, x: 0 }, habit: null });
    a.habitAt = a.time + rand() * 4;
    a.roamAt = a.time + 1.5 + rand() * 9;
    pose(a);
  }
  for (const attr of [clay.position, clay.normal, shade.position]) attr.clearUpdateRanges();
  for (const g of [geometry('clay'), geometry('shade')]) {
    // anyone may walk anywhere in the room
    g.computeBoundingBox();
    const { wing } = zone.actors[0].who, { R } = zone.area;
    const ends = wing ? [wing.r0, wing.r1].map(d => at(wing.psi, 0, 0, d)) : [[-R, 0, -R], [R, 0, R]];
    for (const [x, , z] of ends) g.boundingBox.expandByPoint(new THREE.Vector3(x, 1, z));
    g.boundingBox.expandByScalar(1.7);
    g.boundingBox.getBoundingSphere(g.boundingSphere);
  }
  return zone.actors;
}

// What people do while they look: each gets e, rising to 1 and falling again, and t, the seconds so far.
const HABITS = {
  // closer, to see how it was painted
  peer: { for: 3.6, do: (go, e, t) => { go('lean', -0.2 * e); go('nod', -0.05 * e); go('glance', 0.16 * e * sin(t * 1.6)); } },
  // head on one side
  ponder: { for: 3.2, do: (go, e, t, s) => { go('cock', 0.2 * e * s); go('glance', 0.12 * e * s); go('lean', 0.04 * e); } },
  // look at that
  point: { for: 2.8, arms: true, do: (go, e, t, s) => {
    go(s > 0 ? 'armR' : 'armL', (1.12 + 0.07 * sin(t * 5)) * e); go('twist', 0.12 * e * s); go('nod', 0.06 * e); go('glance', -0.3 * e * s * smooth((t - 1.1) / 0.4)); } },
  // yes, yes
  nod: { for: 2.2, do: (go, e, t) => { go('nod', -0.11 * e * max(0, sin(t * 6))); } },
  // up at the ceiling, and round the room
  gaze: { for: 4.4, do: (go, e, t, s) => { go('nod', 0.2 * e); go('glance', 0.75 * e * sin(t * 1.35) * s); go('twist', 0.24 * e * sin(t * 1.35) * s); } },
  // loosening up
  stretch: { for: 2.6, arms: true, do: (go, e, t) => { go('lean', 0.07 * e); go('nod', 0.08 * e); go('armL', -0.32 * e); go('armR', -0.32 * e); go('tilt', 0.04 * e * sin(t * 3)); } },
  // impatient, or humming
  rock: { for: 3.4, do: (go, e, t) => { go('sway', 0.018 * e * sin(t * 3.4)); go('tilt', -0.04 * e * sin(t * 3.4)); go('cock', 0.07 * e * sin(t * 3.4)); } },
};
const NAMES = Object.keys(HABITS);

const admire = ({ who: p, yaw }) => p.item ? yawTo(p.x, p.z, p.tx ?? p.item.pos[0], p.tz ?? p.item.pos[2]) : yaw;

// Off to another picture, or somewhere better to see this one: by the clear way, or round by the aisle.
function wander(a, away, walks) {
  const { who: p, area, rand } = a, { wing } = p;
  for (let i = 0; i < 14; i++) {
    let to, item, paths;
    if (wing) {
      const hung = wing.items.filter(it => it.d && (it === p.item || it.people.length < 3));
      item = i < 9 && hung.length > 1 ? hung[Math.floor(rand() * hung.length)] : p.item;
      if (!item) return;
      const side = rand() < 0.5 ? -1 : 1, across = side * (item.ow / 2 + 0.3 + rand() * 0.35), out = 0.9 + rand() * 1.1;
      to = { x: item.pos[0] + item.right[0] * across + item.nrm[0] * out, z: item.pos[2] + item.right[2] * across + item.nrm[2] * out,
        tx: item.pos[0] + item.right[0] * side * item.w * 0.12, tz: item.pos[2] + item.right[2] * side * item.w * 0.12 };
      if (!wing.visitorSpace(to.x, to.z, p)) continue;
      const aisle = q => { const [, d] = into(wing.psi, q.x, q.z), [x, , z] = at(wing.psi, 0, 0, d); return { x, z }; };
      paths = [[p, to], [p, aisle(p), aisle(to), to]];
    } else {
      const angle = Math.atan2(p.x, p.z) + (rand() - 0.5) * 1.5, r = max(area.block + 0.4, area.R * (0.5 + rand() * 0.3));
      to = { x: r * sin(angle), z: r * Math.cos(angle) };
      if (area.hallPeople.some(q => q !== p && hypot((q.to || q).x - to.x, (q.to || q).z - to.z) < 0.85)) continue;
      paths = [[p, to]];
    }
    if (hypot(to.x - p.x, to.z - p.z) < 0.6 || !away(to.x, to.z, 1.05)) continue;
    const clear = (x, z) => {
      if (!away(x, z, 0.95)) return false;
      if (wing) return wing.visitorWay(x, z, p);
      const r = hypot(x, z);
      return r > area.block + 0.25 && r < area.R - 0.7 && !(area.book && hypot(x - area.book.x, z - area.book.z) < area.book.r + 0.4) &&
        area.hallPeople.every(q => q === p || hypot(q.x - x, q.z - z) > 0.7);
    };
    for (const points of paths) {
      const path = pathOf(...points);
      if (!clearPath(path, clear, walks)) continue;
      a.walk = new Walk(path, 0.62 + rand() * 0.2);
      a.habit = null;
      p.to = to;
      if (wing) {
        p.item.people.splice(p.item.people.indexOf(p), 1);
        item.people.push(p);
        Object.assign(p, { item, tx: to.tx, tz: to.tz });
      } else a.yaw = rand() < 0.5 ? yawTo(to.x, to.z, 0, 0) : a.yaw;
      return;
    }
  }
}

export class Visitors {
  actors = [];
  elapsed = 0;

  // speaker: the visitor being talked to. visiting: a special guest the player has walked up to. going: where the player is walking to.
  update(world, dt, speaker = null, { visiting = null, going = null } = {}) {
    this.elapsed += Math.min(dt, 0.1);
    if (this.elapsed < TICK - 0.002) return;
    dt = this.elapsed; this.elapsed = 0;
    const { eye, plan, guest } = world;
    if (!eye || !plan || plan.deco) return;
    const half = Math.atan(Math.tan(world.camera.fov * PI / 360) * world.camera.aspect);
    // a little past the edges of the screen, and through any archway
    const seen = ({ x, z }) => {
      const d = hypot(x - eye.x, z - eye.z);
      return d < 14 && (d < 1 || abs(wrap(yawTo(eye.x, eye.z, x, z) - eye.yaw)) < half + 0.5 / d) && sight(plan, [eye.x, eye.z], [x, z]) > 0;
    };
    const here = this.actors.filter(a => a.area === plan && world.zoneOn.get(a.zone));
    const walks = zone => [...here, ...(guest?.wing.id === zone ? [guest.motion] : [])].filter(a => (a.zone || guest?.wing.id) === zone && a.walk).map(a => a.walk);
    const away = (x, z, gap) => hypot(eye.x - x, eye.z - z) > gap && (!going || hypot(going.x - x, going.z - z) > gap);

    for (const a of here) {
      if (!seen(a.who)) continue;
      this.live(a, dt, { eye, speaker, away, walks: () => walks(a.zone) });
      pose(a);
      world.dirty = true;
    }
    if (guest?.motion && plan.wings.includes(guest.wing) && world.zoneOn.get(guest.wing.id) && seen(guest)) {
      guest.motion.update(dt, { eye, talking: visiting === guest, still: !!going || visiting === guest, walks: walks(guest.wing.id) });
      world.dirty = true;
    }
  }

  live(a, dt, { eye, speaker, away, walks }) {
    const { who: p, body, rand } = a, { want } = body, t = a.time += dt;
    const go = (name, by) => { want[JOINT[name]] += by; };
    want.fill(0);
    const talking = p === speaker, w = a.walk;
    if (w && !(talking && w.pace === 0)) {
      w.step(dt, talking || hypot(eye.x - w.x, eye.z - w.z) < 0.95);
      p.x = w.x; p.z = w.z;
      const swing = sin(w.phase) * w.pace;
      go('legL', 0.27 * swing); go('legR', -0.27 * swing);
      if (!STILL_ARMS.includes(a.kind)) { go('armL', -0.2 * swing); go('armR', 0.2 * swing); }
      go('twist', 0.05 * swing); go('lean', -0.02 * w.pace);
      body.turn(w.yaw, dt);
      // there, or someone is in the way and staying: this will do
      if (w.done || w.held > 2.5) { a.walk = p.to = null; a.roamAt = t + (w.done ? 5 + rand() * 12 : 1.5); }
    } else {
      // whoever is being talked to faces the player, and whoever is with them listens in
      const friend = speaker && speaker !== p && speaker.item && speaker.item === p.item && !w;
      let yaw = admire(a);
      if (talking) yaw = yawTo(p.x, p.z, eye.x, eye.z);
      else if (friend) yaw += 0.7 * wrap(yawTo(p.x, p.z, speaker.x, speaker.z) - yaw);
      body.turn(yaw, dt);
      const { look, lean } = a;
      if (t > look.until) {
        look.until = t + 1.4 + rand() * 3;
        look.x = (rand() - 0.5) * 0.24; look.y = (rand() - 0.5) * (rand() < 0.3 ? 1.3 : 0.5); look.cock = (rand() - 0.5) * 0.12;
      }
      const f = talking || friend ? 0.25 : 1;
      go('nod', look.x * f); go('glance', look.y * f); go('cock', look.cock); go('twist', look.y * 0.22 * f);
      if (t > lean.until) { lean.until = t + 3 + rand() * 5; lean.x = lean.x > 0 ? -0.026 : 0.026; }
      go('sway', lean.x); go('tilt', -lean.x * 1.4);
      if (talking) {
        // talking with their hands
        a.said = (a.said || 0) + dt;
        const e = smooth(a.said / 0.4) * (0.35 + 0.65 * max(0, sin(a.said * 1.3 + 0.6)));
        go('nod', -0.07 * e * sin(a.said * 5));
        if (!STILL_ARMS.includes(a.kind)) { go('armL', e * (0.3 + 0.14 * sin(a.said * 4.4))); if (a.kind !== 'nan') go('armR', e * (0.22 + 0.14 * sin(a.said * 4.4 + 1))); }
      } else {
        a.said = 0;
        const h = a.habit;
        if (friend) go('nod', -0.05 * max(0, sin(t * 3)));
        else if (h) {
          const s = t - h.start;
          h.do(go, smooth(s / 0.5) * smooth((h.for - s) / 0.5), s, h.side);
          if (s > h.for) { a.habit = null; a.habitAt = t + 1.5 + rand() * 4.5; }
        } else if (t > a.habitAt) {
          const name = NAMES[Math.floor(rand() * NAMES.length)], h = HABITS[name];
          if (h.arms && STILL_ARMS.includes(a.kind) || !p.item && (name === 'peer' || name === 'point')) a.habitAt = t + 0.3;
          else a.habit = { ...h, start: t, side: a.kind !== 'nan' && rand() < 0.5 ? 1 : -1 };
        } else if (!speaker && t > a.roamAt) {
          a.roamAt = t + 2 + rand() * 3;
          wander(a, away, walks());
        }
      }
    }
    body.ease(dt);
  }
}

