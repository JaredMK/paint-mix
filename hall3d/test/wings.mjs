// More halls than one, in Chromium (software WebGL): a save with an east wing, the walk through the passage, Arrange exhibits
// (see a hall, add a wing, move a room into it by tap and by drag), a wing's own centrepiece and song,
// an old save's downstairs, and opening exhibits past eight without buying a wing. Shots go to shots/wings.
//   node test/wings.mjs [--size 390x844] [--last-room | --uncapped]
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
const page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block', reducedMotion: opt.uncapped ? 'reduce' : 'no-preference' });
// Apply fixtures after the previous document's visibility-change save has run.
await page.addInitScript(() => {
  const fixture = localStorage.getItem('wings-test-fixture');
  if (!fixture) return;
  localStorage.setItem('paintmix.v1', fixture);
  localStorage.removeItem('wings-test-fixture');
});
// Every word drawn on a canvas, so a test can tell which signs the museum has.
await page.addInitScript(() => {
  const drawn = window.__drawn = new Set(), P = CanvasRenderingContext2D.prototype, fill = P.fillText;
  P.fillText = function (text, ...at) { drawn.add(String(text)); return fill.call(this, text, ...at); };
});
// Use the game's default remote settings and keep browser-fixture events out of Firestore.
await page.route('https://firestore.googleapis.com/**', route => route.fulfill({ json: { fields: {} } }));
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
const here = () => page.evaluate(() => { const n = window.__hall.nav; return { area: n.plan.id, x: n.x, z: n.z, busy: !!n.walk }; });
const settle = async (ms = 15000) => { const t = Date.now(); await page.waitForTimeout(500); while (Date.now() - t < ms && (await here()).busy) await page.waitForTimeout(300); await page.waitForTimeout(400); };

