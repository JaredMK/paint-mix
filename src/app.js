// Paint Mix: the app. Home, Endless (Tic Tac Chaos's Paint Mix loop: squirt paint into the bowl, Mix, see how near
// you got, next colour), and a hidden stats screen for the test week (a long press on the title).
// Everything lives in localStorage; nothing goes over the network.
import { BANDS, GOOD, LEVELS, PER_LEVEL, PMT, PM_KEYS, PM_PAINT, emptyRecipe, levelOf, newTarget, paintMix, paintScore, paintSum } from './mix.js';

const KEY = 'paintmix.v1';
const SESSION_GAP = 10 * 60 * 1000;               // a new session after ten minutes away
const HOLD_MS = 700;                               // the long press that opens the stats
const app = document.getElementById('app');

// ── State ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const fresh = () => ({ v: 1, screen: 'home', good: 0, rounds: 0, points: 0, streak: 0, best: 0, perfect: 0, round: null, recent: [], sessions: [] });
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return Object.assign(fresh(), s); } catch (e) { /* a broken save: start again */ }
  return fresh();
}
let S = load();
let storeOk = true;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); storeOk = true; } catch (e) { storeOk = false; } }
const level = () => levelOf(S.good);

// ── Sessions (the test week's numbers, kept on the phone) ────────────────────────────────────────────────────────────
function session() {
  const now = Date.now(); let s = S.sessions[S.sessions.length - 1];
  if (!s || now - s.last > SESSION_GAP) { s = { start: now, last: now, rounds: 0, pts: 0, scores: [], best: 0, lv: level() }; S.sessions.push(s); if (S.sessions.length > 300) S.sessions.shift(); }
  else s.last = now;
  return s;
}
function touch() { session(); save(); }

// ── Haptics: the Vibration API where there is one; on iPhone Safari (no Vibration API), the tick iOS 18 gives a switch
// toggled by a tap. Silent wherever neither works. ───────────────────────────────────────────────────────────────────────
const VIBE = { tap: 8, mix: 14, good: [18, 60, 18], perfect: [20, 50, 20, 50, 30], miss: 40 };
function haptic(kind) {
  try {
    if (navigator.vibrate) { navigator.vibrate(VIBE[kind] || 8); return; }
    const l = document.getElementById('hap'); if (l) l.click();
  } catch (e) { /* no haptics here */ }
}

// ── Timers for a mix's animation (cleared when the screen changes) ───────────────────────────────────────────────────
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ── Drawing helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const counts = seq => { const m = emptyRecipe(); for (const k of seq) m[k]++; return m; };
const seqOf = m => { const out = []; for (const k of PM_KEYS) for (let i = 0; i < (m[k] || 0); i++) out.push(k); return out; };
const BOWL = { x: 147, y: 62, rim: 47, r: 39 };
const CHIP = { x: 12, y: 12, w: 78, h: 100, strip: 24, rx: 9 };
function slot(i, n) { const a = i * 2.39996, d = n <= 1 ? 0 : 10.5 * Math.sqrt(i + 0.25); return [BOWL.x + Math.cos(a) * d, BOWL.y + Math.sin(a) * d, n <= 3 ? 12 : n <= 5 ? 10.5 : 9.5]; }
function times(m) { const mixAt = paintSum(m) * PMT.drop + PMT.pre, col = mixAt + PMT.swirl, side = col + PMT.slide; return { mixAt, col, side, say: side + PMT.count }; }
const late = (cls, t) => `class="${cls} late" style="--t:${Math.round(t)}ms"`;

const pot = (k, n, on) => {
  const c = rgb(PM_PAINT[k].c);
  return `<button class="pmpot" data-act="add" data-v="${k}"${on ? '' : ' disabled'} aria-label="${PM_PAINT[k].name}${n ? `: ${n} in the bowl` : ''}"><svg viewBox="0 0 44 46" aria-hidden="true"><path class="pmtin" d="M6 14v22c0 3.6 6.3 6.5 16 6.5s16-2.9 16-6.5V14z"/><path class="pmlab" d="M6 22v9c0 3.6 6.3 6.5 16 6.5s16-2.9 16-6.5v-9c0 3.6-6.3 6.5-16 6.5S6 25.6 6 22z" fill="${c}"/><ellipse class="pmtop" cx="22" cy="14" rx="16" ry="6.5" fill="${c}"/><path class="pmdrip" d="M30 18.5c0 3 .3 6.5 2.2 6.5s2.2-3.2 2.3-8.2z" fill="${c}"/><ellipse class="pmsh" cx="17" cy="12.5" rx="6" ry="1.8"/></svg><i class="pmn${n ? ' on' : ''}">${n || ''}</i></button>`;
};

