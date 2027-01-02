// Paint Mix: the app. Home, Endless (Tic Tac Chaos's Paint Mix loop: squirt paint into the bowl, Mix, see how near
// you got, next color), Paintings (the same loop, each color mixed painted into a picture: a gallery, the painting
// under way, the finished one beside the original; then the exhibits, rooms of real art with pots of their own, each
// opened by finishing the room before it) and a hidden stats screen for the test week (a long press on the title).
// The debug tools (src/debug.js, Settings' "Debug tools") change the real save in place, after keeping a backup.
// Everything lives in localStorage. The admin site's switches and an anonymous play log go over the network
// (src/remote.js), when there is one.
import { BANDS, GOOD, PMT, PM_ALL, PM_ENDLESS, PM_KEYS, PM_ABOUT, PM_PAINT, paintMix, nudgeOf, paintDist, paintScore, paintSum } from './mix.js';
import { WORDMARK } from './wordmark.js';
import { GUESTS, loadGuests, dropIn, guestFinish, guestRecords, meetGuests, nextVisit, readVisit } from './guests.js';
import { requestFor, collectTip, onWall, previewGuest, previewHtml } from './guest-requests.js';
import { guestBookHtml } from './guestbook.js';
import { BUILD } from './build.js';
import { EXACT, LESSON, LEVELS, NEAR_WORD, UNLOCK, clampLv, firstTarget, lessonTarget, levelAt, levelOf, newTarget, nextUnlock, paintNames, paintsAt, setLevel, unlockAt, xpOfGood, xpOfOld } from './endless.js';
import { PAINTINGS, paintingSvg } from './paintings.js';
import { ALL_PAINTINGS, EXHIBITS, EXHIBITS_ALL, FIRST_ID, ptReleased, exhibitOf, exhibitEarnedOld, exhibitOpen as exhibitFree, findPainting as paintingOf, opensAfter, roomOf, LEVELS as DIFF_NAMES, ptLevel, exLevel, paintingsByLevel, exhibitsByLevel } from './exhibits.js';
import { frameUrl, prepShare, shareNow, shareFile } from './share.js';
import { dayName, dayNo, dayRecipe, dayTitle, dailyStats, dailyText, hintsDue, lockIn, nextSplash, triesWord } from './daily.js';
import { drawDaily } from './dailycard.js';
import { autoMix, canFill, debugAllowed, debugOn, initDebug, mixerPeek, openDebug, saveKey, unlockAll } from './debug.js';
import { SITE, ON as VISIT_ON, packMuseum, uploadMuseum, visitUrl } from './museum.js';
import { askNotify, canNotify, NATIVE, copyText as platformCopy, shareLink, haptic as hap, mixHaptic, notifyAllowed, registerServiceWorker, scheduleRefill } from './platform.js';
import { mixSound, musicSong, musicStop, previewPlay, previewStop, setSfx, sfx, unlock as soundOn } from './sound.js';
import { CALM, DEFAULT_SONG, SONGS, songOf } from './music.js';
import { prefs, setPref } from './prefs.js';
import { facts } from './achieve.js';
import { gcCheck, gcOpen, gcOn } from './gamecenter.js';
import { remote, setArea, startRemote, track } from './remote.js';
import { FRAMES, HALL, bannerHtml, closeHtml, fitHall, hallAny, hallDue, wallOf as flatHallWall, wingHtml } from './hall.js';
import { hallPicture } from './hallpics.js';
import { closeViewer, openViewer, viewerOpen } from './viewer.js';
import { startSwirl } from './swirl.js';
import { dab as paintDab, blankDab, board, spot, PUD, hollow } from './palette.js';
import { CUR, HALLS, HALL_ROOM, WALL_PAINTS, hallRooms, hallOfRoom, hallsOf, curFields, curTabs, curateHtml, decorKinds, hangHtml, pieceAt, swapIn, wingOrder } from './curate.js';
import { CEILINGS, DOORS, FINISHES, FIXTURES, FLOORS, FONTS, HEIGHTS, MOODS, SLOTS, WINGS, centreOf, hallKey, fontFamily, normDeco, ownCount, ownsStyle, pieceOf, placedAll, priceOf, roomWall, slotKind, spareCount, stylePrice } from './decor.js';

// Every haptic has its sound (Settings can turn either off): a tap ticks, a good moment chimes, a big one rings.
// A call can name another sound (a squirt, a mix's own result) or none ('').
const SOUND_OF = { tap: 'tap', good: 'open', perfect: 'level', exact: 'exact', miss: 'miss' };
function haptic(kind, snd, arg) { hap(kind); sfx(snd === undefined ? SOUND_OF[kind] : snd, arg); }
const resultSound = (sc, exact) => (exact ? 'exact' : sc.band === 0 ? 'perfect' : sc.band === 1 ? 'good' : sc.pts ? 'ok' : 'miss');
// The Mix tap, heard and felt: the squirts dropping back in, the swirl, the color blooming.
// The score is ready immediately if every squirt is already mixed.
function playMix(r, m) {
  if (r.seq.length === preOf(r)) return 0;
  const T = times(m);
  mixHaptic(paintSum(m), T, PMT.drop);
  mixSound(r.seq.slice(), T, PMT.swirl, PMT.drop);
  return T.say;
}
import { ECON, SHOP, packBonus, afterMix, awardLevelRefills, canMix, clock, clockHM, earn, freshEcon, fullIn, graceRemaining, grantPack, hasGrace, loadEcon, nextIn, refill, spend, starCoins, tick } from './econ.js';
import { buyPack, loadPrices, packBuying, packPrice, startStore, sweep } from './store.js';

const KEY = 'paintmix.v1';
const MUSEUM_AFTER = 2;
// debug mode can open every exhibit; otherwise only the first paintings, and the ones bought with coins (every room is
// bought, in any order; `done` is kept in the calls but no longer opens anything)
const exhibitOpen = (x, done) => unlockAll() || !!(S && S.econ && S.econ.open[x.id]) || exhibitFree(x);
const SESSION_GAP = 10 * 60 * 1000;               // a new session after ten minutes away
const HOLD_MS = 700;                               // the long press that opens the stats
const app = document.getElementById('app');

// ── State ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
// pt is Paintings: open (the painting on screen), cur (each painting under way, by id: { cols: the paint mixed for each
// color so far, pcts, pts, seq, res }), done (each finished painting's best version: { cols, pcts, avg, pts, at, n times
// painted }), last (the one just finished, for its result screen) and the mode's totals. room: the exhibit on screen (its
// id). seen: the exhibits whose opening card has been read. An exhibit's paintings are kept in cur and done by their ids
// like any other, so a save from before the exhibits needs nothing done to it.
const freshPt = () => ({ open: null, cur: {}, done: {}, last: null, colors: 0, pts: 0, perfect: 0, finished: 0, room: null, seen: {}, warmed: {}, mig: Object.fromEntries([...PT_ADDED.map(a => a.key), ...PT_REAL.map(m => m.key), ...PT_ORDER, ...PT_MERGE, 'buy', 'starryRoom'].map(k => [k, 1])) });
// Colors added to a painting after it went out, so a saved painting's paints move up to make room: at (the new color's
// place), from (the color it was painted with before: its paint stands in for the new one), n (the colors before).
// cur: also mend a painting under way (only right where every save from before has the old order).
const PT_ADDED = [
  { key: 'uk-snow@6', id: 'uk-snow', at: 6, from: 3, n: 12 },          // Night Snow's roofs (they painted with the snow)
  { key: 'light@2', id: 'light', at: 2, from: 1, n: 14, cur: true },   // Lighthouse's sun glow (it painted with the sunset)
];
// The woodblock prints became the prints themselves (they were drawings), each with new colors to mix. A print
// finished before stays finished with its score, and hangs as the real one; one under way starts again.
// shelf2: the rooms got their own period paints (Dec 2026), so these paintings' colors are mixed from new pots: the same
// rule, a finished one keeps its score and takes the new colors, one under way starts again.
const PT_REAL = [
  { key: 'uk-real', ids: ['uk-fuji', 'uk-wave', 'uk-plum', 'uk-snow', 'uk-rain', 'uk-fire'] },
  { key: 'shelf2', ids: ['om-babel', 'om-adam', 'im-wheat', 'im-lilies', 'im-paris', 'im-jatte', 'im-bedroom', 'im-sisters', 'vg-sunflowers', 'vg-cafe', 'kl-kiss', 'kl-adele', 'ps-zodiac', 'ps-goulue', 'sb-oz', 'sb-peter', 'nt-flamingo', 'nt-anemones', 'md-horses', 'md-comp8'],
    rooms: ['oldmasters', 'impress', 'vangogh', 'klimt', 'posters', 'storybook', 'nature', 'modern'] },   // their card and warm-up show again
  // every1: every painting from a real picture split into every color its pots can mix (no two-colors-alike merge).
  { key: 'every1', ids: ['uk-wave', 'uk-snow', 'uk-rain', 'uk-plum', 'uk-fire', 'uk-fuji', 'uk-kaji', 'uk-ejiri', 'uk-amida', 'uk-maple', 'uk-cat', 'uk-storm', 'ms-starry', 'ms-scream', 'ms-pearl', 'ms-mona', 'im-wheat', 'im-lilies', 'im-paris', 'im-jatte', 'im-bedroom', 'im-sisters', 'ps-zodiac', 'ps-goulue', 'vg-sunflowers', 'vg-cafe', 'kl-kiss', 'kl-adele', 'sb-oz', 'sb-peter', 'sp-earth', 'sp-pillars', 'in-rhino', 'in-tetons', 'nt-flamingo', 'nt-anemones', 'om-babel', 'om-adam', 'md-horses', 'md-comp8'] },
  // scream2: The Scream redone from the whole upright painting (it was a 4:3 crop).
  { key: 'scream2', ids: ['ms-scream'] },
  // mix2 (Dec 2026): the paints mix by a new sum (mix.js), so every painting's colors were chosen again, the first
  // paintings' too. The same rule for all of them: a finished one keeps its score and takes the new colors, one under
  // way starts again.
  { key: 'mix2', all: true },
  // shelf3 (Dec 2026): five rooms each lost a paint its other paints could remake (ochre twice, silver leaf, burnt sienna,
  // Silver Screen's black) and got one they cannot. Their paintings' colors were chosen again: the same rule.
  { key: 'shelf3', ids: ['ms-wanderer', 'ms-whistler', 'ms-starry', 'ms-scream', 'ms-pearl', 'ms-mona', 'ms-arnolfini', 'ms-poker', 'ms-temeraire', 'vg-sunflowers', 'vg-roses', 'vg-irises', 'vg-straw', 'vg-plane', 'vg-cypress', 'vg-cafe', 'vg-poplars', 'kl-mada', 'kl-knight', 'kl-adele', 'kl-poppy', 'kl-fritza', 'kl-kiss', 'kl-sunflowers', 'kl-kammer', 'nt-capers', 'nt-poppy', 'nt-rose', 'nt-warbler', 'nt-falcons', 'nt-lily', 'nt-flamingo', 'nt-anemones', 'sv-jekyll', 'sv-thief', 'sv-phantom', 'sv-sheik', 'sv-lostworld', 'sv-parade', 'sv-pirate', 'sv-hunchback'],
    rooms: ['masters', 'vangogh', 'klimt', 'nature', 'silver'] },
  // shelf4 (Dec 2026): two rooms each swapped a paint their paintings barely needed for one they use (Old Masters'
  // lead-tin yellow for malachite, the Impressionists' carmine for midnight blue). The same rule.
  { key: 'shelf4', ids: ['im-wheat', 'im-lilies', 'im-paris', 'im-sunrise', 'im-jatte', 'im-bedroom', 'im-dance', 'im-sisters', 'om-aristotle', 'om-nightwatch', 'om-toledo', 'om-harvest', 'om-milkmaid', 'om-adam', 'om-babel', 'om-pitcher'],
    rooms: ['oldmasters', 'impress'] },
  // spec1 (Dec 2026): the paints mix through spectral.js (mix.js), so every painting's colors were chosen again, and eight
  // rooms changed a paint or two (one their paintings barely used, or one the others could remake). The same rule.
  { key: 'spec1', all: true, rooms: ['impress', 'posters', 'vangogh', 'space', 'ink', 'oldmasters', 'abstract', 'silver', 'egypt'] },
  // square3 (Dec 2026, Jared): Black Square's cracked grey got its own grey to mix (it was black, so merged into the black).
  { key: 'square3', ids: ['ab-square'] },
  // starry-vg (Dec 2026, Jared): The Starry Night moved from Masterpieces to the Van Gogh room, its colors mixed from
  // Van Gogh's paints. The same rule; a player who finished it gets the Van Gogh room (below), so it stays in their hall.
  { key: 'starry-vg', ids: ['ms-starry'] },
  // shape1 (Dec 2026, Jared): six paintings were cropped to the wrong shape (Mona Lisa landscape); made again from the whole
  // picture at its real proportions, so their colors and regions changed.
  { key: 'shape1', ids: ['ms-mona', 'ms-pearl', 'ms-whistler', 'ms-starry', 'ps-saxo', 'ps-goulue'] },
  // palette1 (Dec 2026, Jared: each room the paints its artists really used): Van Gogh's midnight blue became French
  // ultramarine, Posters' cerulean the printers' Milori blue, Modern's red and yellow cadmiums. The same rule.
  { key: 'palette1', rooms: ['vangogh', 'posters', 'modern'] },
  // fewest1 (Dec 2026, Jared: as few paints game-wide as make the paintings well): 10 rooms swapped a paint for one
  // another room already has (37 paints to 27), and their paintings were refitted. The same rule.
  { key: 'fewest1', rooms: ['ink', 'space', 'masters', 'storybook', 'modern', 'abstract', 'egypt', 'dinos', 'renaissance', 'impress'] },
  // split1 (Dec 2026, Jared): the first paintings' shadows and lights became colors of their own to mix, like a real
  // painting's (paintings.js splitFirst). The same rule.
  { key: 'split1', ids: ['boat', 'fruit', 'cat', 'lake', 'light', 'flowers', 'village', 'reef'] },
];
function ptReal(pt) {
  for (const m of PT_REAL) {
    if (pt.mig[m.key]) continue;
    pt.mig[m.key] = 1;
    // Without an explicit list, migrate the whole catalog or the named rooms, even while hidden.
    const ids = m.ids || ALL_PAINTINGS.filter(p => m.all || m.rooms.includes(p.ex)).map(p => p.id);
    for (const id of ids) {
      const p = paintingOf(id), d = pt.done[id]; if (!p) continue;
      if (d && Array.isArray(d.cols)) { d.cols = p.colors.map(c => c.c.slice()); d.pcts = p.colors.map(() => d.avg || 0); }
      delete pt.cur[id];
      if (pt.last && pt.last.id === id) pt.last = null;
    }
    for (const r of m.rooms || []) { if (pt.seen) delete pt.seen[r]; if (pt.warmed) delete pt.warmed[r]; }
  }
}
// focal1 (Dec 2026): each real painting's special part (the wave's crest, a face, the summit) moved to the end of its
// colors (tools/focal.py). A saved painting's paints move with their colors: a finished one is the same picture with
// the same score; one under way keeps the colors it has that still come first in the new order and mixes the rest.
const PT_ORDER = ['focal1'];
// merge93 (Dec 2026): a real painting's colors that match at 92.5% or better became one (paintings.js MERGE_AT). A saved
// painting keeps the paint it mixed for each color that stayed: a finished one is the same picture with the same score
// (a merged color's regions take its kept color's paint), one under way keeps the colors it has done and goes on.
const PT_MERGE = ['merge93'];
function ptMerge(pt) {
  for (const key of PT_MERGE) {
    if (pt.mig[key]) continue;
    pt.mig[key] = 1;
    for (const p of ALL_PAINTINGS) {
      const k = p.kept, n = p.orig ? p.orig.length : 0; if (!k || k.length === n) continue;
      const cut = x => { if (!x || !Array.isArray(x.cols) || x.cols.length !== n) return; const c = x.cols, q = x.pcts; x.cols = k.map(i => c[i]); if (Array.isArray(q) && q.length === n) x.pcts = k.map(i => q[i]); };
      cut(pt.done[p.id]);
      if (pt.last && pt.last.id === p.id) cut(pt.last);
      const r = pt.cur[p.id]; if (!r || !Array.isArray(r.cols)) continue;
      const m = r.cols.length; let j = 0; while (j < k.length && k[j] < m) j++;
      const c = r.cols, q = Array.isArray(r.pcts) ? r.pcts : [];
      r.cols = k.slice(0, j).map(i => c[i]); r.pcts = k.slice(0, j).map(i => q[i] || 0); r.seq = []; r.res = null; r.pre = 0; r.old = null;
    }
  }
}
function ptOrder(pt) {
  for (const key of PT_ORDER) {
    if (pt.mig[key]) continue;
    pt.mig[key] = 1;
    for (const p of ALL_PAINTINGS) {
      const o = p.orig, n = o ? o.length : 0; if (!o || o.every((k, j) => k === j)) continue;   // n: the colors before merge93
      const turn = x => { if (!x || !Array.isArray(x.cols) || x.cols.length !== n) return; const c = x.cols, q = x.pcts; x.cols = o.map(k => c[k]); if (Array.isArray(q) && q.length === n) x.pcts = o.map(k => q[k]); };
      turn(pt.done[p.id]);
      if (pt.last && pt.last.id === p.id) turn(pt.last);
      const r = pt.cur[p.id]; if (!r || !Array.isArray(r.cols)) continue;
      const m = r.cols.length; let j = 0; while (j < n && o[j] < m) j++;
      const c = r.cols, q = Array.isArray(r.pcts) ? r.pcts : [];
      r.cols = o.slice(0, j).map(k => c[k]); r.pcts = o.slice(0, j).map(k => q[k] || 0); r.seq = []; r.res = null; r.pre = 0; r.old = null;
    }
  }
}
function ptMend(pt) {
  for (const a of PT_ADDED) {
    if (pt.mig[a.key]) continue;
    pt.mig[a.key] = 1;
    const put = (x, full) => { if (!x || !Array.isArray(x.cols) || (full ? x.cols.length !== a.n : x.cols.length <= a.at || x.cols.length >= a.n)) return; x.cols.splice(a.at, 0, x.cols[a.from]); if (Array.isArray(x.pcts)) x.pcts.splice(a.at, 0, x.pcts[a.from]); if (x.res && x.res.i >= a.at) x.res.i++; };
    put(pt.done[a.id], true);
    if (pt.last && pt.last.id === a.id) put(pt.last, true);
    if (a.cur) put(pt.cur[a.id], false);
  }
}
// Endless: e is the save's Endless format (2: the paints are unlocked on the way up; 3: the levels are earned with
// points, xp, each costing more than the last, not counted in good mixes). own: paints a player has whatever their level. unlock: a paint just unlocked whose
// moment has not been shown yet. teach: the lesson a new paint brings, { k: the paint, i: the step to come, used: the paints it has met } (must: its
// older form, the one next target that had to hold the paint). good: mixes of 80% or better (85 before 2026-12-22), a stat now.
// perfect: mixes of 90% or better (95 before 2026-12-22); exact: those of 100%.
// The hall (src/hall.js): at (when the visitors' drops were last collected: what has come in since is owed), wing (the
// exhibit's room last looked at), n and got (the notes collected and their drops, for the hidden stats).
// v3: visits to the 3D hall (its hint shows on the first few). The museum as the player arranged it (src/curate.js):
// wings (rooms in spot order), order (each room's paintings), deco (each room's wall, finish, floor, rug and pieces:
// src/decor.js), hung (paintings hung once), own (pieces and styles bought), centre (the great hall's centrepiece),
// areas (the wings that are theirs and the rooms in each: north, east, south, west), centres (each wing's centrepiece),
// spots (the exhibit standing where a wing could go: { side: exhibit }).
const freshHall = () => ({ at: Date.now(), wing: null, n: 0, got: 0, v3: 0, wings: [], order: {}, deco: {}, hung: {}, own: {}, centre: '', door: '', centres: {}, areas: {}, spots: {} });
const freshEndless = () => ({ e: 4, xp: 0, good: 0, rounds: 0, points: 0, streak: 0, best: 0, clean: 0, helped: 0, perfect: 0, exact: 0, round: null, recent: [], own: [], unlock: null, must: null, teach: null, set: null, setGood: {}, ptGift: false });
const fresh = () => ({ v: 1, screen: 'home', ...freshEndless(), sessions: [], pt: freshPt(), econ: freshEcon(Date.now()), guests: loadGuests(), hall: { ...freshHall(), dv: 3 }, hallGift: false, tunes: { main: DEFAULT_SONG }, daily: null, dailyLog: {}, dend: null });
// A save from before the pieces: its benches and plants become pieces the player owns, the wall paint in use is theirs.
function decoMend(H) {
  for (const room of Object.keys(H.deco)) {
    const dc = normDeco(H.deco[room]); H.deco[room] = dc;
    for (const s of SLOTS) if (dc.at[s]) H.own[dc.at[s]] = (H.own[dc.at[s]] | 0) + 1;
    if (dc.wall) H.own['wall:' + dc.wall] = 1;
  }
}
// A save from when a paint, finish, floor or lettering was bought once for every room: each room keeps what it wears,
// and one bought but worn nowhere stays as it was, to pay for the first room it goes into (decor.js ownsStyle).
function styleMend(H) {
  const used = {};
  for (const room of Object.keys(H.deco)) {
    const dc = normDeco(H.deco[room]);
    for (const k of ['wall', 'fin', 'floor', 'font']) if (dc[k] && H.own[`${k}:${dc[k]}`]) { H.own[`${k}:${dc[k]}@${room}`] = 1; used[`${k}:${dc[k]}`] = 1; }
  }
  for (const key of Object.keys(used)) delete H.own[key];
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(saveKey(KEY)));
    if (s && s.v === 1) {
      const out = Object.assign(fresh(), s); out.pt = Object.assign(freshPt(), s.pt && typeof s.pt === 'object' ? s.pt : null);
      // The count of colors mixed was saved under the British spelling before 2026-12-16 (pm-v173): carry it over.
      if (s.pt && typeof s.pt['colo' + 'urs'] === 'number') { out.pt.colors = s.pt['colo' + 'urs']; delete out.pt['colo' + 'urs']; }
      if (!out.pt.seen || typeof out.pt.seen !== 'object') out.pt.seen = {};
      if (!out.pt.warmed || typeof out.pt.warmed !== 'object') out.pt.warmed = {};
      out.pt.mig = s.pt && s.pt.mig && typeof s.pt.mig === 'object' ? s.pt.mig : {};
      // Older builds omitted both ownership flags on first save. A save already using Van Gogh's
      // palette for Starry Night also postdates the switch to buying exhibits.
      if (out.pt.mig['starry-vg']) { out.pt.mig.buy = 1; out.pt.mig.starryRoom = 1; }
      ptMend(out.pt); ptOrder(out.pt); ptMerge(out.pt); ptReal(out.pt);
      if (out.screen === 'paint' && !out.pt.cur[out.pt.open]) out.screen = 'home';
      // A player who has already painted in the first paintings needs no opening card for them.
      if (!out.pt.seen[FIRST_ID] && PAINTINGS.some(p => out.pt.done[p.id] || out.pt.cur[p.id])) out.pt.seen[FIRST_ID] = true;
      // A save from before the unlocks: all its progress stands, and a player who has mixed in Endless keeps black and
      // white. A round left open keeps the five pots it was dealt for.
      if (!s.e) { out.own = s.rounds > 0 ? ['k', 'w'] : []; out.unlock = null; out.must = null; }
      if (!Array.isArray(out.own)) out.own = [];
      // Magenta and cyan left Endless (Jared, 2026-12-16): their moments, lessons and open rounds go.
      const gone = k => k === 'm' || k === 'c';
      out.own = out.own.filter(k => !gone(k));
      if (gone(out.unlock)) out.unlock = null;
      if (gone(out.must)) out.must = null;
      if (out.teach && gone(out.teach.k)) out.teach = null;
      if (out.round && !out.round.res && Array.isArray(out.round.keys) && out.round.keys.some(gone)) out.round = null;
      // A save from before the points earned the levels: the same level, as far along it as its good mixes were.
      if (!(s.e >= 3)) { out.xp = xpOfGood(out.good || 0); out.e = 3; }
      // A save from before level 1 cost 10 points: the same level, as far along it.
      else if (s.e === 3) out.xp = xpOfOld(out.xp);
      out.e = 4;
      if (typeof s.clean !== 'number') out.clean = out.best || 0;      // the best streak sent to Game Center (mix())
      if (!(out.xp >= 0)) out.xp = 0;
      if (out.must && !out.teach) out.teach = { k: out.must, i: 0, used: [] };
      out.must = null;
      if (out.teach && !(typeof out.teach === 'object' && PM_PAINT[out.teach.k] && out.teach.i >= 0 && Array.isArray(out.teach.used))) out.teach = null;
      if (out.round && !Array.isArray(out.round.keys)) out.round.keys = PM_KEYS.slice();
      // A round left open keeps its recipe; its color is mixed afresh, never trusted from the save (the mixing changed).
      for (const r of [out.round, out.warm && out.warm.round]) if (r && r.target && r.target.m && typeof r.target.m === 'object') r.target.c = paintMix(r.target.m);
      out.guests = loadGuests(s.guests);
      out.hall = curFields(Object.assign(freshHall(), s.hall && typeof s.hall === 'object' ? s.hall : null));   // a save from before the hall: its visitors start now
      if (!out.hall.dv) { decoMend(out.hall); out.hall.dv = 2; }
      if (out.hall.dv < 3) { styleMend(out.hall); out.hall.dv = 3; }
      out.econ = loadEcon(s.econ, Date.now(), levelOf(out.xp));
      // Songs bought (src/music.js; The Ancient Legend is everyone's) and which plays where: main, or an exhibit's id.
      if (!out.econ.songs || typeof out.econ.songs !== 'object') out.econ.songs = {};
      if (!out.tunes || typeof out.tunes !== 'object') out.tunes = {};
      Object.keys(out.tunes).forEach(k => { if (!ownsSong(out.econ, out.tunes[k])) delete out.tunes[k]; });
      if (!out.tunes.main) out.tunes.main = DEFAULT_SONG;          // brushes and coins (src/econ.js); a save from before them gets a full set
      // Exhibits are all bought now. A save from before keeps every room it had opened by painting (once, mig.buy).
      if (!out.pt.mig.buy) { EXHIBITS_ALL.forEach(x => { if (!x.first && exhibitEarnedOld(x, out.pt.done)) out.econ.open[x.id] = true; }); out.pt.mig.buy = 1; }
      // starry-vg: a finished Starry Night keeps its place in the hall, which shows only open rooms, so its new room opens.
      if (!out.pt.mig.starryRoom) { if (out.pt.done['ms-starry']) out.econ.open.vangogh = true; out.pt.mig.starryRoom = 1; }
      if (!out.pt.tour) {
        const finished = PAINTINGS.filter(p => out.pt.done[p.id]).length;
        // Keep old museum access. Saves with two starters can now begin the first visit.
        if (finished >= 3 || EXHIBITS_ALL.some(x => !x.first && out.econ.open[x.id])) out.pt.tour = 'done';
        else if (finished >= MUSEUM_AFTER) out.pt.tour = 'hang';
      }
      // Resume at the selected exhibit if the game closed during the first opening.
      if (['new', 'there'].includes(out.pt.tour)) {
        if (out.screen === 'hall' && out.econ.open[out.pt.tourTo] && exhibitOf(out.pt.tourTo)) {
          out.pt.room = out.pt.tourTo;
          out.screen = 'exhibit';
        }
        out.pt.tour = 'done';
      }
      return out;
    }
  } catch (e) {      // a save this build can't read: start again, with the save kept aside, since the new one is written over it
    console.error('The save could not be read', e);
    try { localStorage.setItem(saveKey(KEY) + '.unread', localStorage.getItem(saveKey(KEY))); } catch (e2) { /* no room */ }
  }
  return fresh();
}
function ownsSong(E, id) { const g = songOf(id); return !!g && (!g.price || !!(E.songs && E.songs[id])); }
let S = load();
let storeOk = true;
function save() { try { localStorage.setItem(saveKey(KEY), JSON.stringify(S)); storeOk = true; } catch (e) { storeOk = false; } return storeOk; }
const level = () => levelOf(S.xp);
// Endless's scoring key: the bands, with 100% on top of them and the name Perfect kept for it.
const EBANDS = [EXACT, Object.assign({}, BANDS[0], { word: NEAR_WORD })].concat(BANDS.slice(1));
const paints = () => paintsAt(level(), S.own);                  // Endless's pots, in their order
// Practice sets (Jared, 2026-12-15): Endless can deal its colors from the paints of any exhibit the player has opened,
// to get to know a room's tricky pots. S.set: that exhibit's id, null for Endless's own paints. Levels, streak, points
// and brushes are as ever; the ladder's unlocks and lessons wait for Endless's own paints.
const practiceSets = () => EXHIBITS.filter(x => !x.first && exhibitOpen(x, S.pt.done));
const practiceSet = id => { const x = id ? exhibitOf(id) : null; return x && !x.first && exhibitOpen(x, S.pt.done) ? x : null; };

// ── Sessions (the test week's numbers, kept on the phone) ────────────────────────────────────────────────────────────
// A session also keeps the time spent in each mode (te Endless, tp Paintings: the time between two touches, a minute
// at most, goes to the mode on screen) and what was painted (p: { n colors, scores, done paintings }).
const PT_SCREENS = ['gallery', 'exhibit', 'paint', 'done', 'warm', 'hall'];
// The area a screen counts toward in the play log's time on screen (src/remote.js).
const areaOf = scr => (scr === 'play' ? 'endless' : scr === 'hall' ? 'museum' : PT_SCREENS.includes(scr) ? 'paintings' : scr === 'home' ? 'home' : scr === 'settings' ? 'settings' : 'other');
function session() {
  const now = Date.now(); let s = S.sessions[S.sessions.length - 1];
  if (!s || now - s.last > SESSION_GAP) { s = { start: now, last: now, rounds: 0, pts: 0, scores: [], best: 0, lv: level() }; S.sessions.push(s); if (S.sessions.length > 300) S.sessions.shift(); }
  else {
    const k = S.screen === 'play' ? 'te' : PT_SCREENS.includes(S.screen) ? 'tp' : '';
    if (k) s[k] = (s[k] || 0) + Math.min(60000, now - s.last);
    s.last = now;
  }
  return s;
}
function touch() { session(); save(); }
// To another screen (the time until now counted for the screen being left).
let hungRoom = null;   // the hall opened by hanging a painting: leaving it goes back to that painting's room (not the list)
let fromHall = '';   // left the hall for the list of exhibits ('gallery') or a room's paintings ('exhibit'): Back there returns to the hall
function go(screen) { if (screen !== S.screen) track('go', { s: screen }); if (screen === 'hall' || screen === 'home') fromHall = ''; if (screen !== 'hall') { hungRoom = null; mshare = null; } if (viewerOpen()) closeViewer(); session(); ask = null; S.screen = screen; peek = false; card = false; hallPick = null; save(); render(); }

// ── Haptics: src/platform.js (the Taptic Engine in the app; the Vibration API or the switch's tick on the web) ──────────

// ── Timers for a mix's animation (cleared when the screen changes) ───────────────────────────────────────────────────
let timers = [];
const LAND_MS = 60;                                           // a result is said, then lands (the top bar, Next) this much later
const later = (fn, ms) => { const id = setTimeout(() => { timers = timers.filter(t => t !== id); fn(); }, ms); timers.push(id); };   // a step gone off leaves the list
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ── Drawing helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const counts = seq => { const m = {}; for (const k of PM_ALL) m[k] = 0; for (const k of seq) m[k]++; return m; };
const seqOf = (m, order = PM_ALL) => { const out = []; for (const k of order) for (let i = 0; i < (m[k] || 0); i++) out.push(k); return out; };
const BOWL = { x: 147, y: 62, r: 39 };
const CHIP = { x: 12, y: 12, w: 78, h: 100, strip: 24, rx: 9 };
function slot(i, n) { const a = i * 2.39996, d = n <= 1 ? 0 : 10.5 * Math.sqrt(i + 0.25); return [BOWL.x + Math.cos(a) * d, BOWL.y + Math.sin(a) * d, n <= 3 ? 12 : n <= 5 ? 10.5 : 9.5]; }
function times(m) { const mixAt = paintSum(m) * PMT.drop + PMT.pre, col = mixAt + PMT.swirl, side = col + PMT.slide; return { mixAt, col, side, say: side + PMT.count }; }
const late = (cls, t) => `class="${cls} late" style="--t:${Math.round(t)}ms"`;

