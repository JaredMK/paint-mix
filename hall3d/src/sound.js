// The hall's quiet sounds, all made here (no files): footsteps on stone and on oak, a soft chime under a room's arch,
// a tick for a button, and a little of the echo a big room gives. Nothing sounds until a button has been pressed.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const LEVEL = 0.9;


// a room's echo: a hiss that dies away, losing its top as it goes
function echo(ctx, secs, pre, dark) {
  const sr = ctx.sampleRate, n = Math.floor(sr * secs), p = Math.floor(sr * pre), buf = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let lp = 0;
    for (let i = p; i < n; i++) {
      const t = (i - p) / (n - p), a = 1 - dark * t;
      lp += (Math.random() * 2 - 1 - lp) * Math.max(0.03, 0.55 * a * a);
      d[i] = lp * Math.exp(-6.9 * t);
    }
  }
  return buf;
}
function hiss(ctx, secs) {
  const n = Math.floor(ctx.sampleRate * secs), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}
// the air of a big room: a low rumble that loops without a seam
function air(ctx, secs) {
  const sr = ctx.sampleRate, n = Math.floor(sr * secs), f = Math.floor(sr * 0.4), x = new Float32Array(n + f);
  let b = 0;
  for (let i = 0; i < n + f; i++) { b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02; x[i] = b * 3.5; }
  const buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = i < f ? x[i] * (i / f) + x[n + i] * (1 - i / f) : x[i];
  return buf;
}

export class Sound {
  constructor(on = true) { this.on = !!on; this.ctx = null; this.side = 1; this.space = 'hall'; this.last = 0; }

  // Call from a press of a button: a browser lets sound begin only then. `ctx` is for tests (an offline one).
  start(ctx) {
    if (this.ctx) { this.wake(); return true; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx && !AC) return false;
      this.ctx = ctx || new AC();
      this.test = !!ctx;
      this.wire();
    } catch (e) { this.ctx = null; return false; }
    this.wake();
    return true;
  }
  // work that can wait a moment, one piece at a time (at once in a test)
  soon(f) {
    if (this.test) { f(); return; }
    this.wait = (this.wait || 0) + 1;
    setTimeout(() => { try { f(); } catch (e) { /* no echo, then */ } }, 60 * this.wait);
  }
  wake() {
    const c = this.ctx;
    if (c && c.state === 'suspended' && c.resume) { try { const p = c.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* not now */ } }
  }
  rest() {
    const c = this.ctx;
    if (c && c.state === 'running' && c.suspend) { try { const p = c.suspend(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* never mind */ } }
  }
  wire() {
    const c = this.ctx;
    const out = this.out = c.createGain(); out.gain.value = this.on ? LEVEL : 0;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.004; comp.release.value = 0.22;
    out.connect(comp); comp.connect(c.destination);
    const bus = this.bus = c.createGain();
    bus.connect(out);
    const mk = (secs, pre, dark, lvl) => {
      const send = c.createGain(), conv = c.createConvolver(), back = c.createGain();
      // the echo is a second of sums to make, so it comes a moment after the press that began the sound, not in it
      this.soon(() => { conv.buffer = echo(c, secs, pre, dark); });
      send.gain.value = 0; back.gain.value = lvl;
      bus.connect(send); send.connect(conv); conv.connect(back); back.connect(out);
      return send;
    };
    this.sendHall = mk(2.8, 0.014, 0.72, 0.9);
    this.sendRoom = mk(1.15, 0.006, 0.8, 0.8);
    this.noise = hiss(c, 1.5);
    const tone = c.createBufferSource(), lp = c.createBiquadFilter(), tg = this.tone = c.createGain();
    tone.loop = true; lp.type = 'lowpass'; lp.frequency.value = 240; tg.gain.value = 0.028;
    tone.connect(lp); lp.connect(tg); tg.connect(out);
    this.soon(() => { tone.buffer = air(c, 4); tone.start(); });
    this.setSpace(this.space, true);
  }
  get live() { return !!this.ctx && this.on && (this.test || this.ctx.state === 'running'); }

  setOn(v) {
    this.on = !!v;
    if (this.on && !this.ctx) { this.start(); return; }
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.out.gain.cancelScheduledValues(t);
    this.out.gain.setTargetAtTime(this.on ? LEVEL : 0, t, 0.04);
    if (this.on) this.wake();
  }
  // a big stone hall rings for longer than a room with a wooden floor
  setSpace(space, now) {
    this.space = space;
    if (!this.ctx) return;
    const t = this.ctx.currentTime, k = now ? 0.001 : 0.3, hall = space === 'hall';
    this.sendHall.gain.setTargetAtTime(hall ? 0.5 : 0.07, t, k);
    this.sendRoom.gain.setTargetAtTime(hall ? 0 : 0.42, t, k);
  }

  // one footfall: the heel, a knock, and the sole's scuff
  step(speed = 3, floor = 'stone', when) {
    if (!this.live) return;
    const c = this.ctx, t = when != null ? when : c.currentTime + 0.004, oak = floor === 'oak';
    const lvl = clamp(0.45 + speed * 0.12, 0.5, 1) * (0.84 + Math.random() * 0.32), r = 0.94 + Math.random() * 0.12;
    this.side = -this.side;
    let dest = this.bus;
    if (c.createStereoPanner) { const pan = c.createStereoPanner(); pan.pan.value = this.side * 0.14; pan.connect(this.bus); dest = pan; }
    const tone = (type, f0, f1, peak, a, len) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f0 * r, t); o.frequency.exponentialRampToValueAtTime(f1 * r, t + len * 0.8);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak * lvl, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g); g.connect(dest); o.start(t); o.stop(t + len + 0.02);
    };
    if (oak) { tone('sine', 150, 84, 0.2, 0.005, 0.12); tone('triangle', 310, 250, 0.075, 0.003, 0.05); }
    else { tone('sine', 190, 112, 0.17, 0.004, 0.09); tone('triangle', 450, 380, 0.07, 0.002, 0.035); }
    const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), len = oak ? 0.08 : 0.055;
    n.buffer = this.noise; n.loop = true;
    f.type = 'bandpass'; f.frequency.value = (oak ? 720 : 1900) * r; f.Q.value = oak ? 1.2 : 0.8;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime((oak ? 0.085 : 0.06) * lvl, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    n.connect(f); f.connect(g); g.connect(dest); n.start(t, Math.random() * 1.2); n.stop(t + len + 0.02);
  }
  // two soft notes, a fifth apart: walking in under a room's arch
  chime(when) {
    if (!this.live) return;
    const c = this.ctx, t0 = when != null ? when : c.currentTime + 0.02;
    if (when == null && t0 - this.last < 1.2) return;
    this.last = t0;
    const note = (f, at, peak) => {
      for (const [m, k] of [[1, 1], [2, 0.22], [3, 0.05]]) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f * m;
        g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(peak * k, at + 0.009); g.gain.exponentialRampToValueAtTime(0.0001, at + 1.5 / m);
        o.connect(g); g.connect(this.bus); o.start(at); o.stop(at + 1.6 / m);
      }
    };
    note(659.25, t0, 0.05); note(987.77, t0 + 0.1, 0.04);
  }
  // a button
  tick(when) {
    if (!this.live) return;
    const c = this.ctx, t = when != null ? when : c.currentTime + 0.002, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(1150, t); o.frequency.exponentialRampToValueAtTime(860, t + 0.04);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 0.07);
  }
}