// The table: the target on a paint chip at the left, the bowl at the right with a measure mark for every squirt it holds.
// After a mix: the squirts drop in, swirl into one colour, the bowl slides to the chip and dabs the mix beside the target.
function table(r, anim, justAdded) {
  const res = r.res, seq = res ? seqOf(res.m) : r.seq, n = seq.length, cap = r.cap;
  const mixed = res ? res.c : null;
  const marks = Array.from({ length: cap }, (_, i) => { const ang = Math.PI * (0.5 + (i - (cap - 1) / 2) * (cap > 6 ? 0.16 : 0.19)), x = BOWL.x + Math.cos(ang) * 43, y = BOWL.y + Math.sin(ang) * 43; return `<circle class="pmmk${i < n ? ' on' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.3"/>`; }).join('');
  const blobs = seq.map((k, i) => { const [x, y, rr] = slot(i, n); return `<circle class="pmblob${anim ? ' late' : ''}${!res && justAdded && i === n - 1 ? ' nw' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${rgb(PM_PAINT[k].c)}"${anim ? ` style="--t:${i * PMT.drop}ms"` : ''}/>`; }).join('');
  const fin = res ? `<circle class="pmfin${anim ? ' go' : ''}" cx="${BOWL.x}" cy="${BOWL.y}" r="${BOWL.r}" fill="${rgb(mixed)}"/>` : '';
  const arms = anim ? PM_KEYS.filter(k => res.m[k]) : [], arm = `M${BOWL.x} ${BOWL.y}m0-5a5 5 0 0 1 5 5a10 10 0 0 1-10 10a16 16 0 0 1-16-16a23 23 0 0 1 23-23a30 30 0 0 1 30 30`;
  const swirl = anim ? `<g class="pmswl" clip-path="url(#pmwellc)"><g class="pmarms">${arms.map((k, i) => `<path d="${arm}" stroke="${rgb(PM_PAINT[k].c)}" transform="rotate(${Math.round(360 * i / arms.length)} ${BOWL.x} ${BOWL.y})"/>`).join('')}</g></g>` : '';
  const bowl = `<g class="pmbowl${res ? (anim ? ' go' : ' at') : ''}"><circle class="pmrim" cx="${BOWL.x}" cy="${BOWL.y}" r="${BOWL.rim}"/><circle class="pmwell" cx="${BOWL.x}" cy="${BOWL.y}" r="${BOWL.r}"/><g class="pmblobs${res ? (anim ? ' go' : ' gone') : ''}">${blobs}</g>${swirl}${fin}<circle class="pmedge" cx="${BOWL.x}" cy="${BOWL.y}" r="${BOWL.r}"/>${marks}</g>`;
  const top = CHIP.h - CHIP.strip, R = CHIP.rx;
  const dab = res ? `<g clip-path="url(#pmclip)"><circle class="pmdab${anim ? ' go' : ''}" cx="${CHIP.x + CHIP.w - 17}" cy="${CHIP.y + top / 2}" r="25" fill="${rgb(mixed)}"/></g>` : '';
  const chip = `<g class="pmchip"><rect class="pmcard" x="${CHIP.x}" y="${CHIP.y}" width="${CHIP.w}" height="${CHIP.h}" rx="${R}"/><rect x="${CHIP.x}" y="${CHIP.y}" width="${CHIP.w}" height="${top}" fill="${rgb(r.target.c)}" clip-path="url(#pmclip)"/>${dab}<path class="pmstrip" d="M${CHIP.x} ${CHIP.y + top}h${CHIP.w}"/><rect class="pmcard ol" x="${CHIP.x}" y="${CHIP.y}" width="${CHIP.w}" height="${CHIP.h}" rx="${R}"/><text class="pmlab2" x="${CHIP.x + CHIP.w / 2}" y="${CHIP.y + CHIP.h - 8}" text-anchor="middle">MATCH</text></g>`;
  const defs = `<defs><clipPath id="pmclip"><path d="M${CHIP.x} ${CHIP.y + R}a${R} ${R} 0 0 1 ${R}-${R}h${CHIP.w - 2 * R}a${R} ${R} 0 0 1 ${R} ${R}v${top - R}h-${CHIP.w}z"/></clipPath><clipPath id="pmwellc"><circle cx="${BOWL.x}" cy="${BOWL.y}" r="${BOWL.r}"/></clipPath></defs>`;
  return `<svg class="pmsvg" viewBox="0 0 200 124" role="img" aria-label="The colour to match, and the mixing bowl">${defs}${chip}${bowl}</svg>`;
}