// A jar of paint: its label is a navy band with a dot of the paint ringed in white, so the white jar's label reads too.
// A tin of paint. A dark paint (black) gets the class dk: its shadow and its lid's rim go pale, or neither would show.
const darkPaint = c => { const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(c); return !!m && (0.3 * m[1] + 0.59 * m[2] + 0.11 * m[3]) < 70; };
const tin = c => `<svg viewBox="0 0 56 60" aria-hidden="true"${darkPaint(c) ? ' class="dk"' : ''}><path d="M6 20h44v28a9 9 0 0 1-9 9h-26a9 9 0 0 1-9-9z" fill="${c}"/><rect class="pmband" x="6" y="31" width="44" height="14"/><circle class="pmdot" cx="28" cy="38" r="4" fill="${c}"/><ellipse cx="28" cy="20" rx="22" ry="10" fill="${c}"/><ellipse class="pmlid" cx="28" cy="20" rx="22" ry="10"/><ellipse cx="28" cy="19" rx="17" ry="6.5" fill="${c}"/><path class="pmsh" d="M17 17q5-3 12-3"/></svg>`;
// A pot. tag 'new': the paint this level unlocked (a NEW flag); 'pop': the same, on its first showing (it pops in).
const ratioOf = p => ((p.w || 200) / (p.h || 150)).toFixed(4);
const place = ([x, y]) => `;left:${x.toFixed(2)}%;top:${y.toFixed(2)}%`;
// at: its place on the palette.
const pot = (k, n, on, tag, i = 0, hand, at, out) => `<button class="pmpot${tag === 'pop' ? ' pop' : ''}${hand ? ' hand' : ''}" data-act="add" data-v="${k}"${on ? '' : out ? ' aria-disabled="true"' : ' disabled'} style="--i:${i}${place(at)}" aria-label="${pname(k)}${n ? `: ${n} in the bowl` : ''}"><span class="pmtn">${paintDab(PM_PAINT[k].c, i)}</span><span class="pmnm">${potName(k)}</span>${tag ? '<i class="pmnew">New</i>' : ''}<i class="pmn${n ? ' on' : ''}">${n || ''}</i>${hand ? HAND : ''}</button>`;
// A pot's name under its tin. The longest word may break where marked (a soft hyphen); fitNames shrinks any name still too wide.
const potName = k => pname(k).replace(/(ultra)(marine)/i, '$1&shy;$2');
// Practice keeps the room's pot names. Use the round on screen, since the next set can already be queued.
function roomNow() {
  if (S.screen === 'paint' && S.pt.open) { const p = paintingOf(S.pt.open); return p && exhibitOf(p.ex); }
  if (S.screen === 'warm' && S.warm) return exhibitOf(S.warm.x);
  if (S.screen === 'play' && S.round && S.round.set) return exhibitOf(S.round.set);
  return null;
}
const pname = k => { const x = roomNow(); return (x && x.card && x.card.pots && x.card.pots[k]) || PM_PAINT[k].name; };
const pabout = k => { const x = roomNow(); return (x && x.card && x.card.about && x.card.about[k]) || PM_ABOUT[k] || ''; };
function fitNames() {
  for (const el of app.querySelectorAll('.pmnm')) {
    el.style.fontSize = ''; let f = parseFloat(getComputedStyle(el).fontSize);
    while (f > 8 && (el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5)) { f -= 0.5; el.style.fontSize = f + 'px'; }
  }
}
// The first-time pointer: a drawn hand tapping a pot the target is made with.
const HAND = '<svg class="pmhand" viewBox="0 0 40 50" aria-hidden="true"><path d="M15.5 21V6.5a4.5 4.5 0 0 1 9 0V21"/><path d="M9 26.5a4 4 0 0 1 7-2.7V21h17a4 4 0 0 1 4 4v10a13 13 0 0 1-13 13h-3A14 14 0 0 1 7 34z"/><path class="pmhk" d="M24.5 21v6M30.5 21v6"/></svg>';
// The place of the next paint to come on the palette: a dab's outline and the level that unlocks it (`ready`: it has just been reached).
const ghostPot = (lv, ready) => (i, at) => `<div class="pmpot ghost${ready ? ' ready' : ''}" style="${place(at)}" aria-label="A new paint at level ${lv}">${blankDab(i)}<i class="pmlv">Lv ${lv}</i></div>`;


// ── Brushes and coins (src/econ.js) ──────────────────────────────────────────────────────────────────────────────────
// A brush: a wooden handle, a steel ferrule and bristles dipped in red, tilted as if held. Broken: the handle snapped,
// its lower half fallen away. A paint drop: blue and glossy, the currency (shown as paint drops; coins in the code).
const brushSvg = (broken, cls = 'bri') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(40 12 12)">${broken
  ? '<path class="brw" d="M10.4 13.2h3.2v3.1l-.9-.8-.8 1-.7-1-.8.9z"/><path class="brw" d="M10.2 19.2l.7-.9.8 1 .8-1 .8.9.9-.6v3.9a1.5 1.5 0 0 1-1.5 1.5h-.8a1.5 1.5 0 0 1-1.5-1.5z" transform="translate(2.2 1.2) rotate(18 12 21)"/>'
  : '<rect class="brw" x="10.4" y="13" width="3.2" height="10.2" rx="1.6"/>'}<rect class="brf" x="9.6" y="9.2" width="4.8" height="4.4" rx="1"/><path class="brt" d="M9.6 9.4C9.4 5.6 10.8 2.6 12 1c1.2 1.6 2.6 4.6 2.4 8.4z"/></g></svg>`;
const DROP = '<svg class="pdi" viewBox="0 0 24 24" aria-hidden="true"><path class="pdo" d="M13.4 3.4c3.9 5 6.4 8.4 6.4 11.4a6.4 6.4 0 0 1-12.8 0c0-3 2.5-6.4 6.4-11.4z"/><path class="pdf" d="M12 2c3.9 5 6.4 8.4 6.4 11.4a6.4 6.4 0 0 1-12.8 0C5.6 10.4 8.1 7 12 2z"/><path class="pdg" d="M9.2 12.6c.3-1.7 1.2-3.2 2.3-4.8"/><circle class="pdg2" cx="8.9" cy="15" r=".9"/></svg>';
const coins = n => `<span class="pds">${DROP}<b>${n}</b></span>`;   // an amount of paint drops (the code and the save still call them coins: E.coins)
// The wallet in every top bar: the brushes over the coins, one button that opens the shop. b: the brush count to show
// (before a result lands); d: as a result lands a brush broken (the brush snaps, the old count shakes and turns into
// the new one; no "−1", Jared, 2026-12-17) or given back (bump, "+1").
function walletChip(b = S.econ.b, d = 0) {
  if (outHere()) return outChip();
  const E = S.econ, free = hasGrace(E, Date.now()), unlimited = E.unlimited || free, n = unlimited ? '∞' : b, low = !unlimited && b <= 2;
  return `<button class="wchip${low ? ' low' : ''}${d < 0 ? ' drop' : d > 0 ? ' bump' : ''}" data-act="shop" data-free-brushes="${free ? 'yes' : 'no'}" aria-label="${free ? 'Free brushes during your first six hours' : `${n} brush${b === 1 ? '' : 'es'}`}, ${E.coins} paint drops: the shop"><span class="wcb">${d < 0 ? `<i class="brsw">${brushSvg(true)}${brushSvg(false)}</i>` : brushSvg(false)}<b${d < 0 && !unlimited ? ` class="wsw" data-was="${b + 1}"` : ''}>${n}</b>${d > 0 ? '<em class="brd">+1</em>' : ''}</span><span class="wcc">${DROP}<b>${E.coins}</b></span></button>`;
}
// A Brush Refill: a full set of brushes standing in a green cup.
const REFILL = '<svg class="rfi" viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(-1.4 0)"><g transform="rotate(-25 12 23) translate(0 1.6)"><rect class="rfw" x="11" y="9.5" width="2" height="9"/><rect class="rff" x="9.8" y="6.6" width="4.4" height="3.2" rx=".5"/><path class="rfr" d="M9.8 6.7V2.2l1.5-.7 1.4.5 1.5-.8v5.5z"/></g><g transform="rotate(25 12 23) translate(0 1.6)"><rect class="rfw" x="11" y="9.5" width="2" height="9"/><rect class="rff" x="10.3" y="6.8" width="3.4" height="3.4" rx=".5"/><path class="rfb" d="M10.3 6.9C9.5 4.4 11 2.4 12 .6c1 1.8 2.5 3.8 1.7 6.3z"/></g><g transform="rotate(0 12 23) translate(0 -0.4)"><rect class="rfw" x="11" y="9.5" width="2" height="9"/><rect class="rff" x="9.8" y="6.6" width="4.4" height="3.2" rx=".5"/><path class="rfg" d="M9.8 6.7V2.2l1.5-.7 1.4.5 1.5-.8v5.5z"/></g></g><path class="rfo" d="M17.4 15.6h2a2.4 2.4 0 0 1 0 4.8h-2"/><path class="rfa" d="M17.4 15.6h2a2.4 2.4 0 0 1 0 4.8h-2"/><path class="rfc" d="M3.6 13.4h14v8.4a1.6 1.6 0 0 1-1.6 1.6H5.2a1.6 1.6 0 0 1-1.6-1.6z"/></svg>';
// Out of brushes on a mixing screen (Jared, 2026-12-29): the player stays where they are. The wallet and the level give their
// place in the top bar to an empty can that keeps shaking, with the wait for the next brush; the paints and Mix are locked
// (a tap on one shakes the can harder), and a tap on the can opens the out card.
const CAN = '<svg class="rfi can" viewBox="2 9.5 21 15" aria-hidden="true"><path class="rfo" d="M17.4 15.6h2a2.4 2.4 0 0 1 0 4.8h-2"/><path class="rfa" d="M17.4 15.6h2a2.4 2.4 0 0 1 0 4.8h-2"/><path class="rfc" d="M3.6 13v8.8a1.6 1.6 0 0 0 1.6 1.6H16a1.6 1.6 0 0 0 1.6-1.6V13z"/><ellipse class="rfin" cx="10.6" cy="13" rx="7" ry="2.1"/></svg>';
const outHere = () => ['play', 'paint'].includes(S.screen) && outNow(round());
function outChip() {
  const t = clockHM(nextIn(S.econ, Date.now()) || 0);
  return `<button class="wchip outchip" data-act="outcard" aria-label="Out of brushes: more about it">${CAN}<span class="outin"><small>Refill in</small><b data-clock="next" data-hm>${t}</b></span></button>`;
}
function outShake() {
  haptic('miss');
  const c = app.querySelector('.outchip'); if (!c) return;
  c.classList.remove('hard'); void c.offsetWidth; c.classList.add('hard');
}
let outCard = false;
function openOut() { if (outCard || !outHere()) return; outCard = true; haptic('tap'); app.insertAdjacentHTML('beforeend', outHtml()); clocks(); }
function closeOut() { if (!outCard) return; outCard = false; haptic('tap'); app.querySelector('.unl.out')?.remove(); }
const refillCount = n => `${n} refill${n === 1 ? '' : 's'} left`;
const refillsLeft = n => `<span class="rfl">${REFILL}<span>${refillCount(n)}</span></span>`;
const showRefillReward = n => { if (n) toast(`+${n} brush refill${n === 1 ? '' : 's'}`, 1600, false, REFILL); };
// The shop, over any screen (the wallet chip, or the home screen's wallet): the brushes, then refills and paint drops,
// each with what the player has, its packs and how to earn it free. The iOS app sells the packs (src/store.js); on the web a
// tap says so. One look throughout (Jared, 2026-12-22): ink on parchment and sand, green for what a tap
// buys or uses, three sizes of type; only the symbols bring other colors.
let shop = false;
function shopHtml() {
  const E = S.econ, now = Date.now(); tick(E, now);
  const free = hasGrace(E, now), n = nextIn(E, now), full = free || E.unlimited || E.b >= ECON.max;
  const packs = (list, icon) => `<div class="spacks">${list.map((k, i) => { const bonus = packBonus(k); return `<button class="spack" data-act="pack" data-v="${k.id}"${packBuying() ? ' disabled' : ''}><span class="spc">${icon.repeat(i + 1)}</span><b>${(k.refills || k.coins).toLocaleString('en-US')}</b><span class="sbon">${bonus ? `${bonus}% bonus` : ''}</span><span class="spr">${packBuying() === k.id ? '…' : NATIVE ? packPrice(k.id) || '—' : `$${k.price.toFixed(2)}`}</span></button>`; }).join('')}</div>`;
  const head = (icon, name, have) => `<p class="shead">${icon}<b>${name}</b><span>${have}</span></p>`;
  return `<div class="unl shop" role="dialog" aria-label="Shop"><div class="unlcard">
    <button class="shopx" data-act="shopx" aria-label="Close the shop"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="xinw">Shop</p>
    <div class="srow">${brushSvg(!full && E.b === 0)}<span class="sbr"><b>${free ? 'Free brushes' : E.unlimited ? '∞' : `${E.b}/${ECON.max}`}</b><span>${free ? `Ends in <span data-clock="grace">${clock(graceRemaining(E, now))}</span>` : E.unlimited ? 'Unlimited' : n == null ? 'Brushes full' : `+1 in <span data-clock="next">${clock(n)}</span>`}</span></span>
      ${free ? '<span>Your first 6 hours</span>' : `<button class="big pmgo next refill" data-act="refill"${full || !E.brushRefills ? ' disabled' : ''}>Use a refill</button>`}</div>
    <section class="ssec refills">${head(REFILL, 'Refills', refillCount(E.brushRefills))}
      ${packs(SHOP.refills, REFILL)}
      <p>Free: every 5 levels, each new exhibit</p></section>
    <section class="ssec drops">${head(DROP, 'Paint drops', `${E.coins.toLocaleString('en-US')} left`)}
      ${packs(SHOP.packs, DROP)}
      <p>Free: ${ECON.star} a star, ${ECON.level} a level, museum visitors</p></section>
    ${NATIVE ? '' : '<p>Packs are sold in the App Store version</p>'}
  </div></div>`;
}
// The shop opens and closes over the screen in place, never by drawing the screen again, so it opens from any screen at
// any moment (a mix or a brush stroke still playing carries on under it). Only a painting's wait to move on by itself
// is held while it is open, and starts again as it closes.
function openShop() {
  if (shop) return; shop = true; haptic('tap', 'shop'); track('shop'); setArea('shop');
  if (autoWait) { clearTimers(); autoWait = false; }
  loadPrices();
  app.insertAdjacentHTML('beforeend', shopHtml()); refreshClocks(); clocks();
}
function closeShop() {
  if (!shop) return; shop = false; haptic('tap'); pvStop(); setArea(areaOf(S.screen));
  const el = app.querySelector('.unl.shop'); if (el) el.remove();
  app.querySelectorAll('.wchip').forEach(c => { c.outerHTML = walletChip(); });
  if (S.screen === 'paint' && !timers.length && ptAuto()) { autoWait = true; later(ptNext, PT_AUTO + (ptRound().res.lvUp ? PT_LV : 0)); }
  else if (S.screen === 'home' && !timers.length) render();
  clocks();
}
// The paint guide: the pots on this screen, each with its name and a line about it (Jared: "hold back on vermilion",
// but what is vermilion?). Opened from the "i" in a painting's (or Meet the paints') top bar, over the screen in place, as the shop is.
let guide = false;
const guideKeys = () => (S.screen === 'paint' ? paintingOf(S.pt.open).keys : S.screen === 'warm' && S.warm ? exhibitOf(S.warm.x).keys : []);
function guideHtml() {
  const rows = guideKeys().map(k => `<div class="pgrow"><span class="pgtin">${tin(rgb(PM_PAINT[k].c))}</span><span class="pgtx"><b>${pname(k)}</b><small>${pabout(k)}</small></span></div>`).join('');
  return `<div class="unl pguide" role="dialog" aria-label="Your paints"><div class="unlcard">
    <button class="shopx" data-act="guidex" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="xinw">Your paints</p>
    <div class="pgrows">${rows}</div>${guideRoom() ? `<button class="big warmbtn" data-act="guidepractice">Practice paints in Endless</button>` : ''}
  </div></div>`;
}
// The room whose paints the guide shows, where they can be practised in Endless (Jared, 2026-12-16: the button the exhibit
// card has): an open room of the player's own, never the first paintings.
const guideRoom = () => { const x = roomNow(); return x && practiceSets().includes(x) ? x : null; };
const guideBtn = () => `<button class="back xinfo" data-act="guide" aria-label="Your paints"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.6" r="2.2" fill="#1c2a4a"/><path d="M12 10.5v9" fill="none" stroke="#1c2a4a" stroke-width="3.6" stroke-linecap="round"/></svg></button>`;
function openGuide() {
  if (guide || !guideKeys().length) return; guide = true; haptic('tap');
  if (autoWait) { clearTimers(); autoWait = false; }
  app.insertAdjacentHTML('beforeend', guideHtml());
}
function closeGuide() {
  if (!guide) return; guide = false; haptic('tap');
  const el = app.querySelector('.unl.pguide'); if (el) el.remove();
  if (S.screen === 'paint' && !timers.length && ptAuto() && ptRound().res) { autoWait = true; later(ptNext, PT_AUTO + (ptRound().res.lvUp ? PT_LV : 0)); }
}
// Spend one stored refill to restore the brush rack.
function refillNow() {
  if (!refill(S.econ, Date.now())) { haptic('miss'); return; }
  touch(); haptic('perfect'); refillAlert(); if (shop) paintShop(); else render(); toast('Brushes refilled');
}
// The shop drawn again in place (after a refill), and the wallet chips under it with it.
function paintShop() {
  const el = app.querySelector('.unl.shop'); if (el) el.outerHTML = shopHtml();
  app.querySelectorAll('.wchip').forEach(c => { c.outerHTML = walletChip(); });
}
// A tap on a pack in the app: Apple's own sheet asks and takes the payment. What was paid for lands through packPaid.
const BUY_SAYS = { pending: 'Waiting for approval', offline: "Can't reach the App Store", failed: "That didn't go through",
  unsaved: 'Paid. Reopen the game to get your pack' };
async function buy(id) { const say = BUY_SAYS[await buyPack(id)]; if (say) { haptic('miss'); toast(say, 2200); } }
// A paid pack, at any moment and on any screen. True once it is in the wallet and saved.
function packPaid(id, tx) {
  const k = grantPack(S.econ, id, tx);
  if (!save()) return false;
  if (k) {
    haptic('perfect');
    if (k.refills) showRefillReward(k.refills); else toast(`+${k.coins.toLocaleString('en-US')} paint drops`, 1600, false, DROP);
    paintShop();
    const out = app.querySelector('.unl.out'); if (out) out.outerHTML = outHtml();
  }
  return true;
}
// The out card's broken brush: a long brush snapped in two, both pieces (and two splinters) inside its own box.
const BROKEN_BIG = `<svg class="brbig" viewBox="0 0 80 80" aria-hidden="true"><g transform="translate(20 0) rotate(38 20 40)">
  <path class="brt" d="M14 23C13 13 16.5 6 20 2c3.5 4 7 11 6 21z"/><rect class="brf" x="13" y="22" width="14" height="11" rx="2"/><path class="brl" d="M13 27.5h14"/>
  <path class="brw" d="M16.5 33h7v15l-1.4 2.2-1.3-1.8-1.4 2.4-1.4-2-1.5 1.6z"/>
  <path class="brw" d="M16.5 56.5l1.5-1.6 1.4 2 1.4-2.4 1.3 1.8 1.4-2.2V73a3.5 3.5 0 0 1-7 0z" transform="translate(3.5 2.5) rotate(16 20 64)"/>
  <path class="brw" d="M12.5 50.5l-3-1.2 1.2 2.6z"/><path class="brw" d="M28 51.5l3.2-.6-1.8 2.4z"/></g></svg>`;
// The out card, opened by a tap on the empty can: the wait for a full set and any stored refills.
function outHtml() {
  const E = S.econ, now = Date.now();
  return `<div class="unl out" role="dialog" aria-label="Out of brushes"><div class="unlcard">
    <p class="unlh">Out of brushes!</p>
    <div class="unlart sm"><div class="unlrays grey"></div><div class="outbr">${BROKEN_BIG}</div></div>
    <p class="outclk">All brushes restored in <b data-clock="full" data-hm>${clockHM(fullIn(E, now))}</b></p>
    ${NATIVE && !E.brushRefills ? '<button class="big pmgo next refill" data-act="shop">Get refills</button>'
      : `<button class="big pmgo next refill" data-act="refillnow"${E.brushRefills ? '' : ' disabled'}>Use a refill</button>`}
    <p class="outhave">${refillsLeft(E.brushRefills)}</p>
    ${canNotify() && prefs.notif == null ? '<button class="big ink pingme" data-act="notifyask">Remind me</button>' : ''}
    <button class="unlnot" data-act="outx">Close</button>
  </div></div>`;
}
// An exhibit not open yet: it is bought with coins (every room but the first paintings, in any order).
let buyX = null;
function buyHtml(x) {
  if (freeDue()) {   // before the free pick: a five-paint Apprentice room is free, the rest wait for it
    const ok = freeRoom(x), cover = paintingOf(x.cover) || x.paintings[0];
    return `<div class="unl buy" role="dialog" aria-label="Open ${x.name}"><div class="unlcard">
    <p class="xinw">${x.when}</p>
    <p class="xinh">${x.name}</p>
    <div class="unlpic">${paintingSvg(cover, [], { cls: 'thumb', label: x.long })}</div>
    <p class="unlsay">${x.paintings.length} ${x.noun}s · ${x.who}</p>
    ${peekRow(x)}
    ${ok ? `<button class="big pmgo next" data-act="freepick" data-v="${x.id}">Open free</button>` : `<p class="unlsay">Pick your free exhibit first.</p><button class="big pmgo next" data-act="freeopen">See free exhibits</button>`}
    <button class="unlnot" data-act="buyno">Not now</button>
  </div></div>`;
  }
  const can = S.econ.coins >= ECON.exhibit, cover = paintingOf(x.cover) || x.paintings[0];
  return `<div class="unl buy" role="dialog" aria-label="Open ${x.name}"><div class="unlcard">
    <p class="xinw">${x.when}</p>
    <p class="xinh">${x.name}</p>
    <div class="unlpic">${paintingSvg(cover, [], { cls: 'thumb', label: x.long })}</div>
    <p class="unlsay">${x.paintings.length} ${x.noun}s · ${x.who}</p>
    ${peekRow(x)}
    <button class="big pmgo next" data-act="buyx">Open · ${coins(ECON.exhibit)}</button>
    <p class="outhave">${can ? `You have ${coins(S.econ.coins)}` : `You have ${coins(S.econ.coins)} · need ${ECON.exhibit}`}</p>
    <button class="unlnot" data-act="buyno">Not now</button>
  </div></div>`;
}
// The first real exhibit is free: after a few starter paintings the player picks any one of them from a scrolling list (Jared's ask).
const freeLater = () => !!(S && S.pt.freeLater);     // "Later": the list stays put away, a banner in the gallery brings it back
let tourFree = false;                                  // the free list open over the hall, on the first walk
// The free pick: only the easiest rooms, the Apprentice ones (Jared: "only the ones rated novice") with five paints,
// as many as the first paintings have ("stick with five paints only").
const FREE_PAINTS = 5;
const freeRoom = x => !x.first && exLevel(x) === 0 && x.keys.length <= FREE_PAINTS;
const freeChoices = () => exhibitsByLevel(EXHIBITS.filter(freeRoom));
function freeDue() {
  if (!S || S.pt.freeRoom || unlockAll() || !museumOn() || !freeChoices().length) return false;
  if (EXHIBITS_ALL.some(x => !x.first && S.econ.open[x.id])) return false;       // already has a room of their own
  return starters().length >= MUSEUM_AFTER;
}
function freeHtml() {
  const card = x => { const cover = paintingOf(x.cover) || x.paintings[0];
    return `<button class="frpick" data-act="freepick" data-v="${x.id}"><span class="frart">${paintingSvg(cover, cover.colors.map(c => c.c), { cls: 'thumb', label: x.long })}</span><span class="frtxt"><b>${x.name}</b><small>${x.who}</small></span></button>`; };
  return `<div class="unl free" role="dialog" aria-label="Pick a free exhibit"><div class="unlcard">
    <p class="xinh">Pick an exhibit</p>
    <p class="unlsay">Your first one is free.</p>
    <div class="frlist scroll">${freeChoices().map(card).join('')}</div>
    <button class="unlnot" data-act="freelater">Later</button>
  </div></div>`;
}
const freeBanner = () => `<button class="frban" data-act="freeopen"><b>Pick a free exhibit</b></button>`;
// The museum comes after two starter paintings. The first offers a preview in the Gallery; after the second, the
// player hangs both paintings (tour 'hang') and enters the hall. Then a
// first walk (S.pt.tour): to their room ('walk'), time to look ('seen'), to the roped arch ('soon'), then open it
// ('new') and go to the exhibit page ('done'). A save from before skips the tour.
const starters = () => PAINTINGS.filter(p => S.pt.done[p.id]);
const museumOn = () => unlockAll() || (!!S.pt.tour && S.pt.tour !== 'hang');
const museumPreview = () => !S.pt.tour && !unlockAll() && starters().length === MUSEUM_AFTER - 1;
const TOUR_WALK = ['walk', 'seen', 'soon', 'new'];
let tourBuild = false;       // keep the roped arch in the 3D plan until the sign and rope have cleared
const touring = () => TOUR_WALK.includes(S.pt.tour);
function museumHtml(anim) {
  const first = starters();
  return `<div class="unl hgift tourintro${anim ? ' late' : ''}" role="dialog" aria-label="Your museum"><div class="unlcard">
    <p class="unlh">Look at these!</p>
    <div class="tourpics">${first.map(p => `<span class="tourpic">${paintingSvg(p, S.pt.done[p.id].cols, { cls: 'thumb', label: p.name })}</span>`).join('')}</div>
    <p class="unlsay">They belong in a museum.</p>
    <button class="big pmgo next" data-act="hangintro">Hang them ›</button>
  </div></div>`;
}
// In their own room the player looks round first: the next step comes after a few seconds, or once a painting
// has been looked at close up and put down (Jared: "let them look around a little").
const SEEN_MS = 7000;
let seenTimer = 0, seenLook = false;
function seenWait() { if (!seenTimer) seenTimer = setTimeout(tourSoon, SEEN_MS); }
function tourSoon() {
  clearTimeout(seenTimer); seenTimer = 0; seenLook = false;
  if (S.pt.tour !== 'seen') return;
  if (!freeDue()) return;
  S.pt.tour = 'soon'; touch(); haptic('good');
  if (S.screen === 'hall' && !cur) render();
}
// The bubble over the hall on the first walk: where to go next, and the step that takes the player on.
function tourHtml() {
  const t = S.pt.tour, flat = !h3On();
  const b = (h, small, btn) => `<div class="tourb" role="status"><p>${h}</p>${small ? `<small>${small}</small>` : ''}${btn || ''}</div>`;
  if (t === 'walk' && !flat) return b('Tap the arrow');
  if (t === 'seen' && !flat) { seenWait(); return b('Your paintings are up', 'Have a look around.'); }
  if (t === 'soon' && !flat) return tourFree ? '' : b('Pick a new exhibit', 'Tap the arrow');
  if (t === 'walk' || t === 'seen' || t === 'soon') return b(t === 'seen' ? 'Nice!' : 'Your paintings are up', 'Now open a new exhibit.', '<button class="big pmgo next" data-act="tourpick">Pick your next exhibit</button>');
  return '';
}
// what a room holds, before buying: a few of its pictures as bare line drawings
const peekRow = x => `<div class="buypeek">${x.paintings.slice(0, 4).map(p => paintingSvg(p, [], { cls: 'thumb', label: p.name })).join('')}</div>`;

// The out card shows over a round waiting for its mix (none over a result, a new paint's moment or the Gallery's).
// Two-step mixing (the default; one step only from the debug tools): the squirts already given their first mix (r.pre; 0 none yet), and their color.
const floorOf = r => Math.max(preOf(r), (r && r.lock) || 0);   // what Undo and Clear leave: the paint already mixed, the daily's locked splashes
const preOf = r => (r && r.pre > 0 && r.pre <= r.seq.length ? r.pre : 0);
const preColor = r => paintMix(counts(r.seq.slice(0, preOf(r))));
const mixesOf = () => (prefs.one ? 1 : prefs.mixes > 2 ? prefs.mixes : remote.twoStep !== false ? 2 : 1);   // presses of Mix a color gets, the last one scored (3 and 4: a test, Jared 2026-12-22)
const triesOf = r => (preOf(r) || oldOf(r) ? r.tn || 1 : 0);   // the presses already used on this color
// Starting over (Jared, 2027-01-02): with only mixed paint in the bowl, Clear empties it, so the next try can be a whole new mix.
// r.old: the squirts of the mix cleared away. Its color stays beside the target, and Undo on the empty bowl brings it back.
const oldOf = r => (r && !preOf(r) && Array.isArray(r.old) && r.old.length ? r.old : null);
const shownColor = r => (preOf(r) ? preColor(r) : oldOf(r) ? paintMix(counts(r.old)) : null);   // the last try's color, beside the target
// Another press may show its color without scoring: one to spare and fresh paint (a full bowl too: it can be cleared).
const canTry = r => triesOf(r) < mixesOf() - 1 && r.seq.length > preOf(r);
const twoOn = () => mixesOf() > 1;   // two-step mixing is the default; the admin site can switch it off for everyone, the debug tools on one phone
const outNow = r => !!r && !r.res && !r.gift && !canMix(S.econ, Date.now());

// The table: the target on a paint chip at the left, the bowl at the right with a measure mark for every squirt it holds.
// After a mix: the squirts drop in, swirl into one color, the bowl slides to the chip and dabs the mix beside the target.
// secret: a painting's table, where the recipe is never shown (Jared: the % alone, so a painting can't be learnt and replayed to 100%).
// The mix is a puddle on the palette.
// big: Endless's table, the puddle alone and larger; its target is the swatch above the palette (targetHtml).
function table(r, anim, justAdded, secret = false, trial = false, big = false) {
  // Two-step mixing: the squirts already mixed lie in the bowl as one color (base), the ones added after it on top.
  const pool = (cls, fill) => `<path class="${cls}" d="${PUD}" fill="${fill}"/>`;
  const res = r.res, pre = res ? res.pre || 0 : preOf(r), base = pre ? (res ? res.preC : preColor(r)) : null, shown = res ? null : shownColor(r);
  const all = res ? (pre ? res.add : seqOf(res.m)) : r.seq, n = res ? paintSum(res.m) : r.seq.length, cap = r.cap;
  // pp (Duet mode's repeat mixing): the squirts mixed by the try before this one stay as one color under the new ones.
  const pp = trial && !res ? Math.min(r.pp || 0, pre) : 0, under = pp ? paintMix(counts(r.seq.slice(0, pp))) : null;
  const seq = res ? all : trial ? r.seq.slice(pp, pre) : r.seq.slice(pre), sn = seq.length, off = res ? 0 : trial ? pp : pre;
  const mixed = res ? res.c : null;
  // justAdded: true, the last splash is new; a number, the one at that place (a daily hint's, among the locked ones)
  const ja = res || justAdded === false || justAdded == null ? -1 : justAdded === true ? n - 1 : justAdded;
  // Each used mark is filled with the paint that went in at that squirt (an ink ring, so white still shows on the rim).
  const used = !res ? r.seq : r.seq && r.seq.length === n ? r.seq : seqOf(res.m);
  const marks = Array.from({ length: cap }, (_, i) => { const ang = Math.PI * (0.5 + (i - (cap - 1) / 2) * (cap > 6 ? 0.17 : 0.2)), x = BOWL.x + Math.cos(ang) * 43, y = BOWL.y + Math.sin(ang) * 43, k = i < n ? used[i] : null; return `<circle class="pmmk${i < n ? ' on' : ''}${i < (r.lock || 0) ? ' lk' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.9"${k && PM_PAINT[k] ? ` style="fill:${rgb(PM_PAINT[k].c)}"` : ''}/>`; }).join('');
  const blobs = (base && !trial || under ? pool('pmbase', rgb(under || base)) + strokes(false) : '') + seq.map((k, i) => { const [x, y, rr] = slot(i, sn); return `<circle class="pmblob${anim ? ' late' : ''}${i + off === ja ? ' nw' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${rgb(PM_PAINT[k].c)}"${anim ? ` style="--t:${i * PMT.drop}ms"` : ''}/>`; }).join('');
  // the daily's locked splashes, while they still lie unmixed: a padlock on each
  const locks = res || trial ? '' : seq.map((k, i) => { if (i + off >= (r.lock || 0)) return ''; const [x, y] = slot(i, sn), c = PM_PAINT[k].c; return `<g class="pmlock${i + off === ja ? ' nw' : ''}" transform="translate(${(x - 5).toFixed(1)} ${(y - 6).toFixed(1)}) scale(.42)" style="--lk:${lum(c) < 125 ? '#fff8e8' : 'var(--ink)'}"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3"/><rect x="5" y="11" width="14" height="10" rx="2.5"/></g>`; }).join('');
  // the newest blob's flecks: little drops of its paint splashing out as it lands
  const ni = trial ? -1 : ja - off, nk = ni >= 0 && ni < sn ? seq[ni] : null, nx = nk ? slot(ni, sn) : null;
  const flecks = nk ? [0, 1, 2, 3, 4].map(j => `<circle class="pmspl" cx="${nx[0].toFixed(1)}" cy="${nx[1].toFixed(1)}" r="${(2.4 - (j % 2) * 0.8).toFixed(1)}" fill="${rgb(PM_PAINT[nk].c)}" style="--a:${j * 72 + 20}deg;--r:${(nx[2] + 6 + (j % 3) * 2).toFixed(1)}px"/>`).join('') : '';
  const fin = res ? pool(`pmfin${anim ? ' go' : ''}`, rgb(mixed)) + strokes(anim) : trial ? pool('pmfin go', rgb(base)) + strokes(true) : '';
  // A previous mix swirls as one color. Only fresh drops still have their pot colors.
  const pooled = trial ? under : base;
  const colors = pooled ? [rgb(pooled)] : [];
  if (anim || trial) for (const k of seq) colors.push(rgb(PM_PAINT[k].c));
  const arms = [...new Set(colors)];
  const arm = `M${BOWL.x} ${BOWL.y}m0-5a5 5 0 0 1 5 5a10 10 0 0 1-10 10a16 16 0 0 1-16-16a23 23 0 0 1 23-23a30 30 0 0 1 30 30`;
  const swirl = anim || trial ? `<g class="pmswl" clip-path="url(#pmwellc)"><g class="pmarms">${arms.map((color, i) => `<path d="${arm}" stroke="${color}" transform="rotate(${Math.round(360 * i / arms.length)} ${BOWL.x} ${BOWL.y})"/>`).join('')}</g></g>` : '';
  // Under the paint: the hollow carved in the palette (it stays when the paint slides to the card). A stirred puddle keeps inside its outline.
  const well = hollow(), stirred = anim || trial;
  const bowl = `<g class="pmbowl${res ? (anim ? ' go' : ' at') : ''}"${trial ? ` style="--tm:${PMT.pre}ms;--tw:${PMT.swirl}ms"` : ''}><g class="pmblobs${res ? (anim ? ' go' : ' gone') : trial ? ' go' : ''}">${stirred ? `<g clip-path="url(#pmwellc)">${blobs}</g>` : blobs}${locks}${flecks}</g>${swirl}${fin}${marks}</g>`;
  const top = CHIP.h - CHIP.strip, cy0 = CHIP.y + CHIP.strip, R = CHIP.rx;   // MATCH along the card's top, the color under it (Jared, 2026-12-22)
  const dab = res ? `<g clip-path="url(#pmclip)"><circle class="pmdab${anim ? ' go' : ''}" cx="${CHIP.x + CHIP.w - 17}" cy="${cy0 + top / 2}" r="25" fill="${rgb(mixed)}"/></g>`
    : shown ? `<g clip-path="url(#pmclip)"><circle class="pmdab${trial ? ' go trial' : ''}" cx="${CHIP.x + CHIP.w - 17}" cy="${cy0 + top / 2}" r="25" fill="${rgb(shown)}"${trial ? ` style="--ts:${PMT.pre + PMT.swirl}ms"` : ''}/></g>` : '';
  const chip = `<g class="pmchip"><rect class="pmoff" x="${CHIP.x + 3}" y="${CHIP.y + 3}" width="${CHIP.w}" height="${CHIP.h}" rx="${R}"/><rect class="pmcard" x="${CHIP.x}" y="${CHIP.y}" width="${CHIP.w}" height="${CHIP.h}" rx="${R}"/><rect x="${CHIP.x}" y="${cy0}" width="${CHIP.w}" height="${top}" fill="${rgb(r.target.c)}" clip-path="url(#pmclip)"/>${dab}<path class="pmstrip" d="M${CHIP.x} ${cy0}h${CHIP.w}"/><rect class="pmcard ol" x="${CHIP.x}" y="${CHIP.y}" width="${CHIP.w}" height="${CHIP.h}" rx="${R}"/><text class="pmlab2${res && !secret ? (anim ? ' out' : ' gone') : ''}"${res && anim && !secret ? ` style="--t:${Math.round(times(res.m).say)}ms"` : ''} x="${CHIP.x + CHIP.w / 2}" y="${cy0 - 8}" text-anchor="middle">MATCH</text>${res && !secret ? chipRecipe(r, anim) : ''}</g>`;
  const defs = `<defs><clipPath id="pmclip"><path d="M${CHIP.x} ${cy0}h${CHIP.w}v${top - R}a${R} ${R} 0 0 1-${R} ${R}h-${CHIP.w - 2 * R}a${R} ${R} 0 0 1-${R}-${R}z"/></clipPath><clipPath id="pmwellc"><path d="${PUD}"/></clipPath></defs>`;
  if (big) return `<svg class="pmsvg pud solo" viewBox="98 13 98 98" role="img" aria-label="The mix">${defs}${well}${bowl}</svg>`;
  return `<svg class="pmsvg pud" viewBox="0 0 200 124" role="img" aria-label="The color to match, and the mix">${defs}${well}${chip}${bowl}</svg>`;
}

