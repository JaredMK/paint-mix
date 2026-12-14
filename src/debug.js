// Paint Mix: the debug tools, for testing. Hidden: on the stats screen (a long press on the title) tap the "Test stats"
// heading five times, or open the page with #debug.
//
// Debug mode plays on a TEST COPY of the save, kept under its own key: while it is on, the app loads and saves that
// copy and the real save is never written. Turning it off goes back to the real save as it was. The one way anything
// here changes the real save is "Replace the real save", two taps, which keeps a backup of what it replaces.
//
// What it has: jump to any Endless level (the paints follow the level), one point from the next level, the target's
// recipe on show while mixing (a tap on it fills the bowl), the bowl's match as it stands, every painting and exhibit
// open, a room of paintings all but finished (to see what finishing it opens), a new player, and the save tools.
//
// The app's side is small (src/app.js): the save's key comes from saveKey(), anything locked asks unlockAll(), the
// mixer asks mixerPeek() and has the `dbgfill` action, and initDebug() is handed the state and the rooms of paintings.
// Everything else, the panel's look included, lives in this file.
import { BANDS, PM_PAINT, SPECTRAL, paintMatch, paintMix, paintMixClassic, paintMixSpectral } from './mix.js';
import { LEVELS, levelAt, needAt, paintsAt, unlockAt } from './endless.js';

const PREFS = 'paintmix.debug';                    // the switches below
const COPY = 'paintmix.debug.save';                // the test copy of the save
const TAPS = 5, TAP_MS = 2500;                     // the taps on the stats heading that open the panel
const ARM_MS = 4000;                               // how long a two-tap button stays armed

// on: debug mode (the app plays on the test copy). recipe: the recipe shows while mixing. live: the bowl's match shows
// as it fills. all: every painting and exhibit is open. auto: every mix is made by itself (the bowl filled with the
// recipe, then Mix pressed), so the game plays on while it is watched. The last four only count while debug mode is on.
// spectral: mix with spectral.js instead of the game's own mixing (src/mix.js SPECTRAL; read as the page loads).
export const DBG = { on: false, recipe: true, live: false, all: false, auto: false, spectral: false };
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const set = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } };
try { const p = JSON.parse(get(PREFS)); if (p && typeof p === 'object') for (const k of Object.keys(DBG)) if (typeof p[k] === 'boolean') DBG[k] = p[k]; } catch (e) { /* the defaults */ }
if (DBG.on && get(COPY) == null) DBG.on = false;   // no test copy to play on: off, so the real save is what loads
const keep = () => set(PREFS, JSON.stringify(DBG));

// ── What the app asks ────────────────────────────────────────────────────────────────────────────────────────────────
// The key the save is read from and written to.
export const saveKey = real => (DBG.on ? COPY : real);
// Every painting and exhibit open?
export const unlockAll = () => DBG.on && DBG.all;
// The recipe's tap fills the bowl?
export const canFill = () => DBG.on && DBG.recipe;
// Every mix made by itself?
export const autoMix = () => DBG.on && DBG.auto;
// While mixing (no result yet): { recipe, line } to show in the recipe's and the result line's places, either null to
// leave the app's own. seq: the target's recipe as a list of paints; m: the bowl's counts.
export function mixerPeek(r, seq, m) {
  if (!DBG.on || !r || r.res || !r.target) return null;
  const out = { recipe: null, line: null };
  if (DBG.recipe) out.recipe = `<button class="recipe dbgr" data-act="dbgfill" aria-label="Debug: the recipe. Tap to fill the bowl">${seq.map(k => `<i style="background:rgb(${PM_PAINT[k].c.join(',')})" title="${PM_PAINT[k].name}"></i>`).join('')}<span>fill</span></button>`;
  if (DBG.live && r.seq.length) {
    out.line = `<p class="pmline note dbgl">${paintMatch(paintMix(m), r.target.c)}% now</p>`;
  }
  return out;
}

// ── The panel ────────────────────────────────────────────────────────────────────────────────────────────────────────
let api = null, root = null, strip = null, open = false, armed = '', armT = 0, say = '';
const S = () => api.state();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const xpFor = lv => { let xp = 0; for (let i = 1; i < lv; i++) xp += needAt(i); return xp; };
// The real saves that "Replace the real save" wrote over: the last few, the newest last.
const BAK_MAX = 3;
const backups = () => { try { const b = JSON.parse(get(api.key + '.bak')); return Array.isArray(b) ? b.filter(x => x && x.at && typeof x.save === 'string') : []; } catch (e) { return []; } };
const backupAt = () => { const b = backups(); return b.length ? b[b.length - 1] : null; };

