// The in-game “Hang it” walk to The Great Wave, from a staged furnished save.
// For software GL on Linux set LIBGL_ALWAYS_SOFTWARE=1 and LP_NUM_THREADS=2.
// node wall/walk.mjs <reels|store> <output directory> [scout]
import { open } from '../rig.mjs';
import { arm, audioNow, dumpAudio } from '../vt.mjs';
import { at, PREFS, LAYOUT, dprOf, patchHall } from '../common.mjs';
import fs from 'node:fs';

const [name = 'reels', out = '/tmp/pp-wall/' + name, mode] = process.argv.slice(2);
const L = LAYOUT[name], now = at('10:52'), scout = mode === 'scout', dpr = scout ? 0.65 : dprOf(name);
const fps = scout ? 4 : name === 'reels' ? 60 : 30;
const s = JSON.parse(fs.readFileSync(new URL('../saves/furnished.json', import.meta.url), 'utf8'));
// Place the exhibit in the Lobby's north arch, with nothing in the center.
// The game's normal route now runs straight from the door to the picture.
const id = 'uk-wave';
Object.assign(s, { screen: 'done', xp: 409, rounds: 412, round: null, daily: null, dailyLog: {} });
Object.assign(s.econ, { coins: 1300, graceUntil: null, graceSeen: null, b: 7, at: now });
s.pt.last = { id, ...s.pt.done[id], first: true };
s.pt.open = id;
s.pt.room = 'ukiyoe';
delete s.hall.hung[id];
delete s.hall.areas.north;
delete s.hall.centres.north;
s.hall.spots.north = 'ukiyoe';
s.hall.centre = '';
// The plaster ceiling avoids flicker on Mesa.
s.hall.deco.hall.ceiling = 'plaster';

fs.mkdirSync(out, { recursive: true });
const { browser, page, errors } = await open({
  width: L.w, height: L.h, dpr, save: s, time: now, prefs: PREFS, seed: 21,
  audio: true, maxSec: 16, patch: patchHall(dpr),
  args: ['--enable-gpu', '--use-angle=gl-egl', '--disable-gpu-rasterization'],
});
await page.clock.runFor(1500);
await page.evaluate(() => document.fonts.ready.then(() => 1));
await arm(page, { hotspot: false });
await page.click('[data-act=hang]');
await page.clock.runFor(1200);
// One requestAnimationFrame batch per 1/60 s. Playwright handles other timers
// on the surrounding pair of integer milliseconds.
await page.evaluate(() => {
  const queue = new Map();
  let next = 1;
  window.requestAnimationFrame = cb => { queue.set(++next, cb); return next; };
  window.cancelAnimationFrame = id => queue.delete(id);
  window.tick = t => {
    const callbacks = Array.from(queue.values());
    queue.clear();
    for (const f of callbacks) f(t);
  };
});
await page.evaluate(() => document.querySelector('[data-act=hanggo]').click());
await page.clock.runFor(350);
await page.waitForFunction(() => !!window.__hall?.nav?.walk, null, { polling: 100 });
console.log(await page.evaluate(() => {
  const { nav, world } = __hall, gl = world.renderer.getContext();
  window.draw = world.render.bind(world);
  // Release the pointer over the museum to wake the game's sound.
  world.renderer.domElement.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
  return [nav.walk.prof, world.renderer.domElement.width,
    gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)];
}));
// Allow the game to finish loading the paintings before the first frame.
for (let n = 0; n < 100; n++) {
  await page.waitForTimeout(100);
  await page.clock.runFor(50);
  if (await page.evaluate(() => [...__hall.world.hiTex.values()].every(t => t.tex))) break;
}
await page.evaluate(() => __audioAdvance(1500));
const base = await page.evaluate(() => performance.now()), start = Date.now();
const meta = { fps, ms: 7000, frames: 7 * fps, camera: [], a0: await audioNow(page), errors };
for (let i = 0; i < 420; i++) {
  const t = 1000 * i / 60, show = i % (60 / fps) === 0;
  if (i) await page.clock.runFor(Math.round(t) - Math.round(1000 * (i - 1) / 60));
  const frame = await page.evaluate(([t, show]) => {
    const { world, nav } = __hall;
    // At 30 fps, still simulate each 60 Hz frame, skipping alternate draws only.
    world.render = show ? draw : () => {};
    __sync(t);
    tick(t);
    return [nav.x, nav.z, nav.yaw, nav.pitch, !!nav.walk];
  }, [base + t, show]);
  if (show) {
    meta.camera.push(frame);
    const data = await page.screenshot({type: 'jpeg', quality: 97, timeout: 120000});
    fs.writeFileSync(out + '/f' + String(i * fps / 60).padStart(5, '0') + '.jpg', data);
    if (i % 30 === 0) console.log(i, frame[1].toFixed(3), Date.now() - start);
  }
  await page.evaluate(() => __audioAdvance(1000 / 60));
}
meta.a1 = await audioNow(page);
meta.audio = await dumpAudio(page, out, meta);
fs.writeFileSync(out + '/meta.json', JSON.stringify(meta, null, 1));
console.log(meta.audio, errors);
await browser.close();
