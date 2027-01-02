// node tools/test-home.mjs — home: no daily on it (it is its own site since 2027-01-02) whatever the save holds, its old link goes there, the museum's banner and its jar of drops, no pop-up.
// SHOTS=dir keeps pictures.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
globalThis.self ??= globalThis; globalThis.localStorage ??= { getItem: () => null, setItem() {} };   // the page's names, for remote.js
const { HALL, hallDue } = await import('../src/hall.js'), { EXHIBITS } = await import('../src/exhibits.js');

const { dayRecipe } = await import('../src/daily.js'), { paintMix } = await import('../src/mix.js');

// Collecting early loses nobody: the visitors short of a drop are still counted next time.
{
  const done = Object.fromEntries(EXHIBITS[0].paintings.map(p => [p.id, { avg: 95 }])), t0 = 1e12, H = { at: t0 }; let got = 0, t = t0;
  for (let i = 1; i <= 40; i++) { t = t0 + i * 17 * 60e3; const d = hallDue(H, done, t); if (d.drops) { got += d.drops; H.at = d.next; } }
  const whole = hallDue({ at: t0 }, done, t); assert(whole.drops > 2); assert(Math.abs(got - whole.drops) <= 1, `${got} of ${whole.drops}`);
  assert.equal(hallDue({ at: t0 }, done, t0 + 3 * HALL.capMs).next, t0 + 3 * HALL.capMs, 'a full jar starts afresh');
}

