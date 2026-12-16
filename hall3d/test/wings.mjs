// More halls than one, in Chromium (software WebGL): a save with an east wing, the walk through the passage, the Map tab
// (see a hall, add a wing, move a room into it by tap and by drag), a wing's own centrepiece and song, eight rooms a hall
// (an old save's extra rooms and its downstairs, the exhibit that needs a wing first). Shots go to shots/wings.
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
  s.hall.areas = { east: rooms.slice(2, 5) };                  // an east wing of three rooms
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

// Decorate, Map: the halls, a wing added, a room moved by tap and by drag
await page.click('[data-act="cur"]');
await page.waitForSelector('.unl.cu');
await page.click('.cutab[data-v="spot"]');
await page.waitForSelector('.cuhalls');
await settle();
await page.screenshot({ path: out + `6-map-${W}.png` });
check(await page.$$eval('.cuhall', b => b.map(x => x.textContent.trim()).join('|')) === 'Great hall|East wing', 'the chips are the halls that are theirs');
check(await page.$$eval('.cumapwing', b => b.map(x => x.dataset.v + (x.classList.contains('add') ? '+' : '')).sort().join()) === 'east,north+,south+,west+', 'the map shows the east wing and the three wings to add');
{
  const box = async sel => page.$eval(sel, e => { const r = e.getBoundingClientRect(), m = e.closest('.cumap').getBoundingClientRect(); return { x: (r.left + r.width / 2 - m.left) / m.width, y: (r.top + r.height / 2 - m.top) / m.height, in: r.left >= 0 && r.right <= innerWidth }; });
  const n = await box('.cumapwing[data-v="north"]'), e = await box('.cumapwing[data-v="east"]'), w = await box('.cumapwing[data-v="west"]'), so = await box('.cumapwing[data-v="south"]');
  check(n.y < 0.2 && Math.abs(n.x - 0.5) < 0.05 && e.x > 0.8 && w.x < 0.2 && so.y > 0.7 && n.in && e.in && w.in && so.in, 'north is at the top, east right, west left, south at the foot, all on screen');
}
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
await page.click('.cumapwing.add[data-v="north"]');
await page.waitForSelector('.unl.ask');
check(/Add a north wing\?/.test(await page.$eval('.unl.ask', e => e.textContent)), 'the card asks "Add a north wing?"');
await page.screenshot({ path: out + `7-ask-${W}.png` });
await page.click('[data-act="askyes"]');
await page.waitForTimeout(800);
let s = await save();
check(Array.isArray(s.hall.areas.north) && s.econ.coins === c0 - 300, `a north wing is bought for 300`);
// a room of the great hall goes to the north wing: pick it on the map, tap "North wing"
const moved = await page.$eval('.cumaproom', b => b.dataset.v);
await page.click(`.cumaproom[data-v="${moved}"]`); await page.waitForTimeout(400);
await page.screenshot({ path: out + `8-picked-${W}.png` });
check(await page.$$eval('.cumoveto', b => b.map(x => x.dataset.v).join()) === 'north,east', 'a room picked up can go to the north or the east wing');
await page.click('.cumoveto[data-v="north"]'); await page.waitForTimeout(800);
s = await save();
check(s.hall.areas.north.includes(moved) && s.econ.coins === c0 - 300, `${moved} moved to the north wing, free`);
await settle(25000);
h = await here();
check(h.area === 'north', 'the view walks to the north wing');
await page.screenshot({ path: out + `9-map-north-${W}.png` });
check(await page.$('.cumapdoor.back') !== null, "the wing's map has the door back to the great hall");
// by drag: a room of the great hall onto the east wing's door
await page.click('.cuhall[data-v="main"]'); await page.waitForTimeout(600);
{
  const id = await page.$eval('.cumaproom', b => b.dataset.v);
  const a = await page.$eval(`.cumaproom[data-v="${id}"]`, e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  const b = await page.$eval('.cumapwing[data-v="east"]', e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await page.mouse.move(a[0], a[1]); await page.mouse.down(); await page.mouse.move((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { steps: 6 }); await page.mouse.move(b[0], b[1], { steps: 6 });
  await page.screenshot({ path: out + `10-drag-${W}.png` });
  await page.mouse.up(); await page.waitForTimeout(800);
  s = await save();
  check(s.hall.areas.east.includes(id) && s.hall.areas.east.length === 4, `${id} dragged onto the east wing's door is in the east wing`);
  await settle(25000);
}
// a wing is done up like the great hall: its own centrepiece, its own song
await page.click('.cuchip[data-v="hall:north"]'); await page.waitForTimeout(500);
check(await page.$$eval('.cutab', b => b.map(x => x.dataset.v).join()) === 'decor,music,spot', 'the north wing has Decor, Music and Map');
await page.click('.cutab[data-v="decor"]'); await page.waitForTimeout(500);
await settle(25000);
{
  const c1 = (await save()).econ.coins;
  await page.click('[data-act="curput"]'); await page.waitForTimeout(700);
  await page.screenshot({ path: out + `11-wing-try-${W}.png` });
  await page.click('[data-act="curbuy"]'); await page.waitForTimeout(900);
  s = await save();
  check(!!(s.hall.centres && s.hall.centres.north) && !s.hall.centre && s.econ.coins < c1, `the north wing has its own centrepiece (${s.hall.centres && s.hall.centres.north})`);
  check(await page.evaluate(() => { const a = window.__hall.plan.areas.find(a => a.id === 'north'); return !!a.centre && !window.__hall.plan.centre; }), 'it stands in the north wing, not the great hall');
  await settle();
  await page.screenshot({ path: out + `12-wing-centre-${W}.png` });
}
await page.click('.cutab[data-v="music"]'); await page.waitForTimeout(400);
check(/Same as the great hall/.test(await page.$eval('.cubody', e => e.textContent)), "the wing's song is the great hall's until it has its own");
await page.screenshot({ path: out + `13-wing-music-${W}.png` });
await page.click('[data-act="curclose"]');
await settle();
await page.screenshot({ path: out + `14-north-wing-${W}.png` });
await page.evaluate(() => { const n = window.__hall.nav; n.toLink(n.plan.entry); });
await page.waitForTimeout(2600);
await page.screenshot({ path: out + `15-passage-back-${W}.png` });
await settle(20000);
check((await here()).area === 'main', 'the passage leads back to the great hall');
// Decorate opened in a wing opens on that wing
await page.evaluate(() => { const n = window.__hall.nav; n.cross(window.__hall.plan.areas.find(a => a.id === 'east'), () => n.toView()); });
await settle(25000);
await page.screenshot({ path: out + `16-east-hall-${W}.png` });
await page.click('[data-act="cur"]'); await page.waitForSelector('.unl.cu');
check(await page.$eval('.cuchip.on', e => e.dataset.v) === 'hall:east', 'Decorate, standing in the east wing, opens on the east wing');
await page.click('[data-act="curclose"]');
// how each way out of the great hall looks from its middle
await page.evaluate(() => { const n = window.__hall.nav; n.toLink(n.plan.entry); });
await settle(25000);
for (const id of ['north', 'east']) {
  await page.evaluate(id => { const H = window.__hall, n = H.nav, v = H.plan.areas.find(a => a.id === id).via; n.goTo(-Math.sin(v.psi) * -1.5, -Math.cos(v.psi) * -1.5, { yaw: v.psi }); }, id);
  await settle();
  await page.screenshot({ path: out + `17-way-${id}-${W}.png` });
}

// Eight rooms a hall. An old save: twelve rooms, two of them downstairs: the downstairs is the north wing, and the two
// rooms too many in the great hall join it.
const all = await page.evaluate(async () => {
  const { EXHIBITS } = await import('/src/exhibits.js');
  const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
  const rooms = EXHIBITS.filter(x => !x.first).slice(0, 12).map(x => x.id);
  for (const id of rooms) s.econ.open[id] = true;
  for (const x of EXHIBITS) if (rooms.includes(x.id)) (x.paintings || []).slice(0, 1).forEach(p => { s.pt.done[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 90), avg: 90, pts: 10, at: now, n: 1 }; s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true; });
  s.hall.wings = []; s.hall.centres = {}; s.hall.areas = { down: rooms.slice(0, 2) }; s.screen = 'gallery'; s.econ.coins = 1000;
  localStorage.setItem('paintmix.v1', JSON.stringify(s));
  return { rooms, n: EXHIBITS.length };
});
await page.reload();
await page.waitForSelector('[data-act="hall"]');
s = await save();
{
  const A = s.hall.areas, inWing = Object.values(A).flat(), open = all.rooms.length + 1;
  check(!('down' in A) && A.north && A.north.length <= 8 && all.rooms.slice(0, 2).every(id => A.north.includes(id)) && open - inWing.length === 8, `an old save: the downstairs is the north wing, and the great hall keeps eight (north ${A.north && A.north.length})`);
}
// every hall full: the next exhibit asks for a wing first
if (all.n > 13) {
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); const ids = Object.keys(s.econ.open).filter(k => s.econ.open[k]); for (const id of ids.slice(7)) delete s.econ.open[id]; s.hall.areas = {}; s.hall.wings = []; localStorage.setItem('paintmix.v1', JSON.stringify(s)); });
  await page.reload();
  await page.waitForSelector('.xcard.locked');
  const openN = await page.$$eval('.xcard:not(.locked)', b => b.length);
  await page.click('.xcard.locked'); await page.waitForSelector('.unl.buy'); await page.waitForTimeout(700);
  await page.screenshot({ path: out + `18-full-${W}.png` });
  check(await page.$('.unl.buy [data-act="wingfirst"]') !== null && await page.$('.unl.buy [data-act="buyx"]') === null, `with eight rooms and no wing (${openN} open with the first paintings), the next exhibit asks for a wing first`);
  await page.click('[data-act="wingfirst"]');
  await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1', null, { timeout: 30000 });
  await page.waitForSelector('.unl.cu.t-spot .cumapwing.add');
  await settle(12000);
  await page.screenshot({ path: out + `19-add-first-${W}.png` });
  check(true, 'it opens the map, where a wing is added');
}
check(!errors.length, 'no errors' + (errors.length ? ': ' + errors.slice(0, 4).join(' | ') : ''));
await browser.close(); server.close();
process.exit(fails ? 1 : 0);
