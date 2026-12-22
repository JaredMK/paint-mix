// node tools/test-guests.mjs — visit order, gifts and paid requests on both phone sizes.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { GUESTS, dropIn, guestFinish, guestRecords, loadGuests, meetGuests, nextVisit, readVisit } from '../src/guests.js';
const hall = { own: {} };
let book = loadGuests();
const finish = n => { for (let i = 0; i < n; i++) guestFinish(book, 1, () => 0.99); };
finish(12);
assert.equal(book.finishes, 0);
meetGuests(book, hall, g => g.trigger === 'cat');
finish(1);
meetGuests(book, hall, g => g.trigger === 'light');
finish(1);
book = loadGuests(JSON.parse(JSON.stringify(book)));
assert.equal(book.finishes, 2);
finish(7);
assert.deepEqual(book.visits.map(v => v.i), [3, 4, 3, 4, 3]);
readVisit(book, 3);
assert.equal(guestRecords(book)[3].notes.length, 1);
assert.equal(guestRecords(book)[3].unread, 2);
meetGuests(book, hall, () => true);
finish(200);
assert.equal(meetGuests(book, hall, () => true), false);
assert.equal(book.visits.length, 48);
assert.equal(Object.keys(hall.own).length, 12);
for (let i = 0; i < 12; i++) {
  for (let j = 0; j < 4; j++) readVisit(book, i);
  assert.equal(guestRecords(book)[i].notes.length, 4);
}

// The gap is one, two or three paintings, drawn once and kept through a reload.
{
  const seen = new Set();
  for (let t = 0; t < 300; t++) {
    let b = loadGuests();
    meetGuests(b, { own: {} }, g => g.trigger === 'cat');
    let n = 0;
    while (b.visits.length < 2) {
      guestFinish(b); n++;
      const gap = b.gap;
      b = loadGuests(JSON.parse(JSON.stringify(b)));
      assert.equal(b.gap, gap);
    }
    assert(n >= 1 && n <= 3);
    seen.add(n);
  }
  assert.deepEqual([...seen].sort(), [1, 2, 3]);
}

// Drop-ins: one for each related painting, never for what was up before, never before the first visit.
{
  const own = { own: {} }, up = new Set(['an-kittens']), look = () => dropIn(b, id => up.has(id));
  let b = loadGuests({ visits: [{ i: 3, at: 1, read: false }], finishes: 2 });
  look();
  assert.equal(b.visits.length, 1);
  assert.equal(look(), false);
  up.add('an-chatnoir'); up.add('vg-roses');
  look();
  assert.deepEqual(b.visits.map(v => [v.i, v.near]), [[3, undefined], [3, 'an-chatnoir']]);
  assert.equal(nextVisit(b).near, undefined);                       // introduced first
  readVisit(b, 3);
  b = loadGuests(JSON.parse(JSON.stringify(b)));
  meetGuests(b, own, g => g.trigger === 'flowers');
  assert.equal(nextVisit(b).near, 'an-chatnoir');
  up.add('ps-bodin'); up.add('uk-cat');
  look();                                                          // two at once bring one
  assert.equal(b.visits.filter(v => v.near).length, 2);
  readVisit(b, 3); readVisit(b, 3);
  assert.deepEqual(guestRecords(b)[3].notes.map(n => n.near ?? n.n), [0, 'an-chatnoir', 'ps-bodin']);
  assert.equal(look(), false);
  assert.equal(nextVisit(b).i, 2);
  for (let i = 0; i < 50; i++) guestFinish(b);
  assert.equal(b.visits.filter(v => v.i === 3 && !v.near).length, 4);  // drop-ins do not use up the four entries
}

