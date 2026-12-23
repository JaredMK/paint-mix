// node tools/test-live.mjs — the iOS app taking the website's newer game by itself (src/liveupdate.js), with a stand-in
// for the updater plugin and for the website.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const { note, text, files, KEEP } = require('../scripts/build-live.js');
const root = p => fileURLToPath(new URL('../' + p, import.meta.url));
const SITE = 'https://jaredmk.github.io/paint-mix/';

// The committed list is this checkout's, and lists exactly what the app is built from.
execFileSync(process.execPath, [root('scripts/build-live.js'), '--check'], { stdio: 'inherit' });
const mine = note();
assert.equal(text(mine), fs.readFileSync(root('app/latest.json'), 'utf8'));
assert.deepEqual(Object.keys(mine.files), files());
assert.ok(mine.files['index.html'] && mine.files['src/app.js'] && mine.files['src/liveupdate.js'] && !mine.files['sw.js'] && !mine.files['app/latest.json']);
assert.match(fs.readFileSync(root('scripts/build-app.js'), 'utf8'), /KEEP, hashes \} = require\('\.\/build-live\.js'\)/);
assert.ok(KEEP.includes('src') && KEEP.includes('art'));
// The plugin never talks to its maker's servers, and never updates by itself.
const cap = JSON.parse(fs.readFileSync(root('capacitor.config.json'), 'utf8')).plugins.CapacitorUpdater;
assert.deepEqual([cap.autoUpdate, cap.updateUrl, cap.statsUrl, cap.channelUrl, cap.resetWhenUpdate], [false, '', '', '', true]);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
const next = { ...mine, v: `pm-v${mine.seq + 1}`, seq: mine.seq + 1 };

// The updater plugin as the page sees it. What it holds outlives a reload.
function fakeUpdater(app) {
  const get = () => JSON.parse(localStorage.getItem('fakeup') || '{"calls":[],"bundles":[],"current":"builtin"}');
  const put = f => localStorage.setItem('fakeup', JSON.stringify(f));
  const call = (name, arg) => { const f = get(); f.calls.push([name, arg && arg.manifest ? { ...arg, manifest: arg.manifest.length, first: arg.manifest.find(m => m.file_name === 'index.html') } : arg]); put(f); };
  window.fakeup = { get, set: v => put({ ...get(), ...v }) };
  const other = new Proxy({}, { get: () => async () => ({}) });
  const CapacitorUpdater = {
    notifyAppReady: async () => { call('ready'); return {}; },
    current: async () => ({ bundle: { id: get().current }, native: app }),
    list: async () => ({ bundles: get().bundles }),
    delete: async o => { call('delete', o); const f = get(); f.bundles = f.bundles.filter(b => b.id !== o.id); put(f); },
    download: async o => { call('download', o); if (get().fail) throw new Error('checksum'); const f = get(), b = { id: 'b' + (f.bundles.length + 1), version: o.version }; f.bundles.push(b); put(f); return b; },
    set: async o => { call('set', o); const f = get(); if (!f.bundles.some(b => b.id === o.id)) throw new Error('gone'); f.current = o.id; put(f); },
    reset: async o => { call('reset', o); const f = get(); f.current = 'builtin'; put(f); },
  };
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', Plugins: new Proxy({ CapacitorUpdater }, { get: (o, k) => o[k] || other }) };
}

