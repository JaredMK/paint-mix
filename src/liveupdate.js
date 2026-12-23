// Live updates (Jared, 2026-12-23): the iOS app takes the website's newer game by itself, with no App Store build.
// The app's web files are the website's own files, so the site's app/latest.json (scripts/build-live.js) lists each one
// with its hash. A few seconds after the app opens, and when it comes back to the front, the app reads that list. A
// later build than its own: the updater plugin (@capgo/capacitor-updater in manual mode; nothing is ever sent to its
// maker) downloads only the files that changed, checks each against the list and copies the rest from the app itself.
// The app changes over only where nobody is in the middle of anything: as it next opens, or once it is put away from
// the home screen. Never mid-mix.
// What keeps a phone safe:
//   - the app as installed is never touched, and plays with no signal exactly as before;
//   - the player's save (localStorage) and purchases (the App Store's) are not part of an update and stay as they are;
//   - an update that does not open and draw its first screen is taken back (liveFailed, and the plugin's own timer),
//     and is tried LIVE.tries times at most;
//   - only a later build is ever taken (undoing a change is a later build too);
//   - one that needs a newer app than this one (`native`) waits for the App Store;
//   - the admin site's switch (config/live `live`: false) stops any further update.
import { NATIVE, plugin } from './platform.js';
import { BUILD } from './build.js';
import { remote, areaNow, track } from './remote.js';

export const SITE = 'https://jaredmk.github.io/paint-mix/';
export const LIVE = { every: 15 * 60e3, first: 5000, tries: 3, fails: 4, setMs: 2500, maxFiles: 5000 };
const KEY = 'paintmix.live';
const seqOf = v => Number((/^pm-v(\d+)$/.exec(v) || [])[1]) || 0;
const own = seqOf(BUILD);
const up = () => (NATIVE && own ? plugin('CapacitorUpdater') : null);
const say = (what, e) => { try { track('live', { w: what, m: String((e && e.message) || e || '').slice(0, 120) }); } catch (x) { /* never into the game */ } };

// What this phone keeps: p the update downloaded and waiting { id, v, seq, app }, t how often each build was tried,
// d how often the download of a build failed { v, n }.
const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } };
const write = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } };
const tries = (s, v) => (s.t && s.t[v]) || 0;

// 1.2.0 against 1.10: which app version is later.
const parts = v => String(v).split('.').map(n => parseInt(n, 10) || 0);
export const versionCmp = (a, b) => { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; };

// The site's list held to its shape; null: nothing to take.
export function liveNote(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const { v, seq, native, files } = raw;
  if (typeof v !== 'string' || !seqOf(v) || seq !== seqOf(v) || typeof native !== 'string' || !/^\d+(\.\d+){0,2}$/.test(native)) return null;
  if (!files || typeof files !== 'object') return null;
  const list = Object.entries(files);
  if (!list.length || list.length > LIVE.maxFiles || !files['index.html'] || !files['src/build.js']) return null;
  for (const [f, h] of list) {
    if (!/^[\w][\w./-]*$/.test(f) || f.includes('..') || f.includes('//')) return null;
    if (!Array.isArray(h) || !/^[0-9a-f]{64}$/.test(h[0]) || !(h[1] >= 0)) return null;
  }
  return { v, seq, native, files };
}
const appVersion = async u => String((await u.current()).native || '');

// Change over to the update waiting: the page starts again on the new game. False: it did not (none, or it is gone).
let switching = false;
async function apply() {
  const s = read(), p = s.p, u = up();
  if (!u || !p || remote.live === false || switching) return false;
  const drop = () => { const now = read(); delete now.p; write(now); return false; };
  if (p.seq <= own || tries(s, p.v) >= LIVE.tries) return drop();
  switching = true;
  try {
    if (p.app !== await appVersion(u)) return drop();            // (the App Store brought a newer app since)
    if (!write({ ...s, t: { ...s.t, [p.v]: tries(s, p.v) + 1 } })) return false;   // (not counted: never risked)
    await Promise.race([u.set({ id: p.id }), new Promise((ok, no) => setTimeout(() => no(new Error('slow')), LIVE.setMs))]);
    return true;
  } catch (e) {
    say('set ' + p.v, e);
    return drop();
  } finally { switching = false; }
}

