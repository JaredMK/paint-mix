// node tools/test-brush-grace-display.mjs — first-open brush protection through the real game and shop.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { ECON, clock, clockHM } from '../src/econ.js';
import { paintMix, paintScore } from '../src/mix.js';
import { PAINTINGS } from '../src/paintings.js';

const START = Date.parse('2026-12-18T12:00:00Z');
const HOUR = 60 * 60 * 1000, END = START + 6 * HOUR;
const HOST = 'https://palette.test/';
const KEY = 'paintmix.v1';
const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH
  ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH }
  : {});
const state = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
const change = (page, fields) => page.evaluate(({ key, fields }) => {
  const s = JSON.parse(localStorage.getItem(key));
  Object.assign(s, fields);
  sessionStorage.setItem('brush-grace-fixture', JSON.stringify(s));
}, { key: KEY, fields });
const click = (page, action) => page.locator(`[data-act="${action}"]`).click();
const wallet = page => page.locator('.wchip');
const shop = page => page.getByRole('dialog', { name: 'Shop' });
const grace = scope => scope.locator('[data-clock="grace"]');

async function open(width, height, initial) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== new URL(HOST).origin) return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname === '/' ? 'index.html' : u.pathname.slice(1)), import.meta.url)) });
  });
  await page.addInitScript(({ key, initial }) => {
    // The outgoing page saves on visibility change, so apply overrides on the new document.
    const fixture = sessionStorage.getItem('brush-grace-fixture');
    if (fixture) {
      localStorage.setItem(key, fixture);
      sessionStorage.removeItem('brush-grace-fixture');
    } else if (initial && !localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(initial));
  }, { key: KEY, initial });
  await page.clock.setFixedTime(new Date(START));
  await page.goto(HOST);
  await wallet(page).waitFor();
  await page.waitForFunction(key => localStorage.getItem(key), KEY);
  return { page, errors };
}

async function checkCountdown(scope, ms) {
  const el = grace(scope);
  await el.waitFor();
  const actual = (await el.innerText()).trim();
  assert.ok([clock(ms), clockHM(ms)].includes(actual), `grace clock: "${actual}"`);
}

// Select the pot most unlike the current target (without assuming hand-authored RGB values).
// Real tap, trial mix, and Finish: only the second step may score a miss and affect the wallet.
async function miss(page, mode, expectedBrushes, expectedBroken, expectedEffect) {
  const before = await state(page);
  let target, keys;
  if (mode === 'Endless') {
    target = before.round.target.c;
    keys = before.round.keys;
  } else {
    const p = PAINTINGS.find(p => p.id === before.pt.open);
    const r = before.pt.cur[p.id];
    target = p.colors[r.cols.length].c;
    keys = p.keys;
  }
  const worst = keys.map(k => [k, paintScore(paintMix({ [k]: 1 }), target).pct]).sort((a, b) => a[1] - b[1])[0];
  assert.ok(worst[1] < ECON.breakBelow, `${mode}: expected an actual miss, got ${worst[1]}%`);
  await page.locator(`.pmpot[data-v="${worst[0]}"]`).click();
  await click(page, 'mix');
  await page.waitForFunction(() => document.querySelector('[data-act="mix"]:not(:disabled)')?.textContent.includes('Finish'));
  const trial = await state(page);
  assert.equal(trial.econ.b, before.econ.b, `${mode}: trial mix spends no brush`);
  assert.equal(trial.econ.st.broke, before.econ.st.broke, `${mode}: trial is unscored`);
  await click(page, 'mix');
  await page.waitForSelector('[data-act="next"]:not(:disabled)');
  const s = await state(page);
  const r = mode === 'Endless' ? s.round : s.pt.cur[s.pt.open];
  assert.ok(r.res && r.res.pct < ECON.breakBelow, `${mode}: recorded a scored miss`);
  assert.equal(r.res.db, expectedEffect, `${mode}: recorded brush delta`);
  assert.equal(s.econ.b, expectedBrushes, `${mode}: brushes`);
  assert.equal(s.econ.st.broke, expectedBroken, `${mode}: broken stat`);
  assert.equal(s.econ.coins, before.econ.coins, `${mode}: miss neither charges nor grants drops`);
}

async function noRefill(page, ms) {
  assert.equal(await wallet(page).getAttribute('data-free-brushes'), 'yes');
  assert.match(await wallet(page).innerText(), /∞/);
  await wallet(page).click();
  await shop(page).waitFor();
  await checkCountdown(shop(page), ms);
  const refill = shop(page).locator('[data-act="refill"]');
  assert.ok(!(await refill.count()) || !(await refill.isEnabled()), 'shop disables refill use during grace');
  assert.equal(await shop(page).locator('.drops [data-act="pack"]').count(), 3, 'drop shop remains accessible');
  await click(page, 'shopx');
}

