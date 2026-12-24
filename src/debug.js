// Paint Mix: the debug tools, for testing. Open from Settings ("Debug tools", on every screen's gear), the stats
// screen's heading tapped five times, or the page opened with #debug.
//
// Debug mode works on the REAL save, in place, from whatever screen it is opened on (Jared, 2026-12-14: no more test
// copy that reloaded the game as another player). Turning it on keeps a backup of the save first (the last few, under
// the save's key + '.bak'), and "Put back the real save from <time>" restores one.
//
// What it has: jump to any Endless level (the paints follow the level), one point from the next level, the target's
// recipe on show while mixing (a tap on it fills the bowl), the bowl's match as it stands, every painting and exhibit
// open, a room of paintings all but finished (to see what finishing it opens), a new player, and the save tools.
//
// The app's side is small (src/app.js): the save's key comes from saveKey(), anything locked asks unlockAll(), the
// mixer asks mixerPeek() and has the `dbgfill` action, and initDebug() is handed the state and the rooms of paintings.
// Everything else, the panel's look included, lives in this file.
import { BANDS, PM_PAINT, paintMatch, paintMix } from './mix.js';
import { prefs, setPref } from './prefs.js';
import { LEVELS, levelAt, needAt, paintsAt, unlockAt } from './endless.js';
import { deviceId, excluded, setExcluded } from './remote.js';
import { WALL_PAINTS } from './curate.js';
import { CEILINGS, DECOR, FINISHES, FIXTURES, FLOORS, MOODS, SLOTS, WINGS, placedAll, slotKind } from './decor.js';
import { hasGrace } from './econ.js';
import { NATIVE } from './platform.js';

const PREFS = 'paintmix.debug';                    // the switches below
const COPY = 'paintmix.debug.save';                // the old test copy of the save (no longer used: removed)
const TAPS = 5, TAP_MS = 2500;                     // the taps on the stats heading that open the panel
const ARM_MS = 4000;                               // how long a two-tap button stays armed

// on: debug mode (the tools change the real save). recipe: the recipe shows while mixing. live: the bowl's match shows
// as it fills. all: every painting and exhibit is open. auto: every mix is made by itself (the bowl filled with the
// recipe, then Mix pressed), so the game plays on while it is watched. The last four only count while debug mode is on.
export const DBG = { on: false, recipe: true, live: false, all: false, auto: false };
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const set = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } };
// The App Store app has no debug tools (2026-12-24): they change the real save, and Apple reviews what players can
// reach. On the web they stay. In the app they are there only in a build run from Xcode (Capacitor's DEBUG, false in
// an App Store or TestFlight build) or on a phone already left out of the stats from one (Jared's own).
export const debugAllowed = () => { if (!NATIVE) return true; try { return !!(window.Capacitor && window.Capacitor.DEBUG) || excluded(); } catch (e) { return false; } };
try { const p = JSON.parse(get(PREFS)); if (p && typeof p === 'object') for (const k of Object.keys(DBG)) if (typeof p[k] === 'boolean') DBG[k] = p[k]; } catch (e) { /* the defaults */ }
set(COPY, null);                                   // the test copy from before: gone, the real save is the one played
if (!debugAllowed()) DBG.on = false;               // not saved: the switches are as they were if the tools come back
const keep = () => set(PREFS, JSON.stringify(DBG));

// ── What the app asks ────────────────────────────────────────────────────────────────────────────────────────────────
// The key the save is read from and written to.
export const saveKey = real => real;
// Every painting and exhibit open?
export const debugOn = () => DBG.on;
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
const unlimitedBrushes = e => e.unlimited || hasGrace(e, Date.now());
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const xpFor = lv => { let xp = 0; for (let i = 1; i < lv; i++) xp += needAt(i); return xp; };
// The real saves that "Replace the real save" wrote over: the last few, the newest last.
const BAK_MAX = 3;
const backups = () => { try { const b = JSON.parse(get(api.key + '.bak')); return Array.isArray(b) ? b.filter(x => x && x.at && typeof x.save === 'string') : []; } catch (e) { return []; } };
const backupAt = () => { const b = backups(); return b.length ? b[b.length - 1] : null; };