// Endless's target, where a painting would hang (Jared, 2026-12-22): the color as large as the room allows. The mix is
// carried up from the palette onto its right side to compare (flyDab), and the strip over it turns from MATCH to the recipe once the result is said.
function targetHtml(r, anim, trial, secret = false) {   // secret: MATCH stays, no recipe (Duet)
  const res = r.res, c = res ? res.c : shownColor(r), go = anim || trial;
  const dab = c ? `<svg class="tgdab${go ? ' go' : ''}" viewBox="100 16 94 92"${trial ? ` style="--tc:${PMT.pre + PMT.swirl}ms;--tl:${PMT.slide}ms"` : ''} aria-hidden="true"><path d="${PUD}" fill="${rgb(c)}"/>${go ? strokes(false) : ''}</svg>` : '';
  const t = res && anim ? ` style="--t:${Math.round(times(res.m).say)}ms"` : '';
  const dots = res && !secret ? `<span class="tgrec${anim ? ' late' : ''}"${t} role="img" aria-label="Recipe">${seqOf(r.target.m, r.keys || PM_ALL).map(k => `<i style="background:${rgb(PM_PAINT[k].c)}"></i>`).join('')}</span>` : '';
  return `<div class="tgt${c && go ? ' fly' : ''}"><div class="tgs"><b class="tglab${res && !secret ? (anim ? ' out' : ' gone') : ''}"${t}>MATCH</b>${dots}</div><div class="tgc" role="img" aria-label="The color to match" style="background:${rgb(r.target.c)}">${dab}</div></div>`;
}

// The mix leaves its hollow for the target: the dab on the card starts out exactly over the puddle, at the puddle's size (CSS pmfly2).
function flyDab(root) {
  const el = root.querySelector('.tgdab.go'), pool = root.querySelector('.pmsvg.solo');
  if (!el || !pool) return;
  el.style.animation = 'none';
  const a = pool.getBoundingClientRect(), b = el.getBoundingClientRect(), v = pool.viewBox.baseVal, w = el.viewBox.baseVal, k = a.width / v.width;
  el.style.setProperty('--fx', `${(a.left + (BOWL.x - v.x) * k - b.left - b.width / 2).toFixed(1)}px`);
  el.style.setProperty('--fy', `${(a.top + (BOWL.y - v.y) * k - b.top - b.height / 2).toFixed(1)}px`);
  el.style.setProperty('--fs', (k * w.width / b.width).toFixed(3));
  el.style.animation = '';
}

// The knife's marks in a worked puddle, and its lit edge, which keeps a brown mix apart from the wood.
const strokes = go => `<path class="pstk edge${go ? ' go' : ''}" d="${PUD}"/><path class="pstk${go ? ' go' : ''}" d="M117 58c5-6 8-13 18-19M134 83c13 4 26-3 35-14M141 93c9 1 16-2 22-7"/>`;

// After a mix the match card's strip shows the target's recipe, a dot a squirt, in place of MATCH.
function chipRecipe(r, anim) {
  const seq = seqOf(r.target.m, r.keys || PM_ALL), n = seq.length, rr = n <= 5 ? 4.6 : n <= 7 ? 4 : 3.5, gap = rr * 2 + (n <= 6 ? 3 : 2);
  const x0 = CHIP.x + CHIP.w / 2 - (gap * (n - 1)) / 2, y = CHIP.y + CHIP.strip / 2, t = anim ? times(r.res.m).say : 0;
  return `<g class="pmrec${anim ? ' late' : ''}" style="--t:${Math.round(t)}ms" aria-label="Recipe">${seq.map((k, i) => `<circle cx="${(x0 + i * gap).toFixed(1)}" cy="${y}" r="${rr}" fill="${rgb(PM_PAINT[k].c)}"/>`).join('')}</g>`;
}

// ── Screens ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// The home screen's paints on the palette and the printer's color bar under the wordmark.
const HOME_WM = WORDMARK.replace('viewBox="0 0 1000 571"', 'viewBox="109 100 800 395"');   // cut to its letters: home's label has margins of its own
const INK = ['r', 'y', 'b', 'w', 'k'];                                    // the game's own paints
const INK_NAME = { r: 'Red', y: 'Yellow', b: 'Blue', w: 'White', k: 'Black' };
const CBAR = ['#e2452b', '#ef8a24', '#f6bf1c', '#3f8f5a', '#2a56c6', '#1c2a4a'];
// The Easter egg: a tap on a paint repaints PER, the next tap FECT, and so on in turn; PALETTE's ends follow and its middle
// letters take the two mixed as paints mix. Red to yellow again whenever the home screen is drawn.
let egg = { n: 0, a: 'r', b: 'y' };
function eggTap(k) {
  if (!INK.includes(k)) return;
  if (egg.n % 2 === 0) egg.a = k; else egg.b = k;
  egg.n++;
  // mixed by the game's own mix (mix.js paintMix), as 3:1, 1:1 and 1:3 squirts: what the bowl would show
  const A = PM_PAINT[egg.a].c, B = PM_PAINT[egg.b].c;
  const at = (x, y) => { const m = {}; m[egg.a] = x; m[egg.b] = (m[egg.b] || 0) + y; return rgb(paintMix(m)); };
  const m = [at(3, 1), at(1, 1), at(1, 3)];
  const el = app.querySelector('.home'); if (!el) return;
  const s = el.style; s.setProperty('--pa', rgb(A)); s.setProperty('--pb', rgb(B)); s.setProperty('--m1', m[0]); s.setProperty('--m2', m[1]); s.setProperty('--m3', m[2]);
}

// Paintings open at this Endless level (and stay open: a level is never lost). New: open and not tried yet.
const PT_LEVEL = 6;
const ptLocked = () => !unlockAll() && level() < PT_LEVEL;                // debug mode can open it early
const ptNew = () => !S.pt.colors && !S.pt.finished;
const GEAR_BTN = `<button class="back gear" data-act="settings" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/><circle cx="12" cy="12" r="6.4"/></svg></button>`;

// The same gear at the right end of every other screen's top bar (Jared, 2026-12-14: Settings from anywhere).
const GEAR_TOP = GEAR_BTN.replace('class="back gear"', 'class="back gear tgear"');
// The player's level, in every top bar (Jared, 2026-12-15: it is the player's level, not Endless's): "Lv N" over its bar.
// xp the points shown; from, plus, up as lvPips takes them, so a result landing fills the bar here.
function lvBadge(xp = S.xp, from = null, plus = 0, up = false) {
  const lv = levelAt(xp).lv;
  return `<div class="lvb" aria-label="Level ${lv}"><b><small>Lv</small>${lv}</b>${lvPips(xp, from, plus, up)}</div>`;
}
// The one top bar every screen wears (Jared, 2026-12-15): Back (none on home), the screen's name, then the level, the
// wallet, any buttons of the screen's own (extra) and Settings. o.lv: lvBadge's arguments; o.wallet: the chip as drawn;
// o.gear false on Settings itself, its room kept so nothing moves.
function topBar(o = {}) {
  // o.below: the title and its line go under the bar, over the screen's list (Gallery, an exhibit: Jared, 2026-12-16).
  const lv = o.lv || [], back = o.back === undefined ? '' : o.back;
  const words = `${o.title ? `<b>${o.title}</b>` : ''}${o.sub ? `<small>${o.sub}</small>` : ''}`;
  return `<div class="top${back ? '' : ' noback'}">${back}<div class="lvl">${o.below ? '' : words}</div>`
    + `<div class="tright">${lvBadge(...lv)}${o.wallet || walletChip()}${o.extra || ''}${o.gear === false ? '<span class="tgear tgap"></span>' : GEAR_TOP}</div></div>`
    + (o.below && words ? `<div class="phead">${words}</div>` : '');
}
// ── Settings (the gear on the home screen, and at the right of every top bar) ─────────────────────────────────────────────────────────────────────────────
// Each switch is a row: its name, a toggle. Brush alerts only in the app (the web has no local notifications).
let notifDenied = false, setFrom = null;          // setFrom: the screen Settings was opened from (its Back goes there)
function settingsHtml() {
  const row = (k, name, on, note = '') => `<button class="setrow" data-act="pref" data-v="${k}" role="switch" aria-checked="${on}"><span><b>${name}</b>${note ? `<small>${note}</small>` : ''}</span><i class="tog${on ? ' on' : ''}"></i></button>`;
  return `<div class="scr settings scroll">${topBar({ back: backBtn('setback'), title: 'Settings', gear: false })}
    <div class="setlist">
      ${row('sfx', 'Sound', prefs.sfx)}
      ${row('music', 'Music', prefs.music)}
      ${row('vib', 'Vibration', prefs.vib)}
      ${canNotify() ? row('notif', 'Brush alerts', !!prefs.notif, notifDenied ? 'Turn on notifications for Perfect Palette in iPhone Settings' : 'A note when all your brushes are back') : ''}
      ${gcOn() ? '<button class="setrow" data-act="gamecenter"><span><b>Game Center</b><small>Achievements and longest streak</small></span><i class="setgo">›</i></button>' : ''}
    ${remote.debugRow === false || !debugAllowed() ? '' : `<button class="setrow" data-act="debug"><span><b>Debug tools</b><small>For testing. Changes your real game</small></span><i class="setgo">›</i></button>`}
    </div>
    <button class="aboutbtn" data-act="about">About</button>
    <p class="build">Build ${BUILD}</p>
  </div>`;
}
// About (a small button at the foot of Settings: Jared, 2026-12-22): the music credits its licenses ask for.
let about = false;
// Apple asks for the privacy policy inside the app too (guideline 5.1.1): About links it and the support page. In the
// app they open in Safari.
function aboutHtml() {
  const free = [...CALM, ...SONGS.filter(g => g.lic === 'CC0')].map(g => `${g.name} by ${g.by}`).join(', ');
  const macLeod = SONGS.filter(g => g.lic === 'CC BY 4.0').map(g => g.name).join(', ');
  return `<div class="unl about" role="dialog" aria-label="About"><div class="unlcard scroll">
    <button class="shopx" data-act="aboutx" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="xinw">Music</p>
    <p>${free}. From OpenGameArt (CC0).</p>
    <p>${macLeod}. Recordings by Kevin MacLeod (incompetech.com), licensed under Creative Commons Attribution 4.0 (creativecommons.org/licenses/by/4.0). Previews are excerpts. Some tracks have adjusted levels or shortened silence.</p>
    <p class="ablinks"><a href="${SITE}privacy.html" target="_blank" rel="noopener">Privacy</a><a href="${SITE}support.html" target="_blank" rel="noopener">Support</a></p>
  </div></div>`;
}
function openAbout() { if (about || S.screen !== 'settings') return; about = true; haptic('tap'); app.insertAdjacentHTML('beforeend', aboutHtml()); }
function closeAbout() { if (!about) return; about = false; haptic('tap'); app.querySelector('.unl.about')?.remove(); }
// ── Songs: which plays where ─────────────────────────────────────────────────────────────────────────────────────────
// S.tunes: { main: the hall's song, [exhibit id]: that room's song }. Songs play only in the gallery hall (Jared,
// 2026-12-12): its lobby plays `main`, a room its own or else `main`. Everywhere else the calm tracks shuffle (CALM).
// A wing can have its own song ('hall:north'): its rooms without one play it, and it plays the great hall's without one.
const hallTune = h => (h === 'main' ? 'main' : 'hall:' + h);
const tuneUp = spot => (spot === 'main' || spot.startsWith('hall:') ? 'main' : hallTune(hallOfRoom(S.hall, spot)));     // where a spot's song comes from when it has none
const songAt = spot => { for (let k = spot, i = 0; i < 3; i++, k = tuneUp(k)) { if (ownsSong(S.econ, S.tunes[k])) return S.tunes[k]; if (k === 'main') break; } return DEFAULT_SONG; };
const tuneKey = x => (x.hall ? hallTune(x.area || 'main') : x.id);
const tuneSpot = () => (S.screen === 'hall' ? curRoom || hallTune(curArea) : null);
function musicTune() { const at = tuneSpot(); musicSong(at ? songOf(songAt(at)).file : null); }
// A room or wing can use the song from its parent hall, or choose its own.
function curMusicHtml(x) {
  const key = tuneKey(x), top = key === 'main', set = S.tunes[key];
  const now = top ? songAt(key) : ownsSong(S.econ, set) ? set : '';
  const use = id => now === id ? '<button class="sown cuon" disabled>✓ In use</button>'
    : `<button class="sown cuplay" data-act="curtune" data-v="${id}">Use</button>`;
  // The equipped song leads the catalog. Listening to a preview leaves the order alone.
  const rows = SONGS.slice().sort((a, b) => Number(b.id === now) - Number(a.id === now)).map(g => {
    const on = pvId === g.id;
    const btn = ownsSong(S.econ, g.id) ? use(g.id)
      : `<button class="sbuy" data-act="songbuy" data-v="${g.id}">${coins(g.price)}</button>`;
    return `<div class="ssong${on ? ' on' : ''}" data-song="${g.id}"><button class="spv" data-act="songpv" data-v="${g.id}" aria-label="${on ? 'Stop' : 'Listen to'} ${g.name}">${on ? STOP_IC : PLAY_IC}</button>
      <span class="ssn"><b>${g.name}</b><small>${g.by}</small></span>${btn}</div>`;
  });
  if (!top) {
    const parent = tuneUp(key);
    const [, name] = HALLS.find(([id]) => id === (parent === 'main' ? parent : parent.slice(5)));
    const inherited = `<div class="ssong cuinherit"><span class="ssn"><b>Same as the ${name.toLowerCase()}</b><small>${songOf(songAt(parent)).name}</small></span>${use('')}</div>`;
    rows.splice(now ? 1 : 0, 0, inherited);
  }
  return `<div class="ssongs cumusic">${rows.join('')}</div>`;
}
function curTune(id) {
  if (!cur) return;
  const spot = tuneKey(cur.x);
  if (id && !ownsSong(S.econ, id)) return;
  if (id) S.tunes[spot] = id; else delete S.tunes[spot];
  save(); haptic('tap'); musicTune(); paintCur();
}
// The shop's songs: each with its 15-second preview (its fullest stretch) and its price, or "Yours" once bought.
let pvId = null;
const PLAY_IC = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="#1c2a4a"/></svg>`, STOP_IC = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="#1c2a4a"/></svg>`;
function songPv(id) {
  const g = songOf(id); if (!g) return;
  if (pvId === id) { pvStop(); return; }
  pvId = id; markPv(); haptic('tap');
  previewPlay(g.preview, () => { if (pvId === id) { pvId = null; markPv(); } });
}
function pvStop() { if (!pvId) return; pvId = null; previewStop(); markPv(); }
function markPv() {
  app.querySelectorAll('.ssong[data-song]').forEach(r => {
    const on = r.dataset.song === pvId, b = r.querySelector('.spv'), g = songOf(r.dataset.song);
    r.classList.toggle('on', on); b.innerHTML = on ? STOP_IC : PLAY_IC; b.setAttribute('aria-label', `${on ? 'Stop' : 'Listen to'} ${g.name}`);
  });
}
function songBuy(id) {
  const g = songOf(id); if (!g || ownsSong(S.econ, id)) return;
  confirmBuy({ title: `Buy “${g.name}”?`, sub: 'Yours to play in your museum or any of its rooms.', cost: g.price, run: () => {
    if (!pay(g.price)) return;
    S.econ.songs[id] = true;
    if (cur) S.tunes[tuneKey(cur.x)] = id;
    save(); musicTune(); paintCur(); toast(cur && tuneKey(cur.x) !== 'main' ? `Now playing in ${cur.x.name}` : 'Now playing in your museum', 2200);
  } });
}
async function setNotif(on) {
  if (!on) { setPref('notif', false); refillAlert(); render(); return; }
  const ok = (await notifyAllowed()) || (await askNotify());
  notifDenied = !ok; setPref('notif', ok); refillAlert(); render();
}
// The refill alert follows the brushes: set for when all are back while some are out, gone when they are full.
function refillAlert() {
  if (!canNotify()) return;
  const E = S.econ, now = Date.now(); tick(E, now);
  scheduleRefill(E.unlimited || hasGrace(E, now) || E.b >= ECON.max ? null : fullIn(E, now));
}

// Endless's mix number (Jared, 2026-12-16): the mix being played, counted over every Endless mix ever, so it climbs for
// good (thousands, with a comma). On the home screen it is the next mix's.
const mixNo = n => `Mix #${n.toLocaleString('en-US')}`;
// Home (Jared, 2026-12-23): the daily color on top for everyone, then the museum, then Endless. Once the day's color is
// matched its card goes, what was under it moves up, and the daily stands last as a done row until the next one at midnight.
// Off since 2027-01-02 (Jared: "Don’t show the daily inside perfect palette"): the daily is its own site, Kroma Mix
// (daily/). Nothing in the game leads to it, and home is as it was once the day's color was done. A save's record is kept.
const DAILY = false;
const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const BLOB = 'M60 8c22-6 44 8 48 30 3 14-3 20 2 34 4 14-8 32-26 34-12 2-18-4-30 2-16 8-38-2-44-20-4-14 4-20 0-34C5 34 24 12 60 8z';
const FRAME_ICON = '<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M4 4h40v32H4zM10 10h28v20H10zM10 27l8-9 7 7 5-4 8 7"/></svg>';
const POTS = `<i class="hpots" aria-hidden="true">${['r', 'y', 'b'].map(k => `<u style="background:${rgb(PM_PAINT[k].c)}"></u>`).join('')}</i>`;
// The visitors' drops wait in a jar on the museum's banner (in place of a pop-up at every opening); a tap on it collects them.
const JAR = '<svg viewBox="0 0 62 72" aria-hidden="true"><path d="M11 16h38v6c5 3 7 7 7 13v23a9 9 0 0 1-9 9H13a9 9 0 0 1-9-9V35c0-6 2-10 7-13z" fill="#1c2a4a" transform="translate(3 3)"/><path d="M11 16h38v6c5 3 7 7 7 13v23a9 9 0 0 1-9 9H13a9 9 0 0 1-9-9V35c0-6 2-10 7-13z" fill="#dcebf0"/><path d="M4 42q13-6 26 0t26 0v16a9 9 0 0 1-9 9H13a9 9 0 0 1-9-9z" fill="#2a8fd8"/><path d="M12 32v22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/><rect x="8" y="9" width="44" height="9" rx="3" fill="#8f5a36"/><rect x="21" y="11.5" width="18" height="3.6" rx="1.8" fill="#3a2414"/></svg>';
const museumOpen = () => museumOn() && hallAny(S.pt.done);
function jarHtml() {
  const n = museumOpen() ? hallDue(S.hall, S.pt.done, Date.now()).drops : 0;
  return n < 1 ? '' : `<button class="hjar" data-act="halljar" aria-label="Your visitors left ${n} paint drop${n === 1 ? '' : 's'}: collect">${JAR}<b>+${n}</b></button>`;
}
function dayCard(D) {
  const n = D.tries.length, c = rgb(D.r.target.c);
  return `<button class="hday${n || S.rounds ? '' : ' first'}" data-act="daily"><svg class="hblob" viewBox="0 0 120 120" aria-hidden="true"><path d="${BLOB}" fill="#1c2a4a" transform="translate(4 4)"/><path d="${BLOB}" fill="${c}"/><path d="M32 34c6-9 14-12 22-13"/></svg>
    <span><small>${dayName(D.n)}</small><b>Today’s color</b><em>${n ? `${triesWord(n)} so far` : 'Same color for everyone'}</em><i class="hgo">${n ? 'Keep going' : 'Play'}</i></span></button>`;
}
// The jar, put right in place: a redraw would replay the screen's entrance.
function jarSync() {
  const box = app.querySelector('.hmus'); if (!box) return;
  box.querySelector('.hjar')?.remove(); box.insertAdjacentHTML('beforeend', jarHtml());
}
// Collected: the +N flies up to the wallet, whose count changes as it lands.
function jarPour(el) {
  const jar = el.closest('.hjar'), from = jar.querySelector('b'), chip = app.querySelector('.wchip'), to = chip && chip.querySelector('.wcc b');
  const land = () => { if (chip && chip.isConnected) chip.outerHTML = walletChip(); };
  if (!to || matchMedia('(prefers-reduced-motion: reduce)').matches) { jar.remove(); land(); return; }
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), fly = document.createElement('b');
  fly.className = 'hjfly'; fly.textContent = from.textContent; fly.style.cssText = `left:${a.left}px;top:${a.top}px`; document.body.append(fly); jar.remove();
  const end = () => { fly.remove(); land(); };
  fly.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(.7)`, opacity: .9 }], { duration: 520, easing: 'cubic-bezier(.4, 0, .3, 1)' }).finished.then(end, end);
}
const dayDone = D => `<div class="hdone"><button class="hdsee" data-act="daily"><i class="hdot" style="background:${rgb(D.r.target.c)}">${TICK}</i><span><b>Daily</b><small>Solved in ${triesWord(D.tries.length)}</small></span></button><button class="hdshare" data-act="share">Share</button></div>`;
function homeHtml() {
  const started = S.rounds > 0, sub = started ? mixNo(S.rounds + 1) : '';
  // Gallery's subtext: the paintings finished so far (Jared, 2026-12-16), none said before the first.
  const pdone = [].concat(...EXHIBITS.map(x => x.paintings)).filter(p => S.pt.done[p.id]).length;
  const count = pdone ? `${pdone.toLocaleString('en-US')} completed` : '', isNew = ptNew() ? '<i class="pmnew">New</i>' : '';
  egg = { n: 0, a: 'r', b: 'y' };
  const D = DAILY ? dailyRound() : null, done = !D || !!D.r.res, museum = museumOpen();
  const row = `<button class="mode alt practice hrow" data-act="play">${POTS}<span><b>Endless</b><small>${sub || 'Mix colors as long as you like'}</small></span></button>`;
  const modes = ptLocked()
    ? `${done ? `<button class="mode main" data-act="play"><b>Endless</b>${sub ? `<small>${sub}</small>` : ''}</button>` : row}
      <button class="hlock" data-act="gallery" aria-label="Paintings: opens at level ${PT_LEVEL}">${FRAME_ICON}<span><b>Paintings</b><small>Opens at level ${PT_LEVEL}</small></span></button>`
    : museum
      ? `<div class="hmus">${bannerHtml(S.pt.done, false, true)}${jarHtml()}</div>
      <div class="mrow"><button class="mode alt practice" data-act="gallery"><b>Paintings</b>${count ? `<small>${count}</small>` : ''}${isNew}</button><button class="mode alt practice" data-act="play"><b>Endless</b>${sub ? `<small>${sub}</small>` : ''}</button></div>`
      : `<button class="mode main" data-act="gallery"><b>Paintings</b>${count ? `<small>${count}</small>` : ''}${isNew}</button>${row}`;
  return `<div class="scr home${done ? ' solved' : ''}">${topBar()}
    <div class="hero">
      <div class="hpal">${board()}
        <div class="label"><i class="tape"></i><div class="lin"><h1 id="title">${HOME_WM}</h1><div class="cbar" aria-hidden="true">${CBAR.map(c => `<i style="background:${c}"></i>`).join('')}</div></div></div>
        ${INK.map((k, i) => { const [x, y] = spot(i, INK.length); return `<button class="hdab" data-act="ink" data-v="${k}" style="left:${x.toFixed(2)}%;top:${(y + 3).toFixed(2)}%" aria-label="${INK_NAME[k]} paint">${paintDab(PM_PAINT[k].c, i)}</button>`; }).join('')}
      </div>
    </div>
    <div class="modes">${done ? '' : dayCard(D)}${modes}${D && done ? dayDone(D) : ''}</div>
    ${prefs.lab ? '<button class="aboutbtn labgo" data-act="lab">Test games</button>' : ''}<p class="foot">${storeOk ? '' : 'Progress can’t be saved in this browser mode'}</p>
  </div>`;
}

// A new paint's moment (over the play screen, after Next on the mix that unlocked it): the tin pops out of a sunburst,
// its name, a small sum of what it makes, and one button on to the first color that needs it.
function unlockHtml(k) {
  const P = PM_PAINT[k], U = UNLOCK[k], c = rgb(P.c), sw = x => `<i style="background:${x}"></i>`;
  const m = {}; U.demo.forEach(d => { m[d] = (m[d] || 0) + 1; });
  const drops = Array.from({ length: 10 }, (_, i) => `<b style="--a:${i * 36 + 12}deg;--d:${i % 3 * 60}ms;background:${i % 2 ? c : rgb(paintMix(m))}"></b>`).join('');
  return `<div class="unl newp" role="dialog" aria-label="New paint: ${P.name}"><div class="unlcard">
    <p class="unlh">New paint!</p>
    <div class="unlart"><div class="unlrays"></div><div class="unldrops">${drops}</div><div class="unltin">${tin(c)}</div></div>
    <p class="unlname">${P.name}</p>
    <div class="unldemo" aria-hidden="true">${sw(rgb(PM_PAINT[U.demo[0]].c))}<span>+</span>${sw(rgb(PM_PAINT[U.demo[1]].c))}<span>=</span>${sw(rgb(paintMix(m)))}</div>
    <p class="unlsay">${U.say}</p>
    <button class="big pmgo next" data-act="got">Try it ›</button>
  </div></div>`;
}

// The Gallery's moment (over the play screen, after Next on the mix that reached its level): a painting pops out of
// the sunburst, paint flying, and one button into the Gallery: the first paintings' room, its card first (Jared).
function galleryUnlockHtml() {
  const p = PAINTINGS[0], cols = ['#e2452b', '#f6bf1c', '#2a56c6', '#3f8f5a', '#e2452b', '#f6bf1c'];
  const drops = Array.from({ length: 12 }, (_, i) => `<b style="--a:${i * 30 + 8}deg;--d:${i % 3 * 60}ms;background:${cols[i % cols.length]}"></b>`).join('');
  return `<div class="unl ptunl" role="dialog" aria-label="Paintings unlocked"><div class="unlcard">
    <p class="unlh">Unlocked!</p>
    <div class="unlart"><div class="unlrays"></div><div class="unldrops">${drops}</div><div class="unlpic">${paintingSvg(p, p.colors.map(c => c.c), { cls: 'thumb', label: p.name })}</div></div>
    <p class="unlname">Paintings</p>
    <p class="unlsay">Now paint with what you mix.</p>
    <button class="big pmgo next" data-act="ptgo">Start painting ›</button>
  </div></div>`;
}

// The level's bar under "Level N" (Endless and paintings): xp the points now; from, where it was when the points just
// earned are landing (it fills from there, through the top and on from empty at a new level), else null; plus, "+N" beside it.
function lvPips(xp, from, plus, up) {
  const at = levelAt(xp), grew = from != null, old = grew ? levelAt(from) : at, pc = (n, of) => `${(100 * n / of).toFixed(2)}%`;
  const em = `<em class="lvplus${grew ? ' in' : ''}">${plus > 0 ? `+${plus}` : ''}</em>`;   // its room is always kept
  return `<div class="lvrow"><div class="lvbar${at.need <= 24 ? ' tk' : ''}${grew ? (up ? ' grow up' : ' grow') : ''}" style="--n:${at.need};--from:${pc(old.into, old.need)};--to:${pc(at.into, at.need)}" role="img" aria-label="${at.into} of ${at.need} points to level ${at.lv + 1}"><i></i></div>${em}</div>`;
}
function playHtml(anim, justAdded, popKey, trial) {
  const r = S.round, res = r.res, T = res ? times(res.m) : null;
  const before = res && anim ? res.before : null;               // the top bar keeps its old figures until the result lands
  const xp = before ? before.xp : S.xp, streak = before ? before.streak : S.streak, best = before ? before.best : S.best;
  // The level's bar, as long as the level's points (a notch a point while they are few enough to tell apart). As a
  // result lands (res.fx) it fills from where it was by the points just earned, through the top and on from empty where
  // they reach the next level, and "+N" stands by it while the result shows.
  const stCls = !anim && res && res.flash ? (res.flash === 'up' ? ' bump' : ' drop') : '';
  const bNow = before && before.b != null ? before.b : S.econ.b, bD = !anim && res && res.fx ? res.db || 0 : 0;
  const top = topBar({ back: backBtn('home'), lv: [xp, !anim && res && res.fx && res.pts > 0 ? res.before.xp : null, !anim && res ? res.pts : 0, res && res.lvUp], wallet: walletChip(bNow, bD) });
  // The mix number sits with Streak and Best, not in the top bar (Jared, 2026-12-16).
  // A new player's first two mixes show no counters, no score key and no ghost pot (Jared, 2026-12-17): they keep
  // their room, so nothing moves when they come in at mix 3 (the ghost at level 2).
  const early = (res ? S.rounds - 1 : S.rounds) < 2;
  const stats = `<div class="pmrow">${setPicker(r, anim || trial)}<div class="streak${early ? ' hid' : ''}"${early ? ' aria-hidden="true"' : ''}><div class="st mixn" aria-label="${mixNo(res ? S.rounds : S.rounds + 1)}"><small>Mix</small><b>#${(res ? S.rounds : S.rounds + 1).toLocaleString('en-US')}</b></div><div class="st${streak >= 3 ? ' hot' : ''}${stCls}"><small>${FLAME}Streak</small><b>${streak}</b></div><div class="st"><small>${FLAME}Best</small><b>${best}</b></div></div></div>`;
  const gift = S.unlock && (res || r.gift) ? S.unlock : null;    // this mix unlocked a paint (Next leads to its moment), or a painting's level did (its moment on arrival)
  const onSet = !!r.set, newKey = onSet ? null : unlockAt(r.lv, S.own), nx = onSet ? null : nextUnlock(r.lv, S.own);
  const M = mixerParts(r, anim, { justAdded, first: S.rounds === 0 && !gift, note: S.rounds === 0 ? 'Match the color above' : '', keys: r.keys, bands: EBANDS, hideKey: early, tag: k => (k === newKey ? (k === popKey ? 'pop' : 'new') : ''),
    ghost: nx && r.lv >= 2 ? ghostPot(nx.lv, !!gift && !anim) : '', nextLabel: gift ? 'New paint ›' : '', nextCls: gift ? ' gift' : '' });
  let burst = M.burst;
  if (res && (anim || res.fx) && res.lvUp) burst += `<div class="burst lv" style="--t:${(anim ? T.say : -LAND_MS) + (res.exact ? 1500 : res.band === 0 ? 1000 : 150)}ms"><span>Level ${res.lvUp}!${res.coins ? `<small>+${coins(res.coins)}</small>` : ''}</span></div>`;
  return `<div class="scr play endl" style="${M.vars}">${top}${stats}${targetHtml(r, anim, trial)}${M.palette(table(r, anim, justAdded, false, trial, true) + burst)}${M.key}${M.btns}${gift && r.gift ? unlockHtml(gift) : S.ptGift && r.gift ? galleryUnlockHtml() : ''}</div>`;
}

