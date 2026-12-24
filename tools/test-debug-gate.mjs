// node tools/test-debug-gate.mjs: Debug tools and the Test stats screen are not in the App Store app. They stay on the
// web, in a build run from Xcode (Capacitor's DEBUG) and on a phone already left out of the stats (Jared's own).
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const host = 'https://palette.test/';
const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {});
// kind: 'web', 'store' (App Store or TestFlight), 'xcode' (a debug build), 'mine' (App Store build, phone left out of the stats)
async function open(kind, hash = '') {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  page.errors = [];
  page.on('pageerror', e => page.errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== new URL(host).origin) return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  await page.addInitScript(kind => {
    localStorage.setItem('paintmix.debug', JSON.stringify({ on: true, recipe: true, live: true, all: true, auto: false }));   // left on from testing
    if (kind === 'mine') localStorage.setItem('paintmix.devx', '1');
    if (kind !== 'web') window.Capacitor = { DEBUG: kind === 'xcode', isNativePlatform: () => true, getPlatform: () => 'ios', Plugins: {} };
  }, kind);
  await page.goto(host + hash);
  await page.locator('.scr.home').waitFor();
  return page;
}
async function look(page) {
  const strip = await page.evaluate(() => document.documentElement.classList.contains('dbg'));
  await page.locator('[data-act="settings"]').first().click();
  await page.locator('.scr.settings').waitFor();
  const row = !!(await page.locator('[data-act="debug"]').count());
  await page.locator('[data-act="about"]').click();
  const hrefs = await page.locator('.ablinks a').evaluateAll(a => a.map(x => x.getAttribute('href')));
  await page.locator('[data-act="aboutx"]').first().click();
  await page.locator('[data-act="setback"]').first().click();
  await page.locator('.scr.home').waitFor();
  await page.locator('#title').dispatchEvent('pointerdown');
  await page.waitForTimeout(900);
  return { strip, row, hrefs, stats: !!(await page.locator('.scr.stats').count()) };
}

for (const kind of ['web', 'xcode', 'mine']) {
  const page = await open(kind);
  const got = await look(page);
  assert.deepEqual([got.strip, got.stats, got.row], [true, true, true], kind + ': debug tools are there');
  assert.deepEqual(page.errors, [], kind);
  await page.close();
}
{
  const page = await open('store', '#debug');
  assert.equal(await page.locator('#dbg:not([hidden])').count(), 0, 'store: #debug opens nothing');
  const got = await look(page);
  assert.deepEqual([got.strip, got.stats, got.row], [false, false, false], 'store: no debug strip, no Test stats, no Settings row');
  // About carries the privacy policy and the support page
  assert.deepEqual(got.hrefs, ['https://jaredmk.github.io/paint-mix/privacy.html', 'https://jaredmk.github.io/paint-mix/support.html']);
  assert.deepEqual(page.errors, []);
  await page.close();
}
await browser.close();
console.log('test-debug-gate: ok');
