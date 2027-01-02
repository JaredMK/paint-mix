// node tools/test-daily-site.mjs — the standalone daily (daily/): the same colors and scores as the game's, played on the
// page to 100%, saved, shared, hints, a record brought over, a new day. SHOTS=dir keeps pictures.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import * as G from '../daily/game.js?v=21';
import * as SH from './daily-site-share.mjs';
import * as O from '../src/daily.js';
import { paintMix, paintMatch } from '../src/mix.js';

// The two games agree: the day's color, every mix, every score.
for (let n = -5; n < 800; n++) assert.deepEqual(G.dayRecipe(n), O.dayRecipe(n));
const K = 'rybkw', all = []; (function walk(i, left, m) { if (i === 5) { if (left < 8) all.push({ ...m }); return; } for (let q = 0; q <= left; q++) walk(i + 1, left - q, { ...m, [K[i]]: q }); })(0, 8, {});
assert.equal(all.length, 1286);
for (const m of all) { const c = paintMix(m); assert.deepEqual(G.mixOf(m), c); assert.equal(G.match(c, [200, 120, 90]), paintMatch(c, [200, 120, 90])); }
assert.deepEqual(G.record({ 1: 4, 2: 12, 3: 4, 7: 1 }, 8), { played: 4, avg: 5.25, streak: 1, best: 3, bars: [1, 0, 0, 2, 0, 0, 0, 0, 0, 1] });
// A record carried to a new address: whole when it is a real one, nothing but its shape when it is not, and it only fills gaps.
{ const S0 = { log: { 1: 3, 2: 5 }, day: { n: 10, seq: ['r', 'y'], pre: 0, tries: [{ c: [1, 2, 3], pct: 40, seq: ['r'] }, { c: [9, 9, 9], pct: 100, seq: ['r', 'y'], h: 1 }], hints: ['r'], done: true, info: 2 } }, inc = G.carryIn(G.carryOut(S0, '0123456789abcdef'));
  assert.deepEqual(inc, { log: S0.log, day: S0.day, id: '0123456789abcdef', x: false }); assert.equal(G.carryIn(G.carryOut(S0, null, true)).x, true); assert.equal(G.carryIn('zzz'), null);
  assert.deepEqual(G.carryIn(btoa(JSON.stringify({ v: 1, log: { '<b>': 1, 3: 'x', 4: 2 }, day: { n: 1, seq: ['<'], tries: [] }, id: '<i>' }))), { log: { 4: 2 }, day: null, id: null, x: false });
  assert.deepEqual(G.mergeSave({ log: { 1: 9 }, day: { n: 10, seq: [], pre: 0, tries: [], hints: [], done: false } }, inc), { log: { 1: 9, 2: 5 }, day: S0.day }); assert.equal(G.mergeSave({ log: {}, day: { n: 11, tries: [] } }, inc).day.n, 11); }