await page.goto(url);
await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
async function uncappedRooms() {
  // An old save: the downstairs becomes the north wing and existing exhibits stay in their halls.
  const all = await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
    s.xp = 2000; s.pt.mig.buy = true; s.pt.tour = 'done'; s.econ.open = {};
    const rooms = EXHIBITS.filter(x => !x.first).slice(0, 12).map(x => x.id);
    for (const id of rooms) s.econ.open[id] = true;
    for (const x of EXHIBITS) if (x.first || rooms.includes(x.id)) (x.paintings || []).slice(0, 3).forEach(p => { s.pt.done[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 90), avg: 90, pts: 10, at: now, n: 1 }; s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true; if (x.first) s.hall.hung[p.id] = true; });
    s.hall.wings = []; s.hall.centres = {}; s.hall.areas = { down: rooms.slice(0, 2) }; s.screen = 'gallery'; s.econ.coins = 1000;
    localStorage.setItem('wings-test-fixture', JSON.stringify(s));
    return rooms;
  });
  await page.reload();
  await page.waitForSelector('[data-act="hall"]');
  {
    const { hall: { areas: A } } = await save();
    check(Object.keys(A).join() === 'north' && A.north.join() === all.slice(0, 2).join() && all.length - A.north.length + 1 > 8, 'an old save keeps the downstairs exhibits in North wing and the other exhibits in the Great Hall');
  }
  // Start with eight exhibits and no wings. Buying a ninth charges only the exhibit price and places it in the Great Hall.
  await page.evaluate(async keep => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    s.econ.open = Object.fromEntries(keep.map(id => [id, true]));
    s.hall.areas = {}; s.hall.wings = [];
    for (const exhibit of EXHIBITS) if (!exhibit.first && !keep.includes(exhibit.id)) {
      for (const painting of exhibit.paintings) delete s.pt.done[painting.id];
    }
    localStorage.setItem('wings-test-fixture', JSON.stringify(s));
  }, all.slice(0, 7));
  await page.reload();
  const locked = page.locator('.xcard.locked').first();
  const next = await locked.getAttribute('data-v');
  const beforeBuy = await save();
  const price = await page.evaluate(async () => (await import('/src/econ.js')).ECON.exhibit);
  await locked.click();
  await page.locator('.unl.buy [data-act="buyx"]').click();
  const bought = await save();
  check(bought.econ.open[next] && Object.keys(bought.hall.areas).length === 0 && bought.econ.coins === beforeBuy.econ.coins - price, 'a ninth exhibit costs the normal price, with no wing purchase');
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    s.screen = 'hall';
    localStorage.setItem('wings-test-fixture', JSON.stringify(s));
  });
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1', null, { timeout: 60000 });
  const large = await page.evaluate(() => {
    const { plan } = window.__hall;
    return { exhibits: plan.wings.map(room => room.id), wings: plan.areas.length - 1, reservations: plan.bays.flatMap(bay => bay.reserved ? [bay.reserved.name] : []).sort(), rope: !!plan.rope };
  });
  check(large.exhibits.length === 9 && large.exhibits.includes(next) && !large.wings, 'the Great Hall renders all nine exhibits after reloading');
  check(large.reservations.join() === 'East wing,North wing,South wing,West wing' && !large.rope, 'the four sides kept for wings hold no exhibit');
  const signs = await page.evaluate(() => [...window.__drawn]);
  check(signs.some(s => s.length > 3) && !signs.some(s => / wing$/.test(s)), 'no sign for a wing that has not been bought');
  await page.evaluate(() => { const n = window.__hall.nav; n.stop?.(); n.walk = null; n.x = 0; n.z = n.plan.R * 0.6; n.yaw = 0; });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: out + `uncapped-north-${W}.png` });
  // Open the sheet without waiting for the software-rendered entrance animation.
  await page.locator('.h3-place').evaluate(button => button.click());
  await page.locator('.h3-map-name').first().waitFor();
  const labels = await page.locator('.h3-map').evaluate(map => ({
    text: [...map.querySelectorAll('.h3-map-name')].map(label => label.textContent),
    rooms: [...map.querySelectorAll('.h3-room')].map(room => room.getAttribute('aria-label')),
  }));
  check(labels.text.length === 9 && labels.text.sort().join() === labels.rooms.sort().join(), 'every room on the Exhibits map shows its full name');
  await page.locator('.h3-arrange').evaluate(button => button.click());
  await page.locator('.cumap').waitFor();
  // Check hit targets once the Arrange sheet has actually slid into place on software WebGL.
  await page.locator(".cumap").evaluate(async map => {
    await document.fonts.ready;
    const sheet = map.closest(".unl");
    await Promise.allSettled(sheet.getAnimations({ subtree: true }).filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished));
  });
  const covered = await page.locator('.cumaproom, .cumapwing').evaluateAll(buttons => buttons.flatMap(button => {
    const box = button.getBoundingClientRect();
    const atCenter = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    return button.contains(atCenter) ? [] : [`${button.dataset.v} (${atCenter?.dataset.v || atCenter?.className || 'offscreen'})`];
  }));
  await page.screenshot({ path: out + `uncapped-map-${W}.png` });
  check(!covered.length, 'all exhibit and wing controls are individually tappable' + (covered.length ? ` (${covered.join(', ')} covered)` : ''));
}

