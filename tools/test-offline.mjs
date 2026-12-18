// node tools/test-offline.mjs — a real service worker needs a localhost origin, not page.route.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { chromium } from 'playwright';
import { BUILD } from '../src/build.js';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json' };
let previous = true;
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (!path.startsWith('/paint-mix/')) return res.writeHead(404).end();
  const file = path.slice('/paint-mix/'.length) || 'index.html';
  try {
    let data = await readFile(new URL('../' + file, import.meta.url));
    if (previous && file === 'sw.js') data = `
      self.addEventListener('install', e => e.waitUntil(caches.open('pm-v1').then(cache =>
        cache.addAll(['src/app.js', 'src/build.js', 'src/exhibits.js']))));
      self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));`;
    if (previous && file === 'src/build.js') data = "export const BUILD = 'pm-v1';";
    // Block remote logging without Playwright routing, which disables the browser's HTTP cache.
    res.writeHead(200, {
      'Content-Type': types[extname(file)] || 'application/octet-stream',
      'Cache-Control': previous && file.startsWith('src/') ? 'max-age=600' : 'no-store',
      'Content-Security-Policy': "connect-src 'self'",
    });
    res.end(data);
  } catch { res.writeHead(404).end(); }
});

const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH
  ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH }
  : {});
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/paint-mix/`;
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const online = await context.newPage();
  await online.goto(base + 'privacy.html');
  const prefix = 'perfect-palette:' + base + ':';
  await online.evaluate(async prefix => {
    // Old installs, a sibling Pages project, and an unrelated cache with stale copies of game files.
    await caches.open(prefix + 'pm-v2');
    await (await caches.open('pm-v3')).put('/other/src/app.js', new Response('other'));
    const unrelated = await caches.open('unrelated');
    await unrelated.put('index.html', new Response('stale fallback'));
    await unrelated.put('src/boot.js', new Response('stale script'));
    await navigator.serviceWorker.register('sw.js');
  }, prefix);
  await online.waitForFunction(() => !!navigator.serviceWorker.controller);
  previous = false;
  assert.match(await online.evaluate(async () => (await fetch('src/build.js')).text()), /pm-v1/, 'old HTTP response still fresh');
  await online.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    window.oldWorker = registration.active;
    await registration.update();
  });
  await online.waitForFunction(() => navigator.serviceWorker.controller !== window.oldWorker &&
    navigator.serviceWorker.controller?.state === 'activated');
  assert.deepEqual((await online.evaluate(() => caches.keys())).sort(), ['pm-v3', 'unrelated', prefix + BUILD].sort());
  const installed = await online.evaluate(async cacheName => {
    const response = await caches.match('src/build.js', { cacheName });
    return response.text();
  }, prefix + BUILD);
  assert.ok(installed.includes(BUILD), 'installation must bypass the previous build in the HTTP cache');
  await online.goto(base);
  await online.locator('.scr.home').waitFor();
  // Leave the game before changing XP so its save-on-hide can't overwrite this fixture.
  await online.goto(base + 'privacy.html');
  await online.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('paintmix.v1'));
    Object.assign(save, { xp: 70, own: ['w', 'k'], screen: 'home' });
    localStorage.setItem('paintmix.v1', JSON.stringify(save));
  });
  await online.close();
  server.close();
  await context.setOffline(true);

  const offline = await context.newPage();
  const errors = [];
  offline.on('pageerror', e => errors.push(e.message));
  await offline.goto(base + '?offline=1');
  await offline.locator('.scr.home').waitFor();
  await offline.locator('[data-act="gallery"]').click();
  await offline.locator('[data-act="exhibit"][data-v="first"]').click();
  await offline.locator('[data-act="expaint"]').click();
  await offline.locator('.scr.paint').waitFor();
  assert.ok(await offline.evaluate(async () => {
    const { findPainting } = await import('./src/exhibits.js');
    const { loadArtwork } = await import('./src/paintings.js');
    const painting = findPainting('ab-square');
    await loadArtwork(painting);
    return painting.shapes.length;
  }), 'an unvisited painting can load its paths offline');
  await offline.setViewportSize({ width: 360, height: 640 });
  // The fallback for an uncached navigation must use this build's own index, too.
  await offline.goto(base + 'missing.html');
  await offline.locator('.scr.paint').waitFor();
  assert.deepEqual(errors, []);
  console.log('Cache upgrade and isolation, offline launch, Gallery, painting data and navigation fallback passed.');
} finally {
  if (server.listening) server.close();
  await browser.close();
}
