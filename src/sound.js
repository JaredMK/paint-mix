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
import { OPT_FILE, OPT_MAP } from './sfx-opt-map.js';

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
  if (prefs.music && !music.on && !quiet) musicStart();
}
// Out of sight: the context sleeps (the music pauses where it is); back in front, it wakes. The iPhone does not always
// let it: after another app or the home screen the context can stay 'interrupted' or 'suspended', or say 'running'
// while its clock stands still and nothing is heard. So half a second after coming back its clock is checked, and a
// context that is not running is closed and a new one made, the music starting again on it (or, if the phone wants
// a touch first, on the next touch).
let stuck = false, wake = 0, quiet = false;   // quiet: the sound picker page, where no music plays
function remake() {
  const old = ctx;
  ctx = null; out = fxBus = musBus = room = null; kit = null; opt = null; held = { file: null, buf: null };
  music.src = music.gain = null; clearTimeout(music.timer); music.gen++;
  pv.n++; pv.src = pv.gain = null;
  if (old) { try { old.close().catch(() => {}); } catch (e) { /* gone */ } }
  if (!build()) return;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  if (prefs.music && !quiet) musicStart(); else music.on = false;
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
  if (wantOpt()) loadOpt();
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
// The sound picker (sounds.html): every effect has a few other recordings to try, in a second file that is fetched only
// on that page, or in the game on a device where a pick was made there (PICK_KEY, this device alone). A pick whose
// recording has not arrived yet plays the usual sound.
const PICK_KEY = 'paintmix.sfxpick';
let picks = {};
try { picks = JSON.parse(localStorage.getItem(PICK_KEY) || '{}') || {}; } catch (e) { picks = {}; }
let opt = null, optRaw = null, optBusy = false, optAsked = false;
const wantOpt = () => optAsked || Object.keys(picks).length > 0;
async function loadOpt() {
  if (opt || optBusy || !ctx) return;
  optBusy = true; const forCtx = ctx;
  try {
    if (!optRaw) optRaw = await loadFile(OPT_FILE);
    if (optRaw && optRaw.byteLength) {
      const buf = await new Promise((ok, no) => forCtx.decodeAudioData(optRaw.slice(0), ok, no));
      if (ctx === forCtx) opt = buf;
    }
  } catch (e) { /* the usual sounds then */ }
  optBusy = false;
  if (!opt && ctx && ctx !== forCtx) loadOpt();
}
const rnd = (a, b) => a + Math.random() * (b - a);
// One recording, `at` seconds from now. rate: its speed (and so its pitch); from/len: a part of it; lp: a low-pass to
// soften it; shape: its own loudness curve (else it plays as recorded).
function play(name, { at = 0, vol = 0.3, rate = 1, from = 0, len = null, lp = 0, shape = null } = {}) {
  const own = SFX_MAP[name], m = own || OPT_MAP[name], buf = own ? kit : opt; if (!buf || !m) return;
  const t = ctx.currentTime + at, s = ctx.createBufferSource(), g = ctx.createGain();
  const part = Math.min(len == null ? m[1] : len, m[1] - from), d = part / rate;
  s.buffer = buf; s.playbackRate.value = rate;
  if (shape) { g.gain.setValueAtTime(0.0001, t); shape(g.gain, t, vol, d); } else g.gain.setValueAtTime(vol, t);
  if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.5; s.connect(f); f.connect(g); } else s.connect(g);
  g.connect(fxBus); s.start(t, m[0] + from, part);
}
// An instrument: a few recorded notes; the notes between are the nearest one played up or down a few semitones.
const st = n => 2 ** (n / 12);
const HARP = { C3: ['harpC3', 0], E3: ['harpC3', 4], G3: ['harpG3', 0], C4: ['harpD4', -2], D4: ['harpD4', 0], E4: ['harpD4', 2], G4: ['harpA4', -2], A4: ['harpA4', 0], C5: ['harpC5', 0], D5: ['harpC5', 2],
  E5: ['harpE5', 0], G5: ['harpG5', 0], A5: ['harpG5', 2], C6: ['harpD6', -2], D6: ['harpD6', 0], E6: ['harpD6', 2], G6: ['harpA6', -2], A6: ['harpA6', 0] };
