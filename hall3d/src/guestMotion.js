// What a special guest does while they are here: breathes, looks about, shifts their weight, has a habit of their own
// every few seconds, and now and then takes a short walk. All of it eases, and all of it rests in their own pose.
import { smooth, clamp, rng } from './geo.js';
import { wrap, yawTo } from './plan.js';
import { JOINTS } from './guestRig.js';
import { Body, Walk, clearPath, pathOf } from './motion.js';

const { sin, cos, abs, PI, hypot, max } = Math;
const TAU = PI * 2;

// Turns are [x, y, z]: x back (+) or forward (-), an arm or leg up in front (+); y to their left (+); z tilting to their left (+).
// look: how far the head goes, sideways and up or down. walk: how far the legs swing (none: they stay put).
// up: how much they straighten to walk. habit(go, e, t, m): e rises to 1 and falls again over `for` seconds.
const WAYS = [
  // Vera swings her folding stool and nods at the good ones
  { look: [0.55, 0.14], walk: 0.15, arms: [0, 0.12], for: 3.4, habit: (go, e, t) => {
    go('armR', 0.2 * e * sin(t * 3.6)); go('prop', 0.13 * e * sin(t * 3.6 - 0.7)); go('head', -0.13 * e * max(0, sin(t * 5)), 0, 0.05 * e); } },
  // Artie leans in with his loupe
  { look: [0.24, 0.07], walk: 0.24, arms: [0, 0.03], up: 0.24, for: 4.2, habit: (go, e, t) => {
    go('waist', -0.16 * e, 0.14 * e * sin(t * 1.5)); go('head', -0.05 * e, 0.08 * e * sin(t * 1.5 + 0.5)); } },
  // Kit bounces a heel and tilts her head at the frame she brought
  { look: [0.5, 0.15], walk: 0.23, arms: [0, 0.05], for: 3, habit: (go, e, t) => {
    go('legL', 0.12 * e * abs(sin(t * 6.5))); go('head', -0.05 * e, -0.22 * e, -0.16 * e); go('waist', 0, 0, 0.035 * e * sin(t * 6.5)); } },
  // Jo rocks on her heels, crouched, and looks right round
  { look: [0.62, 0.24], for: 3.6, habit: (go, e, t) => {
    go('waist', 0.06 * e * sin(t * 4), 0, 0.05 * e * sin(t * 2)); go('head', 0.16 * e, 0.42 * sin(t * 1.75) * e, 0.1 * e * sin(t * 1.75)); } },
  // Nils sweeps the room with his binoculars
  { look: [0.2, 0.06], walk: 0.24, arms: [0.12, 0], for: 5.4, habit: (go, e, t) => {
    go('waist', 0, 0.36 * e * sin(t * 1.16)); go('head', 0.05 * e * sin(t * 0.9), 0.17 * e * sin(t * 1.16)); } },
  // Lottie and Sal lean together and laugh
  { look: [0.4, 0.1], walk: 0.14, for: 3.4, pair: true, habit: (go, e, t) => {
    const ha = e * abs(sin(t * 9));
    go('waist', 0.05 * ha, 0, -0.07 * e); go('head', 0.09 * e + 0.05 * ha, -0.25 * e, -0.05 * e);
    go('armR', -0.05 * ha, 0, 0.08 * e); go('armL', -0.12 * e - 0.04 * ha, 0.3 * e, 0.07 * e); } },
  // Minna flutters her fan
  { look: [0.48, 0.12], walk: 0.12, arms: [0, 0], for: 3.8, habit: (go, e, t) => {
    go('prop', 0.13 * e * sin(t * 15), 0.05 * e * sin(t * 15), 0.05 * e); go('armR', 0.05 * e, 0.06 * e); go('head', 0.07 * e, -0.2 * e, 0.07 * e); } },
  // Odell jingles his keys
  { look: [0.55, 0.16], for: 3, habit: (go, e, t) => {
    go('armR', 0.1 * e + 0.05 * e * sin(t * 13), 0, 0.04 * e * sin(t * 11)); go('prop', 0.26 * e * sin(t * 13 - 0.9), 0, 0.2 * e * sin(t * 11)); go('head', -0.08 * e, 0.14 * e); } },
  // Inez brings the camera up, lines up a shot, and lowers it
  { look: [0.4, 0.12], walk: 0.23, arms: [0, 0], for: 4.4, habit: (go, e, t) => {
    const up = 0.62 * e;
    go('armL', up); go('armR', up); go('head', -0.12 * e, -0.08 * e, -0.22 * e); go('waist', 0.03 * e, 0.17 * e * sin(t * 1.3)); } },
  // Basil makes his point with a raised hand
  { look: [0.5, 0.12], walk: 0.2, arms: [0, 0.03], for: 3.6, habit: (go, e, t) => {
    go('armL', 0.16 * e * sin(t * 5.2), 0.1 * e * sin(t * 2.6), -0.09 * e); go('head', -0.06 * e * sin(t * 5.2), 0.1 * e); go('waist', 0, 0.08 * e * sin(t * 2.6)); } },
  // Faye tosses her ponytail and taps a foot
  { look: [0.5, 0.15], for: 3.2, habit: (go, e, t) => {
    go('head', 0.03 * e, 0.24 * e * sin(t * 2.6), 0.07 * e); go('prop', 0.1 * e * sin(t * 5.2), 0.3 * e * sin(t * 2.6 - 1), 0.12 * e * sin(t * 5.2)); go('legL', 0.06 * e * abs(sin(t * 6))); } },
  // Remy keeps to the beat on one foot, and spins when there is room
  { look: [0.3, 0.1], for: 5.2, habit: (go, e, t, m) => {
    const beat = t * TAU * 0.9;
    go('waist', -0.05 * e * abs(sin(beat)), 0.07 * e * sin(beat), 0.05 * e * sin(beat)); go('head', -0.13 * e * abs(sin(beat)), 0, 0.07 * e * sin(beat));
    go('armL', 0, 0.16 * e * sin(beat), 0.12 * e * sin(beat - 0.8)); go('legL', 0.07 * e * sin(beat));
    if (m.spins) m.spin = TAU * smooth((t - 1.5) / 1.5); } },
];

