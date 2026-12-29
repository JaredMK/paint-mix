// LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2 CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium \
//   node room.mjs <room|move|lobby> [outdir] [still scale]
// Take photographs of the game's museum canvas. The game builds every stage from
// the same furnished player's paintings. Decorate mode clears visitors while furnishing.
import fs from 'node:fs';
import { open } from '../rig.mjs';
import { at, PREFS, LAYOUT, dprOf, patchHall, EXHIBITS } from '../common.mjs';

const [series = 'room', out = '/tmp/ads/' + series, scale = series === 'lobby' ? '1.35' : '1.5'] = process.argv.slice(2);
if (!['room', 'move', 'lobby'].includes(series)) throw new Error('Choose room, move or lobby');
const moving = series === 'move', lobby = series === 'lobby';
// The WebGL canvas rounds down. A fraction of a pixel keeps the move at 1080 wide.
const L = LAYOUT.reels, dpr = moving ? 1080.1 / L.w : dprOf('reels', +scale);
const save = JSON.parse(fs.readFileSync(new URL('../saves/furnished.json', import.meta.url)));
save.screen = 'home';
const base = { open: ['first', 'ukiyoe'], spots: { north: 'ukiyoe' } };
const room = 'ukiyoe';
const order = ['wave', 'kaji', 'ejiri', 'fuji', 'amida', 'fire', 'maple', 'plum', 'cat', 'rain', 'storm', 'snow', 'glories'];
const stages = [];
function stage(count, decor = {}, visitors = false) {
  const done = Object.fromEntries(order.slice(0, count).map(name => ['uk-' + name, save.pt.done['uk-' + name]]));
  stages.push({ ...base, done, deco: { [room]: decor }, decoRoom: visitors ? null : room });
}
const bare = { wall: '#e6d8b8', floor: 'bleach' };
for (const n of [0, 1, 3, 5, 7, 13]) stage(n, bare);
const floor = { ...bare, floor: 'walnut' };
stage(13, floor);
const wall = { ...floor, wall: '#2a52b8', fin: 'stripe' };
stage(13, wall);
const chairs = { ...wall, at: { c0: 'fern', c1: 'palm', wl: 'plinths', wr: 'r_settee' } };
stage(13, chairs);
const rug = { ...chairs, rug: 'rug_persian' };
stage(13, rug);
const finale = { ...rug, ceiling: 'night', mood: 'warm', fixture: 'chandelier' };
stage(13, finale);
stage(13, finale, true);

if (lobby) {
  // Keep the camera just inside the entrance as new arches make the Lobby wider.
  stages.length = 0;
  const first = ['first', 'ukiyoe', 'vangogh', 'klimt', 'posters'];
  const ids = [...new Set([...first, ...save.hall.wings])];
  function entrance(n, finish = {}, centre = '') {
    const open = ids.slice(0, n);
    const done = {};
    for (const x of EXHIBITS) {
      if (!open.includes(x.id) || !first.includes(x.id)) continue;
      for (const p of x.paintings) done[p.id] = save.pt.done[p.id];
    }
    const hall = { ceiling: 'plaster', ...finish };
    const deco = { ...save.hall.deco, hall, ukiyoe: finale };
    const spots = { north: n === 1 ? 'first' : 'ukiyoe' };
    stages.push({ open, done, spots, deco, centre });
  }
  for (const n of [1, 2, 3, 5, 9, 13, 17, ids.length]) entrance(n);
  const marble = { wall: '#e6d8b8', fin: 'marble' };
  for (const centre of ['', 'fountain', 'gilded_orrery', 'crystal_obelisk']) entrance(ids.length, marble, centre);
}