const CSS = `
html.dbg #app { padding-top: calc(var(--sat) + 30px); }
#dbgstrip { position: fixed; left: 0; right: 0; top: 0; z-index: 3; height: calc(var(--sat) + 24px); padding: var(--sat) 0 0; margin: 0; border: 0; border-bottom: 2.5px solid var(--ink); background: repeating-linear-gradient(135deg, #f6c21b 0 14px, #161210 14px 28px); cursor: pointer; display: grid; place-items: center; }
#dbgstrip[hidden] { display: none; }
#dbgstrip span { height: 18px; padding: 3px 10px 0; border-radius: 999px; background: #f6c21b; border: 2px solid var(--ink); font: 400 12px/12px var(--font-display); letter-spacing: .08em; color: var(--ink); white-space: nowrap; }
.recipe.dbgr { position: relative; margin: 0 auto; padding: 0 10px; border: 2px dashed var(--muted); border-radius: 999px; background: transparent; cursor: pointer; width: max-content; max-width: 100%; }
.recipe.dbgr span { margin-left: 3px; font: 700 13px/1 var(--font-text); color: var(--muted); }
.recipe.dbgr:active { background: #f6c21b; }
.recipe.dbgr::after { content: ''; position: absolute; inset: -7px -6px; }
.pmline.dbgl { color: var(--ink); }
#dbg { position: fixed; inset: 0; z-index: 20; display: flex; align-items: flex-end; justify-content: center; background: rgba(22, 18, 16, .6); }
#dbg[hidden] { display: none; }
.dbgp { width: 100%; max-width: 460px; max-height: 100%; display: flex; flex-direction: column; border: 3px solid var(--ink); border-bottom: 0; border-radius: 20px 20px 0 0; background: var(--panel); padding: 0 0 var(--sab); }
.dbgh { flex: none; display: flex; align-items: center; gap: 10px; padding: 12px 12px 8px 16px; }
.dbgh b { flex: 1; font: 400 24px/1 var(--font-display); letter-spacing: .04em; padding-top: 4px; }
.dbgx { width: 44px; height: 44px; border: 2.5px solid var(--ink); border-radius: 12px; background: #fff; box-shadow: 0 3px 0 var(--ink); font: 400 22px/1 var(--font-display); cursor: pointer; padding: 4px 0 0; }
.dbgx:active { translate: 0 3px; box-shadow: none; }
.dbgb { flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; touch-action: pan-y; padding: 0 14px 16px; display: flex; flex-direction: column; gap: 8px; }
.dbgb h4 { margin: 8px 2px 0; font: 400 14px/1 var(--font-display); letter-spacing: .09em; text-transform: uppercase; color: var(--muted); }
.dbgb p { margin: 0 2px; font: 700 14px/1.3 var(--font-text); color: var(--muted); }
.dbgb p.ok { color: var(--green); }
.dbgsw, .dbga { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 46px; margin: 0; padding: 6px 12px; text-align: left; border: 2.5px solid var(--ink); border-radius: 12px; background: #fff; box-shadow: 0 3px 0 var(--ink); font: 700 16px/1.2 var(--font-text); color: var(--ink); cursor: pointer; }
.dbgsw:active, .dbga:active, .dbglv button:active { translate: 0 3px; box-shadow: none; }
.dbgsw i { flex: none; min-width: 46px; height: 26px; padding: 6px 0 0; border: 2px solid var(--ink); border-radius: 999px; background: #e6dfcd; font: 400 13px/12px var(--font-display); font-style: normal; text-align: center; letter-spacing: .04em; }
.dbgsw.on i { background: var(--green); color: #fff; }
.dbgsw.main { min-height: 54px; font-size: 18px; background: #f6c21b; }
.dbga.warn { border-style: dashed; box-shadow: none; background: transparent; }
.dbga.armed { background: var(--red); color: #fff; border-style: solid; }
.dbglv { display: grid; grid-template-columns: repeat(6, 1fr); gap: 7px; }
.dbglv button { position: relative; height: 46px; margin: 0; padding: 4px 0 0; border: 2.5px solid var(--ink); border-radius: 12px; background: #fff; box-shadow: 0 3px 0 var(--ink); font: 400 19px/1 var(--font-display); color: var(--ink); cursor: pointer; }
.dbglv button.at { background: var(--ink); color: #fff; }
.dbglv button u { position: absolute; left: 50%; bottom: 3px; width: 9px; height: 9px; margin-left: -4.5px; border: 1.5px solid var(--ink); border-radius: 50%; }
.dbglv button.at u { border-color: #fff; }
.dbgmx { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 10px; margin: 6px 0; }
.dbgmx span { display: flex; align-items: center; gap: 3px; font-size: 13px; }
.dbgmx i { display: inline-block; width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid var(--ink); }
.dbgmx i + i:last-child { margin-left: -6px; }
.dbgrow { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 7px; }
.dbgrow .dbga { justify-content: center; text-align: center; padding: 6px 4px; }
`;