export class GuestMotion {
  constructor(who, pose) {
    const { index } = who.guest, [body] = who.meshes;
    this.who = who; this.pose = pose; this.way = WAYS[index];
    this.rand = rng(index * 977 + 31);
    this.rest = body.rotation.y - (who.yaw + PI);    // turned a little from square on, as drawn
    this.scale = body.scale.y;
    this.body = new Body(JOINTS.length * 3 + 1, body.rotation.y);
    body.geometry.userData.pivots.forEach((p, i) => pose.pivot.value[i].fromArray(p));
    this.time = this.rand() * 9;
    this.look = { until: 0, y: 0, x: 0 };
    this.lean = { until: 0, x: 0 };
    this.habitAt = this.time + 1.4;
    this.roamAt = this.time + 4 + this.rand() * 4;
    this.home = { x: who.x, z: who.z };
    this.spin = this.bob = 0;
    this.settle(0);
  }

  // eye: where the player is. talking: they are here to see this guest. still: no setting off just now.
  // walks: everyone else on their way somewhere.
  update(dt, { eye, talking, still, walks }) {
    const { who, way, body, rand } = this, { want } = body, t = this.time += dt;
    const go = (joint, x = 0, y = 0, z = 0) => { const i = JOINTS.indexOf(joint) * 3; want[i] += x; want[i + 1] += y; want[i + 2] += z; };
    want.fill(0);
    this.bob = 0;
    const w = this.walk;
    if (w) {
      w.step(dt, talking || hypot(eye.x - w.x, eye.z - w.z) < who.space + 0.5);
      who.x = w.x; who.z = w.z;
      const swing = sin(w.phase) * w.pace;
      go('legL', way.walk * swing); go('legR', -way.walk * swing);
      if (way.arms) { go('armL', -way.arms[0] * swing); go('armR', way.arms[1] * swing); }
      go('waist', (way.up || 0) * w.pace, 0.03 * swing);
      this.bob = 0.012 * abs(swing);
      body.turn(w.yaw + PI, dt);
      if (w.done || w.held > 0.5) {
        // stopped, wherever that is: face back to where people stand to look at them
        this.walk = who.to = null;
        who.yaw = yawTo(who.cx, who.cz, who.x, who.z);
        this.look.until = 0;
      }
    } else {
      body.turn(who.yaw + PI + this.rest, dt);
      // a look somewhere, held; often at whoever is looking at them
      const { look, lean } = this;
      if (t > look.until) {
        look.until = t + 1.5 + rand() * 2.8;
        look.you = rand() < 0.4;
        look.y = (rand() * 2 - 1) * way.look[0]; look.x = (rand() * 2 - 1) * way.look[1];
      }
      let { x, y } = look;
      if (talking || look.you) {
        y = clamp(wrap(yawTo(who.x, who.z, eye.x, eye.z) - body.facing), -way.look[0], way.look[0]);
        x = 0;
      }
      go('head', x, y); go('waist', 0, y * 0.22);
      if (way.pair) { go('armL', x * 0.6, -y * 0.7); go('armR', 0, -y * 0.12); }
      // weight from one foot to the other
      if (t > lean.until) { lean.until = t + 3.5 + rand() * 4.5; lean.x = lean.x > 0 ? -0.022 : 0.022; }
      want[want.length - 1] = lean.x;
      go('waist', 0, 0, -lean.x * 1.5);
      const h = t - this.habitAt;
      if (h > way.for) { this.habitAt = t + 3.5 + rand() * 3.5; this.busy = false; this.spin = 0; }
      else if (h > 0) {
        if (!this.busy) { this.busy = true; this.spins = !talking && rand() < 0.55 && hypot(eye.x - who.x, eye.z - who.z) > 1.7; }
        way.habit(go, smooth(h / 0.55) * smooth((way.for - h) / 0.55), h, this);
      } else if (!talking && !still && way.walk && t > this.roamAt) this.roam(eye, walks);
    }
    this.settle(dt);
  }