// A phone: `app` the installed app's version (null: the website in a browser), `site` what the website serves,
// `runs` the build the page itself is (a live update already taken), `broken` a game whose files will not load.
async function phone({ app = '1.0.0', site = mine, siteBuild, runs, broken, seed } = {}) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const asked = [], errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const build = v => `export const BUILD = '${v}';\n`;
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.href.startsWith(SITE)) {
      const p = u.pathname.slice('/paint-mix/'.length); asked.push(p);
      const headers = { 'access-control-allow-origin': '*' };
      if (site === 'down') return route.abort();
      if (p === 'app/latest.json') return route.fulfill({ headers, contentType: 'application/json', body: typeof site === 'string' ? site : JSON.stringify(site) });
      if (p === 'src/build.js') return route.fulfill({ headers, contentType: 'text/javascript', body: build(siteBuild || site.v) });
      return route.fulfill({ status: 404, headers, body: '' });
    }
    if (u.origin !== 'https://palette.test') return route.abort();
    const p = u.pathname.slice(1) || 'index.html';
    if (runs && p === 'src/build.js') return route.fulfill({ contentType: 'text/javascript', body: build(runs) });
    if (broken && p === 'src/app.js') return route.fulfill({ contentType: 'text/javascript', body: 'import "./nothing-here.js";' });
    if (!fs.existsSync(root(p))) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ path: root(p) });
  });
  if (app) await page.addInitScript(fakeUpdater, app);
  if (seed) await page.addInitScript(s => { for (const [k, v] of Object.entries(s)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v); }, seed);
  await page.goto('https://palette.test/');
  if (!broken) await page.locator('.home').waitFor();
  const live = fn => page.evaluate(`import('/src/liveupdate.js').then(m => (${fn})(m))`);
  return {
    page, asked, errors, live,
    check: () => live('m => m.liveCheck(true)'),
    up: () => page.evaluate(() => window.fakeup.get()),
    calls: async name => (await page.evaluate(() => window.fakeup.get())).calls.filter(c => c[0] === name).map(c => c[1]),
    state: () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.live') || '{}')),
    // The player's save, less what the game itself stamps as it runs.
    save: () => page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); return JSON.stringify([s.sessions[0].start, s.hall.at, s.econ.coins, s.xp, s.pt, localStorage.getItem('paintmix.dev')]); }),
    reopen: async () => { await page.reload(); await page.locator('.home').waitFor(); },
  };
}

// The website in a browser: no updater, nothing asked of the site's list.
{
  const g = await phone({ app: null, site: next });
  await g.page.waitForTimeout(300);
  assert.deepEqual(g.asked, []);
  assert.deepEqual(g.errors, []);
  await g.page.close();
}

// The app, the site on the same build: it says it started well and takes nothing.
{
  const g = await phone();
  await g.page.waitForFunction(() => window.fakeup.get().calls.some(c => c[0] === 'ready'));
  assert.equal(await g.check(), false);
  assert.deepEqual(await g.calls('download'), []);
  assert.ok(g.asked.includes('app/latest.json'));
  await g.page.close();
}

// A newer game on the site: every file is named with its hash, the update waits, and the next opening changes over.
// The save is the same before and after.
{
  const g = await phone({ site: next });
  await g.page.waitForFunction(() => !!localStorage.getItem('paintmix.v1'));
  const save = await g.save();
  assert.equal(await g.check(), true);
  const [d] = await g.calls('download');
  assert.equal(d.version, next.v);
  assert.equal(d.manifest, Object.keys(mine.files).length);
  assert.deepEqual(d.first, { file_name: 'index.html', file_hash: mine.files['index.html'][0], download_url: `${SITE}index.html?h=${mine.files['index.html'][0].slice(0, 12)}` });
  assert.deepEqual((await g.state()).p, { id: 'b1', v: next.v, seq: next.seq, app: '1.0.0' });
  assert.deepEqual(await g.calls('set'), []);                    // not while the game is open
  assert.equal(await g.check(), true);                           // asked again: the same one, not downloaded twice
  assert.equal((await g.calls('download')).length, 1);
  await g.page.reload();
  await g.page.waitForFunction(() => window.fakeup.get().calls.some(c => c[0] === 'set'));
  assert.deepEqual(await g.calls('set'), [{ id: 'b1' }]);
  assert.ok((await g.state()).t[next.v] >= 1);        // (a reload also puts the page away: counted there too)
  assert.equal(await g.save(), save);
  await g.page.close();
}

// Running the update: the try is cleared, nothing is left waiting.
{
  const g = await phone({ site: next, runs: next.v, seed: { 'paintmix.live': JSON.stringify({ p: { id: 'b1', v: next.v, seq: next.seq, app: '1.0.0' }, t: { [next.v]: 1 } }), fakeup: JSON.stringify({ calls: [], bundles: [{ id: 'b1' }], current: 'b1' }) } });
  await g.page.waitForFunction(() => window.fakeup.get().calls.some(c => c[0] === 'ready'));
  await g.page.waitForFunction(() => !JSON.parse(localStorage.getItem('paintmix.live')).p);
  assert.deepEqual(await g.state(), { t: {} });
  assert.deepEqual(await g.calls('set'), []);
  assert.equal(await g.check(), false);
  await g.page.close();
}

