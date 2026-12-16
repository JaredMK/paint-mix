// Perfect Palette's sound: the effects (real recordings, CC0, in assets/sfx/sfx.mp3: see "The sound effects" below) and
// the background music (CC0 tracks in assets/music/, src/music.js lists them).
//
// One AudioContext, made and resumed on the first touch (iPhone plays nothing before a gesture). Its session is
// 'ambient' (navigator.audioSession where the browser has it; the app's AppDelegate sets the same natively): the game
// mixes with whatever else is playing, an audiobook keeps going, and the silent switch mutes it.
//
// Everything passes a gentle room (a short made-up reverb) and a limiter, so no sound is ever sharp or loud.
import { prefs } from './prefs.js';
import { CALM } from './music.js';
import { SFX_FILE, SFX_MAP } from './sfx-map.js';

try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) { /* the silent switch is the phone's own */ }

let ctx = null, out = null, fxBus = null, musBus = null, room = null;
const AC = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
const FX_VOL = 0.55, MUS_VOL = 0.32;

function build() {
  if (ctx || !AC) return ctx;
  try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { ctx = null; return null; }
  const lim = ctx.createDynamicsCompressor();
  lim.threshold.value = -10; lim.knee.value = 8; lim.ratio.value = 8; lim.attack.value = 0.003; lim.release.value = 0.2;
  lim.connect(ctx.destination);
  out = ctx.createGain(); out.gain.value = 1; out.connect(lim);
  // the room: a second and a half of soft decaying noise, low-passed, a little of every effect sent to it
  room = ctx.createConvolver();
  const n = Math.floor(ctx.sampleRate * 1.5), ir = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
  room.buffer = ir;
  const roomLp = ctx.createBiquadFilter(); roomLp.type = 'lowpass'; roomLp.frequency.value = 3200;
  const roomOut = ctx.createGain(); roomOut.gain.value = 0.12;   // a little air only: the recordings bring their own
  room.connect(roomLp); roomLp.connect(roomOut); roomOut.connect(out);
  fxBus = ctx.createGain(); fxBus.gain.value = prefs.sfx ? FX_VOL : 0; fxBus.connect(out); fxBus.connect(room);
  musBus = ctx.createGain(); musBus.gain.value = MUS_VOL; musBus.connect(out);
  loadKit();
  return ctx;
}

// The first touch anywhere makes the context and starts the music (once); every later one makes sure it is running.
// A context that came back from the background dead (see below) is made again here, inside the touch, where the iPhone
// lets a new one start.
export function unlock() {
  if (stuck) { stuck = false; remake(); return; }
  if (!build()) return;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  if (prefs.music && !music.on) musicStart();
}
// Out of sight: the context sleeps (the music pauses where it is); back in front, it wakes. The iPhone does not always
// let it: after another app or the home screen the context can stay 'interrupted' or 'suspended', or say 'running'
// while its clock stands still and nothing is heard. So half a second after coming back its clock is checked, and a
// context that is not running is closed and a new one made, the music starting again on it (or, if the phone wants
// a touch first, on the next touch).
let stuck = false, wake = 0;
function remake() {
  const old = ctx;
  ctx = null; out = fxBus = musBus = room = null; kit = null; held = { file: null, buf: null };
  music.src = music.gain = null; clearTimeout(music.timer); music.gen++;
  pv.n++; pv.src = pv.gain = null;
  if (old) { try { old.close().catch(() => {}); } catch (e) { /* gone */ } }
  if (!build()) return;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  if (prefs.music) musicStart(); else music.on = false;
}
function revive() {
  if (!ctx || document.visibilityState !== 'visible') return;
  const n = ++wake;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  setTimeout(() => {
    if (n !== wake || !ctx || document.visibilityState !== 'visible') return;
    const t0 = ctx.currentTime;
    setTimeout(() => {
      if (n !== wake || !ctx || document.visibilityState !== 'visible') return;
      if (ctx.state === 'running' && ctx.currentTime > t0) return;      // alive
      remake();
      // still not going: the phone wants a touch, and the next one makes it again
      setTimeout(() => { if (n === wake && ctx && ctx.state !== 'running') stuck = true; }, 400);
    }, 250);
  }, 300);
}
if (typeof document !== 'undefined') {
  ['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.visibilityState === 'hidden') { wake++; stuck = false; ctx.suspend().catch(() => {}); }
    else if (prefs.sfx || prefs.music) revive();
  });
  window.addEventListener('pageshow', e => { if (e.persisted && ctx && (prefs.sfx || prefs.music)) revive(); });
}
const ready = () => !!(ctx && ctx.state === 'running');

