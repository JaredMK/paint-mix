// A new player's way into the museum, in Chromium: after one starter the Gallery previews the museum; after two the
// player hangs both paintings; then the first walk: a gold marker to their room, the free pick there
// (Apprentice rooms only), the reveal in the same arch, then the exhibit page. A save from before skips it all.
//   node test/tour.mjs [--size 390x844]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); }

const args = process.argv.slice(2), opt = { size: '390x844' };
for (let i = 0; i < args.length; i++) if (args[i].startsWith('--')) opt[args[i].slice(2)] = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true;
const [W, H] = opt.size.split('x').map(Number);
const root = new URL('../../', import.meta.url).pathname, out = opt.out || new URL('../shots/tour/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const url = `http://localhost:${server.address().port}/`;
const flags = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
let fails = 0;
const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) fails++; };
const save = page => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));

async function setup(page, n, extra) {
  // Apply fixtures after the previous document's visibility-change save has run.
  await page.addInitScript(() => {
    const fixture = localStorage.getItem('tour-test-fixture');
    if (!fixture) return;
    localStorage.setItem('paintmix.v1', fixture);
    localStorage.removeItem('tour-test-fixture');
  });
  await page.route('https://firestore.googleapis.com/**', route => route.fulfill({ json: { fields: {} } }));
  await page.goto(url);
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  await page.evaluate(async ([n, extra]) => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
    s.xp = 2000; s.screen = 'gallery'; s.econ.coins = 1000; s.pt.seen.first = true;
    EXHIBITS.find(x => x.first).paintings.slice(0, n).forEach((p, i) => {
      const cols = p.colors.map(c => c.c);
      s.pt.done[p.id] = { cols, pcts: cols.map(() => 90), avg: 90, pts: 10, at: now - i * 60e3, n: 1 };
    });
    Object.assign(s.pt, extra || {});
    localStorage.setItem('tour-test-fixture', JSON.stringify(s));
  }, [n, extra]);
  await page.reload();
  await page.waitForSelector('.gal');
}