const MAR = { G3: ['marF3', 2], C4: ['marC4', 0], E4: ['marG4', -3], G4: ['marG4', 0], A4: ['marG4', 2], C5: ['marB4', 1], E5: ['marF5', -1], G5: ['marF5', 2], C6: ['marC6', 0], E6: ['marC6', 4] };
const PNO = { A2: ['pnoA2', 0], C3: ['pnoCs3', -1], E3: ['pnoF3', -1], G3: ['pnoA3', -2], A3: ['pnoA3', 0], C4: ['pnoCs4', -1], E4: ['pnoF4', -1], G4: ['pnoA4', -2], A4: ['pnoA4', 0], C5: ['pnoCs5', -1], E5: ['pnoF5', -1], G5: ['pnoF5', 2] };
const note = (T, n, at = 0, vol = 0.28) => play(T[n][0], { at, vol: vol * rnd(0.92, 1), rate: st(T[n][1]) });
const harp = (n, at, vol) => note(HARP, n, at, vol);
const runOf = (T, notes, gap, vol, at = 0) => notes.forEach((n, i) => note(T, n, at + i * gap + rnd(0, 0.012), vol));   // one after another, never machine-even
const run = (notes, gap, vol, at) => runOf(HARP, notes, gap, vol, at);
const glock = (n, at = 0, vol = 0.09) => play('glock' + n, { at, vol });

