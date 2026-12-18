// node tools/test-save-progression.mjs — startup and player progress across updates.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { PAINTINGS } from '../src/paintings.js';

const host = 'https://palette.test/';
const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH
  ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {});
const read = page => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
const result = (p, avg, rgb) => ({ avg, cols: p.colors.map(() => rgb), pcts: p.colors.map(() => avg), n: 1, pts: 0 });

async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  await page.clock.setFixedTime(new Date('2026-12-18T12:00:00Z'));
  const errors = [];
  page.on('pageerror', e => { console.error(e); errors.push(e.message); });
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== new URL(host).origin) return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  await page.addInitScript(offPt => {
    localStorage.setItem('paintmix.remote', JSON.stringify({ offEx: ['ink', 'modern', 'vangogh'], offPt }));
    if (sessionStorage.seed) localStorage.setItem('paintmix.v1', sessionStorage.seed);
  }, [...PAINTINGS.map(p => p.id), 'ms-mona']);
  async function load(s) {
    await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, s);
    await page.reload();
    await page.locator('.scr.' + s.screen).waitFor();
    return read(page);
  }

  await page.goto(host);
  await page.locator('.scr.home').waitFor();
  const fresh = await read(page);
  assert.ok(fresh.pt.mig.buy && fresh.pt.mig.starryRoom);
  await page.evaluate(async () => {
    const { exhibitOf, ptReleased } = await import('./src/exhibits.js');
    const first = exhibitOf('first');
    if (first.paintings.length !== 8 || !first.paintings.every(p => ptReleased(p.id))) throw Error('starter hidden');
    if (exhibitOf('vangogh') || ptReleased('ms-starry') || ptReleased('ms-mona')) throw Error('hidden artwork released');
  });

  // New and previous-build first sessions finishing the starters must not unlock every other room.
  const s = structuredClone(fresh);
  s.xp = 90;
  for (const p of PAINTINGS) s.pt.done[p.id] = result(p, 95, [90, 80, 70]);
  assert.deepEqual((await load(s)).econ.open, {});
  delete s.pt.mig.buy;
  delete s.pt.mig.starryRoom;
  s.pt.done['ms-starry'] = { avg: 88, cols: [] };
  assert.deepEqual((await load(s)).econ.open, {});

  // A genuinely older save keeps its rooms and updates paintings even while their rooms are hidden.
  const old = structuredClone(s);
  old.pt.mig = {};
  old.pt.done['in-tetons'] = { avg: 78, cols: [] };
  const migrated = await load(old);
  assert.ok(migrated.econ.open.vangogh && migrated.econ.open.ink);
  for (const id of ['ms-starry', 'in-tetons']) {
    assert.ok(migrated.pt.done[id].cols.length);
    assert.equal(migrated.pt.done[id].avg, old.pt.done[id].avg);
  }
  old.pt.done = { 'ms-starry': old.pt.done['ms-starry'] };
  const moved = await load(old);
  assert.deepEqual(moved.econ.open, { vangogh: true });
  assert.equal(moved.pt.tour, 'done', 'a hidden room still counts as owned');

  // Hidden practice rooms can have completed results, including when another palette is queued.
  const practice = { ...fresh, screen: 'play', xp: 90, rounds: 7, set: 'ink',
    round: { set: 'ink', res: { pct: 80 }, keys: ['k', 'w'], seq: ['w'], target: { m: { k: 1 } } },
    econ: { ...fresh.econ, open: { ink: true, masters: true } } };
  for (const set of ['ink', 'masters']) {
    const next = await load({ ...practice, set });
    const expected = set === 'ink' ? null : set;
    assert.equal(next.set, expected);
    assert.equal(next.round.set ?? null, expected);
    assert.equal(next.round.res, null);
    assert.equal(next.rounds, practice.rounds);
    assert.equal(await page.locator('[data-act="paintsets"]').getAttribute('data-v'), expected || '');
  }
  const pending = await load({ ...practice, ptGift: true });
  assert.equal(pending.round.gift, true);
  await page.locator('.ptunl').waitFor();

  // Zoom follows the just-finished version, with the better attempt still saved for the gallery.
  const p = PAINTINGS[0], replay = structuredClone(s);
  replay.screen = 'done';
  replay.pt.open = p.id;
  replay.pt.last = { id: p.id, ...result(p, 70, [11, 22, 33]) };
  await load(replay);
  const yours = page.locator('[data-act="view"][data-v="yours"]');
  const color = await yours.locator('.pton').first().getAttribute('fill');
  await yours.click();
  assert.equal(await page.locator('.pv .pton').first().getAttribute('fill'), color);
  assert.deepEqual((await read(page)).pt.done[p.id], s.pt.done[p.id]);

  // Starting Endless over from the stats page must only clear its own progress.
  const museum = structuredClone(s);
  Object.assign(museum.hall, { areas: { north: ['masters'] }, order: { first: [p.id] }, hung: { [p.id]: true },
    own: { 'wall:#b23a24@first': 1 }, deco: { first: { wall: '#b23a24' } } });
  Object.assign(museum.econ, { open: { masters: true }, songs: { ending: true }, coins: 375 });
  Object.assign(museum, { tunes: { main: 'ending', first: 'legend' }, rounds: 20, best: 4, setGood: { masters: 5 } });
  await load(museum);
  await page.locator('#title').dispatchEvent('pointerdown');
  const reset = page.locator('[data-act="reset"]');
  await reset.waitFor();
  const before = await read(page);
  await reset.click();
  await reset.click();
  const after = await read(page);
  for (const key of ['pt', 'hall', 'econ', 'tunes', 'sessions']) assert.deepEqual(after[key], before[key], key);
  for (const key of ['xp', 'rounds', 'best', 'setGood']) assert.deepEqual(after[key], fresh[key], key);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Save and progression tests passed at ${width}×${height}.`);
}

try {
  await check(390, 844);
  await check(360, 640);
} finally { await browser.close(); }
