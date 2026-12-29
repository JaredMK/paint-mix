// Session C — stills: the finished screens of four other famous paintings, the home screen, and the logo label alone.
// usage: node scene-c-stills.mjs <reels|store> <k> <outdir>
import { open } from './rig.mjs'; import { idle } from './vt.mjs';
import { at, PREFS, LAYOUT, dprOf, baseSave, afterWave, tmp } from './common.mjs';
import fs from 'node:fs';
const [name = 'reels', k = '1', OUT = tmp('C')] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const L = LAYOUT[name], now = at('10:58'), s = baseSave(now);
// as after the Great Wave session: the Wave done and hung, level 16
const fin = JSON.parse(fs.readFileSync(afterWave(OUT), 'utf8'));
s.pt.done['uk-wave'] = fin.pt.done['uk-wave']; s.hall.hung['uk-wave'] = true; s.xp = fin.xp; s.econ.coins = fin.econ.coins; s.pt.last = null; s.screen = 'home';
const { browser, page, errors } = await open({ width: L.w, height: L.h, dpr: dprOf(name, +k), save: s, time: now, prefs: { ...PREFS, sfx: false } });
await page.clock.runFor(1500); await page.waitForTimeout(600); await page.evaluate(() => document.fonts.ready.then(() => 1));
await page.clock.runFor(1500);
await page.screenshot({ path: `${OUT}/home.png` });
// the label alone, on nothing
const lab = await page.evaluate(() => { const e = document.querySelector('.home .label'); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, cls: e.className, rot: getComputedStyle(e).rotate + ' ' + getComputedStyle(e).transform }; });
console.log('label', JSON.stringify(lab));
await page.evaluate(() => { const st = document.createElement('style'); st.id = '__only'; st.textContent = 'html, body, #app { background: transparent !important; } body * { visibility: hidden !important; } .home .label, .home .label * { visibility: visible !important; } .home .label { z-index: 99; }'; document.head.appendChild(st); });
await page.waitForTimeout(100);
const pad = 26; await page.screenshot({ path: `${OUT}/label.png`, omitBackground: true, clip: { x: lab.x - pad, y: lab.y - pad, width: lab.w + 2 * pad, height: lab.h + 2 * pad } });
await page.evaluate(() => document.getElementById('__only').remove());
await page.click('[data-act=gallery]'); await page.clock.runFor(800);
let cur = null;
for (const [room, id] of [['vangogh', 'ms-starry'], ['masters', 'ms-mona'], ['masters', 'ms-pearl'], ['masters', 'ms-scream']]) {
  if (cur !== room) {
    if (cur) { await page.evaluate(() => document.querySelector('[data-act=gallery]').click()); await page.clock.runFor(800); }
    await page.evaluate(r => document.querySelector(`[data-act=exhibit][data-v=${r}]`).click(), room); await page.clock.runFor(900); cur = room;
    if (await page.locator('[data-act=exgo]').count()) { await page.click('[data-act=exgo]'); await page.clock.runFor(700); }
  }
  await page.evaluate(i => document.querySelector(`[data-act=open][data-v=${i}]`).click(), id); await page.clock.runFor(3000); await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/done-${id}.png` });
  await page.click('[data-act=room]'); await page.clock.runFor(900);
}
console.log('errors', errors, fs.readdirSync(OUT).join(' '));
await browser.close();
