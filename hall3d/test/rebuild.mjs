// The museum rebuilt in part is the museum built from nothing: after each kind of change, every shape and every letter is
// the same, and only the room that changed is made again. Then the pictures: at the second visit they come from the copies
// kept on the phone, not drawn again. Drawing is switched off (software WebGL is slow, and nothing here looks at the screen).
//   node hall3d/test/rebuild.mjs
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const browser = await chromium.launch(), errors = [];
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
page.on('pageerror', e => errors.push(e.message));
const asked = [];
await page.route('**/*', route => {
  const u = new URL(route.request().url());
  if (u.origin !== 'https://palette.test') return route.abort();
  asked.push(u.pathname);
  return route.fulfill({ path: fileURLToPath(new URL('../..' + (u.pathname === '/' ? '/index.html' : u.pathname), import.meta.url)) });
});
await page.goto('https://palette.test/');
await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
const save = await page.evaluate(async () => {
  const { EXHIBITS } = await import('/src/exhibits.js'), s = JSON.parse(localStorage.getItem('paintmix.v1'));
  s.xp = 900; s.rounds = 100; s.screen = 'hall'; s.pt.tour = 'done'; s.econ.free = 1;
  for (const x of EXHIBITS.slice(0, 6)) {
    if (!x.first) s.econ.open[x.id] = true;
    x.paintings.slice(0, 5).forEach((p, i) => { s.pt.done[p.id] = { avg: 75 + 5 * i, pts: 9, cols: p.colors.map(c => c.c), at: 1 + i }; });
  }
  return s;
});
await page.addInitScript(s => {
  if (!sessionStorage.getItem('seeded')) { localStorage.setItem('paintmix.v1', JSON.stringify(s)); sessionStorage.setItem('seeded', '1'); }
  for (const k of ['drawElements', 'drawArrays']) WebGL2RenderingContext.prototype[k] = function () {};
}, save);
const open = async () => {
  asked.length = 0;
  await page.reload();
  await page.waitForFunction(() => window.__hall?.world?.built, null, { timeout: 60000 });
  // every picture is on the sheet: none of its cells still shows the bare color
  await page.waitForFunction(() => {
    const { atlasInfo, M } = window.__hall.world, cv = M.paint.map.image, x = cv.getContext('2d');
    return Object.values(atlasInfo.rects).every(([a, b, c, d]) => {
      const px = x.getImageData(Math.round((a + c) / 2 * cv.width), Math.round((b + d) / 2 * cv.height), 3, 3).data;
      return px.some((v, i) => i % 4 !== 3 && Math.abs(v - [0x3a, 0x33, 0x2c][i % 4]) > 2);
    });
  }, null, { timeout: 60000 });
};

await open();
const drawn = asked.filter(p => /\/art\/.*-p\.jpg/.test(p)).length;
const steps = await page.evaluate(() => {
  const { world, plan } = window.__hall, out = [], areas = plan.areas, w = areas[0].wings[1], other = areas[0].wings[2];
  world.visitors.update = () => {};
  const shapes = () => {
    const o = [];
    for (const [zone, list] of world.byZone) for (const m of list) {
      if (m.userData.twin || !m.userData.bucket) continue;
      let h = 0;
      for (const { array } of [...Object.values(m.geometry.attributes), m.geometry.index]) for (const v of array) h = (Math.imul(h, 31) + Math.round(v * 8192)) | 0;
      o.push(`${zone}/${m.userData.bucket}/${h}`);
    }
    return o.sort().join('\n');
  };
  const letters = () => Object.values(world.sheets).map(s => s.c.toDataURL()).join();
  const labels = () => JSON.stringify(plan.all.items.map(it => it.label));
  const look = () => [shapes(), letters(), labels()];
  const check = name => {
    const before = world.rooms.get(other.id);
    for (const it of plan.all.items) it.label = undefined;
    world.build(plan);
    const part = look(), kept = world.rooms.get(other.id) === before;
    for (const r of world.rooms.values()) for (const [, g] of r.shapes) g.dispose();
    world.rooms = new Map(); world.reletter();
    world.build(plan);
    const all = look();
    out.push({ name, kept, same: part.map((v, i) => v === all[i]) });
  };
  const deco = id => { for (const a of areas) a.deco = id; };
  check('nothing changed');
  deco(w.id); check('Decorate opened'); check('and built again');
  deco(null); check('Decorate closed');
  w.color = '#884422'; check('a wall painted');
  w.fin = 'panel'; w.mood = 'warm'; w.fixture = 'sconces'; check('a finish and lights');
  w.items[0].p = { ...w.items[0].p, name: 'Another name' }; check('a new label');
  return out;
});
for (const { name, same, kept } of steps) {
  assert.deepEqual(same, [true, true, true], `${name}: shapes, letters, labels`);
  assert(kept, `${name}: the other rooms are kept`);
}
await page.waitForTimeout(8000);     // the copies are written one at a time once the drawing has stopped
await open();
const again = asked.filter(p => /\/art\/.*-p\.jpg/.test(p)).length;
assert(drawn >= 25, `${drawn} drawn at first`);
assert(again <= drawn / 3, `${again} of ${drawn} drawn again`);      // those near the eye are drawn large, afresh
assert.deepEqual(errors, []);
await browser.close();
console.log(`Museum rebuilds: ${steps.length} changes match a build from nothing. Pictures: ${drawn} drawn at first, ${again} the next time.`);
