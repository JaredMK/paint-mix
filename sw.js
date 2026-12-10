// Perfect Palette's service worker: every file cached on the first visit, then served from the cache (it plays with no network).
// Bump VERSION with every change to a file below, so phones pick the new files up on their next visit.
const VERSION = 'pm-v53';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'src/app.js', 'src/mix.js', 'src/endless.js', 'src/econ.js', 'src/paintings.js', 'src/exhibits.js', 'src/exhibit-woodblock.js', 'src/real-uk-wave.js', 'art/uk-wave-p.jpg', 'art/uk-wave-m.jpg', 'src/real-uk-snow.js', 'art/uk-snow-p.jpg', 'art/uk-snow-m.jpg', 'src/real-uk-rain.js', 'art/uk-rain-p.jpg', 'art/uk-rain-m.jpg', 'src/real-uk-plum.js', 'art/uk-plum-p.jpg', 'art/uk-plum-m.jpg', 'src/real-uk-fire.js', 'art/uk-fire-p.jpg', 'art/uk-fire-m.jpg', 'src/real-uk-fuji.js', 'art/uk-fuji-p.jpg', 'art/uk-fuji-m.jpg', 'src/real-uk-kaji.js', 'art/uk-kaji-p.jpg', 'art/uk-kaji-m.jpg', 'src/real-uk-ejiri.js', 'art/uk-ejiri-p.jpg', 'art/uk-ejiri-m.jpg', 'src/real-uk-amida.js', 'art/uk-amida-p.jpg', 'art/uk-amida-m.jpg', 'src/real-uk-maple.js', 'art/uk-maple-p.jpg', 'art/uk-maple-m.jpg', 'src/real-uk-cat.js', 'art/uk-cat-p.jpg', 'art/uk-cat-m.jpg', 'src/real-uk-storm.js', 'art/uk-storm-p.jpg', 'art/uk-storm-m.jpg', 'src/artkit.js', 'src/exhibit-masters.js', 'src/real-ms-starry.js', 'src/real-ms-scream.js', 'src/real-ms-pearl.js', 'src/real-ms-mona.js', 'art/ms-pearl-p.jpg', 'art/ms-pearl-m.jpg', 'art/ms-mona-p.jpg', 'art/ms-mona-m.jpg', 'art/ms-starry-p.jpg', 'art/ms-starry-m.jpg', 'art/ms-scream-p.jpg', 'art/ms-scream-m.jpg', 'src/debug.js', 'src/wordmark.js', 'src/share.js', 'src/platform.js', 'src/style.css', 'src/fonts.css',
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