// The practice picker is available once the player has an exhibit of their own.
let paintSetsOpen = false;
function setPicker(r, busy) {
  if (!practiceSets().length) return '';
  const cur = r.set || '', name = cur ? exhibitOf(cur).name : 'First paintings';
  return `<button type="button" class="pmset" data-act="paintsets" data-v="${cur}"${busy ? ' disabled' : ''} aria-haspopup="dialog" aria-expanded="${paintSetsOpen}"><span class="pmsetk">Paints</span><span class="pmsetv">${name}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button>`;
}
function paintSetsHtml() {
  const cur = S.round.set || '';
  const row = ({ id, name, keys }) => `<button type="button" class="paintset" data-act="paintsetpick" data-v="${id}" aria-pressed="${id === cur}"><span>${name}</span><span class="paintsamples" aria-hidden="true">${keys.map(k => `<i style="background:${rgb(PM_PAINT[k].c)}"></i>`).join('')}</span>${id === cur ? '<svg class="paintcheck" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>' : ''}</button>`;
  return `<div class="unl paintsets"><div class="unlcard" role="dialog" aria-modal="true" aria-labelledby="paintsets-title">
    <h2 id="paintsets-title">Paints</h2><button type="button" class="shopx" data-act="paintsetsclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="paintsetlist scroll">${row({ id: '', name: 'First paintings', keys: paints() })}${practiceSets().map(row).join('')}</div>
  </div></div>`;
}
const focusPaintPicker = () => app.querySelector('.pmset')?.focus();
function closePaintSets() {
  if (!paintSetsOpen) return;
  paintSetsOpen = false; haptic('tap'); render({ keepTimers: true }); focusPaintPicker();
}
function pickSet(id) {
  if (!paintSetsOpen || (id && !practiceSet(id))) return;
  const r = S.round;
  if (id === (r.set || '')) { closePaintSets(); return; }
  paintSetsOpen = false;
  S.set = id || null;
  // Let a pending unlock finish before dealing from the new palette.
  if (r.res && (S.unlock || S.ptGift)) save();
  else { touch(); startRound(); }
  haptic('tap'); render(); focusPaintPicker();
}

// What Endless and Paintings share round the table: the result's line, the bands' key, the target's recipe after a mix,
// the pots and the buttons (o: note, a line for an empty bowl; nextLabel, nextCls; nextNow, Next usable while the result
// plays; keys, the pots shown, the five where none are given; order, the recipe's dots in the pots' order; tag, a pot's flag by its paint;
// ghost, a place after the pots; line, the result's line as the screen says it itself; noPts, no points said and no scoring key: Paintings, which goes by the match and the stars; bands, a scoring key of its own whose first entry is the 100% a result marked `exact` earned: Endless's).
const FLAME = '<svg class="flame" viewBox="0 0 12 14" aria-hidden="true"><path d="M6.2.6c.5 2.3-.6 3.3-1.8 4.6C3.2 6.5 1.6 7.7 1.6 9.8a4.4 4.4 0 0 0 8.8 0c0-1.5-.6-2.6-1.3-3.5-.2 1-.7 1.6-1.4 1.9C8.3 5.6 7.9 2.5 6.2.6Z"/></svg>';
function mixerParts(r, anim, o = {}) {
  const res = r.res, T = res ? times(res.m) : null;
  let line = '<p class="pmline"></p>', recipe = '<div class="recipe"></div>', burst = '';   // a nudge is words alone: no pot lit (Jared, 2026-12-15)
  const list = o.bands || BANDS, hit = res && res.band >= 0 ? (o.bands ? (res.exact ? 0 : res.band + 1) : res.band) : -1;
  if (res) {
    const band = hit >= 0 ? list[hit] : null, word = band ? (o.noPts ? band.word : `${band.word} +${res.pts}`) : 'Miss';
    const pct = anim ? `<b class="cnt" data-delay="${T.side}" data-ms="${PMT.count}">${res.pct}</b>` : `<b>${res.pct}</b>`;
    // Endless's 100% has its splash and its lit pill: no line too. A 0% is just "Miss" (Jared, 2026-12-17).
    if (res.exact && o.bands && !o.keepLine) line = '<p class="pmline" role="status" aria-label="100% match"></p>';
    else if (!res.pct) line = `<p ${anim ? late('pmline no', T.say) : 'class="pmline no"'} role="status">Miss</p>`;
    else line = `<p ${anim ? late('pmline ' + (res.pts ? 'ok' : 'no'), T.side) : `class="pmline ${res.pts ? 'ok' : 'no'}"`} role="status">${pct}% match <span ${anim ? late('pmtail', T.say) : 'class="pmtail"'}>· ${word}</span></p>`;
    // The recipe is on the match card (table), Endless and practice alone. A painting never shows it (Jared, 2026-12-11:
    // the % alone, so a painting played again can't be copied to 100%). o.recipeRow: a row of dots too. o.nudge: in its place
    // one gentle hint (Jared, the same day: to get a little better without being fed the answer), only under o.nudge %
    // (the top scoring band, so a mix called Perfect is not nagged).
    if (o.recipeRow) recipe = `<div ${anim ? late('recipe', T.say) : 'class="recipe"'}>Recipe ${seqOf(r.target.m, o.order).map(k => `<i style="background:${rgb(PM_PAINT[k].c)}" title="${pname(k)}"></i>`).join('')}</div>`;
    else if (o.nudge && res.pct < o.nudge) { const n = nudgeOf(r.target.m, res.m, r.target.c, pname); recipe = `<div ${anim ? late('recipe nudge', T.say) : 'class="recipe nudge"'}>${n.text}</div>`; }
    else recipe = '<div class="recipe"></div>';
    // The splash over the table: a 100% in Endless gets the big one (rays, flying drops of the color, gold letters).
    // It starts as the result is said and runs on through the redraw that lands the result (res.fx), LAND_MS later.
    const live = anim || res.fx, t0 = anim ? T.say : -LAND_MS;
    if (live && res.exact) burst += `<div class="burst ace" style="--t:${t0}ms"><i class="bray"></i><div class="bdrops">${Array.from({ length: 10 }, (_, i) => `<b style="--a:${i * 36 + 8}deg;--d:${(i % 5) * 40}ms;background:${rgb(res.c)}"></b>`).join('')}</div><span>${band.word}<small>100%</small></span></div>`;
    else if (live && res.band === 0) burst += `<div class="burst" style="--t:${t0}ms"><span>${band.word}</span></div>`;
  } else if (o.note && !r.seq.length) line = `<p class="pmline note">${o.note}</p>`;
  if (o.line) line = o.line;
  const pk = res ? null : mixerPeek(r, seqOf(r.target.m, o.order), counts(r.seq));   // debug mode: the recipe, the match so far
  if (pk) { recipe = pk.recipe || recipe; line = pk.line || line; }
  // Endless's key also says which matches keep the streak (GOOD or better): a flame in each of those pills, the same flame
  // the Streak and Best counters carry in the top bar. The pill under GOOD scores too but stays plain. Paintings has no streak, so no flames.
  const keeps = b => !!o.bands && b.at >= GOOD;
  const pill = (b, i) => `<span ${i === hit ? (anim ? late('pmk hit', T.say) : 'class="pmk hit"') : 'class="pmk"'}${keeps(b) ? ' title="Keeps your streak"' : ''}>${keeps(b) ? FLAME : ''}<b>${b.at}%${b.at < 100 ? '+' : ''}</b> = ${b.pts}</span>`;
  const key = o.noPts ? '' : `<div class="pmlegend k${list.length}${list.some(keeps) ? ' stk' : ''}${o.hideKey ? ' hid' : ''}"${o.hideKey ? ' aria-hidden="true"' : ''} aria-label="${list.some(keeps) ? `Scoring: ${GOOD}% or better keeps your streak` : 'Scoring'}">${list.map(pill).join('')}</div>`;
  const m = counts(r.seq), out = outHere(), can = !out && !res && !r.shut && r.seq.length < r.cap;
  const keys = o.keys || PM_KEYS;
  // Where to tap: an empty bowl waiting for paint sets the pots hopping in a wave now and then ('idle'); the very first
  // round hops at once, with a hand tapping the first pot ('first'), and once paint is in, Mix! pulses (the next step).
  const handAt = o.first && !r.seq.length && !res ? Math.max(0, keys.findIndex(k => r.target.m[k])) : -1;
  const cue = res || !can ? '' : !r.seq.length ? (o.first ? ' cue first' : ' cue') : '';
  const count = keys.length + (o.ghost ? 1 : 0), cls = `n${count}${cue}${dealt ? ' deal' : ''}`;
  const potsAt = at => keys.map((k, i) => pot(k, res ? 0 : m[k], can, o.tag ? o.tag(k) : '', i, i === handAt, at(i), out)).join('');
  // The palette: the board, the table (`mix`) at its top, what is said under that, the paints along its lower edge.
  const palette = mix => `<div class="pmpots pal${out ? ' shut' : ''}${count > 5 ? ' many' : ''} ${cls}" style="--hi:${spot(0, count)[1].toFixed(2)}">${board()}<div class="ponp">${mix}</div><div class="psay">${line}${recipe}</div>${potsAt(i => spot(i, count))}${o.ghost ? o.ghost(count - 1, spot(count - 1, count)) : ''}</div>`;
  const pre = res ? 0 : preOf(r), two = twoOn() && !res, mixLabel = !two ? 'Mix!' : triesOf(r) && !canTry(r) ? 'Finish' : mixesOf() > 2 ? `Mix ${triesOf(r) + 1}` : 'Mix';
  const go = res ? `<button class="big pmgo next${o.nextCls || ''}" data-act="next"${anim && !o.nextNow ? ' disabled' : ''}>${o.nextLabel || 'Next ›'}</button>` : `<button class="big pmgo${o.first && r.seq.length ? ' nudge' : ''}" data-act="mix"${out ? ' aria-disabled="true"' : r.seq.length ? '' : ' disabled'}>${mixLabel}</button>`;
  const btns = `<div class="pmbtns"><button class="big" data-act="undo"${!out && !res && (r.seq.length > pre || (!r.seq.length && oldOf(r))) ? '' : ' disabled'}>Undo</button><button class="big${pre && r.seq.length >= r.cap ? ' dfull' : ''}" data-act="clear"${!out && !res && r.seq.length ? '' : ' disabled'}>Clear</button>${go}</div>`;
  const vars = T ? `--tm:${T.mixAt}ms;--tw:${PMT.swirl}ms;--tc:${T.col}ms;--tl:${PMT.slide}ms;--ts:${T.side}ms` : '';
  return { T, line, key, recipe, palette, btns, vars, burst };
}

// ── Paintings ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const STAR_AT = [70, 80, 90];                     // a painting's average match for one, two and three stars
const starsOf = avg => STAR_AT.filter(a => avg >= a).length;
const starSvg = on => `<svg class="star${on ? ' on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>`;
const stars = (n, cls = '') => `<span class="stars ${cls}" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => starSvg(i < n)).join('')}</span>`;
const avgOf = a => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
const backBtn = act => `<button class="back" data-act="${act}" aria-label="Back"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>`;
const ptRound = () => (paintingOf(S.pt.open) ? S.pt.cur[S.pt.open] || null : null);
// The round's target and bowl, from the painting (worked out on the way in, never trusted from the save).
function ptTarget(p, r) { const i = Math.min(r.res ? r.res.i : r.cols.length, p.colors.length - 1), k = p.colors[i]; r.target = { m: k.m, c: k.c }; r.cap = p.cap; r.keys = p.keys; }

// A painting's or room's difficulty: a small tag with one, two or three bars and its word (no score is ever shown).
// a tile says its level only where the room's paintings differ (a room all of one level says it once, on its card)
const mixedMemo = {};
const mixedLevels = x => !!x && !x.first && (x.id in mixedMemo ? mixedMemo[x.id] : (mixedMemo[x.id] = x.paintings.some(q => ptLevel(q) !== ptLevel(x.paintings[0]))));
const levelChip = l => `<i class="dtag l${l}"><span aria-hidden="true"><u></u><u></u><u></u></span>${DIFF_NAMES[l]}</i>`;
// A painting's tile in a gallery.
function tile(p) {
  const r = S.pt.cur[p.id], d = S.pt.done[p.id], n = p.colors.length, under = r && r.cols.length > 0;
  const cols = under ? r.cols : d ? d.cols : [];
  const sub = under ? `<small>${d ? `best ${d.avg}%` : ''}</small>` : d ? `<small>${stars(starsOf(d.avg), 'sm')} ${d.avg}%</small>` : `<small>${p.by || ''}</small>`;
  return `<button class="tile${d ? ' done' : ''}${under ? ' under' : ''}" data-act="open" data-v="${p.id}">${mixedLevels(exhibitOf(p.ex)) ? levelChip(ptLevel(p)) : ''}${paintingSvg(p, cols, { cls: 'thumb' })}<b>${p.name}</b>${sub}</button>`;
}
const LOCK = '<svg class="xlock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" fill="none"/><rect x="5" y="11" width="14" height="10" rx="2.5"/></svg>';
// An exhibit's card in the gallery: its cover, its name and how far along it is; locked, what opens it.
function exhibitCard(x) {
  const open = exhibitOpen(x, S.pt.done), cover = paintingOf(x.cover) || x.paintings[0], n = x.paintings.length;
  const done = x.paintings.filter(p => S.pt.done[p.id]).length;
  const d = S.pt.done[cover.id], r = S.pt.cur[cover.id];
  const art = paintingSvg(cover, open ? (r && r.cols.length ? r.cols : d ? d.cols : []) : [], { cls: 'thumb', label: x.long });
  const fresh = open && !S.pt.seen[x.id];
  const st = x.paintings.reduce((t, p) => t + (S.pt.done[p.id] ? starsOf(S.pt.done[p.id].avg) : 0), 0);
  const free = !open && freeDue() && freeRoom(x);   // before the free pick: five-paint Apprentice rooms free, the rest locked
  const sub = open ? (done ? `${done} of ${n} painted · ${st} of ${n * 3} ${starSvg(true)}` : `${n} ${x.noun}s · ${x.who}`) : `${n} ${x.noun}s · ${free ? x.who : freeDue() ? 'Locked' : coins(ECON.exhibit)}`;
  return `<button class="xcard${open ? '' : ' locked'}${free ? ' free' : ''}${fresh ? ' fresh' : ''}" data-act="exhibit" data-v="${x.id}"><span class="xart">${art}${open || free ? '' : LOCK}</span><span class="xtxt"><b>${x.name}</b>${levelChip(exLevel(x))}<small>${sub}</small></span>${fresh ? '<i class="pmnew">New</i>' : free ? '<i class="pmnew xfree">Free</i>' : ''}</button>`;
}
// The gallery: every exhibit as a card, the open ones before the locked, each group easiest first.
// The book is transient. Its visits, queue and rewards are saved with the museum.
let bookView = null;
// how far down the guest list is, kept while one guest's page is open
const bookScroll = () => app.querySelector('.gblist')?.scrollTop ?? bookView?.scroll;
const guestReady = () => S.pt.tour === 'done' || (unlockAll() && !touring() && S.pt.tour !== 'hang');
const unreadGuest = () => nextVisit(S.guests)?.i ?? null;
const unreadCount = () => S.guests.visits.filter(v => !v.read).length;
function syncGuests() {
  if (!guestReady()) return;
  const dropped = dropIn(S.guests, id => ptReleased(id) && !!exhibitOf(paintingOf(id).ex) && onWall(S, id));
  const arrived = meetGuests(S.guests, S.hall, g => ptReleased(g.trigger) && (g.ex === FIRST_ID || S.econ.open[g.ex]) && onWall(S, g.trigger));
  if (dropped || arrived) save();
}
// The flat hall (no 3D on this device) has no stand to walk up to, so the book is a button there. Never on the list of exhibits.
function guestLink() {
  if (!guestReady()) return '';
  const n = unreadCount();
  return `<button class="sg-book" data-act="gbopen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q6 3 2 5v14Q7 17 12 20Q17 17 22 19V5Q16 3 12 6v14"/></svg>Guest book${n ? `<b>${n}</b>` : ''}<span>›</span></button>`;
}
function guestOptions() {
  const book = guestReady();      // its stand by the way in, there while decorating too
  if (!book || cur) return { book, guest: null, guestBook: null };
  const visit = nextVisit(S.guests), g = visit && GUESTS[visit.i];
  const room = visit?.near ? paintingOf(visit.near).ex : g?.ex;      // a drop-in stands by the painting they came for
  return { book, guestBook: openBook,
    guest: g && exhibitOf(room) ? { index: visit.i, room, near: visit.near || null, name: g.name } : null };
}
function openBook(i) {
  if (!guestReady() || cur || !['gallery', 'hall'].includes(S.screen)) return;
  const index = Number.isInteger(i) && S.guests.visits.some(v => v.i === i) ? i : null;
  bookView = { index, modal: '', scroll: bookScroll() };
  if (index !== null) {
    const record = guestRecords(S.guests)[index];
    if (!record.seenGift) bookView.modal = 'gift';
    const visit = readVisit(S.guests, index);
    // which note is the new one: a visit left unread while the guest dropped in again is not the last
    if (visit && record.seenGift) bookView.latest = S.guests.visits.filter(v => v.i === index && v.read).indexOf(visit) + 1;
    touch();
  }
  haptic('tap'); render();
}
function bookHtml() {
  const { index } = bookView;
  const request = index == null ? null : requestFor(S, index, freeDue());
  if (request && bookView.modal === 'request') {
    const g = GUESTS[index];
    const p = g.kind === 'hang' ? paintingOf(g.target) : g.kind === 'open' ? paintingOf(exhibitOf(g.target)?.cover) : null;
    if (p && ptReleased(p.id)) request.art = paintingSvg(p, [], { cls: 'thumb', label: p.name });
  }
  return guestBookHtml({ ...bookView, top: topBar({ title: 'Guest book', back: backBtn('gbback') }),
    guests: GUESTS, records: guestRecords(S.guests), next: unreadGuest(), request,
    nameOf: id => paintingOf(id).name,
    placed: index != null && placedAll(S.hall).some(([id]) => id === 'sg' + index), drops: DROP });
}
function bookModal(modal) {
  if (bookView?.index == null) return;
  bookView.modal = modal; haptic('tap'); render();
}
function showGuestPreview(gift) {
  const i = bookView.index;
  const preview = previewGuest(S, i, gift);
  if (!preview) { toast('Exhibit unavailable'); return; }
  if (gift && preview.move) return;
  cur = { ...preview, back: S.screen };
  bookView = null;
  cur.previousWing = S.hall.wing;
  S.hall.wing = cur.x.id;
  h3Enter = false; haptic('tap'); go('hall');
}
function guestPaid(i) {
  const amount = collectTip(S, i);
  if (amount) { touch(); haptic('good', 'coin'); toast(`+${amount} paint drops`, 2000, false, DROP); }
}
function acceptGuest() {
  if (bookView?.modal !== 'request') return;
  const i = bookView.index, g = GUESTS[i], r = requestFor(S, i, freeDue());
  if (r.disabled || S.guests.paid[i]) return;
  if (r.met) { guestPaid(i); bookModal(''); return; }
  if (g.kind === 'hang') {
    if (S.pt.done[g.target]) { S.hall.hung[g.target] = true; guestPaid(i); bookModal(''); return; }
    S.guests.accepted[i] = true;
    bookView = null;
    ptOpen(g.target); return;
  }
  if (g.kind === 'open') {
    grantExhibit(exhibitOf(g.target));
    guestPaid(i); bookView = null; go('exhibit'); return;
  }
  showGuestPreview(false);
}
function finishGuestPreview(confirm) {
  if (cur?.guest == null) return;
  const { guest: i, gift, x, try: t, move, back } = cur;
  if (confirm) {
    if (t.k === 'piece') {
      if (move) setSlot(move[1], move[2], '');
      if (!gift && !S.hall.own[t.id]) S.hall.own[t.id] = 1;
      setSlot(x.id, t.slot, t.id);
    } else {
      const key = t.k + ':' + t.v;
      if (!S.hall.own[key + '@' + x.id]) delete S.hall.own[key];
      S.hall.own[key + '@' + x.id] = 1;
      setStyle(x.id, t.k, t.v);
    }
    if (gift) { touch(); haptic('good', 'ok'); } else guestPaid(i);
  }
  if (!confirm) S.hall.wing = cur.previousWing;
  cur = null;
  if (!confirm) {
    bookView = { index: i, modal: gift ? 'gift' : 'request' };
    go(back); return;
  }
  render();
}

function galleryHtml() {
  const started = EXHIBITS.some(x => x.paintings.some(p => S.pt.done[p.id]));
  const rooms = exhibitsByLevel(EXHIBITS), open = rooms.filter(x => exhibitOpen(x, S.pt.done)), shut = museumOn() ? rooms.filter(x => !exhibitOpen(x, S.pt.done)) : [];
  const head = t => `<h3 class="galh">${t}</h3>`;
  const museum = museumOn() && hallAny(S.pt.done) ? `<div class="hmus">${bannerHtml(S.pt.done)}${jarHtml()}</div>` : museumPreview() ? bannerHtml(S.pt.done, true) : '';
  const body = (freeDue() && freeLater() ? freeBanner() : '') + museum + head('Exhibits') + open.map(exhibitCard).join('') + (shut.length ? head(shut.length > 1 ? 'More exhibits' : 'One more exhibit') + shut.map(exhibitCard).join('') : '');
  const bx = buyX && exhibitOf(buyX), buy = bx && !exhibitOpen(bx, S.pt.done) ? buyHtml(bx) : '';
  return `<div class="scr gal">${topBar({ back: backBtn(fromHall === 'gallery' ? 'tohall' : 'home'), title: 'Paintings', sub: started ? '' : 'Pick an exhibit', below: true })}<div class="galgrid scroll">${body}</div>${buy}${!buy && freeDue() && !freeLater() ? freeHtml() : ''}</div>`;
}