// ── The sound effects: real recordings ────────────────────────────────────────────────────────────────────────────────
// Every effect is a recording of a real thing (paint-like plops and bubbles, a wooden tap, paper, water, a harp and a
// glockenspiel: all CC0, tools/make-sfx.py names the sources), never a synthesised tone: gliding beeps sounded like toy
// laser guns (Jared, 2026-12-16). They sit in one small file, decoded once on the first touch; SFX_MAP says where each is.
// Until it has loaded an effect is simply not heard.
let kit = null, kitRaw = null, kitBusy = false;
async function loadKit() {
  if (kit || kitBusy || !ctx) return;
  kitBusy = true; const forCtx = ctx;
  try {
    if (!kitRaw) kitRaw = await loadFile(SFX_FILE);
    if (kitRaw && kitRaw.byteLength) {
      const buf = await new Promise((ok, no) => forCtx.decodeAudioData(kitRaw.slice(0), ok, no));   // a copy: decoding empties what it is given
      if (ctx === forCtx) kit = buf;
    }
  } catch (e) { /* no effects this time */ }
  kitBusy = false;
  if (!kit && ctx && ctx !== forCtx) loadKit();        // the context was made again meanwhile
}
const rnd = (a, b) => a + Math.random() * (b - a);
// One recording, `at` seconds from now. rate: its speed (and so its pitch); from/len: a part of it; lp: a low-pass to
// soften it; shape: its own loudness curve (else it plays as recorded).
function play(name, { at = 0, vol = 0.3, rate = 1, from = 0, len = null, lp = 0, shape = null } = {}) {
  const m = SFX_MAP[name]; if (!kit || !m) return;
  const t = ctx.currentTime + at, s = ctx.createBufferSource(), g = ctx.createGain();
  const part = Math.min(len == null ? m[1] : len, m[1] - from), d = part / rate;
  s.buffer = kit; s.playbackRate.value = rate;
  if (shape) { g.gain.setValueAtTime(0.0001, t); shape(g.gain, t, vol, d); } else g.gain.setValueAtTime(vol, t);
  if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.5; s.connect(f); f.connect(g); } else s.connect(g);
  g.connect(fxBus); s.start(t, m[0] + from, part);
}
// The harp: eight recorded strings; the notes between them are the nearest string played a whole tone up or down.
const up = 2 ** (2 / 12), down = 2 ** (-2 / 12);
const HARP = { G3: ['harpG3', 1], C4: ['harpD4', down], D4: ['harpD4', 1], E4: ['harpD4', up], G4: ['harpA4', down], A4: ['harpA4', 1], C5: ['harpC5', 1], D5: ['harpC5', up],
  E5: ['harpE5', 1], G5: ['harpG5', 1], A5: ['harpG5', up], C6: ['harpD6', down], D6: ['harpD6', 1], E6: ['harpD6', up], G6: ['harpA6', down], A6: ['harpA6', 1] };
const harp = (n, at = 0, vol = 0.28) => play(HARP[n][0], { at, vol: vol * rnd(0.92, 1), rate: HARP[n][1] });
const run = (notes, gap, vol, at = 0) => notes.forEach((n, i) => harp(n, at + i * gap + rnd(0, 0.012), vol));   // plucked one after another, never machine-even
const glock = (n, at = 0, vol = 0.09) => play('glock' + n, { at, vol });

