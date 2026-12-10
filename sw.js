// Perfect Palette's service worker: every file cached on the first visit, then served from the cache (it plays with no network).
// Bump VERSION with every change to a file below, so phones pick the new files up on their next visit.
const VERSION = 'pm-v50';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'src/app.js', 'src/mix.js', 'src/endless.js', 'src/econ.js', 'src/paintings.js', 'src/exhibits.js', 'src/exhibit-woodblock.js', 'src/artkit.js', 'src/exhibit-masters.js', 'src/real-ms-starry.js', 'src/real-ms-scream.js', 'src/real-ms-pearl.js', 'src/real-ms-mona.js', 'art/ms-pearl-p.jpg', 'art/ms-pearl-m.jpg', 'art/ms-mona-p.jpg', 'art/ms-mona-m.jpg', 'art/ms-starry-p.jpg', 'art/ms-starry-m.jpg', 'art/ms-scream-p.jpg', 'art/ms-scream-m.jpg', 'src/debug.js', 'src/wordmark.js', 'src/share.js', 'src/platform.js', 'src/prefs.js', 'src/sound.js', 'src/music.js', 'src/style.css', 'src/fonts.css',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