if (opt.uncapped) {
  try {
    await uncappedRooms();
    check(!errors.length, 'no browser errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  } finally { await browser.close(); server.close(); }
  process.exit(fails ? 1 : 0);
}
if (opt['last-room']) {
  try {
    await page.evaluate(async () => {
      const { EXHIBITS } = await import('/src/exhibits.js');
      const s = JSON.parse(localStorage.getItem('paintmix.v1'));
      const first = EXHIBITS.find(x => x.first);
      s.xp = 2000;
      s.screen = 'gallery';
      s.econ.coins = 2500;
      s.econ.open = {};
      s.pt.mig.buy = true;
      s.pt.tour = 'done';
      const p = first.paintings[0];
      s.pt.done[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 90), avg: 90, pts: 10, at: Date.now(), n: 1 };
      s.hall.hung[p.id] = true;
      localStorage.setItem('wings-test-fixture', JSON.stringify(s));
    });
    await page.reload();
    await page.click('[data-act="hall"]');
    await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1');
    check(await page.evaluate(() => window.__hall.nav.walk?.approach > 0), 'a fresh visit starts outside');
    await page.waitForFunction(() => {
      const { nav, world } = window.__hall;
      const leaf = world.byZone.get('door:L')?.[0];
      return nav.walk?.approach && leaf && Math.abs(leaf.matrix.elements[8]) > 0.4;
    });
    await page.waitForFunction(() => !window.__hall.nav.walk?.approach);
    check(await page.evaluate(() => {
      const { nav, plan } = window.__hall;
      const v = plan.entry.psi;
      return -Math.sin(v) * nav.x - Math.cos(v) * nav.z < plan.R + 5;
    }), 'the door opens during the approach and the visitor walks inside');
    await page.click('.h3-place');
    await page.click('.h3-arrange');
    for (const direction of ['north', 'east', 'south', 'west']) {
      const label = `Empty spot, ${direction} side`;
      const button = page.getByRole('button', { name: label, exact: true });
      check(await button.isVisible() && (await button.textContent()).trim() === 'Empty spot', `${label} is visible and accessible`);
    }
    check(await page.locator('.cumaproom').count() === 1, 'the Great hall has exactly one exhibit');
    await page.getByRole('button', { name: 'Empty spot, east side', exact: true }).click();
    await page.click('.unl.ask [data-act="askalt"]');
    await page.click('.unl.ask [data-act="askyes"]');
    const before = await save();
    check(before.hall.areas.east?.length === 0 && before.econ.coins === 2200, 'adding East wing creates an empty wing for 300 drops');
    await page.click('.cumaproom[data-v="first"]');
    await page.click('[data-act="curhall"].cumapwing[data-v="east"]');
    const after = await save();
    check(after.hall.areas.east?.join() === 'first' && after.econ.coins === before.econ.coins,
      'moving the last exhibit to East wing updates the save and is free');
    check(await page.locator('.cumap.sub .cumaproom[data-v="first"]').isVisible()
      && await page.locator('.cuhall.on[data-v="east"]').isVisible(), 'the Map shows the moved exhibit in East wing');
    check(await page.evaluate(() => {
      const plan = window.__hall.plan;
      return plan.wings.length === 0 && plan.areas.find(a => a.id === 'east')?.wings[0]?.id === 'first';
    }), 'the museum model has an empty Great hall and an exhibit in East wing');
    await page.click('.cumapdoor.back[data-v="main"]');
    check(await page.locator('.cumaproom').count() === 0
      && /No exhibits here yet/.test(await page.locator('.cumap').textContent())
      && await page.locator('.cumap').getByRole('button', { name: 'East wing', exact: true }).isVisible(),
    'the empty Great hall map keeps the entrance to East wing');
    await page.click('[data-act="curclose"]');
    await page.click('[data-act="cur"]');
    await page.click('.cuchip[data-v="hall:east"]');
    const choice = (k, id) => page.locator(`[data-k="${k}"][data-v="${id}"]`);
    const getStyle = (k, id) => page.waitForFunction(([k, id]) => {
      return window.__hall.plan.areas.find(a => a.id === 'east')?.[k] === id;
    }, [k, id]);
    await page.click('.cutab[data-v="wall"]');
    check(await choice('wall', '#2f7a86').locator('.pds b').textContent() === '180', 'wing wall paint is three times the exhibit price');
    await choice('wall', '#2f7a86').click();
    await getStyle('wall', '#2f7a86');
    check(!(await save()).hall.deco['hall:east']?.wall, 'East wing wall paint previews without saving');
    await page.click('[data-act="curtryno"]');
    await getStyle('wall', '');
    await page.click('.cutab[data-v="floor"]');
    check(await choice('floor', 'parquet').locator('.pds b').textContent() === '450', 'wing parquet is three times the exhibit price');
    check(await choice('floor', '').isDisabled() && !(await choice('floor', '').locator('.pds').count()), 'as-built floor remains free');
    await choice('floor', 'parquet').click();
    await getStyle('floor', 'parquet');
    await page.click('[data-act="curbuy"]');
    const floor = await save();
    check(floor.hall.deco['hall:east'].floor === 'parquet' && floor.econ.coins === after.econ.coins - 450,
      'Parquet is bought and equipped for East wing');
    check(await page.evaluate(() => ['hall', 'hall@east'].every(zone => window.__hall.world.byZone.get(zone)
      .some(mesh => mesh.userData.bucket === 'parquet'))), 'both halves of the passage use the wing floor');
    await page.click('.cutab[data-v="ceiling"]');
    check(await choice('ceiling', 'night').locator('.pds b').textContent() === '450', 'wing ceiling is three times the exhibit price');
    await choice('ceiling', 'night').click();
    await getStyle('ceiling', 'night');
    await page.click('[data-act="curbuy"]');
    await page.click('.cuchip[data-v="hall"]');
    check(await choice('ceiling', 'plaster').locator('.pds b').textContent() === '270', 'Great hall ceiling is three times the exhibit price');
    await choice('ceiling', 'plaster').click();
    await page.waitForFunction(() => window.__hall.plan.ceiling === 'plaster');
    await page.click('[data-act="curbuy"]');
    const ceilings = await save();
    check(ceilings.hall.deco['hall:east'].ceiling === 'night' && ceilings.hall.deco.hall.ceiling === 'plaster'
      && ceilings.econ.coins === floor.econ.coins - 720, 'the Great hall and East wing keep separate ceiling purchases');
    await page.click('.cutab[data-v="wall"]');
    await page.click('.cukind[data-v="fin"]');
    check(await choice('fin', 'panel').locator('.pds b').textContent() === '360' && await choice('fin', 'marble').locator('.pds b').textContent() === '2100', 'Great hall wall finish catalog uses triple prices');
    await choice('fin', 'panel').click();
    await page.waitForFunction(() => window.__hall.plan.fin === 'panel');
    check((await save()).econ.coins === ceilings.econ.coins && !(await save()).hall.deco.hall?.fin, 'Great hall finish previews without spending or saving');
    await page.click('[data-act="curbuy"]');
    const mainFinish = await save();
    check(mainFinish.hall.deco.hall.fin === 'panel' && mainFinish.hall.own['fin:panel@hall'] && mainFinish.econ.coins === ceilings.econ.coins - 360, 'Great hall owns its chosen finish at three times the exhibit price');
    await page.click('.cuchip[data-v="hall:east"]');
    await page.click('.cukind[data-v="fin"]');
    check(await choice('fin', 'panel').locator('.pds b').textContent() === '360' && await choice('fin', 'tile').locator('.pds b').textContent() === '600', 'wing finish costs are separate from the Great hall');
    await choice('fin', 'tile').click();
    await getStyle('fin', 'tile');
    check((await save()).econ.coins === mainFinish.econ.coins && !(await save()).hall.deco['hall:east']?.fin, 'wing finish previews without saving');
    await page.click('[data-act="curbuy"]');
    const bothFinishes = await save();
    check(bothFinishes.hall.deco['hall:east'].fin === 'tile' && bothFinishes.hall.deco.hall.fin === 'panel' && bothFinishes.hall.own['fin:tile@hall:east'] && bothFinishes.econ.coins === mainFinish.econ.coins - 600, 'wing and Great hall keep distinct paid finishes');
    await choice('fin', '').click();
    const plainWing = await save();
    check(!plainWing.hall.deco['hall:east'].fin && plainWing.econ.coins === bothFinishes.econ.coins && plainWing.hall.own['fin:tile@hall:east'], 'plain wing finish remains free and preserves the purchased finish');
    await page.click('.cutab[data-v="floor"]');
    await choice('floor', '').click();
    await getStyle('floor', '');
    const builtWing = await save();
    check(!builtWing.hall.deco['hall:east'].floor && builtWing.econ.coins === plainWing.econ.coins && builtWing.hall.own['floor:parquet@hall:east'], 'restoring the built-in wing floor is free and retains parquet');
    check(!errors.length, 'no browser errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  } finally { await browser.close(); server.close(); }
  process.exit(fails ? 1 : 0);
}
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
  localStorage.setItem('wings-test-fixture', JSON.stringify(s));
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

// the Exhibits sheet names the wing on its map and near the top of its list, and a tap there walks to it
await page.click('.h3-place');
await settle();
await page.screenshot({ path: out + `5b-exhibits-${W}.png` });
check(await page.$$eval('.h3-map-hall', b => b.map(x => x.textContent).join()) === 'East wing', 'the Exhibits map names the wing that is owned, and no other');
check(await page.$$eval('.h3-rlist .h3-rrow b', b => b.slice(0, 2).map(x => x.textContent).join()) === 'Your hall,East wing', 'the halls lead the Exhibits list');
await page.locator('.h3-rlist .h3-rrow', { hasText: 'East wing' }).click();
await settle(20000);
check((await here()).area === 'east', 'a tap on East wing walks there');
await page.click('.h3-place');
await settle();
await page.screenshot({ path: out + `5c-exhibits-east-${W}.png` });
await page.locator('.h3-rlist .h3-rrow', { hasText: 'Your hall' }).click();
await settle(20000);
check((await here()).area === 'main', 'a tap on Your hall walks back');

// Exhibits: the halls, a wing added, a room moved by tap and by drag
await page.click('.h3-place');
await page.click('.h3-arrange');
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
// two rooms of one hall trade places, free and without asking
{
  const rs = await page.$$eval('.cumaproom', b => b.map(x => x.dataset.v)), w0 = await page.evaluate(() => window.__hall.plan.wings.map(w => w.id).join());
  await page.click(`.cumaproom[data-v="${rs[0]}"]`); await page.waitForTimeout(300);
  await page.click(`.cumaproom[data-v="${rs[1]}"]`); await page.waitForTimeout(1200);
  check(!await page.$('.unl.ask'), 'a swap never asks');
  const w1 = await page.evaluate(() => window.__hall.plan.wings.map(w => w.id).join()), sv = await save();
  check(w1 !== w0 && sv.econ.coins === 1000 && sv.hall.areas.east.length === 3, `two rooms of the great hall swap for free (${w0} to ${w1})`);
}
const c0 = (await save()).econ.coins;
// the north side is an empty spot: an exhibit goes there, or a wing
const main0 = await page.$$eval('.cumaproom', b => b.map(x => x.dataset.v));
const inHall = side => page.evaluate(s => { const p = window.__hall.plan, b = p.bays[{ north: 0, east: p.bays.length / 2 - 1, west: p.bays.length / 2, south: p.bays.length - 2 }[s]]; return { kind: b.kind, id: b.wing && b.wing.id, niches: p.bays.filter(x => x.kind === 'niche').length }; }, side);
const spotsNow = () => page.$$eval('.cumaproom', b => Object.fromEntries(b.map(x => [x.dataset.v, x.style.left + x.style.top]))), was = await spotsNow();
await page.click('.cumapwing.add[data-v="north"]');
await page.waitForSelector('.unl.ask');
check(/What goes here\?/.test(await page.textContent('.unl.ask')) && /Put an exhibit here/.test(await page.textContent('.unl.ask [data-act="askyes"]')) && /Add North wing.*300/.test(await page.textContent('.unl.ask [data-act="askalt"]')), 'an empty spot offers an exhibit or a wing');
await page.waitForTimeout(700);
await page.screenshot({ path: out + `7a-choice-${W}.png` });
await page.click('[data-act="askyes"]');
await page.waitForSelector('.cumapwing.into');
await page.screenshot({ path: out + `7b-into-${W}.png` });
await page.click(`.cumaproom[data-v="${main0[0]}"]`); await page.waitForTimeout(1200);
let sp = await save(), hb = await inHall('north');
check(sp.hall.spots.north === main0[0] && sp.econ.coins === c0 && !(await page.$('.cumapwing[data-v="north"]')), `${main0[0]} takes the north spot, free`);
check(hb.kind === 'wing' && hb.id === main0[0], `the hall has it at the north arch (${JSON.stringify(hb)})`);
{ const now = await spotsNow(); check(main0.filter(id => was[id] !== now[id]).length <= 2, 'the other exhibits stay put (only the last one fills the gap)'); }
await page.screenshot({ path: out + `7c-placed-${W}.png` });
{ // a visitor to this museum sees it there too
  const v = await page.evaluate(async () => { const m = await import('/src/museum.js'), key = Object.keys(localStorage).find(k => { try { return JSON.parse(localStorage[k]).hall?.spots; } catch { return false; } }), h = JSON.parse(localStorage[key]).hall; return m.unpackMuseum(JSON.parse(JSON.stringify(m.packMuseum(h, {}, ['first'], 't')))).spots; }).catch(e => String(e));
  check(v.north === main0[0], `a visit link carries the spot (${JSON.stringify(v)})`);
}
// picked up, then another empty side
await page.click(`.cumaproom[data-v="${main0[0]}"]`); await page.waitForSelector('[data-act="curunspot"]');
await page.screenshot({ path: out + `7d-picked-${W}.png` });
await page.click('.cumapwing.add[data-v="south"]'); await page.waitForTimeout(1200);
sp = await save(); hb = await inHall('south');
check(sp.hall.spots.south === main0[0] && !sp.hall.spots.north && hb.id === main0[0], 'picked up, it goes to another empty side');
// back to a regular spot
await page.click(`.cumaproom[data-v="${main0[0]}"]`); await page.click('[data-act="curunspot"]'); await page.waitForTimeout(1200);
check(!Object.keys((await save()).hall.spots).length && (await inHall('south')).kind === 'niche', 'and back to a regular spot, free');
// by drag onto the north side
{
  const a = await page.$eval(`.cumaproom[data-v="${main0[1]}"]`, e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  const b = await page.$eval('.cumapwing.add[data-v="north"]', e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await page.mouse.move(...a); await page.mouse.down(); await page.mouse.move((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { steps: 5 }); await page.mouse.move(...b, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(1200);
  check((await save()).hall.spots.north === main0[1], 'an exhibit dragged onto an empty spot goes there');
}
// buying the wing moves the exhibit standing there
await page.click(`.cumaproom[data-v="${main0[1]}"]`); await page.click('[data-act="curaddhall"][data-v="north"]');
await page.waitForSelector('.unl.ask');
check(/moves to a regular spot/.test(await page.textContent('.unl.ask')), 'the card says the exhibit there moves');
check(/Add a north wing\?/.test(await page.$eval('.unl.ask', e => e.textContent)), 'the card asks "Add a north wing?"');
await page.screenshot({ path: out + `7-ask-${W}.png` });
await page.click('[data-act="askyes"]');
await page.waitForTimeout(800);
let s = await save();
check(Array.isArray(s.hall.areas.north) && s.econ.coins === c0 - 300, `a north wing is bought for 300`);
check(!s.hall.spots.north && !s.hall.areas.north.length && (await page.$$eval('.cumaproom', b => b.map(x => x.dataset.v))).sort().join() === [...main0].sort().join(), 'the exhibit that stood there is back among the others');
if (await page.$('.cumaproom.on')) { await page.click('.cumaproom.on'); await page.waitForTimeout(400); }
// a room of the great hall goes to the north wing: pick it on the map, tap "North wing"
const moved = await page.$eval('.cumaproom', b => b.dataset.v);
await page.click(`.cumaproom[data-v="${moved}"]`); await page.waitForTimeout(400);
await page.screenshot({ path: out + `8-picked-${W}.png` });
check(!await page.$('.cumoveto') && await page.$$eval('.cumapwing:not(.add)', b => b.map(x => x.dataset.v).sort().join()) === 'east,north', 'a room picked up can go to the north or the east wing, each shown once on the map');
await page.screenshot({ path: out + `6b-picked-${W}.png` });
await page.click('.cumapwing[data-v="north"]'); await page.waitForTimeout(800);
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
await page.click('[data-act="curclose"]');
await page.click('[data-act="cur"]');
await page.click('.cuchip[data-v="hall:north"]'); await page.waitForTimeout(500);
check(await page.$$eval('.cutab', b => b.map(x => x.dataset.v).join()) === 'decor,wall,floor,height,ceiling,music', 'the north wing has its own decoration categories');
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

await uncappedRooms();
check(!errors.length, 'no errors' + (errors.length ? ': ' + errors.slice(0, 4).join(' | ') : ''));
await browser.close(); server.close();
process.exit(fails ? 1 : 0);
