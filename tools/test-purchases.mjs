// node tools/test-purchases.mjs — buy drop and refill packs through the game UI, with a stand-in for the App Store.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { SHOP } from '../src/econ.js';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
const IDS = SHOP.packs.concat(SHOP.refills).map(k => k.id);
const [d200, d1300, , r1, r7] = IDS;

// The ids belong to the app the project builds.
const appId = JSON.parse(fs.readFileSync(new URL('../capacitor.config.json', import.meta.url))).appId;
assert.ok(IDS.length === 6 && new Set(IDS).size === 6 && IDS.every(id => id.startsWith(appId + '.')));

// The App Store as the plugin shows it. What it holds outlives a reload: `next` is how the coming purchase ends.
function fakeStore() {
  const get = () => JSON.parse(localStorage.getItem('fake') || '{"n":0,"open":[],"next":"ok","finished":[],"asked":0}');
  const put = f => localStorage.setItem('fake', JSON.stringify(f));
  const listeners = [];
  const pay = id => { const f = get(), t = { transactionId: String(++f.n), productIdentifier: id, needsFinish: true }; f.open.push(t); put(f); return t; };
  window.fake = { get, set: v => put({ ...get(), ...v }), pay, bring: t => listeners.forEach(fn => fn(t)) };
  const other = new Proxy({}, { get: () => async () => ({}) });
  const NativePurchases = {
    addListener: (name, fn) => { if (name === 'transactionUpdated') listeners.push(fn); return { remove() {} }; },
    getProducts: async o => {
      if (get().next === 'offline') throw new Error('offline');
      return { products: o.productIdentifiers.map((identifier, i) => ({ identifier, priceString: `€${i + 1},09` })) };
    },
    getUnfinishedTransactions: async () => ({ transactions: get().open }),
    finishTransaction: async ({ transactionId }) => { const f = get(); f.open = f.open.filter(t => t.transactionId !== transactionId); f.finished.push(transactionId); put(f); },
    purchaseProduct: async o => {
      if (o.autoAcknowledgePurchases !== false) throw new Error('would finish before the pack is saved');
      const f = get(); f.asked++; put(f);
      await new Promise(done => setTimeout(done, 150));
      const next = f.next;
      if (next === 'cancel') throw new Error('User cancelled');
      if (next === 'pending') throw new Error('Transaction pending');
      if (next === 'fail') throw new Error('Something broke');
      const t = pay(o.productIdentifier);
      window.fake.bring(t);                    // both roads bring the same transaction
      return t;
    },
  };
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', Plugins: new Proxy({ NativePurchases }, { get: (o, k) => o[k] || other }) };
}

async function open(width, height, app) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await page.clock.setFixedTime(new Date('2026-12-18T12:00:00Z'));
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  if (app) await page.addInitScript(fakeStore);
  await page.goto('https://palette.test/');
  await page.locator('.home').waitFor();
  return {
    page, errors,
    wallet: () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).econ),
    fake: () => page.evaluate(() => window.fake.get()),
    set: v => page.evaluate(x => window.fake.set(x), v),
    pack: id => page.locator(`.spack[data-v="${id}"]`),
    shop: () => page.locator('[data-act="shop"]').click(),
    says: async text => assert.match(await page.locator('.toast').last().innerText(), text),
    // Waits until nothing is being bought and nothing is left to finish.
    settled: () => page.waitForFunction(() => !window.fake.get().open.length && !document.querySelector('.spack:disabled')),
    idle: () => page.waitForFunction(() => !document.querySelector('.spack:disabled')),
  };
}

