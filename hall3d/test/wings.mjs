// More halls than one, in Chromium (software WebGL): a save with an east wing and a downstairs, the walk through the
// passage and down the stairs, the Map tab (see a hall, move a room into it, add a hall). Shots go to shots/wings.
//   node test/wings.mjs [--size 390x844]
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
const root = new URL('../../', import.meta.url).pathname, out = new URL('../shots/wings/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const url = `http://localhost:${server.address().port}/`;
let fails = 0;
const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) fails++; };

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
const here = () => page.evaluate(() => { const n = window.__hall.nav; return { area: n.plan.id, x: n.x, z: n.z, busy: !!n.walk }; });
const settle = async (ms = 15000) => { const t = Date.now(); await page.waitForTimeout(500); while (Date.now() - t < ms && (await here()).busy) await page.waitForTimeout(300); await page.waitForTimeout(400); };

await page.goto(url);
await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
const ids = await page.evaluate(async () => {
  const { EXHIBITS } = await import('/src/exhibits.js');
  const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
  s.xp = 2000; s.screen = 'gallery'; s.econ.coins = 1000;
  const rooms = EXHIBITS.filter(x => !x.first).slice(0, 8).map(x => x.id);
  for (const id of rooms) s.econ.open[id] = true;
  for (const x of EXHIBITS) if (x.first || rooms.includes(x.id)) (x.paintings || []).slice(0, 3).forEach((p, i) => {
    s.pt.done[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 90), avg: [97, 88, 74][i], pts: 10, at: now - i * 3600e3, n: 1 };
    s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true;
  });
  s.hall = s.hall || {}; s.hall.v3 = 9;
  s.hall.areas = { east: rooms.slice(2, 5) };                  // an east wing of three rooms; no downstairs yet
  localStorage.setItem('paintmix.v1', JSON.stringify(s));
  return rooms;
});
await page.reload();
await page.waitForSelector('[data-act="hall"]');
await page.click('[data-act="hall"]');
await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1', null, { timeout: 30000 });
await settle(9000);
let st = await page.evaluate(() => { const p = window.__hall.plan; return { halls: p.areas.map(a => a.id).sort().join(), main: p.wings.map(w => w.id), east: p.areas.find(a => a.id === 'east').wings.map(w => w.id), at: window.__hall.nav.plan.id }; });
check(st.halls === 'east,main' && st.east.join() === ids.slice(2, 5).join() && st.at === 'main', `a great hall and an east wing of three rooms (${st.east.join(' ')})`);
await page.screenshot({ path: out + `1-great-hall-${W}.png` });

// the passage: a room in the east wing is walked to, through it
const far = ids[3];
await page.evaluate(id => window.__hall.nav.toRoom(id), far);
await page.waitForTimeout(1600);
await page.screenshot({ path: out + `2-on-the-way-${W}.png` });
const mid = await here();
await settle(20000);
let h = await here();
check(h.area === 'east', `walking to a room in the east wing ends in the east wing (was in ${mid.area} on the way)`);
await page.screenshot({ path: out + `3-east-room-${W}.png` });
await page.evaluate(() => { const n = window.__hall.nav, m = n.midSpot(); n.goTo(m.x, m.z, { yaw: m.yaw }); });
await settle();
await page.screenshot({ path: out + `4-east-wing-${W}.png` });
// and back: the way to the great hall
await page.evaluate(() => { const n = window.__hall.nav; n.toLink(n.plan.entry); });
await page.waitForTimeout(2200);
await page.screenshot({ path: out + `5-passage-${W}.png` });
await settle(20000);
h = await here();
check(h.area === 'main', 'the way back ends in the great hall');

