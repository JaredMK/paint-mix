// node tools/test-daily.mjs — the daily color: the same for a date, played on the page to 100%, saved, shared, and new the next day.
// The daily is off in the game (app.js DAILY, 2027-01-02); this turns it on in the page it serves, so it still works if it comes back.
// SHOTS=dir keeps pictures of each step.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { dayNo, dayRecipe, dayName, dayTitle, dailyStats, dailyText, square, hintsDue, nextSplash, lockIn } from '../src/daily.js';
import { paintMix, paintMatch } from '../src/mix.js';

assert.equal(dayNo(new Date(2026, 11, 22, 23, 59)), 0); assert.equal(dayNo(new Date(2026, 11, 23, 0, 0)), 1); assert.equal(dayNo(new Date(2027, 6, 1, 1)), 191);
assert.equal(dayName(10), 'January 1'); assert.equal(dayTitle(7), 'Today’s Color • Dec 29'); assert.equal(dayTitle(7, 8), 'Daily Color • Dec 29');
for (let n = -3; n < 600; n++) {
  const m = dayRecipe(n), q = Object.values(m).reduce((a, b) => a + b, 0);
  assert(q >= 4 && q <= 7 && Object.keys(m).every(k => 'rybkw'.includes(k)));
  assert(paintMatch(paintMix(m), paintMix(dayRecipe(n + 1))) < 90, `days ${n} and ${n + 1} look alike`);
}

assert.deepEqual(dailyStats({ 1: 4, 2: 12, 3: 4, 7: 1 }, 8), { played: 4, avg: 5.25, streak: 1, best: 3, bars: [1, 0, 0, 2, 0, 0, 0, 0, 0, 1] });
assert.equal(dailyStats({ 1: 4 }, 3).streak, 0); assert.equal(dailyStats({}, 0).played, 0);

const many = Array.from({ length: 30 }, (_, i) => ({ c: [250, 140, 20], pct: i === 29 ? 100 : i }));
assert.equal(dailyText(0, [{ c: [90, 160, 80], pct: 7 }, { c: [250, 140, 20], pct: 99 }, { c: [250, 140, 20], pct: 100 }]), 'Perfect Palette #1\n3 tries\n\n🟩 7%\n🟧🟧🟧🟧 99%\n🟧🟧🟧🟧🟧 100%');
assert.equal(dailyText(0, many).split('\n').length, 3 + 12); assert.match(dailyText(0, many), /… 19 more/);
assert.equal(dailyText(0, [{ c: [90, 160, 80], pct: 7 }, { c: [250, 140, 20], pct: 50, h: 2 }, { c: [250, 140, 20], pct: 100, h: 1 }], 'L'), 'Perfect Palette #1\n3 tries\n\n🟩 7%\n🟧🟧 50%**\n🟧🟧🟧🟧🟧 100%*\n\n* hint\n\nL');
assert.match(dailyText(0, many.map((t, i) => (i === 8 || i === 10 ? { ...t, h: 1 } : t))), /… 19 more\*\*\n/);
for (const [m, e] of [[{ r: 1 }, '🟥'], [{ y: 1 }, '🟨'], [{ b: 1 }, '🟦'], [{ k: 1 }, '⬛'], [{ w: 1 }, '⬜'], [{ r: 1, y: 1 }, '🟧'], [{ y: 1, b: 1 }, '🟩'], [{ r: 1, b: 1 }, '🟪'], [{ r: 1, y: 2, k: 1 }, '🟫']]) assert.equal(square(paintMix(m)), e, JSON.stringify(m));

// Hints: one at the 8th try, one more every 2, as many as the recipe has splashes; together they are the recipe.
assert.deepEqual([7, 8, 9, 10, 20, 40].map(t => hintsDue({ r: 2, y: 1, w: 4 }, [], t)), [0, 1, 1, 2, 7, 7]);
for (let n = 0; n < 260; n++) { const m = dayRecipe(n), locks = []; for (let k; (k = nextSplash(m, locks, ['r', 'r', 'w']));) locks.push(k); assert.deepEqual(Object.fromEntries(Object.keys(m).map(k => [k, locks.filter(x => x === k).length])), m); }
assert.deepEqual(lockIn(['y', 'r', 'w'], ['r', 'r'], 8), { seq: ['r', 'r', 'y', 'w'], whole: false }); assert.deepEqual(lockIn(['y', 'r', 'w'], ['r'], 8), { seq: ['r', 'y', 'w'], whole: true });
assert.equal(lockIn(Array(8).fill('b'), ['r'], 8).seq.length, 8);

