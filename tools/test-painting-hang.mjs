// node tools/test-painting-hang.mjs — choices after finishing a painting on both phone sizes.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH, args: ['--disable-webgl'] });
const result = cols => ({ cols, pcts: cols.map(() => 100), pts: cols.length * 3, avg: 100, n: 1 });

async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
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
  async function load(s) {
    await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, s);
    await page.reload();
    await page.locator('.scr.' + s.screen).waitFor();
  }
  await page.goto('https://palette.test/');
  await page.locator('.home').waitFor();
  const fresh = await read();
  const { first, works, seq } = await page.evaluate(async () => {
    const { exhibitOf, findPainting } = await import('/src/exhibits.js');
    const colors = room => Object.fromEntries(exhibitOf(room).paintings.map(p => [p.id, p.colors.map(c => c.c)]));
    const last = findPainting('ms-mona').colors.at(-1).m;
    return { first: colors('first'), works: colors('masters'), seq: Object.keys(last).flatMap(k => Array(last[k]).fill(k)) };
  });

  // An older save with two completed starters still needs the museum introduction.
  const intro = structuredClone(fresh);
  intro.xp = 200;
  intro.screen = 'done';
  for (const id of ['boat', 'fruit']) intro.pt.done[id] = result(first[id]);
  intro.pt.open = 'fruit';
  intro.pt.last = { id: 'fruit', ...intro.pt.done.fruit, first: true };
  await load(intro);
  await act('hangintro').waitFor();
  assert.equal(await act('hangnext').count(), 0);

  // An existing museum owner without a tour marker can choose immediately after the last mix.
  const s = structuredClone(intro);
  const id = 'ms-mona', other = 'ms-scream';
  s.screen = 'paint';
  s.econ.open.masters = s.pt.seen.masters = true;
  s.pt.room = 'masters';
  s.pt.open = id;
  s.pt.last = null;
  const cols = works[id].slice(0, -1);
  s.pt.cur[id] = { cols, pcts: cols.map(() => 100), pts: cols.length * 3, xp: cols.length * 5, seq, res: null };
  delete s.hall.hung;
  s.hall.order.masters = Object.keys(works).reverse();
  await load(s);
  await act('mix').click();
  await page.locator('.scr.done').waitFor();
  const done = await read();
  assert.equal(done.pt.done[id].avg, 100);
  assert.equal(await act('hang').innerText(), 'Hang it in your museum');
  assert.equal(await act('hangnext').innerText(), 'Choose next painting');
  await page.evaluate(() => document.fonts.ready);
  for (const name of ['hang', 'hangnext', 'share']) {
    assert.ok(await act(name).evaluate(b => {
      const r = b.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth &&
        b.scrollWidth <= b.clientWidth && b.scrollHeight <= b.clientHeight;
    }), `${name} clipped at ${width}×${height}`);
  }
  await act('hangnext').click();
  await page.locator('.scr.room').waitFor();
  await page.reload();
  await page.locator('.scr.room').waitFor();
  const placed = await read();
  assert.equal(placed.pt.room, 'masters');
  assert.equal(placed.pt.last, null);
  assert.equal(placed.hall.hung[id], true);
  assert.deepEqual(placed.hall.order, s.hall.order);
  assert.deepEqual(placed.pt.done, done.pt.done);
  assert.equal(placed.econ.coins, done.econ.coins);
  await page.locator(`[data-act="open"][data-v="${other}"]`).click();
  assert.equal((await read()).pt.open, other);

  // Completing the room returns to the Gallery to pick a different exhibit.
  const full = structuredClone(done);
  for (const [key, colors] of Object.entries(works)) full.pt.done[key] = result(colors);
  await load(full);
  await act('hangnext').click();
  await act('exhibit').first().waitFor();
  const gallery = await read();
  assert.equal(gallery.screen, 'gallery');
  assert.equal(gallery.hall.hung[id], true);
  assert.equal(gallery.pt.last, null);

  // Manual hanging still offers a frame swap and enters the museum.
  await load(done);
  await act('hang').click();
  await page.locator(`[data-act="hangpic"][data-v="${other}"]`).click();
  await act('hanggo').click();
  await page.locator('.scr.hall').waitFor();
  const manual = await read();
  assert.equal(manual.hall.hung[id], true);
  assert.equal(manual.pt.last, null);
  assert.deepEqual(manual.hall.order.masters, s.hall.order.masters.map(k => k === id ? other : k === other ? id : k));
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Painting hanging tests passed at ${width}×${height}.`);
}

try {
  await check(390, 844);
  await check(360, 640);
} finally { await browser.close(); }