const browser = await chromium.launch(), dir = process.env.SHOTS, NOON = new Date('2026-12-23T12:00:00-05:00').getTime();
const order = page => page.evaluate(() => [...document.querySelectorAll('.home .modes [data-act]')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left).map(e => e.dataset.act).filter(a => a !== 'halljar'));
async function play(width, height) {
  const open = async (name, change) => {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, serviceWorkers: 'block', timezoneId: 'America/New_York' });
    const page = await ctx.newPage(), errors = []; page.setDefaultTimeout(12000); page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', r => { const u = new URL(r.request().url()); return u.origin !== 'https://palette.test' ? r.abort() : r.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname.slice(1) + (u.pathname.endsWith('/') ? 'index.html' : '')), import.meta.url)) }); });
    await page.clock.install({ time: NOON }); await page.goto('https://palette.test/'); await page.waitForSelector('.home');
    const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
    if (change) { const s = await save(); change(s); await page.addInitScript(x => { if (!sessionStorage.set) { sessionStorage.set = 1; localStorage.setItem('paintmix.v1', x); } }, JSON.stringify(s)); await page.reload(); await page.waitForSelector('.home'); }
    await page.clock.runFor(1500); await page.evaluate(() => document.fonts.ready.then(() => 1));
    const bad = await page.evaluate(() => {
      const box = e => e.getBoundingClientRect(), els = [...document.querySelectorAll('.home .hpal, .home .label, .home .hdab, .home .modes [data-act], .home .modes b, .home .modes small, .home .modes em, .home .hgo')], out = [];
      for (const e of els) { const b = box(e); if (b.left < -1 || b.right > innerWidth + 1 || b.top < 0 || b.bottom > innerHeight + 1) out.push('off: ' + e.className + e.textContent.slice(0, 20)); if (e.matches('b, small, em, .hgo') && !e.closest('.hjar') && (e.scrollWidth > e.clientWidth + 1 || b.right > box(e.closest('[data-act]')).right)) out.push('cut: ' + e.textContent); }
      const rows = [document.querySelector('.hpal'), ...document.querySelector('.home .modes').children].map(box); rows.forEach((r, i) => { if (i && r.top < rows[i - 1].bottom - 1) out.push('overlap ' + i); });
      return out;
    });
    if (dir) await page.screenshot({ path: `${dir}/${width}x${height}-${name}.png` });
    assert.deepEqual(bad, [], `${name} at ${width}x${height}`);
    assert.equal(await page.locator('.unl').count(), 0, 'nothing over home');
    return { page, save, end: async () => { assert.deepEqual(errors, []); await ctx.close(); } };
  };
  const day = (tries, res) => s => { const m = dayRecipe(1), c = paintMix(m); s.daily = { n: 1, r: { seq: [], res: null, pre: 0 } }; s.daily.tries = Array.from({ length: tries }, (_, i) => ({ c: [200, 90, 40], pct: res && i === tries - 1 ? 100 : 60, seq: ['r'] })); if (res) { s.daily.r.seq = Object.entries(m).flatMap(([k, q]) => Array(q).fill(k)); s.daily.r.res = { pct: 100, c }; s.dailyLog = { [s.daily.n]: tries }; } };
  const museum = (n, hours) => s => {
    Object.assign(s, { xp: 2000, rounds: 1234, own: ['w', 'k'], screen: 'home' }); s.pt.tour = 'done'; s.pt.freeRoom = 'ukiyoe'; s.pt.colors = 40; s.hall.at = NOON - hours * 3600e3;
    EXHIBITS[0].paintings.slice(0, n).forEach((p, i) => { const c = p.colors.map(c => c.c); s.pt.done[p.id] = { cols: c, pcts: c.map(() => 95), avg: 95 - i, pts: 10, at: NOON - 1e6, n: 1 }; });
  };
  const all = (...f) => s => f.forEach(x => x(s));

  const none = async t => { assert.equal(await t.page.locator('.hday, .hdone, [data-act^="daily"]').count(), 0, 'no daily'); assert(!/daily|today.s color/i.test(await t.page.locator('#app').innerText())); };
  let t = await open('new'); assert.deepEqual(await order(t.page), ['play', 'gallery']); await none(t); await t.end();
  t = await open('new-trying', all(day(3), s => { s.screen = 'daily'; })); assert.deepEqual(await order(t.page), ['play', 'gallery'], 'a save left on the daily opens home'); await none(t); await t.end();
  t = await open('new-done', day(4, true)); assert.deepEqual(await order(t.page), ['play', 'gallery']); await none(t); assert.deepEqual((await t.save()).dailyLog, { 1: 4 }, 'the record is kept'); await t.end();
  t = await open('gallery', s => Object.assign(s, { xp: 80, rounds: 40, own: ['w', 'k'] })); assert.deepEqual(await order(t.page), ['gallery', 'play']); await none(t);
  await t.page.goto('https://palette.test/?daily'); await t.page.waitForURL('https://palette.test/daily/'); await t.page.waitForSelector('#paints button'); await t.end();

  t = await open('museum-empty-jar', museum(8, 0)); assert.equal(await t.page.locator('.hjar').count(), 0); await t.end();
  t = await open('museum', museum(8, 30)); assert.deepEqual(await order(t.page), ['hall', 'gallery', 'play']); await none(t);
  const n = +(await t.page.locator('.hjar b').innerText()).slice(1), before = (await t.save()).econ.coins; assert(n > 0);
  // the jar on the gallery's banner is the same one
  await t.page.click('.mrow [data-act="gallery"]'); await t.page.clock.runFor(800); assert.equal(await t.page.locator('.gal .hjar b').innerText(), '+' + n); if (dir) await t.page.screenshot({ path: `${dir}/${width}x${height}-gallery-jar.png` });
  await t.page.click('[data-act="home"]'); await t.page.clock.runFor(800);
  await t.page.click('.hjar'); assert.equal((await t.save()).econ.coins, before + n); assert.equal(await t.page.locator('.hjar').count(), 0); assert.equal((await t.save()).screen, 'home', 'collected without going in');
  await t.page.waitForFunction(v => document.querySelector('.wcc b').textContent === v, String(before + n));
  await t.page.clock.runFor(5 * 3600e3); await t.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); assert.equal(await t.page.locator('.hjar').count(), 1, 'back later: more in the jar'); assert.equal(await t.page.locator('.unl').count(), 0);
  await t.end();
  t = await open('museum-done', all(museum(8, 30), day(12, true))); assert.deepEqual(await order(t.page), ['hall', 'gallery', 'play']); await none(t);
  await t.page.clock.setSystemTime(NOON + 12.1 * 3600e3); await t.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await t.page.clock.runFor(500); await none(t); await t.end();
}
await Promise.all([[390, 844], [360, 640], [375, 667], [320, 568], [430, 932]].map(([w, h]) => play(w, h)));
await browser.close();
console.log('ok home');