// Decorate, Map: the halls, a room moved, a downstairs added
await page.click('[data-act="cur"]');
await page.waitForSelector('.unl.cu');
await page.click('.cutab[data-v="spot"]');
await page.waitForSelector('.cuhalls');
await settle();
await page.screenshot({ path: out + `6-map-${W}.png` });
check(await page.$$eval('.cuhall', b => b.map(x => x.textContent.trim().replace(/\s+/g, ' ')).join(' | ')).then(t => /Great hall/.test(t) && /East wing/.test(t) && /\+ Downstairs/.test(t)), 'the map lists the great hall, the east wing, and a downstairs to add');
// two rooms of one hall still trade places for 40
{
  const rs = await page.$$eval('.cumaproom', b => b.map(x => x.dataset.v)), w0 = await page.evaluate(() => window.__hall.plan.wings.map(w => w.id).join());
  await page.click(`.cumaproom[data-v="${rs[0]}"]`); await page.waitForTimeout(300);
  await page.click(`.cumaproom[data-v="${rs[1]}"]`); await page.waitForSelector('.unl.ask');
  await page.click('[data-act="askyes"]'); await page.waitForTimeout(1200);
  const w1 = await page.evaluate(() => window.__hall.plan.wings.map(w => w.id).join()), sv = await save();
  check(w1 !== w0 && sv.econ.coins === 960 && sv.hall.areas.east.length === 3, `two rooms of the great hall swap for 40 (${w0} to ${w1})`);
}
const c0 = (await save()).econ.coins;
await page.click('.cuhall.add[data-v="down"]');
await page.waitForSelector('.unl.ask');
await page.screenshot({ path: out + `7-ask-${W}.png` });
await page.click('[data-act="askyes"]');
await page.waitForTimeout(800);
let s = await save();
check(Array.isArray(s.hall.areas.down) && s.econ.coins === c0 - 300, `a downstairs is bought for 300`);
// a room of the great hall goes downstairs: pick it on the map, tap Downstairs
await page.click('.cuhall[data-v="main"]'); await page.waitForTimeout(600);
const moved = await page.$eval('.cumaproom', b => b.dataset.v);
await page.click(`.cumaproom[data-v="${moved}"]`); await page.waitForTimeout(400);
await page.screenshot({ path: out + `8-picked-${W}.png` });
await page.click('.cuhall[data-v="down"]'); await page.waitForTimeout(800);
s = await save();
check(s.hall.areas.down.includes(moved) && s.econ.coins === c0 - 300, `${moved} moved downstairs, free`);
await settle(25000);
h = await here();
check(h.area === 'down', 'the view walks down to the lower hall');
await page.screenshot({ path: out + `9-map-down-${W}.png` });
await page.click('[data-act="curclose"], .unl.cu .x').catch(() => {});
await settle();
await page.screenshot({ path: out + `10-downstairs-${W}.png` });
await page.evaluate(() => { const n = window.__hall.nav; n.toLink(n.plan.entry); });
await page.waitForTimeout(2600);
await page.screenshot({ path: out + `11-stairs-${W}.png` });
await settle(20000);
check((await here()).area === 'main', 'the stairs lead back up to the great hall');
await page.screenshot({ path: out + `12-back-${W}.png` });
// how each way out of the great hall looks from its middle, and the lower hall from its door
for (const id of ['east', 'down']) {
  await page.evaluate(id => { const H = window.__hall, n = H.nav, v = H.plan.areas.find(a => a.id === id).via; n.goTo(-Math.sin(v.psi) * -1.5, -Math.cos(v.psi) * -1.5, { yaw: v.psi }); }, id);
  await settle();
  await page.screenshot({ path: out + `13-way-${id}-${W}.png` });
}
await page.evaluate(() => { const n = window.__hall.nav; n.cross(window.__hall.plan.areas.find(a => a.id === 'down'), () => n.toView()); });
await settle(25000);
await page.screenshot({ path: out + `14-lower-hall-${W}.png` });
check(!errors.length, 'no errors' + (errors.length ? ': ' + errors.slice(0, 4).join(' | ') : ''));
await browser.close(); server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
