// Session A — the hook: the Daily of January 14 (periwinkle). Blue x4, white x2, Mix: 79%. Red, Mix: Perfect.
// usage: node scene-a-daily.mjs <reels|store> <k: supersample> <outdir> [mix2 time in s]
import { open } from './rig.mjs'; import { arm, film, tap, idle, dumpAudio, rectOf } from './vt.mjs';
import { at, PREFS, Q, LAYOUT, dprOf, baseSave, patchSound, tmp } from './common.mjs';
import fs from 'node:fs';
const [name = 'reels', k = '1', OUT = tmp('A'), mix2 = '6.87', fpsArg = '60'] = process.argv.slice(2);
const L = LAYOUT[name], now = at('10:41'), FPS = +fpsArg;
const { browser, page, errors, save } = await open({ width: L.w, height: L.h, dpr: dprOf(name, +k), save: baseSave(now), time: now, prefs: PREFS, seed: 7, audio: true, maxSec: 60, patch: patchSound });
await page.clock.runFor(1500); await page.waitForTimeout(500); await page.evaluate(() => document.fonts.ready.then(() => 1)); await arm(page);
await page.click('[data-act=daily]'); await page.waitForTimeout(800);       // the first touch makes the sound; its recordings load in real time
await idle(page, 5700);                                             // the paints' little hop wave (5.5 s after the screen opens) then plays as the film begins
const T = { b1: 3 * Q, mix1: 10 * Q, red: 19 * Q, mix2: +mix2, end: 11.2 };
const plan = [];
['b', 'b', 'b', 'b', 'w', 'w'].forEach((key, i) => plan.push(...tap((T.b1 + i * Q) * 1000, `[data-act=add][data-v=${key}]`, { dx: [3, -4, 2, -2, 4, -3][i], dy: [2, -3, 4, 1, -2, 3][i] })));
plan.push(...tap(T.mix1 * 1000, '[data-act=mix]', { note: 'mix1', dx: -6, dy: 2 }));
plan.push(...tap(T.red * 1000, '[data-act=add][data-v=r]', { dx: 2, dy: 3 }));
plan.push(...tap(T.mix2 * 1000, '[data-act=mix]', { note: 'mix2', dx: 5, dy: -2 }));
const probe = () => page.evaluate(() => {
  const b = document.querySelector('.burst'), o = b ? +getComputedStyle(b).opacity : 0, r = b ? b.getBoundingClientRect() : null;
  const line = [...document.querySelectorAll('.pmline')].map(e => e.textContent.trim()).join(' / '), chips = [...document.querySelectorAll('.dtry, .tries b, .dchip')].map(e => e.textContent.trim()).join(',');
  return { burst: b ? +o.toFixed(2) : -1, bw: r ? Math.round(r.width) : 0, line };
});
let last = '';
const meta = await film(page, { out: OUT, ms: T.end * 1000, plan, fps: FPS, onFrame: async (page, f, vt) => { const q = await probe(); const key = q.burst + '|' + q.bw + '|' + q.line; if (key === last) return null; last = key; return { log: q }; } });
meta.T = T; meta.layout = name; meta.rects = { tgt: await rectOf(page, '.tgt'), pal: await rectOf(page, '.pal'), mix: await rectOf(page, '[data-act=mix]') };
meta.audio = await dumpAudio(page, OUT, meta); fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
console.log('frames', meta.frames, 'errors', errors);
for (const e of meta.events) console.log((e.t / 1000).toFixed(3), e.tap ? 'TAP ' + e.tap : JSON.stringify({ burst: e.burst, bw: e.bw, line: e.line }));
await browser.close();