  // breathe, and hand it all to the graphics chip
  settle(dt) {
    const { pose, who, scale, body } = this, breath = sin(this.time * TAU / 3.7);
    body.ease(dt);
    const { now } = body, { turn, sway } = pose;
    turn.value.forEach((v, i) => v.fromArray(now, i * 3));
    turn.value[0].x += 0.011 * breath;
    turn.value[1].x -= 0.007 * breath;
    if (!this.way.pair) { turn.value[2].z -= 0.012 * breath; turn.value[3].z += 0.012 * breath; }
    sway.value.set(now[now.length - 1] / scale, 0.0035 * breath / scale, 0);
    const [solid, shade, twin] = who.meshes;
    for (const mesh of who.meshes) { mesh.position.set(who.x, mesh === shade ? 0 : this.bob, who.z); mesh.rotation.y = body.facing; }
    solid.rotation.y = twin.rotation.y = body.facing + this.spin;
    for (const mesh of who.meshes) mesh.updateMatrixWorld(true);
  }

  // A few steps one way or another, never into anyone or in the way of a picture; the next walk may bring them back.
  roam(eye, walks) {
    const { who, rand, home } = this, { wing, space, cx, cz } = who;
    this.roamAt = this.time + 9 + rand() * 9;
    const off = (x, z, gap) => hypot(eye.x - x, eye.z - z) > space + gap && wing.people.every(q => hypot(q.x - x, q.z - z) > space + 0.3);
    const depth = hypot(home.x - cx, home.z - cz), away = hypot(who.x - home.x, who.z - home.z) > 0.3;
    for (let i = 0; i < 24; i++) {
      const angle = rand() * TAU, far = 0.6 + rand() * 1.1;
      const to = away && !i ? home : { x: home.x + far * sin(angle), z: home.z + far * cos(angle) }, { x, z } = to;
      if (hypot(x - who.x, z - who.z) < 0.5 || hypot(x - cx, z - cz) < Math.min(3, depth) || !off(x, z, 0.6) || !wing.visitorSpace(x, z, who)) continue;
      const path = pathOf(who, to);
      if (!clearPath(path, (x, z) => off(x, z, 0.5) && wing.visitorWay(x, z, who), walks)) continue;
      this.walk = new Walk(path, 0.6);
      who.to = to;
      return;
    }
  }
}