async function app(width, height) {
  const g = await open(width, height, true), { page } = g;
  const start = await g.wallet();
  await g.shop();
  await page.waitForFunction(() => [...document.querySelectorAll('.spack .spr')].every(e => e.textContent.startsWith('€')));
  for (const [i, id] of IDS.entries()) assert.equal(await g.pack(id).locator('.spr').innerText(), `€${i + 1},09`);
  assert.doesNotMatch(await page.locator('.unl.shop').innerText(), /App Store version|\$/);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/shop-${width}.png` });

  // Drops: every pack waits while one is being bought; the pack lands once although two roads bring it.
  await g.pack(d1300).click();
  assert.equal(await page.locator('.spack:disabled').count(), 6);
  await g.settled();
  assert.equal((await g.wallet()).coins, start.coins + 1300);
  await g.says(/\+1,300 paint drops/);
  assert.deepEqual((await g.fake()).finished, ['1']);

  // Refills.
  await g.pack(r7).click(); await g.settled();
  assert.equal((await g.wallet()).brushRefills, 7);
  assert.match(await page.locator('.unl.shop').innerText(), /7 refills left/i);

  // Nothing given: closed by the player, waiting for a parent, failed.
  const before = await g.wallet();
  await page.waitForTimeout(1700);
  await g.set({ next: 'cancel' }); await g.pack(d200).click(); await g.idle();
  assert.equal(await page.locator('.toast').count(), 0);
  await g.set({ next: 'fail' }); await g.pack(d200).click(); await g.idle(); await g.says(/didn't go through/);
  await g.set({ next: 'pending' }); await g.pack(d200).click(); await g.idle(); await g.says(/Waiting for approval/);
  assert.equal((await g.wallet()).coins, before.coins);

  // The parent approves with the shop closed: it lands there and then.
  await page.locator('[data-act="shopx"]').first().click();
  await page.evaluate(id => window.fake.bring(window.fake.pay(id)), d200);
  await g.settled(); await g.says(/\+200 paint drops/);
  assert.equal((await g.wallet()).coins, before.coins + 200);

  // The save can't be written: Apple keeps the transaction, and it lands once when the game opens again.
  await g.set({ next: 'ok' });
  await page.evaluate(() => {
    const real = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { if (k === 'paintmix.v1') throw new Error('full'); return real.call(this, k, v); };
  });
  await g.shop(); await g.pack(r1).click(); await g.idle(); await g.says(/Reopen the game/);
  assert.equal((await g.fake()).open.length, 1);
  assert.equal((await g.wallet()).brushRefills, 7);
  await page.reload(); await g.settled();
  assert.equal((await g.wallet()).brushRefills, 8);

  // Saved, then closed before it was finished: only finished next time, never given again.
  const tx = (await g.wallet()).tx.at(-1), had = await g.wallet();
  await g.set({ open: [{ transactionId: tx, productIdentifier: r1 }] });
  await page.reload(); await g.settled();
  assert.equal((await g.wallet()).brushRefills, had.brushRefills);

  // Refunded before it was given, and a product the game doesn't know.
  await g.set({ open: [{ transactionId: '900', productIdentifier: d1300, revocationDate: '2026-12-18T00:00:00Z' }] });
  await page.reload(); await g.settled();
  assert.equal((await g.wallet()).coins, had.coins);
  await g.set({ open: [{ transactionId: '901', productIdentifier: 'other' }] });
  await page.reload(); await page.waitForTimeout(300);
  assert.equal((await g.fake()).open.length, 1);
  await g.set({ open: [] });

  // No App Store: no made-up price, and a tap says why. Prices come on the next look.
  await g.set({ next: 'offline', asked: 0 }); await page.reload(); await g.shop();
  assert.deepEqual([...new Set(await page.locator('.spack .spr').allInnerTexts())], ['—']);
  await g.pack(d200).click(); await g.idle(); await g.says(/Can't reach the App Store/);
  assert.equal((await g.fake()).asked, 0);
  await g.set({ next: 'ok' }); await g.pack(d200).click(); await g.settled();
  assert.equal((await g.wallet()).coins, had.coins + 200);

  // Out of brushes with no refill: one bought from the shop is ready on the card underneath.
  const s = await page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  Object.assign(s, { screen: 'play' }); Object.assign(s.econ, { b: 0, at: Date.parse('2026-12-18T12:00:00Z'), graceUntil: 0, graceSeen: true, brushRefills: 0 });
  await page.addInitScript(() => { if (sessionStorage.seed) { localStorage.setItem('paintmix.v1', sessionStorage.seed); sessionStorage.removeItem('seed'); } });
  await page.evaluate(x => { sessionStorage.seed = JSON.stringify(x); }, s);
  await page.reload();
  await page.locator('[data-act="outcard"]').click();
  await page.locator('.unl.out').waitFor();
  await page.locator('.unl.out [data-act="shop"]').click();
  await g.pack(r1).click(); await g.settled();
  await page.locator('[data-act="shopx"]').click();
  await page.locator('.unl.out [data-act="refillnow"]').click();
  assert.deepEqual([(await g.wallet()).b, (await g.wallet()).brushRefills], [7, 0]);
  assert.deepEqual(g.errors, []);
  await page.close();
}

async function web() {
  const g = await open(390, 844, false), { page } = g, start = await g.wallet();
  await g.shop();
  assert.equal(await g.pack(d200).locator('.spr').innerText(), '$0.99');
  await g.pack(d200).click(); await g.says(/App Store version/);
  assert.equal((await g.wallet()).coins, start.coins);
  assert.deepEqual(g.errors, []);
  await page.close();
}

try { await app(390, 844); await app(360, 640); await web(); console.log('purchases: ok'); } finally { await browser.close(); }