const CSS = `
html.dbg #app { padding-top: calc(var(--sat) + 30px); }
/* what stands at the top of the screen by itself (the hall's bar and wallet, a painting's close-up) moves below the strip too */
html.dbg :is(.h3chip, .h3-top, .pvx) { top: calc(var(--sat) + 34px); }
html.dbg .pvhint { top: calc(var(--sat) + 44px); }
html.dbg .h3-toast { top: calc(var(--sat) + 128px); }
#dbgstrip { position: fixed; left: 0; right: 0; top: 0; z-index: 3; height: calc(var(--sat) + 24px); padding: var(--sat) 0 0; margin: 0; border: 0; border-bottom: 2.5px solid var(--ink); background: repeating-linear-gradient(135deg, #f6c21b 0 14px, #161210 14px 28px); cursor: pointer; display: grid; place-items: center; }
#dbgstrip[hidden] { display: none; }
#dbgstrip span { height: 18px; padding: 3px 10px 0; border-radius: 999px; background: #f6c21b; border: 2px solid var(--ink); font: 400 12px/12px var(--font-display); letter-spacing: .08em; color: var(--ink); white-space: nowrap; }
.recipe.dbgr { position: relative; margin: 0 auto; padding: 0 10px; border: 2px dashed var(--muted); border-radius: 999px; background: transparent; cursor: pointer; width: max-content; max-width: 100%; }
.recipe.dbgr span { margin-left: 3px; font: 700 13px/1 var(--font-text); color: var(--muted); }
.recipe.dbgr:active { background: #f6c21b; }
.recipe.dbgr::after { content: ''; position: absolute; inset: -7px -6px; }
.pmline.dbgl { color: var(--ink); }
#dbg { position: fixed; inset: 0; z-index: 20; box-sizing: border-box; padding-top: calc(var(--sat) + 8px); display: flex; align-items: flex-end; justify-content: center; background: rgba(22, 18, 16, .6); }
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
.dbgrow { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 7px; }
.dbgrow .dbga { justify-content: center; text-align: center; padding: 6px 4px; }
`;