// One build number everywhere.
const dir = fileURLToPath(new URL('../daily/', import.meta.url)), V = /const V = (\d+)/.exec(fs.readFileSync(dir + 'sw.js', 'utf8'))[1];
for (const f of fs.readdirSync(dir).filter(x => /\.(js|html)$/.test(x))) for (const [, v] of fs.readFileSync(dir + f, 'utf8').matchAll(/\?v=(\d+)/g)) assert.equal(v, V, `${f} asks for build ${v}`);
assert(fs.readFileSync(dir + 'log.js', 'utf8').includes(`BUILD = 'daily-${V}'`));
// A link shows a picture of the day's color: one drawn for every color, the page pointing at one of them.
for (let n = 0; n < G.DAY_COUNT; n++) assert(fs.statSync(`${dir}og/${n}.png`).size > 5000, `og/${n}.png`);
assert.match(fs.readFileSync(dir + 'index.html', 'utf8'), /property="og:image" content="https:[^"]+\/daily\/og\/\d+\.png"/);
// The pages a shared score links to are the page itself, with the score for a title (tools/daily-site-share.mjs).
for (const k of SH.NAMES) assert.equal(fs.readFileSync(`${dir}s/${k}.html`, 'utf8'), SH.page(fs.readFileSync(dir + 'index.html', 'utf8'), k), `daily/s/${k}.html is stale: run node tools/daily-site-share.mjs`);
assert.match(fs.readFileSync(dir + 's/12.html', 'utf8'), /og:title" content="I matched today’s color in 12 tries\. Can you do better\?"/);

const browser = await chromium.launch(), shots = process.env.SHOTS, ROOT = fileURLToPath(new URL('..', import.meta.url));
async function open(width, height, { save, old, time = '2026-12-31T12:00:00-05:00', scale = 1 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, hasTouch: width < 600, permissions: ['clipboard-read', 'clipboard-write'], timezoneId: 'America/New_York', acceptDownloads: true });
  const page = await ctx.newPage(), errors = []; page.setDefaultTimeout(8000); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'color.test') { errors.push('asked ' + u.host); return r.abort(); } return r.fulfill({ path: ROOT + (u.pathname.endsWith('/') ? u.pathname + 'index.html' : /\.\w+$/.test(u.pathname) ? u.pathname : u.pathname + '.html') }); });
  await page.clock.install({ time: new Date(time) });
  await page.addInitScript(([s, o]) => { if (sessionStorage.x) return; sessionStorage.x = 1; if (s) localStorage.setItem('todayscolor.v1', s); if (o) localStorage.setItem('paintmix.v1', o); }, [save && JSON.stringify(save), old && JSON.stringify(old)]);
  await page.goto('https://color.test/daily/'); await page.waitForSelector('#paints button'); await page.evaluate(() => document.fonts.ready);
  if (await page.locator('#field.intro').count()) { assert.equal(await page.locator('#target').evaluate(e => getComputedStyle(e).opacity), '1', 'it opens on the target color'); await page.clock.runFor(1600); await page.waitForTimeout(700); assert.equal(await page.locator('#field.intro').count(), 0); }
  const run = ms => page.clock.runFor(ms), get = () => page.evaluate(() => JSON.parse(localStorage.getItem('todayscolor.v1')));
  return { ctx, page, errors, run, get,
    shot: async n => { if (shots) await page.waitForTimeout(450), await page.screenshot({ path: `${shots}/${width}x${height}-${n}.png` }); },
    add: async m => { for (const [k, q] of Object.entries(m)) for (let i = 0; i < q; i++) await page.click(`[data-k="${k}"]`); await run(400); },
    mix: async () => { await page.click('#mix'); await run(1500); },
    fits: async what => assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('header *, #bcal *, #play button, #dish, #pips, #done button, #done .nums b')].filter(e => { const b = e.getBoundingClientRect(); return b.width && !e.closest('#tries') && (b.left < -1 || b.right > innerWidth + 1 || (e.closest('#play') && b.bottom > innerHeight + 1)); }).map(e => e.id || e.className || e.tagName)), [], `${what} at ${width}x${height}`) };
}
const ONLY = process.env.ONLY;
const R = G.dayRecipe(9), wrong = { r: 1, y: 1 };
const jobs = [];
for (const [w, h] of ONLY ? [[390, 664]] : [[390, 664], [320, 568], [430, 932], [1280, 800]]) jobs.push((async () => {
  const p = await open(w, h, { scale: shots ? 2 : 1 });
  await p.fits('start'); assert.equal(await p.page.locator('#bcal .now.td').count(), 1); assert.equal(await p.page.locator('#bcal .done').count(), 0); assert.equal(await p.page.locator('#bcal .d').count(), 7); assert.equal(await p.page.locator('#bcal .st b').innerText(), '0');
  assert((await p.page.locator('#dish').boundingBox()).width > 90, 'the dish has room'); assert.equal(await p.page.locator('h1 img').evaluate(e => e.complete && e.naturalWidth > 0 && e.alt), 'Kroma Mix', 'the logo is up'); await p.shot('1-start');
  await p.page.click('#bhelp'); await p.run(300); await p.shot('2-help'); await p.page.click('[data-close]');
  await p.add(wrong); await p.shot('3-paint'); await p.mix();
  let s = await p.get(); assert.equal(s.day.tries.length, 1); assert.equal(await p.page.locator('#pct b').innerText().then(t => parseInt(t)), s.day.tries[0].pct);
  assert(await p.page.locator('#mix').isDisabled(), 'nothing new to mix');
  await p.add({ w: 6 }); assert.equal((await p.get()).day.seq.length, 8); await p.page.click('[data-k="b"]'); await p.run(50); assert.equal((await p.get()).day.seq.length, 8); assert.match(await p.page.locator('#toast').innerText(), /bowl is full/); for (let i = 0; i < 4; i++) await p.page.click('#undo');
  await p.page.click('#undo'); await p.run(50); assert.equal((await p.get()).day.seq.length, 3); await p.mix(); await p.fits('second try'); await p.shot('4-second');
  await p.page.click('#clear'); await p.page.click('#tries button >> nth=0'); await p.run(50); s = await p.get(); assert.equal(s.day.pre, 2); assert.equal(s.day.tries.length, 2);
  await p.page.reload(); await p.page.waitForSelector('#tries .at'); assert.equal((await p.get()).day.tries.length, 2, 'a reload keeps the tries');
  await p.page.click('#clear'); await p.add(R); await p.page.click('#mix'); await p.run(300); await p.shot('5-stir'); await p.run(850); await p.shot('6-win'); await p.run(4200);
  s = await p.get(); assert.equal(s.day.done, true); assert.equal(s.log[9], 3);
  await p.page.waitForSelector('#share'); await p.run(2500); await p.fits('result'); await p.shot('7-result');
  assert.equal(await p.page.locator('#bcal .done.td path >> nth=0').getAttribute('fill'), `rgb(${G.mixOf(R).join(',')})`, 'today’s drop has the color'); assert.equal(await p.page.locator('#bcal .st b').innerText(), '1');
  if (shots) await p.page.screenshot({ path: `${shots}/${w}x${h}-8-full.png`, fullPage: true });
  await p.page.click('#copy'); await p.run(100); const text = await p.page.evaluate(() => navigator.clipboard.readText());
  assert.match(text, /^Kroma Mix #10\n3 tries\n\n[\s\S]*100%\n\nhttps:\/\/color\.test\/daily\/$/);
  await p.page.click('#share'); await p.run(100); assert.equal(await p.page.evaluate(() => navigator.clipboard.readText()), 'https://color.test/daily/s/3', 'Share sends the link with the score');
  // a record handed over in the link fills in the days this address lacks, and the link is tidied
  await p.page.goto('https://color.test/daily/?m#from=' + G.carryOut({ log: { 2: 4, 9: 1 }, day: null }, null)); await p.page.waitForSelector('#share'); assert.equal(p.page.url(), 'https://color.test/daily/?m'); assert.deepEqual((await p.get()).log, { 2: 4, 9: 3 });
  await p.page.goto('https://color.test/daily/s/3'); await p.page.waitForSelector('#share'); assert.equal(p.page.url(), 'https://color.test/daily/', 'a shared link opens the game at its own address'); assert.equal(await p.page.locator('#card').evaluate(e => e.width > 100), true);
  await p.page.reload(); await p.page.waitForSelector('#share'); assert.equal(await p.page.locator('#play').isVisible(), false);
  await p.page.clock.setFixedTime(new Date('2027-01-01T00:00:05-05:00')); await p.page.reload(); await p.page.waitForSelector('#paints button'); assert.equal((await p.get()).day.n, 10);
  assert.deepEqual(p.errors, []); await p.ctx.close();
})());
jobs.push((async () => { // hints to the very end: it finishes itself
  const p = await open(390, 664);
  for (let i = 0; i < 8; i++) { await p.page.click('#clear').catch(() => {}); await p.add({ b: 1 + (i % 7), k: 1 }); await p.mix(); if (i < 7) assert.equal(await p.page.locator('#hint').isVisible(), false); }
  await p.shot('9-hint'); const all = G.sum(R), two = async () => { for (let j = 0; j < 2; j++) { await p.page.click('#clear', { force: true, timeout: 500 }).catch(() => {}); await p.add({ [j ? 'k' : 'b']: 1 }); await p.mix(); } };
  // the first two hints tell, and lock nothing
  await p.page.click('#hint'); await p.run(100); assert.equal(await p.page.locator('#clue').innerText(), `Uses ${all} spots`); assert.equal(await p.page.locator('#pips .x').count(), 8 - all); assert.equal(await p.page.locator('#hint').isVisible(), false); await two();
  await p.page.click('#hint'); await p.run(100); assert.equal(await p.page.locator('#clue').innerText(), `Uses ${all} spots · ${Object.keys(R).length} paints`); let s0 = await p.get(); assert.equal(s0.day.info, 2); assert.equal(s0.day.hints.length, 0); await p.shot('9b-clues'); await p.fits('clues'); await two();
  for (let i = 0; i < all; i++) {
    await p.page.click('#hint'); await p.run(400); let s = await p.get(); assert.equal(s.day.hints.length, i + 1); assert.deepEqual(s.day.seq.slice(0, i + 1), s.day.hints);
    if (i === all - 1) break;
    await two();
    if (i === 0) await p.shot('10-locked');
  }
  await p.run(9000); await p.page.waitForSelector('#share'); const s = await p.get(); assert(s.day.done); assert.equal(s.day.tries.reduce((a, t) => a + (t.h || 0), 0), all + 2); await p.run(2500); await p.shot('11-many'); assert.deepEqual(p.errors, []); await p.ctx.close();
})());
jobs.push((async () => { // the record from the daily inside Perfect Palette comes along, a color half done too
  const p = await open(390, 664, { old: { dailyLog: { 6: 5, 7: 4, 8: 6 }, daily: { n: 9, r: { seq: ['r', 'y'], pre: 2, res: null }, tries: [{ c: G.mixOf(wrong), pct: 40, seq: ['r', 'y'] }], hints: [] } } });
  const s = await p.get(); assert.equal(s.day.tries.length, 1); assert.equal(Object.keys(s.log).length, 3); assert.equal(await p.page.locator('#tries .at').count(), 1);
  await p.page.click('#bstats'); assert.match(await p.page.locator('dialog .nums').innerText(), /3\s*Played\s*5\.0\s*Average\s*3\s*Streak/); await p.run(300); await p.shot('12-stats'); await p.page.keyboard.press('Escape');
  assert.equal(await p.page.locator('#bcal .done').count(), 3); assert.equal(await p.page.locator('#bcal .miss').count(), 1); assert.equal(await p.page.locator('#bcal .fut').count(), 2); assert.equal(await p.page.locator('#bcal .st b').innerText(), '3');
  await p.page.click('#bcal'); assert.match(await p.page.locator('dialog .tot').innerText(), /3\s*Day streak\s*3\s*Colors\s*5\.0\s*Average tries/); assert.match(await p.page.locator('dialog .mo h3').innerText(), /December\s*3 of 9/);
  assert.equal(await p.page.locator('dialog .mo').count(), 1); assert.equal(await p.page.locator('dialog .mg i').count(), 14, 'from the week of the first color'); await p.page.waitForTimeout(150);
  // the drops: the 29th has one in its color, a missed day has none, today an empty one until matched
  const dr = await p.page.evaluate(() => { const at = t => { const i = [...document.querySelectorAll('.mg i')].find(e => e.textContent === t), s = i.querySelector('path'), b = i.querySelector('svg')?.getBoundingClientRect(); return [s ? s.getAttribute('fill') : null, b ? Math.round(b.width) : 0, b ? Math.abs(b.left + b.width / 2 - (i.getBoundingClientRect().left + i.offsetWidth / 2)) < 1 : null]; }; return [at('29'), at('27'), at('31')]; });
  assert.deepEqual(dr[0], [`rgb(${G.mixOf(G.dayRecipe(7)).join(',')})`, 42, true], 'the 29th is a drop in its color'); assert.equal(dr[1][0], null, 'a missed day is bare'); assert.equal(dr[2][0], '#fff', 'today is empty until matched');
  await p.shot('13-colors'); await p.page.keyboard.press('Escape');
  await p.page.keyboard.press('w'); await p.run(300); assert.equal((await p.get()).day.seq.length, 3); await p.page.keyboard.press('Enter'); await p.run(1500); assert.equal((await p.get()).day.tries.length, 2); assert.deepEqual(p.errors, []); await p.ctx.close();
})());
for (const [w, h] of ONLY ? [] : [[320, 568], [390, 750]]) jobs.push((async () => { // a month on: the week's row, two months of strokes, a narrow phone
  const log = {}; for (let n = 0; n < 29; n++) if (n !== 3 && n !== 11) log[n] = 2 + (n * 7) % 6;
  const p = await open(w, h, { save: { day: null, log }, time: '2027-01-20T10:00:00-05:00', scale: shots ? 2 : 1 });
  await p.fits('the week'); assert.equal(await p.page.locator('#bcal .done').count(), 3); assert.equal(await p.page.locator('#bcal .fut').count(), 3); assert.equal(await p.page.locator('#bcal .st b').innerText(), '17');
  assert((await p.page.locator('#bcal').boundingBox()).height < 56, 'the week is one short row'); assert((await p.page.locator('#dish').boundingBox()).width > 120, 'the dish keeps its room'); await p.shot('14-week');
  await p.page.click('#bcal'); assert.match(await p.page.locator('dialog .tot').innerText(), /17\s*Day streak\s*27\s*Colors/); assert.deepEqual(await p.page.locator('dialog .mo h3').allInnerTexts().then(a => a.map(x => x.replace(/\s+/g, ' '))), ['January 18 of 19', 'December 2026 9 of 10']);
  assert.equal(await p.page.locator('dialog .tot').evaluate(e => e.scrollWidth <= e.clientWidth + 1 && [...e.querySelectorAll('small')].every(x => x.offsetHeight < 24)), true, 'the numbers fit on a line'); await p.page.waitForTimeout(200); await p.shot('15-colors');
  assert.deepEqual(p.errors, []); await p.ctx.close();
})());
const bad = (await Promise.allSettled(jobs)).filter(r => r.status === 'rejected');
for (const r of bad) console.error(r.reason);
await browser.close(); if (bad.length) process.exit(1); console.log('daily site: all good');