// ── Screens ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const LOGO = `<svg class="logo" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="62" r="50" fill="#fbf8ef" stroke="#161210" stroke-width="5"/><circle cx="60" cy="62" r="40" fill="#e6dfcd"/><circle cx="46" cy="52" r="15" fill="rgb(226,40,70)" stroke="#161210" stroke-width="3"/><circle cx="74" cy="52" r="15" fill="rgb(252,214,28)" stroke="#161210" stroke-width="3"/><circle cx="60" cy="76" r="15" fill="rgb(44,84,208)" stroke="#161210" stroke-width="3"/><circle cx="60" cy="62" r="40" fill="none" stroke="#161210" stroke-width="3.5"/></svg>`;

function homeHtml() {
  const started = S.rounds > 0;
  const sub = started ? `Level ${level()} · best streak ${S.best}` : 'Match the colour';
  return `<div class="scr home">
    <div>${LOGO}</div>
    <h1 id="title">Paint <span>Mix</span></h1>
    <p class="sub">${started ? `${S.rounds} rounds · ${S.points} points` : ''}</p>
    <div class="modes">
      <button class="mode" data-act="play"><b>${started ? 'Endless' : 'Play'}</b><small>${sub}</small></button>
      <button class="mode soon" disabled><b>Paintings</b><small>coming soon</small></button>
    </div>
    <p class="foot">${storeOk ? '' : 'Progress can’t be saved in this browser mode'}</p>
  </div>`;
}