// Put away from the home screen with an update waiting: it changes over then. Not from anywhere else.
{
  const g = await phone({ site: next });
  await g.check();
  await g.live('m => m.liveSeen(false)');
  await g.page.waitForFunction(() => window.fakeup.get().calls.some(c => c[0] === 'set'));
  await g.page.close();
  const h = await phone({ site: next });
  await h.check();
  await h.page.locator('[data-act="settings"]').first().click();
  await h.live('m => m.liveSeen(false)');
  await h.page.waitForTimeout(200);
  assert.deepEqual(await h.calls('set'), []);
  await h.page.close();
}

// Nothing is taken: the switch is off, the update needs a newer app, the site is mid-deploy (its files are another
// build's), the list is damaged, there is no signal, or the build is older.
for (const [why, o] of [
  ['off', { site: next, seed: { 'paintmix.remote': JSON.stringify({ live: false }) } }],
  ['native', { site: { ...next, native: '1.1.0' } }],
  ['mid-deploy', { site: next, siteBuild: mine.v }],
  ['damaged', { site: { ...next, files: { ...next.files, '../evil.js': next.files['index.html'] } } }],
  ['not json', { site: '<html>' }],
  ['no signal', { site: 'down' }],
  ['older', { site: { ...mine, v: `pm-v${mine.seq - 1}`, seq: mine.seq - 1 } }],
]) {
  const g = await phone(o);
  assert.equal(await g.check(), false, why);
  assert.deepEqual(await g.calls('download'), [], why);
  assert.deepEqual(g.errors, [], why);
  await g.page.close();
}
// A newer app than the update asks for is fine.
{
  const g = await phone({ app: '1.2.0', site: { ...next, native: '1.1.0' } });
  assert.equal(await g.check(), true);
  await g.page.close();
}

// A download that fails leaves nothing waiting; an update tried three times is not tried again.
{
  const g = await phone({ site: next, seed: { fakeup: JSON.stringify({ calls: [], bundles: [], current: 'builtin', fail: true }) } });
  assert.equal(await g.check(), false);
  assert.equal((await g.state()).p, undefined);
  for (let i = 0; i < 5; i++) await g.check();
  assert.deepEqual((await g.state()).d, { v: next.v, n: 4 });   // then it stops asking for that build
  assert.equal((await g.calls('download')).length, 4);
  await g.page.close();
  const h = await phone({ site: next, seed: { 'paintmix.live': JSON.stringify({ t: { [next.v]: 3 } }) } });
  assert.equal(await h.check(), false);
  assert.deepEqual(await h.calls('download'), []);
  await h.page.close();
}

// An update whose files will not load: back to the app as installed. The installed app itself is never reset.
{
  const g = await phone({ broken: true, seed: { fakeup: JSON.stringify({ calls: [], bundles: [{ id: 'b1' }], current: 'b1' }) } });
  await g.page.waitForFunction(() => window.fakeup.get().calls.some(c => c[0] === 'reset'));
  assert.equal((await g.up()).current, 'builtin');
  await g.page.close();
  const h = await phone({ broken: true });
  await h.page.locator('#boot-status').filter({ hasText: 'couldn’t open' }).waitFor();
  await h.page.waitForTimeout(200);
  assert.deepEqual(await h.calls('reset'), []);
  await h.page.close();
}

// The shape check and the version order.
{
  const g = await phone();
  assert.deepEqual(await g.live(`m => [m.versionCmp('1.2.0', '1.10') < 0, m.versionCmp('1.0', '1.0.0') === 0, m.versionCmp('2', '1.9.9') > 0, m.liveNote(null), m.liveNote({ v: 'pm-v5', seq: 6, native: '1.0.0', files: {} })]`), [true, true, true, null, null]);
  await g.page.close();
}

await browser.close();
console.log('live updates: ok');