// Check every request against the live catalog. No sponsored purchase requires a positive balance.
globalThis.self = globalThis;
const { requestFor, collectTip } = await import('../src/guest-requests.js');
const { exhibitOf, findPainting } = await import('../src/exhibits.js');
const { freshEcon } = await import('../src/econ.js');
const state = { hall: { ...hall, deco: {}, hung: {} }, pt: { done: {}, cur: {} }, econ: freshEcon(0), guests: book };
state.econ.coins = 0;
state.econ.open = Object.fromEntries(GUESTS.map(g => [g.ex, true]));
assert.deepEqual(GUESTS.map((g, i) => requestFor(state, i, false).cost), [50, 0, 150, 0, 0, 60, 90, 50, 0, 0, 0, 500]);
assert(requestFor(state, 2, true).disabled);
const related = GUESTS.flatMap(g => Object.keys(g.near));
assert.equal(new Set(related).size, related.length);
for (const id of related) assert(findPainting(id) && !GUESTS.some(g => g.trigger === id || g.target === id), id);
for (const [i, g] of GUESTS.entries()) {
  const x = exhibitOf(g.ex);
  assert.equal(x.paintings.find(p => p.id === g.trigger).name.replaceAll("'", "’"), g.art);
  assert.equal(collectTip(state, i), 0);
  if (g.kind === 'open') state.econ.open[g.target] = true;
  else if (g.kind === 'hang') {
    assert(x.paintings.some(p => p.id === g.target));
    state.pt.done[g.target] = {};
  } else if (g.kind === 'piece') state.hall.deco[g.ex] = { at: { wl: g.target } };
  else state.hall.deco[g.ex] = { [g.kind]: g.target };
  assert.equal(collectTip(state, i), g.pay);
  state.guests = loadGuests(JSON.parse(JSON.stringify(state.guests)));
  assert.equal(collectTip(state, i), 0);
}
assert.equal(state.econ.coins, 505);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH, args: ['--disable-webgl'] });