// The hall: a wing for each open exhibit (chips under the room), or one painting up close (hallPick).
let hallPick = null;                               // the painting up close
// the open rooms, in the order of their spots in the hall (the player can move them: src/curate.js)
function hallWings() {
  const open = new Map(EXHIBITS.filter(x => exhibitOpen(x, S.pt.done)).map(x => [x.id, x]));
  return wingOrder(S.hall, open.keys()).map(id => open.get(id));
}
// Preserve temporarily hidden rooms when changing the saved order. Older saves may only list some rooms.
const savedRoomOrder = () => [...new Set([...S.hall.wings, ...hallWings().map(w => w.id)])];
function appendRoom(id) {
  S.hall.wings = [...savedRoomOrder().filter(r => r !== id), id];
}
// New exhibits start at the end of the great hall.
function grantExhibit(x) {
  appendRoom(x.id);
  S.econ.open[x.id] = true;
  S.econ.brushRefills++;
  buyX = null;
  S.pt.room = x.id;
  showRefillReward(1);
}
// Arranging the museum: the sheet over the hall (cur: { x, tab, sel }) and, on a painting just finished, where to hang it
// (hang: { id }). Every change costs drops (CUR), but a painting's first hanging.
let cur = null, hang = null, curRoom = null, curArea = 'main', h3Focus = null, h3Enter = false;
const DECO_IC = `<svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/></svg>`;
const decoBtn = () => `<button class="decobtn" data-act="cur" aria-label="Decorate">${DECO_IC}<span>Decorate</span></button>`;
const canAddExhibit = () => EXHIBITS.some(x => !exhibitOpen(x, S.pt.done));
// Both the roped arch and Exhibits lead to the same free pick or the available rooms in Gallery.
function addExhibit() {
  if (S.screen !== 'hall' || (cur && cur.tab !== 'exhibits')) return;
  cur = null; haptic('tap');
  if (freeDue()) { tourFree = true; render(); return; }
  fromHall = 'gallery'; go('gallery');
  if (canAddExhibit()) app.querySelector('.galgrid .galh:last-of-type')?.scrollIntoView({ block: 'start' });
}
function openCur(tab) {
  if (S.screen !== 'hall' || touring()) return;
  const ws = curWings(); if (!ws.length) return;
  const x = h3On() ? ws.find(w => w.id === curRoom) || hallRooms(S.hall).find(r => r.area === curArea) || HALL_ROOM
    : ws.find(w => w.id === S.hall.wing) || ws[0];
  cur = { x, tab: tab || curTabs(x)[0][0], sel: null, slot: null, sk: 'wall', fk: 'floor', lk: 'mood' };
  if (tab === 'spot') cur.hallv = x.hall ? x.area : hallOfRoom(S.hall, x.id);
  cur.slot = tabSlot(); haptic('tap'); render();
}
// Sharing the museum by link (src/museum.js, src/visit.js): a friend walks through it as it is now, read only.
// Only once Firebase is set up (src/firebase-config.js): until then the button is not there.
let mshare = null, mlast = null;                   // the card: { busy } | { code } | { err }; the last link made: { sig, code }
const SHARE_IC = `<svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M5 12v7.5h14V12"/></svg>`;
const mshareBtn = () => (VISIT_ON ? `<button class="mshbtn" data-act="mshare" aria-label="Share your museum">${SHARE_IC}<span>Share</span></button>` : '');
function mshareHtml() {
  if (!mshare || S.screen !== 'hall') return '';
  const m = mshare;
  const body = m.busy ? `<p class="askh">Making your link…</p><p class="asksay">Friends will see your museum as it is now.</p>`
    : m.err ? `<p class="askh">Couldn’t make a link</p><p class="asksay">Check your connection and try again.</p><button class="big pmgo next" data-act="mshare">Try again</button>`
    : `<p class="askh">Share your museum</p><p class="asksay">Friends can walk through it as it is now.</p><p class="mshurl">${visitUrl(m.code).replace(/^https:\/\//, '')}</p>
       <button class="big pmgo next" data-act="mshgo">Share link</button><button class="big" data-act="mshcopy">Copy link</button>`;
  return `<div class="unl mshare" role="dialog" aria-label="Share your museum"><div class="unlcard">${body}<button class="unlnot" data-act="mshclose">${m.busy ? 'Cancel' : 'Done'}</button></div></div>`;
}
function paintMshare() {
  const old = app.querySelector('.unl.mshare'); if (old) old.remove();
  const h = mshareHtml(); if (h) app.insertAdjacentHTML('beforeend', h);
}
// The museum as it stands, frozen for a visit: the open rooms in their order, the decor, and the paintings done in them.
function museumSnap() {
  const open = hallWings(), done = {};
  for (const x of open) for (const p of x.paintings) if (S.pt.done[p.id]) done[p.id] = S.pt.done[p.id];
  return packMuseum(S.hall, done, open.map(x => x.id), BUILD);
}
async function makeMuseumLink() {
  const snap = museumSnap(), sig = JSON.stringify(Object.assign({}, snap, { at: 0 }));
  if (mlast && mlast.sig === sig) { mshare = { code: mlast.code }; paintMshare(); return; }
  mshare = { busy: true }; paintMshare();
  const code = await uploadMuseum(snap);
  if (!mshare || !mshare.busy) return;                                  // closed meanwhile
  if (code) { mlast = { sig, code }; mshare = { code }; haptic('good'); } else { mshare = { err: true }; haptic('miss'); }
  paintMshare();
}
// Every purchase asks first: a small card over everything with what it is and its price, Buy or Cancel (ask: { title,
// sub, cost, swatch, run }, or yes, alt and runAlt for a choice of two). Not enough drops: straight to the shop instead, nothing asked.
let ask = null;
function pay(n) {
  if (!n) return true;
  if (spend(S.econ, n)) { haptic('good', 'coin'); return true; }
  short(); return false;
}
// Anything priced in drops that the player can't afford is never greyed out: a tap opens the drop shop (Jared 2026-12-15).
// If the shop is already open, point out its packs.
function short() {
  haptic('miss'); toast('Not enough paint drops');
  if (!shop) { openShop(); return; }
  const el = app.querySelector('.unl.shop .drops .spacks'); if (!el) return;
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ transform: 'none' }, { transform: 'scale(1.04)' }, { transform: 'none' }], { duration: 360, easing: 'ease-out' });
}
function askHtml() {
  if (!ask) return '';
  const sw = ask.swatch ? `<span class="askwall" style="--c:${ask.swatch}"><i></i><i></i><i></i></span>` : '';
  return `<div class="unl ask" role="dialog" aria-label="${ask.title}"><div class="unlcard">
    ${sw}<p class="askh">${ask.title}</p>${ask.sub ? `<p class="asksay">${ask.sub}</p>` : ''}
    <button class="big pmgo next" data-act="askyes">${ask.yes || (ask.refill ? 'Use a refill' : `Buy · ${coins(ask.cost)}`)}</button>
    ${ask.alt ? `<button class="big askalt" data-act="askalt">${ask.alt}</button>` : ''}
    <p class="outhave">${ask.refill ? refillsLeft(S.econ.brushRefills) : `You have ${coins(S.econ.coins)}`}</p>
    <button class="unlnot" data-act="askno">Cancel</button>
  </div></div>`;
}
function confirmBuy(o) {
  if (!o.cost) { o.run(); return; }
  if (S.econ.coins < o.cost) { short(); return; }
  confirmAction(o);
}
function confirmAction(o) {
  ask = o; haptic('tap');
  const old = app.querySelector('.unl.ask'); if (old) old.remove();
  app.insertAdjacentHTML('beforeend', askHtml());
}
function askClose() { ask = null; const el = app.querySelector('.unl.ask'); if (el) el.remove(); }
const walletChips = () => app.querySelectorAll('.wchip').forEach(c => { c.outerHTML = walletChip(); });
const curWings = () => hallWings();
// An exhibit's own piece is the player's once half its paintings are painted.
const giftEarned = id => { const x = EXHIBITS.find(e => e.id === id); return !!x && x.paintings.filter(p => S.pt.done[p.id]).length >= Math.ceil(x.paintings.length / 2); };
// What stands in a slot ('' takes it away: back to the storeroom, still the player's).
function setSlot(room, slot, id) {
  if (slot === 'centre') { const k = hallKey(room) || 'main'; if (k === 'main') S.hall.centre = id || ''; else S.hall.centres[k] = id || ''; return; }
  const dc = normDeco(S.hall.deco[room]);
  if (slot === 'rug') dc.rug = id || ''; else if (id) dc.at[slot] = id; else delete dc.at[slot];
  S.hall.deco[room] = dc;
}
// A piece put in place: seen to land in its slot.
function placed(slot, land = true) {
  touch(); paintCur(land && cur ? { room: cur.x.id, slot } : null); haptic('good', 'ok');
  const el = app.querySelector(`.cuslot[data-v="${slot}"]`);
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3, 1.4, .5, 1)' });
}
// A piece into the spot picked (cur.slot).
function putPiece(p) {
  const x = cur.x; if (!p) return;
  cur.moveSlot = null;
  // where it goes: the spot picked if it is one of its kind, else where the piece being tried stands, else a free spot of its kind
  let slot = cur.slot && slotKind(cur.slot) === p.kind ? cur.slot : null;
  if (p.m !== 'guest' && slot && !cur.try && (pieceAt(S.hall, x.id, slot) || {}).id === p.id) slot = freeSlot(x.id, p) || slot;      // one already stands there: another goes to a free spot
  if (!slot && cur.try && cur.try.k === 'piece' && slotKind(cur.try.slot) === p.kind) slot = cur.try.slot;
  if (!slot) slot = freeSlot(x.id, p) || (p.kind === 'centre' ? 'centre' : p.kind === 'rug' ? 'rug' : SLOTS.find(s => slotKind(s) === p.kind));
  if (!slot || (slot === 'centre') !== !!x.hall) return;
  cur.slot = slot;
  const was = cur.try; cur.try = null;
  const here = pieceAt(S.hall, x.id, slot); if (here && here.id === p.id) { if (was) { haptic('tap'); paintCur(); } return; }
  if (spareCount(S.hall, p.id, giftEarned) > 0) { setSlot(x.id, slot, p.id); placed(slot); return; }
  const cost = priceOf(p.id);
  if ((p.room || p.m === 'guest') && ownCount(S.hall, p.id, giftEarned) > 0) {
    const at = placedAll(S.hall).find(a => a[0] === p.id); if (at) setSlot(at[1], at[2], '');
    setSlot(x.id, slot, p.id); placed(slot); return;
  }
  if (cost != null) {
    cur.try = { k: 'piece', id: p.id, slot, name: p.name, sub: 'Yours to move any time', cost };
    haptic('tap'); paintCur({ room: x.id, slot }); return;
  }
  if (was) paintCur();
}
// A free slot of a piece's kind in a room, or null.
function freeSlot(room, p) {
  if (p.kind === 'centre') return centreOf(S.hall, hallKey(room) || 'main') ? null : 'centre';
  if (p.kind === 'rug') return normDeco(S.hall.deco[room]).rug ? null : 'rug';
  const dc = normDeco(S.hall.deco[room]);
  return SLOTS.find(s => slotKind(s) === p.kind && !dc.at[s]) || null;
}
function setStyle(room, k, v) {
  if (k === 'door') { S.hall.door = v; return; }
  const dc = normDeco(S.hall.deco[room]);
  dc[k] = v;
  S.hall.deco[room] = dc;
}
// Trying before buying (cur.try: { k: 'piece' | 'wall' | 'fin' | 'floor' | 'ceiling' | 'font' | 'mood' | 'fixture', id or v, slot, name, sub, cost }): the hall as
// it would be with it, for the sheet and the 3D room. Nothing of it is saved until Buy.
function pvHall() {
  const t = cur && cur.try; if (!t) return S.hall;
  if (t.k === 'door') return { ...S.hall, door: t.v };
  const H = Object.assign({}, S.hall, { deco: Object.assign({}, S.hall.deco) });
  if (t.k === 'piece' && t.slot === 'centre') { const k = hallKey(cur.x.id) || 'main'; if (k === 'main') H.centre = t.id; else H.centres = Object.assign({}, S.hall.centres, { [k]: t.id }); return H; }
  const dc = normDeco(H.deco[cur.x.id]);
  if (t.k !== 'piece') dc[t.k] = t.v; else if (t.slot === 'rug') dc.rug = t.id; else dc.at[t.slot] = t.id;
  H.deco[cur.x.id] = dc;
  return H;
}
// Furnishing and styling in the 3D hall: the sheet takes the foot of the screen and the room itself shows above it.
const curHalf = () => !!cur && h3On();
// The kinds of spot the room shows: only where the piece in hand can go (Jared 2026-12-15: a rug shows the rug's place
// alone, a plant never the middle of the hall).
const curKinds = () => {
  if (!cur) return [];
  if (cur.tab === 'floor') return !cur.x.hall && cur.fk === 'rug' ? ['rug'] : [];
  if (cur.tab !== 'decor') return [];
  const t = cur.try; return t && t.k === 'piece' ? [slotKind(t.slot)] : cur.moveSlot ? [slotKind(cur.moveSlot)] : decorKinds(cur.x);
};
// The slot a tab opens on.
// Locations are picked in the dock rather than in overlaid room markers. Moving an existing
// piece is explicit: a destination swaps the two compatible slots without spending or losing a piece.
function selectDecorSpot(slot) {
  if (!curPieces() || !slot || !['centre', 'rug', ...SLOTS].includes(slot) || !curKinds().includes(slotKind(slot))) return;
  if (cur.moveSlot) {
    const from = cur.moveSlot;
    if (from === slot || slotKind(from) !== slotKind(slot)) return;
    const a = pieceAt(S.hall, cur.x.id, from), b = pieceAt(S.hall, cur.x.id, slot);
    cur.moveSlot = null;
    if (a) {
      setSlot(cur.x.id, slot, a.id); setSlot(cur.x.id, from, b ? b.id : '');
      cur.slot = slot; placed(slot); return;
    }
  }
  if (cur.slot === slot) return;
  const t = cur.try;
  if (t && t.k === 'piece' && slotKind(t.slot) === slotKind(slot)) {
    t.slot = slot; cur.slot = slot; haptic('tap'); paintCur({ room: cur.x.id, slot }); return;
  }
  cur.try = null; cur.slot = slot; haptic('tap'); paintCur();
}
const tabSlot = () => (cur.tab === 'decor' && cur.x.hall ? 'centre' : cur.tab === 'floor' && !cur.x.hall && (cur.fk === 'rug' || !h3On()) ? 'rug' : null);
const curPieces = () => !!cur && (cur.tab === 'decor' || cur.tab === 'floor');
// The spot Furnish opens on: the first empty one (a wall first: it shows best), else the left wall.
const curHtml = () => {
  if (!cur) return '';
  if (cur.guest != null) return previewHtml(S, cur, curHalf(), coins);
  // Flat hall: the rooms are already listed below the paintings.
  if (cur.tab === 'exhibits') return `<div class="unl cu" role="dialog" aria-label="Exhibits"><div class="unlcard">
    <p class="cuh">Exhibits</p>
    ${canAddExhibit() ? '<button class="big pmgo next" data-act="addexhibit">Add exhibit</button>' : ''}
    <button class="big" data-act="arrange">Arrange exhibits</button>
    <button class="unlnot" data-act="curclose">Close</button>
  </div></div>`;
  const wings = curWings(), half = curHalf(), index = wings.findIndex(x => x.id === cur.x.id);
  const asBuiltWall = cur.x.hall ? '#eadfc8' : half ? roomWall(cur.x, Math.max(0, index)) : flatHallWall(cur.x)[0];
  const h = curateHtml(S.hall, { x: cur.x, wings, preview: pvHall(), asBuiltWall, tab: cur.tab, sel: cur.sel, spot: cur.spot, into: cur.into, hallv: cur.hallv, slot: cur.slot, moveSlot: cur.moveSlot, sk: cur.sk, fk: cur.fk, lk: cur.lk, try: cur.try, half, done: S.pt.done, coins, have: S.econ.coins, earned: giftEarned, music: cur.tab === 'music' ? curMusicHtml(cur.x) : '' });
  return cur.shown ? h.replace('class="unl cu', 'class="unl cu stay') : h;
};
const hangSheet = p => { const h = hangHtml(S.hall, { x: exhibitOf(p.ex), p, done: S.pt.done, coins, intro: !!hang.intro }); return hang.shown ? h.replace('class="unl cu hang', 'class="unl cu stay hang') : h; };
// The museum sheet (or the hang sheet) drawn again in place: no pop, the card's scroll and the rooms row kept, the
// wallet chips with it. Furnishing and styling show in the 3D room at once (fx: { room, slot }, the piece just put down,
// seen to land); the paintings' moves when the sheet closes.
function paintCur(fx) {
  const el = app.querySelector('.unl.cu'); if (!el) { render(); return; }
  const p = hang && paintingOf(hang.id), html = cur ? curHtml() : p ? hangSheet(p) : '';
  if (!html) { el.remove(); return; }
  const card = el.querySelector('.unlcard'), top = card ? card.scrollTop : 0, rr = el.querySelector('.curooms'), left = rr ? rr.scrollLeft : 0;
  const rowKey = n => (n.className.match(/ t-\w+/) || [''])[0] + '|' + ((n.querySelector('.cutrh b') || {}).textContent || '') + '|' + ((n.querySelector('[data-rk]') || { dataset: {} }).dataset.rk || ''), rows = [...el.querySelectorAll('.cubody .scroll')].map(r => r.scrollLeft), key = rowKey(el);
  const t = document.createElement('template'); t.innerHTML = html.trim();
  const h0 = el.classList.contains('half') ? el.getBoundingClientRect().height : 0;
  const nu = t.content.firstElementChild; nu.classList.add('stay'); el.replaceWith(nu);
  const c2 = nu.querySelector('.unlcard'); if (c2) c2.scrollTop = top;
  if (rowKey(nu) === key) nu.querySelectorAll('.cubody .scroll').forEach((r, i) => { if (rows[i]) r.scrollLeft = rows[i]; });   // the rows of pieces and swatches stay where they were scrolled to
  const r2 = nu.querySelector('.curooms'); if (r2) { r2.scrollLeft = left; if (cur && !left) { const on = r2.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' }); } }
  walletChips();
  const flat = app.querySelector('.hstrip'), room = flat?.dataset.wing;
  if (cur && room) {
    const title = flat.querySelector('.hname');
    if (title) {
      const preview = room === cur.x.id && cur.try?.k === 'font';
      const font = fontFamily(preview ? cur.try.v : S.hall.deco[room]?.font);
      if (font) title.style.setProperty('--hall-lettering', `'${font}'`);
      else title.style.removeProperty('--hall-lettering');
    }
    const ceiling = flat.querySelector('.hceiling');
    const live = normDeco(pvHall().deco[room]);
    if (ceiling) ceiling.dataset.v = live.ceiling;
    const scene = flat.querySelector('.hroom');
    if (scene) { scene.dataset.mood = live.mood; scene.dataset.fixture = live.fixture; }
  }
  h3Live(fx);
  // the dock grows for the map and shrinks back: seen to, not a jump
  if (h0 && nu.classList.contains('half') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const h1 = nu.getBoundingClientRect().height;
    if (Math.abs(h1 - h0) > 2) nu.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 240, easing: 'cubic-bezier(.3, .9, .4, 1)' });
  }
}
// Two paintings of the plan trade places, seen: each frame glides from where it was to where it lands.
function swapPlan(x, a, b) {
  const ids = swapIn(x, S.hall.order[x.id], a, b); if (!ids) return false;
  const at = id => { const c = app.querySelector(`.cucell[data-v="${id}"]`); return c ? c.getBoundingClientRect() : null; };
  const ra = at(a), rb = at(b);
  S.hall.order[x.id] = ids; touch(); paintCur();
  if (ra && rb && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const [id, from] of [[a, ra], [b, rb]]) {
      const c = app.querySelector(`.cucell[data-v="${id}"]`); if (!c) continue;
      const to = c.getBoundingClientRect();
      c.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`, transformOrigin: '0 0', zIndex: 3 }, { transform: 'none', transformOrigin: '0 0', zIndex: 3 }], { duration: 280, easing: 'cubic-bezier(.3, 1.2, .5, 1)' });
    }
  }
  haptic('good', 'ok');
  return true;
}
// A room leaves the spot it had where a wing could go.
const leaveSpot = id => { for (const [w] of WINGS) if (S.hall.spots[w] === id) delete S.hall.spots[w]; };
// A room goes to the last arch in another of the player's halls for free.
function moveRoom(id, to) {
  const from = hallOfRoom(S.hall, id), halls = hallsOf(S.hall, curWings()), T = halls.find(h => h.id === to);
  if (!cur || !T || from === to) return;
  if (from !== 'main') S.hall.areas[from] = S.hall.areas[from].filter(r => r !== id);
  if (to !== 'main') S.hall.areas[to] = [...S.hall.areas[to].filter(r => r !== id), id];
  else appendRoom(id);
  leaveSpot(id);
  cur.spot = null; cur.hallv = to; touch(); haptic('good', 'ok'); paintCur();
}
// An exhibit from any hall goes to a side of the great hall that has no wing, for free.
function putInSpot(id, side) {
  if (!cur || Array.isArray(S.hall.areas[side]) || !curWings().some(w => w.id === id)) return;
  const from = hallOfRoom(S.hall, id);
  if (from !== 'main') { S.hall.areas[from] = S.hall.areas[from].filter(r => r !== id); appendRoom(id); }
  else if (!Object.values(S.hall.spots).includes(id)) {   // the last room takes the arch it leaves, so the others stay put
    const order = savedRoomOrder(), last = order.filter(r => hallOfRoom(S.hall, r) === 'main' && !Object.values(S.hall.spots).includes(r)).pop(), i = order.indexOf(id), j = order.indexOf(last);
    if (i >= 0 && j >= 0) { [order[i], order[j]] = [order[j], order[i]]; S.hall.wings = order; }
  }
  leaveSpot(id); S.hall.spots[side] = id;
  cur.spot = null; cur.into = null; cur.hallv = 'main'; touch(); haptic('good', 'ok'); paintCur();
}
// An empty side tapped: the exhibit picked up goes there; with none, an exhibit or a wing.
function openSide(side) {
  const row = WINGS.find(w => w[0] === side); if (!cur || !row) return;
  if (cur.spot) { putInSpot(cur.spot, side); return; }
  if (cur.into === side) { cur.into = null; haptic('tap'); paintCur(); return; }
  confirmAction({ title: 'What goes here?', yes: 'Put an exhibit here', run: () => { if (cur) { cur.into = side; paintCur(); } },
    alt: `Add ${row[1]} ${coins(CUR.hall)}`, runAlt: () => { if (cur) cur.into = null; addHall(side); paintCur(); } });
}
// A new wing off the great hall, through a passage (asked first: it costs drops). A room picked up stays picked up, to go there next.
function addHall(id) {
  const row = WINGS.find(h => h[0] === id); if (!cur || !row || Array.isArray(S.hall.areas[id])) return;
  const there = curWings().find(w => w.id === S.hall.spots[id] && hallOfRoom(S.hall, w.id) === 'main');   // the exhibit standing there
  confirmBuy({ title: `Add ${/^[aeiou]/i.test(row[1]) ? 'an' : 'a'} ${row[1].toLowerCase()}?`, sub: `A passage leads from the lobby to a new wing for your exhibits.${there ? ` ${there.name} moves to a regular spot.` : ''}`, cost: CUR.hall, run: () => {
    if (Array.isArray(S.hall.areas[id]) || !pay(CUR.hall)) return;
    if (there) appendRoom(there.id);
    delete S.hall.spots[id];
    S.hall.areas[id] = []; track('wing', { id });
    touch(); haptic('perfect', 'coin'); paintCur(); toast(`${row[1]} added`);
  } });
}
// Two rooms trade places round the hall, for free (Jared, 2026-12-22), seen on the map: each glides to its new arch.
function swapRooms(a, b) {
  const ws = curWings(), A = ws.find(w => w.id === a), B = ws.find(w => w.id === b); if (!cur || !A || !B || A === B) return;
  const hall = hallOfRoom(S.hall, a); if (hallOfRoom(S.hall, b) !== hall) return;
  const now = savedRoomOrder(), i = now.indexOf(a), j = now.indexOf(b); if (i < 0 || j < 0) return;
  const at = id => { const c = app.querySelector(`.cumaproom[data-v="${id}"]`); return c ? c.getBoundingClientRect() : null; }, ra = at(a), rb = at(b);
  const L = hall === 'main' ? null : S.hall.areas[hall];
  if (L) { const u = L.indexOf(a), v = L.indexOf(b); [L[u], L[v]] = [L[v], L[u]]; } else { [now[i], now[j]] = [now[j], now[i]]; S.hall.wings = now; for (const [w, id] of Object.entries(S.hall.spots)) if (id === a || id === b) S.hall.spots[w] = id === a ? b : a; }
  if (cur) cur.spot = null; touch(); paintCur();
  if (ra && rb && !matchMedia('(prefers-reduced-motion: reduce)').matches) for (const [id, from] of [[a, ra], [b, rb]]) {
    const c = app.querySelector(`.cumaproom[data-v="${id}"]`); if (!c) continue; const to = c.getBoundingClientRect();
    c.animate([{ translate: `calc(-50% + ${from.left - to.left}px) calc(-50% + ${from.top - to.top}px)`, zIndex: 3 }, { translate: '-50% -50%', zIndex: 3 }], { duration: 420, easing: 'cubic-bezier(.3, 1.2, .5, 1)' });
  }
  haptic('good', 'ok');
}
// Dragging a painting on the plan onto another spot (the museum sheet's or the hang sheet's): a ghost under the finger,
// the spot under it lit, let go to swap. A press that does not move is a tap (the click carries on as ever).
let drag = null;
app.addEventListener('pointerdown', e => {
  if (e.button && e.pointerType === 'mouse') return;
  const s = cur && e.target.closest('.cufloor .cuslot.full:not(.kr):not(.try)');      // a piece on the floor plan: to another spot of its kind
  if (s) { drag = { c: s, id: s.dataset.v, slot: true, x0: e.clientX, y0: e.clientY, on: false, ghost: null, over: null, pid: e.pointerId }; return; }
  const m = cur && e.target.closest('.cumap .cumaproom');                     // a room on the museum map: onto another room, to trade places
  if (m) { drag = { c: m, id: m.dataset.v, room: true, x0: e.clientX, y0: e.clientY, on: false, ghost: null, over: null, pid: e.pointerId }; return; }
  const c = e.target.closest('.cuplan .cucell'); if (!c) return;
  const hangOn = !!(hang && c.dataset.act === 'hangpic');
  if (c.classList.contains('wait') && !hangOn) return;                     // an empty frame is a place to go, not a thing to move
  if (hangOn && c.dataset.v !== hang.id && !(hang.intro && S.pt.done[c.dataset.v])) return;   // hanging: only the new painting moves (the intro: either of the first paintings)
  drag = { c, id: c.dataset.v, x0: e.clientX, y0: e.clientY, on: false, ghost: null, over: null, pid: e.pointerId };
});
app.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.pid) return;
  const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
  if (!drag.on) {
    if (Math.hypot(dx, dy) < 8) return;
    drag.on = true; const r = drag.c.getBoundingClientRect();
    const g = drag.c.cloneNode(true); g.className = drag.slot ? 'cughost slot' : drag.room ? 'cughost room' : 'cughost'; g.removeAttribute('data-act'); g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
    drag.ox = drag.x0 - r.left; drag.oy = drag.y0 - r.top; drag.ghost = g; document.body.appendChild(g); drag.c.classList.add('lift'); haptic('tap');
  }
  e.preventDefault();
  drag.ghost.style.left = (e.clientX - drag.ox) + 'px'; drag.ghost.style.top = (e.clientY - drag.oy) + 'px';
  const t = document.elementFromPoint(e.clientX, e.clientY), slot = t && t.closest('.cuplan :is(.cul, .cur, .cuend)');
  const over = !t ? null : drag.room ? t.closest('.cumap .cumaproom, .cumap .cumapwing, .cumap .cumapdoor.back, .cuhalls .cuhall, .cumove .cumoveto') : drag.slot ? t.closest('.cufloor .cuslot') : t.closest('.cuplan .cucell') || (slot && slot.querySelector('.cucell'));
  const ok = over && over !== drag.c && !(drag.room && !over.classList.contains('cumaproom') && over.dataset.v === hallOfRoom(S.hall, drag.id)) && (!drag.slot || slotKind(over.dataset.v) === slotKind(drag.id)) ? over : null;
  if (ok !== drag.over) { if (drag.over) drag.over.classList.remove('over'); drag.over = ok; if (ok) { ok.classList.add('over'); haptic('tap'); } }
}, { passive: false });
function dragEnd(e, drop) {
  if (!drag || (e && e.pointerId !== drag.pid)) return;
  const d = drag; drag = null;
  if (!d.on) return;                                                       // a tap: the click does it
  d.ghost.remove(); d.c.classList.remove('lift'); if (d.over) d.over.classList.remove('over');
  dragClick = Date.now();
  if (!drop || !d.over) return;
  const to = d.over.dataset.v;
  if (d.room) { if (cur) { cur.spot = null; cur.into = null; if (d.over.classList.contains('cumaproom')) swapRooms(d.id, to); else if (d.over.classList.contains('add')) putInSpot(d.id, to); else moveRoom(d.id, to); } return; }
  if (d.slot) {                                                            // the piece to that spot; what stood there comes back to this one
    if (!cur) return; const a = pieceAt(S.hall, cur.x.id, d.id), b = pieceAt(S.hall, cur.x.id, to); if (!a) return;
    setSlot(cur.x.id, to, a.id); setSlot(cur.x.id, d.id, b ? b.id : ''); cur.try = null; cur.slot = to; placed(to);
  }
  else if (cur) { cur.sel = null; swapPlan(cur.x, d.id, to); }
  else if (hang) { if (hang.intro && S.pt.done[d.id]) hang.id = d.id; const p = paintingOf(hang.id), x = p && exhibitOf(p.ex); if (x) { S.hall.hung[p.id] = true; swapPlan(x, d.id, to); } }
}
let dragClick = 0;                                                         // the click that ends a drag does nothing
app.addEventListener('pointerup', e => dragEnd(e, true));
app.addEventListener('pointercancel', e => dragEnd(e, false));
// A painting full screen (src/viewer.js). cols: the player's colors, or null for the original.
const ZBADGE = '<span class="zbadge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5"/></svg></span>';
function viewPainting(p, cols) {
  const who = p.by ? `${p.by}${p.year ? `, ${String(p.year).replace(/^c\.\s*/, '')}` : ''}` : '';
  const sub = cols ? `Painted by you${who ? ` · inspired by ${who}` : ''}` : who ? `The original · ${who}` : 'The original';
  openViewer(p, cols || p.colors.map(c => c.c), { title: p.name, sub });
}
// A finished painting's share card, made ready before the tap (the share sheet needs the tap itself).
function hallShare(p, d) {
  prepShare(`${p.id}|${d.avg}|${d.cols.map(String).join(';')}`, { name: p.name, credit: p.by ? `After ${p.by}, ${p.title}, ${p.year}` : '', painting: p, cols: d.cols, stars: starsOf(d.avg), avg: d.avg, wordmark: WORDMARK, ar: p.w / p.h });
}
function hallHtml() {
  const tour = touring(), tb = tour ? tourHtml() : '', pick = tourFree && freeDue() ? freeHtml() : '';
  if (h3On()) return `<div class="scr hall h3${tour ? ' touring' : ''}"><div class="h3chip"${S.pt.tour === 'new' ? ' inert' : ''}><div class="h3top">${lvBadge()}${walletChip()}${GEAR_TOP}</div>${tour ? '' : mshareBtn() + decoBtn()}</div>${pick || tb}${curHtml()}${mshareHtml()}</div>`;
  const has = x => x.paintings.some(p => S.pt.done[p.id]), wings = hallWings();
  const x = wings.find(w => w.id === S.hall.wing) || wings.find(has) || wings[0];
  S.hall.wing = x.id;
  const p = hallPick && paintingOf(hallPick), d = p && S.pt.done[p.id];
  const top = topBar({ back: backBtn(d ? 'hallback' : 'hallout'), title: 'Your museum' });
  if (d) {
    hallShare(p, d);
    return `<div class="scr hall">${top}${closeHtml(p, d, exhibitOf(p.ex) || x)}</div>`;
  }
  const chips = wings.length > 1 ? `<div class="hwings scroll">${wings.map(w => `<button class="hwing${w === x ? ' on' : ''}" data-act="hallwing" data-v="${w.id}">${w.name}</button>`).join('')}</div>` : '';
  return `<div class="scr hall">${top}${tour ? '' : guestLink()}<div class="hstrip scroll" data-wing="${x.id}"><div class="hpad">${wingHtml(x, S.pt.done, S.hall)}</div></div>${chips}${tour ? '' : `<div class="hdeco"><button class="exbtn" data-act="exhibits">Exhibits</button>${paintNext() ? '<button class="exbtn" data-act="paintmore">Paint more</button>' : ''}${mshareBtn()}${decoBtn()}</div>`}${pick || tb}${curHtml()}${mshareHtml()}</div>`;
}
// The 3D walk-through (src/hall3d.js, built from hall3d/ with `npm run build` there): loaded the first time the hall opens,
// it lies under #app, which goes see-through over it. Where there is no WebGL (or it fails to load) the flat hall stays.
let h3 = null, h3Load = null, h3Shown = false, h3Gl = null;
function h3On() {
  if (h3Gl === null) { try { const c = document.createElement('canvas'); h3Gl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { h3Gl = false; } }
  return h3Gl;
}
function h3Opts() {
  const pv = pvHall();
  return {
    ...guestOptions(),
    exhibits: EXHIBITS, open: hallWings().map(x => x.id).filter(id => !tourBuild || id !== S.pt.tourTo), done: S.pt.done, draw: hallPicture, sound: !!prefs.sfx, hint: !touring() && (S.hall.v3 || 0) <= 3,
    guide: S.pt.tour === 'walk' ? FIRST_ID : S.pt.tour === 'soon' && !tourFree ? 'soon' : null,
    tour: touring(), reveal: S.pt.tour === 'new' && !tourBuild ? S.pt.tourTo : null,
    visits: { perDrop: HALL.perDrop, capH: HALL.capMs / 3600e3 },   // for the visitors' card (tap the count)
    order: S.hall.order, deco: pv.deco, centre: pv.centre, door: pv.door, centres: pv.centres, areas: S.hall.areas, spots: S.hall.spots, focus: h3Focus, enter: h3Enter,
    // decorating in the room: its spots show there; a tap picks one, a drag takes a piece to another of its kind
    decoRoom: curHalf() ? cur.x.id : null, trySlot: cur && cur.try && cur.try.k === 'piece' ? cur.try.slot : null,
    spot: selectDecorSpot,
    move: (from, to) => {
      if (!curPieces() || from === to || slotKind(from) !== slotKind(to)) return;
      cur.moveSlot = null;
      const t = cur.try;
      if (t && t.k === 'piece' && t.slot === from) { t.slot = to; cur.slot = to; haptic('good', 'ok'); paintCur({ room: cur.x.id, slot: to }); return; }
      const a = pieceAt(S.hall, cur.x.id, from), b = pieceAt(S.hall, cur.x.id, to); if (!a) return;
      setSlot(cur.x.id, to, a.id); setSlot(cur.x.id, from, b ? b.id : ''); cur.try = null; cur.slot = to; placed(to);
    },
    pick: id => { if (cur || !EXHIBITS.some(e => e.id === id)) return; haptic('tap'); S.pt.room = id; fromHall = 'exhibit'; go('exhibit'); }, room: id => { curRoom = id; musicTune(); tourAt(id); }, area: id => { curArea = id || 'main'; musicTune(); },
    leave: () => { haptic('tap'); leaveHall(); },
    paintMore: !touring() && paintNext() ? paintMore : null,
    soon: addExhibit,
    arrange: touring() ? null : () => openCur('spot'),
    canAdd: canAddExhibit(),
    paint: id => { haptic('tap'); ptOpen(id); },
    repaint: id => { haptic('tap'); ptOpen(id, true); },
    view: id => { const p = paintingOf(id), d = p && S.pt.done[id]; if (!d || S.screen !== 'hall') return; haptic('tap'); viewPainting(p, d.cols); },
    quick: id => { const p = id && paintingOf(id), d = p && S.pt.done[id]; hallPick = d ? id : null; if (d) hallShare(p, d); if (S.pt.tour === 'seen') { if (d) seenLook = true; else if (seenLook) { clearTimeout(seenTimer); seenTimer = setTimeout(tourSoon, 1200); } } },
    share: async id => {
      if (S.screen !== 'hall' || hallPick !== id) return; haptic('tap');
      const r = await shareNow(); track('share', { id, from: 'hall', r: r || 'ok' });
      if (r === 'saved') toast('Picture saved'); else if (r === 'again') toast('Ready: tap Share again'); else if (r === 'failed') toast('Could not share');
    }
  };
}
// Stood in the starters' room on the first walk: give the player time to see their paintings.
function tourAt(id) {
  const t = S.pt.tour;
  const on = to => { S.pt.tour = to; touch(); haptic('good'); setTimeout(() => { if (S.screen === 'hall') render(); }, 0); };   // not from inside the hall's own frame
  if (t === 'walk' && id === FIRST_ID) on('seen');
}
function openFirstExhibit(x) {
  tourFree = false;
  S.pt.tourTo = x.id;
  S.hall.wing = x.id;
  const finish = () => { S.pt.tour = 'done'; go('exhibit'); };
  if (!h3Shown) { finish(); return; }
  const opening = () => S.screen === 'hall' && S.pt.tour === 'new' && S.pt.tourTo === x.id;
  tourBuild = true;
  S.pt.tour = 'new';
  touch();
  render();
  const reveal = () => {
    tourBuild = false;
    if (opening()) render();
  };
  const done = () => { if (opening()) finish(); };
  if (h3Shown && h3.revealRope) h3.revealRope(reveal, done);
  else { tourBuild = false; done(); }
}
// Out of the hall: to the room of the painting just hung, else the list of exhibits.
function leaveHall() { tourFree = false; if (touring()) { S.pt.tour = 'done'; save(); } const x = hungRoom && exhibitOf(hungRoom); if (x && exhibitOpen(x, S.pt.done)) { S.pt.room = x.id; go('exhibit'); } else go('gallery'); }
// The hall opened on one painting: the 3D hall walks to it; the flat one opens its room.
function hallFocus(id) { const p = paintingOf(id); if (!p || !S.pt.done[id]) return; h3Focus = id; if (p.ex) S.hall.wing = p.ex; }
function h3Sync() {
  const want = !bookView && S.screen === 'hall' && h3On();
  if (!want) { if (h3 && h3Shown) { decoSync(); h3.closeHall(); h3Shown = false; } document.body.classList.remove('h3on', 'h3deco', 'cutall', 'h3card', 'h3tour'); return; }
  document.body.classList.add('h3on');
  if (!h3) {
    if (!h3Load) h3Load = import('./hall3d.js').then(m => { h3 = m; }, () => { h3Gl = false; }).then(() => { h3Load = null; if (S.screen === 'hall') render(); });
    return;
  }
  if (!h3Shown) { S.hall.v3 = (S.hall.v3 || 0) + 1; save(); }
  if (h3Shown) h3Enter = false;
  try { h3.openHall(h3Opts()); h3Shown = true; h3Focus = null; h3Enter = false; decoSync(); }
  catch (e) { try { h3.closeHall(); } catch (e2) { /* no matter */ } h3Shown = false; h3Gl = false; document.body.classList.remove('h3on'); render(); }
}
// Decorating in the room: the hall's view makes way for the sheet and looks at the room, or the spot, being done up.
let decoOn = false;
function decoSync() {
  const half = S.screen === 'hall' && curHalf();
  document.body.classList.toggle('h3deco', half); document.body.classList.toggle('h3tour', touring()); document.body.classList.toggle('cutall', half && cur.tab === 'spot');
  if (!h3 || !h3Shown) { decoOn = false; return; }
  const map = half && cur.tab === 'spot' ? cur.hallv || (cur.x.hall ? cur.x.area : null) : null, far = map && (map === 'main' || Array.isArray(S.hall.areas[map])) ? map : null;   // the map is on a hall: stood in it
  if (far) { decoOn = true; h3.decoView(far === 'main' ? { room: 'hall', kinds: [] } : { room: 'hall:' + far, area: far, kinds: [] }); }
  else if (half) {
    const { x, tab, sk } = cur;
    const look = ['door', 'ceiling', 'height'].includes(tab) || (x.hall && ['wall', 'floor'].includes(tab)) ? tab
      : tab === 'wall' && sk === 'font' ? 'title'
        : tab === 'lighting' ? (cur.lk === 'fixture' && normDeco(pvHall().deco[x.id]).fixture === 'chandelier' ? 'chandelier' : 'lighting') : '';
    decoOn = true;
    h3.decoView({ room: x.id, area: x.hall ? x.area : null, slot: curPieces() ? cur.slot : null, close: cur.guest != null, kinds: curKinds(), look });
  }
  else if (decoOn) { decoOn = false; h3.decoView(null); }
}
// A change made in the sheet, shown in the 3D room straight away (only while furnishing or styling there).
function h3Live(fx) {
  if (!h3 || !h3Shown || S.screen !== 'hall') return;
  if (curHalf() || decoOn) { try { const o = h3Opts(); o.fx = fx || null; h3.openHall(o); } catch (e) { /* the sheet still works */ } }
  decoSync();
}
// No museum yet: nobody is on the way, so the visitors' clock starts only once it opens.
const hallIdle = () => { if (!museumOpen()) S.hall.at = Date.now(); };

// An exhibit's room: its paintings, and (the first time in, or from the "i" at the top) its card: what this art is and
// the paints it was made with, which are the pots here.
let card = false;                                  // the card reopened from the room
function exhibitCardHtml(x) {
  const pots = x.keys.map(k => `<span class="xpot"><i style="background:${rgb(PM_PAINT[k].c)}"></i>${(x.card.pots && x.card.pots[k]) || PM_PAINT[k].name}</span>`).join('');
  return `<div class="unl xin" role="dialog" aria-label="${x.long}"><div class="unlcard">
    <p class="xinh">${x.name}</p>
    <p class="xinsay">${x.card.say}</p>
    <div class="xpots">${pots}</div>
    ${cardBtns(x)}
  </div></div>`;
}
// The card's buttons (Jared, 2026-12-15, in place of the "Meet the paints" warm-up): start a painting, or practise the
// room's paints in Endless (its Paints set picked). Seen before: back to the paintings, or the same practice.
function cardBtns(x) {
  const prac = x.first ? '' : `<button class="big warmbtn" data-act="expractice">Practice paints in Endless</button>`;
  if (!S.pt.seen[x.id] && S.pt.tourTo === x.id) return `<button class="big pmgo next" data-act="exgo">Choose a ${x.noun} ›</button>${prac}`;
  if (!S.pt.seen[x.id]) return `<button class="big pmgo next" data-act="expaint">Start a ${x.noun} ›</button>${prac}`;
  return `<button class="big pmgo next" data-act="exgo">Back to the ${x.noun}s</button>${prac}`;
}
function exhibitHtml() {
  const x = exhibitOf(S.pt.room), n = x.paintings.length, done = x.paintings.filter(p => S.pt.done[p.id]).length;
  const info = `<button class="back xinfo" data-act="exinfo" aria-label="About this exhibit"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.6" r="2.2" fill="#1c2a4a"/><path d="M12 10.5v9" fill="none" stroke="#1c2a4a" stroke-width="3.6" stroke-linecap="round"/></svg></button>`;
  return `<div class="scr gal room">${topBar({ back: backBtn(fromHall === 'exhibit' ? 'tohall' : 'gallery'), title: x.name, sub: done ? `${done} of ${n} painted` : x.first ? '' : x.when, extra: info, below: true })}
    <div class="galgrid scroll">${paintingsByLevel(x).map(tile).join('')}</div>${!S.pt.seen[x.id] || card ? exhibitCardHtml(x) : ''}</div>`;
}

// A painting under way. While mixing, the box holds the painting (the part being painted pulsing) over the table (the
// color to match, the bowl); after a mix the painting takes the whole box and the color just mixed is brushed into its
// shapes. A tap on the painting swaps the two views (no button for it: both are on show; Jared's call).
// The painting shows on every screen size. o: anim (the mix is playing on the table), fill (the paint
// is going on), justAdded.
function paintHtml(o = {}) {
  const p = paintingOf(S.pt.open), r = ptRound(), res = r.res, n = p.colors.length;
  const i = Math.min(res ? res.i : r.cols.length, n - 1), k = p.colors[i], last = res && r.cols.length >= n;
  const art = o.fill ? true : o.anim ? false : (!!res !== peek);
  const shown = o.anim ? r.cols.slice(0, i) : r.cols;            // the new paint shows only once the mix has played
  const M = mixerParts(r, !!o.anim, { justAdded: o.justAdded, keys: p.keys, order: p.keys, noPts: true, nudge: BANDS[0].at, nextLabel: last ? 'Finish ›' : 'Next ›', nextCls: res && !o.anim && !o.fill && ptAuto() ? ' auto' : '' });

  // A mix that reached a level: "Level N!" over the painting once its paint is on (the result at rest), which waits a little longer for it (PT_LV).
  const lvB = res && res.lvUp && art && !o.fill && !o.anim && !res.bfx ? `<div class="burst lv"><span>Level ${res.lvUp}!${res.coins ? `<small>+${coins(res.coins)}</small>` : ''}</span></div>` : '';
  // The top bar: the level and its bar, as in Endless (Jared: no "4 of 8" counter). While the mix plays it keeps the old
  // figure; as the paint goes on (the fill) the bar fills by the points with "+N"; at rest it stands at the new figure.
  const xpNow = res && o.anim ? S.xp - (res.xp || 0) : S.xp;
  const top = topBar({ back: backBtn('room'), lv: [xpNow, res && o.fill && res.xp > 0 ? S.xp - res.xp : null, res && !o.anim ? res.xp || 0 : 0, res && res.lvUp],
    wallet: walletChip(res && o.anim && res.b0 != null ? res.b0 : S.econ.b, res && !o.anim && res.bfx ? res.db || 0 : 0), extra: guideBtn() });
  const box = art
    ? `<div class="pmbox art" data-act="peek">${paintingSvg(p, r.cols, { cur: res ? -1 : i, fill: o.fill ? i : -1, cls: 'lg' })}${lvB}</div>`
    : `<div class="pmbox split" style="--ar:${ratioOf(p)}"><button class="ptview" data-act="peek" aria-label="The painting alone">${paintingSvg(p, shown, { cur: res ? -1 : i, cls: 'lg' })}</button>${M.burst}</div>`;
  // With the painting alone on show the palette is put away, and the result is said under the picture.
  const under = art ? M.line + M.recipe : M.palette(table(r, !!o.anim, !!o.justAdded, true, !!o.trial));
  // The painting's name sits over the picture, not in the top bar (Jared, 2026-12-15).
  const name = `<h2 class="ptname">${p.name}</h2>`;
  return `<div class="scr play paint" style="${M.vars};--pa:${PT_AUTO}ms">${top}${name}${box}${under}${M.btns}</div>`;
}

// The finished screen's Share button (top right): the iPhone share icon, a box with an arrow out of it, and the word.
const SHARE_BTN = `<button class="back share" data-act="share" aria-label="Share this painting"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M8 11H6.5A1.5 1.5 0 0 0 5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H16"/></svg><span>Share</span></button>`;
// A finished painting: yours over the original, the average match and its stars. Just finished (S.pt.last) it is that
// version; opened from the gallery, the best one kept.
const lastResult = id => S.screen === 'done' && S.pt.last?.id === id ? S.pt.last : null;
const canHangResult = p => !!(p && lastResult(p.id) && S.pt.done[p.id] && exhibitOf(p.ex)) && museumOn() && S.pt.tour !== 'hang' && !touring();
function doneHtml(anim) {
  const p = paintingOf(S.pt.open), L = lastResult(p.id), d = L || S.pt.done[p.id], best = S.pt.done[p.id];
  const n = p.colors.length, st = starsOf(d.avg), nx = nextStop(p), gift = nx && nx.x && !S.pt.seen[nx.x.id];
  const note = L ? (L.first ? '' : L.best ? 'New best!' : `Best ${best.avg}%`) : `Painted ${best.n} time${best.n === 1 ? '' : 's'}`;
  const pct = anim ? `<b class="cnt" data-delay="500" data-ms="700">${d.avg}</b>` : `<b>${d.avg}</b>`;
  const next = `<button class="big pmgo next${gift ? ' gift' : ''}" data-act="nextpt"${nx ? '' : ' disabled'}>${gift ? 'New exhibit ›' : nx && nx.x ? 'Exhibit ›' : nx && nx.g ? 'Paintings ›' : 'Next ›'}</button>`;
  // Just finished: what it added to the level, the level's bar filling by it ("+N" beside it, a gold "Level N" where it reached one).
  let lvl = '';
  if (L && L.xp > 0) {
    const now = levelAt(S.xp), was = levelAt(Math.max(0, S.xp - L.xp)), up = now.lv > was.lv, pc = (n, of) => `${(100 * n / of).toFixed(2)}%`;
    lvl = `<div class="dlv${anim ? ' late' : ''}" style="--t:900ms"><b${up ? ' class="up"' : ''}>Level ${now.lv}</b><div class="lvbar${now.need <= 24 ? ' tk' : ''}${anim ? (up ? ' grow up' : ' grow') : ''}" style="--n:${now.need};--from:${pc(up ? 0 : was.into, now.need)};--to:${pc(now.into, now.need)};animation-delay:900ms" role="img" aria-label="${now.into} of ${now.need} points to level ${now.lv + 1}"><i style="animation-delay:900ms"></i></div><em class="lvplus in">+${L.xp} XP</em></div>`;
  }
  const cred = p.by ? `<p class="dcred">After ${p.by}, <i>${p.title}</i>, ${p.year}</p>` : '';
  const yours = paintingSvg(p, d.cols, { cls: 'lg', label: `${p.name}: yours` }), orig = paintingSvg(p, p.colors.map(c => c.c), { cls: 'lg', label: `${p.name}: the original` });
  prepShare(`${p.id}|${d.avg}|${d.cols.map(String).join(';')}`, { name: p.name, credit: p.by ? `After ${p.by}, ${p.title}, ${p.year}` : '', painting: p, cols: d.cols, stars: st, frame: FRAMES[st], avg: d.avg, wordmark: WORDMARK, ar: p.w / p.h });
  const canHang = canHangResult(p);
  return `<div class="scr done${anim ? ' fresh' : ''}${p.by ? ' ex' : ''}${p.w < p.h ? ' tall' : ''}">${topBar({ back: canHang ? '<span class="back nob"></span>' : backBtn('room'), title: p.name, sub: note, below: true, extra: SHARE_BTN })}
    <div class="dpair"><figure class="frame ${FRAMES[st]} zoomable" data-act="view" data-v="yours" role="button" aria-label="See yours full screen">${yours}${ZBADGE}<figcaption>Yours</figcaption></figure><figure class="frame plain zoomable" data-act="view" data-v="orig" role="button" aria-label="See the original full screen">${orig}${ZBADGE}<figcaption>Original</figcaption></figure></div>
    <div class="dscore">${cred}${stars(st)}<p class="dpct">${pct}% match</p>${lvl}${L && L.coins ? `<p class="dcoins${anim ? ' late' : ''}" style="--t:1300ms">+${coins(L.coins)}</p>` : ''}${L?.first && p.ex === FIRST_ID && museumPreview() ? '<p class="dmuseum">One more painting to open your museum.</p>' : ''}</div>
    ${canHang ? `<div class="hangrow${anim ? ' late' : ''}" style="--t:1500ms"><button class="big hangbtn" data-act="hang">Hang it in your museum</button><button class="big pmgo next" data-act="hangnext">Choose next painting</button></div>` : `<div class="pmbtns three"><button class="big" data-act="room">Back to room</button><button class="big" data-act="again">Again</button>${next}</div>`}${hang && hang.id === p.id && !hang.intro ? hangSheet(p) : !canHang && S.hallGift && museumOn() && hallAny(S.pt.done) ? hallGiftHtml(p, d.cols, anim) : ''}</div>`;
}
// The first painting ever finished: once its score has landed, a card says it belongs in the gallery and takes the
// player there (the hall opens with it). Kept in the save until Go, so a reload shows it again.
function hallGiftHtml(p, cols, anim) {
  return `<div class="unl hgift${anim ? ' late' : ''}" role="dialog" aria-label="Your museum"><div class="unlcard">
    <p class="unlh">Wow!</p>
    <div class="unlpic">${paintingSvg(p, cols, { cls: 'thumb', label: p.name })}</div>
    <p class="unlname">Nice painting!</p>
    <p class="unlsay">Hang it in your museum and people will come to see it.</p>
    <button class="big pmgo next" data-act="hallgo">Go to your museum ›</button>
  </div></div>`;
}
// Where Next leads from a finished painting: { p } the next one in its room not painted yet; with the room all painted,
// { x } an open exhibit with something left to paint (the ones this room opens first); else nothing.
function nextStop(p) {
  const q = (exhibitOf(p.ex) ? paintingsByLevel(exhibitOf(p.ex)) : roomOf(p)).find(o => o.id !== p.id && !S.pt.done[o.id]); if (q) return { p: q };
  const left = x => exhibitOpen(x, S.pt.done) && x.id !== p.ex && x.paintings.some(o => !S.pt.done[o.id]);
  const x = exhibitsByLevel(opensAfter(p.ex)).find(left) || exhibitsByLevel(EXHIBITS).find(left);
  return x ? { x } : EXHIBITS.some(e => !exhibitOpen(e, S.pt.done)) ? { g: true } : null;   // { g }: rooms to buy in the gallery
}
// The hall's Paint more: a painting already begun (the last one opened first), else the first one left in the room stood in,
// else in the open rooms, easiest first; with those all painted, the gallery's rooms to buy ({ g }), or nothing.
function paintNext() {
  const rooms = exhibitsByLevel(hallWings()), all = rooms.flatMap(paintingsByLevel).filter(p => !S.pt.done[p.id]);
  const begun = all.filter(p => S.pt.cur[p.id]?.cols?.length), here = curRoom || FIRST_ID;
  const p = begun.find(o => o.id === S.pt.open) || begun[0] || all.find(o => (o.ex || FIRST_ID) === here) || all[0];
  return p ? { p } : EXHIBITS.some(e => !exhibitOpen(e, S.pt.done)) ? { g: true } : null;
}
function paintMore() { const n = paintNext(); if (!n) return; haptic('tap'); if (n.p) ptOpen(n.p.id); else go('gallery'); }
// Back to the room a painting hangs in.
function toRoom() { const p = paintingOf(S.pt.open); if (p && p.ex) { S.pt.room = p.ex; go('exhibit'); } else go('gallery'); }
function hangFinished(p) {
  S.hall.hung[p.id] = true;
  GUESTS.forEach((g, i) => {
    if (g.kind === 'hang' && g.target === p.id && S.guests.accepted[i]) guestPaid(i);
  });
  hang = null;
  if (S.pt.last?.id === p.id) S.pt.last = null;
  S.hallGift = false;
  haptic('good');
}

function statsText() {
  const d = t => new Date(t);
  const when = t => d(t).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const avg = avgOf, min = ms => Math.round((ms || 0) / 60000);
  const all = S.sessions.flatMap(s => s.scores);
  const lines = [
    'Paint Mix test stats',
    `Exported ${when(Date.now())}`,
    `Sessions ${S.sessions.length} · Endless: rounds ${S.rounds} · points ${S.points} · level ${level()} (${levelAt(S.xp).into} of ${levelAt(S.xp).need} points into it)`,
    `Best streak ${S.best} · perfect (100%) ${S.exact || 0} · ${BANDS[0].at}%+ ${S.perfect} · good (${GOOD}%+) ${S.good} · average match ${avg(all)}%`,
    `Paints ${paints().length} of ${PM_ENDLESS.length}: ${paintNames(paints())}`,
    `Brushes ${S.econ.unlimited ? 'unlimited' : `${S.econ.b} of ${ECON.max}`} · drops ${S.econ.coins} · broken ${S.econ.st.broke} · given back ${S.econ.st.back} · ran out ${S.econ.st.outs} · refills ${S.econ.st.refills} · drops earned ${S.econ.st.coinsIn}, spent ${S.econ.st.coinsOut}${Object.keys(S.econ.open).length ? ` · exhibits bought: ${Object.keys(S.econ.open).join(', ')}` : ''}`,
    `Total play time ${Math.round(S.sessions.reduce((t, s) => t + (s.last - s.start), 0) / 60000)} min`,
    `Time by mode: Endless ${min(S.sessions.reduce((t, s) => t + (s.te || 0), 0))} min · Paintings ${min(S.sessions.reduce((t, s) => t + (s.tp || 0), 0))} min`,
    '',
    `Paintings: ${S.pt.finished} finished (${ALL_PAINTINGS.filter(p => S.pt.done[p.id]).length} of ${ALL_PAINTINGS.length} different; starters ${PAINTINGS.filter(p => S.pt.done[p.id]).length} of ${PAINTINGS.length}${EXHIBITS.filter(x => !x.first).map(x => `, ${x.name} ${x.paintings.filter(p => S.pt.done[p.id]).length} of ${x.paintings.length}${exhibitOpen(x, S.pt.done) ? '' : ' (locked)'}`).join('')}) · ${S.pt.colors} colors mixed · ${S.pt.pts} points · ${S.pt.perfect} perfect · average match ${avg(S.sessions.flatMap(s => (s.p ? s.p.scores : [])))}%`,
  ];
  ALL_PAINTINGS.forEach(p => {
    const d = S.pt.done[p.id], r = S.pt.cur[p.id], bits = [];
    if (d) bits.push(`painted ${d.n}x, best ${d.avg}% (${starsOf(d.avg)} stars, ${d.pts} of ${p.colors.length * BANDS[0].pts} pts)`);
    if (r && r.cols.length) bits.push(`under way ${r.cols.length} of ${p.colors.length}`);
    if (bits.length) lines.push(`   ${p.name}: ${bits.join(' · ')}`);
  });
  lines.push('');
  S.sessions.slice().reverse().forEach((s, i) => {
    lines.push(`#${S.sessions.length - i} ${when(s.start)} · ${Math.max(1, Math.round((s.last - s.start) / 60000))} min (Endless ${min(s.te)}, Paintings ${min(s.tp)}) · ${s.rounds} rounds · avg ${avg(s.scores)}% · ${s.pts} pts · best streak ${s.best} · started L${s.lv}`);
    if (s.scores.length) lines.push(`   matches: ${s.scores.join(' ')}`);
    if (s.p && s.p.n) lines.push(`   paintings: ${s.p.n} colors · avg ${avg(s.p.scores)}% · finished ${s.p.done}${s.p.names && s.p.names.length ? ` (${s.p.names.join(', ')})` : ''}`, `   painting matches: ${s.p.scores.join(' ')}`);
  });
  return lines.join('\n');
}
function statsHtml() {
  return `<div class="scr stats"><h2>Test stats</h2><pre id="statspre">${statsText().replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</pre>
    <div class="row"><button class="big" data-act="home">Back</button><button class="big yel" data-act="copy">Copy as text</button></div>
    <button class="reset" data-act="reset">${resetArmed ? 'Tap again to start Endless over' : 'Start Endless over'}</button></div>`;
}

// The first brush ever broken says what happened (once).
let firstBreak = false;
function brokeSay() { if (!firstBreak) return; firstBreak = false; toast(`That broke a brush. You have ${S.econ.b} left and get a new one in ${Math.round(ECON.regenMs / 60000)} mins.`, 4600, true); app.querySelectorAll('.wchip').forEach(c => c.classList.add('tell')); }   // at the top, clear of the pots and Mix (Jared)
// The countdowns on screen tick each second; a brush coming back redraws a screen that waits on it (home, a mixing screen out of brushes).
let clockT = 0, clockB = -1, clockFree = false, clockSaved = 0;
function refreshClocks() {
  const now = Date.now(); tick(S.econ, now);
  const free = hasGrace(S.econ, now);
  if (free !== clockFree) {
    clockFree = free; save(); clockB = S.econ.b;
    // Only replace the wallet/shop, leaving an active mix and the museum camera alone.
    paintShop(); refillAlert(); clocks(); return;
  }
  if (free && now - clockSaved >= 60000) { save(); clockSaved = now; }
  if (S.econ.b !== clockB) { save(); if (!timers.length || autoWait) render({ keepTimers: autoWait }); return; }
  app.querySelectorAll('[data-clock]').forEach(el => {
    const v = el.dataset.clock === 'grace' ? graceRemaining(S.econ, now) : el.dataset.clock === 'full' ? fullIn(S.econ, now) : nextIn(S.econ, now) || 0;
    el.textContent = 'hm' in el.dataset ? clockHM(v) : clock(v);
  });
}
function clocks() {
  clearInterval(clockT); clockT = 0;
  const now = Date.now(), was = S.econ.graceUntil; tick(S.econ, now);
  if (was !== S.econ.graceUntil) save();
  clockFree = hasGrace(S.econ, now);
  clockB = S.econ.b;
  if (!clockFree && !app.querySelector('[data-clock]')) return;
  clockT = setInterval(refreshClocks, 1000);
}

// ── Meet the paints: an exhibit's warm-up ──────────────────────────────────────────────────────────────────────────────
// A few small mixes (2 or 3 squirts) built on the exhibit's own paints, one new paint at a time with the others, as
// Endless's lessons after an unlock do. Nothing is at stake: no brush breaks or comes back, no coins, no points; the
// match and the recipe show after each mix so the player sees how the paint behaves.
const WARM_N = 4, WARM_STEP = [0, 2, 3, 4];                    // steps of Endless's LESSON: 1+1, 1+2, 2+1, 1+1+1
const warmKeys = x => (x && !x.first ? x.keys.filter(k => !PM_ENDLESS.includes(k)) : []);
function warmRound(W) {
  const x = exhibitOf(W.x), ks = warmKeys(x), k = ks[W.i % ks.length], used = W.used[k] || [];
  const t = lessonTarget(k, WARM_STEP[W.i % WARM_STEP.length], x.keys, used, W.recent);
  W.used[k] = used.concat(t.with.filter(o => !used.includes(o)));
  W.recent = [t.c].concat(W.recent).slice(0, 3);
  W.round = { target: { m: t.m, c: t.c }, seq: [], res: null, cap: 4, keys: x.keys, k };
}
function warmStart(x) { S.warm = { x: x.id, i: 0, used: {}, recent: [] }; warmRound(S.warm); session(); S.screen = 'warm'; save(); render(); }
function warmHtml(o = {}) {
  const W = S.warm, x = exhibitOf(W.x), r = W.round, res = r.res, last = W.i + 1 >= WARM_N, P = PM_PAINT[r.k];
  const M = mixerParts(r, !!o.anim, { justAdded: o.justAdded, keys: x.keys, order: x.keys, noPts: true, tag: k => (k === r.k ? 'new' : ''),
    note: 'A practice mix: no brushes used', nextLabel: last ? `To the ${x.noun}s ›` : 'Next ›' });
  const top = topBar({ back: backBtn('warmback'), title: 'Meet the paints', sub: `${pname(r.k)} · ${W.i + 1} of ${WARM_N} · free`, extra: guideBtn() });
  return `<div class="scr play warm" style="${M.vars}">${top}${M.palette(table(r, !!o.anim, !!o.justAdded, false, !!o.trial) + M.burst)}${M.btns}</div>`;
}
function warmMix() {
  const W = S.warm, r = W && W.round; if (!r || r.res || !r.seq.length) return;
  const m = counts(r.seq), c = paintMix(m), sc = paintScore(c, r.target.c);
  const p2 = preOf(r);
  r.res = { ...(p2 ? { pre: p2, preC: preColor(r), add: r.seq.slice(p2) } : {}), m, c, pct: sc.pct, pts: sc.pts, band: sc.band, fx: 1 };
  track('mix', { m: 'w', pct: sc.pct, ex: W.x });
  save();
  const delay = playMix(r, m);
  render({ anim: !!delay });
  later(() => { haptic(sc.band === 0 ? 'perfect' : sc.pts ? 'good' : 'miss', resultSound(sc, false)); r.res.fx = 0; save(); render({ keepTimers: true }); }, delay ? delay + LAND_MS : 0);
}
function warmNext() {
  const W = S.warm; if (!W || !W.round.res) return;
  if (W.i + 1 < WARM_N) { W.i++; warmRound(W); touch(); render(); return; }
  S.pt.warmed[W.x] = true; S.pt.room = W.x; S.warm = null; haptic('good'); go('exhibit'); toast('Ready to paint!');
}

// ── Duet mode (debug tools): a screen to film for a TikTok duet ────────────────────────────────────────────────────────
// The top of the screen is a 9:8 stage (the half of a duet: 1080x960), holding the wordmark and the palette:
// target, mix, paints, and the match once finished. Everything below it (the buttons, the setup) is cropped away. The target is any color typed or
// picked; Mix can be pressed again and again (each try mixes what is in the bowl and keeps it), Finish scores it with the
// 100% splash. Nothing is saved and nothing counts: no brushes, points, XP or stats.
const DUET_HEX = '#714A5F', DUET_CAPS = [8, 12, 16], DUET_MAX_KEYS = 7, DUET_EVALS = 150000;
let duet = null;
const hexRgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec((h || '').trim()); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgbHex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
// The nearest mix the chosen paints can make within the bowl: every recipe up to the largest total that keeps the search
// under DUET_EVALS mixes (spectral mixing goes by the ratios, so smaller totals already cover most colors).
function duetBest(c, keys, cap) {
  const comb = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return v; };
  let top = cap; while (top > 1 && comb(top + keys.length, keys.length) > DUET_EVALS) top--;
  let best = null, bd = Infinity;
  const m = {}, walk = (i, left) => {
    if (i === keys.length) { const n = top - left; if (!n) return; const d = paintDist(paintMix(m), c); if (d < bd - 1e-9) { bd = d; best = { ...m }; } return; }
    for (let q = 0; q <= left; q++) { m[keys[i]] = q; walk(i + 1, left - q); }
    delete m[keys[i]];
  };
  walk(0, top);
  for (const k of Object.keys(best)) if (!best[k]) delete best[k];
  const bc = paintMix(best);
  return { m: best, c: bc, pct: paintScore(bc, c).pct, top };
}
function duetRound() {
  const D = duet;
  D.r = { target: { m: D.best ? D.best.m : {}, c: D.c }, seq: [], res: null, cap: D.cap, keys: D.keys, pre: 0, pp: 0, tp: null };
}
function duetSetup() { duet.best = duetBest(duet.c, duet.keys, duet.cap); duetRound(); }
function duetOpen() {
  if (!duet) { duet = { hex: DUET_HEX, c: hexRgb(DUET_HEX), keys: PM_KEYS.slice(), cap: 12, set: true }; duetSetup(); }
  S.screen = 'duet'; render();
}
function duetTarget(hex) {
  const c = hexRgb(hex); if (!c) { toast('Type a color like #714A5F'); render(); return; }
  duet.hex = rgbHex(c); duet.c = c; duetSetup(); render();
}
function duetHtml(o = {}) {
  const D = duet, r = D.r, res = r.res, anim = !!o.anim;
  const M = mixerParts(r, anim, { bands: EBANDS, noPts: true, keys: D.keys, keepLine: true });   // duet: the % stays said at 100% too
  const pre = preOf(r), n = r.seq.length;
  const st = res ? `<span ${anim ? late('dustars', M.T.say) : 'class="dustars"'}>${stars(starsOf(res.pct))}</span>` : '';   // the stars, as a finished painting gives them (Jared: % and stars after Finish); they take the paints' place on the palette
  // The palette, as the rest of the game mixes on (Jared, 2026-12-22). 9:8: the match card and the mix on the wood. 9:16: the target
  // large above the palette, as in Endless. Before Finish no % is said (Jared, 2026-12-17).
  const lr = D.frame === 'lr', tab = table(r, anim, !!o.justAdded, true, !!o.trial, lr);
  const stage = `<div class="dustage${lr ? ' lr' : ''}${res ? ' fin' : ''}"><i class="ducrop" aria-hidden="true"></i><div class="duwm">${WORDMARK}</div>${lr ? targetHtml(r, anim, !!o.trial, true) : ''}<div class="dupal">${M.palette(tab + M.burst)}${st}</div></div>`;
  const btns = `<div class="pmbtns dubtns"><button class="big" data-act="undo"${!res && n > pre ? '' : ' disabled'}>Undo</button><button class="big" data-act="clear"${!res && n > pre ? '' : ' disabled'}>Clear</button><button class="big" data-act="mix"${!res && n > pre ? '' : ' disabled'}>Mix</button><button class="big pmgo" data-act="duetfin"${!res && n ? '' : ' disabled'}>Finish</button></div>`;
  const B = D.best, dots = B ? seqOf(B.m, D.keys).map(k => `<i style="background:${rgb(PM_PAINT[k].c)}" title="${PM_PAINT[k].name}"></i>`).join('') : '';
  const chips = PM_ALL.map(k => `<button class="duk${D.keys.includes(k) ? ' on' : ''}" data-act="duetkey" data-v="${k}" style="--c:${rgb(PM_PAINT[k].c)}" title="${PM_PAINT[k].name}"><i></i>${PM_PAINT[k].name}</button>`).join('');
  const setup = D.set ? `<div class="duset">
    <label class="durow">Target <input type="color" data-duet="pick" value="${D.hex.toLowerCase()}"><input type="text" data-duet="hex" value="${D.hex}" maxlength="7" spellcheck="false" autocomplete="off"></label>
    <div class="durow">Frame <button class="dusz${D.frame !== 'lr' ? ' on' : ''}" data-act="duetframe" data-v="tb">Top/bottom 9:8</button><button class="dusz${D.frame === 'lr' ? ' on' : ''}" data-act="duetframe" data-v="lr">Side by side 9:16</button></div>
    <div class="durow">Bowl ${DUET_CAPS.map(c => `<button class="dusz${c === D.cap ? ' on' : ''}" data-act="duetcap" data-v="${c}">${c}</button>`).join('')}</div>
    <div class="dubest">Best these paints make: <b>${B.pct}%</b> <span class="recipe">${dots}</span>${B.pct < 100 ? ' <button class="dusz" data-act="duetsnap">Use it as the target</button>' : ''}</div>
    <div class="dukeys"><small>Paints (up to ${DUET_MAX_KEYS})</small>${chips}</div></div>` : '';
  return `<div class="scr duet" style="${M.vars}">${stage}<div class="ductl scroll">${btns}<div class="durow dufoot"><button class="dusz" data-act="duetback">‹ Back</button><button class="dusz" data-act="duetagain">Start over</button><button class="dusz${D.set ? ' on' : ''}" data-act="duetset">Setup</button></div>${setup}</div></div>`;
}
// Mix: mixes everything in the bowl, keeps it mixed and shows how close it is. Can be pressed again after more paint.
function duetTry() {
  const r = duet && duet.r; if (!r || r.res || r.seq.length <= preOf(r)) return;
  r.pp = preOf(r); r.pre = r.seq.length;
  const T = { mixAt: PMT.pre, col: PMT.pre + PMT.swirl };
  mixHaptic(0, T, PMT.drop); mixSound([], T, PMT.swirl, PMT.drop);
  render({ trial: true });
  later(() => { r.tp = paintScore(preColor(r), r.target.c).pct; render(); }, T.col + 260);                 // once the dab has landed on the chip (.24s from col)
}
function duetFinish() {
  const r = duet && duet.r; if (!r || r.res || !r.seq.length) return;
  const m = counts(r.seq), c = paintMix(m), sc = paintScore(c, r.target.c), exact = sc.pct >= EXACT.at, p2 = preOf(r);
  r.res = { ...(p2 ? { pre: p2, preC: preColor(r), add: r.seq.slice(p2) } : {}), m, c, pct: sc.pct, pts: sc.pts, band: sc.band, exact, fx: 1 };
  const delay = playMix(r, m);
  render({ anim: !!delay });
  // as Endless does: the landing redraw still carries the splash (fx), so it plays out; it was cleared first and the
  // Perfect splash was gone 60 ms after it came (Jared, 2026-12-23)
  later(() => { haptic(exact ? 'exact' : sc.band === 0 ? 'perfect' : sc.pts ? 'good' : 'miss', resultSound(sc, exact)); render({ keepTimers: true }); r.res.fx = 0; }, delay ? delay + LAND_MS : 0);
}
const DUET_ACT = {
  duetfin: () => duetFinish(),
  duetagain: () => { if (!duet) return; duetRound(); haptic('tap', 'clear'); render(); },
  duetback: () => go('home'),
  duetset: () => { duet.set = !duet.set; render(); },
  duetframe: el => { duet.frame = el.dataset.v; render(); },   // TikTok's left/right duet uses the standard 9:16 (Jared)
  duetcap: el => { duet.cap = +el.dataset.v; duetSetup(); render(); },
  duetsnap: () => { const B = duet.best; duet.hex = rgbHex(B.c); duet.c = B.c; duetSetup(); render(); },
  duetkey: el => {
    const k = el.dataset.v, on = duet.keys.includes(k);
    if (on && duet.keys.length <= 1) return;
    if (!on && duet.keys.length >= DUET_MAX_KEYS) { toast(`Up to ${DUET_MAX_KEYS} paints`); return; }
    duet.keys = on ? duet.keys.filter(x => x !== k) : PM_ALL.filter(x => x === k || duet.keys.includes(x));
    duetSetup(); render();
  },
};

