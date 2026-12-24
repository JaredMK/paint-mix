// node tools/test-game-center.mjs: Game Center. What each save has earned, and the app sending it through a stand-in
// for the iPhone's plugin (ios/App/App/GameCenter.swift): once each, quietly, again after a failure; none on the web.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { ACHIEVEMENTS, LEADERBOARD, earned, facts } from '../src/achieve.js';

const P = 'com.jarheadlabs.perfectpalette.', keys = ids => ids.map(id => id.replace(P, '')).sort();

// The list itself, against App Store Connect's limits, and its pictures.
assert.equal(ACHIEVEMENTS.length, 15);
assert.equal(new Set(ACHIEVEMENTS.map(a => a.id)).size, 15);
assert.ok(ACHIEVEMENTS.reduce((n, a) => n + a.pts, 0) <= 1000);
for (const a of ACHIEVEMENTS) {
  assert.ok(a.pts > 0 && a.pts <= 100 && a.id.length <= 100, a.k);
  const png = fs.readFileSync(new URL(`../assets/app/game-center/${a.k}.png`, import.meta.url));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[25]], [1024, 1024, 2], a.k + ': 1024x1024, no transparency');
}

// The rules, on small made-up rooms.
const room = (id, n) => ({ id, paintings: Array.from({ length: n }, (_, i) => ({ id: id + i, lv: i === n - 1 ? 2 : 0 })) });
const rooms = ['a', 'b', 'c', 'd', 'e', 'f'].map(k => room(k, 10)), all = rooms.flatMap(r => r.paintings);
const ctx = { rooms, find: id => all.find(p => p.id === id), levelOf: p => p.lv, starsOf: v => [70, 80, 90].filter(s => v >= s).length };
const save = (o = {}) => ({ exact: 0, rounds: 0, clean: 0, pt: { done: {}, cur: {} }, hall: {}, ...o });
const paint = (list, avg) => ({ done: Object.fromEntries(list.map(p => [p.id, { avg, pcts: [avg] }])), cur: {} });
const got = s => keys(earned(facts(s, ctx)));
assert.deepEqual(got(save()), []);
assert.deepEqual(got({}), []);
assert.deepEqual(got(save({ exact: 1 })), ['perfect1']);
assert.deepEqual(got(save({ pt: { done: {}, cur: { a0: { pcts: [80, 100] } } } })), ['perfect1']);
assert.deepEqual(got(save({ exact: 50, rounds: 1000, clean: 25 })), ['mix1000', 'perfect1', 'perfect50', 'streak10', 'streak25']);
assert.deepEqual(got(save({ rounds: 999, clean: 9, best: 80 })), []);
assert.deepEqual(got(save({ pt: paint([all[0]], 89) })), ['painting1']);
assert.deepEqual(got(save({ pt: paint(rooms[0].paintings, 80) })), ['exhibit1', 'master1', 'painting1', 'painting10']);
assert.deepEqual(got(save({ pt: paint(all.slice(0, 50), 95) })), ['exhibit1', 'exhibit5', 'goldroom', 'master1', 'painting1', 'painting10', 'painting50', 'stars3']);
assert.deepEqual(got(save({ hall: { areas: { north: ['a'], south: null } } })), ['wing1']);

const host = 'https://palette.test/';
const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {});
async function open(width, height, app) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  page.errors = [];
  page.on('pageerror', e => page.errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== new URL(host).origin) return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  await page.addInitScript(app => {
    if (sessionStorage.seed) { localStorage.setItem('paintmix.v1', sessionStorage.seed); sessionStorage.removeItem('seed'); }
    if (sessionStorage.gc) { localStorage.setItem('paintmix.gc', sessionStorage.gc); sessionStorage.removeItem('gc'); }
    window.gc = { log: [], signedIn: true, fail: false, shown: true };
    if (!app) return;
    const call = (name, answer) => async o => { window.gc.log.push([name, o]); if (window.gc.fail && name !== 'signIn') throw Error('offline'); return answer(); };
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', Plugins: { GameCenter: {
      signIn: call('signIn', () => ({ signedIn: window.gc.signedIn, player: window.gc.signedIn ? 'T:one' : '' })),
      achieve: call('achieve', () => {}), score: call('score', () => {}), open: call('open', () => ({ shown: window.gc.shown })),
    } } };
  }, app);
  await page.goto(host);
  await page.locator('.scr.home').waitFor();
  return page;
}
const read = page => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
const sent = async page => (await page.evaluate(() => window.gc.log)).filter(l => l[0] !== 'signIn');
async function load(page, s) {
  await page.evaluate(v => { sessionStorage.seed = v; }, JSON.stringify(s));
  await page.reload();
  await page.locator('.scr.' + s.screen).waitFor();
  await page.waitForTimeout(150);
}