const browser = await chromium.launch({ args: flags });
let appr = [];
try {
  // 1. one starter done: preview only, no exhibits to buy or paintings to hang
  let page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  await setup(page, 1);
  check(await page.$$eval('.xcard', b => b.length) === 1 && !(await page.$('.xcard.locked')), 'one starter: the gallery shows the first paintings alone');
  check(!!(await page.$('.hbanner.preview')) && !(await page.$('[data-act="hall"]')) && !(await page.$('[data-act="hangintro"]')) && !(await page.$('.unl.free')), 'one starter: museum preview without entry, hanging, or a free pick');
  await page.screenshot({ path: out + `1-gallery-one-${W}.png` });
  await page.close();

  // 1b. the second starter just finished (its done screen): one hang sheet, no X, and a drag moves the painting on show
  page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  await setup(page, 1);
  await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    const p = EXHIBITS.find(x => x.first).paintings[1];
    const i = p.colors.length - 1, target = p.colors[i];
    s.screen = 'paint'; s.pt.open = p.id;
    s.pt.cur[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 93), pts: 3 * p.colors.length, seq: [], res: { i, m: target.m, c: target.c, pct: 93, band: 0, pts: 3 } };
    localStorage.setItem('tour-test-fixture', JSON.stringify(s));
  });
  await page.reload();
  await page.getByRole('button', { name: 'Finish ›' }).click();
  await page.waitForSelector('[data-act="hangintro"]');
  check((await save(page)).pt.tour === 'hang', 'finishing the second starter starts the museum introduction');
  await page.click('[data-act="hangintro"]'); await page.waitForSelector('.unl.cu.hang.intro'); await page.waitForTimeout(500);
  check(await page.$$eval('.unl.cu', e => e.length) === 1 && !(await page.$('.unl.cu.hang .shopx')), 'from the finished painting: one hang sheet, no X');
  {
    const from = await page.$('.unl.cu.hang .cucell:not(.wait)'), to = await page.$('.unl.cu.hang .cucell.wait'), id = await from.evaluate(e => e.dataset.v), at = await to.evaluate(e => e.dataset.v);
    const a = await from.boundingBox(), b = await to.boundingBox();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(a.x + a.width / 2 + (b.x + b.width / 2 - a.x - a.width / 2) * i / 8, a.y + a.height / 2 + (b.y + b.height / 2 - a.y - a.height / 2) * i / 8);
    await page.mouse.up(); await page.waitForTimeout(400);
    const now = await page.$eval('.unl.cu.hang', (e, id) => { const c = e.querySelector(`.cucell[data-v="${id}"]`), r = c.getBoundingClientRect(); return [r.x, r.y]; }, id);
    check(Math.hypot(now[0] - b.x, now[1] - b.y) < 4 && !!(await page.$(`.unl.cu.hang .cucell.wait[data-v="${at}"]`)), 'a dragged painting stays where it is dropped, on screen');
    await page.mouse.click(5, 5); await page.waitForTimeout(300);
    check(!!(await page.$('.unl.cu.hang.intro')), 'a tap outside does not close it');
  }
  await page.close();

  // 2. a save from before (three done, no tour) skips it all
  page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  await setup(page, 3);
  check((await save(page)).pt.tour === 'done' && !(await page.$('.tourintro')) && await page.$('.xcard.locked') !== null, 'an old save with three done: no tour, rooms to buy as before');
  await page.close();

  // 3. the second starter: the museum card, both paintings hung, the walk
  page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  await setup(page, 2);
  check(await page.$$eval('.tourintro .tourpic', b => b.length) === 2, 'two done: "Look at these!" with both paintings');
  check(!(await page.$('.xcard.locked')), 'still no rooms to buy behind it');
  await page.waitForTimeout(800);
  await page.screenshot({ path: out + `2-card-${W}.png` });
  await page.click('[data-act="hangintro"]');
  await page.waitForSelector('.unl.cu.hang.intro');
  check((await page.$eval('.unl.cu.hang .cuh', e => e.textContent)) === 'Hang your paintings', 'the room plan: "Hang your paintings"');
  await page.waitForTimeout(500);
  // tap the other starter: it is picked, and the sheet stays put (no pop)
  const sel0 = await page.$eval('.unl.cu.hang .cucell.hot', e => e.dataset.v);
  const other = await page.$$eval('.unl.cu.hang .cucell:not(.wait)', (cs, s0) => cs.map(c => c.dataset.v).filter(v => v && v !== s0), sel0);
  await page.click(`.unl.cu.hang .cucell[data-v="${other[0]}"]`);
  check(await page.$eval('.unl.cu.hang', e => e.classList.contains('stay') && getComputedStyle(e.querySelector('.unlcard')).animationName === 'none')
    && await page.$eval('.unl.cu.hang .cucell.hot', e => e.dataset.v) === other[0], 'tap the other starter: picked, the sheet stays put');
  // drag one that is not picked onto an empty spot: it moves there
  const before = JSON.stringify((await save(page)).hall.order || {});
  const from = await page.$(`.unl.cu.hang .cucell[data-v="${sel0}"]`), to = await page.$('.unl.cu.hang .cucell.wait');
  const a = await from.boundingBox(), b = await to.boundingBox();
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(a.x + a.width / 2 + (b.x - a.x) * i / 8, a.y + a.height / 2 + (b.y - a.y) * i / 8);
  await page.mouse.up(); await page.waitForTimeout(400);
  check(JSON.stringify((await save(page)).hall.order || {}) !== before && await page.$eval('.unl.cu.hang .cucell.hot', e => e.dataset.v) === sel0, 'drag the other starter to a spot: it moves and is picked');
  await page.screenshot({ path: out + `3-hang-${W}.png` });
  await page.click('[data-act="hanggo"]');
  await page.waitForFunction(() => window.__hall && window.__hall.plan && document.querySelector('.tourb'), null, { timeout: 30000 });
  let s = await save(page);
  check(s.pt.tour === 'walk' && s.screen === 'hall' && Object.values(s.hall.hung).filter(Boolean).length === 2, 'only two paintings are hung before the museum walk begins');
  check((await page.$eval('.tourb', e => e.textContent)) === 'Tap the arrow', 'the bubble: "Tap the arrow"');
  check(await page.$eval('.h3-vis', e => getComputedStyle(e).display === 'none'), 'no visitors chip on the walk');
  check(!(await page.$('.h3chip .decobtn')), 'no Decorate on the walk');
  await page.waitForTimeout(3000);
  await page.waitForSelector('.h3guide:not([hidden])', { timeout: 10000 });
  await page.screenshot({ path: out + `4-walk-${W}.png` });
  await page.click('.h3guide');
  await page.waitForFunction(() => /paintings are up/.test((document.querySelector('.tourb') || {}).textContent || ''), null, { timeout: 30000 });
  check((await save(page)).pt.tour === 'seen' && !(await page.$('[data-act="tourpick"]')), 'the marker walks there; stood in the room: a look round, no button yet');
  check(!!(await page.$('.h3guide[hidden]')), 'the marker is gone in the room');
  await page.waitForTimeout(600);
  await page.screenshot({ path: out + `5-seen-${W}.png` });
  await page.waitForFunction(() => /Pick a new exhibit/.test((document.querySelector('.tourb') || {}).textContent || ''), null, { timeout: 12000 });
  check((await save(page)).pt.tour === 'soon', 'a few seconds on: "Pick your next exhibit", walk to the empty room');
  check(await page.evaluate(async () => { document.body.classList.add('h3card'); await new Promise(r => setTimeout(r, 300)); const v = getComputedStyle(document.querySelector('.tourb')).visibility; document.body.classList.remove('h3card'); await new Promise(r => setTimeout(r, 50)); return v === 'hidden' && getComputedStyle(document.querySelector('.tourb')).visibility === 'visible'; }), 'a painting card open: the bubble steps aside, and comes back after');
  await page.waitForSelector('.h3guide:not([hidden])', { timeout: 10000 });
  await page.screenshot({ path: out + `5b-soon-${W}.png` });
  await page.click('.h3guide');
  // the walk stops back from the bay: keep the last look at it before the list opens
  for (let i = 0; i < 60 && !(await page.$('.unl.free')); i++) { await page.screenshot({ path: out + `5c-bay-${W}.png` }); await page.waitForTimeout(350); }
  await page.waitForSelector('.unl.free', { timeout: 30000 });
  check((await save(page)).screen === 'hall', 'one tap on the arrow: walks to the empty room and the free list opens in the hall');
  const ids = await page.$$eval('.frpick', b => b.map(x => x.dataset.v));
  appr = await page.evaluate(async () => { const m = await import('/src/exhibits.js'); return m.EXHIBITS.filter(x => !x.first && m.exLevel(x) === 0 && x.keys.length === 5).map(x => x.id); });
  check(ids.length === appr.length && ids.every(i => appr.includes(i)), `the free list: the five-paint Apprentice rooms only (${ids.length})`);
  check(!ids.includes('ukiyoe') && !ids.includes('abstract'), 'no Woodblock prints or Abstract Art in the free list');
  await page.screenshot({ path: out + `6-pick-${W}.png` });
  const name = await page.locator(`.frpick[data-v="${ids[0]}"] b`).textContent();
  const bay = await page.evaluate(() => {
    const { nav, plan } = window.__hall;
    return { i: plan.rope.i, x: nav.x, z: nav.z, yaw: nav.yaw, pitch: nav.pitch };
  });
  const animated = page.waitForFunction(() => {
    const { world } = window.__hall;
    return world.byZone.get('rope:barrier')?.[0]?.matrix.elements[13] < 0
      && world.byZone.get('rope:sign')?.[0]?.matrix.elements[13] > 0;
  });
  await page.click(`.frpick[data-v="${ids[0]}"]`);
  await animated;
  s = await save(page);
  check(s.econ.open[ids[0]] && s.screen === 'hall' && !(await page.$('.tourb')), 'picked: the rope and sign move while still in the hall');
  await page.waitForFunction(({ bay, id }) => !window.__hall.plan.rope && window.__hall.plan.bays[bay.i].wing?.id === id, { bay, id: ids[0] });
  check(await page.evaluate(({ x, z, yaw, pitch }) => {
    const { nav } = window.__hall;
    return !nav.walk && Math.hypot(nav.x - x, nav.z - z) < 0.05 && Math.abs(nav.yaw - yaw) < 0.05
      && Math.abs(nav.pitch - pitch) < 0.05;
  }, bay), 'the exhibit opens in the original arch with the camera still in place');
  await page.screenshot({ path: out + `7-new-${W}.png` });
  await page.waitForSelector('.scr.room .unl.xin');
  s = await save(page);
  check(s.pt.tour === 'done' && s.pt.room === ids[0] && s.screen === 'exhibit', 'the selected exhibit opens automatically');
  check(await page.$eval('.unl.xin .xinh', e => e.textContent) === name
    && await page.$$eval('.scr.room .tile', tiles => tiles.length >= 8)
    && !(await page.$('.tile .dtag')), 'the selected exhibit has its info card and painting grid');
  await page.screenshot({ path: out + `9-room-${W}.png` });
  await page.click('.unl.xin [data-act="exgo"]');
  await page.waitForSelector('.unl.xin', { state: 'hidden' });
  const painting = page.locator('.scr.room .tile').nth(1);
  const paintingId = await painting.getAttribute('data-v');
  await painting.click();
  s = await save(page);
  check(s.screen === 'paint' && s.pt.open === paintingId, 'the player can choose a painting after the info card');
  await page.close();

  // 4. the free pick not made yet: the gallery shows every room, Apprentice ones free, the rest locked
  page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  await setup(page, 2, { tour: 'done' });
  await page.waitForSelector('.unl.free');
  await page.click('[data-act="freelater"]');
  await page.waitForTimeout(300);
  const cards = await page.$$eval('.xcard.locked', b => b.map(x => ({ id: x.dataset.v, free: x.classList.contains('free'), t: x.textContent })));
  check(cards.length > 6 && cards.filter(c => c.free).map(c => c.id).sort().join() === appr.slice().sort().join() && cards.every(c => c.free ? /Free/.test(c.t) && !/· Free/.test(c.t) : /Locked/.test(c.t)), 'before the free pick: five-paint Apprentice rooms free, the rest locked');
  await page.screenshot({ path: out + `10-gallery-free-${W}.png`, fullPage: false });
  const hard = cards.find(c => c.id === 'ukiyoe');
  await page.click(`.xcard[data-v="${hard.id}"]`);
  await page.waitForSelector('.unl.buy');
  check(!(await page.$('.unl.buy [data-act="buyx"]')) && /free exhibit first/.test(await page.$eval('.unl.buy', e => e.textContent)), 'a room with more paints: no buying, pick the free one first');
  await page.click('[data-act="buyno"]');
  await page.click(`.xcard[data-v="${appr[0]}"]`);
  await page.waitForSelector('.unl.buy [data-act="freepick"]');
  await page.click('.unl.buy [data-act="freepick"]');
  await page.waitForTimeout(600);
  s = await save(page);
  check(s.econ.open[appr[0]] && s.pt.freeRoom === appr[0] && s.econ.coins === 1000 && s.screen === 'exhibit', 'an Apprentice room from the gallery: open, free');
  await page.close();
} finally { await browser.close(); server.close(); }
console.log(fails ? `${fails} failed` : 'all ok');
process.exit(fails ? 1 : 0);