async function check(width, height) {
  const { page, errors } = await open(width, height);
  try {
    let s = await state(page);
    assert.equal(s.econ.graceUntil, END);
    assert.equal(s.econ.b, 10);
    await noRefill(page, 6 * HOUR);
    await click(page, 'play');
    await miss(page, 'Endless', 10, 0, 0);

    // Return to the game three hours later, including time closed (without restarting the free period).
    await page.clock.setFixedTime(new Date(START + 3 * HOUR));
    // Reach Gallery without requiring a full Endless ladder in this regression.
    await change(page, { screen: 'home', xp: 70, own: ['w', 'k'] });
    await page.reload();
    await page.locator('.scr.home').waitFor();
    s = await state(page);
    assert.equal(s.econ.graceUntil, END);
    await noRefill(page, 3 * HOUR);
    await click(page, 'gallery');
    await page.locator('[data-act="exhibit"][data-v="first"]').click();
    await click(page, 'expaint');
    await page.locator('.scr.paint').waitFor();
    await miss(page, 'Gallery', 10, 0, 0);
    await click(page, 'next');

    // Leave the shop open across the boundary: it must update from grace to the normal brush display.
    await page.clock.setFixedTime(new Date(END - 60000));
    await wallet(page).click();
    await shop(page).waitFor();
    await checkCountdown(shop(page), 60000);
    await page.clock.setFixedTime(new Date(END - 30000));
    await page.waitForFunction(() => document.querySelector('.shop [data-clock="grace"]')?.textContent === '0:30');
    await page.clock.setFixedTime(new Date(END));
    await grace(shop(page)).waitFor({ state: 'detached' });
    assert.equal((await state(page)).econ.graceUntil, null, 'expiry is saved without any player tap');
    assert.match(await shop(page).innerText(), /10\/10/);
    assert.equal(await wallet(page).getAttribute('data-free-brushes'), 'no');
    await click(page, 'shopx');
    await miss(page, 'Gallery', 9, 1, -1);

    // Expiry is permanent across reload, and regular play continues at 20 minutes per brush.
    await page.reload();
    await page.locator('.scr.paint').waitFor();
    assert.equal((await state(page)).econ.graceUntil, null);
    assert.equal(await grace(page).count(), 0);
    await wallet(page).click();
    await shop(page).waitFor();
    assert.match(await shop(page).innerText(), /9\/10/);
    assert.equal(await shop(page).locator('[data-clock="next"]').innerText(), '20:00');
    assert.ok(await shop(page).locator('[data-act="refill"]').isDisabled(), 'paint drops cannot refill brushes');
    await page.clock.setFixedTime(new Date(END + 20 * 60000));
    await page.waitForFunction(key => JSON.parse(localStorage.getItem(key)).econ.b === 10, KEY);
    await click(page, 'shopx');

    // Rolling the wall clock backward cannot resurrect grace on reload.
    await page.clock.setFixedTime(new Date(START + HOUR));
    await change(page, { screen: 'play', round: null, unlock: null, ptGift: false });
    await page.reload();
    await page.locator('.scr.play:not(.paint)').waitFor();
    assert.equal(await grace(page).count(), 0);
    await miss(page, 'Endless', 9, 2, -1);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }

  // An installed player's older save never grants the new-player perk; progress and balance are preserved.
  const legacy = await open(width, height, {
    v: 1, e: 4, screen: 'play', xp: 0, rounds: 1,
    econ: { b: 5, coins: 123, at: START, open: {}, st: { broke: 7 } },
  });
  try {
    const { page } = legacy;
    const s = await state(page);
    assert.equal(s.econ.graceUntil, null);
    assert.equal(s.econ.b, 5);
    assert.equal(s.econ.coins, 123);
    assert.equal(await grace(page).count(), 0);
    await miss(page, 'Endless', 4, 8, -1);
    assert.deepEqual(legacy.errors, []);
  } finally { await legacy.page.close(); }

  const debug = await open(width, height);
  try {
    const { page } = debug;
    await click(page, 'settings');
    await click(page, 'debug');
    const mode = page.locator('[data-dbg="sw"][data-v="on"]');
    await mode.click();
    const unlimited = page.locator('[data-dbg="unlim"]');
    assert.equal(await unlimited.innerText(), 'Unlimited: on', 'Debug reflects the welcome period');
    await unlimited.click();
    assert.equal(await unlimited.innerText(), 'Unlimited: off');
    assert.equal((await state(page)).econ.graceUntil, null);
    await unlimited.click();
    assert.equal((await state(page)).econ.unlimited, true);
    await unlimited.click();
    assert.equal((await state(page)).econ.unlimited, false);
    await unlimited.click();
    await mode.click();
    assert.equal((await state(page)).econ.unlimited, false, 'leaving Debug clears its unlimited override');
    await page.reload();
    assert.equal(await wallet(page).getAttribute('data-free-brushes'), 'no');
    await click(page, 'play');
    await miss(page, 'Endless', 9, 1, -1);
    assert.deepEqual(debug.errors, []);
  } finally { await debug.page.close(); }
  console.log(`Brush grace browser tests passed at ${width}×${height}.`);
}
try {
  await check(390, 844);
  await check(360, 640);
} finally { await browser.close(); }