function html() {
  const s = S(), bak = backupAt();
  const sw = (k, label, cls = '') => `<button class="dbgsw${DBG[k] ? ' on' : ''} ${cls}" data-dbg="sw" data-v="${k}" role="switch" aria-checked="${DBG[k]}"><span>${label}</span><i>${DBG[k] ? 'On' : 'Off'}</i></button>`;
  const act = (k, label, cls = '', v = '', sure = 'Tap again to do it') => `<button class="dbga ${cls}${armed === k + v ? ' armed' : ''}" data-dbg="${k}" data-v="${esc(v)}">${armed === k + v ? sure : label}</button>`;
  const restore = bak ? act('restore', `Put back the real save from ${new Date(bak.at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`, 'warn') : '';
  let body = sw('on', 'Debug mode', 'main');
  if (!DBG.on) body += `<p>Changes your real game. A backup of it is kept when this is turned on.</p>${restore}`;
  else {
    const at = levelAt(s.xp), keys = paintsAt(at.lv, s.own), p = api.painting(s.pt.open), r = p && s.pt.cur[p.id];
    const unlimited = unlimitedBrushes(s.econ);
    const lvs = Array.from({ length: Math.max(LEVELS.length, 12) }, (_, i) => { const lv = i + 1, k = LEVELS[i] && LEVELS[i].add; return `<button class="${lv === at.lv ? 'at' : ''}" data-dbg="lv" data-v="${lv}" aria-label="Level ${lv}${k ? `: unlocks ${PM_PAINT[k].name}` : ''}">${lv}${k ? `<u style="background:rgb(${PM_PAINT[k].c.join(',')})"></u>` : ''}</button>`; }).join('');
    body += `<p>Changing your real game. A backup was kept when this was turned on.</p>
      <h4>Endless: level ${at.lv} · ${at.into} of ${at.need} points · ${keys.length} paints</h4>
      <div class="dbglv">${lvs}</div>
      <div class="dbgrow">${act('lvdown', '−1')}${act('lvup', '+1')}${act('almost', '1 point from level up')}</div>
      <h4>Brushes ${unlimited ? '∞' : s.econ.b} · drops ${s.econ.coins}</h4>
      <div class="dbgrow">${act('brush0', 'None')}${act('brush1', '1 left')}${act('brushes', 'Full set')}</div>
      <div class="dbgrow">${act('coins0', '0 drops')}${act('coins', '+100')}${act('unlim', unlimited ? 'Unlimited: on' : 'Unlimited: off')}</div>
      <h4>While mixing</h4>
      <button class="dbgsw${prefs.one ? '' : ' on'}" data-dbg="two" role="switch" aria-checked="${!prefs.one}"><span>Two-step mix (off: one Mix scores at once)</span><i>${prefs.one ? 'Off' : 'On'}</i></button>
      ${act('mixes', `Mixes per color: ${prefs.mixes}${prefs.mixes > 2 ? ' (test)' : ''}`)}
      ${sw('auto', 'Auto-mix: fill the bowl and mix by itself')}
      ${sw('recipe', 'Show the recipe (tap it to fill the bowl)')}
      ${sw('live', 'Show the bowl’s match as it fills')}
      <h4>Paintings</h4>
      ${api.locks ? sw('all', 'Unlock every painting and exhibit') : ''}
      ${act('furnish', 'Set up furnished museum', '', '', 'Set up furnished museum? Tap again')}
      ${act('finishall', 'Finish all paintings', '', '', 'Finish all paintings? Tap again')}
      ${p && !(r && r.cols.length >= p.colors.length - 1 && !r.res) ? act('last', `Skip ${esc(p.name)} to its last color`) : ''}
      ${api.rooms().map(x => act('room', `Finish ${esc(x.name)} but 1 color`, '', x.id)).join('')}
      <h4>Saves</h4>
      ${act('backup', 'Keep a backup of the save now')}
      ${restore}
      ${act('reset', 'Reset the whole game: start as a new player', 'warn', '', 'Wipe everything? Tap again (a backup is kept)')}`;
  }
  // Duet mode (src/app.js): a screen to film beside a TikTok duet; touches no save, so it is here with debug off too.
  if (api.duet) body += `<h4>Promo</h4>${act('duet', 'Duet mode (film a TikTok duet)')}`;
  // The admin site's numbers: this phone can be left out of them (its events are marked, still sent).
  if (api.lab) body += `<h4>Test games</h4>${act('lab', 'Open test games (2 mixes, 3 mixes, endless daily)')}`;
  body += `<h4>Admin stats · phone ${deviceId().slice(0, 8)}</h4>
      <button class="dbgsw${excluded() ? ' on' : ''}" data-dbg="mine" role="switch" aria-checked="${excluded()}"><span>Leave this phone out of the stats</span><i>${excluded() ? 'On' : 'Off'}</i></button>`;
  return `<div class="dbgp" role="dialog" aria-label="Debug tools"><div class="dbgh"><b>Debug</b><button class="dbgx" data-dbg="close" aria-label="Close">×</button></div><div class="dbgb scroll">${body}${say ? `<p class="ok" role="status">${esc(say)}</p>` : ''}</div></div>`;
}
function draw() {
  document.documentElement.classList.toggle('dbg', DBG.on);
  strip.hidden = !DBG.on;
  strip.firstChild.textContent = (DBG.auto ? 'Debug · auto-mix' : 'Debug');
  root.hidden = !open;
  const was = root.querySelector('.dbgb'), top = was ? was.scrollTop : 0;
  root.innerHTML = open ? html() : '';
  const now = root.querySelector('.dbgb'); if (now && top) now.scrollTop = top;
}
// One switch shown on or off, without drawing the panel again.
function flip(el, on) {
  el.classList.toggle('on', on); el.setAttribute('aria-checked', String(on));
  const i = el.querySelector('i'); if (i) i.textContent = on ? 'On' : 'Off';
}
export function openDebug() { if (!api || !debugAllowed()) return; open = true; armed = ''; say = ''; draw(); }
function close() { open = false; armed = ''; say = ''; draw(); }
// A two-tap button: the first tap arms it (for a few seconds), the second does it.
function twice(k) {
  if (armed === k) { armed = ''; clearTimeout(armT); return true; }
  armed = k; say = ''; clearTimeout(armT); armT = setTimeout(() => { armed = ''; if (open) draw(); }, ARM_MS); draw();
  return false;
}
// The state changed under the app: save it, draw the app again.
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
// A painting as far as its last color, every color before it mixed exactly.
function toLast(p) {
  const s = S(), n = p.colors.length;
  s.pt.cur[p.id] = { cols: p.colors.slice(0, n - 1).map(c => c.c.slice()), pcts: Array(n - 1).fill(100), pts: (n - 1) * BANDS[0].pts, seq: [], res: null };
  s.pt.open = p.id; s.pt.last = null; if ('room' in s.pt) s.pt.room = p.ex || null;
}
// Give unfinished paintings a perfect version without recording mixes or paying rewards.
function finishPaintings(pt, paintings) {
  for (const p of paintings) {
    if (pt.done[p.id]) continue;
    const n = p.colors.length;
    pt.done[p.id] = { cols: p.colors.map(c => c.c.slice()), pcts: Array(n).fill(100), avg: 100, pts: n * BANDS[0].pts, at: Date.now(), n: 1 };
    delete pt.cur[p.id]; pt.finished++;
  }
}
function finishGallery(pt, rooms) {
  finishPaintings(pt, rooms.flatMap(x => x.paintings));
  pt.open = null; pt.last = null; pt.tour = 'done';
  // Debug completions should not trigger ownership migrations for older saves.
  pt.mig.buy = true;
  pt.mig.starryRoom = 1;
}
function furnishMuseum(s, rooms) {
  const { hall, pt, econ } = s;
  finishGallery(pt, rooms);
  const wingIds = WINGS.map(([id]) => id);
  hall.wings = rooms.map(x => x.id);
  hall.areas = Object.fromEntries(wingIds.map(id => [id, []]));
  hall.spots = {};
  const pieces = Object.fromEntries(['side', 'corner', 'rug'].map(kind =>
    [kind, DECOR.filter(p => p.kind === kind && !p.room).map(p => p.id)]));
  const choice = (rows, i) => rows[1 + i % (rows.length - 1)][0];
  const decorate = (room, style) => {
    for (const [k, v] of Object.entries(style)) if (v) hall.own[`${k}:${v}@${room}`] = 1;
    return hall.deco[room] = { ...style, at: {} };
  };
  rooms.forEach((x, i) => {
    if (!x.first) econ.open[x.id] = true;
    pt.seen[x.id] = true;
    for (const p of x.paintings) hall.hung[p.id] = true;
    const area = i % (wingIds.length + 1);
    if (area) hall.areas[wingIds[area - 1]].push(x.id);
    const dc = decorate(x.id, {
      wall: WALL_PAINTS[i % WALL_PAINTS.length][0], fin: choice(FINISHES, i), floor: choice(FLOORS, i),
      ceiling: choice(CEILINGS, i), mood: MOODS[i % MOODS.length][0], fixture: choice(FIXTURES, i + 1),
    });
    SLOTS.forEach((slot, j) => { const options = pieces[slotKind(slot)]; dc.at[slot] = options[(i + j) % options.length]; });
    dc.rug = pieces.rug[i % pieces.rug.length];
  });
  decorate('hall', { wall: '#e6d8b8', fin: 'marble', ceiling: 'gilt' });
  hall.door = 'gilded';
  hall.own['door:gilded@hall'] = 1;
  hall.centre = 'fountain';
  wingIds.forEach((id, i) => {
    decorate(`hall:${id}`, {
      wall: WALL_PAINTS[i * 2][0], fin: choice(FINISHES, i + 3), floor: choice(FLOORS, i + 2),
      ceiling: choice(CEILINGS, i + 1), height: ['raised', 'lowered', '', ''][i],
    });
    hall.centres[id] = ['gilded_orrery', 'marble_urn', 'armillary', 'crystal_obelisk'][i];
  });
  const placed = {};
  for (const [id] of placedAll(hall)) placed[id] = (placed[id] || 0) + 1;
  for (const [id, n] of Object.entries(placed)) hall.own[id] = Math.max(hall.own[id] || 0, n);
  hall.wing = rooms[0].id;
  hall.at = Date.now();
  s.hallGift = false;
}
// Leave one painting open at its last color so the player can trigger the usual room completion.
function almostRoom(x) {
  const s = S(), left = x.paintings.filter(p => !s.pt.done[p.id]), last = left.length ? left[left.length - 1] : x.paintings[x.paintings.length - 1];
  finishPaintings(s.pt, left.slice(0, -1));
  toLast(last);
  if (x.id && s.pt.seen) s.pt.seen[x.id] = true;   // an exhibit's opening card would be in the way
}
// A backup of the save as it stands (the last few kept, the newest last).
function backup() {
  if (!api.save()) return false;
  const real = get(api.key); if (real == null) return true;
  return set(api.key + '.bak', JSON.stringify(backups().concat({ at: Date.now(), save: real }).slice(-BAK_MAX)));
}
// On or off in place: the screen stays as it is, the save is the same one.
function turn(on) {
  if (on && !backup()) { say = 'Could not keep a backup, so debug mode stayed off'; return; }
  DBG.on = on; keep();
  if (!on && S().econ.unlimited) { S().econ.unlimited = false; api.save(); }
  api.render();
  say = on ? 'Backup kept. Changes go to your real game' : '';
}
const DO = {
  mine: () => setExcluded(!excluded()),
  two: () => { setPref('one', !prefs.one); api.render(); },   // a player's pref, not a DBG switch: kept when debug is turned off
  close,
  duet: () => { close(); api.duet(); },
  lab: () => { close(); api.lab(); },
  mixes: () => { setPref('mixes', prefs.mixes > 3 ? 2 : prefs.mixes + 1); api.render(); },
  sw: v => { if (v === 'on') turn(!DBG.on); else if (v in DBG) { DBG[v] = !DBG[v]; keep(); if (v === 'auto' && DBG.auto) open = false; api.render(); } },
  lv: v => toLevel(+v),
  lvup: () => toLevel(levelAt(S().xp).lv + 1),
  lvdown: () => toLevel(levelAt(S().xp).lv - 1),
  // Brushes and paint drops for testing the out card and exhibit purchases.
  brush0: () => { const e = S().econ; e.b = 0; e.at = Date.now(); commit(); },
  brush1: () => { const e = S().econ; e.b = 1; e.at = Date.now(); commit(); },
  brushes: () => { const e = S().econ; e.b = 10; e.at = Date.now(); commit(); },
  coins0: () => { S().econ.coins = 0; commit(); },
  coins: () => { S().econ.coins += 100; commit(); },
  unlim: () => {
    const e = S().econ;
    e.unlimited = !unlimitedBrushes(e);
    // Turning unlimited brushes off in Debug also ends the welcome period for this save.
    if (!e.unlimited) { e.graceUntil = null; e.graceSeen = null; }
    commit();
  },
  almost: () => { const s = S(), at = levelAt(s.xp); s.xp += at.need - at.into - 1; close(); commit('play'); },
  last: () => { const p = api.painting(S().pt.open); if (!p) return; toLast(p); close(); commit('paint'); },
  room: v => { const x = api.rooms().find(o => o.id === v); if (!x) return; if (!DBG.all && api.locked(x)) { DBG.all = true; keep(); } almostRoom(x); close(); commit('paint'); },
  finishall: () => {
    if (!DBG.on || !twice('finishall')) return;
    if (!backup()) { say = 'Could not keep a backup'; return; }
    finishGallery(S().pt, api.rooms());
    DBG.all = true; keep();
    close(); commit('gallery');
  },
  furnish: () => {
    if (!DBG.on || !twice('furnish')) return;
    if (!backup()) { say = 'Could not keep a backup'; return; }
    const s = S();
    furnishMuseum(s, api.rooms());
    s.xp = Math.max(s.xp, xpFor(api.galleryLevel));
    close(); api.openMuseum();
  },
  backup: () => { say = backup() ? 'Backup kept' : 'Could not keep a backup'; },
  // The whole game from the very start, as a new player (Jared, 2026-12-15): a backup first, then the save wiped, debug
  // mode turned off and the page loaded again. Settings stay. "Put back the real save" (shown with debug off too) brings
  // it all back.
  reset: () => {
    if (!twice('reset')) return;
    if (!backup()) { say = 'Could not keep a backup, so nothing was wiped'; return; }
    set(api.key, null); set('pm-viewhint', null);
    DBG.on = false; DBG.auto = false; DBG.all = false; keep();
    location.reload();                             // a fresh page, as a new player first sees it
  },
  restore: () => {
    if (!twice('restore')) return;
    const all = backups(), b = all.pop(); if (!b) return;
    if (!set(api.key, b.save)) { say = 'Could not write the real save'; return; }
    set(api.key + '.bak', all.length ? JSON.stringify(all) : null);
    api.reload();                                  // load what was put back
    say = 'The real save is back as it was';
  },
};