async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, serviceWorkers: 'block' });
  const cdp = await page.context().newCDPSession(page);
  const errors = [];
  page.on('pageerror', e => {console.error(e); errors.push(e.message);});
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  // Seed only once, so a normal reload exercises the game's own persisted state.
  await page.addInitScript(() => {
    if (!sessionStorage.seed) return;
    localStorage.setItem('paintmix.v1', sessionStorage.seed);
    sessionStorage.removeItem('seed');
  });
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  const act = name => page.locator(`[data-act="${name}"]`);
  async function load(s, there = '[data-act="gbopen"]') {
    await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, s);
    await page.reload();
    await page.locator(there).waitFor();
  }
  await page.goto('https://palette.test/');
  await page.locator('.home').waitFor();
  const fresh = await read();
  page.setDefaultTimeout(12000);
  const tap = (name, v) => (v == null ? act(name).first() : page.locator(`[data-act="${name}"][data-v="${v}"]`)).click();
  delete fresh.guests;
  Object.assign(fresh, { screen: 'hall', xp: 200 });
  fresh.econ.coins = 0;
  fresh.pt.tour = 'done';
  fresh.pt.freeRoom = 'masters';
  const results = await page.evaluate(async () => {
    const { ALL_PAINTINGS } = await import('/src/exhibits.js');
    return Object.fromEntries(ALL_PAINTINGS.map(p => [p.id, { avg: 92, n: 1, at: 1, pts: 5, cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 92) }]));
  });
  for (const g of GUESTS) {
    if (g.ex !== 'first') fresh.econ.open[g.ex] = true;
    fresh.pt.done[g.trigger] = results[g.trigger];
    if (g.kind === 'hang') fresh.pt.done[g.target] = results[g.target];
  }
  await load(fresh);
  assert.equal((await read()).guests.visits.length, 12);
  await tap('gbopen');
  await tap('gbguest', 0);
  await tap('gbplace');
  await tap('gbslot', 'c3');
  await tap('gbcancel');
  assert.equal((await read()).hall.deco.masters, undefined);
  await tap('gbplace');
  await tap('gbslot', 'c2');
  await tap('gbconfirm');
  assert.equal((await read()).hall.deco.masters.at.c2, 'sg0');
  await tap('gbopen');
  await tap('gbguest', 0);
  await tap('gbrequest');
  await tap('gbaccept');
  await tap('gbslot', 'wr');
  await tap('gbconfirm');
  const bench = await read();
  assert.equal(bench.hall.deco.masters.at.wr, 'bench_oak');
  assert.equal(bench.econ.coins, 30);
  await page.reload();
  await tap('gbopen');
  await tap('gbguest', 0);
  await tap('gbrequest');
  assert.equal(await act('gbaccept').count(), 0);
  await tap('gbclose');
  await tap('gbnext');
  await tap('gbclose');
  await tap('gbrequest');
  await tap('gbaccept');
  assert.equal((await read()).econ.coins, 55);
  await tap('gbnext');
  await tap('gbclose');
  await tap('gbrequest');
  await tap('gbaccept');
  const kit = await read();
  assert.equal(kit.econ.open.vangogh, true);
  assert.equal(kit.econ.brushRefills, fresh.econ.brushRefills + 1);
  assert.equal(kit.econ.coins, 130);
  await load({ ...fresh, screen: 'gallery' }, '.galgrid');
  assert.equal(await act('gbopen').count(), 0);      // never on the list of exhibits
  await load(fresh);
  await tap('gbopen');
  // A finger moves the list: the game stops touch drags everywhere else.
  const spot = await page.locator('.gblist').boundingBox();
  await page.evaluate(() => { document.querySelector('.gblist').scrollTop = 0; });
  const x = spot.x + spot.width / 2, y = spot.y + spot.height * .7;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let d = 15; d <= 150; d += 15) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - d }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForFunction(() => document.querySelector('.gblist').scrollTop > 60);
  // One scrolling list: every guest met is in it, and the rest are silhouettes with no words.
  const list = await page.evaluate(() => {
    const el = document.querySelector('.gblist'), rest = el.querySelector('.gbunmet');
    el.scrollTop = 1e4;
    return { met: el.querySelectorAll('.gbline').length, rest: rest?.children.length ?? 0, words: rest?.textContent.trim() ?? '', top: el.scrollTop,
      over: el.scrollHeight - el.clientHeight, wide: el.scrollWidth - el.clientWidth };
  });
  assert.equal(list.met + list.rest, 12);
  assert.equal(list.words, '');
  assert(list.over > 0 && Math.abs(list.top - list.over) < 2 && list.wide <= 0);
  await tap('gbguest', 11);
  await tap('gbclose');
  await tap('gbback');
  assert(Math.abs(await page.evaluate(() => document.querySelector('.gblist').scrollTop) - list.top) < 2);
  await tap('gbguest', 11);
  await tap('gbrequest');
  assert.match(await page.locator('.gbcard').innerText(), /500/);
  await tap('gbaccept');
  await tap('gbcancel');
  assert.equal((await read()).econ.coins, 0);
  await tap('gbaccept');
  await tap('gbconfirm');
  const remy = await read();
  assert.equal(remy.hall.deco.abstract.floor, 'check');
  assert.equal(remy.hall.own['floor:check@abstract'], 1);
  assert.equal(remy.econ.coins, 150);
  // A real Gallery finish advances the queue even on a replay, then hanging cannot count it twice.
  const almost = await read(), id = 'boat', cols = results[id].cols.slice(0, -1);
  almost.guests.finishes = 2; almost.guests.gap = 3;
  almost.screen = 'paint'; almost.pt.room = 'first'; almost.pt.open = id;
  const seq = await page.evaluate(async id => {
    const { findPainting } = await import('/src/exhibits.js');
    return Object.entries(findPainting(id).colors.at(-1).m).flatMap(([k, n]) => Array(n).fill(k));
  }, id);
  almost.pt.cur[id] = { cols, pcts: cols.map(() => 100), pts: 0, xp: 0, seq, res: null };
  await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, almost);
  await page.reload();
  await tap('mix');
  await tap('hangnext');
  const returned = await read();
  assert.equal(returned.guests.finishes, 0);
  assert.equal(returned.guests.visits.length, 13);
  assert.equal(returned.guests.visits.at(-1).i, 0);
  // Kit opened Van Gogh's room: another of his flower paintings going up brings them back to look for a cup.
  const more = await read();
  more.guests.visits.forEach(v => { v.read = true; });
  more.econ.open.vangogh = true;
  more.pt.done['vg-irises'] = results['vg-irises'];
  more.screen = 'hall';
  await load(more);
  assert.deepEqual((await read()).guests.visits.at(-1).near, 'vg-irises');
  await tap('gbopen');
  assert.doesNotMatch(await page.locator('.guestbook').innerText(), /met|Next visit/);
  await tap('gbguest', 2);
  assert.match(await page.locator('.gbnote').last().innerText(), /Came to see Irises[\s\S]*white jug/);
  if (process.env.GUEST_SHOTS) await page.screenshot({ path: process.env.GUEST_SHOTS + '/near-' + width + '.jpg', type: 'jpeg' });
  assert.deepEqual(errors, []);
  console.log('Guest book, gifts and requests passed at', width, height);
  await page.close();
}
try { await check(390, 844); await check(360, 640); } finally { await browser.close(); }