const src = f => fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8'), on = (t, a, b) => { assert(t.includes(a), a); return t.replace(a, b); };
const APP = on(src('app.js'), 'const DAILY = false;', 'const DAILY = true;'), BOOT = on(src('boot.js'), "if (daily) location.replace('daily/');\nconst start = daily ? new Promise(() => {}) : code", 'const start = code');
const browser = await chromium.launch(), dir = process.env.SHOTS;
async function play(width, height, veteran) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, serviceWorkers: 'block', acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'], timezoneId: 'America/New_York' });
  const page = await ctx.newPage(), errors = []; page.setDefaultTimeout(12000); page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => { const u = new URL(r.request().url()); return u.origin !== 'https://palette.test' ? r.abort() : r.fulfill(u.pathname === '/src/boot.js' ? { contentType: 'text/javascript', body: BOOT } : u.pathname === '/src/app.js' ? { contentType: 'text/javascript', body: APP } : { path: fileURLToPath(new URL('../' + (u.pathname === '/' ? 'index.html' : u.pathname.slice(1)), import.meta.url)) }); });
  await page.clock.install({ time: new Date('2026-12-22T12:00:00-05:00') });
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  const shot = async n => { if (dir) { await page.screenshot({ path: `${dir}/${width}x${height}-${veteran ? 'later' : 'new'}-${n}.png` }); } };
  const fits = async what => { const bad = await page.evaluate(() => [...document.querySelectorAll('#app button, #app .pmline, #app .dpic, #app .dnums, #app .dbars, #app .label')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1 || (e.matches('.mode, .mode *') && e.scrollWidth > e.clientWidth + 1)); }).map(e => e.className)); assert.deepEqual(bad, [], `${what} at ${width}x${height}`); };
  await page.goto('https://palette.test/'); await page.waitForSelector('.home');
  if (veteran) {                                   // the same phone, long past the Gallery's level
    const s = await save(); Object.assign(s, { xp: 900, rounds: 1234, good: 300, screen: 'home', dailyLog: Object.fromEntries([4, 7, 5, 6, 12, 3, 6, 8, 5, 6, 9, 4, 6, 7].map((t, i) => [i - 15 + (i > 8 ? 1 : 0), t])) });
    await page.addInitScript(x => { if (!sessionStorage.old) { sessionStorage.old = 1; localStorage.setItem('paintmix.v1', x); } }, JSON.stringify(s));
    await page.reload(); await page.waitForSelector('.mode.main', { timeout: 5000 });
  }
  await fits('home'); await shot('1-home');
  const brushes = (await save()).econ.b, xp = (await save()).xp;
  await page.click('[data-act="daily"]'); await page.clock.runFor(1500);
  const title = async () => { const b = page.locator('.phead b'); assert.equal(await b.innerText(), 'Today’s Color • Dec 22'); assert(await b.evaluate(e => e.scrollWidth <= e.clientWidth + 1), 'the title fits'); };
  await title(); await fits('empty'); await shot('2-empty'); const card = await page.locator('.tgt').boundingBox();
  const add = async m => { for (const [k, q] of Object.entries(m)) for (let i = 0; i < q; i++) { await page.click(`.pmpot[data-v="${k}"]`); await page.clock.runFor(350); } };
  const mix = async () => { await page.click('[data-act="mix"]'); await page.clock.runFor(1700); };
  await add({ r: 1, y: 1 }); await mix(); assert.equal((await save()).daily.tries.length, 1);
  assert.equal(await page.locator('.dchips button').count(), 1);
  assert(await page.locator('[data-act="mix"]').isDisabled(), 'nothing new to mix');
  await add({ w: 2 }); await mix(); await title(); await fits('second try'); assert.equal((await page.locator('.tgt').boundingBox()).y, card.y, 'the first try moves nothing'); await shot('3-second-try');
  await add({ b: 4 }); await mix(); assert(await page.locator('.dfull').count(), 'a full bowl points at Clear'); await shot('4-full');
  await page.click('[data-act="clear"]', { force: true }); assert.equal((await save()).daily.r.seq.length, 0);
  await add({ k: 1 }); await mix(); await page.reload(); await page.waitForSelector('.dchips button'); assert.equal(await page.locator('.dchips button').count(), 4, 'kept over a reload');
  // back to the second try: its paints on the palette again, no try spent, more can go in
  await page.click('.dchips button:nth-child(2)'); await page.clock.runFor(500); await shot('4b-back-to-second');
  { const d = (await save()).daily; assert.deepEqual(d.r.seq, ['r', 'y', 'w', 'w']); assert.equal(d.tries.length, 4); }
  assert(await page.locator('.dchips button:nth-child(2).at').count()); assert.match(await page.locator('.pmline').innerText(), new RegExp(`^${(await save()).daily.tries[1].pct}%`));
  assert(await page.locator('[data-act="mix"]').isDisabled()); await add({ w: 1 }); assert(await page.locator('[data-act="mix"]').isEnabled());
  await page.click('[data-act="clear"]'); await add(dayRecipe(0)); await page.click('[data-act="mix"]'); await page.clock.runFor(3300); await shot('5-perfect');
  assert.equal(await page.locator('.dchips button').count(), 5);
  await page.clock.runFor(3000); await page.waitForSelector('.dpic img[src]'); await page.waitForTimeout(400);
  await title(); await fits('done'); await shot('6-done');
  const s = await save(); assert.equal(s.daily.tries.length, 5); assert.equal(s.daily.tries[4].pct, 100); assert.equal(s.econ.b, brushes, 'no brush broken'); assert.equal(s.xp, xp); assert.equal(s.dailyLog[0], 5);
  assert.equal(await page.locator('.dnums b').first().innerText(), veteran ? '15' : '1'); assert.equal(await page.locator('.dbars .on b').innerText(), '5');
  assert.equal(await page.locator('.dailyd .pmgo[data-act="share"]').innerText(), 'Share'); await page.click('[data-act="dailytext"]'); const text = await page.evaluate(() => navigator.clipboard.readText()); if (veteran && width === 390) console.log(text);
  assert.match(text, /^Perfect Palette #1\n5 tries\n\n/); assert.match(text, /100%\n\nhttps:\/\/jaredmk\.github\.io\/paint-mix\/\?daily$/);
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('[data-act="share"]')]); const f = await dl.path();
  const png = fs.readFileSync(f); assert.equal(png.readUInt32BE(16), 1080); assert.equal(png.readUInt32BE(20), 1350);
  if (dir) fs.copyFileSync(f, `${dir}/share-${width}.png`);
  await page.click('[data-act="home"]'); assert.match(await page.locator('.hdone').innerText(), /Daily\s+Solved in 5 tries\s+Share/); assert.equal(await page.locator('.hday').count(), 0); await fits('home, done'); await shot('7-home-after');
  { await page.clock.runFor(2000); const [again] = await Promise.all([page.waitForEvent('download'), page.click('.hdone [data-act="share"]')]); assert(fs.readFileSync(await again.path()).equals(png), 'the same picture from home'); }
  await page.click('[data-act="daily"]'); assert(await page.locator('.dpic').count(), 'one play a day');
  await page.clock.setSystemTime(new Date('2026-12-23T00:05:00-05:00')); await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.click('[data-act="dailynew"]'); assert.equal((await save()).daily.n, 1); assert.equal(await page.locator('.dchips button').count(), 0);
  // the shared link: into the color at once, the address plain again, and Back is home
  await page.goto('https://palette.test/?daily'); await page.waitForSelector('.dailyp .pmpot'); assert.equal(page.url(), 'https://palette.test/'); await page.click('[data-act="home"]'); assert.equal(await page.locator('.hday').count(), 1);
  assert.deepEqual(errors, []); await ctx.close();
}
// Hints: none before the 8th try, one after it, the next at the 10th, until every paint in the color is confirmed.
const rest = (seq, locks) => { const r = seq.slice(); for (const k of locks) { const i = r.indexOf(k); if (i >= 0) r.splice(i, 1); } return r; };
async function hints(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, serviceWorkers: 'block', timezoneId: 'America/New_York' }), errors = []; page.setDefaultTimeout(12000); page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => { const u = new URL(r.request().url()); return u.origin !== 'https://palette.test' ? r.abort() : r.fulfill(u.pathname === '/src/boot.js' ? { contentType: 'text/javascript', body: BOOT } : u.pathname === '/src/app.js' ? { contentType: 'text/javascript', body: APP } : { path: fileURLToPath(new URL('../' + (u.pathname === '/' ? 'index.html' : u.pathname.slice(1)), import.meta.url)) }); });
  await page.clock.install({ time: new Date('2026-12-22T12:00:00-05:00') });
  const hint = () => page.locator('.dhint').count(), save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  const shot = async n => { if (dir) await page.screenshot({ path: `${dir}/${width}x${height}-hint-${n}.png` }); };
  await page.goto('https://palette.test/?daily'); await page.waitForSelector('.dailyp .pmpot'); await page.clock.runFor(1500);
  const m = dayRecipe(0), total = Object.values(m).reduce((a, b) => a + b, 0), at = [], clear = '[data-act="clear"]', seqOf = async () => (await save()).daily.r.seq;
  const add = async k => { await page.click(`.pmpot[data-v="${k}"]`); await page.clock.runFor(350); }, mix = async () => { await page.click('[data-act="mix"]'); await page.clock.runFor(1700); };
  let t = 0;
  while (at.length < total) {
    t++; assert(t < 40);
    if (await page.locator(clear).isEnabled()) await page.click(clear, { force: true });
    assert.deepEqual(await seqOf(), (await save()).daily.hints || [], 'Clear leaves the locked splashes');
    await add('k'); await mix(); assert.equal((await save()).daily.tries.length, t, 'no hint by itself');
    if (!(await hint())) continue;
    const box = await page.locator('.pboard').boundingBox(); if (t === 8) await shot('1-button');
    const before = await seqOf(); at.push(t); await page.click('.dhint'); await page.clock.runFor(900); await page.waitForTimeout(300);
    assert.equal(await page.locator('.pmlock').count(), at.length);
    assert.deepEqual(await page.locator('.pboard').boundingBox(), box, 'nothing moves'); assert.equal(await hint(), 0, 'one hint at a time');
    const D = (await save()).daily; assert.equal(D.hints.length, at.length); assert.deepEqual(D.r.seq.slice(0, at.length), D.hints); assert.deepEqual(D.r.seq.slice(at.length), rest(before, D.hints), 'the bowl is kept'); assert.equal(D.r.pre, 0); assert.equal(D.tries.length, t, 'no try spent');
    assert.match(await page.locator('.pmline.hint').innerText(), /splash locked in/); assert.equal(await page.locator('.pmmk.lk').count(), at.length);
    assert.equal(await page.locator('.pmlock.nw').count(), 1, 'the new lock is the one that lands');
    assert(!await page.evaluate(() => { const l = document.querySelector('.pmline.hint'); return l.scrollWidth > l.clientWidth + 1; }), 'the hint fits'); if (dir) await page.waitForTimeout(700); await shot(`2-after-${at.length}`);
    if (at.length === 2) {                         // more paint, an Undo, a try from before the hints, a reload: the locks stay
      await add('b'); await page.click('[data-act="undo"]'); assert.deepEqual(await seqOf(), D.r.seq); await page.click(clear); assert.deepEqual(await seqOf(), D.hints);
      await page.click('.dchips button:nth-child(1)'); await page.clock.runFor(400); assert.deepEqual(await seqOf(), [...D.hints, 'k']); assert(await page.locator('[data-act="mix"]').isEnabled());
      await page.reload(); await page.waitForSelector('.pmmk.lk'); assert.equal(await page.locator('.pmmk.lk').count(), 2);
    }
  }
  assert.deepEqual(at, Array.from({ length: total }, (_, i) => 8 + 2 * i));
  // the whole answer locked in: no more paint, and it mixes and ends by itself
  assert(await page.locator('.pmpot[data-v="k"]').isDisabled()); await page.click('.dchips button:last-child', { force: true });
  await page.clock.runFor(9000); await page.waitForSelector('.dpic img[src]'); await page.waitForTimeout(300); await shot('3-ended');
  { const D = (await save()).daily; assert.equal(D.tries.length, t + 1); assert.equal(D.tries.at(-1).pct, 100); assert.equal(D.tries.reduce((a, x) => a + (x.h || 0), 0), total); assert.equal(D.tries.at(-1).h, 1); assert.equal(D.tries[8].h, 1); }
  // a save from when a hint only named a paint: that paint's splash is locked in
  const old = await save(); old.daily.r = { seq: ['k', 'k'], res: null, pre: 2 }; old.daily.hints = ['r', 'w']; old.daily.tries.length = 11;
  await page.addInitScript(x => localStorage.setItem('paintmix.v1', x), JSON.stringify(old));
  await page.reload(); await page.waitForSelector('.pmpot'); assert.equal(await page.locator('.pmmk.lk').count(), 2); await add('y'); assert.deepEqual(await seqOf(), ['r', 'w', 'y']);
  assert.deepEqual(errors, []); await page.close();
}
await Promise.all([[390, 844], [360, 640], [320, 568]].map(a => hints(...a)));
for (const v of [false, true]) await Promise.all([[390, 844], [360, 640], [320, 568], [430, 932]].map(([w, h]) => play(w, h, v)));
await browser.close();
console.log('ok daily color');