for (const [w, h] of [[390, 844], [360, 640]]) {
  const page = await open(w, h, true);
  await page.waitForTimeout(100);
  assert.deepEqual(await page.evaluate(() => window.gc.log), [], 'a new player is not signed in');

  // A save from before the update: everything it earned goes at once with no banner, then never again.
  const s = Object.assign(await read(page), { rounds: 40, exact: 3, best: 12, streak: 0 });
  delete s.clean;
  await load(page, s);
  assert.deepEqual(keys((await sent(page))[0][1].ids), ['perfect1', 'streak10']);
  assert.equal((await sent(page))[0][1].banner, false);
  assert.deepEqual((await sent(page))[1], ['score', { id: LEADERBOARD.id, value: 12 }]);
  await load(page, s);
  assert.deepEqual(await sent(page), []);

  // One new achievement: Apple's banner, on a quiet screen. Not while mixing.
  // (Leaving the page sends what is waiting, as putting the app away does, so what was sent is put back.)
  const before = await page.evaluate(() => localStorage.getItem('paintmix.gc'));
  s.clean = 12; s.exact = 50; s.screen = 'play';
  await load(page, s);
  assert.deepEqual(await sent(page), [], 'nothing over a mix');
  await page.evaluate(v => { sessionStorage.gc = v; }, before);
  s.screen = 'home';
  await load(page, s);
  assert.deepEqual(await sent(page), [['achieve', { ids: [P + 'perfect50'], banner: true }]]);

  // Offline: it stays unsent and goes the next time.
  s.clean = 26;
  await page.addInitScript(() => { if (sessionStorage.off) window.gc.fail = true; });
  await page.evaluate(() => { sessionStorage.off = '1'; });
  await load(page, s);
  assert.deepEqual((await sent(page)).map(l => l[0]), ['achieve']);
  await page.evaluate(() => sessionStorage.removeItem('off'));
  await load(page, s);
  assert.deepEqual((await sent(page)).map(l => l[0]), ['achieve', 'score']);
  assert.equal((await sent(page))[1][1].value, 26);

  // Settings: the row opens Apple's screen; with nobody signed in, a note.
  await page.evaluate(() => { window.gc.log = []; document.querySelector('[data-act="settings"]').click(); });
  const row = page.locator('[data-act="gamecenter"]');
  await row.scrollIntoViewIfNeeded();
  await page.screenshot({ path: `/tmp/gc-settings-${w}.png` });
  await row.click();
  await page.waitForTimeout(100);
  assert.deepEqual((await sent(page)).map(l => l[0]), ['open']);
  await page.evaluate(() => { window.gc.shown = false; });
  await row.click();
  await page.getByText('Sign in to Game Center in iPhone Settings').waitFor();

  // Debug tools on: nothing is sent.
  s.exact = 60; s.rounds = 1200;
  await page.evaluate(() => { localStorage.setItem('paintmix.devx', '1'); localStorage.setItem('paintmix.debug', JSON.stringify({ on: true })); });
  await load(page, s);
  assert.deepEqual(await page.evaluate(() => window.gc.log), []);
  assert.deepEqual(page.errors, []);
  await page.close();

  // The web: no row, no calls.
  const web = await open(w, h, false);
  await load(web, Object.assign(await read(web), { rounds: 40, exact: 3 }));
  await web.evaluate(() => document.querySelector('[data-act="settings"]').click());
  assert.equal(await web.locator('[data-act="gamecenter"]').count(), 0);
  assert.equal(await web.evaluate(() => localStorage.getItem('paintmix.gc')), null);
  assert.deepEqual(web.errors, []);
  await web.close();
}
await browser.close();
console.log('Game Center: ok');
