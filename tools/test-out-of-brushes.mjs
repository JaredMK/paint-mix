// node tools/test-out-of-brushes.mjs — out of brushes, the player stays on the mixing screen: paints and Mix locked, the
// empty can shaking in the top bar with the wait, and play picks up again when a brush is back. SHOTS=dir saves pictures.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { PAINTINGS } from '../src/paintings.js';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
const T0 = Date.parse('2026-12-18T12:00:00Z'), MIN = 60000;

async function check(width, height, screen) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block', deviceScaleFactor: 2 });
  await page.clock.install({ time: new Date(T0) });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  await page.addInitScript(() => { if (sessionStorage.seed) { localStorage.setItem('paintmix.v1', sessionStorage.seed); sessionStorage.removeItem('seed'); } });
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  await page.goto('https://palette.test/');
  await page.locator('.home').waitFor();
  const s = await read(), boat = PAINTINGS.find(p => p.id === 'boat');
  s.screen = screen; s.rounds = 30; s.xp = 200; s.unlock = null; s.ptGift = false;
  Object.assign(s.econ, { b: 1, at: T0 - 5 * MIN, graceUntil: 0, brushRefills: 1 });
  s.round = { target: { m: { r: 1, y: 1 }, c: [230, 120, 40] }, seq: ['b', 'b'], pre: 2, tn: 1, res: null, cap: 5, lv: 1, keys: ['r', 'y', 'b'] };
  s.pt.tour = 'done'; s.pt.seen.first = true; s.pt.open = boat.id;
  // a painting whose color is far from what is in the bowl: the target is worked out from the painting
  s.pt.cur[boat.id] = { cols: [], pcts: [], pts: 0, xp: 0, seq: 'r' in boat.colors[0].m ? ['b', 'b'] : ['r', 'r'], pre: 2, tn: 1, res: null };
  await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, s);
  await page.reload();
  const act = name => page.locator(`[data-act="${name}"]`), scr = screen === 'play' ? '.scr.endl' : '.scr.paint';
  const seq = async () => { const x = await read(); return (screen === 'play' ? x.round : x.pt.cur[boat.id]).seq; };
  await page.locator(scr).waitFor();
  assert.equal(await page.locator('.outchip').count(), 0);

  // The last brush breaks: the result shows, and Next brings the next color, not a card over it.
  await act('mix').click();
  await page.clock.runFor(9000);
  assert.equal((await read()).econ.b, 0);
  assert.equal(await page.locator('.outchip').count(), 0, 'the result is read first');
  await act('next').click();
  await page.locator(scr + ' .outchip').waitFor();
  assert.equal(await page.locator('.unl').count(), 0);
  assert.match(await page.locator('.outchip').innerText(), /Refill in\s+15 min/);
  assert.equal(await page.locator('.outchip .can').evaluate(el => getComputedStyle(el).animationIterationCount), 'infinite');
  // The bar still fits: the can is whole and nothing in the bar overlaps it.
  assert.ok(await page.evaluate(() => { const r = [...document.querySelectorAll('.top > .back, .tright > *')].map(e => e.getBoundingClientRect()).filter(b => b.width); return r.every((b, i) => b.left >= 0 && b.right <= innerWidth && (!i || b.left >= r[i - 1].right - .5)); }));
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${screen}-${width}x${height}.png` });

  // Paints and Mix do nothing but shake the can.
  await page.locator('.pmpot[data-act="add"]').first().click({ force: true });
  assert.deepEqual(await seq(), []);
  assert.equal(await page.locator('.outchip.hard').count(), 1);
  await act('mix').click({ force: true });
  assert.deepEqual(await seq(), []);
  assert.equal(await page.locator('.pmblobs.go').count(), 0);

  // The can opens the card; its Close, or a tap beside it, comes back to the same screen.
  for (const close of [() => act('outx').click(), () => page.mouse.click(4, height - 4)]) {
    await act('outcard').click();
    await page.locator('.unl.out').waitFor();
    await page.locator('.unl.out').evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));   // a tap beside a card still fading in is ignored
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${screen}-card-${width}x${height}.png` });
    await close();
    assert.equal(await page.locator('.unl.out').count(), 0);
    assert.equal(await page.locator(scr + ' .outchip').count(), 1);
  }

  // The wait counts down, and a brush coming back unlocks the same screen by itself.
  await page.clock.fastForward(5 * MIN);
  assert.match(await page.locator('.outchip').innerText(), /Refill in\s+10 min/);
  await page.clock.fastForward(10 * MIN);
  assert.equal(await page.locator('.outchip').count(), 0);
  assert.equal(await page.locator('.tright .lvb').isVisible(), true);
  await page.locator('.pmpot[data-act="add"]').first().click();
  assert.equal((await seq()).length, 1);

  // A stored refill, from the can, unlocks it at once and keeps what is in the bowl.
  const half = await read(); half.econ.b = 0; half.econ.at = T0 + 20 * MIN;
  await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, half);
  await page.reload();
  await act('outcard').click();
  await act('refillnow').click();
  assert.equal(await page.locator('.unl.out, .outchip').count(), 0);
  assert.equal((await read()).econ.b, 7);
  assert.equal((await seq()).length, 1);
  await page.locator('.pmpot[data-act="add"]').first().click();
  assert.equal((await seq()).length, 2);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Out of brushes passed: ${screen} at ${width}×${height}.`);
}

try {
  for (const screen of ['play', 'paint']) await Promise.all([[390, 844], [360, 640], [320, 568]].map(([w, h]) => check(w, h, screen)));
} finally { await browser.close(); }