// The first thing of a start: the update waiting, taken before anything is drawn. True: the page is about to start again.
export async function liveBoot() {
  const s = up() && read();
  return !!(s && s.p) && apply();
}

// This start went well (the game is drawn): the plugin keeps this game from here on.
let ready = false;
export async function liveReady() {
  const u = NATIVE ? plugin('CapacitorUpdater') : null;
  if (!u || ready) return;
  ready = true;
  try { await u.notifyAppReady(); } catch (e) { say('ready', e); }
  if (!own) return;
  const s = read();
  if (tries(s, BUILD)) say('on ' + BUILD);                       // (the first start on a live update)
  if (s.t) delete s.t[BUILD];
  if (s.p && s.p.seq <= own) delete s.p;
  write(s);
  setTimeout(() => liveCheck(), LIVE.first);
  document.addEventListener('visibilitychange', () => liveSeen(document.visibilityState === 'visible'));
}

// This start failed (boot.js: the game's files would not load). On a live update: back to the app as installed.
export async function liveFailed(error) {
  const u = up();
  if (!u) return false;
  try {
    const here = (await u.current()).bundle || {};
    if (!here.id || here.id === 'builtin') return false;
    say('failed ' + BUILD, error);
    await u.reset({ toLastSuccessful: false });
    return true;
  } catch (e) { return false; }
}

// Look for a newer game and download it. True: one is waiting.
let asked = 0, looking = null;
export function liveCheck(force = false, now = Date.now()) {
  if (!up() || remote.live === false || (!force && asked && now - asked < LIVE.every)) return Promise.resolve(false);
  asked = now;
  return (looking = looking || look().catch(e => { asked = 0; say('look', e); return false; }).finally(() => { looking = null; }));
}
const get = async (path, as) => { const r = await fetch(`${SITE}${path}?t=${Date.now()}`, { cache: 'no-store' }); return r.ok ? r[as]() : null; };
async function look() {
  const u = up(), s = read();
  let raw = null, site = null;
  try { raw = await get('app/latest.json', 'json'); } catch (e) { asked = 0; return !!s.p; }   // (no signal: asked again next time)
  const n = liveNote(raw), app = await appVersion(u);
  if (!n || n.seq <= own || versionCmp(n.native, app) > 0 || tries(s, n.v) >= LIVE.tries) return false;
  if (s.d && s.d.v === n.v && s.d.n >= LIVE.fails) return false;   // (its files keep failing their check: the next build is asked for again)
  if (s.p && s.p.v === n.v && s.p.app === app) return true;
  // The site itself must be on that build (a deploy lands the list and the files together, but a list left behind by a
  // later change would name files that no longer match: nothing is downloaded then).
  try { site = await get('src/build.js', 'text'); } catch (e) { asked = 0; return false; }
  if (!site || (/BUILD = '([^']+)'/.exec(site) || [])[1] !== n.v) return false;
  const { bundles = [] } = await u.list(), here = (await u.current()).bundle || {};
  for (const b of bundles) if (b.id !== 'builtin' && b.id !== here.id) try { await u.delete({ id: b.id }); } catch (e) { /* (the plugin's own to keep) */ }
  // Every file of the build. The plugin copies the ones this app already has (same hash), downloads the rest and checks
  // each against its hash, so a file the site's cache still holds from the build before fails the whole download: it is
  // tried again later, LIVE.fails times at most for one build.
  const manifest = Object.entries(n.files).map(([f, [h]]) => ({ file_name: f, file_hash: h, download_url: `${SITE}${f}?h=${h.slice(0, 12)}` }));
  let got = null;
  try { got = await u.download({ url: `${SITE}app/latest.json?v=${n.v}`, version: n.v, manifest }); }
  catch (e) { const now = read(); write({ ...now, d: { v: n.v, n: (now.d && now.d.v === n.v ? now.d.n : 0) + 1 } }); throw e; }
  const after = read(); delete after.d;
  write({ ...after, p: { id: got.id, v: n.v, seq: n.seq, app }, t: tries(after, n.v) ? { [n.v]: tries(after, n.v) } : {} });
  return true;
}

// The app put away or back in front. Put away from the home screen with an update waiting: the change happens now, unseen.
export function liveSeen(visible) {
  if (!up()) return;
  if (visible) liveCheck();
  else if (read().p && areaNow() === 'home') apply();
}