// ── The daily color ────────────────────────────────────────────────────────────────────────────────────────────────────
// One color a day, the same for everyone (src/daily.js), in the first paintings' five paints whatever the player has
// unlocked. Every press of Mix is a try and says its match; between tries paint is added or the bowl cleared, until it is
// 100%. The score is the number of tries (Jared, 2026-12-22). No brushes, points or streak. S.daily: { n: the day, r: the
// round, tries: [{ c, pct, seq, h (hints taken for it) }] }; S.dailyLog: every day finished, { day: tries }.
// D.hints: the splashes the Hint button has locked on the palette (src/daily.js); r.lock, how many: always the first in
// the bowl, and neither Undo nor Clear takes them out.
const HINT_END = 1300;                             // the last splash is seen going in before it mixes
let dailyWin = false;                              // the 100% still being shown, before the picture of the tries
function dailyRound() {
  const n = dayNo(); let D = S.daily;
  const ok = D && Array.isArray(D.tries) && D.r && Array.isArray(D.r.seq);
  // a new day's color; not on the screen itself (a color begun before midnight can be finished), nor a day back after flying west
  if (!ok || (D.n !== n && D.n !== n + 1 && !(S.screen === 'daily' && D.tries.length))) { D = S.daily = { n, r: { seq: [], res: null, pre: 0 }, tries: [] }; dealt = true; }
  const m = dayRecipe(D.n); D.r.target = { m, c: paintMix(m) }; D.r.cap = 8; D.r.keys = PM_KEYS.slice();
  if (!Array.isArray(D.hints)) D.hints = [];
  D.r.lock = D.hints.length;
  // Every splash of the answer locked in: that is the end of it, and it mixes by itself (Jared, 2026-12-24; render() sets it off). No more paint goes in.
  D.r.shut = !D.r.res && D.r.lock === paintSum(m);
  if (D.r.lock && !D.r.res && (D.r.shut || D.hints.some((k, i) => D.r.seq[i] !== k))) { D.r.seq = D.hints.slice(); D.r.pre = 0; }   // or a save from when a hint only named a paint
  return D;
}
// Endless daily, a test (Jared, 2026-12-22: is it more fun than Endless's two mixes?): the daily's own play on one random
// color after another, from the same list. S.dend: { n, r, tries } as S.daily's, last: colors dealt lately, log: the tries
// each color took. Nothing here touches the real daily color, its record, brushes, points or the streak.
const DEND_LAST = 40;
function dendRound() {
  let D = S.dend;
  if (!D || !D.r || !Array.isArray(D.r.seq) || !Array.isArray(D.tries) || !Array.isArray(D.log)) D = S.dend = { n: null, last: [], log: [] };
  if (D.n == null) {
    let n; do n = dayNo() + 30 + Math.floor(Math.random() * 200); while (D.last.includes(n));   // never today's or the next month's daily color
    Object.assign(D, { n, r: { seq: [], res: null, pre: 0 }, tries: [], last: [...D.last, n].slice(-DEND_LAST) }); dealt = true;
  }
  const m = dayRecipe(D.n); D.r.target = { m, c: paintMix(m) }; D.r.cap = 8; D.r.keys = PM_KEYS.slice();
  return D;
}
const dendAvg = D => (D.log.reduce((a, b) => a + b, 0) / D.log.length).toFixed(1);
const dayPlay = () => (S.screen === 'dend' ? S.dend : S.screen === 'daily' ? S.daily : null);   // the one being played
function dailyHtml(o = {}) {
  const end = S.screen === 'dend', D = end ? dendRound() : dailyRound(), r = D.r, res = r.res, anim = !!o.anim, trial = !!o.trial;
  if (!end && res && !dailyWin) return dailyDoneHtml(D);
  const pre = preOf(r), n = r.seq.length, shown = D.tries.slice(0, D.tries.length - (anim || trial ? 1 : 0));   // a try joins the row once it has been seen
  const line = end && res && !anim ? `<p class="pmline ok" role="status">${triesWord(D.tries.length)} <span class="pmtail">· ${dendAvg(D)} average</span></p>` : res || trial ? '' : pre ? `<p class="pmline" role="status">${paintScore(preColor(r), r.target.c).pct}% match</p>` : !n && !shown.length && !(end ? D.log : Object.keys(S.dailyLog)).length ? '<p class="pmline note">Reach 100% in the fewest tries</p>' : '';
  const lock = r.lock || 0;
  const said = o.hint ? `<p class="pmline note hint" role="status">${pname(o.hint)} splash locked in</p>` : line;
  // a new player who starts here gets Endless's hand on a pot (Claude's pick, 2026-12-24)
  const first = !end && S.rounds === 0 && !shown.length && !Object.keys(S.dailyLog).length;
  const M = mixerParts(r, anim, { bands: EBANDS, noPts: true, keys: r.keys, line: said, first });
  const hint = !end && !res && hintsDue(r.target.m, D.hints, shown.length) > 0 ? '<button class="dhint" data-act="dailyhint">Hint</button>' : '';
  // Each try is a button: its paints go back on the palette, mixed, to go on from (Jared, 2026-12-22). at: the one there now.
  const same = q => q.slice().sort().join(''), now = pre && same(r.seq.slice(0, pre)), at = now ? shown.map(t => same(t.seq || [])).lastIndexOf(now) : -1;
  const chips = shown.map((t, i) => `<button data-act="dailytry" data-v="${i}"${t.seq && !res ? '' : ' disabled'} class="${i === at ? 'at' : ''}${i === shown.length - 1 && o.landed ? ' nw' : ''}" aria-label="Try ${i + 1}, ${t.pct}%: go on from it" style="background:${rgb(t.c)};color:${lum(t.c) < 125 ? '#fff8e8' : 'var(--ink)'}">${t.pct}</button>`).join('');
  const row = `<div class="pmrow dtrail"><div class="streak"><div class="st"><small>Tries</small><b>${shown.length}</b></div></div><div class="dchips scroll" aria-label="Your tries">${chips || (end ? `<span>Color ${D.log.length + 1}${D.log.length ? ` · ${dendAvg(D)} average` : ''}</span>` : '')}</div>${hint}</div>`;
  const full = pre && n >= r.cap;                  // no room to add to it: only Clear is left
  const btns = `<div class="pmbtns"><button class="big" data-act="undo"${!res && n > Math.max(pre, lock) ? '' : ' disabled'}>Undo</button><button class="big${full ? ' dfull' : ''}" data-act="clear"${!res && n > lock ? '' : ' disabled'}>Clear</button>`
    + (res ? `<button class="big pmgo next" data-act="${end ? 'dendnext' : 'dailysee'}"${anim ? ' disabled' : ''}>${end ? 'Next' : 'See it'} ›</button>` : `<button class="big pmgo" data-act="mix"${n > pre ? '' : ' disabled'}>Mix</button>`) + '</div>';
  return `<div class="scr play endl dailyp" style="${M.vars}">${topBar({ back: backBtn(end ? 'lab' : 'home'), title: end ? '' : dayTitle(D.n, dayNo()), below: true })}${row}${targetHtml(r, anim, trial)}${M.palette(table(r, anim, o.at != null ? o.at : !!o.justAdded, false, trial, true) + M.burst)}${btns}</div>`;
}
const lum = c => .3 * c[0] + .59 * c[1] + .11 * c[2];
// Matched: Share sends the card on screen (Jared, 2026-12-28; the text before), Text copies the tries as emoji squares.
function dailyShare(D) {
  prepShare(`daily|${D.n}|${D.tries.length}`, { draw: drawDaily, name: `Daily color ${dayName(D.n)}`, target: D.r.target.c, tries: D.tries, wordmark: WORDMARK });
}
let dailyPic = { key: '', url: '' };
function dailyDoneHtml(D) {
  dailyShare(D);
  const key = `${D.n}|${D.tries.length}`, have = dailyPic.key === key;
  if (!have) shareFile().then(f => {
    if (!f) return;
    if (dailyPic.url) URL.revokeObjectURL(dailyPic.url);
    dailyPic = { key, url: URL.createObjectURL(f) };
    const el = app.querySelector('.dpic img'); if (el) { el.src = dailyPic.url; el.hidden = false; }
  });
  const next = dayNo() > D.n, st = dailyStats(S.dailyLog, D.n), most = Math.max(...st.bars), at = Math.min(D.tries.length, 10) - 1;
  const nums = [[st.played, 'Played'], [st.avg.toFixed(1), 'Average'], [st.streak, 'Streak'], [st.best, 'Best streak']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('');
  const bars = st.bars.map((v, i) => `<div class="${i === at ? 'on' : ''}" aria-label="${i === 9 ? '10 or more tries' : triesWord(i + 1)}: ${v}"><b>${i === 9 ? '10+' : i + 1}</b><span><i style="width:${most ? 100 * v / most : 0}%">${v}</i></span></div>`).join('');
  return `<div class="scr dailyd">${topBar({ back: backBtn('home'), title: dayTitle(D.n, dayNo()), sub: next ? '' : 'New color tomorrow', below: true })}
    <div class="dpic"><img alt="Your ${triesWord(D.tries.length)}" ${have ? `src="${dailyPic.url}"` : 'hidden'}></div>
    <div class="dnums">${nums}</div>
    <div class="dbars">${bars}</div>
    ${next ? '<button class="big pmgo" data-act="dailynew">Today’s color ›</button>' : ''}
    <div class="pmbtns"><button class="big" data-act="dailytext" aria-label="Copy as text">Text</button><button class="big pmgo next" data-act="share">Share</button></div></div>`;
}
function dailyMix() {
  const D = dayPlay(), r = D && D.r; if (!r || r.res || r.seq.length <= preOf(r)) return;
  const m = counts(r.seq), c = paintMix(m), sc = paintScore(c, r.target.c), p2 = preOf(r);
  const h = (D.hints || []).length - D.tries.reduce((a, t) => a + (t.h || 0), 0);   // the hints taken for this try: its stars in the share
  D.tries.push({ c, pct: sc.pct, seq: r.seq.slice(), ...(h > 0 ? { h } : {}) });
  if (sc.pct < EXACT.at) {
    r.pp = p2; r.pre = r.seq.length; touch();
    const T = { mixAt: PMT.pre, col: PMT.pre + PMT.swirl };
    mixHaptic(0, T, PMT.drop); mixSound([], T, PMT.swirl, PMT.drop);
    render({ trial: true });
    later(() => { haptic(sc.pts ? 'good' : 'tap'); render({ landed: true }); }, T.col + PMT.slide + 40);
    return;
  }
  r.res = { ...(p2 ? { pre: p2, preC: preColor(r), add: r.seq.slice(p2) } : {}), m, c, pct: 100, pts: 0, band: 0, exact: true, fx: 1 };
  if (D === S.dend) { D.log.push(D.tries.length); track('dend', { n: D.n, tries: D.tries.length }); }
  else { S.dailyLog[D.n] = D.tries.length; dailyWin = true; track('daily', { n: D.n, tries: D.tries.length }); }
  touch();
  const delay = playMix(r, m);
  render({ anim: true });
  later(() => { haptic('exact', resultSound(sc, true)); render({ keepTimers: true, landed: true }); r.res.fx = 0; save(); if (S.screen === 'daily') later(() => ACT.dailysee(), 2200); }, delay + LAND_MS);
}

// ── Test games (Jared, 2026-12-22) ─────────────────────────────────────────────────────────────────────────────────────
// Ways to play that friends are trying against each other, opened by a link with ?test (or the debug tools) and then from
// home until Stop testing. Two and three mixes are the real Endless with prefs.mixes set, so the Gallery follows it too.
function labHtml() {
  const go = (act, v, name, sub) => `<button class="mode alt" data-act="${act}" data-v="${v}"><b>${name}</b><small>${sub}</small></button>`;
  return `<div class="scr lab">${topBar({ back: backBtn('home'), title: 'Test games' })}
    <div class="modes">${go('labmix', 2, '2 mixes', 'Endless, how it is now')}${go('labmix', 3, '3 mixes', 'Endless, one more mix before your score')}${go('dend', '', 'Endless daily', 'See your % every mix, until 100%')}</div>
    <button class="aboutbtn" data-act="labstop">Stop testing</button></div>`;
}
function labOpen() { if (!prefs.lab) setPref('lab', true); go('lab'); }

// ── Render ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
let peek = false;                                  // Paintings: the box swapped (the painting while mixing, the table after)
// Game Center (the app only, src/gamecenter.js): looked at on the quiet screens, never while mixing or painting, so
// nothing drops over a color. Not before a new player has played a little, and never with the debug tools on.
const GC_QUIET = ['home', 'gallery', 'exhibit', 'settings'];
function gameCenter(now = false) {
  if (!gcOn() || debugOn() || (!now && !GC_QUIET.includes(S.screen)) || (!now && S.rounds < 10 && !Object.keys(S.pt.done).length)) return;
  gcCheck(facts(S, { rooms: EXHIBITS, find: paintingOf, levelOf: ptLevel, starsOf }), !now);
}
function render(opts = {}) {
  gameCenter();
  if (!opts.keepTimers) { clearTimers(); autoWait = false; }
  if (S.screen !== 'play' || (paintSetsOpen && !practiceSets().length)) paintSetsOpen = false;
  if (PT_SCREENS.includes(S.screen) && ptLocked()) S.screen = 'home';      // Paintings: not before its level
  // A completed round can belong to a hidden room while a different palette is queued.
  if (S.screen === 'play' && (!S.round || (S.round.set && !practiceSet(S.round.set)))) {
    startRound();
    if (S.unlock || S.ptGift) { S.round.gift = true; save(); }
  }
  if (S.screen === 'paint') { const p = paintingOf(S.pt.open), r = ptRound(), x = p && p.ex ? exhibitOf(p.ex) : null; if (r && ptReleased(p.id) && !(x && !exhibitOpen(x, S.pt.done))) ptTarget(p, r); else S.screen = 'gallery'; }
  if (S.screen === 'done' && !(paintingOf(S.pt.open) && ptReleased(S.pt.open) && (S.pt.done[S.pt.open] || (S.pt.last && S.pt.last.id === S.pt.open)))) S.screen = 'gallery';
  if (S.screen === 'warm' && !(S.warm && S.warm.round && exhibitOf(S.warm.x) && exhibitOpen(exhibitOf(S.warm.x), S.pt.done))) { S.warm = null; S.screen = 'gallery'; }
  if (S.screen === 'daily' && !DAILY) S.screen = 'home';                  // a save left on it
  if (S.screen !== 'daily') dailyWin = false;
  if (S.screen === 'duet' && !duet) S.screen = 'home';
  if (S.screen === 'exhibit' && !(exhibitOf(S.pt.room) && exhibitOpen(exhibitOf(S.pt.room), S.pt.done))) S.screen = 'gallery';
  const was = app.querySelector('.galgrid'), keep = was && was.dataset.scr === S.screen + (S.screen === 'exhibit' ? S.pt.room : '') ? was.scrollTop : 0;
  if (S.screen !== 'stats') resetArmed = false;
  if (S.screen !== 'gallery') buyX = null;
  if (S.screen === 'hall' && !(museumOn() && hallAny(S.pt.done))) S.screen = 'gallery';
  if (S.screen !== 'hall') { hallPick = null; cur = null; tourBuild = false; }
  if (S.screen !== 'done' && !(hang && hang.intro)) hang = null;
  const strip = app.querySelector('.hstrip'), hx = strip && S.screen === 'hall' && strip.dataset.wing === S.hall.wing ? strip.scrollLeft : 0;
  const row = app.querySelector('.dchips'), rowX = row && !opts.landed ? row.scrollLeft : null;
  if (S.screen !== 'hall' && S.screen !== 'gallery') bookView = null;
  if (['gallery', 'hall', 'exhibit', 'home'].includes(S.screen)) syncGuests();
  app.innerHTML = bookView ? bookHtml() : S.screen === 'play' ? playHtml(!!opts.anim, !!opts.justAdded, opts.pop, !!opts.trial) : S.screen === 'paint' ? paintHtml(opts) : S.screen === 'gallery' ? galleryHtml()
    : S.screen === 'exhibit' ? exhibitHtml() : S.screen === 'warm' ? warmHtml(opts) : S.screen === 'duet' ? duetHtml(opts) : S.screen === 'daily' || S.screen === 'dend' ? dailyHtml(opts) : S.screen === 'lab' ? labHtml() : S.screen === 'done' ? doneHtml(!!opts.anim) : S.screen === 'stats' ? statsHtml() : S.screen === 'settings' ? settingsHtml() : S.screen === 'hall' ? hallHtml() : homeHtml();
  const list = app.querySelector('.gblist');
  if (list) {
    if (bookView.scroll == null) {      // just opened: start at a guest who has written something new
      const line = list.querySelector('.gbnew')?.closest('.gbline');
      if (line) list.scrollTop = line.offsetTop + line.offsetHeight - list.offsetTop - list.clientHeight;
    } else list.scrollTop = bookView.scroll;
  }
  if (bookView?.latest) {
    const log = app.querySelector('.gblog');
    if (log) {
      const note = log.querySelectorAll('.gbnote')[bookView.latest - 1];
      const show = () => { if (note && log.isConnected) log.scrollTop += note.getBoundingClientRect().bottom - log.getBoundingClientRect().bottom + 5; };
      show();
      document.fonts.ready.then(show);
    }
  }
  flyDab(app);
  const chips = app.querySelector('.dchips'); if (chips) chips.scrollLeft = rowX == null ? chips.scrollWidth : rowX;      // the daily color's latest try in view
  startSwirl(app);                                                       // a mix on show: the bowl's stir (src/swirl.js)
  fitHall(app);
  setArea(shop ? 'shop' : areaOf(S.screen));
  if (hx) { const now = app.querySelector('.hstrip'); if (now) now.scrollLeft = hx; }
  if (S.screen === 'exhibit' && S.pt.room === FIRST_ID && !card && !shop && !ask && freeDue() && !freeLater()) app.insertAdjacentHTML('beforeend', freeHtml());
  if (S.pt.tour === 'hang' && !shop && ['home', 'gallery', 'exhibit', 'done'].includes(S.screen)) app.insertAdjacentHTML('beforeend', hang && hang.intro ? hangSheet(paintingOf(hang.id)) : museumHtml(!!opts.anim && S.screen === 'done'));
  if (outCard) { if (outHere()) app.insertAdjacentHTML('beforeend', outHtml()); else outCard = false; }
  if (shop) app.insertAdjacentHTML('beforeend', shopHtml());
  if (guide) { if (guideKeys().length) app.insertAdjacentHTML('beforeend', guideHtml()); else guide = false; }
  if (S.screen !== 'settings') about = false;
  if (about) app.insertAdjacentHTML('beforeend', aboutHtml());
  if (ask) app.insertAdjacentHTML('beforeend', askHtml());
  if (paintSetsOpen) {
    app.querySelector('.scr').inert = true;
    app.insertAdjacentHTML('beforeend', paintSetsHtml());
    app.querySelector('.paintset[aria-pressed="true"]')?.focus();
  }
  if (cur) cur.shown = true; if (hang) hang.shown = true;
  if (app.querySelector('.pmpots')) dealt = false;
  if (opts.added) squirt(opts.added);
  if (opts.anim) countUp();
  clocks();
  h3Sync();
  musicTune();                                                     // in the hall its song; everywhere else the calm tracks
  const grid = app.querySelector('.galgrid');
  if (grid) { grid.dataset.scr = S.screen + (S.screen === 'exhibit' ? S.pt.room : ''); if (keep) grid.scrollTop = keep; }
  if (S.screen === 'home') { bindHold(); if (DAILY && S.daily && S.daily.r.res) dailyShare(S.daily); }   // the done row's Share: its picture ready before the tap
  if (S.screen === 'daily' && S.daily.r.shut && !S.daily.r.res) later(dailyMix, HINT_END);
  // Paintings: a result at rest (the paint is on, or the page came back to one) moves on by itself; Next only skips the wait.
  if (S.screen === 'paint' && !shop && !guide && !opts.anim && !opts.keepTimers && ptAuto()) { autoWait = true; later(ptNext, PT_AUTO + (ptRound().res.lvUp ? PT_LV : 0)); }
  fitNames();
  autoKick();                                                      // debug auto-mix: the next mix, by itself
}
// A tap on a pot: the tin squashes and jumps, a dollop of its paint arcs up into the bowl and lands where the new blob
// is (which plops in as it arrives, flecks flying), and the pot's count bumps. All from the tap, once.
const SQUIRT_MS = 300;
function squirt(k) {
  const pt = app.querySelector(`.pmpot[data-v="${k}"]`), blob = app.querySelector('.pmblob.nw');
  if (!pt) return;
  pt.classList.add('sq');
  if (!blob || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const a = pt.querySelector('svg').getBoundingClientRect(), b = blob.getBoundingClientRect();
  const x0 = a.left + a.width / 2, y0 = a.top + a.height * 0.3, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
  const d = document.createElement('i'); d.className = 'pmfly'; d.style.background = rgb(PM_PAINT[k].c);
  if (darkPaint(rgb(PM_PAINT[k].c))) d.classList.add('dk');
  d.style.left = `${x0}px`; d.style.top = `${y0}px`; document.body.appendChild(d);
  const dx = x1 - x0, dy = y1 - y0, lift = Math.min(70, Math.abs(dy) * 0.35 + 30);
  const f = d.animate([
    { transform: 'translate(-50%, -50%) scale(.4, .6)' },
    { transform: `translate(calc(-50% + ${dx * 0.45}px), calc(-50% + ${dy * 0.55 - lift}px)) scale(.9, 1.2)`, offset: 0.5 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.1, .8)` }], { duration: SQUIRT_MS, easing: 'cubic-bezier(.4, 0, .6, 1)' });
  f.onfinish = f.oncancel = () => d.remove();
}
function countUp() {
  app.querySelectorAll('.cnt').forEach(el => {
    const to = +el.textContent, delay = +el.dataset.delay, ms = +el.dataset.ms, t0 = performance.now() + delay;
    el.textContent = '0';
    const step = now => { if (!el.isConnected) return; const k = Math.min(1, Math.max(0, (now - t0) / ms)); el.textContent = Math.round(to * (1 - (1 - k) * (1 - k))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function toast(text, ms = 1600, top = false, icon = '') { const t = document.createElement('div'); t.className = top ? 'toast up' : 'toast'; t.textContent = text; if (icon) { t.classList.add('ic'); t.insertAdjacentHTML('afterbegin', icon); } document.body.appendChild(t); setTimeout(() => t.remove(), ms); }

// ── Play ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
let dealt = false;                                 // a new round's first drawing: its pots hop in one after another
function startRound() {
  dealt = true;
  const lv = level(), set = practiceSet(S.set), cap = LEVELS[clampLv(lv) - 1].cap;
  if (!set) S.set = null;
  if (set) {                                       // a practice set: targets of the set's own level (it starts gentle), from the room's pots
    const keys = set.keys.slice(), t = newTarget(setLevel(lv, (S.setGood || {})[set.id]), keys, S.recent, null, Math.random, true);
    S.round = { target: { m: t.m, c: t.c }, seq: [], res: null, cap, lv, keys, set: set.id };
    S.recent = [t.c].concat(S.recent).slice(0, 4);
    save(); return;
  }
  const keys = paints(), L = S.teach && keys.includes(S.teach.k) && S.teach.i < LESSON.length ? S.teach : null;
  // A paint just unlocked: its lesson's next small mix. A brand-new player's first two: orange, then green. Otherwise a
  // target of the level's own.
  const t = L ? lessonTarget(L.k, L.i, keys, L.used, S.recent) : firstTarget(S.rounds, keys) || newTarget(lv, keys, S.recent, null);
  S.round = { target: { m: t.m, c: t.c }, seq: [], res: null, cap, lv, keys };
  S.recent = [t.c].concat(S.recent).slice(0, 4);
  S.teach = L && L.i + 1 < LESSON.length ? { k: L.k, i: L.i + 1, used: L.used.concat(t.with.filter(x => !L.used.includes(x))) } : null;
  save();
}
function mix() {
  const r = S.round; if (!r || r.res || !r.seq.length) return;
  if (!canMix(S.econ, Date.now())) { render(); return; }
  const s = session(), m = counts(r.seq), c = paintMix(m), sc = paintScore(c, r.target.c), lvBefore = level();
  const before = { xp: S.xp, streak: S.streak, best: S.best, b: S.econ.b };
  const good = sc.pct >= GOOD, exact = sc.pct >= EXACT.at, pts = exact ? EXACT.pts : sc.pts;   // no bonus for a 100% without a try mix (Jared, 2026-12-17: the key says 5)
  S.rounds++; S.points += pts; S.xp += pts; if (sc.band === 0) S.perfect++; if (exact) S.exact = (S.exact || 0) + 1;
  if (good) { S.good++; S.streak++; } else S.streak = 0;
  if (good && r.set) { S.setGood = S.setGood || {}; S.setGood[r.set] = (S.setGood[r.set] || 0) + 1; }   // the set's own level climbs
  S.best = Math.max(S.best, S.streak);
  // Game Center's leaderboard takes only streaks made with the debug tools off from start to end.
  if (!S.streak) S.helped = 0; else if (debugOn()) S.helped = 1;
  if (!S.helped) S.clean = Math.max(S.clean || 0, S.streak);
  s.rounds++; s.pts += pts; s.scores.push(sc.pct); s.best = Math.max(s.best, S.streak);
  const lvUp = level() > lvBefore ? level() : 0;
  const refills = lvUp ? awardLevelRefills(S.econ, lvBefore, lvUp) : 0;
  if (lvUp) S.unlock = unlockAt(lvUp, S.own);                     // a new paint: its moment comes with Next
  if (lvBefore < PT_LEVEL && level() >= PT_LEVEL) S.ptGift = true;   // the Gallery: its moment comes with Next too
  const db = afterMix(S.econ, sc.pct, Date.now()), got = lvUp ? earn(S.econ, ECON.level * (level() - lvBefore), 'level') : 0;
  firstBreak = db < 0 && S.econ.st.broke === 1;
  const p2 = preOf(r);
  track('mix', r.set ? { m: 'e', pct: sc.pct, set: r.set, two: twoOn() ? 1 : 0 } : { m: 'e', pct: sc.pct, two: twoOn() ? 1 : 0 }); if (lvUp) track('lvl', { lv: lvUp });
  r.res = { ...(p2 ? { pre: p2, preC: preColor(r), add: r.seq.slice(p2) } : {}), m, c, pct: sc.pct, pts, band: sc.band, exact, before, lvUp, db, coins: got, fx: 1, flash: good ? (S.streak > 0 ? 'up' : '') : (before.streak > 0 ? 'down' : '') };
  save();
  const delay = playMix(r, m);
  render({ anim: !!delay });
  later(() => { haptic(exact ? 'exact' : sc.band === 0 ? 'perfect' : sc.pts ? 'good' : 'miss', resultSound(sc, exact)); if (db < 0) sfx('snap'); if (got) later(() => sfx('coin'), 700); render({ keepTimers: true }); r.res.flash = ''; r.res.fx = 0; save(); showRefillReward(refills); brokeSay(); refillAlert(db < 0); }, delay ? delay + LAND_MS : 0);
}
function next() {
  const r = S.round; if (!r || !r.res) return;
  r.res.flash = ''; r.res.fx = 0;
  if (S.unlock || S.ptGift) { r.gift = true; touch(); haptic('perfect'); render(); return; }
  touch(); startRound(); render();
}
// On from a new paint's moment: the first color with it, its pot popping into the row.
function got() {
  const k = S.unlock; if (!k || S.screen !== 'play') return;
  S.unlock = null; S.teach = { k, i: 0, used: [] }; S.set = null;   // the new pot is Endless's: back to its paints
  touch(); startRound(); haptic('good'); render({ pop: k });
}
// On from the Gallery's moment into the first paintings' room, its card on top (not read yet), whose Start goes
// straight to the first painting (Jared, 2026-12-15: the card before the painting, never after it). The next Endless
// color is dealt for when they come back to practise.
function ptGift() {
  if (!S.ptGift || S.screen !== 'play') return;
  S.ptGift = false; startRound(); touch(); haptic('good');
  S.pt.room = FIRST_ID; go('exhibit');
}
// Endless from the start again (the stats screen, two taps): its progress goes; the paintings and the test week's
// sessions stay.
let resetArmed = false;
function reset() {
  if (!resetArmed) { resetArmed = true; render(); later(() => { resetArmed = false; if (S.screen === 'stats') render(); }, 3000); return; }
  resetArmed = false;
  Object.assign(S, freshEndless());
  save(); haptic('good'); render(); toast('Endless starts over');
}

// ── Painting ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const FILL = { wait: 380, ms: 850 };               // after the match has counted up: a beat, then the brush paints it in
const PT_AUTO = 1000, PT_LV = 700;
// Only a 100% mix moves on by itself; anything less stays until Next, so the recipe under it can be studied (Jared).
const ptAuto = () => { const r = ptRound(); return !!(r && r.res && r.res.pct >= 100); };                              // then the result stays this long and the next color comes by itself
let autoWait = false;                              // the only timer pending is that wait (the views can still be swapped)
function ptOpen(id, again) {
  const p = paintingOf(id); if (!p || (p.ex && !exhibitOpen(exhibitOf(p.ex), S.pt.done))) return;
  let r = S.pt.cur[id];
  if (again || !r || !Array.isArray(r.cols) || r.cols.length > p.colors.length) r = S.pt.cur[id] = { cols: [], pcts: [], pts: 0, xp: 0, seq: [], res: null };
  track('popen', { id, ex: p.ex || FIRST_ID, again: again ? 1 : 0, at: r.cols.length });
  session(); S.pt.open = id; S.pt.last = null; S.pt.room = p.ex || null; S.screen = 'paint'; peek = false; card = false; save(); render();
}
function ptMix() {
  const p = paintingOf(S.pt.open), r = ptRound(); if (!p || !r || r.res || !r.seq.length || r.cols.length >= p.colors.length) return;
  if (!canMix(S.econ, Date.now())) { render(); return; }
  const s = session(), m = counts(r.seq), c = paintMix(m), sc = paintScore(c, r.target.c), i = r.cols.length;
  r.cols.push(c); r.pcts.push(sc.pct); r.pts += sc.pts;
  // A painting's mix also counts toward the level (Jared, 2026-12-09), the points an Endless mix would earn for the same
  // match (100% = 5). The streak stays Endless's own. A level reached here gives its drops at once; a paint it unlocks
  // waits for its moment in Practice (the first one reached, if two are).
  const xp = sc.pct >= EXACT.at ? EXACT.pts : sc.pts, lvBefore = level();
  S.xp += xp; r.xp = (r.xp || 0) + xp;
  const lvUp = level() > lvBefore ? level() : 0, lvCoins = lvUp ? earn(S.econ, ECON.level * (level() - lvBefore), 'level') : 0;
  const refills = lvUp ? awardLevelRefills(S.econ, lvBefore, lvUp) : 0;
  if (lvUp && !S.unlock) S.unlock = unlockAt(lvUp, S.own);
  const b0 = S.econ.b, db = afterMix(S.econ, sc.pct, Date.now());
  firstBreak = db < 0 && S.econ.st.broke === 1;
  const p2 = preOf(r);
  r.res = { ...(p2 ? { pre: p2, preC: preColor(r), add: r.seq.slice(p2) } : {}), i, m, c, pct: sc.pct, pts: sc.pts, band: sc.band, exact: sc.pct >= EXACT.at, xp, lvUp, coins: lvCoins, b0, db, bfx: 1 };
  track('mix', { m: 'p', pct: sc.pct, id: p.id, ex: p.ex || FIRST_ID, i, two: twoOn() ? 1 : 0 }); if (lvUp) track('lvl', { lv: lvUp });
  S.pt.colors++; S.pt.pts += sc.pts; if (sc.band === 0) S.pt.perfect++;
  if (!s.p) s.p = { n: 0, scores: [], done: 0, names: [] };
  s.p.n++; s.p.scores.push(sc.pct);
  peek = false; save();
  const delay = playMix(r, m);
  const applyPaint = () => {
    haptic(sc.band === 0 ? 'perfect' : sc.pts ? 'good' : 'miss', resultSound(sc, sc.pct >= EXACT.at));
    if (db < 0) sfx('snap');
    if (lvCoins) later(() => sfx('coin'), 700);
    render({ keepTimers: true, fill: true });
    brush(FILL.ms); sfx('stroke', FILL.ms); showRefillReward(refills); brokeSay(); refillAlert(db < 0);
    later(() => { r.res.bfx = 0; save(); render(); }, FILL.ms + 120);
  };
  if (delay) {
    render({ anim: true });
    later(applyPaint, delay + FILL.wait);
  } else {
    clearTimers();
    applyPaint();
  }
}
function ptNext() {
  const p = paintingOf(S.pt.open), r = ptRound(); if (!p || !r || !r.res) return;
  r.res = null; r.seq = []; r.pre = 0; r.old = null; peek = false;
  if (r.cols.length < p.colors.length) { touch(); render(); return; }
  // the last color: the painting is finished. Its best version is the one kept for the gallery.
  const s = session(), avg = avgOf(r.pcts), d = S.pt.done[p.id];
  const fin = { cols: r.cols, pcts: r.pcts, avg, pts: r.pts, at: Date.now(), n: (d ? d.n : 0) + 1 };
  const best = !d || avg > d.avg || (avg === d.avg && r.pts > d.pts);
  const got = earn(S.econ, starCoins(starsOf(avg), d ? starsOf(d.avg) : 0), 'stars');   // coins for the stars it had not earned before
  if (museumOn() && !hallAny(S.pt.done)) { S.hall.at = Date.now(); S.hallGift = true; }   // the first painting hung: the visitors start coming now, and the hall says so
  if (guestReady()) guestFinish(S.guests);
  if (best) S.pt.done[p.id] = fin; else d.n++;
  if (!S.pt.tour && !unlockAll() && starters().length >= MUSEUM_AFTER) S.pt.tour = 'hang';
  S.pt.last = { id: p.id, cols: r.cols, pcts: r.pcts, avg, pts: r.pts, best, first: !d, coins: got, xp: r.xp || 0 };
  delete S.pt.cur[p.id]; S.pt.finished++;
  track('pdone', { id: p.id, ex: p.ex || FIRST_ID, avg, n: fin.n });
  if (!s.p) s.p = { n: 0, scores: [], done: 0, names: [] };
  s.p.done++; (s.p.names = s.p.names || []).push(`${p.name} ${avg}%`);
  S.screen = 'done'; save();
  haptic(starsOf(avg) >= 2 ? 'perfect' : 'good');
  render({ anim: true });
}
// The brush: the new paint lies under a mask, and a fat zigzag stroke drawn into the mask over `ms` uncovers it row by
// row, a little brush riding its end. Each frame sets the stroke's offset by hand (an attribute changed always repaints,
// where an animated mask does not in every browser). If anything here fails, the render that follows shows it painted.
function brush(ms) {
  try {
    const svg = app.querySelector('.pmbox .ptsvg'), path = svg && svg.querySelector('#ptbrush'), tip = svg && svg.querySelector('#ptbr');
    const news = svg ? Array.from(svg.querySelectorAll('.ptnew')) : [];
    if (!path || !news.length) return;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const e of news) { const b = e.getBBox(); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height); }
    x0 = Math.max(-2, x0 - 2); y0 = Math.max(-2, y0 - 2); { const vb = svg.viewBox.baseVal; x1 = Math.min(vb.width + 2, x1 + 2); y1 = Math.min(vb.height + 2, y1 + 2); }
    const h = Math.max(4, y1 - y0), rows = Math.max(2, Math.min(6, Math.round(h / 18))), pitch = h / rows, tilt = pitch * 0.18;
    let d = '';
    for (let k = 0; k < rows; k++) { const y = y0 + pitch * (k + 0.5), a = k % 2 ? x1 : x0, b = k % 2 ? x0 : x1; d += `${k ? 'L' : 'M'}${a.toFixed(1)} ${(y - tilt).toFixed(1)}L${b.toFixed(1)} ${(y + tilt).toFixed(1)}`; }
    path.setAttribute('d', d); path.setAttribute('stroke-width', (pitch * 1.8).toFixed(1));
    const len = path.getTotalLength(), t0 = performance.now();
    path.setAttribute('stroke-dasharray', `${len.toFixed(1)} ${(len + 20).toFixed(1)}`); path.setAttribute('stroke-dashoffset', len.toFixed(1));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 1;
    const step = now => {
      if (!path.isConnected) return;
      const k = Math.min(1, Math.max(0, (now - t0) / ms)), e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
      path.setAttribute('stroke-dashoffset', (len * (1 - e)).toFixed(1));
      if (tip) { const q = path.getPointAtLength(len * e); tip.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`); tip.style.display = k < 1 ? '' : 'none'; }
      if (k < 1) requestAnimationFrame(step); else news.forEach(el => el.removeAttribute('mask'));
    };
    requestAnimationFrame(step);
  } catch (e) { /* the next render shows the paint on */ }
}

