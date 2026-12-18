// node tools/test-catalog.mjs — catalog fidelity and cold-start requests, including a restored result.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { buildPainting, loadArtwork } from '../src/paintings.js';

globalThis.self ??= globalThis;
const { ALL_PAINTINGS } = await import('../src/exhibits.js');
const traced = ALL_PAINTINGS.filter(p => p.art);
assert.ok(traced.length);
for (const p of traced) {
  assert.equal(p.shapes, null, p.id);
  const [real] = Object.values(await import(`../src/real-${p.id}.js`));
  const expected = buildPainting({ ...p, real }, { ex: p.ex });
  await loadArtwork(p);
  // Includes every recipe, RGB target, migration map, region's color, path and drawing order.
  assert.deepEqual(p, expected, p.id);
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
try {
  const page = await browser.newPage({ serviceWorkers: 'block', viewport: { width: 390, height: 844 } });
  const requests = [], errors = [];
  page.on('pageerror', e => errors.push(e.message));
  let release, squareOffline = true;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route('**/*', async route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    const file = u.pathname === '/' ? 'index.html' : u.pathname.slice(1);
    if (file.startsWith('src/real-')) {
      requests.push(file);
      if (file === 'src/real-ab-square.js' && squareOffline) return route.abort();
      await gate;
    }
    await route.fulfill({ path: fileURLToPath(new URL('../' + file, import.meta.url)) });
  });
  await page.goto('https://palette.test/');
  await page.waitForSelector('.home');
  assert.deepEqual(requests, []);
  const { id, count, save } = await page.evaluate(async () => {
    const { findPainting } = await import('/src/exhibits.js');
    const p = findPainting('uk-wave');
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    s.screen = 'done';
    s.xp = 2000;
    s.econ.open[p.ex] = true;
    s.pt.open = p.id;
    s.pt.room = p.ex;
    s.pt.seen[p.ex] = s.pt.warmed[p.ex] = true;
    s.pt.done[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 96), avg: 96, pts: 10, at: Date.now(), n: 1 };
    return { id: p.id, count: p.orig.length, save: JSON.stringify(s) };
  });
  // Install after the previous document saves on visibilitychange.
  await page.addInitScript(s => localStorage.setItem('paintmix.v1', s), save);
  await page.reload();
  await page.waitForSelector('.dpair [data-trace]', { state: 'attached' });
  await page.locator('.dpair [data-v="yours"]').click();
  await page.waitForSelector('.pv [data-trace]', { state: 'attached' });
  const download = page.waitForEvent('download');
  const shared = page.evaluate(async () => (await import('/src/share.js')).shareNow());
  release();
  assert.equal(await shared, 'saved');
  assert.equal(await (await download).failure(), null);
  for (const selector of ['.dpair [data-v="yours"]', '.dpair [data-v="orig"]', '.pv']) {
    const paths = page.locator(selector + ' .ptshapes path[d]');
    assert.equal(await paths.count(), count);
  }
  assert.deepEqual(requests, [`src/real-${id}.js`]);
  // The first card cannot load its outlines. The hall later gets them, and the same Share
  // button must be able to make a valid file without switching to another painting first.
  assert.equal(await page.evaluate(async () => {
    const { findPainting } = await import('/src/exhibits.js');
    const { prepShare, shareNow } = await import('/src/share.js');
    const { WORDMARK } = await import('/src/wordmark.js');
    const p = findPainting('ab-square');
    prepShare(p.id, { name: p.name, painting: p, cols: p.colors.map(c => c.c), avg: 100, stars: 3, wordmark: WORDMARK, ar: p.w / p.h });
    return shareNow();
  }), 'failed');
  squareOffline = false;
  const retry = await page.evaluate(async () => {
    const { findPainting } = await import('/src/exhibits.js');
    const { hallPicture } = await import('/src/hallpics.js');
    const p = findPainting('ab-square');
    const failed = p.shapes === null;
    const picture = await hallPicture(p, { cols: p.colors.map(c => c.c) }, 128);
    return { failed, restored: p.shapes.length === p.orig.length, size: Math.max(picture.width, picture.height) };
  });
  assert.deepEqual(retry, { failed: true, restored: true, size: 128 });
  const recovered = page.waitForEvent('download');
  assert.equal(await page.evaluate(async () => (await import('/src/share.js')).shareNow()), 'saved');
  assert.equal((await recovered).suggestedFilename(), 'black-square-perfect-palette.png');
  assert.deepEqual(errors, []);
  console.log(`Matched ${traced.length} traced paintings. No traces on home, one for a restored result, viewer and share. Hall and share retries passed.`);
} finally {
  await browser.close();
}
