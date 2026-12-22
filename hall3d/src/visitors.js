// A few quiet steps, then a long look. Only move vertices in the visitor's
// own part of the shared room meshes. The reflection uses the same geometry.
import * as THREE from 'three';
import { smooth, rng, lerp } from './geo.js';
import { wrap, yawTo, sight } from './plan.js';

const v = new THREE.Vector3(), root = new THREE.Matrix4(), joint = new THREE.Matrix4();
const pivotBack = new THREE.Matrix4(), rotation = new THREE.Euler();
const turn = (from, to, t) => from + wrap(to - from) * smooth(t);

function pose(a, yaw, stride = 0, nod = 0, glance = 0, gesture = 0) {
  const { who, sc, bounds, clay, shade } = a;
  const put = (attr, src, start, end, origin, matrix, normal = false) => {
    for (let i = start; i < end; i++) {
      v.fromArray(src, (i - origin) * 3);
      if (normal) v.transformDirection(matrix); else v.applyMatrix4(matrix);
      v.toArray(attr.array, i * 3);
    }
  };
  a.facing = yaw;
  root.makeRotationY(yaw).setPosition(who.x, 0, who.z);
  put(shade.position, a.shadow, a.shadowAt, a.shadowEnd, a.shadowAt, root);
  for (let part = 0; part < 6; part++) {
    // Torso, left and right leg, left and right sleeve, then head.
    const side = part % 2 ? -1 : 1, leg = part <= 2, head = part === 5;
    const pivot = (head ? 1.49 : leg ? 0.86 : 1.338) * sc;
    const swing = leg ? side * stride : ['snob', 'grump', 'gush'].includes(a.kind) ? 0 : -side * stride * 0.73 + gesture;
    joint.makeRotationFromEuler(rotation.set(head ? nod : part ? swing : 0, head ? glance : 0, 0));
    joint.setPosition(0, pivot, 0).multiply(pivotBack.makeTranslation(0, -pivot, 0)).premultiply(root);
    const start = bounds[part], end = bounds[part + 1];
    put(clay.position, a.pos, start, end, bounds[0], joint);
    put(clay.normal, a.norm, start, end, bounds[0], joint, true);
  }
  for (const attr of [clay.position, clay.normal, shade.position]) {
    const shadow = attr === shade.position;
    const start = shadow ? a.shadowAt : bounds[0], end = shadow ? a.shadowEnd : bounds[6];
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
    const { x, z, yaw, seed } = a.who;
    const start = a.bounds[0] * 3, end = a.bounds[6] * 3;
    Object.assign(a, { clay, shade, zone: zone.name, area: zone.area, x, z, yaw, rand: rng(seed),
      pos: a.pos || clay.position.array.slice(start, end), norm: a.norm || clay.normal.array.slice(start, end),
      shadow: shade.position.array.slice(a.shadowAt * 3, a.shadowEnd * 3) });
    pose(a, yaw);
  }
  for (const attr of [clay.position, clay.normal, shade.position]) attr.clearUpdateRanges();
  for (const g of [geometry('clay'), geometry('shade')]) {
    g.computeBoundingBox(); g.boundingBox.expandByScalar(1.7);
    g.boundingBox.getBoundingSphere(g.boundingSphere);
  }
  return zone.actors;
}

// Stay off sightlines and away from furniture, the player and other visitors.
// A guest takes a few steps back for a better look, then returns on a later turn.
function stroll(a, eye) {
  const { who: p, area } = a;
  const back = Math.hypot(p.x - a.x, p.z - a.z) > 0.35;
  const angle = p.item ? p.item.yaw : Math.atan2(-p.x, -p.z);
  for (const offset of [0, 0.6, -0.6, 1, -1]) {
    const d = p.item ? 0.72 : 1.6;
    const x = back ? a.x : a.x + d * Math.sin(angle + offset);
    const z = back ? a.z : a.z + d * Math.cos(angle + offset);
    const clear = (x, z) => {
      if (Math.hypot(eye.x - x, eye.z - z) < 0.95) return false;
      if (p.wing) return p.wing.visitorSpace(x, z, p);
      if (area.book && Math.hypot(x - area.book.x, z - area.book.z) < area.book.r + 0.4) return false;
      const radius = Math.hypot(x, z);
      return radius > Math.max(area.block + 0.25, area.R * 0.5) && radius < area.R - 0.7 &&
        area.hallPeople.every(q => q === p || Math.hypot(q.x - x, q.z - z) > 0.77);
    };
    let ok = true;
    for (let i = 1; i <= 16; i++) if (!clear(lerp(p.x, x, i / 16), lerp(p.z, z, i / 16))) { ok = false; break; }
    if (ok) return { a, x, z, x0: p.x, z0: p.z, yaw: yawTo(p.x, p.z, x, z), time: 0, duration: d / 0.72 };
    if (back) break;
  }
}

