// node tools/test-lab.mjs — the test games (?test): three mixes in Endless and endless daily, and that the
// normal game is untouched before, beside and after them. SHOTS=dir keeps pictures.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { dayRecipe } from '../src/daily.js';
import { paintMix, paintMatch } from '../src/mix.js';

const browser = await chromium.launch(), dir = process.env.SHOTS;
async function play(width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, serviceWorkers: 'block', timezoneId: 'America/New_York' });
  const page = await ctx.newPage(), errors = []; page.setDefaultTimeout(12000); page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => { const u = new URL(r.request().url()); return u.origin !== 'https://palette.test' ? r.abort() : r.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname === '/' ? 'index.html' : u.pathname.slice(1)), import.meta.url)) }); });
  await page.clock.install({ time: new Date('2026-12-22T12:00:00-05:00') });
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  const prefs = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.prefs') || '{}'));
  const shot = async n => { if (dir) await page.screenshot({ path: `${dir}/${width}x${height}-${n}.png` }); };
  const fits = async what => { const bad = await page.evaluate(() => [...document.querySelectorAll('#app button, #app .pmline, #app .dpic, #app .dnums, #app .dbars, #app .label')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1 || (e.matches('.mode, .mode *') && e.scrollWidth > e.clientWidth + 1)); }).map(e => e.className)); assert.deepEqual(bad, [], `${what} at ${width}x${height}`); };
  const add = async m => { for (const [k, q] of Object.entries(m)) for (let i = 0; i < q; i++) { await page.click(`.pmpot[data-v="${k}"]`); await page.clock.runFor(350); } };
  const label = () => page.locator('[data-act="mix"]').innerText();
  const press = async (ms = 1900) => { await page.click('[data-act="mix"]'); await page.clock.runFor(ms); };

  // the normal game: no way in on home, two mixes
  await page.goto('https://palette.test/'); await page.waitForSelector('.home');
  assert.equal(await page.locator('[data-act="lab"]').count(), 0);
  await page.click('[data-act="play"]'); await page.clock.runFor(1500);
  const off = async () => { const m = (await save()).round.target.m; return m.r && m.y ? 'b' : 'r'; };   // a paint that keeps it off 100%
  await add({ [await off()]: 1 }); assert.equal(await label(), 'Mix'); await press(); assert.equal(await label(), 'Finish');
  await add({ r: 1 }); assert.equal(await label(), 'Finish');
  await page.click('[data-act="clear"]'); await page.clock.runFor(300);
  await page.click('[data-act="home"]');

  // the link
  await page.goto('https://palette.test/?test'); await page.waitForSelector('.lab');
  assert.equal(new URL(page.url()).search, ''); await page.clock.runFor(500); await fits('lab'); await shot('1-test-games');
  await page.click('[data-act="home"]'); await page.clock.runFor(300); await fits('home'); await shot('2-home'); await page.click('[data-act="lab"]');

  // three mixes: two that show the color alone, then the score
  await page.click('[data-act="labmix"][data-v="3"]'); await page.clock.runFor(1500); assert.equal((await prefs()).mixes, 3);
  await add({ r: 1 }); assert.equal(await label(), 'Mix 2'); await press(); assert.equal(await label(), 'Finish'); assert(!(await save()).round.res);
  await page.click('[data-act="undo"]', { force: true }); assert.equal((await save()).round.seq.length, 2, 'mixed paint stays');
  await shot('3-second-mix'); await fits('second mix'); await add({ r: 1 }); assert.equal(await label(), 'Finish'); await press(6000); assert((await save()).round.res, 'the third scores');
  await fits('scored'); await page.click('[data-act="next"]'); await page.clock.runFor(1500);
  for (let i = 0; i < 4 && await page.locator('.unl button').count(); i++) { await page.locator('.unl button').first().click(); await page.clock.runFor(1500); }
  await add({ [await off()]: 1 }); assert.equal(await label(), 'Mix 1'); await press();
  assert.equal(await label(), 'Finish', 'nothing added: it can be scored as it is'); await page.click('[data-act="mix"]'); await page.clock.runFor(6000); assert((await save()).round.res);
  await page.click('[data-act="home"]');

  // endless daily: a % each time, to 100%, then another color
  const before = await save(); await page.click('[data-act="lab"]'); await page.click('[data-act="dend"]'); await page.clock.runFor(1500); await fits('endless daily'); await shot('4-endless-daily');
  const seen = [];
  for (let c = 0; c < 3; c++) {
    const m = dayRecipe((await save()).dend.n); assert(!seen.includes(JSON.stringify(m))); seen.push(JSON.stringify(m)); assert.notDeepEqual(m, dayRecipe(0));
    const bad = Object.keys(m).find(k => paintMatch(paintMix({ [k]: 1 }), paintMix(m)) < 100);
    await add({ [bad]: 1 }); await press(); assert.equal((await save()).dend.tries.length, 1); assert.match(await page.locator('.pmline').innerText(), /% match$/);
    if (c === 1) { await page.reload(); await page.waitForSelector('.dchips button'); await page.click('.dchips button'); await page.clock.runFor(400); }
    await page.click('[data-act="clear"]'); assert.equal((await save()).dend.r.seq.length, 0);
    await add(m); if (!c) await shot('5-filled'); await press(7000); const d = (await save()).dend; assert.equal(d.r.res.pct, 100); assert.deepEqual(d.log, Array(c + 1).fill(2));
    assert.match(await page.locator('.pmline').innerText(), /^2 tries/); await fits('matched'); if (!c) await shot('6-matched');
    if (c === 2) { await page.reload(); await page.waitForSelector('[data-act="dendnext"]'); }
    await page.click('[data-act="dendnext"]'); await page.clock.runFor(1500); assert.equal(await page.locator('.dchips button').count(), 0); if (!c) await shot('7-next');
  }
  const after = await save(); for (const k of ['daily', 'dailyLog', 'xp', 'rounds', 'good', 'round']) assert.deepEqual(after[k], before[k], k + ' untouched');
  assert.equal(after.econ.b, before.econ.b); assert.equal(after.econ.coins, before.econ.coins);

  // done testing: back to the game
  await page.click('[data-act="lab"]'); await page.click('[data-act="labstop"]'); await page.clock.runFor(300);
  assert.equal((await prefs()).mixes, 2); assert.equal(await page.locator('[data-act="lab"]').count(), 0);
  assert.deepEqual(errors, []); await ctx.close();
}
await Promise.all([[390, 844], [360, 640], [320, 568], [430, 932]].map(([w, h]) => play(w, h)));
await browser.close();
console.log('ok test games');
