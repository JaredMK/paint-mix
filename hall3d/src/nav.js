// The visitor: where they stand, which way they look, and how a tap, a drag or a button moves them.
// Walking is always a glide across the floor to a place that was chosen (a tap, a picture, a room): never a joystick,
// never a swipe. The glide speeds up gently, keeps a steady pace and slows down gently, and the head never bobs.
import { K, at, into, wrap, yawTo, sight, walkable, nearestWalk, whereIs, clearWalk, route, smoothWalk, stanceOf, xf, xfYaw, areaOf, areaOfRoom } from './plan.js';
import { LABEL } from './gallery.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const AH = K.archW / 2, SP = K.spring;
const LOOK = { lo: -52 * DEG, hi: 72 * DEG, zoom: 3.4, turn: 2.7 };
const LONG = 4.2;                      // the longest a walk takes, in seconds: a far one is walked the whole way, only quicker
const PACE = 3.6;                      // footsteps never fall faster than a walk at this speed
const STRIDE = 0.64;                   // a footstep this often
const ROPE_DEEP = 3.4;                 // how far the roped-off passage runs back (hall.js)

// ---- a glide: speed up, keep going, slow down ----
function profile(len, v0) {
  let vc = Math.max(clamp(2.6 + 0.26 * len, 3.0, 6.0), len / LONG);
  const k = clamp(len / 2.5, 0.55, 1) * clamp(vc / 6, 1, 2), ta = 0.42 * k, td = 0.62 * k;
  v0 = clamp(v0, 0, Math.min(vc, 1.25 * len / (ta + td)));
  let da = ta * (v0 + vc) / 2, dd = td * vc / 2;
  if (da + dd > len) { vc = (2 * len - ta * v0) / (ta + td); da = ta * (v0 + vc) / 2; dd = td * vc / 2; }
  const tc = Math.max(0, (len - da - dd) / vc);
  return { len, v0, vc, ta, td, tc, da, T: ta + tc + td };
}
function travelled(p, t) {
  if (t <= 0) return 0;
  if (t >= p.T) return p.len;
  if (t < p.ta) { const x = t / p.ta; return p.v0 * t + (p.vc - p.v0) * p.ta * (x * x * x - x * x * x * x / 2); }
  if (t < p.ta + p.tc) return p.da + p.vc * (t - p.ta);
  const y = (p.T - t) / p.td;
  return p.len - p.vc * p.td * (y * y * y - y * y * y * y / 2);
}
function speedAt(p, t) {
  if (t <= 0) return p.v0;
  if (t >= p.T) return 0;
  if (t < p.ta) { const x = t / p.ta; return p.v0 + (p.vc - p.v0) * x * x * (3 - 2 * x); }
  if (t < p.ta + p.tc) return p.vc;
  const y = (p.T - t) / p.td;
  return p.vc * y * y * (3 - 2 * y);
}
// the place `s` metres along a walk
function along(path, s) {
  const { pts, acc } = path;
  if (s <= 0) return pts[0];
  if (s >= path.len) return pts[pts.length - 1];
  let lo = 0, hi = acc.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (acc[m] <= s) lo = m; else hi = m; }
  const f = (s - acc[lo]) / (acc[hi] - acc[lo] || 1), a = pts[lo], b = pts[hi];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
// ease towards a value the way a steady hand turns a head: no snap, no overshoot, never faster than `cap`
function spring(cur, vel, to, tau, cap, dt, turn) {
  const n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n, k = 1 / (tau * tau), c = 2 / tau;
  for (let i = 0; i < n; i++) {
    const err = turn ? wrap(to - cur) : to - cur;
    vel += (k * err - c * vel) * h;
    if (vel > cap) vel = cap; else if (vel < -cap) vel = -cap;
    cur += vel * h;
  }
  return [turn ? wrap(cur) : cur, vel];
}

export class Nav {
  // hooks: ctx(c), toast(text), quick(item), fade(on), step(speed, floor), enter(where, wing, was), used(what), leave(),
  //        tap() (true: the tap was for something else)
  constructor(world, hooks = {}) {
    this.world = world; this.hooks = hooks; this.plan = null; this.el = null;
    this.x = 0; this.z = 0; this.yaw = 0; this.pitch = 0;
    this.zoom = 1; this.zoomT = 1;
    this.vy = 0; this.vp = 0; this.fling = false;
    this.walk = null; this.hold = null; this.tele = null;
    this.ring = { x: 0, z: 0, a: 0, to: 0, sx: NaN, sz: NaN, sa: -1 };
    this.w = 1; this.h = 1; this.inset = { top: 0, bottom: 0 };
    this.ctx = { where: '', wing: null, item: null, bay: null, canBack: false, walking: false };
    this.ptr = new Map(); this.drag = null; this.pinch = null; this.hov = null;
    this.locked = false; this.since = 0; this.tick = 0;
    this.last = { x: NaN, z: NaN, yaw: NaN, pitch: NaN, fov: NaN };
    this._a = {}; this._aim = { yaw: null, pitch: null, tau: 0.25, cap: LOOK.turn };
  }
  say(name, ...a) { const f = this.hooks[name]; return f ? f(...a) : undefined; }

  // plan: the great hall's, with every hall of the museum in plan.areas. this.plan is the hall the visitor is in: every
  // place and angle here is in that hall's own frame, and is changed over on the way through a passage or down the stairs
  setPlan(plan, here = plan) {
    this.root = plan;
    this.useArea(here);
    this.last.x = NaN;                 // the floor may have changed even at the same x/z bookmark
    this.walk = null; this.hold = null; this.tele = null; this.fling = false;
    this.ctx = { where: '', wing: null, item: null, bay: null, canBack: false, walking: false };
  }
  useArea(a) {
    this.plan = a;
    this.bayAt = new Map();
    for (const b of a.bays) this.bayAt.set(this.slot(b.psi), b);
  }
  // through to the next hall: the same place and the same walk, told in that hall's frame
  switchTo(o) {
    const a = this.plan, P = (x, z) => xf(a, o, x, z), Y = y => xfYaw(a, o, y), dy = a.frame.y - o.frame.y;
    [this.x, this.z] = P(this.x, this.z); this.yaw = Y(this.yaw);
    const w = this.walk, h = this.hold, r = this.ring;
    if (w) {
      w.path.pts = w.path.pts.map(q => P(q[0], q[1]));
      if (w.end.yaw != null) w.end.yaw = Y(w.end.yaw);
      if (w.point) { const q = P(w.point[0], w.point[2]); w.point = [q[0], w.point[1] + dy, q[1]]; }
      w.lastYaw = Y(w.lastYaw); w.item = null;
    }
    if (h && h.yaw != null) { h.yaw = Y(h.yaw); h.bay = null; }
    [r.x, r.z] = P(r.x, r.z);
    this.useArea(o); this.world.setArea(o);
    this.last.x = NaN;
    this.say('area', o);
    if (w && w.next) { const f = w.next; w.next = null; f(); }
  }
  // the way from this hall towards another (the lower hall and the wing are each reached from the great hall)
  linkTo(o) { const a = this.plan; return a === o ? null : a.sub ? a.entry : o.via; }
  // walk through to another hall, then do `fn` there (the walk is not broken off at the join)
  cross(o, fn) {
    const a = this.plan;
    if (!o || a === o) { fn(); return; }
    if (a.sub && o.sub) { this.cross(this.root, () => this.cross(o, fn)); return; }
    const b = this.linkTo(o), q = at(b.psi, 0, 0, a.R + b.link.own + 0.5);
    this.goTo(q[0], q[2], { yaw: b.psi, next: fn });
  }
  toLink(b) {
    const o = b.link.area, from = this.plan;
    this.cross(o, () => {
      if (o.sub) { const m = this.midSpot(); this.goTo(m.x, m.z, { yaw: m.yaw }); return; }
      const v = from.via || o.entry, t = at(v.psi, 0, 0, o.R - 2.6);
      this.goTo(t[0], t[2], { yaw: wrap(v.psi + Math.PI) });
    });
  }
  slot(a) { const N = this.plan.N; return ((Math.round(a / this.plan.step) % N) + N) % N; }
  resize(w, h) { this.w = w; this.h = h; this.last.fov = NaN; }