// A squirt of paint: a soft plop. Four recordings take turns (never the same twice running) and each paint sits a
// little higher or lower, so a recipe going in sounds like different paints, not one sound repeated.
const PLOPS = ['plop1', 'plop2', 'plop3', 'plop4'];
const PAINT_RATE = { r: 1, y: 1.1, b: 0.9, w: 1.16, k: 0.8, m: 1.05, c: 0.95 };
const rateOf = k => PAINT_RATE[k] || 0.82 + ([...String(k)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 8) * 0.05;
let lastPlop = -1;
function plop(k, at = 0, vol = 0.3) {
  let i = Math.floor(Math.random() * PLOPS.length); if (i === lastPlop) i = (i + 1) % PLOPS.length; lastPlop = i;
  play(PLOPS[i], { at, vol: vol * rnd(0.85, 1), rate: rateOf(k) * rnd(0.97, 1.03) });
}
const FX = {
  tap: () => play('tap', { vol: 0.1, rate: rnd(1.22, 1.32) }),                 // a light wooden tick
  squirt: k => plop(k),
  undo: () => play('blup', { vol: 0.2, rate: 0.85 }),                          // a bubble going back
  clear: () => play('splash', { vol: 0.14, rate: 1.1, lp: 5000 }),             // the bowl rinsed
  // results, as the score lands: the harp, more strings the better the match
  exact: () => { run(['C5', 'E5', 'G5', 'C6', 'E6'], 0.08, 0.3); ['C6', 'G6', 'C7'].forEach((n, i) => glock(n, 0.42 + i * 0.1, 0.09)); },
  perfect: () => run(['C5', 'E5', 'G5', 'C6'], 0.09, 0.3),
  good: () => run(['E5', 'G5'], 0.11, 0.26),
  ok: () => harp('E5', 0, 0.22),
  miss: () => { harp('A4', 0, 0.17); harp('E4', 0.2, 0.17); },
  // a brush snapping: a real dry crack of wood
  snap: () => play('crack', { vol: 0.26, rate: 1.15 }),
  // paint drops earned: two notes on the glockenspiel
  coin: () => { glock('G6', 0, 0.09); glock('C7', 0.09, 0.08); },
  // a level, a new paint, a finished painting, an exhibit opened
  level: () => { run(['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6', 'E6'], 0.065, 0.26); glock('C7', 0.6, 0.07); },
  open: () => run(['G4', 'C5', 'E5'], 0.075, 0.22),
  shop: () => play('plop2', { vol: 0.14, rate: 1.2 }),
  // the brush painting a color into the picture: paper-soft strokes, back and forth for as long as it paints
  stroke: ms => {
    const d = ms / 1000, n = Math.max(1, Math.round(d / 0.5)), each = d / n, len = SFX_MAP.paper ? SFX_MAP.paper[1] : 0.5;
    for (let i = 0; i < n; i++) play('paper', { at: i * each, vol: 0.11, rate: Math.min(1.3, Math.max(0.7, len / each)) * (i % 2 ? 1.06 : 0.95), lp: 4500 });
  },
};
export function sfx(kind, arg) {
  if (!prefs.sfx || !ready() || !FX[kind]) return;
  try { FX[kind](arg); } catch (e) { /* a sound is never worth an error */ }
}

// The mix, as the bowl plays it (times from app.js's times(m), in ms): each squirt plops back in, the bowl swirls (real
// water, stirred: it swells and dies away), and the mixed color arrives on two low harp strings.
export function mixSound(seq, T, swirlMs, drop) {
  if (!prefs.sfx || !ready()) return;
  try {
    seq.forEach((k, i) => plop(k, (i * drop) / 1000, 0.2));
    const a = T.mixAt / 1000, w = swirlMs / 1000 + 0.15, room = SFX_MAP.water ? SFX_MAP.water[1] : 0;
    if (room > 0.5) {
      const len = Math.min(w, room - 0.3);
      play('water', { at: a, vol: 0.2, from: rnd(0.25, Math.max(0.25, room - len)), len, lp: 2600,
        shape: (g, t, v, d) => { g.linearRampToValueAtTime(v * 0.6, t + d * 0.2); g.linearRampToValueAtTime(v, t + d * 0.65); g.linearRampToValueAtTime(0.0001, t + d); } });
    }
    harp('C4', T.col / 1000, 0.13); harp('G4', T.col / 1000 + 0.05, 0.1);
  } catch (e) { /* no sound this time */ }
}

// ── Music ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// Outside the hall the calm tracks in a shuffled order (music.file null); in the hall the place's song on repeat, joined
// where it is now on the wall clock (see next()). Each is
// faded in and out with a short rest between. Only the track playing is held in memory. A change fades the old one out.
const music = { on: false, src: null, gain: null, timer: null, gen: 0, file: null, order: [], i: 0 };
function shuffle(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const FADE = 2.5, REST = 2500, JOIN_FADE = 1.2, JOIN_TAIL = 4;   // joining a song part way: a quicker fade in; not in its last 4 s
export function musicStart() {
  if (!build()) return;
  music.on = true; const gen = ++music.gen;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  next(gen);
}
// The song the screen wants (its file), or null for the calm shuffle. The same keeps playing; another fades in at once.
export function musicSong(file) {
  file = file || null;
  if (file === music.file) return;
  music.file = file; music.order = [];
  if (!music.on) return;
  fadeOut(1.2); musicStart();
}
// A track's bytes. The iPhone app's web view gets an MP3 from Capacitor's file server as a bare (non-HTTP) response, so
// fetch() sees status 0 and ok false although the whole file is there: status 0 is taken as fine, and an empty body is
// asked for again through XMLHttpRequest. A missing file still fails in decodeAudioData and is skipped.
async function loadFile(url) {
  try {
    const res = await fetch(url);
    if (res.ok || res.status === 0) { const ab = await res.arrayBuffer(); if (ab.byteLength) return ab; }
  } catch (e) { /* tried again below */ }
  return new Promise(done => {
    try {
      const x = new XMLHttpRequest(); x.open('GET', url); x.responseType = 'arraybuffer';
      x.onload = () => done((x.status === 200 || x.status === 0) ? x.response : null);
      x.onerror = () => done(null); x.send();
    } catch (e) { done(null); }
  });
}
async function decode(url) {
  try {
    const ab = await loadFile(url);
    if (ab && ab.byteLength) return await new Promise((ok, no) => ctx.decodeAudioData(ab, ok, no));
  } catch (e) { /* none */ }
  return null;
}
let held = { file: null, buf: null };          // the song decoded last, so a repeat needs no second decode
async function next(gen) {
  if (gen !== music.gen) return;
  let file = music.file;
  if (!file) { if (music.i >= music.order.length) { music.order = shuffle(CALM.length); music.i = 0; } file = CALM[music.order[music.i++]].file; }
  const buf = held.file === file ? held.buf : await decode(file);
  if (gen !== music.gen) return;
  if (!buf) { music.timer = setTimeout(() => next(gen), REST); return; }
  held = { file, buf };
  const d = buf.duration;
  // A hall song is always playing in its room: it runs on the wall clock (the song, then the rest, over and over from a
  // fixed moment), so walking in joins it where it is now, never from the start. In the rest or its last seconds, it waits
  // for the next time round. The calm shuffle starts each track at its beginning.
  let off = 0;
  if (music.file) {
    const cycle = d + REST / 1000; off = (Date.now() / 1000) % cycle;
    if (off > d - JOIN_TAIL) { music.timer = setTimeout(() => next(gen), Math.max(50, (cycle - off) * 1000)); return; }
    if (off < 0.5) off = 0;
  }
  const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime + 0.05, left = d - off;
  const fin = off ? JOIN_FADE : FADE;
  s.buffer = buf;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1, t + fin);
  g.gain.setValueAtTime(1, t + Math.max(fin, left - FADE)); g.gain.exponentialRampToValueAtTime(0.0001, t + left);
  s.connect(g); g.connect(musBus); s.start(t, off);
  music.src = s; music.gain = g;
  s.onended = () => { if (music.src === s) { music.src = null; music.gain = null; } if (gen === music.gen) music.timer = setTimeout(() => next(gen), REST); };
}

// ── A song's 15-second preview (the shop) ─────────────────────────────────────────────────────────────────────────────
// Plays whether the music is on or not; the music dips under it and comes back after. One at a time.
const pv = { src: null, gain: null, n: 0 };
export async function previewPlay(file, onEnd) {
  if (!build()) return false;
  previewStop(); const n = ++pv.n;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  const buf = await decode(file);
  if (n !== pv.n || !buf) { if (n === pv.n && onEnd) onEnd(); return !!buf; }
  const t = ctx.currentTime + 0.03, s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = buf; g.gain.value = MUS_VOL * 2.2; s.connect(g); g.connect(out); s.start(t);
  musBus.gain.cancelScheduledValues(t); musBus.gain.setValueAtTime(musBus.gain.value, t); musBus.gain.linearRampToValueAtTime(MUS_VOL * 0.12, t + 0.4);
  pv.src = s; pv.gain = g;
  s.onended = () => { if (pv.src !== s) return; pv.src = null; pv.gain = null; duckBack(); if (onEnd) onEnd(); };
  return true;
}
export function previewStop() {
  pv.n++;
  const s = pv.src; pv.src = null; pv.gain = null;
  if (!s || !ctx) return;
  try { s.onended = null; s.stop(); } catch (e) { /* ended */ }
  duckBack();
}
function duckBack() { if (!ctx) return; const t = ctx.currentTime; musBus.gain.cancelScheduledValues(t); musBus.gain.setValueAtTime(musBus.gain.value, t); musBus.gain.linearRampToValueAtTime(MUS_VOL, t + 1.2); }
export const previewing = () => !!pv.src;

// The track playing fades out over `sec` and is let go.
function fadeOut(sec) {
  clearTimeout(music.timer);
  const s = music.src, g = music.gain; music.src = null; music.gain = null;
  if (!s || !ctx) return;
  try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t); g.gain.exponentialRampToValueAtTime(0.0001, t + sec); s.stop(t + sec + 0.05); } catch (e) { /* gone already */ }
}
// Music off: a quick fade, then the track is stopped and let go.
export function musicStop() { music.on = false; music.gen++; fadeOut(0.6); }
export function setSfx(on) { if (fxBus) fxBus.gain.value = on ? FX_VOL : 0; }
export const musicPlaying = () => music.on;
