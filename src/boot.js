// The page's first script: a visit link (?visit=CODE) opens a friend's museum (src/visit.js) and nothing of the game;
// anything else is the game (src/app.js).
import { NATIVE, registerServiceWorker } from './platform.js';
import { BUILD } from './build.js';

const code = (() => { try { return new URLSearchParams(location.search).get('visit'); } catch (e) { return null; } })();
const worker = (() => { try { return !code && !NATIVE ? navigator.serviceWorker : null; } catch (e) { return null; } })();
const initialController = worker?.controller;
// The iOS app: a newer game downloaded from the website earlier takes over here, before anything is drawn (src/liveupdate.js).
const live = NATIVE && !code ? import('./liveupdate.js').catch(() => null) : null;
const game = () => import('./app.js');
// A daily result shared from the game before the daily left it (2027-01-02) opens the daily's own site, Kroma Mix.
const daily = (() => { try { return !code && !NATIVE && new URLSearchParams(location.search).has('daily'); } catch (e) { return false; } })();
if (daily) location.replace('daily/');
const start = daily ? new Promise(() => {}) : code ? import('./visit.js').then(m => m.start(code.toLowerCase()))
  : !live ? game()
    : live.then(l => (l ? l.liveBoot() : false)).catch(() => false).then(going => (going ? new Promise(() => {}) : game()));

const REPAIRED = 'paintmix.repaired';      // the build last downloaded again, so a failure that stays doesn't loop

// The files on this phone don't fit together: drop them and fetch this page's scripts and styles past the browser's
// cache. Only downloaded files go. The player's save is in localStorage and is never touched.
async function repair() {
  try {
    if (localStorage.getItem(REPAIRED) === BUILD) return;
    if (!(await fetch('sw.js', { method: 'HEAD', cache: 'no-store' })).ok) return;      // HEAD goes past the worker: are we online?
    localStorage.setItem(REPAIRED, BUILD);
  } catch (e) { return; }      // offline, or no storage to remember the try in
  const reg = await worker?.getRegistration();
  if (reg) {
    const prefix = 'perfect-palette:' + reg.scope + ':';      // the same as sw.js's
    await reg.unregister();
    for (const name of await caches.keys()) if (name.startsWith(prefix)) await caches.delete(name);
  }
  const files = performance.getEntriesByType('resource').map(r => r.name).filter(url => url.startsWith(location.origin) && /\.(js|css)$/.test(url));
  await Promise.all([...new Set(files)].map(url => fetch(url, { cache: 'reload' }).catch(() => {})));
  location.reload();
}

start.then(() => { try { localStorage.removeItem(REPAIRED); } catch (e) { /* private */ } live?.then(l => l && l.liveReady()); }, async error => {
  console.error('Perfect Palette could not start', error);
  const status = document.getElementById('boot-status');
  if (status) {
    status.textContent = 'Perfect Palette couldn’t open.';
    const why = document.createElement('small');      // so a screenshot says what went wrong
    why.textContent = `${BUILD} · ${error}`;
    status.after(why);
  } else if (document.getElementById('app')?.childElementCount) return;
  if (NATIVE) (await live)?.liveFailed(error);      // a live update that will not open: back to the app as installed
  if (NATIVE || code) return;

  if (!initialController) await repair();      // nothing installed yet: the browser's own cache is the mix, and quick to replace

  // A failed import never reaches registration in app.js. Check for fresh files and retry
  // once a different worker takes over. A reload keeps the player’s browser save intact.
  const retry = () => {
    if (worker?.controller && worker.controller !== initialController) location.reload();
  };
  worker?.addEventListener('controllerchange', retry);
  retry();
  const reg = await Promise.resolve(registerServiceWorker()).catch(() => {});
  await reg?.update().catch(() => {});
  const next = reg?.installing || reg?.waiting;
  if (!next) return repair();
  next.addEventListener('statechange', () => { if (next.state === 'redundant') repair(); });
});
