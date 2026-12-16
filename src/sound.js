// Perfect Palette's sound: soft synthesised effects (made here, sample by sample in the browser's Web Audio: nothing
// to license) and the background music (CC0 tracks in assets/music/, src/music.js lists them).
//
// One AudioContext, made and resumed on the first touch (iPhone plays nothing before a gesture). Its session is
// 'ambient' (navigator.audioSession where the browser has it; the app's AppDelegate sets the same natively): the game
// mixes with whatever else is playing, an audiobook keeps going, and the silent switch mutes it.
//
// Everything passes a gentle room (a short made-up reverb) and a limiter, so no sound is ever sharp or loud.
import { prefs } from './prefs.js';
import { CALM } from './music.js';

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
  const roomOut = ctx.createGain(); roomOut.gain.value = 0.22;
  room.connect(roomLp); roomLp.connect(roomOut); roomOut.connect(out);
  fxBus = ctx.createGain(); fxBus.gain.value = prefs.sfx ? FX_VOL : 0; fxBus.connect(out); fxBus.connect(room);
  musBus = ctx.createGain(); musBus.gain.value = MUS_VOL; musBus.connect(out);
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
  ctx = null; out = fxBus = musBus = room = null; noiseBuf = null; held = { file: null, buf: null };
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

// ── Building blocks ──────────────────────────────────────────────────────────────────────────────────────────────────
// A voice: an oscillator through its own gain, attack and exponential decay, at `at` seconds from now.
function tone(f, { at = 0, dur = 0.4, vol = 0.3, type = 'sine', atk = 0.006, to = null, glide = 0.08, dest = fxBus } = {}) {
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + glide);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
}
// A soft mallet: the note and a faint high partial that dies fast (a marimba's wooden ring).
function mallet(f, at = 0, vol = 0.22, dur = 0.9) {
  tone(f, { at, dur, vol, type: 'sine', atk: 0.004 });
  tone(f * 4, { at, dur: 0.12, vol: vol * 0.25, type: 'sine', atk: 0.002 });
  tone(f * 2, { at, dur: dur * 0.45, vol: vol * 0.18, type: 'triangle', atk: 0.004 });
}
let noiseBuf = null;
const noise = () => {
  if (noiseBuf) return noiseBuf;
  const n = ctx.sampleRate; noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuf;
};
// Filtered noise: a band that can move (f0 to f1) with its own swell.
function hiss({ at = 0, dur = 0.2, vol = 0.1, f0 = 1200, f1 = null, q = 1.2, type = 'bandpass', atk = 0.01, shape = null } = {}) {
  const t = ctx.currentTime + at, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise(); s.loop = true;
  fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t);
  if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  if (shape) shape(g.gain, t, vol, dur);
  else { g.gain.exponentialRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  s.connect(fl); fl.connect(g); g.connect(fxBus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
}

// Notes: C major pentatonic, so any sounds that overlap still agree.
const N = { C4: 261.63, D4: 293.66, E4: 329.63, G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.66, E6: 1318.5, G6: 1567.98 };
// Each paint its own pitch, so a recipe plays a little tune as it goes in. An exhibit's paints (other keys) take one by
// their name's letters.
const PAINT_NOTE = { r: N.C5, y: N.E5, b: N.G4, w: N.A5, k: N.C4, m: N.D5, c: N.A4 };
const SCALE = [N.C4, N.D4, N.E4, N.G4, N.A4, N.C5, N.D5, N.E5, N.G5, N.A5];
const noteOf = k => PAINT_NOTE[k] || SCALE[[...String(k)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % SCALE.length];

// ── The effects ──────────────────────────────────────────────────────────────────────────────────────────────────────
// A squirt: a round "bloop" falling onto the paint's note, with a soft wet pat.
function bloop(k, at = 0, vol = 0.26) {
  const f = noteOf(k);
  tone(f * 1.7, { at, dur: 0.22, vol, type: 'sine', atk: 0.004, to: f, glide: 0.07 });
  tone(f * 0.5, { at, dur: 0.12, vol: vol * 0.35, type: 'sine', atk: 0.003 });
  hiss({ at: at + 0.02, dur: 0.07, vol: vol * 0.22, f0: 2400, q: 0.8 });
}
const FX = {
  tap: () => { tone(1500, { dur: 0.05, vol: 0.07, atk: 0.002, to: 900, glide: 0.04 }); hiss({ dur: 0.03, vol: 0.04, f0: 4000, q: 2 }); },
  squirt: k => bloop(k),
  undo: () => tone(N.G4, { dur: 0.18, vol: 0.14, to: N.D4, glide: 0.12 }),
  clear: () => hiss({ dur: 0.32, vol: 0.1, f0: 2600, f1: 500, q: 0.9 }),
  // results, as the score lands
  exact: () => { [N.C5, N.E5, N.G5, N.C6, N.E6].forEach((f, i) => mallet(f, i * 0.085, 0.2)); [N.G6, N.E6, N.G6].forEach((f, i) => tone(f, { at: 0.5 + i * 0.07, dur: 0.5, vol: 0.05 })); },
  perfect: () => [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => mallet(f, i * 0.09, 0.2)),
  good: () => { mallet(N.E5, 0, 0.18); mallet(N.G5, 0.1, 0.18); },
  ok: () => mallet(N.E5, 0, 0.15),
  miss: () => { tone(N.A4, { dur: 0.5, vol: 0.12, type: 'triangle' }); tone(N.E4, { at: 0.16, dur: 0.7, vol: 0.12, type: 'triangle' }); },
  // a brush snapping: a dry crack and a small wooden knock
  snap: () => { hiss({ dur: 0.05, vol: 0.18, f0: 3000, q: 0.7, type: 'highpass' }); tone(180, { at: 0.01, dur: 0.12, vol: 0.18, to: 90, glide: 0.1 }); },
  // paint drops (coins) earned
  coin: () => { tone(N.E6, { dur: 0.35, vol: 0.09 }); tone(N.A5 * 2, { at: 0.07, dur: 0.5, vol: 0.08 }); },
  // a level, a new paint, a finished painting, an exhibit opened
  level: () => { [N.C5, N.G5, N.C6, N.E6, N.G6].forEach((f, i) => mallet(f, i * 0.11, 0.16, 1.3)); tone(N.C4, { dur: 1.6, vol: 0.08, type: 'triangle', atk: 0.05 }); },
  open: () => { [N.G4, N.C5, N.E5].forEach((f, i) => mallet(f, i * 0.07, 0.13)); },
  shop: () => { tone(N.G5, { dur: 0.12, vol: 0.06 }); tone(N.C6, { at: 0.05, dur: 0.2, vol: 0.06 }); },
  // the brush painting a colour into the picture: a soft bristly stroke
  stroke: ms => hiss({ dur: ms / 1000, vol: 0.07, f0: 1800, f1: 2600, q: 0.6, shape: (g, t, v, d) => { g.linearRampToValueAtTime(v, t + 0.08); g.setValueAtTime(v, t + d * 0.75); g.linearRampToValueAtTime(0.0001, t + d); } }),
};
export function sfx(kind, arg) {
  if (!prefs.sfx || !ready() || !FX[kind]) return;
  try { FX[kind](arg); } catch (e) { /* a sound is never worth an error */ }
}

// The mix, as the bowl plays it (times from app.js's times(m), in ms): each squirt drops back in on its note, the bowl
// swirls (a soft wash that rises and turns), the mixed colour blooms (a warm chord) and the bowl slides to the card.
export function mixSound(seq, T, swirlMs, drop) {
  if (!prefs.sfx || !ready()) return;
  try {
    seq.forEach((k, i) => bloop(k, (i * drop) / 1000, 0.16));
    const a = T.mixAt / 1000, w = swirlMs / 1000;
    hiss({ at: a, dur: w + 0.15, vol: 0.12, f0: 380, f1: 1500, q: 1.6, shape: (g, t, v, d) => { g.linearRampToValueAtTime(v * 0.5, t + d * 0.2); g.linearRampToValueAtTime(v, t + d * 0.7); g.exponentialRampToValueAtTime(0.0001, t + d); } });
    tone(N.C4 / 2, { at: a, dur: w, vol: 0.06, type: 'sine', atk: 0.2 });
    [N.C5, N.E5, N.G5].forEach((f, i) => tone(f, { at: T.col / 1000 + i * 0.03, dur: 0.9, vol: 0.07, atk: 0.02 }));
    hiss({ at: T.col / 1000 + 0.08, dur: 0.3, vol: 0.05, f0: 900, f1: 350, q: 0.8 });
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