// ── Input ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const round = () => (S.screen === 'paint' ? ptRound() : S.screen === 'warm' ? (S.warm && S.warm.round) : S.screen === 'duet' ? (duet && duet.r) : dayPlay() ? dayPlay().r : S.round);      // the round the pots and buttons act on
// Debug mode: the bowl filled with the target's recipe (the recipe's tap, and auto-mix).
const recipeSeq = r => { const p = S.screen === 'paint' ? paintingOf(S.pt.open) : null; return seqOf(r.target.m, (p && p.keys) || r.keys || PM_KEYS).slice(0, r.cap); };
function dbgFill() { const r = round(); if (!r || r.res || !r.target) return; r.seq = recipeSeq(r); r.pre = 0; r.old = null; peek = false; touch(); haptic('tap'); render(); }
// Debug auto-mix: on a mixing screen with nothing playing and nothing over it, the bowl fills with the recipe, then Mix
// is pressed, a beat apart, so the game plays itself while Next, the menus and the cards are left to the player.
const AUTO_MS = 450;
let autoT = 0;
function autoKick() {
  clearTimeout(autoT); autoT = 0;
  if (!autoMix() || !['play', 'paint', 'warm'].includes(S.screen)) return;
  autoT = setTimeout(() => {
    autoT = 0;
    const r = round();
    if (!autoMix() || !r || r.res || outHere() || !r.target || r.gift || shop || ask || timers.length || document.hidden || app.querySelector('.unl')) return;
    if (!app.querySelector('[data-act="mix"]')) return;
    const want = recipeSeq(r);
    if (r.seq.join() !== want.join()) dbgFill(); else ACT.mix();
  }, AUTO_MS);
}
// Two-step mixing (Jared, 2026-12-13; the default for everyone 2026-12-15, one step only from the debug tools): the first Mix only mixes what is in the bowl and shows its color
// (in the bowl and beside the target, no score, no brush). Those squirts stay mixed (Undo stops at them, and so does Clear while there is fresh paint; Clear again empties the bowl to start over); more
// paint may go in up to the bowl's cap. Finish scores the result and only mixes again if there are fresh squirts.
function tryMix() {
  const r = round();
  if (!r || r.res || !canTry(r)) return false;       // out of tries, or nothing new in the bowl. A full bowl is a try like any other since it can be cleared (2027-01-02; the real mix at once before)
  // a mix that is already perfect is the real mix: scored 100% at once, no second press (Jared, 2026-12-14)
  if (paintScore(paintMix(counts(r.seq)), r.target.c).pct >= EXACT.at) return false;
  if (S.screen === 'paint' && peek) peek = false;
  r.tn = triesOf(r) + 1; r.pp = preOf(r); r.pre = r.seq.length; r.old = null; touch(); save();
  const T = { mixAt: PMT.pre, col: PMT.pre + PMT.swirl };
  mixHaptic(0, T, PMT.drop); mixSound([], T, PMT.swirl, PMT.drop);
  render({ trial: true });
  later(() => render(), T.col + (S.screen === 'play' ? PMT.slide + 40 : 260));   // once the dab has landed on the card (.24s from col; Endless's flies up there)
  return true;
}
let sharedAt = 0;
const ACT = {
  gbopen: () => openBook(),
  gbguest: el => openBook(+el.dataset.v),
  gbnext: () => openBook(unreadGuest()),
  gbback: () => { if (bookView.index == null) bookView = null; else { bookView.index = null; bookView.modal = ''; } haptic('tap'); render(); },
  gbexit: () => { bookView = null; haptic('tap'); render(); },
  gbgift: () => bookModal('gift'),
  gbrequest: () => bookModal('request'),
  gbclose: () => bookModal(''),
  gbaccept: acceptGuest,
  gbplace: () => { if (bookView?.modal === 'gift') showGuestPreview(true); },
  gbslot: el => { if (cur?.slots?.includes(el.dataset.v)) selectDecorSpot(el.dataset.v); },
  gbcancel: () => finishGuestPreview(false),
  gbconfirm: () => finishGuestPreview(true),
  play: () => { go('play'); if (S.unlock && S.round && !S.round.res && !S.round.gift) { S.round.gift = true; haptic('perfect'); render(); } },
  paintsets: () => { if (S.screen === 'play' && practiceSets().length) { paintSetsOpen = true; haptic('tap'); render({ keepTimers: true }); } },
  paintsetsclose: closePaintSets,
  paintsetpick: el => pickSet(el.dataset.v),
  home: () => go('home'),
  daily: () => { dailyRound(); haptic('tap'); go('daily'); },
  // No try is spent by this: only the next Mix is one.
  dailytry: el => {
    const D = dayPlay(), t = D && D.tries[+el.dataset.v]; if (!t || !t.seq || D.r.res || D.r.shut) return;
    const q = lockIn(t.seq, D.r.lock ? D.hints : [], D.r.cap);
    D.r.seq = q.seq; D.r.pre = q.whole ? q.seq.length : 0; D.r.pp = 0;   // a try from before a hint comes back with the locked splashes in it, to be mixed
    touch(); haptic('tap', 'squirt', t.seq[0]); render();
  },
  lab: labOpen,
  labmix: el => { setPref('one', false); setPref('mixes', +el.dataset.v); haptic('tap'); ACT.play(); },
  labstop: () => { setPref('mixes', 2); setPref('lab', false); haptic('tap'); go('home'); },
  dend: () => { dendRound(); haptic('tap'); go('dend'); },
  dendnext: () => { const D = S.dend; if (S.screen !== 'dend' || !D || !D.r.res) return; D.n = null; haptic('tap'); render(); save(); },
  dailyhint: () => {
    const D = S.screen === 'daily' && S.daily; if (!D || D.r.res || hintsDue(D.r.target.m, D.hints, D.tries.length) < 1) return;
    const best = D.tries.reduce((a, t) => (t.pct > a.pct ? t : a)), k = nextSplash(D.r.target.m, D.hints, best.seq);
    // the paints on the palette stay, the locked splashes first and the new one last of those (Claude's pick, 2026-12-24: a
    // bowl cleared by the hint scored far worse on the next try); a full bowl with no such splash in it gives up its last one
    D.hints.push(k); D.r.seq = lockIn(D.r.seq, D.hints, D.r.cap).seq; D.r.lock = D.hints.length; D.r.pre = 0; D.r.pp = 0;
    track('dhint', { n: D.n, tries: D.tries.length }); touch(); haptic('good', 'squirt', k); render({ hint: k, justAdded: true, at: D.r.lock - 1, added: k });
  },
  dailysee: () => { if (S.screen !== 'daily') return; dailyWin = false; render(); },
  dailytext: () => { const D = S.daily; if (!['daily', 'home'].includes(S.screen) || !D || !D.r.res) return; haptic('tap'); copyText(dailyText(D.n, D.tries, `${SITE}?daily`)); track('share', { from: 'daily', r: 'copy' }); },
  dailynew: () => { S.daily = null; haptic('tap'); render(); save(); },
  ink: el => { haptic('tap'); eggTap(el.dataset.v); },
  gallery: () => { if (ptLocked()) { haptic('miss'); toast(`Reach level ${PT_LEVEL} to unlock`); return; } go('gallery'); },
  room: toRoom,
  hall: () => { if (!museumOn() || !hallAny(S.pt.done)) return; haptic('tap'); h3Enter = true; curArea = 'main'; go('hall'); },   // in from the exhibits: seen walking in at the door
  hallgo: () => { if (!S.hallGift) return; S.hallGift = false; if (!hallAny(S.pt.done)) { save(); render(); return; } haptic('good'); hallFocus(S.pt.open); go('hall'); },
  // the museum by link (src/museum.js)
  mshare: () => { if (!VISIT_ON || S.screen !== 'hall' || cur || (mshare && mshare.busy)) return; haptic('tap'); makeMuseumLink(); },
  mshclose: () => { if (!mshare) return; mshare = null; haptic('tap'); paintMshare(); },
  mshcopy: () => { if (!mshare || !mshare.code) return; haptic('tap'); copyText(visitUrl(mshare.code)); track('share', { from: 'museum', r: 'copy' }); },
  mshgo: async () => {
    if (!mshare || !mshare.code) return; haptic('tap');
    const url = visitUrl(mshare.code), r = await shareLink('Come walk through my museum in Perfect Palette', url);
    track('share', { from: 'museum', r: r || 'copy' });
    if (r === null) copyText(url); else if (r === 'again') toast('Ready: tap Share again'); else if (r === 'failed') toast('Could not share');
  },
  // the museum: arranging it (src/curate.js)
  cur: () => openCur(),
  exhibits: () => openCur('exhibits'),
  arrange: () => openCur('spot'),
  addexhibit: addExhibit,
  curclose: () => { if (!cur) return; pvStop(); cur = null; askClose(); haptic('tap'); render(); },
  curroom: el => { const x = cur && [...hallRooms(S.hall), ...curWings()].find(w => w.id === el.dataset.v); if (!x || x.id === cur.x.id) return; pvStop(); cur.x = x; cur.hallv = null; if (x.hall && cur.sk === 'font') cur.sk = 'wall'; if (!curTabs(x).some(t => t[0] === cur.tab)) cur.tab = curTabs(x)[0][0]; cur.sel = null; cur.try = null; cur.moveSlot = null; cur.slot = tabSlot(); haptic('tap'); paintCur(); },
  curtab: el => { if (!cur) return; pvStop(); cur.tab = el.dataset.v; cur.hallv = null; cur.sel = null; cur.spot = null; cur.into = null; cur.try = null; cur.moveSlot = null; cur.slot = tabSlot(); haptic('tap'); paintCur(); },
  // moving paintings within a room: free, no asking
  curpic: el => {
    if (!cur) return; const id = el.dataset.v, filled = !el.classList.contains('wait');
    if (!cur.sel) { if (!filled) return; cur.sel = id; haptic('tap'); paintCur(); return; }
    if (cur.sel === id) { cur.sel = null; haptic('tap'); paintCur(); return; }
    const a = cur.sel; cur.sel = null; swapPlan(cur.x, a, id);
  },
  curslot: el => { if (!cur) return; const v = el.dataset.v; if (cur.slot === v && !cur.try) return; cur.try = null; cur.slot = v; haptic('tap'); paintCur(); },
  curdockspot: el => selectDecorSpot(el.dataset.v),
  curdockmove: () => {
    if (!cur || cur.tab !== 'decor' || cur.x.hall || cur.try) return;
    if (cur.moveSlot) cur.moveSlot = null;
    else if (SLOTS.includes(cur.slot) && pieceAt(S.hall, cur.x.id, cur.slot)) cur.moveSlot = cur.slot;
    else return;
    haptic('tap'); paintCur();
  },
  // the dock's chips: a kind of spot (again: the next spot of that kind), a row of the Style tab
  curfk: el => { if (!cur || cur.fk === el.dataset.v) return; cur.fk = el.dataset.v; cur.try = null; cur.slot = tabSlot(); haptic('tap'); paintCur(); },
  curlk: el => { if (!cur || !['mood', 'fixture'].includes(el.dataset.v) || cur.lk === el.dataset.v) return; cur.lk = el.dataset.v; cur.try = null; haptic('tap'); paintCur(); },
  cursk: el => { if (!cur || cur.sk === el.dataset.v) return; cur.sk = el.dataset.v; cur.try = null; haptic('tap'); paintCur(); },
  hallroom: el => { if (!EXHIBITS.some(e => e.id === el.dataset.v)) return; haptic('tap'); S.pt.room = el.dataset.v; fromHall = 'exhibit'; go('exhibit'); },
  paintmore: () => paintMore(),
  hallout: () => { haptic('tap'); leaveHall(); },
  tohall: () => { haptic('tap'); go('hall'); },   // back to the hall from where it sent you: where you stood, not in at the door
  curtake: () => { if (!cur || !cur.slot || !pieceAt(S.hall, cur.x.id, cur.slot)) return; cur.try = null; cur.moveSlot = null; setSlot(cur.x.id, cur.slot, ''); haptic('tap'); touch(); paintCur(); },
  // a piece into the slot picked: one of the player's own is free; one in another room moves here; one of the shop's is
  // tried in the room first, and the buy bar buys it
  curput: el => { if (cur) putPiece(pieceOf(el.dataset.v)); },
  curbuy: () => {
    const t = cur && cur.try; if (!t) return; const x = cur.x;
    if (t.k === 'piece') {
      const cost = priceOf(t.id); if (cost == null) { cur.try = null; paintCur(); return; }
      if (cost !== t.cost) { putPiece(pieceOf(t.id)); return; }
      if (!pay(cost)) return;
      track('deco', { id: t.id, ex: x.id, cost }); S.hall.own[t.id] = (S.hall.own[t.id] | 0) + 1; setSlot(x.id, t.slot, t.id); cur.try = null; placed(t.slot, false);
      return;
    }
    if (!pay(t.cost)) return;
    track('deco', { id: `${t.k}:${t.v}`, ex: x.id, cost: t.cost });
    S.hall.own[`${t.k}:${t.v}@${x.id}`] = 1;
    setStyle(x.id, t.k, t.v);
    cur.try = null; touch(); paintCur(); haptic('good', 'ok');
  },
  curtryno: () => { if (!cur || !cur.try) return; cur.try = null; haptic('tap'); paintCur(); },
  // Walls, finish, floor, lettering, ceiling and lighting: each bought for this room, and this room's to keep; one not owned yet is tried on
  // the room first
  curstyle: el => {
    if (!cur) return; const x = cur.x, k = el.dataset.k, v = el.dataset.v || '';
    const styles = { wall: WALL_PAINTS, fin: FINISHES, floor: FLOORS, font: FONTS, ceiling: CEILINGS, door: DOORS, height: HEIGHTS, mood: MOODS, fixture: FIXTURES };
    if (!Object.hasOwn(styles, k)) return;
    const allowed = x.hall ? ['wall', 'fin', 'ceiling'].includes(k) || (x.area === 'main' ? k === 'door' : ['floor', 'height'].includes(k)) : !['door', 'height'].includes(k);
    if (!allowed) return;
    const row = k === 'wall' && !v ? ['', 'As built', 0] : styles[k].find(f => f[0] === v);
    if (!row) return;
    const current = k === 'door' ? S.hall.door : normDeco(S.hall.deco[x.id])[k];
    const cost = stylePrice(k, row[2], x.hall);
    if (!cost || ownsStyle(S.hall, `${k}:${v}`, x.id)) {
      const was = cur.try; cur.try = null;
      if (current === v) { if (was) { haptic('tap'); paintCur(); } return; }
      if (cost && !S.hall.own[`${k}:${v}@${x.id}`]) { delete S.hall.own[`${k}:${v}`]; S.hall.own[`${k}:${v}@${x.id}`] = 1; }   // one bought before the rule: this room's now
      setStyle(x.id, k, v); touch(); paintCur(); haptic('good', 'ok'); return;
    }
    const sub = x.hall ? x.area === 'main' ? 'For the lobby' : 'For this wing' : 'For this exhibit';
    cur.try = { k, v, name: row[1], sub, cost }; haptic('tap'); paintCur();
  },
  // the museum map: a room tapped is picked up, the next one tapped trades places with it (a drag does the same)
  curhall: el => { if (!cur) return; const id = el.dataset.v; if (cur.spot && hallOfRoom(S.hall, cur.spot) !== id) { moveRoom(cur.spot, id); return; } cur.spot = null; cur.hallv = id; haptic('tap'); paintCur(); },
  curaddhall: el => addHall(el.dataset.v),
  curside: el => openSide(el.dataset.v),
  curintono: () => { if (cur) { cur.into = null; haptic('tap'); paintCur(); } },
  curunspot: () => { if (cur && cur.spot) { leaveSpot(cur.spot); appendRoom(cur.spot); cur.spot = null; touch(); haptic('good', 'ok'); paintCur(); } },
  curspot: el => {
    if (!cur) return; const id = el.dataset.v;
    if (cur.into) { putInSpot(id, cur.into); return; }
    if (!cur.spot || cur.spot === id) { cur.spot = cur.spot === id ? null : id; haptic('tap'); paintCur(); return; }
    swapRooms(cur.spot, id);
  },
  // hanging a painting just finished: free, as often as wanted
  hang: () => { const p = paintingOf(S.pt.open); if (!canHangResult(p)) return; hang = { id: p.id }; haptic('tap'); render(); },
  hangnext: () => {
    const p = paintingOf(S.pt.open);
    if (!canHangResult(p)) return;
    // Every painting already has a frame in its exhibit. Keep its spot and any custom room order.
    hangFinished(p);
    if (exhibitOf(p.ex).paintings.some(q => !S.pt.done[q.id])) toRoom();
    else go('gallery');
  },
  hangclose: () => { if (!hang || hang.intro) return; hang = null; haptic('tap'); render(); },
  hangpic: el => {
    const p = hang && paintingOf(hang.id), x = p && exhibitOf(p.ex); if (!x || el.dataset.v === p.id) return;
    if (hang.intro && S.pt.done[el.dataset.v] && PAINTINGS.some(q => q.id === el.dataset.v)) { hang.id = el.dataset.v; haptic('tap'); paintCur(); return; }   // pick which starter to move: drawn again in place
    S.hall.hung[p.id] = true; swapPlan(x, p.id, el.dataset.v);
  },
  // the first two: hung together, then in to the museum for the first walk
  hangintro: () => { const p = starters().slice(-1)[0]; if (S.pt.tour !== 'hang' || !p) return; hang = { id: p.id, intro: true }; haptic('tap'); render(); },
  hanggo: () => { const p = hang && paintingOf(hang.id); if (!p) return;
    if (hang.intro) { starters().forEach(q => { S.hall.hung[q.id] = true; }); hang = null; S.pt.last = null; S.hallGift = false; S.hall.at = Date.now(); S.pt.tour = 'walk'; S.pt.room = FIRST_ID; tourFree = false; haptic('good'); h3Enter = true; curArea = 'main'; hungRoom = null; go('hall'); return; }
    hangFinished(p); hallFocus(p.id); go('hall'); hungRoom = p.ex; },
  askyes: () => { const o = ask; askClose(); if (o) o.run(); },
  askalt: () => { const o = ask; askClose(); if (o) o.runAlt(); },
  askno: () => { askClose(); haptic('tap'); },
  hallwing: el => { if (S.screen !== 'hall' || !hallWings().some(x => x.id === el.dataset.v)) return; S.hall.wing = el.dataset.v; haptic('tap'); touch(); render(); },
  hallpick: el => { if (S.screen !== 'hall' || !S.pt.done[el.dataset.v]) return; hallPick = el.dataset.v; haptic('tap'); render(); },
  hallback: () => { hallPick = null; haptic('tap'); render(); },
  // a finished painting full screen, to zoom into: yours (from the finished screen or the hall) or the original
  view: el => {
    const p = paintingOf(el.dataset.id || (S.screen === 'hall' ? hallPick : S.pt.open)), d = p && (lastResult(p.id) || S.pt.done[p.id]);
    if (!p || (!d && el.dataset.v !== 'orig')) return;
    haptic('tap'); viewPainting(p, el.dataset.v === 'orig' ? null : d.cols);
  },
  hallagain: () => { const id = hallPick; if (S.screen !== 'hall' || !paintingOf(id)) return; ptOpen(id, true); },
  halljar: el => {
    const due = museumOpen() ? hallDue(S.hall, S.pt.done, Date.now()) : null; if (!due || due.drops < 1) return;
    const n = earn(S.econ, due.drops, 'hall'); S.hall.at = due.next; S.hall.n++; S.hall.got += n;
    touch(); save(); haptic('perfect', 'collect'); jarPour(el);
    toast(`${due.people === 1 ? '1 person' : `${due.people.toLocaleString('en-US')} people`} came to see your paintings`, 2400);
  },
  ptgo: () => ptGift(),
  ptlater: () => ptGift(),
  // An exhibit's card in the gallery: into its room (its opening card first, the first time), or what it still needs.
  exhibit: el => {
    const x = exhibitOf(el.dataset.v); if (!x) return;
    if (!exhibitOpen(x, S.pt.done)) { if (!museumOn()) return; buyX = x.id; haptic('tap'); render(); return; }
    S.pt.room = x.id; haptic('tap'); go('exhibit');
  },
  freepick: el => {
    const x = exhibitOf(el.dataset.v); if (!x || !freeDue() || !freeRoom(x)) return;
    track('buy', { id: x.id, free: 1 }); grantExhibit(x); S.pt.freeRoom = x.id;
    if (touring() && S.screen === 'hall') { haptic('perfect'); openFirstExhibit(x); return; }
    if (touring()) S.pt.tour = 'done';
    touch(); haptic('perfect'); go('exhibit');
  },
  freelater: () => { if (tourFree) { tourFree = false; haptic('tap'); render(); return; } S.pt.freeLater = true; touch(); haptic('tap'); render(); },
  tourpick: () => { if (!touring() || S.screen !== 'hall' || !freeDue()) return; if (S.pt.tour === 'walk' || S.pt.tour === 'seen') S.pt.tour = 'soon'; tourFree = true; haptic('tap'); touch(); render(); },
  freeopen: () => { S.pt.freeLater = false; buyX = null; haptic('tap'); render(); },
  exinfo: () => { if (S.screen !== 'exhibit') return; card = true; haptic('tap'); render(); },
  exgo: () => {
    const x = exhibitOf(S.pt.room); if (S.screen !== 'exhibit' || !x) return;
    const first = !S.pt.seen[x.id]; S.pt.seen[x.id] = true; card = false; touch(); haptic('good');
    render();
  },
  // Straight into the room's next painting: one under way, else the first not finished (all done: the room).
  expaint: () => {
    const x = exhibitOf(S.pt.room); if (S.screen !== 'exhibit' || !x) return;
    S.pt.seen[x.id] = true; card = false; touch(); haptic('good');
    const ps = paintingsByLevel(x), p = ps.find(q => S.pt.cur[q.id]) || ps.find(q => !S.pt.done[q.id]);
    if (p) ptOpen(p.id); else render();
  },
  // Endless with this room's paints (its Paints dropdown set to the room).
  expractice: () => {
    const x = exhibitOf(S.pt.room); if (S.screen !== 'exhibit' || !x || x.first) return;
    S.pt.seen[x.id] = true; card = false; S.set = x.id; haptic('good');
    const r = S.round;
    if (!(r && r.res && (S.unlock || S.ptGift))) startRound();
    go('play');
  },
  exskip: () => { const x = exhibitOf(S.pt.room); if (S.screen !== 'exhibit' || !x) return; S.pt.seen[x.id] = true; card = false; touch(); haptic('tap'); render(); },
  warmgo: () => {
    const x = exhibitOf(S.pt.room); if (S.screen !== 'exhibit' || !x || !warmKeys(x).length) return;
    const start = () => { card = false; haptic('good'); warmStart(x); };
    if (!S.pt.warmed[x.id]) { start(); return; }
    confirmBuy({ title: 'Meet the paints again?', sub: `Four practice mixes with ${x.name}’s paints.`, cost: ECON.warm, run: () => { if (spend(S.econ, ECON.warm)) start(); else haptic('miss'); } });
  },
  warmback: () => { const x = S.warm && exhibitOf(S.warm.x); S.warm = null; if (x) { S.pt.room = x.id; go('exhibit'); } else go('gallery'); },
  open: el => { const id = el.dataset.v, p = paintingOf(id); if (!p) return; if (!S.pt.cur[id] && S.pt.done[id]) { S.pt.open = id; S.pt.last = null; S.pt.room = p.ex || null; go('done'); } else ptOpen(id); },
  again: () => ptOpen(S.pt.open, true),
  share: async () => {
    const from = S.screen, id = from === 'done' ? S.pt.open : from === 'hall' ? hallPick : null;
    const day = DAILY && ['daily', 'home'].includes(from) && S.daily && S.daily.r.res ? S.daily : null;
    if ((!day && !id) || Date.now() - sharedAt < 1200) return; sharedAt = Date.now(); haptic('tap');   // a double tap opens one sheet
    if (day) dailyShare(day);
    const r = await shareNow(); track('share', { ...(id ? { id } : {}), from: day ? 'daily' : from, r: r || 'ok' });
    if (r === 'saved') toast('Picture saved'); else if (r === 'again') toast('Ready: tap Share again'); else if (r === 'failed') toast('Could not share');
  },
  nextpt: () => { const p = paintingOf(S.pt.open), n = p && nextStop(p); if (!n) return; if (n.p) ptOpen(n.p.id); else if (n.g) { haptic('tap'); go('gallery'); } else { S.pt.room = n.x.id; haptic('good'); go('exhibit'); } },
  peek: () => { const r = ptRound(); if (S.screen !== 'paint' || !r || (timers.length && !autoWait)) return; peek = !peek; haptic('tap'); render(); },
  add: el => { if (outHere()) { outShake(); return; } const r = round(), k = el.dataset.v; if (!r || r.res || !(r.keys || PM_KEYS).includes(k) || r.shut || r.seq.length >= r.cap) return; r.seq.push(k); peek = false; touch(); haptic('tap', 'squirt', k); render({ justAdded: true, added: k }); },
  undo: () => { const r = round(); if (r && !r.res && !r.seq.length && oldOf(r)) { r.seq = r.old; r.pre = r.seq.length; r.pp = 0; r.old = null; touch(); haptic('tap', 'undo'); render(); return; } if (!r || r.res || r.seq.length <= floorOf(r)) return; r.seq.pop(); peek = false; touch(); haptic('tap', 'undo'); render(); },
  clear: () => { const r = round(); if (dayPlay() && r && !r.res) r.pre = 0; else if (S.screen !== 'duet' && r && !r.res && preOf(r) && r.seq.length === preOf(r)) { r.old = r.seq; r.pre = 0; } if (!r || r.res || r.seq.length <= floorOf(r)) return; r.seq = r.seq.slice(0, floorOf(r)); peek = false; touch(); haptic('tap', 'clear'); render(); },
  // Debug mode: a tap on the recipe shown while mixing fills the bowl with it.
  dbgfill: () => { if (canFill()) dbgFill(); },
  mix: () => (outHere() ? outShake() : S.screen === 'duet' ? duetTry() : dayPlay() ? dailyMix() : tryMix() ? null : S.screen === 'paint' ? ptMix() : S.screen === 'warm' ? warmMix() : mix()),
  next: () => (S.screen === 'paint' ? ptNext() : S.screen === 'warm' ? warmNext() : next()),
  ...DUET_ACT,
  got,
  reset,
  // Brushes and coins: a full set for coins (the out card); an exhibit opened early for coins (the gallery's card).
  // The shop asks first; the out card's Refill all is one tap (Jared).
  refill: () => { if (S.econ.brushRefills && !hasGrace(S.econ, Date.now())) confirmAction({ title: 'Use a refill?', sub: `Restore all ${ECON.max} brushes.`, refill: true, run: refillNow }); },
  refillnow: () => refillNow(),
  outcard: () => openOut(),
  outx: () => closeOut(),
  shop: () => openShop(),
  settings: () => { haptic('tap'); if (S.screen !== 'settings') setFrom = S.screen; go('settings'); },
  setback: () => { const to = setFrom || 'home'; setFrom = null; go(to); },
  about: () => openAbout(),
  aboutx: () => closeAbout(),
  debug: () => { haptic('tap'); openDebug(); },
  gamecenter: async () => { haptic('tap'); gameCenter(true); if (!(await gcOpen())) toast('Sign in to Game Center in iPhone Settings', 2600); },
  pref: el => {
    const k = el.dataset.v; if (S.screen !== 'settings') return;
    if (k === 'notif') { haptic('tap'); setNotif(!prefs.notif); return; }
    setPref(k, !prefs[k]);
    if (k === 'sfx') setSfx(prefs.sfx);
    if (k === 'music') { if (prefs.music) soundOn(); else musicStop(); }   // soundOn makes the context and starts the music
    haptic('tap'); render();
  },
  notifyask: async () => { haptic('tap'); const ok = await askNotify(); setPref('notif', ok); refillAlert(); render(); toast(ok ? 'You’ll get a note when they’re back' : 'Turn on notifications in iPhone Settings', 2600); },
  shopx: () => closeShop(),
  guide: () => openGuide(),
  // Endless with the guide's room's paints (its Paints set picked), as the exhibit card's button. The painting keeps its place.
  guidepractice: () => {
    const x = guide && guideRoom(); if (!x) return;
    guide = false; clearTimers(); autoWait = false; S.set = x.id; haptic('good');
    const r = S.round;
    if (!(r && r.res && (S.unlock || S.ptGift))) startRound();
    go('play');
  },
  guidex: () => closeGuide(),
  curtune: el => curTune(el.dataset.v),
  songpv: el => songPv(el.dataset.v),
  songbuy: el => songBuy(el.dataset.v),
  pack: el => { haptic('tap'); if (NATIVE) buy(el.dataset.v); else toast('Packs come with the App Store version'); },
  buyx: () => {
    if (!museumOn()) return;
    const x = buyX && exhibitOf(buyX);
    if (!x || exhibitOpen(x, S.pt.done)) { haptic('miss'); return; }
    if (S.econ.coins < ECON.exhibit) { short(); return; }
    if (!spend(S.econ, ECON.exhibit)) { haptic('miss'); return; }
    track('buy', { id: x.id }); grantExhibit(x); haptic('perfect'); go('exhibit');
  },
  buyno: () => { buyX = null; haptic('tap'); render(); },
  copy: () => copyText(statsText()),
};
app.addEventListener('keydown', e => {
  if (!paintSetsOpen) return;
  if (e.key === 'Escape') { e.preventDefault(); closePaintSets(); return; }
  if (e.key !== 'Tab') return;
  const buttons = app.querySelectorAll('.paintsets button'), first = buttons[0], last = buttons[buttons.length - 1];
  if (document.activeElement !== (e.shiftKey ? first : last)) return;
  e.preventDefault();
  (e.shiftKey ? last : first).focus();
});
// A tap on the dimmed screen round a card closes it, as its safe way out would (Jared: "if I click off the pop up have it
// close"). Only a tap that both starts and ends on the dim counts, so a scroll or a drag that strays off the card never
// closes it. Kept: the museum's half sheet in
// the 3D room (no dim: the room itself takes those taps).
const OFF_CARD = [
  ['gbmodal', () => bookModal('')],
  ['sg-preview', () => finishGuestPreview(false)],
  ['shop', () => closeShop()],
  ['out', () => closeOut()],
  ['paintsets', closePaintSets],
  ['pguide', () => closeGuide()],
  ['about', () => closeAbout()],
  ['ask', () => ACT.askno()],
  ['mshare', () => ACT.mshclose()],
  ['hang', () => ACT.hangclose()],
  ['cu', () => ACT.curclose()],
  ['xin', () => ACT.exskip()],
  ['buy', () => ACT.buyno()],
  ['free', () => ACT.freelater()],
  ['hgift', () => { if (!S.hallGift) return; S.hallGift = false; haptic('tap'); touch(); render(); }],
  ['ptunl', () => { if (!S.ptGift || S.screen !== 'play') return; S.ptGift = false; startRound(); touch(); haptic('tap'); render(); }],
  ['newp', () => got()],
];
let downOn = null;
app.addEventListener('pointerdown', e => { downOn = e.target; }, true);
function offCard(e) {
  const t = e.target;
  if (!t.classList.contains('unl') || t.classList.contains('half') || (downOn && downOn !== t)) return false;
  if (+getComputedStyle(t).opacity < .5) return false;           // a card still waiting to fade in (the first painting's)
  const hit = OFF_CARD.find(([c]) => t.classList.contains(c)); if (!hit) return false;
  hit[1](); return true;
}
app.addEventListener('click', e => {
  if (offCard(e)) return;
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  if (Date.now() - dragClick < 400 && el.closest('.cuplan')) return;
  const f = ACT[el.dataset.act]; if (f) f(el);
});
// Duet mode's target color: the color picker or the hex typed (applied when it is done: Enter, or the field left).
app.addEventListener('change', e => { const el = e.target.closest('[data-duet]'); if (el && duet) setTimeout(() => duetTarget(el.value)); });
async function copyText(text) {
  try { await platformCopy(text); toast('Copied'); return; } catch (e) { /* the old way below */ }
  const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove(); toast(ok ? 'Copied' : 'Select the text and copy it');
}