// api: { key: the real save's key, state(): the save in memory, save(), render(), reload(): load the save again (from
// saveKey) and show home, rooms(): the rooms of paintings ({ id: '' for the starters, name, paintings }), painting(id),
// locks: whether anything can be locked (the unlock switch shows), locked(room): whether a room is locked now }.
export function initDebug(a) {
  api = a;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  strip = document.createElement('button'); strip.id = 'dbgstrip'; strip.innerHTML = '<span>Debug</span>'; strip.setAttribute('aria-label', 'Debug mode is on: open the debug tools');
  strip.addEventListener('click', openDebug);
  root = document.createElement('div'); root.id = 'dbg';
  root.addEventListener('click', e => {
    if (e.target === root) { close(); return; }
    const el = e.target.closest('[data-dbg]'); if (!el) return;
    const f = DO[el.dataset.dbg]; if (!f) return;
    if (armed && armed !== el.dataset.dbg) armed = '';
    say = '';
    // A plain switch flips in place: the panel is not built again under the finger. iOS (WebKit) sometimes left the
    // rebuilt panel unpainted, so the setting changed but the switch still showed the old state (Jared, 2026-12-15).
    const inPlace = el.dataset.dbg === 'two' || el.dataset.dbg === 'mine' || (el.dataset.dbg === 'sw' && el.dataset.v !== 'on' && el.dataset.v !== 'auto');
    try { f(el.dataset.v || ''); }
    finally {                                         // drawn even if the app's render throws
      if (!open) draw();
      else if (inPlace) { flip(el, el.dataset.dbg === 'two' ? !prefs.one : el.dataset.dbg === 'mine' ? excluded() : !!DBG[el.dataset.v]); const ok = root.querySelector('p.ok'); if (ok) ok.remove(); }
      else draw();
    }
  });
  document.body.append(strip, root);
  // The way in: five quick taps on the stats screen's heading.
  let n = 0, t0 = 0;
  document.addEventListener('click', e => {
    if (!debugAllowed() || !e.target.closest || !e.target.closest('.stats h2')) return;
    const now = Date.now(); if (now - t0 > TAP_MS) { n = 0; t0 = now; }
    if (++n >= TAPS) { n = 0; openDebug(); }
  });
  draw();
  if (/^#debug\b/.test(location.hash)) openDebug();
}
