// node tools/test-paint-display.mjs — browser regressions for two-step mixing, swatches and practice sets.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { paintMix, PM_PAINT } from '../src/mix.js';

const browser = await chromium.launch();
const rgb = c => 'rgb(' + c.join(', ') + ')';
async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    const file = u.pathname === '/' ? 'index.html' : u.pathname.slice(1);
    return route.fulfill({ path: fileURLToPath(new URL('../' + file, import.meta.url)) });
  });
  await page.goto('https://palette.test/');
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  const { rooms, save } = await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const sets = EXHIBITS.filter(x => !x.first);
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    s.screen = 'play';
    for (const x of sets) s.econ.open[x.id] = true;
    return { save: s, rooms: sets.map(x => ({ id: x.id, keys: x.keys, pots: x.card.pots })) };
  });
  // The outgoing page saves the brush timer when hidden. Seed the new document after that save.
  await page.addInitScript(s => {
    if (location.search === '?gallery') {
      s.screen = 'exhibit';
      s.pt.room = 'first';
      s.pt.seen.first = true;
      s.xp = 200;
    }
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  }, save);
  await page.reload();
  const add = key => page.locator(`.pmpot[data-v="${key}"]`).click();
  const mix = () => page.locator('[data-act="mix"]').click();
  const fill = selector => page.locator(selector).evaluate(el => getComputedStyle(el).fill);
  async function finishUnchanged(pct) {
    assert.equal(await page.locator('[data-act="mix"]').innerText(), 'Finish');
    await mix();
    // Check the first result render. Waiting for the score could hide an extra swirl.
    assert.equal(await page.locator('.pmswl, .pmblobs.go').count(), 0);
    assert.deepEqual(await page.locator('.pmline:not(.late) b:not(.cnt)').allTextContents(), [String(pct)]);
  }
  const blue = rgb(PM_PAINT.b.c), orange = rgb(paintMix({ r: 1, y: 1 }));
  assert.equal(await fill('.pmchip rect[clip-path]'), orange);
  await add('r');
  await mix();
  assert.equal(await page.locator('.pmswl').count(), 1);
  await page.waitForSelector('.pmbase');
  await finishUnchanged(41);
  assert.equal(await fill('.pmfin'), rgb(PM_PAINT.r.c));

  // Repeat the first target, this time adding fresh paint after the trial.
  await page.reload();
  await add('r');
  await add('b');
  await mix();
  const purple = rgb(paintMix({ r: 1, b: 1 }));
  await page.waitForSelector('.pmbase');
  assert.equal(await fill('.pmbase'), purple);
  assert.equal(await fill('.pmdab'), purple);
  for (let i = 0; i < 6; i++) await add('b');
  const disabled = '.pmpot:disabled .pmtn svg';
  const opacity = () => page.locator(disabled).evaluateAll(els => els.map(el => getComputedStyle(el).opacity));
  assert.deepEqual(await opacity(), ['1', '1', '1']);
  await mix();
  assert.deepEqual(await page.locator('.pmarms path').evaluateAll(els => els.map(el => getComputedStyle(el).stroke)), [purple, blue]);
  const final = rgb(paintMix({ r: 1, b: 7 }));
  assert.equal(await fill('.pmfin'), final);
  assert.equal(await fill('.pmdab'), final);
  await page.waitForSelector('.pmrec:not(.late)');
  assert.deepEqual(await opacity(), ['1', '1', '1']);
  for (const x of rooms) {
    await page.locator('select[data-set]').selectOption(x.id);
    const names = await page.locator('.pmpot[data-v]').evaluateAll(els => els.map(el => el.getAttribute('aria-label')));
    const clipped = await page.locator('.pmnm').evaluateAll(els => els.filter(el => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight).map(el => el.innerText));
    assert.deepEqual(clipped, [], x.id);
    assert.deepEqual(names, x.keys.map(k => x.pots[k] || PM_PAINT[k].name), x.id);
  }

  // Undo returns Sailboat's Sky to the trial color. Only the brush stroke should play.
  await page.goto('https://palette.test/?gallery');
  await page.locator('[data-act="open"][data-v="boat"]').click();
  await add('b');
  await mix();
  await page.waitForSelector('.pmbase');
  await add('w');
  await page.locator('[data-act="undo"]').click();
  await finishUnchanged(26);
  await page.waitForFunction(() => {
    const path = document.querySelector('#ptbrush');
    const left = Number(path?.getAttribute('stroke-dashoffset'));
    return left > 0 && left < path.getTotalLength();
  });
  assert.equal(await page.locator('.pmbox.art .pton').first().evaluate(el => getComputedStyle(el).fill), blue);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Passed at ${width}×${height} including ${rooms.length} practice sets.`);
}
try {
  await check(390, 844);
  await check(360, 640);
} finally { await browser.close(); }
