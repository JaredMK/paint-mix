// Session B — the Great Wave painted from the outline to the finished screen, by the game's own buttons.
// Kept: every frame of the first color (mix and all), every frame of the picture being painted (the time-lapse),
// and the finished screen. usage: node scene-b-wave.mjs <reels|store> <k> <outdir>
import { open } from './rig.mjs'; import { arm, film, idle, dumpAudio, rectOf, centerOf } from './vt.mjs';
import { at, PREFS, LAYOUT, dprOf, baseSave, patchSound, painting, afterWave, tmp } from './common.mjs';
import fs from 'node:fs';
const [name = 'reels', k = '1', OUT = tmp('B')] = process.argv.slice(2);
const L = LAYOUT[name], now = at('10:44'), ID = 'uk-wave', P = painting(ID), N = P.colors.length;
// a few colors a little off, as a real player's are (each still 91% or better)
const OFF = { 2: ['n', 1], 4: ['i', 1], 7: ['p', -1], 10: ['v', -1], 12: ['n', 1], 15: ['v', 1] };
const recipe = i => { const m = { ...P.colors[i].m }; if (OFF[i]) m[OFF[i][0]] = (m[OFF[i][0]] || 0) + OFF[i][1]; return P.keys.flatMap(k => Array(m[k] || 0).fill(k)); };
const s = baseSave(now);
const { browser, page, errors, save } = await open({ width: L.w, height: L.h, dpr: dprOf(name, +k), save: s, time: now, prefs: PREFS, seed: 11, audio: true, maxSec: 240, patch: patchSound });
await page.clock.runFor(1500); await page.waitForTimeout(500); await page.evaluate(() => document.fonts.ready.then(() => 1)); await arm(page);
await page.click('[data-act=gallery]'); await page.waitForTimeout(800); await idle(page, 900);
await page.click('[data-act=exhibit][data-v=ukiyoe]'); await idle(page, 900);
if (await page.locator('[data-act=exgo]').count()) { await page.click('[data-act=exgo]'); await idle(page, 600); }
await page.click(`[data-act=open][data-v=${ID}]`); await idle(page, 3000); await page.waitForTimeout(300);
const st = { i: 0, seq: recipe(0), k: 0, wait: 24, down: 0, phase: 'squirt', artSince: -1, doneAt: -1, mixF: 0, segs: [] };
const press = async (page, sel) => { const [x, y] = await centerOf(page, sel); await page.evaluate(([x, y]) => __tapDown(x, y), [x, y]); await page.mouse.move(x, y); await page.mouse.down(); st.down = 5; };
const onFrame = async (page, f, vt) => {
  const q = await page.evaluate(() => { const line = document.querySelector('.pmline'); const m = document.querySelector('[data-act=mix]'); return { paint: !!document.querySelector('.scr.paint'), art: !!document.querySelector('.pmbox.art'), line: line ? line.textContent.trim() : '', hang: !!document.querySelector('[data-act=hang]'), mix: !!m && !m.disabled }; });
  if (st.down > 0 && --st.down === 0) { await page.mouse.up(); await page.evaluate(() => __tapUp()); }
  const first = st.i === 0, lastC = st.i >= N - 1;
  const keep = first || q.art || q.hang || st.phase === 'done' || st.phase === 'last';
  if (q.hang && st.phase !== 'done') { st.phase = 'done'; st.doneAt = f; return { keep: true, log: { ev: 'done' } }; }
  if (st.phase === 'done') return { keep: true, stop: f - st.doneAt > 60 * 4.5 };
  if (st.phase === 'last') return { keep: true, stop: f - st.artSince > 60 * 8 };
  if (st.wait > 0) { st.wait--; return { keep }; }
  if (st.phase === 'squirt' && q.paint && !q.art) {
    if (st.k < st.seq.length) { await press(page, `[data-act=add][data-v=${st.seq[st.k]}]`); st.k++; st.wait = first ? 12 : 6; return { keep, log: { ev: 'add', i: st.i } }; }
    await press(page, '[data-act=mix]'); st.phase = 'mixed'; st.mixF = f; st.wait = 20; return { keep, log: { ev: 'mix', i: st.i } };
  }
  // a mix that is not yet perfect is only a try: the second press (Finish) scores it
  if (st.phase === 'mixed' && !q.art && q.mix && f - st.mixF > 95) { await press(page, '[data-act=mix]'); st.phase = 'mixed2'; st.wait = 10; return { keep, log: { ev: 'finish', i: st.i } }; }
  if ((st.phase === 'mixed' || st.phase === 'mixed2') && q.art && st.artSince < 0) { st.artSince = f; if (first) await page.evaluate(() => { window.__hot = false; }); return { keep, log: { ev: 'art', i: st.i, line: q.line } }; }
  if ((st.phase === 'mixed' || st.phase === 'mixed2') && q.art && f - st.artSince >= 62) {
    st.segs.push({ i: st.i, a: st.artSince, b: f, line: q.line });
    if (lastC) { st.phase = 'last'; return { keep, log: { ev: 'painted', i: st.i, line: q.line } }; }   // a perfect last color goes on by itself to the finished screen
    await press(page, '[data-act=next]'); st.i++; st.seq = recipe(st.i); st.k = 0; st.phase = 'squirt'; st.artSince = -1; st.wait = 14; return { keep, log: { ev: 'next', i: st.i, line: q.line } };
  }
  return { keep };
};
const rects0 = { pt: await rectOf(page, '.pmbox'), pal: await rectOf(page, '.pal') };
const meta = await film(page, { out: OUT, ms: 400000, fps: 60, onFrame, log: false });
meta.layout = name; meta.segs = st.segs; meta.doneAt = st.doneAt; meta.rects0 = rects0;
meta.rects = { frame: await rectOf(page, '.done .frame, .fin .frame, .scr .frame'), scr: await page.evaluate(() => document.querySelector('.scr').className) };
meta.audio = await dumpAudio(page, OUT, meta); fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
console.log('frames', meta.frames, 'kept', meta.kept, 'doneAt', st.doneAt, 'errors', errors);
for (const e of meta.events) if (e.ev !== 'add') console.log((e.t / 1000).toFixed(2), e.f, e.ev, e.i ?? '', e.line ?? '');
fs.writeFileSync(afterWave(OUT), JSON.stringify(await save()));
console.log('done screen:', meta.rects.scr, await page.evaluate(() => [...document.querySelectorAll('.scr *')].filter(e => /match/.test(e.textContent) && e.children.length === 0).map(e => e.textContent.trim()).join(' | ')));
await browser.close();
