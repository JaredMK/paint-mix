// node tools/test-brush-refills.mjs — earn and use Brush Refills through the game UI.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { ECON } from '../src/econ.js';
import { needAt } from '../src/endless.js';
import { PAINTINGS } from '../src/paintings.js';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
const xpAt = level => Array.from({ length: level - 1 }, (_, i) => needAt(i + 1)).reduce((a, b) => a + b, 0);
const recipe = m => Object.keys(m).flatMap(k => Array(m[k]).fill(k));

async function check(width, height) {
  // Fresh exhibit cards normally pulse forever, preventing a stable Playwright tap.
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await page.clock.setFixedTime(new Date('2026-12-18T12:00:00Z'));
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  // A departing page can save its brush timer. Install fixtures in the incoming document only.
  await page.addInitScript(() => {
    if (!sessionStorage.seed) return;
    localStorage.setItem('paintmix.v1', sessionStorage.seed);
    sessionStorage.removeItem('seed');
  });
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  const wallet = async () => (await read()).econ;
  const act = name => page.locator(`[data-act="${name}"]`);
  async function load(s) {
    await page.evaluate(seed => { sessionStorage.seed = JSON.stringify(seed); }, s);
    await page.reload();
    await page.locator(s.screen === 'gallery' ? '.scr.gal:not(.room)' : '.scr.' + s.screen).waitFor();
  }
  async function checkStock(dialog, n) {
    assert.match(await page.locator('.unl.' + dialog).innerText(), new RegExp(`\\b${n} refill${n === 1 ? '' : 's'} left\\b`, 'i'));
  }
  await page.goto('https://palette.test/');
  await page.locator('.home').waitFor();
  const fresh = await read();
  assert.equal(fresh.econ.brushRefills, 0);

  // The fifth level earns a refill alongside black paint and the usual drops, even during grace.
  await load({ ...fresh, screen: 'play', rounds: 18, xp: xpAt(5) - 1 });
  for (const k of recipe((await read()).round.target.m)) await page.locator(`.pmpot[data-v="${k}"]`).click();
  await act('mix').click();
  const fifth = await read();
  assert.equal(fifth.unlock, 'k');
  assert.equal(fifth.econ.coins, fresh.econ.coins + ECON.level);
  assert.equal(fifth.econ.brushRefills, 1);
  await page.reload();
  await act('shop').click();
  await checkStock('shop', 1);
  assert.equal(await page.locator('.shop [data-act="refill"]:enabled').count(), 0);
  assert.equal((await wallet()).brushRefills, 1);

  // A returning player starts with no retroactive rewards for past milestones or owned exhibits.
  const old = structuredClone(fresh);
  old.screen = 'paint';
  old.xp = xpAt(10) - 1;
  old.econ = { at: fresh.econ.at, b: 4, coins: 0, open: { masters: true }, st: { refills: 3 } };
  const boat = PAINTINGS.find(p => p.id === 'boat');
  old.pt.open = boat.id;
  old.pt.cur[boat.id] = { cols: [], pcts: [], pts: 0, xp: 0, seq: recipe(boat.colors[0].m), res: null };
  await load(old);
  const migrated = await wallet();
  assert.equal(migrated.brushRefills, 0);
  assert.equal(migrated.refillLevel, 9);
  await act('mix').click();
  const tenth = await wallet();
  assert.equal(tenth.refillLevel, 10);
  assert.equal(tenth.brushRefills, 1);
  assert.equal(tenth.coins, ECON.level);

  // The Shop asks first. Cancel keeps the same stock. Confirm costs only one refill.
  await page.reload();
  await act('shop').click();
  await checkStock('shop', 1);

  // The Shop's look stays plain: at most four text and background colors, two fonts, three type sizes.
  const look = await page.locator('.unl.shop .unlcard').evaluate(card => {
    const colors = new Set(), fonts = new Set(), sizes = new Set();
    for (const el of [card, ...card.querySelectorAll('*')]) {
      if (el.closest('svg')) continue;
      const c = getComputedStyle(el);
      if (c.backgroundColor !== 'rgba(0, 0, 0, 0)') colors.add(c.backgroundColor);
      if ([...el.childNodes].some(n => n.nodeType === 3 && n.data.trim())) { colors.add(c.color); fonts.add(c.fontFamily); sizes.add(c.fontSize); }
    }
    return { colors: [...colors], fonts: [...fonts], sizes: [...sizes] };
  });
  assert.ok(look.colors.length <= 4 && look.fonts.length <= 2 && look.sizes.length <= 3, JSON.stringify(look));
  assert.deepEqual(await page.locator('.shop .refills [data-act="pack"] .spr').allInnerTexts(), ['$0.99', '$4.99', '$19.99']);
  assert.equal(await page.locator('.shop .refills .shead .rfi').count(), 1);

  await act('refill').click();
  await checkStock('ask', 1);
  assert.equal(await act('askyes').innerText(), 'Use a refill');
  await act('askno').click();
  assert.deepEqual(await wallet(), tenth);
  await act('refill').click();
  await act('askyes').click();
  const used = await wallet();
  assert.equal(used.b, ECON.max);
  assert.equal(used.brushRefills, 0);
  assert.equal(used.st.refills, 4);
  assert.equal(used.coins, tenth.coins);
  assert.equal(used.st.coinsOut, 0);
  await checkStock('shop', 0);

  // The free Apprentice pick and a paid exhibit each earn one. Revisiting a room earns nothing.
  const gallery = structuredClone(fresh);
  gallery.screen = 'gallery';
  gallery.xp = xpAt(10);
  gallery.econ = { ...used, coins: ECON.exhibit, open: {} };
  gallery.pt.tour = 'done';
  for (const p of PAINTINGS.slice(0, 2)) gallery.pt.done[p.id] = { cols: p.colors.map(c => c.c), avg: 100, n: 1 };
  await load(gallery);
  await act('freepick').first().click();
  const free = await read();
  assert.ok(free.econ.open[free.pt.freeRoom]);
  assert.equal(free.econ.brushRefills, 1);
  assert.equal(free.econ.coins, ECON.exhibit);
  await load({ ...free, screen: 'gallery' });
  const locked = page.locator('.xcard.locked').first();
  const paidId = await locked.getAttribute('data-v');
  await locked.click();
  assert.equal((await wallet()).brushRefills, 1);
  await act('buyx').click();
  const paid = await read();
  assert.ok(paid.econ.open[paidId]);
  assert.equal(paid.econ.brushRefills, 2);
  assert.equal(paid.econ.coins, 0);
  await load({ ...paid, screen: 'gallery' });
  await page.locator(`[data-act="exhibit"][data-v="${paidId}"]`).click();
  assert.equal((await wallet()).brushRefills, 2);

  // Empty brushes: a single tap works with no drops and persists the remaining refill.
  await load({ ...paid, screen: 'play', econ: { ...paid.econ, b: 0 } });
  await act('outcard').click();
  await checkStock('out', 2);
  assert.equal(await act('refillnow').innerText(), 'Use a refill');
  await act('refillnow').click();
  assert.equal(await page.locator('.unl.out, .unl.ask').count(), 0);
  await page.reload();
  await page.locator('.play').waitFor();
  const restored = await wallet();
  assert.equal(restored.b, ECON.max);
  assert.equal(restored.brushRefills, 1);
  assert.equal(restored.coins, 0);
  assert.equal(restored.st.coinsOut, ECON.exhibit);

  // Even a large drop balance cannot buy a refill when inventory is empty.
  await load({ ...paid, screen: 'play', econ: { ...paid.econ, b: 0, coins: 500, brushRefills: 0 } });
  await act('outcard').click();
  await checkStock('out', 0);
  assert.ok(await act('refillnow').isDisabled());
  await act('outx').click();
  await act('home').click();
  await act('shop').click();
  await checkStock('shop', 0);
  assert.ok(await act('refill').isDisabled());
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Brush Refill tests passed at ${width}×${height}.`);
}

try {
  await check(390, 844);
  await check(360, 640);
} finally { await browser.close(); }