// A few mixes to compare the two models by (each: today's mixing, then spectral.js).
const MIXES = [{ r: 1, y: 1 }, { y: 1, b: 1 }, { r: 1, b: 1 }, { c: 1, r: 1 }, { r: 1, y: 1, b: 1 }, { F: 1, G: 1 }, { b: 1, w: 2 }, { k: 1, w: 1 }];
const sq = c => `<i style="background:rgb(${c.join(',')})"></i>`;
function html() {
  const s = S(), bak = backupAt();
  const sw = (k, label, cls = '') => `<button class="dbgsw${DBG[k] ? ' on' : ''} ${cls}" data-dbg="sw" data-v="${k}" role="switch" aria-checked="${DBG[k]}"><span>${label}</span><i>${DBG[k] ? 'On' : 'Off'}</i></button>`;
  const act = (k, label, cls = '', v = '') => `<button class="dbga ${cls}${armed === k + v ? ' armed' : ''}" data-dbg="${k}" data-v="${esc(v)}">${armed === k + v ? 'Tap again to do it' : label}</button>`;
  const restore = bak ? act('restore', `Put back the real save from ${new Date(bak.at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`, 'warn') : '';
  let body = sw('on', 'Debug mode', 'main');
  if (!DBG.on) body += `<p>Plays on a test copy of the save. The real save is not touched, and comes back as it was when this is turned off.</p>${restore}`;
  else {
    const at = levelAt(s.xp), keys = paintsAt(at.lv, s.own), p = api.painting(s.pt.open), r = p && s.pt.cur[p.id];
    const lvs = Array.from({ length: Math.max(LEVELS.length, 12) }, (_, i) => { const lv = i + 1, k = LEVELS[i] && LEVELS[i].add; return `<button class="${lv === at.lv ? 'at' : ''}" data-dbg="lv" data-v="${lv}" aria-label="Level ${lv}${k ? `: unlocks ${PM_PAINT[k].name}` : ''}">${lv}${k ? `<u style="background:rgb(${PM_PAINT[k].c.join(',')})"></u>` : ''}</button>`; }).join('');
    body += `<p>On a test copy. The real save is not touched.</p>
      <h4>Endless: level ${at.lv} · ${at.into} of ${at.need} points · ${keys.length} paints</h4>
      <div class="dbglv">${lvs}</div>
      <div class="dbgrow">${act('lvdown', '−1')}${act('lvup', '+1')}${act('almost', '1 point from level up')}</div>
      <h4>Brushes ${s.econ ? `${s.econ.unlimited ? '∞' : s.econ.b} · drops ${s.econ.coins}` : ''}</h4>
      <div class="dbgrow">${act('brush0', 'None')}${act('brush1', '1 left')}${act('brushes', 'Full set')}</div>
      <div class="dbgrow">${act('coins0', '0 drops')}${act('coins', '+100')}${act('unlim', s.econ && s.econ.unlimited ? 'Unlimited: on' : 'Unlimited: off')}</div>
      <h4>While mixing</h4>
      ${sw('auto', 'Auto-mix: fill the bowl and mix by itself')}
      ${sw('recipe', 'Show the recipe (tap it to fill the bowl)')}
      ${sw('live', 'Show the bowl’s match as it fills')}
      <h4>Mixing</h4>
      ${sw('spectral', 'Mix with spectral.js (test)')}
      <div class="dbgmx">${MIXES.map(m => `<span>${Object.keys(m).map(k => sq(PM_PAINT[k].c)).join('+')}=${sq(paintMixClassic(m))}${sq(paintMixSpectral(m))}</span>`).join('')}</div>
      <p>Each pair: today's mix, then spectral.js. Paintings keep the same colours to mix; their targets follow the switch.</p>
      <h4>Gallery</h4>
      ${api.locks ? sw('all', 'Unlock every painting and exhibit') : ''}
      ${p && !(r && r.cols.length >= p.colors.length - 1 && !r.res) ? act('last', `Skip ${esc(p.name)} to its last colour`) : ''}
      ${api.rooms().map(x => act('room', `Finish ${esc(x.name)} but 1 colour`, '', x.id)).join('')}
      <h4>Saves</h4>
      ${act('fresh', 'Test copy: start as a new player', 'warn')}
      ${act('recopy', 'Test copy: copy the real save again', 'warn')}
      ${act('replace', 'Replace the real save with this test copy', 'warn')}
      ${restore}`;
  }
  return `<div class="dbgp" role="dialog" aria-label="Debug tools"><div class="dbgh"><b>Debug</b><button class="dbgx" data-dbg="close" aria-label="Close">×</button></div><div class="dbgb scroll">${body}${say ? `<p class="ok" role="status">${esc(say)}</p>` : ''}</div></div>`;
}
function draw() {
  document.documentElement.classList.toggle('dbg', DBG.on);
  strip.hidden = !DBG.on;
  strip.firstChild.textContent = (DBG.auto ? 'Debug · auto-mix' : 'Debug · test copy') + (SPECTRAL ? ' · spectral' : '');
  root.hidden = !open;
  const was = root.querySelector('.dbgb'), top = was ? was.scrollTop : 0;
  root.innerHTML = open ? html() : '';
  const now = root.querySelector('.dbgb'); if (now && top) now.scrollTop = top;
}
export function openDebug() { if (!api) return; open = true; armed = ''; say = ''; draw(); }
function close() { open = false; armed = ''; say = ''; draw(); }
// A two-tap button: the first tap arms it (for a few seconds), the second does it.
function twice(k) {
  if (armed === k) { armed = ''; clearTimeout(armT); return true; }
  armed = k; say = ''; clearTimeout(armT); armT = setTimeout(() => { armed = ''; if (open) draw(); }, ARM_MS); draw();
  return false;
}
// The state changed under the app: save it (to the test copy; these all need debug mode on), draw the app again.
function commit(screen) { const s = S(); if (screen) s.screen = screen; api.save(); api.render(); }