function playHtml(anim, justAdded) {
  const r = S.round, res = r.res, T = res ? times(res.m) : null;
  const before = res && anim ? res.before : null;               // the top bar keeps its old figures until the result lands
  const good = before ? before.good : S.good, streak = before ? before.streak : S.streak, best = before ? before.best : S.best;
  const lv = levelOf(good), maxed = lv >= LEVELS.length, done = good % PER_LEVEL;
  const pips = maxed ? '' : `<div class="pips" aria-label="${done} of ${PER_LEVEL} to the next level">${Array.from({ length: PER_LEVEL }, (_, i) => `<i${i < done ? ' class="on"' : ''}></i>`).join('')}</div>`;
  const stCls = !anim && res && res.flash ? (res.flash === 'up' ? ' bump' : ' drop') : '';
  const topBar = `<div class="top"><button class="back" data-act="home" aria-label="Home"><svg viewBox="0 0 24 24" fill="none" stroke="#161210" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <div class="lvl"><b>Level ${lv}${maxed ? ' · top' : ''}</b>${pips}</div>
    <div class="streak"><div class="st${streak >= 3 ? ' hot' : ''}${stCls}"><small>Streak</small><b>${streak}</b></div><div class="st"><small>Best</small><b>${best}</b></div></div></div>`;
  let line = '<p class="pmline"></p>', recipe = '<div class="recipe"></div>', burst = '';
  if (res) {
    const band = res.band >= 0 ? BANDS[res.band] : null, word = band ? `${band.word} +${res.pts}` : 'Miss';
    const pct = anim ? `<b class="cnt" data-delay="${T.side}" data-ms="${PMT.count}">${res.pct}</b>` : `<b>${res.pct}</b>`;
    line = `<p ${anim ? late('pmline ' + (res.pts ? 'ok' : 'no'), T.side) : `class="pmline ${res.pts ? 'ok' : 'no'}"`} role="status">${pct}% match <span ${anim ? late('pmtail', T.say) : 'class="pmtail"'}>· ${word}</span></p>`;
    const dots = seqOf(r.target.m).map(k => `<i style="background:${rgb(PM_PAINT[k].c)}" title="${PM_PAINT[k].name}"></i>`).join('');
    recipe = `<div ${anim ? late('recipe', T.say) : 'class="recipe"'}>Recipe ${dots}</div>`;
    if (anim && res.band === 0) burst += `<div class="burst" style="--t:${T.say}ms"><span>Perfect!</span></div>`;
    if (anim && res.lvUp) burst += `<div class="burst lv" style="--t:${T.say + (res.band === 0 ? 1000 : 150)}ms"><span>Level ${res.lvUp}!</span></div>`;
  } else if (S.rounds === 0 && !r.seq.length) line = '<p class="pmline note">Match the colour on the card</p>';
  const hit = res && res.pts ? res.band : -1;
  const key = BANDS.map((b, i) => `<span ${i === hit ? (anim ? late('pmk hit', T.say) : 'class="pmk hit"') : 'class="pmk"'}><b>${b.at}%+</b> = ${b.pts}</span>`).join('');
  const m = counts(r.seq), can = !res && r.seq.length < r.cap;
  const pots = `<div class="pmpots">${PM_KEYS.map(k => pot(k, res ? 0 : m[k], can)).join('')}</div>`;
  const go = res ? `<button class="big pmgo next" data-act="next"${anim ? ' disabled' : ''}>Next ›</button>` : `<button class="big pmgo" data-act="mix"${r.seq.length ? '' : ' disabled'}>Mix!</button>`;
  const btns = `<div class="pmbtns"><button class="big" data-act="undo"${!res && r.seq.length ? '' : ' disabled'}>Undo</button><button class="big" data-act="clear"${!res && r.seq.length ? '' : ' disabled'}>Clear</button>${go}</div>`;
  const vars = T ? `--tm:${T.mixAt}ms;--tw:${PMT.swirl}ms;--tc:${T.col}ms;--tl:${PMT.slide}ms;--ts:${T.side}ms` : '';
  return `<div class="scr play" style="${vars}">${topBar}<div class="pmbox">${table(r, anim, justAdded)}${burst}</div>${line}<div class="pmlegend" aria-label="Scoring">${key}</div>${recipe}${pots}${btns}</div>`;
}

function statsText() {
  const d = t => new Date(t);
  const when = t => d(t).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const avg = a => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
  const all = S.sessions.flatMap(s => s.scores);
  const lines = [
    'Paint Mix test stats',
    `Exported ${when(Date.now())}`,
    `Sessions ${S.sessions.length} · rounds ${S.rounds} · points ${S.points} · level ${level()}`,
    `Best streak ${S.best} · perfect matches ${S.perfect} · good (85%+) ${S.good} · average match ${avg(all)}%`,
    `Total play time ${Math.round(S.sessions.reduce((t, s) => t + (s.last - s.start), 0) / 60000)} min`,
    '',
  ];
  S.sessions.slice().reverse().forEach((s, i) => {
    lines.push(`#${S.sessions.length - i} ${when(s.start)} · ${Math.max(1, Math.round((s.last - s.start) / 60000))} min · ${s.rounds} rounds · avg ${avg(s.scores)}% · ${s.pts} pts · best streak ${s.best} · started L${s.lv}`);
    if (s.scores.length) lines.push(`   matches: ${s.scores.join(' ')}`);
  });
  return lines.join('\n');
}
function statsHtml() {
  return `<div class="scr stats"><h2>Test stats</h2><pre id="statspre">${statsText().replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</pre>
    <div class="row"><button class="big" data-act="home">Back</button><button class="big yel" data-act="copy">Copy as text</button></div></div>`;
}