// A squirt of paint. A few recordings take turns (never the same twice running) and each paint sits a little higher or
// lower, so a recipe going in sounds like different paints, not one sound repeated.
const PAINT_RATE = { r: 1, y: 1.1, b: 0.9, w: 1.16, k: 0.8, m: 1.05, c: 0.95 };
const rateOf = k => PAINT_RATE[k] || 0.82 + ([...String(k)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 8) * 0.05;
const last = {};
function turn(set, k, at, vol, bend = 1) {
  let i = Math.floor(Math.random() * set.length); if (set.length > 1 && i === last[set[0]]) i = (i + 1) % set.length; last[set[0]] = i;
  play(set[i], { at, vol: vol * rnd(0.85, 1), rate: (1 + (rateOf(k) - 1) * bend) * rnd(0.97, 1.03) });
}
const PLOPS = ['plop1', 'plop2', 'plop3', 'plop4'];
// the brush going back and forth for as long as it paints
function strokes(clip, ms, vol, lp) {
  const m = SFX_MAP[clip] || OPT_MAP[clip], d = ms / 1000, n = Math.max(1, Math.round(d / 0.5)), each = d / n, len = m ? m[1] : 0.5;
  for (let i = 0; i < n; i++) play(clip, { at: i * each, vol, rate: Math.min(1.3, Math.max(0.7, len / each)) * (i % 2 ? 1.06 : 0.95), lp });
}
// A result in four sizes (ok, good, perfect, exact) on one instrument: more notes the better the match.
const tiers = (T, lo, vol, gap, top) => ({
  ok: () => note(T, lo[1], 0, vol * 0.8),
  good: () => runOf(T, lo.slice(1, 3), gap * 1.2, vol * 0.9),
  perfect: () => runOf(T, lo, gap, vol),
  exact: () => { runOf(T, lo, gap, vol); if (top) top(lo.length * gap); },
});
// A squirt cut short and played low: only the first moment of the recording, slowed, dying away at once.
function quick(set, k, at, vol, rate, len, lp) {
  let i = Math.floor(Math.random() * set.length); if (set.length > 1 && i === last['q' + set[0]]) i = (i + 1) % set.length; last['q' + set[0]] = i;
  play(set[i], { at, vol: vol * rnd(0.85, 1), rate: rate * (1 + (rateOf(k) - 1) * 0.4) * rnd(0.97, 1.03), len, lp,
    shape: (g, t, v, d) => { g.linearRampToValueAtTime(v, t + 0.004); g.setValueAtTime(v, t + d * 0.35); g.exponentialRampToValueAtTime(v * 0.03, t + d * 0.92); g.linearRampToValueAtTime(0.0001, t + d); } });
}
// The mix, as the bowl plays it (times from app.js's times(m), in ms): each squirt goes back in (pops), the bowl swirls
// (real water, stirred: it swells and dies away), and the mixed color arrives on low harp strings (end).
const mixOf = (pops, end) => (seq, T, swirlMs, drop) => {
  if (pops) { const sq = chosen('squirt').fn; seq.forEach((k, i) => sq(k, (i * drop) / 1000, 0.2)); }
  const a = T.mixAt / 1000, w = swirlMs / 1000 + 0.15, room = SFX_MAP.water ? SFX_MAP.water[1] : 0;
  if (room > 0.5) {
    const len = Math.min(w, room - 0.3);
    play('water', { at: a, vol: 0.2, from: rnd(0.25, Math.max(0.25, room - len)), len, lp: 2600,
      shape: (g, t, v, d) => { g.linearRampToValueAtTime(v * 0.6, t + d * 0.2); g.linearRampToValueAtTime(v, t + d * 0.65); g.linearRampToValueAtTime(0.0001, t + d); } });
  }
  if (end === 'two') { harp('C4', T.col / 1000, 0.26); harp('G4', T.col / 1000 + 0.09, 0.22); }   // the two notes from before, louder than the swirl (Jared, 2026-12-21: C3 alone is too low for a phone's speaker)
  if (end === 'harp') { harp('C4', T.col / 1000, 0.13); harp('G4', T.col / 1000 + 0.05, 0.1); }
  if (end === 'low') harp('C3', T.col / 1000, 0.28);   // 0.12 sat at the swirl's own level and went unheard (Jared, 2026-12-18)
  if (end === 'g3') harp('G3', T.col / 1000, 0.24);
  if (end === 'c4') harp('C4', T.col / 1000, 0.22);
};
// Every sound and the recordings it can be: the first of each is the game's own (Jared's picks by ear, 2026-12-18). `say` is the picker page's label.
const SLOTS = {
  squirt: { say: 'Paint going into the bowl', opts: {
    qscrape: { say: 'Quick low scrape (now)', fn: (k, at = 0, vol = 0.3) => quick(['scrape1', 'scrape2', 'scrape3', 'scrape4'], k, at, vol * 2, 0.68, 0.1, 2400) },
    plop: { say: 'Plops', fn: (k, at = 0, vol = 0.3) => turn(PLOPS, k, at, vol) },
    qplop: { say: 'Quick low plop', fn: (k, at = 0, vol = 0.3) => quick(PLOPS, k, at, vol * 1.2, 0.7, 0.09, 2600) },
    qdeep: { say: 'Quicker, deeper plop', fn: (k, at = 0, vol = 0.3) => quick(PLOPS, k, at, vol * 1.4, 0.52, 0.06, 1600) },
    qscoop: { say: 'Quick low scoop', fn: (k, at = 0, vol = 0.3) => quick(['scoop1', 'scoop2', 'scoop3', 'scoop4'], k, at, vol * 1.3, 0.68, 0.09, 2400) },
    qpop: { say: 'Quick low pop', fn: (k, at = 0, vol = 0.3) => quick(['pop1', 'pop2', 'pop3', 'pop4'], k, at, vol * 1.1, 0.6, 0.07, 2600) },
    qbub: { say: 'Quick low bubble', fn: (k, at = 0, vol = 0.3) => quick(['bub3', 'blup'], k, at, vol * 1.1, 0.6, 0.08, 2200) },
    qtick: { say: 'Soft low tick', fn: (k, at = 0, vol = 0.3) => quick(['woodLow', 'woodMid'], k, at, vol * 0.6, 0.7, 0.07, 1800) } } },
  mix: { say: 'Mixing', opts: {
    two: { say: 'Swirl, then two harp notes as the color lands (now)', fn: mixOf(false, 'two') },
    low: { say: 'Swirl, then one very low harp note', fn: mixOf(false, 'low') },
    g3: { say: 'Swirl, then one low harp note (a little higher)', fn: mixOf(false, 'g3') },
    c4: { say: 'Swirl, then one middle harp note', fn: mixOf(false, 'c4') },
    swirl: { say: 'Swirl only', fn: mixOf(false, null) },
    all: { say: 'Paint sounds, swirl, harp at the end', fn: mixOf(true, 'harp') },
    noDing: { say: 'Paint sounds and swirl, no note at the end', fn: mixOf(true, null) },
    noPops: { say: 'Swirl, then the two harp notes from before', fn: mixOf(false, 'harp') } } },
  result: { say: 'Your score lands', kinds: ['ok', 'good', 'perfect', 'exact'], opts: {
    harpTwo: { say: 'Low harp, two notes at most (now)', fn: { ok: () => harp('C4', 0, 0.18), good: () => harp('G3', 0, 0.2),
      perfect: () => run(['G3', 'C4'], 0.2, 0.22), exact: () => run(['C3', 'G3', 'C4'], 0.2, 0.24) } },
    harp: { say: 'Harp', fn: { ...tiers(HARP, ['C5', 'E5', 'G5', 'C6'], 0.3, 0.09), ok: () => harp('E5', 0, 0.22), good: () => run(['E5', 'G5'], 0.11, 0.26),
      exact: () => { run(['C5', 'E5', 'G5', 'C6', 'E6'], 0.08, 0.3); ['C6', 'G6', 'C7'].forEach((n, i) => glock(n, 0.42 + i * 0.1, 0.09)); } } },
    harpLow: { say: 'Low, slow harp', fn: tiers(HARP, ['C4', 'G4', 'C5', 'E5'], 0.2, 0.16) },
    harpLower: { say: 'A little lower', fn: tiers(HARP, ['G3', 'C4', 'G4', 'C5'], 0.22, 0.17) },
    harpLowest: { say: 'Lower still, slower', fn: tiers(HARP, ['C3', 'G3', 'C4', 'G4'], 0.24, 0.2) },
    harpStrum: { say: 'One soft low strum', fn: { ok: () => harp('C4', 0, 0.18), good: () => run(['C4', 'G4'], 0.04, 0.18),
      perfect: () => run(['G3', 'C4', 'G4'], 0.04, 0.2), exact: () => run(['C3', 'G3', 'C4', 'G4'], 0.045, 0.22) } } } },
  miss: { say: 'A miss', opts: {
    woodTwo: { say: 'Two soft knocks (now)', fn: () => { play('woodLow', { vol: 0.18, rate: 0.85 }); play('woodLow', { at: 0.16, vol: 0.14, rate: 0.7 }); } },
    harp: { say: 'Two falling harp notes', fn: () => { harp('A4', 0, 0.17); harp('E4', 0.2, 0.17); } },
    wood: { say: 'A soft wooden knock', fn: () => play('woodLow', { vol: 0.2, rate: 0.9 }) },
    woodLower: { say: 'Lower knock', fn: () => play('woodLow', { vol: 0.24, rate: 0.68, lp: 2400 }) },
    knock: { say: 'Dull, deeper knock', fn: () => play('knock', { vol: 0.2, rate: 0.8, lp: 2400 }) } } },
  collect: { say: 'Collecting the visitors\' drops', opts: {
    marRun: { say: 'Marimba, three notes rising (now)', fn: () => runOf(MAR, ['C5', 'E5', 'G5'], 0.09, 0.24) },
    marLower: { say: 'Marimba, two notes', fn: () => { note(MAR, 'C5', 0, 0.22); note(MAR, 'G5', 0.1, 0.22); } },
    harp: { say: 'Harp, three notes rising', fn: () => run(['G4', 'C5', 'E5'], 0.08, 0.24) } } },
  coin: { say: 'Paint drops earned', opts: {
    marLower: { say: 'Marimba, a little lower (now)', fn: () => { note(MAR, 'C5', 0, 0.2); note(MAR, 'G5', 0.1, 0.2); } },
    glock: { say: 'Glockenspiel', fn: () => { glock('G6', 0, 0.09); glock('C7', 0.09, 0.08); } },
    marimba: { say: 'Marimba', fn: () => { note(MAR, 'G5', 0, 0.2); note(MAR, 'C6', 0.1, 0.2); } },
    marLow: { say: 'Marimba, lower', fn: () => { note(MAR, 'G4', 0, 0.22); note(MAR, 'C5', 0.11, 0.22); } },
    marLowest: { say: 'Marimba, lowest', fn: () => { note(MAR, 'C4', 0, 0.24); note(MAR, 'G4', 0.12, 0.24); } },
    marOne: { say: 'One low marimba note', fn: () => note(MAR, 'C5', 0, 0.22) } } },
  level: { say: 'Level up, painting finished', opts: {
    piano: { say: 'Soft piano (now)', fn: () => runOf(PNO, ['C4', 'G4', 'C5', 'E5', 'G5'], 0.14, 0.28) },
    harp: { say: 'Harp sweep with a bell', fn: () => { run(['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6', 'E6'], 0.065, 0.26); glock('C7', 0.6, 0.07); } },
    pianoLower: { say: 'Piano, a little lower', fn: () => runOf(PNO, ['G3', 'C4', 'G4', 'C5', 'E5'], 0.15, 0.28) },
    pianoLow: { say: 'Piano, an octave lower', fn: () => runOf(PNO, ['C3', 'G3', 'C4', 'E4', 'G4'], 0.16, 0.3) },
    pianoSlow: { say: 'Low piano, slower, four notes', fn: () => runOf(PNO, ['C3', 'G3', 'C4', 'G4'], 0.22, 0.3) },
    pianoChord: { say: 'One low piano chord', fn: () => runOf(PNO, ['C3', 'G3', 'E4'], 0.035, 0.3) } } },
  open: { say: 'Something opens', opts: {
    harp: { say: 'Harp (now)', fn: () => run(['G4', 'C5', 'E5'], 0.075, 0.22) },
    marimba: { say: 'Marimba', fn: () => runOf(MAR, ['G4', 'C5', 'E5'], 0.1, 0.2) },
    piano: { say: 'Soft piano', fn: () => runOf(PNO, ['G4', 'C5', 'E5'], 0.12, 0.26) } } },
  tap: { say: 'Button tap', opts: {
    woodLow: { say: 'Lower wooden tap (now)', fn: () => play('woodLow', { vol: 0.12, rate: rnd(1.05, 1.15) }) },
    wood: { say: 'Light wooden tick', fn: () => play('tap', { vol: 0.1, rate: rnd(1.22, 1.32) }) },
    pop: { say: 'Tiny pop', fn: () => play('pop3', { vol: 0.12, rate: rnd(1.0, 1.1) }) },
    bubble: { say: 'Bubble', fn: () => play('bub3', { vol: 0.12, rate: rnd(1.1, 1.2) }) },
    off: { say: 'No sound', fn: () => {} } } },
  undo: { say: 'Undo a squirt', opts: {
    scoop: { say: 'Scoop (now)', fn: () => play('scoop1', { vol: 0.26, rate: 0.9 }) },
    blup: { say: 'Bubble', fn: () => play('blup', { vol: 0.2, rate: 0.85 }) },
    pop: { say: 'Low pop', fn: () => play('pop1', { vol: 0.2, rate: 0.8 }) } } },
  clear: { say: 'Empty the bowl', opts: {
    splashC: { say: 'Deep slosh (now)', fn: () => play('splashC', { vol: 0.18 }) },
    splash: { say: 'Splash', fn: () => play('splash', { vol: 0.14, rate: 1.1, lp: 5000 }) },
    splashB: { say: 'Smaller splash', fn: () => play('splashB', { vol: 0.16, lp: 5000 }) },
    splashD: { say: 'Quick rinse', fn: () => play('splashD', { vol: 0.16, lp: 5000 }) },
    crumple: { say: 'Paper wipe', fn: () => play('crumple', { vol: 0.14, lp: 5000 }) } } },
  snap: { say: 'A brush breaks', opts: {
    crack: { say: 'Dry crack (now)', fn: () => play('crack', { vol: 0.26, rate: 1.15 }) },
    crackB: { say: 'Second crack', fn: () => play('crackB', { vol: 0.24, rate: 1.1 }) },
    crackC: { say: 'Third crack', fn: () => play('crackC', { vol: 0.24, rate: 1.1 }) },
    knock: { say: 'Dull wooden knock', fn: () => play('knock', { vol: 0.24 }) } } },
  stroke: { say: 'Brush painting the picture', arg: 1100, opts: {
    paperC: { say: 'Longer paper stroke (now)', fn: ms => strokes('paperC', ms, 0.13, 4500) },
    paper: { say: 'Paper swipes', fn: ms => strokes('paper', ms, 0.11, 4500) },
    paperB: { say: 'Softer paper', fn: ms => strokes('paperB', ms, 0.14, 4500) },
    paperD: { say: 'Low paper brush', fn: ms => strokes('paperD', ms, 0.13, 4000) },
    wet: { say: 'Wet brush', fn: ms => strokes('scoop2', ms, 0.2, 5000) } } },
  shop: { say: 'Buying in the shop', opts: {
    pop: { say: 'Pop (now)', fn: () => play('plop2', { vol: 0.14, rate: 1.2 }) },
    glock: { say: 'One bell note', fn: () => glock('G6', 0, 0.08) },
    marimba: { say: 'One marimba note', fn: () => note(MAR, 'C5', 0, 0.2) } } },
};
const KIND_SLOT = { ok: 'result', good: 'result', perfect: 'result', exact: 'result' };
const chosen = slot => { const S = SLOTS[slot], id = picks[slot]; return S.opts[id] && opt ? S.opts[id] : Object.values(S.opts)[0]; };
function fire(slot, o, kind, ...a) { const f = o.fn; return (typeof f === 'function' ? f : f[kind])(...a); }
export function sfx(kind, arg) {
  const slot = KIND_SLOT[kind] || kind;
  if (!prefs.sfx || !SLOTS[slot]) return;
  const go = () => { try { fire(slot, chosen(slot), kind, arg); } catch (e) { /* a sound is never worth an error */ } };
  if (ready() && kit) go(); else soon(go);
}
// A sound asked for while the context is still waking or the recordings still loading (the first tap after opening the
// game or coming back to it: often the tap that collects the visitors' drops) waits for them, up to SOON_MS, instead of
// being lost. Later than that it is dropped: a sound long after its tap is worse than none.
const SOON_MS = 1500;
let waiting = [], soonTimer = 0;
function soon(go) {
  if (!ctx) return;
  waiting.push({ go, t: Date.now() });
  if (soonTimer) return;
  const check = () => {
    soonTimer = 0; const now = Date.now();
    waiting = waiting.filter(w => now - w.t < SOON_MS);
    if (!waiting.length) return;
    if (ready() && kit) { const w = waiting; waiting = []; w.forEach(x => x.go()); return; }
    soonTimer = setTimeout(check, 40);
  };
  soonTimer = setTimeout(check, 40);
}
// For the picker page: the list, one option played, a pick kept (null: back to the game's own).
export function sfxSlots() { optAsked = true; quiet = true; if (ctx) loadOpt(); return Object.entries(SLOTS).map(([id, S]) => ({ id, say: S.say, kinds: S.kinds || null, pick: S.opts[picks[id]] ? picks[id] : Object.keys(S.opts)[0], opts: Object.entries(S.opts).map(([oid, o]) => ({ id: oid, say: o.say })) })); }
export function sfxTry(slot, id, kind) {
  optAsked = true; quiet = true; unlock(); const S = SLOTS[slot]; if (!ready() || !S || !S.opts[id]) return false;
  if (!opt) loadOpt();
  if (!(kit && opt)) return false;   // still loading: the page asks again
  try {
    if (slot === 'mix') { S.opts[id].fn(['r', 'y', 'b'], { mixAt: 760, col: 2100 }, 1200, 220); return true; }
    if (slot === 'squirt') ['r', 'y', 'b'].forEach((k, i) => S.opts[id].fn(k, i * 0.22, 0.3)); else fire(slot, S.opts[id], kind || (S.kinds || [])[0], S.arg);
  } catch (e) { return false; }
  return true;
}
export function sfxPick(slot, id) {
  if (!SLOTS[slot]) return;
  if (!id || id === Object.keys(SLOTS[slot].opts)[0] || !SLOTS[slot].opts[id]) delete picks[slot]; else picks[slot] = id;
  try { localStorage.setItem(PICK_KEY, JSON.stringify(picks)); } catch (e) { /* this visit only */ }
}
export const sfxPicks = () => ({ ...picks });

export function mixSound(seq, T, swirlMs, drop) {
  if (!prefs.sfx || !ready()) return;
  try { chosen('mix').fn(seq, T, swirlMs, drop); } catch (e) { /* no sound this time */ }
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