// ── What the buttons do ──────────────────────────────────────────────────────────────────────────────────────────────
// Endless at a level: its first point. The paints follow (they are worked out from the level); the round under way
// goes, and the first target holds the paint this level unlocks, where it unlocks one.
function toLevel(lv, almost) {
  const s = S(); lv = Math.max(1, lv);
  s.xp = xpFor(lv) + (almost ? needAt(lv) - 1 : 0); s.round = null; s.unlock = null; s.recent = [];
  { const k = lv <= LEVELS.length ? unlockAt(lv, s.own) : null; s.must = null; s.teach = k ? { k, i: 0, used: [] } : null; }
  close(); commit('play');
}
// A painting as far as its last colour, every colour before it mixed exactly.
function toLast(p) {
  const s = S(), n = p.colors.length;
  s.pt.cur[p.id] = { cols: p.colors.slice(0, n - 1).map(c => c.c.slice()), pcts: Array(n - 1).fill(100), pts: (n - 1) * BANDS[0].pts, seq: [], res: null };
  s.pt.open = p.id; s.pt.last = null; if ('room' in s.pt) s.pt.room = p.ex || null;
}
// A room all but finished: every painting in it painted (the ones not painted yet get a perfect version) but one, which
// is open at its last colour. Mixing that colour finishes the room, with whatever that opens.
function almostRoom(x) {
  const s = S(), left = x.paintings.filter(p => !s.pt.done[p.id]), last = left.length ? left[left.length - 1] : x.paintings[x.paintings.length - 1];
  for (const p of left) {
    if (p === last) continue;
    const n = p.colors.length;
    s.pt.done[p.id] = { cols: p.colors.map(c => c.c.slice()), pcts: Array(n).fill(100), avg: 100, pts: n * BANDS[0].pts, at: Date.now(), n: 1 };
    delete s.pt.cur[p.id]; s.pt.finished++;
  }
  toLast(last);
  if (x.id && s.pt.seen) s.pt.seen[x.id] = true;   // an exhibit's opening card would be in the way
}
function turn(on) {
  api.save();                                      // what is on screen, to the save it belongs to
  if (on && get(COPY) == null && !set(COPY, get(api.key) || JSON.stringify(S()))) { say = 'This browser will not keep a test copy'; return; }
  DBG.on = on; keep();
  // The rooms are listed once, as the page loads (the test room only while debug is on), so start the page again.
  try { location.reload(); return; } catch (e) { /* no page to reload: carry on */ }
  api.reload();
  say = on ? '' : 'Back on the real save';
}
const DO = {
  close,
  sw: v => { if (v === 'on') turn(!DBG.on); else if (v === 'spectral') { DBG.spectral = !DBG.spectral; keep(); api.save(); try { location.reload(); } catch (e) { /* carry on */ } } else if (v in DBG) { DBG[v] = !DBG[v]; keep(); if (v === 'auto' && DBG.auto) open = false; api.render(); } },
  lv: v => toLevel(+v),
  lvup: () => toLevel(levelAt(S().xp).lv + 1),
  lvdown: () => toLevel(levelAt(S().xp).lv - 1),
  // Brushes and coins (src/econ.js): a wallet to test the out card, the refill and the exhibits bought early with.
  brush0: () => { const e = S().econ; e.b = 0; e.at = Date.now(); commit(); },
  brush1: () => { const e = S().econ; e.b = 1; e.at = Date.now(); commit(); },
  brushes: () => { const e = S().econ; e.b = 10; e.at = Date.now(); commit(); },
  coins0: () => { S().econ.coins = 0; commit(); },
  coins: () => { S().econ.coins += 100; commit(); },
  unlim: () => { const e = S().econ; e.unlimited = !e.unlimited; commit(); },
  almost: () => { const s = S(), at = levelAt(s.xp); s.xp += at.need - at.into - 1; close(); commit('play'); },
  last: () => { const p = api.painting(S().pt.open); if (!p) return; toLast(p); close(); commit('paint'); },
  room: v => { const x = api.rooms().find(o => o.id === v); if (!x) return; if (!DBG.all && api.locked(x)) { DBG.all = true; keep(); } almostRoom(x); close(); commit('paint'); },
  fresh: () => { if (!twice('fresh')) return; set(COPY, JSON.stringify({ v: 1 })); api.reload(); say = 'The test copy is a new player'; },
  recopy: () => { if (!twice('recopy')) return; const real = get(api.key); set(COPY, real || JSON.stringify({ v: 1 })); api.reload(); say = 'The test copy is the real save again'; },
  // The one button that writes the real save. What it replaces is kept (the last few backups).
  replace: () => {
    if (!twice('replace')) return;
    api.save();
    const real = get(api.key), copy = get(COPY);
    if (copy == null) { say = 'There is no test copy to put there'; return; }
    if (real != null && !set(api.key + '.bak', JSON.stringify(backups().concat({ at: Date.now(), save: real }).slice(-BAK_MAX)))) { say = 'Could not keep a backup, so nothing was changed'; return; }
    say = set(api.key, copy) ? 'The real save is now this test copy (the old one is kept as a backup)' : 'Could not write the real save';
  },
  restore: () => {
    if (!twice('restore')) return;
    const all = backups(), b = all.pop(); if (!b) return;
    if (!set(api.key, b.save)) { say = 'Could not write the real save'; return; }
    set(api.key + '.bak', all.length ? JSON.stringify(all) : null);
    if (!DBG.on) api.reload();                     // the real save is the one on screen: load what was put back
    say = 'The real save is back as it was';
  },
};