const admire = a => {
  const p = a.who;
  return p.item ? yawTo(p.x, p.z, p.item.pos[0], p.item.pos[2]) : a.yaw;
};

export class Visitors {
  actors = [];
  wait = 1.2;
  elapsed = 0;
  next = 0;
  speaker = null;

  update(world, dt, speaker = null) {
    this.elapsed += Math.min(dt, 0.1);
    if (this.elapsed < 1 / 20) return;
    dt = this.elapsed; this.elapsed = 0;
    const { eye, plan } = world;
    if (!eye || !plan || plan.deco) return;
    let m = this.move;
    // A tap interrupts the walk. A second admirer turns to listen.
    if (speaker !== this.speaker) {
      this.speaker = speaker;
      if (m?.talking && !speaker) {
        m.returning = true; m.time = 0; m.from = m.a.facing; m.other = m.friend?.facing;
        this.wait = 2;
      } else {
        if (m && m.a.who !== speaker) pose(m.a, admire(m.a));
        if (m?.friend) pose(m.friend, admire(m.friend));
        const a = speaker && this.actors.find(a => a.who === speaker);
        const friend = a?.who.item && this.actors.find(b => b !== a && b.who.item === a.who.item);
        this.move = m = a && { a, friend, time: 0, talking: true, from: a.facing };
        this.wait = 2;
        world.dirty = true;
      }
    }
    if (!m) {
      this.wait -= dt;
      if (this.wait > 0) return;
      this.wait = 1.6;
      const half = Math.atan(Math.tan(world.camera.fov * Math.PI / 360) * world.camera.aspect);
      const visible = this.actors.filter(a => {
        if (a.area !== plan || !world.zoneOn.get(a.zone)) return false;
        const { x, z } = a.who;
        return Math.hypot(x - eye.x, z - eye.z) < 12 && Math.abs(wrap(yawTo(eye.x, eye.z, x, z) - eye.yaw)) < half &&
          sight(plan, [eye.x, eye.z], [x, z]) === 1;
      });
      if (!visible.length) return;
      const a = visible[this.next++ % visible.length];
      m = this.move = stroll(a, eye) || { a, time: 0, looking: true };
    }
    m.time += dt;
    const { a, friend, time: t } = m, p = a.who;
    if (m.returning) {
      pose(a, turn(m.from, admire(a), t / 0.7));
      if (friend) pose(friend, turn(m.other, admire(friend), t / 0.7));
      if (t >= 0.7) this.move = null;
    } else if (m.talking) {
      if (t > 1.6) return;
      const angle = yawTo(p.x, p.z, eye.x, eye.z), f = smooth(t / 0.65), nod = Math.sin(t * 9) * Math.sin(Math.PI * Math.min(1, t / 1.4));
      pose(a, turn(m.from, angle, f), 0, -0.11 * nod, 0, 0.31 * Math.abs(nod));
      if (friend) {
        const b = friend.who, by = yawTo(b.x, b.z, p.x, p.z);
        pose(friend, turn(admire(friend), by, f * 0.7), 0, -0.08 * nod);
      }
    } else if (m.looking) {
      const f = Math.sin(Math.PI * Math.min(1, t / 2));
      pose(a, admire(a), 0, 0.18 * f, -0.38 * f);
      if (t >= 2) this.move = null;
    } else {
      const u = Math.max(0, Math.min(1, (t - 0.64) / m.duration));
      const x = lerp(m.x0, m.x, u), z = lerp(m.z0, m.z, u);
      if (a.area !== plan || Math.hypot(eye.x - x, eye.z - z) < 0.88) {
        this.move = null;
        pose(a, admire(a));
      } else {
        p.x = x; p.z = z;
        const end = t - m.duration - 0.64;
        const yaw = u < 1 ? turn(admire(a), m.yaw, t / 0.64) : turn(m.yaw, admire(a), end / 0.64);
        pose(a, yaw, 0.22 * Math.sin(u * Math.PI * (p.item ? 2 : 4)));
        if (end >= 0.64) { this.move = null; this.wait = 3 + a.rand() * 3; }
      }
    }
    world.dirty = true;
  }
}