  // ---- the view ----
  tans() { const tv = Math.tan(this.world.fov0 * DEG / 2) / this.zoom; return [tv * this.w / this.h, tv]; }
  fovNow() { return 2 * Math.atan(Math.tan(this.world.fov0 * DEG / 2) / this.zoom) / DEG; }
  // the way a point on the screen looks out into the room
  ray(px, py) {
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), sp = Math.sin(this.pitch), cp = Math.cos(this.pitch);
    const [th, tv] = this.tans(), a = (2 * px / this.w - 1) * th, b = (1 - 2 * py / this.h) * tv;
    const d = [-sy * cp + cy * a + sy * sp * b, sp + cp * b, -cy * cp - sy * a + cy * sp * b];
    const l = Math.hypot(d[0], d[1], d[2]);
    return [d[0] / l, d[1] / l, d[2] / l];
  }
  // where to stand for a picture, and how far to tip the head so it sits between the bars at the top and bottom of the screen
  stance(it) {
    const tv = Math.tan(this.world.fov0 * DEG / 2), th = tv * this.w / this.h;
    const free = clamp((this.h - this.inset.top - this.inset.bottom) / this.h, 0.5, 1);
    return stanceOf(it, th * 0.94, tv * free * 0.94);
  }
  pitchFor(it, back) {
    const tv = Math.tan(this.world.fov0 * DEG / 2);
    return Math.atan2(it.cy - K.eye, back) - Math.atan((this.inset.bottom - this.inset.top) * tv / this.h);
  }

  // ---- what is where ----
  // what a point is in: the hall, a passage or a room, and how high the air goes there; null inside a wall
  spaceAt(x, z, out = {}) {
    const p = this.plan, b = this.bayAt.get(this.slot(Math.atan2(-x, -z)));
    const [lx, d] = into(b.psi, x, z);
    out.bay = b; out.lx = lx; out.d = d; out.floor = 0;
    if (d <= p.R) { out.kind = 'hall'; out.top = p.H + K.corniceH; return out; }
    if (b.kind === 'wall') return null;
    const ax = Math.abs(lx), w = b.wing;
    if (w && d > p.r0) { if (ax > w.hw || d > w.r1) return null; out.kind = 'room'; out.top = K.galH; return out; }
    const deep = w ? p.r0 : b.kind === 'entry' ? p.R + K.vest : b.kind === 'rope' ? p.R + ROPE_DEEP : b.kind === 'link' ? p.R + b.link.own + 0.6 : p.R + 0.4;
    if (ax > AH || d > deep) return null;
    out.kind = 'tunnel'; out.floor = p.floorY(x, z); out.top = out.floor + SP + Math.sqrt(AH * AH - lx * lx);
    return out;
  }
  // follow a line of sight from o along d (a unit vector) until it meets the floor, a wall or a roof
  cast(o, d) {
    const A = this._a, end = 80;
    if (!this.spaceAt(o[0], o[2], A)) return null;
    let t0 = 0, fk = A.kind, fb = A.bay;
    // Test the local floor as well as the vault at every point: a flight may rise into
    // a horizontal ray or a descending ray may continue below the main rotunda's floor.
    for (let t = 0.1; ; t += 0.1) {
      const tt = Math.min(t, end), y = o[1] + d[1] * tt;
      const s = this.spaceAt(o[0] + d[0] * tt, o[2] + d[2] * tt, A);
      if (!s || y > s.top || y <= s.floor) {
        let lo = t0, hi = tt;
        for (let i = 0; i < 9; i++) {
          const m = (lo + hi) / 2, q = this.spaceAt(o[0] + d[0] * m, o[2] + d[2] * m, A), yy = o[1] + d[1] * m;
          if (q && yy <= q.top && yy > q.floor) { lo = m; fk = q.kind; fb = q.bay; } else hi = m;
        }
        const x = o[0] + d[0] * hi, yy = o[1] + d[1] * hi, z = o[2] + d[2] * hi;
        const q = this.spaceAt(x, z, A);
        if (q && yy <= q.floor) return { kind: 'floor', t: hi, x, y: q.floor, z, from: q.kind, bay: q.bay };
        return { kind: 'wall', t: hi, x, y: yy, z, from: fk, bay: fb, roof: !!q && yy > q.top };
      }
      fk = s.kind; fb = s.bay; t0 = tt;
      if (tt >= end) break;
    }
    return null;
  }
  sees(it) {
    const o = [this.x, this.z];
    return sight(this.plan, o, [it.pos[0] + it.nrm[0] * 0.15, it.pos[2] + it.nrm[2] * 0.15]) > 0.999;
  }
  // the picture (or its card) under a point on the screen, with a finger's width of grace
  pickItem(o, d, slopPx) {
    const p = this.plan, px = 2 * this.tans()[1] / this.h;     // the angle one pixel takes up
    let best = null;
    for (const w of p.wings) for (const it of w.items) {
      const n = it.nrm, front = (o[0] - it.pos[0]) * n[0] + (o[2] - it.pos[2]) * n[2];
      if (front < 0.25) continue;                               // behind its wall, or pressed up against it
      const dn = d[0] * n[0] + d[2] * n[2];
      if (dn > -0.02) continue;                                 // not looking at its wall at all
      const t = -front / dn;
      if (t > 70) continue;
      const hx = o[0] + d[0] * t, hy = o[1] + d[1] * t, hz = o[2] + d[2] * t;
      const u = (hx - it.pos[0]) * it.right[0] + (hz - it.pos[2]) * it.right[2], v = hy - it.cy;
      const sv = Math.max(1e-4, slopPx * px * t), su = sv / Math.max(0.25, -dn);
      let miss = Math.max((Math.abs(u) - it.ow / 2) / su, (Math.abs(v) - it.oh / 2) / sv, 0);
      if (it.label) miss = Math.min(miss, Math.max((Math.abs(u - it.label.x) - LABEL.w / 2) / su, (Math.abs(v - it.label.y) - LABEL.h / 2) / sv, 0));
      if (miss > 1) continue;
      if (best && (miss > best.miss + 1e-6 || (miss > best.miss - 1e-6 && t > best.t))) continue;
      const cu = clamp(u, -it.ow / 2, it.ow / 2);
      if (sight(p, [o[0], o[2]], [it.pos[0] + it.right[0] * cu + n[0] * 0.15, it.pos[2] + it.right[2] * cu + n[2] * 0.15]) < 0.999) continue;
      best = { it, miss, t };
    }
    return best && best.it;
  }
  // is the guest book under a point on the screen? (how far off, or 0)
  pickBook(o, d, slopPx) {
    const b = this.plan.book, hl2 = d[0] * d[0] + d[2] * d[2];
    if (!b || hl2 < 1e-4) return 0;
    const t = ((b.x - o[0]) * d[0] + (b.z - o[2]) * d[2]) / hl2, y = o[1] + d[1] * t, slop = slopPx * 2 * this.tans()[1] / this.h * t;
    if (t < 0.2 || t > 16 || y < -slop || y > b.height + slop || Math.hypot(o[0] + d[0] * t - b.x, o[2] + d[2] * t - b.z) > b.hit + slop) return 0;
    return sight(this.plan, [o[0], o[2]], [b.x, b.z]) < 0.999 ? 0 : t;
  }
  // the visitor under a point on the screen, if one is nearer than anything else in the way
  pickPerson(o, d, slopPx) {
    const p = this.plan, px = 2 * this.tans()[1] / this.h, hl2 = d[0] * d[0] + d[2] * d[2];
    if (hl2 < 1e-4) return null;
    let best = null;
    for (const who of p.people) {
      const t = ((who.x - o[0]) * d[0] + (who.z - o[2]) * d[2]) / hl2;
      if (t < 0.4 || t > 14 || (best && t > best.t)) continue;
      const y = o[1] + d[1] * t;
      const mx = o[0] + d[0] * t - who.x, mz = o[2] + d[2] * t - who.z;
      const gap = Math.hypot(mx, mz);
      if (y < 0.1 || y > (who.height || 1.85) || gap > (who.hit || 0.24) + slopPx * px * t) {
        if (!who.hitProp || gap > 1.1 || !who.hitProp(o, d)) continue;
      }
      if (sight(p, [o[0], o[2]], [who.x, who.z]) < 0.999) continue;
      best = { who, t };
    }
    return best;
  }
  deepIn(w) { return into(w.psi, this.x, this.z)[1] > this.plan.r0 + 0.2; }
  // what a tap at (px, py) means
  pick(px, py, slop = 6) {
    const o = [this.x, K.eye + this.plan.floorY(this.x, this.z), this.z], d = this.ray(px, py);
    const pp = this.pickPerson(o, d, slop);
    const bk = this.pickBook(o, d, slop);
    if (bk && !(pp && pp.t < bk)) return { kind: 'book' };
    if (pp) return { kind: 'person', who: pp.who };
    const it = this.pickItem(o, d, slop);
    if (it) return { kind: 'item', item: it };
    const hit = this.cast(o, d);
    if (!hit) return null;
    // a tap on the wall just around a picture (its light, the space over it) means the picture
    if (hit.kind !== 'floor' && !hit.roof && hit.t < 5) { const near = this.pickItem(o, d, 46); if (near) return { kind: 'item', item: near }; }
    const p = this.plan, b = hit.bay, w = b.wing, here = whereIs(p, this.x, this.z);
    if (b.kind === 'link' && (hit.from === 'tunnel' || (hit.from === 'hall' && hit.kind !== 'floor' && !hit.roof && hit.y <= p.H + 0.1))) {
      // a way through to another hall: a tap on its floor walks into it; anything further on means "go through"
      const stairs = b.link.kind === 'stairs' && !p.sub;
      if (hit.kind !== 'floor' || (stairs && into(b.psi, hit.x, hit.z)[1] > p.R + K.stairLand - 0.2) || !walkable(p, hit.x, hit.z)) return { kind: 'link', bay: b };
    }
    if (hit.kind === 'floor') {
      if (b.kind === 'rope' && hit.from === 'tunnel') return { kind: 'soon' };
      let x = hit.x, z = hit.z;
      if (!walkable(p, x, z)) { const q = nearestWalk(p, x, z); if (Math.hypot(q[0] - x, q[1] - z) > 1.7) return null; x = q[0]; z = q[1]; }
      for (const who of p.people) {
        const dx = x - who.x, dz = z - who.z, l = Math.hypot(dx, dz);
        const clearance = (who.space || 0.5) + 0.12;
        if (l >= clearance) continue;
        const hl = Math.hypot(d[0], d[2]) || 1, ux = l > 1e-3 ? dx / l : -d[0] / hl, uz = l > 1e-3 ? dz / l : -d[2] / hl;
        x = who.x + ux * (clearance + 0.04); z = who.z + uz * (clearance + 0.04);
      }
      if (!walkable(p, x, z)) { const q = nearestWalk(p, x, z); x = q[0]; z = q[1]; }
      if (Math.hypot(x - this.x, z - this.z) < 0.25) return null;
      return { kind: 'floor', x, z };
    }
    if (hit.from === 'hall') {
      if (hit.roof || hit.y > p.H + 0.1) return null;
      if (b.kind === 'wing') return { kind: 'room', wing: w };
      if (b.kind === 'rope') return { kind: 'soon' };
      if (b.kind === 'entry') return { kind: 'door' };
      return this.towards(hit, d);
    }
    if (hit.from === 'tunnel') {
      if (b.kind === 'wing') return here === w.id && this.deepIn(w) ? { kind: 'out', wing: w } : { kind: 'room', wing: w };
      if (b.kind === 'rope') return { kind: 'soon' };
      if (b.kind === 'entry') return { kind: 'door' };
      return this.towards(hit, d);
    }
    if (here !== w.id || !this.deepIn(w)) return { kind: 'room', wing: w };
    if (hit.roof || hit.y > K.rail + 0.15) return null;
    if (into(w.psi, hit.x, hit.z)[1] < p.r0 + 0.3) return { kind: 'out', wing: w };
    return this.towards(hit, d);
  }
  // a tap on a bare wall: go and stand a little way short of it
  towards(hit, d) {
    const hl = Math.hypot(d[0], d[2]);
    if (hl < 0.2 || hit.t * hl < 2.1) return null;
    const p = this.plan;
    let x = hit.x - d[0] / hl * 1.5, z = hit.z - d[2] / hl * 1.5;
    if (!walkable(p, x, z)) { const q = nearestWalk(p, x, z); x = q[0]; z = q[1]; }
    if (Math.hypot(x - this.x, z - this.z) < 0.5) return null;
    return { kind: 'wall', x, z, look: [hit.x, K.eye + clamp(hit.y - K.eye, -0.25, 0.25), hit.z] };
  }
  // already standing in front of this picture?
  isAt(it) {
    const dx = this.x - it.pos[0], dz = this.z - it.pos[2];
    const d = dx * it.nrm[0] + dz * it.nrm[2], l = dx * it.right[0] + dz * it.right[2];
    return d > 0.3 && d <= this.stance(it).back + 0.5 && Math.abs(l) < Math.max(0.5, it.ow * 0.3)
      && Math.abs(wrap(yawTo(this.x, this.z, it.pos[0], it.pos[2]) - this.yaw)) < 0.5;
  }

  act(pk) {
    if (!pk) return;
    switch (pk.kind) {
      case 'item':
        if (this.walk && this.walk.item === pk.item) return;
        if (!pk.item.d) { if (this.isAt(pk.item)) this.say('empty', pk.item); else this.toItem(pk.item); break; }   // an empty frame: walked up to first, opened by a tap once there
        if (this.isAt(pk.item)) this.say('quick', pk.item); else this.toItem(pk.item);
        break;
      case 'floor': this.goTo(pk.x, pk.z, { keep: true, level: true, ring: true }); break;
      case 'wall': this.goTo(pk.x, pk.z, { point: pk.look, ring: true }); break;
      case 'room': this.toRoom(pk.wing.id); break;
      case 'out': this.toHall(pk.wing); break;
      case 'spot': this.goTo(pk.x, pk.z, { yaw: pk.yaw }); break;
      case 'person': this.say('chat', pk.who); break;
      case 'book': this.toBook(); break;
      case 'soon': this.say('soon'); break;
      case 'door': this.toDoor(); break;
      case 'link': this.toLink(pk.bay); break;
    }
  }

  // ---- going places ----
  toItem(it) {
    if (!it) return;
    if (it.wing && it.wing.area !== this.plan.id) { this.cross(areaOf(this.root, it.wing.area), () => this.toItem(it)); return; }
    const st = this.stance(it);
    this.goTo(st.x, st.z, { item: it });
  }
  toRoom(id) {
    const w = this.plan.wings.find(q => q.id === id);
    if (w) this.goTo(w.enter.x, w.enter.z, { yaw: w.psi });
    else { const o = areaOfRoom(this.root, id); if (o) this.cross(o, () => this.toRoom(id)); }
  }
  toHall(wing) {
    const p = this.plan, w = wing || p.wings.find(q => q.id === this.ctx.where);
    if (w) { const q = at(w.psi, 0, 0, p.R - 2.2); this.goTo(q[0], q[2], { yaw: wrap(w.psi + Math.PI) }); return; }
    const q = at(p.entry.psi, 0, 0, p.R * 0.45);
    this.goTo(q[0], q[2], { yaw: wrap(p.entry.psi + Math.PI) });
  }
  // up to the rope of the "coming soon" bay (the main hall's), facing it
  toRope(done) {
    if (this.plan.sub) { this.cross(this.root, () => this.toRope(done)); return; }
    const p = this.plan; if (!p.rope) return;
    // Frame the whole arch with the sign below the top bar on a small screen.
    const q = at(p.rope.psi, 0, 0, Math.max(p.R - 8.5, Math.min(p.R - 3, (p.block || 0) + 1.1))); this.goTo(q[0], q[2], { yaw: p.rope.psi, pitch: 0.09, done });
  }
  // the place the hall is best seen from: a little way in from the door, looking across at the arches
  viewSpot() { const p = this.plan, q = at(p.entry.psi, 0, 0, p.R * 0.6); return { x: q[0], z: q[2], yaw: wrap(p.entry.psi + Math.PI) }; }
  // the middle of the hall, a step this side of anything standing there: where you walk to on the way in
  midSpot() { const p = this.plan, q = at(p.entry.psi, 0, 0, Math.max(p.R * 0.22, (p.block || 0) + 1.1)); return { x: q[0], z: q[2], yaw: wrap(p.entry.psi + Math.PI) }; }
  // Only the automatic arrival may start beyond the walkable floor. Extend the same walk so
  // it keeps its pace and footsteps through the open doors and down the vestibule.
  walkIn(approach, done) {
    const p = this.plan, v = this.midSpot(), start = p.start;
    this.jump(start.x, start.z, start.yaw, approach ? 0.12 : 0);
    this.goTo(v.x, v.z, { yaw: v.yaw, done });
    const w = this.walk;
    if (!approach || !w) return;
    const [x, , z] = at(p.entry.psi, 0, 0, p.R + K.vest + approach);
    this.x = x; this.z = z;
    w.path = smoothWalk([[x, z], ...w.path.pts]);
    w.prof = profile(w.path.len, 0);
    w.approach = approach;
  }
  // A new destination or a look around takes over from the first safe place inside.
  skipApproach() {
    if (!this.walk?.approach) return;
    const p = this.plan.start;
    this.jump(p.x, p.z, p.yaw);
  }
  // up to the guest book, turned to look down at it, and only then open it
  toBook() {
    const b = this.plan.book;
    if (b) this.goTo(b.read[0], b.read[1], { point: [b.x, 0.95, b.z], faced: () => this.say('book') });
  }
  // the way out: up to the doors, which then open (the hall's own doing)
  toDoor(o = {}) { if (this.plan.sub) { this.cross(this.root, () => this.toDoor(o)); return; } const p = this.plan, q = at(p.entry.psi, 0, 0, p.R + K.vest - 3.5); this.goTo(q[0], q[2], { yaw: p.entry.psi, brisk: !!o.brisk, done: () => this.say('door') }); }
  toView() { const v = this.viewSpot(); this.goTo(v.x, v.z, { yaw: v.yaw }); }
  // to the picture before or after this one, on the round of the whole hall
  tourStep(dir) {
    const t = this.plan.tour;
    if (!t.length) return;
    const cur = (this.walk && this.walk.item) || this.ctx.item, w = this.ctx.wing;
    let it;
    if (cur) it = t[(cur.index + dir + t.length) % t.length];
    else if (w) it = dir > 0 ? w.items[0] : w.items[w.items.length - 1];
    else it = dir > 0 ? t[0] : t[t.length - 1];
    this.toItem(it);
  }
  // o: { item } stand at a picture, { yaw, pitch } end up looking that way, { point } end up looking at that spot,
  //    { keep } do not turn at all, { level } but level the head, { ring } mark the place, { done } call when there,
  //    { faced } call when there and turned to it (never, if the visitor looks away first)
  goTo(x, z, o = {}) {
    this.skipApproach();
    const p = this.plan;
    if (!walkable(p, x, z)) { const q = nearestWalk(p, x, z); x = q[0]; z = q[1]; }
    const gap = Math.hypot(x - this.x, z - this.z);
    this.zoomT = 1; this.fling = false; this.tele = null;
    const end = { yaw: null, pitch: null };
    if (o.item) { const it = o.item; end.yaw = it.yaw; end.pitch = this.pitchFor(it, Math.max(0.5, (x - it.pos[0]) * it.nrm[0] + (z - it.pos[2]) * it.nrm[2])); }
    else if (o.point) { end.yaw = yawTo(x, z, o.point[0], o.point[2]); end.pitch = clamp(Math.atan2(o.point[1] - K.eye - p.floorY(x, z), Math.hypot(o.point[0] - x, o.point[2] - z)), -0.5, 0.6); }
    else if (o.yaw != null) { end.yaw = wrap(o.yaw); end.pitch = o.pitch || 0; }
    else if (o.keep) end.pitch = o.level ? 0 : null;
    else end.pitch = 0;
    const there = whereIs(p, x, z), wing = p.wings.find(q => q.id === there);
    if (wing) this.sharpenFor(wing, x, z);
    if (gap < 0.2) {
      this.walk = null; this.ringTo(0, 0, 0);
      this.hold = { yaw: end.yaw, pitch: end.pitch, tau: 0.22, cap: LOOK.turn, faced: o.faced };
      if (o.done) o.done();
      return;
    }
    const pts = route(p, [this.x, this.z], [x, z]);
    if (!pts) { this.fadeTo(x, z, end.yaw == null ? this.yaw : end.yaw, end.pitch == null ? 0 : end.pitch, o.done || o.faced); return; }
    const path = smoothWalk(pts, p);
    // carry on at the pace of a walk that this one takes over from
    let v0 = 0;
    const was = this.walk;
    if (was && was.t > 0) {
      const v = speedAt(was.prof, was.t), a = along(was.path, was.s), b = along(was.path, Math.min(was.path.len, was.s + 0.3));
      const c = along(path, Math.min(path.len, 0.3)), l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l2 = Math.hypot(c[0] - this.x, c[1] - this.z) || 1;
      v0 = Math.max(0, v * ((b[0] - a[0]) * (c[0] - this.x) + (b[1] - a[1]) * (c[1] - this.z)) / (l1 * l2));
    }
    const w = this.walk = {
      path, prof: profile(path.len, v0), t: 0, s: 0, n: 0, foot: 0,
      item: o.item || null, point: o.point || null, keep: !!o.keep && pts.length === 2, end, user: false, done: o.done || null, faced: o.faced || null,
      seen: false, lastYaw: this.yaw, straight: pts.length === 2, rate: o.brisk ? 2.2 : 1, next: o.next || null
    };
    if (o.keep && !w.keep) { end.yaw = null; }           // a floor tap that has to go round something: look where it is going
    this.hold = null;
    if (!w.keep) {
      // turn towards the way first when it lies far round
      const aim = this.aimNow();
      if (aim && aim.yaw != null) w.t = -clamp((Math.abs(wrap(aim.yaw - this.yaw)) - 0.6) * 0.2, 0, 0.5);
    }
    if (o.ring) this.ringTo(x, z, 0.9); else this.ringTo(0, 0, 0);
    this.say('used', 'walk');
  }
  // no way to walk it: dip to dark and be there
  fadeTo(x, z, yaw, pitch, done) {
    this.walk = null; this.hold = null; this.ringTo(0, 0, 0);
    this.tele = { t: 0.17, x, z, yaw, pitch, done };
    this.say('fade', true);
  }
  jump(x, z, yaw, pitch = 0) {
    const p = this.plan;
    if (!walkable(p, x, z)) { const q = nearestWalk(p, x, z); x = q[0]; z = q[1]; }
    this.x = x; this.z = z; this.yaw = wrap(yaw); this.pitch = clamp(pitch, LOOK.lo, LOOK.hi);
    this.walk = null; this.hold = null; this.tele = null; this.fling = false; this.vy = this.vp = 0; this.zoom = this.zoomT = 1;
    this.ringTo(0, 0, 0);
    this.refresh(true);
  }
  // a couple of paces straight back (or forward), as far as the floor is clear
  paceSpot(sign) {
    const p = this.plan, ux = -Math.sin(this.yaw) * sign, uz = -Math.cos(this.yaw) * sign, a = [this.x, this.z];
    const clear = d => {
      const b = [this.x + ux * d, this.z + uz * d];
      if (!clearWalk(p, a, b, 0.3)) return false;
      for (const q of p.people) if ((q.x - b[0]) * (q.x - b[0]) + (q.z - b[1]) * (q.z - b[1]) < ((q.space || 0.5) + 0.05) ** 2) return false;
      return true;
    };
    const most = 2.2;
    let d = most;
    if (!clear(d)) {
      let lo = 0, hi = most;
      for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2; if (clear(m)) lo = m; else hi = m; }
      d = lo;
    }
    if (d >= 0.35) return [this.x + ux * d, this.z + uz * d];
    // up against a wall: slide along it instead
    const q = nearestWalk(p, this.x + ux * 1.6, this.z + uz * 1.6);
    if (Math.hypot(q[0] - this.x, q[1] - this.z) > 0.5 && clearWalk(p, a, [q[0], q[1]], 0.3)) return [q[0], q[1]];
    return null;
  }
  stepBack() { const q = this.paceSpot(-1); if (q) this.goTo(q[0], q[1], { keep: true }); return !!q; }
  stepOn() { const q = this.paceSpot(1); if (q) this.goTo(q[0], q[1], { keep: true, level: true }); return !!q; }
  turn(by, quick = false) {
    const from = this.hold && this.hold.yaw != null ? this.hold.yaw : this.yaw;
    if (this.walk) this.walk.user = true;
    this.fling = false;
    this.hold = { yaw: wrap(from + by), pitch: Math.abs(by) > 2 ? 0 : null, tau: quick ? 0.12 : 0.2, cap: quick ? 5 : 4 };
    this.say('used', 'look');
  }
  // in the hall: turn to the next arch round, to the left (+1) or the right (-1)
  faceBay(dir) {
    const p = this.plan;
    const mid = b => at(b.psi, 0, 0, p.R);
    const yawOf = b => { const c = mid(b); return yawTo(this.x, this.z, c[0], c[2]); };
    const near = b => { const c = mid(b); return Math.hypot(c[0] - this.x, c[2] - this.z) < 1.2; };
    const cur = (this.hold && this.hold.bay) || (!this.walk && this.ctx.bay) || null;
    const from = cur && !near(cur) ? yawOf(cur) : this.hold && this.hold.yaw != null ? this.hold.yaw : this.yaw;
    let best = null, bd = Infinity;
    for (const b of p.bays) {
      if ((b.kind === 'niche' || b.kind === 'wall') || b === cur || near(b)) continue;
      let rel = wrap(yawOf(b) - from) * dir;
      if (rel < 0.03) rel += Math.PI * 2;
      if (rel < bd) { bd = rel; best = b; }
    }
    if (!best) return;
    if (this.walk) this.walk.user = true;
    this.fling = false; this.zoomT = 1;
    this.hold = { yaw: yawOf(best), pitch: 0, tau: 0.2, cap: 4, bay: best };
    this.say('used', 'look');
  }

  // ---- where the eye is drawn while a walk is on, or after it ----
  aimNow() {
    if (this.hold) return this.hold;
    const w = this.walk;
    if (!w || w.user) return null;
    const A = this._aim, rem = w.path.len - w.s;
    A.cap = LOOK.turn;
    if (w.item) {
      const it = w.item, dx = it.pos[0] - this.x, dz = it.pos[2] - this.z;
      if ((this.tick & 3) === 0 || rem < 2.4) w.seen = -(dx * it.nrm[0] + dz * it.nrm[2]) > 0.3 && (rem < 2.4 || this.sees(it));
      if (w.seen) { A.yaw = yawTo(this.x, this.z, it.pos[0], it.pos[2]); A.pitch = this.pitchFor(it, Math.hypot(dx, dz)); A.tau = 0.24; }
      else { A.yaw = this.ahead(w); A.pitch = 0; A.tau = 0.26; }
      return A;
    }
    if (w.keep) { A.yaw = null; A.pitch = w.end.pitch; A.tau = 0.35; return A; }
    if (w.point && rem > 6) { A.yaw = this.ahead(w); A.pitch = 0; A.tau = 0.28; return A; }   // a long way off: watch the way first
    if (w.point) {
      A.yaw = yawTo(this.x, this.z, w.point[0], w.point[2]);
      A.pitch = clamp(Math.atan2(w.point[1] - K.eye - this.plan.floorY(this.x, this.z), Math.hypot(w.point[0] - this.x, w.point[2] - this.z)), -0.5, 0.6); A.tau = 0.3;
      return A;
    }
    A.yaw = w.end.yaw != null && rem < Math.min(1.8, 0.45 * w.path.len) ? w.end.yaw : this.ahead(w);
    A.pitch = w.end.pitch == null ? 0 : w.end.pitch; A.tau = 0.28;
    if (rem > 1) {       // on the stairs: the eye follows the flight
      const p = this.plan, a = along(w.path, Math.min(w.path.len, w.s + 2.2)), dy = p.floorY(a[0], a[1]) - p.floorY(this.x, this.z);
      if (dy) A.pitch = clamp(Math.atan2(dy, 2.2) * 0.75, -0.4, 0.4);
    }
    return A;
  }
  // the way the walk runs a little ahead of the feet
  ahead(w) {
    if (w.path.len - w.s > 0.35) {
      const a = along(w.path, Math.min(w.path.len, w.s + 1.4 + 0.22 * Math.max(0, speedAt(w.prof, w.t) - 6)));   // look further on when going quickly
      w.lastYaw = yawTo(this.x, this.z, a[0], a[1]);
    }
    return w.lastYaw;
  }
  arrive() {
    const w = this.walk;
    this.walk = null;
    this.ring.to = 0;
    if (!w.user) {
      const yaw = w.end.yaw != null ? w.end.yaw : w.keep ? null : w.lastYaw;
      this.hold = { yaw, pitch: w.end.pitch, tau: 0.22, cap: LOOK.turn, faced: w.faced };
    }
    this.refresh(true);
    if (w.done) w.done();
  }

  // ---- every frame ----
  update(dt) {
    if (!this.plan) return false;
    dt = Math.min(Math.max(dt, 0), 0.1);
    this.tick++;
    let live = false;
    if (this.tele) {
      live = true;
      const q = this.tele;
      q.t -= dt;
      if (q.t <= 0) { this.jump(q.x, q.z, q.yaw, q.pitch); this.say('fade', false); if (q.done) q.done(); }
    }
    const w = this.walk;
    if (w) {
      live = true;
      w.t += dt * (w.rate || 1);
      if (w.t > 0) {
        const s = Math.min(w.path.len, travelled(w.prof, w.t)), q = along(w.path, s), v = speedAt(w.prof, w.t);
        this.x = q[0]; this.z = q[1]; w.s = s;
        w.foot += Math.min(v, PACE) * dt * (w.rate || 1);
        const n = Math.floor(w.foot / STRIDE);
        if (n !== w.n) { w.n = n; this.say('step', Math.min(v, PACE), this.floorAt(q[0], q[1])); }
        // past the join of two halls: carry on in the next one's frame
        for (const b of this.plan.links) {
          const [lx, d] = into(b.psi, this.x, this.z);
          if (Math.abs(lx) < AH + 0.4 && d > this.plan.R + b.link.own + 0.3) { this.switchTo(b.link.area); break; }
        }
        if (this.walk === w && w.t >= w.prof.T) this.arrive();
      }
    }
    // the look
    const aim = this.drag && this.drag.moved ? null : this.aimNow();
    if (aim) {
      live = true;
      let settled = !this.walk;
      if (aim.yaw != null) {
        [this.yaw, this.vy] = spring(this.yaw, this.vy, aim.yaw, aim.tau, aim.cap, dt, true);
        if (Math.abs(wrap(aim.yaw - this.yaw)) > 0.002 || Math.abs(this.vy) > 0.01) settled = false;
      } else this.vy = 0;
      if (aim.pitch != null) {
        [this.pitch, this.vp] = spring(this.pitch, this.vp, aim.pitch, aim.tau, aim.cap, dt, false);
        if (Math.abs(aim.pitch - this.pitch) > 0.002 || Math.abs(this.vp) > 0.01) settled = false;
      } else this.vp = 0;
      const { faced } = aim;
      if (faced && this.hold === aim && Math.abs(wrap(aim.yaw - this.yaw)) < 0.015 && Math.abs(aim.pitch - this.pitch) < 0.015) { aim.faced = null; faced(); }
      if (settled && this.hold === aim) {
        if (aim.yaw != null) this.yaw = wrap(aim.yaw);
        if (aim.pitch != null) this.pitch = aim.pitch;
        this.hold = null; this.vy = this.vp = 0;
        this.refresh(true);
      }
    } else if (this.fling) {
      live = true;
      this.yaw = wrap(this.yaw + this.vy * dt); this.pitch += this.vp * dt;
      const k = Math.exp(-dt / 0.28);
      this.vy *= k; this.vp *= k;
      if (Math.hypot(this.vy, this.vp) < 0.03) { this.fling = false; this.vy = this.vp = 0; }
    }
    this.pitch = clamp(this.pitch, LOOK.lo, LOOK.hi);
    if (Math.abs(this.zoomT - this.zoom) > 1e-3) { live = true; this.zoom += (this.zoomT - this.zoom) * (1 - Math.exp(-dt / 0.1)); }
    else this.zoom = this.zoomT;

    // a mouse that hovers shows where a click would go
    const hv = this.hov;
    if (hv && !this.drag && !this.locked && (hv.dirty || live)) {
      hv.dirty = false;
      const pk = this.pick(hv.x, hv.y, 4);
      if (!this.walk) { if (pk && (pk.kind === 'floor' || pk.kind === 'wall' || pk.kind === 'spot')) this.ringTo(pk.x, pk.z, 0.5); else this.ring.to = 0; }
      if (this.el) this.el.style.cursor = pk ? 'pointer' : 'grab';
    }
    const r = this.ring;
    if (Math.abs(r.to - r.a) > 0.004) { r.a += (r.to - r.a) * (1 - Math.exp(-dt / 0.1)); live = true; } else r.a = r.to;
    if (r.sx !== r.x || r.sz !== r.z || r.sa !== r.a) { this.world.setRing(r.x, r.z, r.a); r.sx = r.x; r.sz = r.z; r.sa = r.a; }

    const l = this.last, fov = this.fovNow();
    if (l.x !== this.x || l.z !== this.z || l.yaw !== this.yaw || l.pitch !== this.pitch || l.fov !== fov) {
      this.world.place(this.x, this.z, this.yaw, this.pitch, fov);
      l.x = this.x; l.z = this.z; l.yaw = this.yaw; l.pitch = this.pitch; l.fov = fov;
      this.stale = true;
    }
    this.since += dt;
    if (this.stale && this.since > 0.15) this.refresh(false);
    return live || !!this.drag;
  }
  floorAt(x, z) { const s = this.spaceAt(x, z, this._a); return s && s.kind === 'room' ? 'oak' : 'stone'; }
  ringTo(x, z, a) { const r = this.ring; if (a > 0) { r.x = x; r.z = z; } r.to = a; }

  // ---- what the screen should say about where the visitor is ----
  faced(wing) {
    let best = null, bs = Infinity;
    for (const it of wing.items) {
      const dx = this.x - it.pos[0], dz = this.z - it.pos[2];
      const d = dx * it.nrm[0] + dz * it.nrm[2], l = dx * it.right[0] + dz * it.right[2];
      if (d < 0.6 || d > it.maxBack + 2.4 || Math.abs(l) > it.ow / 2 + 1.1) continue;
      const ang = Math.abs(wrap(yawTo(this.x, this.z, it.pos[0], it.pos[2]) - this.yaw));
      if (ang > 30 * DEG) continue;
      const s = ang + 0.08 * Math.abs(l) + 0.03 * d - (it === this.ctx.item ? 0.12 : 0);
      if (s < bs) { bs = s; best = it; }
    }
    return best;
  }
  facedBay(where) {
    const p = this.plan;
    if (where === 'entry' && Math.abs(wrap(this.yaw - p.entry.psi)) < 60 * DEG) return p.entry;
    if (where.startsWith('link:')) { const b = p.links.find(l => 'link:' + l.link.to === where); return b && Math.abs(wrap(this.yaw - b.psi)) < 75 * DEG ? b : null; }
    let best = null, ba = Math.max(24 * DEG, 0.55 * p.step);
    for (const b of p.bays) {
      if ((b.kind === 'niche' || b.kind === 'wall') || into(b.psi, this.x, this.z)[1] > p.R - 0.3) continue;
      const c = at(b.psi, 0, 0, p.R), ang = Math.abs(wrap(yawTo(this.x, this.z, c[0], c[2]) - this.yaw));
      if (ang < ba) { ba = ang; best = b; }
    }
    return best;
  }
  refresh(force) {
    const p = this.plan, c = this.ctx, w = this.walk;
    this.since = 0; this.stale = false;
    const where = whereIs(p, this.x, this.z), wing = p.wings.find(q => q.id === where) || null;
    let item = null, bay = null, canBack = c.canBack;
    if (w) {
      // on the way: nothing is named until it is near, so names do not flicker past
      if (w.item && w.item.wing === wing && Math.hypot(w.item.pos[0] - this.x, w.item.pos[2] - this.z) < 3.6) item = w.item;
    } else {
      if (wing) item = this.faced(wing); else bay = this.facedBay(where);
      canBack = !!this.paceSpot(-1);
    }
    const walking = !!w;
    if (c.where !== where) {
      if (wing) this.sharpenFor(wing, this.x, this.z);
      this.say('enter', where, wing, c.where);
    }
    if (force || c.where !== where || c.item !== item || c.bay !== bay || c.canBack !== canBack || c.walking !== walking) {
      this.ctx = { where, wing, item, bay, canBack, walking, area: p };
      this.say('ctx', this.ctx);
    }
  }
  // have the full-size pictures of a room ready, the nearest first
  sharpenFor(wing, x, z) {
    const d = it => (it.pos[0] - x) * (it.pos[0] - x) + (it.pos[2] - z) * (it.pos[2] - z);
    this.world.sharpen(wing.items.filter(it => it.d).sort((a, b) => d(a) - d(b)));
  }

  // ---- keeping the visitor's place when the hall is built again ----
  bookmark() {
    const p = this.plan, c = this.ctx, b = { yaw: this.yaw, pitch: this.pitch, area: p.id };
    const w = p.wings.find(q => q.id === c.where);
    if (c.item && this.isAt(c.item)) b.item = c.item.id;
    if (w) { const [lx, d] = into(w.psi, this.x, this.z); b.room = w.id; b.lx = lx; b.d = d - p.r0; b.rel = wrap(this.yaw - w.psi); }
    else {
      const bay = this.bayAt.get(this.slot(Math.atan2(-this.x, -this.z)));
      const [lx, d] = into(bay.psi, this.x, this.z);
      b.bay = bay.kind === 'entry' ? 'entry' : bay.kind === 'rope' ? 'rope' : bay.kind === 'link' ? 'link:' + bay.link.to : bay.i; b.lx = lx / p.R; b.d = d / p.R; b.rel = wrap(this.yaw - bay.psi);
      if (c.where === 'entry' || d > p.R) { b.vest = d - p.R; b.lx = lx; }
    }
    return b;
  }
  restore(b) {
    // the hall it was in, or the one its room has been moved to
    const R = this.root, it = b && b.item && R.all.items.find(q => q.id === b.item);
    const p = (it && areaOf(R, it.wing.area)) || (b && b.room && areaOfRoom(R, b.room)) || (b && b.area && !b.room && areaOf(R, b.area)) || R;
    if (p !== this.plan) { this.useArea(p); this.world.setArea(p); this.say('area', p); }
    let x = p.start.x, z = p.start.z, yaw = p.start.yaw, pitch = b ? b.pitch : 0;
    const w = b && b.room && p.wings.find(q => q.id === b.room);
    if (it) { const st = this.stance(it); x = st.x; z = st.z; yaw = it.yaw; pitch = this.pitchFor(it, st.back); }
    else if (w) { const q = at(w.psi, b.lx, 0, p.r0 + Math.min(b.d, w.L - 0.8)); x = q[0]; z = q[2]; yaw = w.psi + b.rel; }
    else if (b && b.bay != null) {
      const bay = (b.bay === 'entry' ? p.entry : b.bay === 'rope' ? p.rope : typeof b.bay === 'string' ? p.links.find(l => 'link:' + l.link.to === b.bay) : p.bays[Math.min(b.bay, p.bays.length - 1)]) || p.entry;
      const q = b.vest != null ? at(bay.psi, b.lx, 0, p.R + b.vest) : at(bay.psi, b.lx * p.R, 0, b.d * p.R);
      x = q[0]; z = q[2]; yaw = bay.psi + b.rel;
    }
    this.jump(x, z, yaw, pitch);
  }

  // ---- hands ----
  attach(el) {
    this.el = el;
    el.addEventListener('pointerdown', e => this.down(e));
    el.addEventListener('pointermove', e => this.move(e));
    el.addEventListener('pointerup', e => this.up(e, false));
    el.addEventListener('pointercancel', e => this.up(e, true));
    el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !this.drag) { this.hov = null; if (!this.walk) this.ring.to = 0; } });
    el.addEventListener('wheel', e => this.wheel(e), { passive: false });
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.style.cursor = 'grab';
  }
  // a hand on the view: stop turning by itself
  grab() {
    if (this.walk) this.walk.user = true;
    this.hold = null; this.fling = false; this.vy = this.vp = 0;
    this.say('used', 'look');
  }
  down(e) {
    if (this.locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
    try { this.el.setPointerCapture(e.pointerId); } catch (err) { /* not every browser lets it */ }
    this.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.fling) { this.fling = false; this.vy = this.vp = 0; }
    if (this.ptr.size === 1) {
      this.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: e.timeStamp, moved: false, touch: e.pointerType !== 'mouse', trail: [] };
      if (!this.drag.touch) this.el.style.cursor = 'grabbing';
    } else if (this.ptr.size === 2) {
      const [a, b] = [...this.ptr.values()];
      this.pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: this.zoom, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      if (this.drag) this.drag.moved = true;
      this.grab();
    }
  }
  move(e) {
    const p = this.ptr.get(e.pointerId);
    if (!p) { if (e.pointerType === 'mouse') this.hov = { x: e.clientX, y: e.clientY, dirty: true }; return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    const k = 2 * this.tans()[1] / this.h;
    if (this.pinch && this.ptr.size >= 2) {
      const [a, b] = [...this.ptr.values()], q = this.pinch, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      this.yaw = wrap(this.yaw + (mx - q.mx) * k); this.pitch = clamp(this.pitch + (my - q.my) * k, LOOK.lo, LOOK.hi);
      q.mx = mx; q.my = my;
      this.zoomAbout(mx, my, clamp(q.z0 * Math.hypot(a.x - b.x, a.y - b.y) / q.d0, 1, LOOK.zoom));
      return;
    }
    const g = this.drag;
    if (!g || g.id !== e.pointerId) return;
    if (!g.moved) {
      if (Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < (g.touch ? 9 : 5)) return;
      g.moved = true; this.grab();
    }
    // the room follows the finger; a little faster across on a tall phone, where one sweep is a small part of the way round
    const gy = g.touch && this.w < this.h ? 1.35 : 1;
    this.yaw = wrap(this.yaw + dx * k * gy); this.pitch = clamp(this.pitch + dy * k, LOOK.lo, LOOK.hi);
    g.trail.push([e.timeStamp, dx * k * gy, dy * k]);
    while (g.trail.length > 12) g.trail.shift();
  }
  up(e, cancel) {
    if (!this.ptr.has(e.pointerId)) return;
    this.ptr.delete(e.pointerId);
    try { this.el.releasePointerCapture(e.pointerId); } catch (err) { /* already let go */ }
    if (this.pinch) {
      if (this.ptr.size < 2) {
        // the finger that is left carries on looking round, but its lift is not a tap
        this.pinch = null;
        const left = [...this.ptr.entries()][0];
        this.drag = left ? { id: left[0], x0: left[1].x, y0: left[1].y, t0: e.timeStamp, moved: true, touch: true, trail: [] } : null;
      }
      return;
    }
    const g = this.drag;
    if (!g || g.id !== e.pointerId) return;
    this.drag = null;
    if (!g.touch) this.el.style.cursor = 'grab';
    if (cancel) return;
    if (!g.moved) { if (e.timeStamp - g.t0 < 700) this.tap(e.clientX, e.clientY, g.touch); return; }
    // let go while still turning: it carries on a little and settles
    let sx = 0, sy = 0, t0 = e.timeStamp;
    for (const [t, a, b] of g.trail) if (e.timeStamp - t < 90) { sx += a; sy += b; t0 = Math.min(t0, t); }
    const span = Math.max(0.03, (e.timeStamp - t0) / 1000 + 0.016), vy = sx / span, vp = sy / span;
    if (Math.hypot(vy, vp) > 0.25) { this.vy = clamp(vy, -5, 5); this.vp = clamp(vp, -5, 5); this.fling = true; }
  }
  // closer or further, keeping what is under the fingers where it is
  zoomAbout(px, py, z) {
    const [th0, tv0] = this.tans(), a = 2 * px / this.w - 1, b = 1 - 2 * py / this.h;
    this.zoom = this.zoomT = z;
    const [th1, tv1] = this.tans();
    this.yaw = wrap(this.yaw - (Math.atan(a * th0) - Math.atan(a * th1)));
    this.pitch = clamp(this.pitch + (Math.atan(b * tv0) - Math.atan(b * tv1)), LOOK.lo, LOOK.hi);
  }
  wheel(e) {
    e.preventDefault();
    if (this.locked) return;
    const z = clamp(this.zoomT * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), 1, LOOK.zoom);
    if (z === this.zoom) return;
    this.grab();
    this.zoomAbout(e.clientX, e.clientY, z);
  }
  tap(px, py, touch) {
    if (this.locked || this.say('tap') === true) return;
    this.act(this.pick(px, py, touch ? 16 : 5));
  }
  key(e) {
    if (this.locked || e.metaKey || e.ctrlKey || e.altKey) return false;
    switch (e.key) {
      case 'ArrowUp': case 'w': case 'W': this.stepOn(); return true;
      case 'ArrowDown': case 's': case 'S': this.stepBack(); return true;
      case 'ArrowLeft': case 'a': case 'A': this.turn(30 * DEG, true); return true;
      case 'ArrowRight': case 'd': case 'D': this.turn(-30 * DEG, true); return true;
    }
    return false;
  }
}
