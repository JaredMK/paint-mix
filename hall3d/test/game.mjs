// The 3D hall inside the game, in Chromium (software WebGL): a save with paintings finished in four rooms, the Gallery's
// hall banner, the walk in, a picture's card (Repaint goes to the painting), Back to the Gallery, and the flat hall where
// there is no WebGL. Serves the repo itself; shots go to hall3d/shots/game (not committed).
//   node test/game.mjs [--size 390x844] [--keep]
import { seedOnReload } from './fixture.mjs';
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
  await page.route('https://firestore.googleapis.com/**', route => route.fulfill({ json: { fields: {} } }));
  await seedOnReload(page);
  await page.goto(url);
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  // the save: level 10, the first paintings all finished, and a few in three other rooms, at every frame's score
  await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
    s.xp = 2000; s.screen = 'gallery'; s.econ.open = { ukiyoe: true, impress: true, masters: true };
    const avgs = [97, 88, 74, 93, 61, 99, 86, 72];
    const take = { first: 8, ukiyoe: 5, impress: 4, masters: 3 };
    for (const x of EXHIBITS) (x.paintings || []).slice(0, take[x.id] || 0).forEach((p, i) => {
      const cols = p.colors.map((c, k) => c.c.map((v, j) => Math.max(0, Math.min(255, v + ((k * 7 + j * 13) % 41) - 20))));
      s.pt.done[p.id] = { cols, pcts: cols.map(() => avgs[i % 8]), avg: avgs[i % 8], pts: 10, at: now - i * 3600e3, n: 1 };
      s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true;
    });
    sessionStorage.setItem('museum-fixture', JSON.stringify(s));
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
  // the atlas holds the player's own colors: sample a painted picture's cell on the shared sheet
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
  await page.waitForFunction(() => !window.__hall.nav.walk);
  await page.screenshot({ path: out + `2-room-${W}.png` });
  // a visitor in view: a tap on them puts a line over their head, a tap on the floor puts it away
  const spot = await page.evaluate(() => {
    const H = window.__hall, cv = document.querySelector('.h3view'), r = cv.getBoundingClientRect();
    for (const who of H.plan.people) {
      if (who.guest) continue;   // guest taps open the book, not a chat bubble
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
  if (s !== 'gallery') { await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); s.screen = 'gallery'; s.pt.open = null; sessionStorage.setItem('museum-fixture', JSON.stringify(s)); }); await page.reload(); }
  await page.waitForSelector('[data-act="hall"]');
  await page.click('[data-act="hall"]');
  await page.waitForFunction(() => document.body.classList.contains('h3on'));
  // Any deliberate interaction skips the outside approach; wait before tapping the visitor chip.
  await page.waitForFunction(() => window.__hall?.nav && !window.__hall.nav.walk, null, { timeout: 30000 });
  // the top: Back on the bar with the level, drops and Settings; at the foot the gold bar, and under it Exhibits and Decorate in the same gold
  const lay = await page.evaluate(() => { const r = q => { const e = document.querySelector(q); return e ? e.getBoundingClientRect() : null; }, bg = q => getComputedStyle(document.querySelector(q)).backgroundColor;
    return { back: r('.h3-top .h3-leave'), place: r('.h3-place'), deco: r('.h3chip .decobtn'), gear: r('.h3chip .tgear'), wal: r('.h3chip .h3top'), pbg: bg('.h3-place'), dbg: bg('.h3chip .decobtn'), leave: !!document.querySelector('.h3chip [data-act="gallery"]') }; });
  check(lay.gear && Math.abs(lay.gear.top - lay.back.top) < 6 && lay.place.top >= lay.back.bottom + 4 && Math.abs(lay.place.top - lay.deco.top) < 6 && lay.place.right < lay.deco.left - 4, `Settings on the top bar; Exhibits and Decorate share a row (${Math.round(lay.place.top)} ${Math.round(lay.deco.top)})`);
  check(lay.pbg === lay.dbg && !lay.leave, `Exhibits and Decorate are the same gold (${lay.pbg}); no second way out`);
  const foot = await page.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), c = r('.h3-cap'), p = r('.h3-place'), d = r('.h3chip .decobtn');
    return { under: p.top >= c.bottom + 4 && d.top >= c.bottom + 4, low: innerHeight - p.bottom < 40, ends: Math.abs(p.left - c.left) < 3 && Math.abs(d.right - c.right) < 3, cbg: getComputedStyle(document.querySelector('.h3-cap')).backgroundColor,
      name: document.querySelector('.h3-place').innerText.trim(), pads: document.querySelectorAll('.h3-pad').length, sub: document.querySelectorAll('.h3-cap small').length }; });
  check(foot.under && foot.low && foot.ends && foot.cbg === lay.pbg, `Exhibits and Decorate sit under the bar at the foot, and the bar is the same gold (${foot.cbg})`);
  check(foot.name === 'Exhibits' && foot.pads === 0 && foot.sub === 0, `the button reads Exhibits; no Step back, Rooms or Turn around; no second line on the bar (${foot.name})`);
  // Paint more sits under the arrow, level with Share and clear of it; the counter is beside the arrow
  const pm = await page.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), b = r('.h3-paint'), s = r('.h3chip .mshbtn'), v = r('.h3-vis'), k = r('.h3-leave'), t = r('.h3chip .h3top');
    return { t: document.querySelector('.h3-paint').innerText.trim(), row: Math.abs(b.top - s.top), gap: s.left - b.right, under: b.top - k.bottom, vis: v.left - k.right, chip: t.left - v.right }; });
  check(pm.t === 'Paint more' && pm.row < 4 && pm.gap > 8 && pm.under >= 4 && pm.vis >= 4 && pm.chip >= 4, `Paint more under the arrow, nothing overlaps (${JSON.stringify(pm)})`);
  // the visitor counter beside the arrow: the people walking the museum now
  const vis = await page.evaluate(() => { const e = document.querySelector('.h3-vis'), r = e.getBoundingClientRect(), b = document.querySelector('.h3-leave').getBoundingClientRect(); return { t: e.textContent, n: window.__hall.plan.people.length, top: r.top, under: b.top, right: r.right, w: innerWidth }; });
  check(vis.n > 0 && vis.t === vis.n + 'visitors' && vis.top >= vis.under && vis.right < vis.w, `the counter shows the visitors in the museum (${vis.n})`);
  // tapped, the counter explains visitors in a short card; a second tap puts it away
  await page.click('.h3-vis'); await page.waitForTimeout(300);
  const vc = await page.evaluate(() => { const c = document.querySelector('.h3-visinfo'), r = c.getBoundingClientRect(); return { on: c.classList.contains('h3-on'), t: c.textContent, in: r.left >= 0 && r.right <= innerWidth && r.bottom < innerHeight / 2 }; });
  check(vc.on && /10 visitors leave you a paint drop/.test(vc.t) && /24 hours/.test(vc.t) && /decorated rooms bring more/.test(vc.t) && vc.in, 'tapping the counter explains visitors: ' + vc.t);
  await page.screenshot({ path: out + `1b-visitors-${W}.png` });
  await page.click('.h3-vis'); await page.waitForTimeout(300);
  check(await page.evaluate(() => !document.querySelector('.h3-visinfo').classList.contains('h3-on')), 'a second tap puts the card away');
  // A fresh visit walks from outside to the middle of the hall.
  const mid = () => page.evaluate(() => { const n = window.__hall.nav, m = n.midSpot(); return { d: Math.hypot(n.x - m.x, n.z - m.z), approach: !!n.walk?.approach }; });
  await page.waitForFunction(() => !window.__hall.nav.walk, null, { timeout: 30000 });
  let m1 = await mid();
  check(m1.d < 0.4, `walked in to the middle of the hall (${m1.d.toFixed(2)} off)`);
  await page.evaluate(() => window.__hall.nav.toRoom('ukiyoe')); await page.waitForTimeout(3500);
  check(await page.evaluate(() => (b => b.getAttribute('aria-label') === 'Leave museum' && b.innerText.trim() === '' && b.offsetWidth <= 48)(document.querySelector('.h3-top .h3-leave'))), 'the way out is a small arrow');
  await page.click('.h3-top .h3-leave');           // Leave museum: a walk out to the doors, also from inside a room
  await page.waitForTimeout(500);
  check(await page.evaluate(() => document.body.classList.contains('h3on') && !!window.__hall.nav.walk), 'Leave museum walks to the exit first');
  await page.waitForFunction(() => !document.body.classList.contains('h3on'), null, { timeout: 20000 });
  await page.waitForTimeout(300);
  check(await page.evaluate(() => !!document.querySelector('.galgrid')), 'and then leaves for the Gallery from inside a room');
  await page.click('[data-act="hall"]');
  await page.waitForFunction(() => document.body.classList.contains('h3on'));
  m1 = await mid();
  check(m1.approach, 'a fresh visit from the Gallery starts outside again');
  await page.screenshot({ path: out + `game-enter-${W}.png` });
  await page.waitForFunction(() => !window.__hall.nav.walk);
  m1 = await mid();
  check(m1.d < 0.4, `and walked in to the middle again (${m1.d.toFixed(2)} off)`);
  await page.screenshot({ path: out + `game-top-${W}.png` });
  // a far room is walked to the whole way, never jumped: from the end of one room to the last picture of another
  const far = await page.evaluate(() => {
    const n = window.__hall.nav, p = window.__hall.plan, ws = p.wings.filter(w => w.items.length);
    let a = ws[0], b = ws[1], best = 0;
    for (const u of ws) for (const v of ws) { const d = Math.hypot(u.enter.x - v.enter.x, u.enter.z - v.enter.z); if (d > best) { best = d; a = u; b = v; } }
    const ia = a.items[a.items.length - 1], ib = b.items[b.items.length - 1];
    n.toItem(ia); for (let i = 0; i < 900 && n.walk; i++) n.update(1 / 60);
    const x0 = n.x, z0 = n.z;
    let fades = 0; const say = n.say; n.say = function (k, v) { if (k === 'fade' && v) fades++; return say.apply(this, arguments); };
    n.toItem(ib);
    const len = n.walk ? n.walk.path.len : 0;
    let big = 0, t = 0, turn = 0, px = n.x, pz = n.z, py = n.yaw;
    for (; t < 1200 && n.walk; t++) {
      n.update(1 / 60);
      big = Math.max(big, Math.hypot(n.x - px, n.z - pz)); turn = Math.max(turn, Math.abs(Math.atan2(Math.sin(n.yaw - py), Math.cos(n.yaw - py))));
      px = n.x; pz = n.z; py = n.yaw;
    }
    n.say = say;
    return { len, secs: t / 60, big, turn, fades, gone: Math.hypot(n.x - x0, n.z - z0) };
  });
  check(far.len > 25 && far.fades === 0 && far.big < 0.45 && far.turn < 0.06 && far.secs < 6.5 && far.gone > 5, `a far room is walked to, not jumped (${far.len.toFixed(0)} m in ${far.secs.toFixed(1)} s, ${far.big.toFixed(2)} m and ${(far.turn * 57.3).toFixed(1)}° a frame at most, ${far.fades} fades)`);
  // Coming soon: the list of exhibits, and Back from it returns to the hall where you stood
  const whereAt = () => page.evaluate(() => { const n = window.__hall.nav; return [n.x, n.z]; });
  const scr = () => page.evaluate(() => ({ cls: document.querySelector('#app .scr').className, back: document.querySelector('#app .back').dataset.act, on: document.body.classList.contains('h3on') }));
  const s0 = await whereAt();
  await page.evaluate(() => window.__hall.nav.act({ kind: 'soon' }));
  await page.waitForTimeout(600);
  let g = await scr();
  check(/\bgal\b/.test(g.cls) && !/\broom\b/.test(g.cls) && !g.on && g.back === 'tohall', `Coming soon opens the list of exhibits (${g.cls}, back: ${g.back})`);
  await page.click('#app .back'); await page.waitForTimeout(900);
  g = await scr(); let s1 = await whereAt();
  check(g.on && Math.hypot(s1[0] - s0[0], s1[1] - s0[1]) < 0.1, 'Back from the list returns to the hall, where you stood');
  // an empty frame's page: Back returns to the hall too
  await page.evaluate(() => { const h = window.__hall; h.ui.openQuick(h.plan.items.find(i => !i.d)); });
  await page.waitForTimeout(600);
  g = await scr();
  check(/\broom\b/.test(g.cls) && g.back === 'tohall', `an empty frame opens its exhibit's paintings (back: ${g.back})`);
  await page.click('#app .back'); await page.waitForTimeout(900);
  g = await scr(); s1 = await whereAt();
  check(g.on && Math.hypot(s1[0] - s0[0], s1[1] - s0[1]) < 0.1, 'Back from an empty frame\'s page returns to the hall, where you stood');
  // the door: walked to, the two doors swing open, then out to the Gallery (whose Back is the usual one)
  const door = await page.evaluate(() => new Promise(done => {
    const h = window.__hall, n = h.nav, p = h.plan, t0 = performance.now(), x0 = n.x, z0 = n.z;
    let swung = 0, walked = 0, lockedAt = -1;
    n.act({ kind: 'door' });
    const tick = () => {
      const m = (h.world.byZone.get('door:L') || [])[0];
      if (m) swung = Math.max(swung, Math.abs(Math.atan2(m.matrix.elements[8], m.matrix.elements[0])));
      walked = Math.max(walked, Math.hypot(n.x - x0, n.z - z0));
      if (n.locked && lockedAt < 0) lockedAt = Math.hypot(n.x - p.start.x, n.z - p.start.z);
      if (!document.body.classList.contains('h3on') || performance.now() - t0 > 15000) done({ swung, walked, lockedAt, out: !document.body.classList.contains('h3on'), secs: (performance.now() - t0) / 1000 });
      else requestAnimationFrame(tick);
    };
    tick();
  }));
  g = await scr();
  check(door.out && door.walked > 5 && door.swung > 0.9 && door.lockedAt >= 0 && door.lockedAt < 3 && /\bgal\b/.test(g.cls) && g.back === 'home', `the door: walked there (${door.walked.toFixed(0)} m), the doors swing open (${(door.swung * 57.3).toFixed(0)}°), then the Gallery (${door.secs.toFixed(1)} s, back: ${g.back})`);
  await page.click('[data-act="hall"]');
  await page.waitForFunction(() => document.body.classList.contains('h3on'));
  // A fresh entry opens the doors while approaching; inspect them after the actual walk.
  await page.waitForFunction(() => !window.__hall.nav.walk, null, { timeout: 30000 });
  const shut = await page.evaluate(() => { const h = window.__hall, m = (h.world.byZone.get('door:L') || [])[0]; return { a: Math.abs(m.matrix.elements[8]), locked: h.nav.locked, veil: document.querySelector('.h3-veil').className }; });
  check(shut.a < 1e-6 && !shut.locked && !/h3-(on|day)/.test(shut.veil), 'back in the hall the doors are shut again and you can move');
  await page.click('.h3-top .h3-leave'); await page.waitForTimeout(400);
  await page.click('.h3-top .h3-leave'); await page.waitForTimeout(900);
  check(await page.evaluate(() => !document.body.classList.contains('h3on') && !!document.querySelector('.galgrid')), 'a second press on the way leaves at once');
  // Paint more: straight to an unfinished painting
  const paint = async () => {
    await page.click('[data-act="hall"]'); await page.waitForFunction(() => document.body.classList.contains('h3on'));
    await page.click('.h3-paint'); await page.waitForFunction(() => !document.body.classList.contains('h3on'), null, { timeout: 5000 });
    return page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); return { screen: s.screen, id: s.pt.open, done: !!s.pt.done[s.pt.open] }; });
  };
  const n1 = await paint();
  check(n1.screen === 'paint' && n1.id && !n1.done, `Paint more opens an unfinished painting (${n1.id})`);
  check(!errors.length, 'no errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
}
await run(true);
await run(false);
server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