// api: { key: the real save's key, state(): the save in memory, save(), render(), reload(): load the save again (from
// saveKey) and show home, rooms(): the rooms of paintings ({ id: '' for the starters, name, paintings }), painting(id),
// locks: whether anything can be locked (the unlock switch shows), locked(room): whether a room is locked now }.
export function initDebug(a) {
  api = a;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  strip = document.createElement('button'); strip.id = 'dbgstrip'; strip.innerHTML = '<span>Debug · test copy</span>'; strip.setAttribute('aria-label', 'Debug mode is on: open the debug tools');
  strip.addEventListener('click', openDebug);
  root = document.createElement('div'); root.id = 'dbg';
  root.addEventListener('click', e => {
    if (e.target === root) { close(); return; }
    const el = e.target.closest('[data-dbg]'); if (!el) return;
    const f = DO[el.dataset.dbg]; if (!f) return;
    if (armed && armed !== el.dataset.dbg) armed = '';
    say = '';
    f(el.dataset.v || '');
    if (open) draw();
  });
  document.body.append(strip, root);
  // The way in: five quick taps on the stats screen's heading.
  let n = 0, t0 = 0;
  document.addEventListener('click', e => {
    if (!e.target.closest || !e.target.closest('.stats h2')) return;
    const now = Date.now(); if (now - t0 > TAP_MS) { n = 0; t0 = now; }
    if (++n >= TAPS) { n = 0; openDebug(); }
  });
  draw();
  if (/^#debug\b/.test(location.hash)) openDebug();
}