// ── Render ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function render(opts = {}) {
  if (!opts.keepTimers) clearTimers();
  if (S.screen === 'play' && !S.round) startRound();
  app.innerHTML = S.screen === 'play' ? playHtml(!!opts.anim, !!opts.justAdded) : S.screen === 'stats' ? statsHtml() : homeHtml();
  if (opts.anim) countUp();
  if (S.screen === 'home') bindHold();
}
function countUp() {
  app.querySelectorAll('.cnt').forEach(el => {
    const to = +el.textContent, delay = +el.dataset.delay, ms = +el.dataset.ms, t0 = performance.now() + delay;
    el.textContent = '0';
    const step = now => { if (!el.isConnected) return; const k = Math.min(1, Math.max(0, (now - t0) / ms)); el.textContent = Math.round(to * (1 - (1 - k) * (1 - k))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function toast(text) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = text; document.body.appendChild(t); setTimeout(() => t.remove(), 1600); }

// ── Play ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
function startRound() {
  const lv = level(), t = newTarget(lv, S.recent);
  S.round = { target: t, seq: [], res: null, cap: LEVELS[lv - 1].cap, lv };
  S.recent = [t.c].concat(S.recent).slice(0, 4);
  save();
}
function mix() {
  const r = S.round; if (!r || r.res || !r.seq.length) return;
  const s = session(), m = counts(r.seq), c = paintMix(m), sc = paintScore(c, r.target.c), lvBefore = level();
  const before = { good: S.good, streak: S.streak, best: S.best };
  const good = sc.pct >= GOOD;
  S.rounds++; S.points += sc.pts; if (sc.band === 0) S.perfect++;
  if (good) { S.good++; S.streak++; } else S.streak = 0;
  S.best = Math.max(S.best, S.streak);
  s.rounds++; s.pts += sc.pts; s.scores.push(sc.pct); s.best = Math.max(s.best, S.streak);
  const lvUp = level() > lvBefore ? level() : 0;
  r.res = { m, c, pct: sc.pct, pts: sc.pts, band: sc.band, before, lvUp, flash: good ? (S.streak > 0 ? 'up' : '') : (before.streak > 0 ? 'down' : '') };
  save();
  haptic('mix');
  render({ anim: true });
  const T = times(m);
  later(() => { haptic(sc.band === 0 ? 'perfect' : sc.pts ? 'good' : 'miss'); render({ keepTimers: true }); r.res.flash = ''; save(); }, T.say + 60);
}
function next() { const r = S.round; if (r && r.res) r.res.flash = ''; touch(); startRound(); render(); }

// ── Input ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const ACT = {
  play: () => { S.screen = 'play'; touch(); render(); },
  home: () => { S.screen = 'home'; save(); render(); },
  add: el => { const r = S.round, k = el.dataset.v; if (!r || r.res || !PM_KEYS.includes(k) || r.seq.length >= r.cap) return; r.seq.push(k); touch(); haptic('tap'); render({ justAdded: true }); },
  undo: () => { const r = S.round; if (!r || r.res || !r.seq.length) return; r.seq.pop(); touch(); haptic('tap'); render(); },
  clear: () => { const r = S.round; if (!r || r.res || !r.seq.length) return; r.seq = []; touch(); haptic('tap'); render(); },
  mix,
  next,
  copy: () => copyText(statsText()),
};
app.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const f = ACT[el.dataset.act]; if (f) f(el);
});
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); return; } catch (e) { /* the old way below */ }
  const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove(); toast(ok ? 'Copied' : 'Select the text and copy it');
}

// The long press on the title opens the stats (a hidden screen for the test week).
function bindHold() {
  const h = document.getElementById('title'); if (!h) return;
  let t = null; const stop = () => { clearTimeout(t); t = null; };
  h.addEventListener('pointerdown', () => { stop(); t = setTimeout(() => { t = null; haptic('good'); S.screen = 'stats'; save(); render(); }, HOLD_MS); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => h.addEventListener(ev, stop));
  h.addEventListener('contextmenu', e => e.preventDefault());
}

// No pinch or double-tap zoom, no long-press menus.
['gesturestart', 'gesturechange', 'dblclick'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', e => { if (!e.target.closest('pre')) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', e => { if (!e.target.closest('pre')) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') touch(); });

// ── Start ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
if (S.screen === 'stats') S.screen = 'home';
touch();
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