fs.mkdirSync(out, { recursive: true });
const { browser, page, errors } = await open({
  width: L.w, height: L.h, dpr, save, time: at('11:12'), prefs: { ...PREFS, sfx: false },
  seed: 21, patch: patchHall(dpr),
  args: ['--enable-gpu', '--use-angle=gl-egl', '--disable-gpu-rasterization'],
});
try {
  await page.clock.runFor(1500);
  await page.evaluate(async lobby => {
    await document.fonts.ready;
    const { openHall } = await import('/src/hall3d.js');
    const { EXHIBITS } = await import('/src/exhibits.js');
    const { hallPicture } = await import('/src/hallpics.js');
    // Freeze the museum's walking loop for the stills. Keep the same supported
    // camera position between exposures using the game's navigation helper.
    let next = 0;
    const queue = new Map();
    window.requestAnimationFrame = cb => { queue.set(++next, cb); return next; };
    window.cancelAnimationFrame = id => queue.delete(id);
    window.tick = t => {
      const callbacks = [...queue.values()];
      queue.clear();
      for (const cb of callbacks) cb(t);
    };
    window.pose = options => {
      // The small, distant paintings load asynchronously into the sheet.
      window.pending = 0;
      const draw = async (...args) => {
        window.pending++;
        try { return await hallPicture(...args); }
        finally { window.pending--; }
      };
      openHall({ exhibits: EXHIBITS, draw, ...options });
      const { world, nav, plan } = __hall;
      if (lobby) {
        nav.jump(0, plan.R - 0.35, 0, 0.055);
        nav.update(0);
        return [plan.N, nav.z, plan.wings.length, plan.hallPeople.length];
      }
      const w = plan.wings.find(q => q.id === 'ukiyoe');
      nav.jump(0, -(w.r1 - 16.7), w.psi, -0.058);
      nav.update(0);
      return [w.L, nav.x, nav.z, w.r1 + nav.z, world.hiTex.size, w.people.length];
    };
  }, lobby);
  for (const i of moving ? [stages.length - 1] : stages.keys()) {
    const pos = await page.evaluate(options => pose(options), stages[i]);
    for (let j = 0; ; j++) {
      await page.clock.runFor(50);
      if (await page.evaluate(lobby => (!lobby || !window.pending) &&
        [...__hall.world.hiTex.values()].every(t => t.tex), lobby)) break;
      if (j >= 300) throw new Error('Museum paintings did not load at stage ' + i);
      await page.waitForTimeout(45);
    }
    if (moving) {
      const start = await page.evaluate(() => {
        const { nav, plan } = __hall;
        const start = performance.now();
        tick(start);
        const w = plan.wings.find(q => q.id === 'ukiyoe');
        nav.toItem(w.hero);
        return { start, sec: nav.walk.prof.T };
      });
      console.log(start);
      const path = [];
      // Expose a real walk at 100 fps, played at 60 fps in the ad.
      for (let f = 0; f < 300; f++) {
        if (f) await page.clock.runFor(10);
        const { camera, data } = await page.evaluate(([f, start]) => {
          const { world, nav } = __hall;
          if (f) tick(start + 10 * f);
          if (!f || !nav.walk) world.render();
          const camera = [nav.x, nav.z, nav.yaw, nav.pitch, !!nav.walk];
          const data = world.renderer.domElement.toDataURL('image/jpeg', 0.98).split(',')[1];
          return { camera, data };
        }, [f, start.start]);
        path.push(camera);
        fs.writeFileSync(out + '/f' + String(f).padStart(3, '0') + '.jpg', Buffer.from(data, 'base64'));
        if (f % 30 === 0) console.log(f, camera, errors);
      }
      fs.writeFileSync(out + '/meta.json', JSON.stringify({ camera: path, errors, fps: 100, duration: start.sec }));
      continue;
    }
    const data = await page.evaluate(() => {
      const { world } = __hall;
      world.render();
      return world.renderer.domElement.toDataURL('image/jpeg', 0.99).split(',')[1];
    });
    fs.writeFileSync(out + '/' + String(i).padStart(2, '0') + '.jpg', Buffer.from(data, 'base64'));
    console.log(i, pos, errors);
  }
} finally {
  await browser.close();
}
