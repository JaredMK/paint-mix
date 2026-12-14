// The 3D hall inside the game, in Chromium (software WebGL): a save with paintings finished in four rooms, the Gallery's
// hall banner, the walk in, a picture's card (Repaint goes to the painting), Back to the Gallery, and the flat hall where
// there is no WebGL. Serves the repo itself; shots go to hall3d/shots/game (not committed).
//   node test/game.mjs [--size 390x844] [--keep]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); }

const args = process.argv.slice(2), opt = { size: '390x844' };
for (let i = 0; i < args.length; i++) if (args[i].startsWith('--')) opt[args[i].slice(2)] = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true;
const [W, H] = opt.size.split('x').map(Number);
const root = new URL('../../', import.meta.url).pathname, out = new URL('../shots/game/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const url = `http://localhost:${server.address().port}/`;
const flags = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
let fails = 0;
const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) fails++; };

async function run(gl) {
  const browser = await chromium.launch({ args: gl ? flags : [...flags.slice(0, 0), '--disable-gpu', '--disable-webgl', '--disable-3d-apis'] });
  const page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url);
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  // the save: level 10, the first paintings all finished, and a few in three other rooms, at every frame's score
  await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
    s.xp = 2000; s.screen = 'gallery';
    const avgs = [97, 88, 74, 93, 61, 99, 86, 72];
    const take = { first: 8, ukiyoe: 5, impress: 4, masters: 3 };
    for (const x of EXHIBITS) (x.paintings || []).slice(0, take[x.id] || 0).forEach((p, i) => {
      const cols = p.colors.map((c, k) => c.c.map((v, j) => Math.max(0, Math.min(255, v + ((k * 7 + j * 13) % 41) - 20))));
      s.pt.done[p.id] = { cols, pcts: cols.map(() => avgs[i % 8]), avg: avgs[i % 8], pts: 10, at: now - i * 3600e3, n: 1 };
      s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true;
    });
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  });
  await page.reload();
  await page.waitForSelector('[data-act="hall"]');
  await page.click('[data-act="hall"]');
  if (!gl) {
    await page.waitForTimeout(600);
    check(await page.$('.hstrip') !== null && !(await page.$('#hall3d:not([hidden])')), 'no WebGL: the flat hall');
    check(!errors.length, 'no errors (flat)' + (errors.length ? ': ' + errors.join(' | ') : ''));
    await browser.close();
    return;
  }
  await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1', null, { timeout: 30000 });
  check(await page.evaluate(() => document.body.classList.contains('h3on')), '3D hall shown over the Gallery');
  check(await page.$('#app .h3chip .wchip') !== null, 'the wallet chip stays');
  await page.waitForTimeout(4000);
  await page.screenshot({ path: out + `1-hall-${W}.png` });
  const st = await page.evaluate(() => ({ items: window.__hall.plan.items.filter(i => i.d).length, wings: window.__hall.plan.wings.length }));
  check(st.items === 20 && st.wings >= 4, `plan: ${st.items} paintings hung, ${st.wings} rooms`);
  // the atlas holds the player's own colours: sample a painted picture's cell on the shared sheet
  const lit = await page.evaluate(() => {
    const w = window.__hall.world, t = w.M && w.M.paint && w.M.paint.map;
    const img = t && t.image; if (!img || !img.getContext) return -1;
    const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data;
    let n = 0; for (let i = 0; i < d.length; i += 4 * 97) if (!(d[i] === 0x3a && d[i + 1] === 0x33 && d[i + 2] === 0x2c)) n++;
    return n;
  });
  check(lit > 50, `the shared sheet has the pictures drawn on it (${lit} samples)`);
  // into the woodblock room, then a picture's card
  await page.evaluate(() => { const w = window.__hall.plan.wings.find(w => w.id === 'ukiyoe'); window.__hall.nav.toRoom(w.id); });
  await page.waitForTimeout(3500);
  await page.screenshot({ path: out + `2-room-${W}.png` });
  // a visitor in view: a tap on them puts a line over their head, a tap on the floor puts it away
  const spot = await page.evaluate(() => {
    const H = window.__hall, cv = document.querySelector('.h3view'), r = cv.getBoundingClientRect();
    for (const who of H.plan.people) {
      const c = H.world.camera; c.updateMatrixWorld();
      const v = { x: who.x, y: 1.1, z: who.z };
      const t = c.position.clone().set(v.x, v.y, v.z).project(c);
      if (t.z > 1 || Math.abs(t.x) > 0.8 || Math.abs(t.y) > 0.6) continue;
      const x = r.left + (t.x + 1) / 2 * r.width, y = r.top + (1 - t.y) / 2 * r.height;
      const pk = H.nav.pick(x, y, 16);
      if (pk && pk.kind === 'person' && pk.who === who) return { x, y };
    }
    return null;
  });
  check(!!spot, 'a visitor in view can be picked');
  if (spot) {
    await page.mouse.click(spot.x, spot.y);
    await page.waitForTimeout(400);
    const said = await page.evaluate(() => { const b = document.querySelector('.h3-bub'); return b && b.classList.contains('h3-on') ? b.textContent : ''; });
    check(said.length > 8, 'tapping a visitor shows what they say: ' + said);
    await page.screenshot({ path: out + `2b-visitor-${W}.png` });
    await page.mouse.click(spot.x, spot.y);
    await page.waitForTimeout(300);
    const said2 = await page.evaluate(() => document.querySelector('.h3-bub').textContent);
    check(said2 && said2 !== said, 'tapping them again gets a new line');
  }
  await page.click('.h3-cap .h3-arrow[aria-label="The next picture"]');
  await page.waitForTimeout(2500);
  await page.click('.h3-cap .h3-mid');
  await page.waitForSelector('.h3-quick.h3-on');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: out + `3-card-${W}.png` });
  const name = await page.textContent('.h3-quick h2');
  check(!!name, 'a picture\'s card: ' + name);
  // Look closer: the painting full screen over the hall; Escape puts it away and the card stays
  await page.click('.h3-quick .h3-look');
  await page.waitForSelector('.pv.on');
  await page.waitForTimeout(500);
  check(await page.evaluate(() => !!document.querySelector('.pv .pvsvg') && document.querySelector('.pvcap b').textContent.length > 0), 'Look closer opens the painting full screen');
  await page.mouse.move(W / 2, H / 2); await page.mouse.wheel(0, -600); await page.waitForTimeout(400);
  check(await page.evaluate(() => document.querySelector('.pv').classList.contains('zoomed')), 'it zooms in');
  await page.screenshot({ path: out + `3b-look-${W}.png` });
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  check(await page.evaluate(() => !document.querySelector('.pv') && document.querySelector('.h3-quick').classList.contains('h3-on')), 'Escape closes it, the card stays');
  const hasRepaint = await page.$('.h3-quick .h3-row .h3-btn:not(.h3-gold)');
  if (hasRepaint) {
    await hasRepaint.click();
    await page.waitForTimeout(500);
    check(await page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).screen === 'paint' && !document.body.classList.contains('h3on')), 'Repaint opens the painting, the hall hidden');
    await page.click('[data-act="ptback"], .back').catch(() => {});
    await page.waitForTimeout(400);
  }
  // back to the hall, then Back to the Gallery
  await page.evaluate(() => { location.hash = ''; });
  const s = await page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).screen);
  if (s !== 'gallery') { await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); s.screen = 'gallery'; s.pt.open = null; localStorage.setItem('paintmix.v1', JSON.stringify(s)); }); await page.reload(); }
  await page.waitForSelector('[data-act="hall"]');
  await page.click('[data-act="hall"]');
  await page.waitForFunction(() => document.body.classList.contains('h3on'));
  await page.waitForTimeout(2500);
  await page.click('.h3-top .h3-ib');           // Back: from a room to the hall, from the hall to the Gallery
  await page.waitForTimeout(1500);
  if (await page.evaluate(() => document.body.classList.contains('h3on'))) { await page.click('.h3-top .h3-ib'); await page.waitForTimeout(800); }
  check(await page.evaluate(() => !document.body.classList.contains('h3on') && !!document.querySelector('.galgrid')), 'Back leaves for the Gallery');
  check(!errors.length, 'no errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
}
await run(true);
await run(false);
server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
