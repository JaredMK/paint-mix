// How people in the museum move: every joint eases twice on its way to where it is wanted, so nothing starts or stops
// with a jerk, and a walk's steps are as long as the ground covered, so feet don't slide.
import { clamp, lerp } from './geo.js';
import { wrap } from './plan.js';

const EASE = 0.4;    // seconds to get going, and to stop
const STEP = 0.44;   // one step
const GRAIN = 0.1;   // a path is a string of points this far apart

// from one place to another by way of any others, with the corners walked round
export function pathOf(...points) {
  let path = [];
  points.slice(1).forEach((b, i) => {
    const a = points[i], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.z - a.z) / GRAIN));
    for (let j = i ? 1 : 0; j <= n; j++) path.push({ x: lerp(a.x, b.x, j / n), z: lerp(a.z, b.z, j / n) });
  });
  if (points.length > 2) {
    for (let k = 0; k < 14; k++) {
      path = path.map((q, i) => i && i < path.length - 1 ?
        { x: (path[i - 1].x + q.x * 2 + path[i + 1].x) / 4, z: (path[i - 1].z + q.z * 2 + path[i + 1].z) / 4 } : q);
    }
  }
  return path;
}

export class Walk {
  constructor(path, speed) {
    this.path = path;
    this.far = [0];
    for (let i = 1; i < path.length; i++) this.far.push(this.far[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].z - path[i - 1].z));
    this.length = this.far[this.far.length - 1];
    this.speed = Math.min(speed, this.length / EASE * 0.6);
    this.time = this.length / this.speed + EASE;
    this.steps = Math.max(1, Math.round(this.length / STEP));    // whole steps: they finish with their feet together
    this.t = -0.45;                                              // turn that way first
    this.flow = 1; this.held = 0;
    this.pace = this.phase = 0;
    this.place(0);
  }
  place(s) {
    const { path, far } = this;
    let i = this.i || 1;
    while (i < path.length - 1 && far[i] < s) i++;
    this.i = i;
    const u = clamp((s - far[i - 1]) / (far[i] - far[i - 1] || 1), 0, 1), a = path[i - 1], b = path[i];
    this.x = lerp(a.x, b.x, u); this.z = lerp(a.z, b.z, u);
    // looking a little way ahead
    const on = path[Math.min(path.length - 1, i + 2)], off = path[Math.max(0, i - 1)];
    this.yaw = Math.atan2(off.x - on.x, off.z - on.z);
  }
  // on they go, or, held up, they slow to a stop and wait
  step(dt, held) {
    this.flow = clamp(this.flow + (held ? -dt : dt) / 0.25, 0, 1);
    this.held = held ? this.held + dt : 0;
    const t = this.t = Math.min(this.time, this.t + dt * this.flow), e = EASE, end = this.time - t;
    const s = this.speed * (t < 0 ? 0 : t < e ? t * t / (2 * e) : end < e ? this.time - e - end * end / (2 * e) : t - e / 2);
    this.place(s);
    this.pace = clamp(Math.min(t, end) / e, 0, 1) * this.flow;
    this.phase = clamp(s / this.length, 0, 1) * this.steps * Math.PI;
    this.done = end <= 0;
  }
}

// a set of eased turns, and which way they face
export class Body {
  constructor(channels, facing) {
    this.want = new Float32Array(channels); this.soft = this.want.slice(); this.now = this.want.slice();
    this.facing = facing;
    this.rate = 0;
  }
  turn(to, dt) {
    const push = clamp((wrap(to - this.facing) * 5 - this.rate) * Math.min(1, dt * 8), -14 * dt, 14 * dt);
    this.rate = clamp(this.rate + push, -3, 3);
    this.facing = wrap(this.facing + this.rate * dt);
  }
  ease(dt) {
    const { want, soft, now } = this, k = 1 - Math.exp(-dt * 13);
    for (let i = 0; i < now.length; i++) { soft[i] += (want[i] - soft[i]) * k; now[i] += (soft[i] - now[i]) * k; }
  }
}

// clear all the way: no one, nothing and no other walk in it
export const clearPath = (path, clear, walks = []) => path.every(({ x, z }) => clear(x, z) &&
  walks.every(w => w.path.every(q => Math.hypot(q.x - x, q.z - z) > 0.62)));