// The long press on the title opens the stats (a hidden screen for the test week).
function bindHold() {
  const h = document.getElementById('title'); if (!h || !debugAllowed()) return;   // not in the App Store app
  let t = null; const stop = () => { clearTimeout(t); t = null; };
  h.addEventListener('pointerdown', () => { stop(); t = setTimeout(() => { t = null; haptic('good'); go('stats'); }, HOLD_MS); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => h.addEventListener(ev, stop));
  h.addEventListener('contextmenu', e => e.preventDefault());
}

// No pinch or double-tap zoom, no long-press menus.
['gesturestart', 'gesturechange', 'dblclick'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', e => { if (!e.target.closest('pre, .scroll')) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', e => { if (!e.target.closest('pre')) e.preventDefault(); });
let hidAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') { gameCenter(true); hidAt = Date.now(); if (S.econ.graceUntil != null) { tick(S.econ, hidAt); save(); } return; }
  hallIdle();
  refreshClocks(); touch(); refillAlert(); sweep(); loadPrices();
  if (DAILY && ['home', 'daily'].includes(S.screen) && S.daily && S.daily.n < dayNo() && !shop && !timers.length) render();   // a new day's color
  else if (['home', 'gallery'].includes(S.screen)) jarSync();                    // what the visitors left meanwhile
});
window.addEventListener('resize', () => { fitHall(app); fitNames(); });

try { for (const t of FRAMES) document.documentElement.style.setProperty(`--frame-${t}`, `url(${frameUrl(80, t)})`); } catch (e) { /* plain frames */ }
// ── Start ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
if (S.screen === 'stats' || S.screen === 'settings') S.screen = 'home';
hallIdle();
touch();
try { render(); } catch (e) {      // the screen it was left on won't draw: home, rather than not opening at all
  console.error('Could not draw ' + S.screen, e);
  S.screen = 'home'; bookView = null;
  render();
}
refillAlert();
// The debug tools: handed the save in memory, a way to load the save again (a backup put back) and show home, and the
// rooms of paintings.
initDebug({
  key: KEY, state: () => S, save, render,
  reload: () => { S = load(); S.screen = 'home'; peek = false; card = false; render(); },
  rooms: () => EXHIBITS.map(x => (x.first ? Object.assign({}, x, { name: 'the first paintings' }) : x)), painting: paintingOf,
  locks: true, locked: x => !exhibitFree(x) && !S.econ.open[x.id],
  galleryLevel: PT_LEVEL,
  openMuseum: () => {
    cur = null; hang = null; hungRoom = null; h3Focus = null; curRoom = null;
    tourFree = false; tourBuild = false;
    if (h3Shown) { h3.closeHall(); h3Shown = false; }
    ACT.hall();
  },
  duet: duetOpen, lab: labOpen,
});
if (/^#duet\b/.test(location.hash)) duetOpen();
// The link in a shared daily result: straight into today's color (Jared, 2026-12-23); the address goes back to plain as below.
// With the daily off, results shared before go to Kroma Mix (src/boot.js).
if (DAILY && new URLSearchParams(location.search).has('daily')) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* the address stays */ } S.screen = 'daily'; dailyRound(); render(); save(); }
// The testers' link: Test games opens, and the address goes back to plain so a reload carries on where it was.
if (new URLSearchParams(location.search).has('test')) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* the address stays */ } labOpen(); }
// The admin site: its switches downloaded for next time, the anonymous play log started (src/remote.js).
startRemote(() => ({ lv: level(), drops: S.econ.coins, done: Object.keys(S.pt.done).length, rooms: Object.keys(S.econ.open || {}).length, two: twoOn() ? 1 : 0 }));
startStore(packPaid, paintShop);
registerServiceWorker();
// The museum's code (the biggest file) is read ahead once the first screen has settled, so its first opening waits less.
setTimeout(() => { if (museumOpen() && !h3 && !h3Load) import('./hall3d.js').then(m => { if (m.warm) m.warm(() => !!document.querySelector('.pmblobs.go')); }).catch(() => {}); }, 3000);
