// Today's Color offline: every file kept, the page itself asked for fresh first so a new build shows on the next visit.
// To release a change: raise the number here and in every ?v= (node tools/daily-site-bump.mjs does it all).
const V = 21, PREFIX = 'todays-color:' + self.registration.scope + ':', CACHE = PREFIX + V;
const FILES = ['./', `style.css?v=${V}`, `app.js?v=${V}`, `game.js?v=${V}`, `mixes.js?v=${V}`, `stir.js?v=${V}`, `card.js?v=${V}`, `coat.js?v=${V}`, `cal.js?v=${V}`, `log.js?v=${V}`, 'font.woff2', 'bg.webp', 'bg-wide.webp', 'icon.svg', 'logo.svg', 'icon-180.png', 'manifest.webmanifest', '../icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith(PREFIX) && n !== CACHE) await caches.delete(n); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (/\/admin(\/|$)/.test(new URL(r.url).pathname) || /\/admin\//.test(r.referrer)) return;   // the stats page always uses the network
  if (r.mode === 'navigate') {
    if (!r.url.startsWith(self.registration.scope)) return;
    // asked past the browser's own 10-minute copy, or a new build hides behind it: the network's page if it answers within 2 seconds, else the kept one
    e.respondWith((async () => {
      const net = fetch(r.url, { cache: 'no-cache' }).then(x => (x.ok ? x : Promise.reject(x.status)));
      net.catch(() => {});
      try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 2000))]); } catch (err) { return (await caches.match('./', { cacheName: CACHE })) || net.catch(() => Response.error()); }
    })());
    return;
  }
  e.respondWith(caches.match(r, { cacheName: CACHE }).then(hit => hit || fetch(r)));
});
