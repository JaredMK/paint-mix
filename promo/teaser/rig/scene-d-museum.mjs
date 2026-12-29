// Session D — the museum: from the finished Great Wave, "Hang it in your museum" -> "Hang it" -> the game's own walk
// through the lobby and the wing to the picture on its wall. usage: node scene-d-museum.mjs <reels|store> <k> <outdir> [fps]
import { open } from './rig.mjs'; import { arm, film, idle, tap, dumpAudio } from './vt.mjs';
import { at, PREFS, LAYOUT, dprOf, patchSound, patchHall, afterWave, tmp } from './common.mjs';
import fs from 'node:fs';
const [name = 'reels', k = '1', OUT = tmp('D'), fps = '60'] = process.argv.slice(2);
const L = LAYOUT[name], now = at('10:52'), dpr = dprOf(name, +k);
const s = JSON.parse(fs.readFileSync(afterWave(OUT), 'utf8'));
const { browser, page, errors } = await open({ width: L.w, height: L.h, dpr, save: s, time: now, prefs: PREFS, seed: 21, audio: true, maxSec: 120, patch: { ...patchSound, ...patchHall(dpr) } });
await page.clock.runFor(1500); await page.waitForTimeout(500); await page.evaluate(() => document.fonts.ready.then(() => 1)); await arm(page);
await idle(page, 2500); await page.waitForSelector('[data-act=hang]'); await page.waitForTimeout(300);
const cam = () => page.evaluate(() => { const H = window.__hall; if (!H || !H.world) return null; const c = H.world.camera; return { p: [c.position.x, c.position.y, c.position.z].map(v => +v.toFixed(2)), walk: !!(H.nav && H.nav.walk), cw: document.querySelector('canvas') ? document.querySelector('canvas').width : 0, on: document.body.classList.contains('h3on') }; });
const plan = [...tap(600, '[data-act=hang]', { dx: -4, dy: 2 }), ...tap(2000, '[data-act=hanggo]', { dx: 6, dy: -1 })];
const t0 = Date.now(); let wasOn = false, stillFor = 0, lastP = '';
const meta = await film(page, { out: OUT, ms: 20000, fps: +fps, plan, onFrame: async (page, f, vt) => {
  const c = await cam(); if (!c) return null;
  const key = c.p.join(','); stillFor = key === lastP && !c.walk ? stillFor + 1 : 0; lastP = key;
  const log = (c.on && !wasOn) ? { ev: 'museum', cam: c.p, cw: c.cw } : (f % 30 === 0 ? { cam: c.p, walk: c.walk } : null); wasOn = c.on;
  return { log, stop: stillFor > +fps * 2.2 && vt > 9000 };
} });
meta.layout = name;
meta.audio = await dumpAudio(page, OUT, meta); fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
console.log('frames', meta.frames, 'sec/frame', ((Date.now() - t0) / 1000 / meta.frames).toFixed(2), 'errors', errors);
for (const e of meta.events) console.log((e.t / 1000).toFixed(2), e.f ?? '', e.ev || e.tap || '', e.cam ? e.cam.join(',') : '', e.walk ?? '', e.cw ?? '');
await browser.close();
