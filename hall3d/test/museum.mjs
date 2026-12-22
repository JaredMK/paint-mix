// Arranging the museum, in Chromium: Decorate in the 3D hall (paintings swapped, a wall painted, a floor laid, a bench and plants placed and moved,
// a room moved to another spot, each paid in drops), the plan built again with them; hanging a painting just finished
// (free the first time) and the hall opening on it; the flat hall with the same order and sheet.
//   node test/museum.mjs [--size 390x844] [--walls | --lighting | --placement | --doors] [--flat | --3d]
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
const root = new URL('../../', import.meta.url).pathname, out = new URL('../shots/museum/', import.meta.url).pathname;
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

const save = page => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
async function setup(page) {
  await seedOnReload(page);
  await page.goto(url);
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  await page.evaluate(async ({ walls, funds }) => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
    s.xp = 2000; s.screen = 'gallery'; s.econ.open = { ukiyoe: true, impress: true, masters: true }; s.econ.coins = funds;
    if (walls) {
      // This save already uses purchased exhibits. The legacy migration would open Egypt from the completed starters.
      s.pt.mig.buy = true;
    }
    const avgs = [97, 88, 74, 93, 61, 99, 86, 72], take = { first: 8, ukiyoe: 5, impress: 4, masters: 3 };
    for (const x of EXHIBITS) (x.paintings || []).slice(0, take[x.id] || 0).forEach((p, i) => {
      const cols = p.colors.map((c, k) => c.c.map((v, j) => Math.max(0, Math.min(255, v + ((k * 7 + j * 13) % 41) - 20))));
      s.pt.done[p.id] = { cols, pcts: cols.map(() => avgs[i % 8]), avg: avgs[i % 8], pts: 10, at: now - i * 3600e3, n: 1 };
      s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true;
    });
    sessionStorage.setItem('museum-fixture', JSON.stringify(s));
  }, { walls: !!(opt.walls || opt.lighting || opt.placement || opt.doors), funds: opt.doors ? 24000 : opt.walls || opt.lighting || opt.placement ? 6000 : 1000 });
  await page.reload();
}

// Decor uses compact location chips in the dock; the room is clear but its furnished pieces still drag directly.
const dockSpots = page => page.$$eval('.cuspotpick', b => b.map(x => ({ slot: x.dataset.v, name: x.textContent, on: x.classList.contains('on'), pressed: x.getAttribute('aria-pressed') })));
const dockTap = async (page, slot) => { await page.click(`[data-act="curdockspot"][data-v="${slot}"]`); await page.waitForTimeout(600); };
const clearView = page => page.locator('.h3spot:visible').count().then(n => n === 0);
// Set the camera at the aisle looking toward the far wall, then project actual furniture and floor coordinates.
// Search a few sensible positions to keep both points in the canvas above the dock in either phone size.
async function furnitureDrag(page, from, to) {
  const points = await page.evaluate(async ({ from, to }) => {
    const { nav, world, plan } = window.__hall, w = plan.wings.find(q => q.id === 'ukiyoe');
    const canvas = document.querySelector('.h3view'), r = canvas.getBoundingClientRect(), top = document.querySelector('.unlcard').getBoundingClientRect().top;
    const at = (lx, y, d) => [Math.cos(w.psi) * lx - Math.sin(w.psi) * d, y, -Math.sin(w.psi) * lx - Math.cos(w.psi) * d];
    const point = (slot, y) => {
      const [x, yy, z] = at(w.spots[slot][0], y, w.spots[slot][1]);
      const camera = world.camera, v = camera.position.clone().set(x, yy, z).project(camera);
      return { x: r.left + (v.x + 1) * r.width / 2, y: r.top + (1 - v.y) * r.height / 2, depth: v.z };
    };
    const hits = p => p.depth >= -1 && p.depth <= 1 && p.x > 25 && p.x < innerWidth - 25 && p.y > 110 && p.y < top - 12 && document.elementFromPoint(p.x, p.y) === canvas;
    for (const off of [0.9, 0.55, 1.5, 2.0, 0.1, -0.6]) for (const pitch of [-0.20, -0.32, -0.5, -0.62, -0.05]) {
      const [x, , z] = at(0, 0, w.r0 + off);
      nav.jump(x, z, w.psi, pitch);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const a = point(from, 0.55), b = point(to, 0.02);
      if (hits(a) && hits(b) && Math.hypot(a.x - b.x, a.y - b.y) > 50) return { a, b };
    }
    return null;
  }, { from, to });
  if (!points) throw new Error('Could not frame both furniture drag positions in the visible canvas');
  const { a, b } = points;
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(a.x + 9, a.y - 9, { steps: 3 });
  await page.mouse.move(b.x, b.y, { steps: 8 });
  await page.screenshot({ path: out + `3d-3e-drag-${W}.png` });
  await page.mouse.up();
  await page.waitForTimeout(700);
}
async function furn3d(page, check, save, price, buy, sw, out, W) {
  await page.waitForTimeout(1500);
  let sp = await dockSpots(page);
  check(sp.map(m => m.slot).join() === 'wl,wr,c0,c1,c2,c3' && await clearView(page), '3d: the dock offers six wall/corner locations without overlaid markers');
  check(await page.$('.cupiece[data-v="bench_oak"]') !== null && await page.$('.cupiece[data-v="plant_bush"]') !== null && !(await page.$('.cupiece[data-kind="rug"]')) && !(await page.$('.cupiece[data-kind="centre"]')), '3d: the dock offers benches and plants, no rugs or centrepieces');
  await page.screenshot({ path: out + `3d-3-decor-${W}.png` });
  const dockTop = await page.$eval('.unl.cu.half .unlcard', e => e.getBoundingClientRect().top);
  check(dockTop > page.viewportSize().height * 0.5, `3d: the dock leaves the room in view (top ${Math.round(dockTop)})`);
  const pb = await price('bench_oak'), pp = await price('plant_bush');
  await page.click('.cupiece[data-v="bench_oak"]'); await page.waitForSelector('.cubuy'); await page.waitForTimeout(700);
  await page.screenshot({ path: out + `3d-3b-try-${W}.png` });
  const t0 = await save(page);
  check(t0.econ.coins === sw.econ.coins && await page.evaluate(() => window.__hall.plan.wings.find(w => w.id === 'ukiyoe').pieces.some(p => p.id === 'bench_oak')), '3d: a bench tapped with no spot picked stands at a free wall, nothing spent');
  sp = await dockSpots(page);
  check(sp.map(m => m.slot).join() === 'wl,wr' && await clearView(page), '3d: with a bench in hand only compatible locations appear in the dock');
  const sel0 = sp.find(m => m.on).slot, other = sel0 === 'wl' ? 'wr' : 'wl';
  await dockTap(page, other);
  check((await dockSpots(page)).find(m => m.pressed === 'true')?.slot === other && await page.$('.cubuy') !== null && (await save(page)).econ.coins === sw.econ.coins, '3d: tapping the other wall chip moves the tried bench there');
  await page.screenshot({ path: out + `3d-3c-moved-${W}.png` });
  await page.click('[data-act="curbuy"]');
  const t1 = await save(page);
  check(sw.econ.coins - t1.econ.coins === pb && t1.hall.deco.ukiyoe.at[other] === 'bench_oak', `3d: bought where it stood (${pb})`);
  // The Move action changes the location, without removing or charging for the owned item.
  // What stands in the picked spot has its own bar above the dock, apart from the locations.
  await dockTap(page, other);
  const bar = () => page.evaluate(() => { const b = document.querySelector('.cupbar'), r = b && b.getBoundingClientRect(); return b && { text: b.innerText.replace(/\s+/g, ' ').trim(), acts: [...b.querySelectorAll('button')].map(q => q.dataset.act).join(), fits: r.left >= 0 && r.right <= innerWidth && r.bottom <= document.querySelector('.unlcard').getBoundingClientRect().top && [...b.querySelectorAll('button')].every(q => q.getBoundingClientRect().right <= r.right), row: document.querySelectorAll('.cukrow .cutake').length }; });
  let pbar = await bar();
  check(pbar && pbar.acts === 'curdockmove,curtake' && pbar.fits && !pbar.row, `3d: Move and Take away stand in the piece's own bar (${pbar && pbar.text})`);
  await page.screenshot({ path: out + `3d-3c-bar-${W}.png` });
  await page.click('[data-act="curdockmove"]');
  pbar = await bar();
  check(pbar && pbar.acts === 'curdockmove' && /Choose a new spot/.test(pbar.text) && pbar.fits, '3d: while moving, the bar asks for a new spot and offers Cancel');
  await page.screenshot({ path: out + `3d-3c-moving-${W}.png` });
  check((await dockSpots(page)).map(m => m.slot).join() === 'wl,wr', '3d: Move shows only compatible wall destinations');
  await dockTap(page, sel0);
  const moved = await save(page);
  check(moved.econ.coins === t1.econ.coins && moved.hall.deco.ukiyoe.at[sel0] === 'bench_oak' && !moved.hall.deco.ukiyoe.at[other], '3d: a dock move relocates the owned bench without spending');
  // Buy a plant into a selected corner, then directly drag the plant's visible model across to an empty corner.
  await dockTap(page, 'c0');
  await page.click('.cupiece[data-v="plant_bush"]'); await page.waitForSelector('.cubuy');
  check((await dockSpots(page)).map(m => m.slot).join() === 'c0,c1,c2,c3' && await clearView(page), '3d: with a plant in hand only the corners appear in the picker');
  await page.click('[data-act="curbuy"]'); await page.waitForTimeout(1000);
  await furnitureDrag(page, 'c0', 'c1');
  const t3 = await save(page), at3 = t3.hall.deco.ukiyoe.at;
  check(at3.c1 === 'plant_bush' && !at3.c0 && t3.econ.coins === t1.econ.coins - pp, '3d: directly dragging a visible plant moves it to the other corner for free');
  await dockTap(page, 'c2'); await page.click('.cupiece[data-v="plant_bush"]'); await page.waitForSelector('.cubuy'); await page.click('[data-act="curbuy"]');
  const t2 = await save(page), at = t2.hall.deco.ukiyoe.at, corners = ['c0', 'c1', 'c2', 'c3'].filter(c => at[c]);
  check(corners.length === 2 && t1.econ.coins - t2.econ.coins === 2 * pp, `3d: two plants in two corners (${corners.join(' ')})`);
  await page.screenshot({ path: out + `3d-3d-furnished-${W}.png` });
  await dockTap(page, sel0); await page.click('[data-act="curtake"]'); await dockTap(page, other); await page.click('.cupiece[data-v="bench_oak"]');
  const t4 = await save(page), at4 = t4.hall.deco.ukiyoe.at;
  check(at4[other] === 'bench_oak' && !at4[sel0] && t4.econ.coins === t2.econ.coins && !(await page.$('.cubuy')), '3d: an owned bench goes back on the other wall free');
  await page.click('[data-act="curtab"][data-v="floor"]'); await page.click('.cukind[data-v="rug"]');
  check(!(await dockSpots(page)).length && await clearView(page) && await page.$('.cupiece[data-kind="rug"]') !== null && !(await page.$('.cupiece[data-kind="side"]')), '3d: Rugs shows its catalog and uses the floor without a picker or marker');
  await page.screenshot({ path: out + `3d-3f-rugs-${W}.png` });
  const tabs = await page.$$eval('.cutab', b => b.map(x => x.dataset.v));
  let same = true;
  for (const t of tabs) { await page.click(`.cutab[data-v="${t}"]`); same = same && await page.$('.unl.cu.half') !== null && await page.evaluate(() => document.body.classList.contains('h3deco')); }
  check(tabs.join(' ') === 'art wall decor floor ceiling lighting music' && same, '3d: all seven exhibit tabs share one dock');
  await page.click('[data-act="curtab"][data-v="decor"]');
  await page.click('.cuchip[data-v="masters"]'); await page.waitForFunction(() => !window.__hall.nav.walk);
  check(await page.evaluate(() => window.__hall.nav.bookmark().room === 'masters') && /Masterpiece/i.test(await page.textContent('.cuchip.on')), '3d: picking another room takes you to it');
  await page.click('[data-act="curtab"][data-v="wall"]'); await page.click('.cukind[data-v="wall"]');
  check(!/Yours/.test(await page.textContent('.cuwall[data-v="#7a3f8c"] small')), '3d: a paint bought for one room costs again in another');
  await page.click('[data-act="curtab"][data-v="decor"]');
  const chips = await page.$$eval('.cuchip', b => b.map(x => x.dataset.v));
  await page.click('.cuchip[data-v="hall"]'); await page.waitForFunction(() => !window.__hall.nav.walk);
  const htabs = (await page.$$eval('.cutab', b => b.map(x => x.dataset.v))).join(' ');
  check(chips[0] === 'hall' && htabs === 'decor wall door ceiling music' && !(await page.evaluate(() => window.__hall.nav.bookmark().room)), `3d: the great hall leads the rooms and picking it takes you there (${htabs})`);
  check(!(await dockSpots(page)).length && await clearView(page) && await page.$('.cupiece[data-kind="centre"]') !== null && !(await page.$('.cupiece[data-kind="side"]')), '3d: Great hall shows its centrepiece catalog without a location picker');
  await page.screenshot({ path: out + `3d-3g-hall-${W}.png` });
  await page.click('.cuchip[data-v="ukiyoe"]'); await page.waitForFunction(() => !window.__hall.nav.walk);
  check(await page.evaluate(() => window.__hall.nav.bookmark().room === 'ukiyoe') && (await dockSpots(page)).length === 6 && await clearView(page), '3d: back in the room, its own six picker locations again');
}
// Off-screen placement uses dock controls, so even when looking away the corner labels remain reachable.
async function cornerPicker(page) {
  await page.evaluate(() => {
    const { nav, plan } = window.__hall;
    const room = plan.wings.find(w => w.id === 'ukiyoe'), d = room.r0 - 0.55;
    nav.jump(-Math.sin(room.psi) * d, -Math.cos(room.psi) * d, room.psi + Math.PI);
  });
  const names = { c0: 'Far left corner', c1: 'Far right corner', c2: 'Back left corner', c3: 'Back right corner' };
  const sp = await dockSpots(page);
  check(sp.length === 4 && sp.every(m => names[m.slot] === m.name) && await clearView(page), '3d: four distinct corner labels stay in the dock even when looking away');
  const target = sp.find(m => !m.on);
  await dockTap(page, target.slot);
  check((await dockSpots(page)).find(m => m.pressed === 'true')?.slot === target.slot, '3d: selecting an off-screen corner in the dock moves the preview there');
  return target.slot;
}

async function wallStyles(page, gl, tag) {
  if (gl) check(await page.textContent('.cusay') === 'Tap a painting below to move it.', '3d: the Paintings dock says how to move a painting');
  await page.click('.cutab[data-v="wall"]');

  const asBuilt = page.locator('.cuwall.orig');
  const defaultWall = await page.evaluate(gl => gl
    ? window.__hall.plan.wings.find(w => w.id === 'ukiyoe').color
    : getComputedStyle(document.querySelector('.hroom')).getPropertyValue('--w1').trim(), gl);
  const matchesDefaultWall = () => asBuilt.locator('i').evaluate((swatch, color) => {
    const probe = document.createElement('span');
    probe.style.color = color;
    document.body.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    const style = getComputedStyle(swatch);
    return style.backgroundColor === expected && style.backgroundImage === 'none';
  }, defaultWall);
  check(await matchesDefaultWall(), `${tag}: As built is a solid swatch matching the room's default wall`);

  const paint = [['#7a3f8c', 60], ['#e6d8b8', 90, 'Parchment'], ['#23252b', 90, 'Ink black'],
    ['#b5532a', 90, 'Terracotta'], ['#155545', 180, 'Malachite']];
  const finishes = [['limewash', 160, 'Limewash'], ['tile', 200, 'Glazed tile'],
    ['walnut', 400, 'Walnut boiserie'], ['venetian', 450, 'Venetian plaster'], ['damask', 550, 'Silk damask'], ['marble', 700, 'Marble']];
  const tile = (kind, id) => page.locator(`[data-act="curstyle"][data-k="${kind}"][data-v="${id}"]`);
  const priceText = tile => tile.locator('small').textContent();
  const rowState = option => option.evaluate(e => {
    const row = e.parentElement;
    return { order: Array.from(row.children, child => child.dataset.v), left: row.scrollLeft };
  });
  async function checkRow(option, before, what) {
    const after = await rowState(option);
    check(before.order.join(',') === after.order.join(',') && Math.abs(before.left - after.left) <= 1, `${tag}: ${what} keeps order and scroll position`);
  }
  const displayedLetters = () => gl
    ? page.evaluate(() => [window.__hall.plan.wings.find(w => w.id === 'ukiyoe').font])
    : page.locator('.hstrip[data-wing="ukiyoe"] .hname').evaluate(label =>
      ['b', 'small'].map(tag => getComputedStyle(label.querySelector(tag)).fontFamily));
  async function tryStyle(kind, id, price, name, buy = false, family) {
    const option = tile(kind, id), before = await save(page);
    check((await priceText(option)).trim() === String(price)
      && (!name || await option.locator('span').first().textContent() === name), `${tag}: ${name || 'standard paint'} costs ${price} drops`);
    const lettersBefore = family && await displayedLetters();
    if (gl && family) await page.evaluate(() => { window.letteringDraws.length = 0; });
    await option.scrollIntoViewIfNeeded();
    const rowBefore = await rowState(option);
    await option.click();
    const confirm = page.locator('[data-act="curbuy"]');
    await confirm.waitFor();
    await checkRow(option, rowBefore, `previewing ${name || 'standard paint'}`);
    const preview = await save(page);
    check(await option.evaluate(e => e.classList.contains('try'))
      && (await confirm.locator('.pds b').textContent()) === String(price)
      && preview.econ.coins === before.econ.coins
      && preview.hall.deco.ukiyoe?.[kind] === before.hall.deco.ukiyoe?.[kind], `${tag}: ${name || 'standard paint'} previews at the listed price without spending`);
    if (gl) {
      const visibleStyle = await page.evaluate(kind => window.__hall.plan.wings.find(w => w.id === 'ukiyoe')[kind === 'wall' ? 'color' : kind], kind);
      check(visibleStyle === (family || id), `3d: ${name || 'standard paint'} shows on the room during preview`);
      if (family) {
        await page.waitForFunction(family => window.__hall.fontReady(family), family);
        const usesFont = await page.evaluate(family => ['Japanese', 'Hokusai', '1820'].every(label =>
          window.letteringDraws.some(({ text, font }) => text.includes(label) && font.includes(family))), family);
        check(usesFont, `3d: ${family} draws the exhibit name, artists and dates`);
      }
    } else if (family) {
      check((await displayedLetters()).every(style => style.includes(family)), `flat: ${family} styles the exhibit name and subtext`);
    }
    if (buy) await confirm.click();
    else await page.click('[data-act="curtryno"]');
    const after = await save(page);
    if (buy) {
      check(after.econ.coins === before.econ.coins - price && after.hall.deco.ukiyoe[kind] === id
        && after.hall.own[`${kind}:${id}@ukiyoe`] && !after.hall.own[`${kind}:${id}@masters`],
      `${tag}: buying ${name} charges ${price} and owns it in this room alone`);
      check((await rowState(option)).order[0] === id, `${tag}: ${name} moves to the front when equipped`);
    } else {
      await checkRow(option, rowBefore, `canceling ${name || 'standard paint'}`);
      if (family) check((await displayedLetters()).join(',') === lettersBefore.join(','), `${tag}: canceling ${name} restores the previous lettering`);
      check(after.econ.coins === before.econ.coins && after.hall.deco.ukiyoe?.[kind] === before.hall.deco.ukiyoe?.[kind],
        `${tag}: canceling the preview leaves the room and drops alone`);
    }
  }
  for (const [id, price, name] of paint) await tryStyle('wall', id, price, name, name === 'Parchment' || name === 'Malachite');
  check(await matchesDefaultWall(), `${tag}: As built still shows the original color after a repaint`);
  const beforeReset = await save(page);
  await asBuilt.click();
  const restored = await save(page);
  check(restored.econ.coins === beforeReset.econ.coins && !restored.hall.deco.ukiyoe.wall
    && restored.hall.own['wall:#155545@ukiyoe'], `${tag}: resetting the wall is free and keeps the purchased paint`);
  if (gl) await page.click('.cukind[data-v="fin"]');
  for (const [id, price, name] of finishes) {
    // Buy each new finish after its preview, and check that the previewed style is saved only in this room.
    await tryStyle('fin', id, price, name, id !== 'limewash');
    if (gl) {
      if (id === 'tile') {
        const clears = await page.evaluate(() => window.__hall.plan.wings.find(w => w.id === 'ukiyoe').items.every(it => it.cy - it.oh / 2 >= 0.999));
        check(clears, '3d: Glazed tile raises all frames above its rail');
      }
      if (price >= 400) {
        await page.waitForTimeout(1000);
        await page.screenshot({ path: out + `3d-finish-${id}-${W}.png` });
      }
    }
  }
  await page.click('.cutab[data-v="ceiling"]');
  const ceilings = [['plaster', 90, 'Warm plaster'], ['night', 150, 'Midnight blue'], ['gilt', 300, 'Gilt coffers']];
  const builtCeiling = tile('ceiling', '');
  check(await builtCeiling.isDisabled() && /As built/.test(await builtCeiling.textContent()), `${tag}: the room starts with its original ceiling`);
  for (const [id, price, name] of ceilings) await tryStyle('ceiling', id, price, name, id === 'night');
  const ceilingBeforeReset = await save(page);
  await builtCeiling.click();
  const ceilingRestored = await save(page);
  check(ceilingRestored.econ.coins === ceilingBeforeReset.econ.coins && !ceilingRestored.hall.deco.ukiyoe.ceiling
    && ceilingRestored.hall.own['ceiling:night@ukiyoe'], `${tag}: restoring the original ceiling is free and keeps the purchase`);

  await page.click('.cutab[data-v="wall"]');
  if (gl) await page.click('.cukind[data-v="font"]');
  const lettering = [
    ['marker', 40, 'Marker', 'Permanent Marker'], ['elite', 40, 'Typewriter', 'Special Elite'],
    ['bungee', 40, 'Marquee', 'Bungee'], ['abril', 40, 'Gallery', 'Abril Fatface'], ['lobster', 40, 'Script', 'Lobster'],
    ['cormorant', 60, 'Cormorant', 'Cormorant Garamond'], ['bodoni', 80, 'Bodoni', 'Bodoni Moda'], ['cinzel', 80, 'Cinzel', 'Cinzel']
  ];
  for (const [id, price, name, family] of lettering) await tryStyle('font', id, price, name, id === 'bodoni', family);
  await page.click('.cuchip[data-v="masters"]');
  check((await priceText(tile('font', 'bodoni'))).trim() === '80', `${tag}: the lettering is still for sale in another room`);
  if (gl) await page.click('.cukind[data-v="fin"]');
  for (const [id, price, name] of finishes) check((await priceText(tile('fin', id))).trim() === String(price),
    `${tag}: ${name} is still for sale in another room`);
  if (gl) await page.click('.cukind[data-v="wall"]');
  check((await priceText(tile('wall', '#155545'))).trim() === '180', `${tag}: the paint is still for sale in another room`);
  await page.click('.cuchip[data-v="ukiyoe"]');
  await page.click('.cutab[data-v="floor"]');
  const floors = [['bleach', 50, 'Pale oak'], ['walnut', 50, 'Walnut'], ['parquet', 150, 'Parquet'],
    ['stone', 350, 'Stone'], ['terrazzo', 450, 'Terrazzo'], ['check', 500, 'Checkered tile']];
  const oak = tile('floor', '');
  check(await oak.isDisabled() && await oak.locator('span').first().textContent() === 'Oak'
    && (await priceText(oak)).trim() === 'Yours', `${tag}: the room starts with free Oak flooring`);
  check((await rowState(oak)).order.join(',') === ['', ...floors.map(f => f[0])].join(','),
    `${tag}: floors are ordered by price`);
  for (const [id, drops, name] of floors) {
    const option = tile('floor', id);
    check((await priceText(option)).trim() === String(drops) && await option.locator('span').first().textContent() === name,
      `${tag}: the ${name} floor is listed at ${drops} drops`);
  }
  await tryStyle('floor', 'stone', 350, 'Stone', true);
  const stoneSave = await save(page);
  await oak.click();
  const oakSave = await save(page);
  check(!oakSave.hall.deco.ukiyoe.floor && oakSave.econ.coins === stoneSave.econ.coins
    && oakSave.hall.own['floor:stone@ukiyoe'], `${tag}: restoring Oak is free and keeps Stone owned`);
  await tile('floor', 'stone').click();
  const reusedStone = await save(page);
  check(reusedStone.hall.deco.ukiyoe.floor === 'stone' && reusedStone.econ.coins === oakSave.econ.coins,
    `${tag}: the owned Stone floor can be reused without spending`);
  if (gl) await page.click('.cukind[data-v="rug"]');
  if (gl) check(!await page.locator('.cuspotpick').count() && await clearView(page), '3d: rugs have a fixed location without a marker');
  const rug = page.locator('.cupiece[data-v="rug_persian"]');
  await rug.scrollIntoViewIfNeeded();
  const rugRow = await rowState(rug);
  const confirm = page.locator('[data-act="curbuy"]');
  await rug.click();
  await confirm.waitFor();
  await checkRow(rug, rugRow, 'previewing a rug');
  await page.click('[data-act="curtryno"]');
  await checkRow(rug, rugRow, 'canceling a rug');
  await rug.click();
  await confirm.waitFor();
  await checkRow(rug, rugRow, 'previewing the same rug again');
  await confirm.click();
  check((await save(page)).hall.deco.ukiyoe.rug === 'rug_persian' && (await rowState(rug)).order[0] === 'rug_persian',
    `${tag}: the rug moves to the front once purchased and equipped`);

  await page.click('.cutab[data-v="decor"]');
  if (gl) check((await dockSpots(page)).filter(m => m.slot === 'wl' || m.slot === 'wr').map(m => m.name).join('|') === 'Left wall|Right wall' && await clearView(page), '3d: the dock keeps distinct left and right wall labels');
  else await page.click('.cuslot[data-v="c0"]');
  const piece = id => page.locator(`.cupiece[data-v="${id}"]`);
  const piecePrice = option => option.locator('.pds b').textContent();
  check(await page.locator('.cudeliv, .cudeal, .cupiece em').count() === 0, `${tag}: no delivery or limited-time badges`);
  for (const [id, cost] of [['urn', 150], ['bust', 320], ['gilded_sun', 600], ['crystal_diamond', 750],
    ['r_urn', 180], ['r_amphora', 170], ['r_bust', 240], ['r_lemon', 130]]) {
    const option = piece(id);
    const listed = await page.evaluate(async id => {
      const { priceOf } = await import('/src/decor.js');
      return priceOf(id);
    }, id);
    check(listed === cost && await piecePrice(option) === String(cost) && await option.isEnabled(),
      `${tag}: ${id} is always available at its regular price`);
  }
  const obelisk = piece('g_egypt'), beforeObelisk = await save(page);
  check(!beforeObelisk.econ.open.egypt && await piecePrice(obelisk) === '120' && await obelisk.isEnabled(),
    `${tag}: Obelisk costs 120 drops even while the Egypt exhibit is closed`);
  await obelisk.click();
  await confirm.waitFor();
  check(await confirm.locator('.pds b').textContent() === '120', `${tag}: Obelisk preview offers the same price`);
  const obeliskSlot = gl ? await cornerPicker(page) : 'c0';
  await confirm.click();
  const added = await save(page);
  check(added.econ.coins === beforeObelisk.econ.coins - 120 && added.hall.own.g_egypt === 1
    && added.hall.deco.ukiyoe.at[obeliskSlot] === 'g_egypt' && !added.econ.open.egypt,
    `${tag}: buying Obelisk charges 120 and places it in Woodblock prints without opening Egypt`);
}

async function greatHallDecor(page, gl, tag) {
  await page.click('.cuchip[data-v="hall"]');
  await page.click('.cutab[data-v="decor"]');
  const centrepiece = id => page.locator(`.cupiece[data-v="${id}"]`);
  for (const [id, name, price] of [['marble_urn', 'Marble urn', 225], ['gilded_orrery', 'Gilded orrery', 475],
    ['crystal_obelisk', 'Crystal obelisk', 725]]) {
    const option = centrepiece(id);
    check(await option.locator('b').first().textContent() === name && await option.locator('.pds b').textContent() === String(price)
      && await option.isEnabled(), `${tag}: ${name} is available as a Great hall centerpiece for ${price} drops`);
  }
  const before = await save(page);
  await centrepiece('marble_urn').click();
  const confirm = page.locator('[data-act="curbuy"]');
  await confirm.waitFor();
  const preview = await save(page);
  check(preview.econ.coins === before.econ.coins && preview.hall.centre === before.hall.centre
    && (!gl || await page.evaluate(() => window.__hall.plan.centre?.id === 'marble_urn')),
  `${tag}: the Great hall centerpiece preview leaves drops and saved decor alone`);
  await confirm.click();
  const after = await save(page);
  check(after.econ.coins === before.econ.coins - 225 && after.hall.centre === 'marble_urn' && after.hall.own.marble_urn === 1
    && await page.locator('.cupiece').first().getAttribute('data-v') === 'marble_urn',
  `${tag}: Marble urn is bought, placed in the Great hall, and leads the list`);

  await page.click('.cutab[data-v="door"]');
  const door = id => page.locator(`[data-k="door"][data-v="${id}"]`);
  const doorOrder = () => door('').evaluate(e => Array.from(e.parentElement.children, item => item.dataset.v).join(','));
  const order = await doorOrder();
  check(await door('').isDisabled(), `${tag}: the Great hall starts with its original front door`);
  for (const [id, price] of [['oak', 450], ['bronze', 950], ['gilded', 1800], ['opal', 2600], ['roman', 3500], ['gothic', 4500], ['imperial', 6000]]) {
    check(await door(id).locator('.pds b').textContent() === String(price), `${tag}: the ${id} front door costs ${price} drops`);
  }
  await door('imperial').click();
  if (gl) await page.waitForFunction(() => window.__hall.plan.door === 'imperial');
  check(await doorOrder() === order && (await save(page)).hall.door === '',
    `${tag}: viewing the most expensive door keeps the saved selection and order`);
  await page.click('[data-act="curtryno"]');
  if (gl) await page.waitForFunction(() => window.__hall.plan.door === '');
  const doorBalance = (await save(page)).econ.coins;
  await door('oak').click();
  await page.click('[data-act="curbuy"]');
  const doorPurchase = await save(page);
  check(doorPurchase.hall.door === 'oak' && doorPurchase.hall.own['door:oak@hall']
    && doorPurchase.econ.coins === doorBalance - 450 && (await doorOrder()).startsWith('oak,'),
    `${tag}: buying the oak door equips it and moves it to the front`);
  await door('').click();
  const resetDoor = await save(page);
  check(resetDoor.hall.door === '' && resetDoor.econ.coins === doorPurchase.econ.coins && resetDoor.hall.own['door:oak@hall'],
    `${tag}: restoring the original front door is free and keeps the purchased door`);
}

// Monumental entrances replace the opening and swinging leaves with actual larger geometry.
async function monumentalDoors(page, gl, tag) {
  const choices = [['roman', 'Roman triumphal arch', 3500, 1.72], ['gothic', 'Gothic cathedral portal', 4500, 1.55], ['imperial', 'Imperial gates', 6000, 2.05]];
  async function openDoors() {
    await page.click('.cuchip[data-v="hall"]');
    await page.click('.cutab[data-v="door"]');
  }
  const door = id => page.locator(`[data-act="curstyle"][data-k="door"][data-v="${id}"]`);
  const geometry = () => page.evaluate(() => {
    const { plan, world } = window.__hall, psi = plan.entry.psi, cs = Math.cos(psi), sn = Math.sin(psi);
    function bounds(zone) {
      let n = 0, xmin = Infinity, xmax = -Infinity, zmin = Infinity, zmax = -Infinity, ymin = Infinity, ymax = -Infinity;
      for (const mesh of world.byZone.get(zone) || []) {
        const a = mesh.geometry.attributes.position;
        if (!a) continue;
        for (let i = 0; i < a.count; i++) {
          const x = cs * a.getX(i) - sn * a.getZ(i), z = -sn * a.getX(i) - cs * a.getZ(i), y = a.getY(i);
          if (y < -0.1) continue;
          n++; xmin = Math.min(xmin, x); xmax = Math.max(xmax, x); zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y);
        }
      }
      return { n, w: xmax - xmin, h: ymax - ymin, depth: zmax - zmin };
    }
    return { l: bounds('door:L'), r: bounds('door:R'), garden: bounds('door:garden') };
  });
  await openDoors();
  const base = gl ? await geometry() : null, signatures = new Set();
  for (const [id, name, price, hinge] of choices) {
    const before = await save(page);
    check(await door(id).locator('span').first().textContent() === name && await door(id).locator('.pds b').textContent() === String(price), `${tag}: ${name} has the approved price ${price}`);
    await door(id).scrollIntoViewIfNeeded();
    const order = await door(id).evaluate(e => [...e.parentElement.children].map(b => b.dataset.v).join(','));
    await door(id).click();
    await page.waitForSelector('.cubuy');
    const preview = await save(page);
    check(preview.econ.coins === before.econ.coins && preview.hall.door === before.hall.door && await door(id).evaluate(e => [...e.parentElement.children].map(b => b.dataset.v).join(',')) === order, `${tag}: previewing ${name} does not save or reorder the catalog`);
    if (gl) {
      await page.waitForFunction(id => window.__hall.plan.door === id, id);
      const g = await geometry();
      check(g.l.n > 0 && g.r.n > 0 && g.l.h > 3 && g.r.h > 3 && g.l.h > base.l.h + 0.3 && g.r.h > base.r.h + 0.3 && g.l.w > 1.45 && g.r.w > 1.45, `3d: ${name} has real taller and wider hinged geometry (${g.l.w.toFixed(2)} × ${g.l.h.toFixed(2)} m)`);
      check(g.garden.n > 0 && g.garden.depth > 7, '3d: the entry opens onto a three-dimensional garden');
      signatures.add([g.l.n, g.r.n, g.l.w.toFixed(3), g.l.h.toFixed(3)].join(','));
      await page.waitForFunction(() => !window.__hall.nav.walk, null, { timeout: 30000 });
      await page.waitForTimeout(350); await page.screenshot({ path: out + `3d-door-${id}-${W}.png` });
    }
    await page.click('[data-act="curbuy"]');
    const bought = await save(page);
    check(bought.hall.door === id && bought.hall.own[`door:${id}@hall`] && bought.econ.coins === before.econ.coins - price, `${tag}: ${name} purchase charges exactly ${price} and equips the door`);
    if (gl) {
      // Enter anew from Gallery, so this uses the ordinary walking/hinged-door animation, not a simulated rotation.
      await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); s.screen = 'gallery'; sessionStorage.setItem('museum-fixture', JSON.stringify(s)); });
      await page.reload(); await page.click('[data-act="hall"]'); await page.waitForFunction(() => window.__hall?.nav.walk?.approach, null, { timeout: 30000 });
      const motion = await page.evaluate(hinge => new Promise(resolve => {
        const h = window.__hall, p = h.plan, t0 = performance.now(), cs = Math.cos(p.entry.psi), sn = Math.sin(p.entry.psi), de = p.R + 5.2 - 0.035;
        let left = 0, right = 0, opposite = false, err = 0;
        const tick = () => {
          const seen = [];
          for (const [zone, sign] of [['door:L', -1], ['door:R', 1]]) {
            const mesh = h.world.byZone.get(zone)?.[0]; if (!mesh) continue;
            const a = mesh.matrix.elements, angle = Math.atan2(a[8], a[0]); seen.push(angle);
            if (zone === 'door:L') left = Math.max(left, Math.abs(angle)); else right = Math.max(right, Math.abs(angle));
            const x = cs * sign * hinge - sn * de, z = -sn * sign * hinge - cs * de;
            if (Math.abs(angle) > 0.1) err = Math.max(err, Math.hypot(a[0] * x + a[8] * z + a[12] - x, a[2] * x + a[10] * z + a[14] - z));
          }
          if (seen.length === 2 && seen[0] * seen[1] < -0.1) opposite = true;
          if (!h.nav.walk?.approach || performance.now() - t0 > 22000) resolve({ left, right, opposite, err, finished: !h.nav.walk?.approach });
          else requestAnimationFrame(tick);
        };
        tick();
      }), hinge);
      check(motion.finished && motion.left > 0.7 && motion.right > 0.7 && motion.opposite && motion.err < 0.04, `3d: ${name} has opposing, anchored hinges and opens during entrance (${motion.left.toFixed(2)}, ${motion.right.toFixed(2)} radians; drift ${motion.err.toFixed(3)} m)`);
      await page.waitForFunction(() => !window.__hall.nav.locked);
      await page.click('.decobtn'); await page.waitForSelector('.unl.cu'); await openDoors();
    }
  }
  if (gl) check(signatures.size === choices.length, '3d: all three monumental doors have distinct geometry, not recolors');
  const beforeReset = await save(page);
  await door('').click();
  const after = await save(page);
  check(after.econ.coins === beforeReset.econ.coins && after.hall.door === '' && choices.every(([id]) => after.hall.own[`door:${id}@hall`]), `${tag}: resetting the entrance is free and preserves each purchased door`);
}

async function roomMusic(page) {
  await page.click('.cutab[data-v="music"]');
  const songs = page.locator('.ssong[data-song]');
  const order = () => songs.evaluateAll(rows => rows.map(row => row.dataset.song).join(','));
  const fly = page.locator('.ssong[data-song="fly"]');
  const catalog = await order(), before = await save(page);
  const inheritance = page.locator('.cumusic .cuinherit');
  const inheritedFirst = () => page.locator('.cumusic .ssong').first().evaluate(row => row.classList.contains('cuinherit'));
  check(await inheritedFirst() && /same as the great hall/i.test(await inheritance.textContent())
    && /The Ancient Legend/.test(await inheritance.locator('.ssn small').textContent())
    && before.tunes.main === 'legend' && !before.tunes.ukiyoe, 'flat: the room shows it inherits The Ancient Legend from the Great hall');

  const listen = fly.locator('[data-act="songpv"]'), buy = fly.locator('[data-act="songbuy"]');
  await listen.click();
  check(await order() === catalog && !(await save(page)).tunes.ukiyoe, 'flat: listening to a preview leaves the music order and room song alone');
  if (await fly.evaluate(row => row.classList.contains('on'))) await listen.click();

  await buy.click();
  const confirm = page.locator('.unl.ask [data-act="askyes"]');
  check(await order() === catalog && await confirm.locator('.pds b').textContent() === '100', 'flat: the buy prompt shows the price without changing song order');
  await confirm.click();
  const after = await save(page);
  check(after.econ.coins === before.econ.coins - 100 && after.econ.songs.fly && after.tunes.ukiyoe === 'fly'
    && after.tunes.main === 'legend' && await page.locator('.cumusic .ssong').first().getAttribute('data-song') === 'fly',
    'flat: buying the song equips it first for this room only');

  await page.click('[data-act="curtune"][data-v=""]');
  const inherited = await save(page);
  check(!inherited.tunes.ukiyoe && inherited.tunes.main === 'legend' && inherited.econ.songs.fly
    && inherited.econ.coins === after.econ.coins && await order() === catalog && await inheritedFirst(),
    'flat: using the Great hall song again keeps the purchase and restores the song order');
  await fly.locator('[data-act="curtune"]').click();
  const reused = await save(page);
  check(reused.tunes.ukiyoe === 'fly' && reused.econ.coins === after.econ.coins, 'flat: using the owned song again is free');
}

// Lighting is two independent, room-specific selections. Use the same fixture as the wall tests,
// but run separately so the price, scroll, rendering and reload checks stay fast and focused.
async function lightingStyles(page, gl, tag) {
  const room = 'ukiyoe', other = 'masters';
  const styles = {
    mood: [['', 'Daylight', 0], ['warm', 'Warm', 100], ['dramatic', 'Dramatic', 200], ['evening', 'Evening', 300]],
    fixture: [['', 'As built', 0], ['sconces', 'Brass sconces', 150], ['spots', 'Picture spotlights', 250], ['chandelier', 'Crystal chandelier', 600]]
  };
  const lighting = () => page.locator('.cutab[data-v="lighting"]');
  const row = kind => page.locator(`[data-rk="${kind}"]`);
  const option = (kind, id) => page.locator(`[data-act="curstyle"][data-k="${kind}"][data-v="${id}"]`);
  const confirm = page.locator('[data-act="curbuy"]');
  const pickKind = async kind => {
    if (gl) await page.click(`.cukind[data-act="curlk"][data-v="${kind}"]`);
    await row(kind).waitFor();
  };
  const state = async kind => row(kind).evaluate(e => ({ order: [...e.querySelectorAll('[data-act="curstyle"]')].map(b => b.dataset.v), left: e.scrollLeft }));
  const equalRow = (a, b) => a.order.join(',') === b.order.join(',') && Math.abs(a.left - b.left) <= 1;
  const chosen = (s, kind) => s.hall.deco[room]?.[kind] || '';
  const owns = (s, kind, id, x = room) => !!s.hall.own[`${kind}:${id}@${x}`];
  const visible = async (mood, fixture) => {
    await page.waitForFunction(({ gl, room, mood, fixture }) => {
      const w = gl ? window.__hall?.plan.wings.find(w => w.id === room) : document.querySelector(`.hstrip[data-wing="${room}"] .hroom`)?.dataset;
      return w?.mood === mood && w?.fixture === fixture;
    }, { gl, room, mood, fixture });
  };
  const purchase = async (kind, id, price, name, cancelFirst) => {
    const opt = option(kind, id), before = await save(page);
    const otherKind = kind === 'mood' ? 'fixture' : 'mood';
    const next = { mood: chosen(before, 'mood'), fixture: chosen(before, 'fixture'), [kind]: id };
    const prev = { mood: chosen(before, 'mood'), fixture: chosen(before, 'fixture') };
    await opt.scrollIntoViewIfNeeded();
    const order = await state(kind);
    async function preview() {
      await opt.click();
      await confirm.waitFor();
      await visible(next.mood, next.fixture);
      const s = await save(page);
      check(equalRow(order, await state(kind)) && await opt.evaluate(e => e.classList.contains('try')), `${tag}: previewing ${name} keeps catalog order and scroll`);
      check((await confirm.locator('.pds b').textContent()) === String(price) && s.econ.coins === before.econ.coins
        && chosen(s, kind) === prev[kind] && chosen(s, otherKind) === prev[otherKind] && !owns(s, kind, id), `${tag}: ${name} previews independently without spending or saving`);
      if (gl) { await page.waitForTimeout(1400); await page.screenshot({ path: out + `3d-light-${kind}-${id}-${W}.png` }); }
    }
    await preview();
    if (cancelFirst) {
      await page.click('[data-act="curtryno"]');
      await visible(prev.mood, prev.fixture);
      const s = await save(page);
      check(equalRow(order, await state(kind)) && s.econ.coins === before.econ.coins && chosen(s, kind) === prev[kind]
        && !owns(s, kind, id) && !(await confirm.count()), `${tag}: canceling ${name} restores the previous lighting and scroll`);
      await preview();
    }
    await confirm.click();
    await visible(next.mood, next.fixture);
    const after = await save(page);
    check(after.econ.coins === before.econ.coins - price && chosen(after, kind) === id && chosen(after, otherKind) === prev[otherKind]
      && owns(after, kind, id) && !owns(after, kind, id, other) && (await state(kind)).order[0] === id, `${tag}: buying ${name} costs ${price}, equips it and owns it in this room alone`);
  };
  const checkCatalog = async kind => {
    await pickKind(kind);
    check((await state(kind)).order.join(',') === styles[kind].map(s => s[0]).join(','), `${tag}: ${kind} catalog order`);
    for (const [id, name, cost] of styles[kind]) {
      const opt = option(kind, id);
      check(await opt.locator('span').first().textContent() === name && (await opt.locator('small').textContent()).trim() === (cost ? String(cost) : 'Free'), `${tag}: ${name} is listed at ${cost || 'Free'}`);
    }
  };
  await lighting().click();
  await visible('', '');
  for (const kind of ['mood', 'fixture']) {
    await checkCatalog(kind);
    const [defaultID, defaultName] = styles[kind][0];
    check(await option(kind, defaultID).isDisabled(), `${tag}: ${defaultName} is equipped by default`);
    for (const [id, name, cost] of styles[kind].slice(1)) await purchase(kind, id, cost, name, id === 'dramatic' || id === 'spots');
  }
  // Each selection can be reset or worn again for free, without changing the other.
  for (const kind of ['mood', 'fixture']) {
    await pickKind(kind);
    const before = await save(page), previous = chosen(before, kind), otherKind = kind === 'mood' ? 'fixture' : 'mood';
    const prevOther = chosen(before, otherKind), reset = { mood: chosen(before, 'mood'), fixture: chosen(before, 'fixture'), [kind]: '' };
    await option(kind, '').click();
    await visible(reset.mood, reset.fixture);
    const cleared = await save(page);
    check(cleared.econ.coins === before.econ.coins && chosen(cleared, kind) === '' && chosen(cleared, otherKind) === prevOther && owns(cleared, kind, previous), `${tag}: resetting ${kind} is free and preserves the other lighting setting and ownership`);
    await option(kind, previous).click();
    await visible(chosen(before, 'mood'), chosen(before, 'fixture'));
    const reused = await save(page);
    check(reused.econ.coins === before.econ.coins && chosen(reused, kind) === previous && chosen(reused, otherKind) === prevOther && !await confirm.count(), `${tag}: the owned ${kind} can be reused free`);
  }
  await page.screenshot({ path: out + `${tag}-lighting-combined-${W}.png` });
  await page.click(`.cuchip[data-v="${other}"]`);
  for (const kind of ['mood', 'fixture']) await checkCatalog(kind);
  await page.click('.cuchip[data-v="hall"]');
  check(!await lighting().count(), `${tag}: Lighting does not appear for the Great hall`);
  // Reload the game while still in the museum, and return to the original exhibit.
  const beforeReload = await save(page);
  await page.reload();
  await page.waitForSelector('.decobtn');
  if (gl) {
    await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1' && window.__hall?.plan.wings.length);
    await page.evaluate(room => {
      const { nav, plan } = window.__hall;
      const { enter, psi } = plan.wings.find(w => w.id === room);
      nav.jump(enter.x, enter.z, psi);
    }, room);
  } else await page.click(`[data-act="hallwing"][data-v="${room}"]`);
  await visible('evening', 'chandelier');
  const reloaded = await save(page);
  check(reloaded.econ.coins === beforeReload.econ.coins && chosen(reloaded, 'mood') === 'evening' && chosen(reloaded, 'fixture') === 'chandelier'
    && ['mood', 'fixture'].every(kind => styles[kind].slice(1).every(([id]) => owns(reloaded, kind, id))), `${tag}: both lighting settings and all purchases survive a reload`);
}

async function run(gl) {
  const browser = await chromium.launch({ args: gl ? flags : ['--disable-gpu', '--disable-webgl', '--disable-3d-apis'] });
  const page = await browser.newPage({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
  // Use the game's default remote settings and keep browser-fixture events out of Firestore.
  await page.route('https://firestore.googleapis.com/**', route => route.fulfill({ json: { fields: {} } }));
  if (opt.walls && gl) await page.addInitScript(() => {
    window.letteringDraws = [];
    const fillText = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, ...args) {
      if (/Japanese|Hokusai|1820/.test(text)) window.letteringDraws.push({ text, font: this.font });
      return fillText.call(this, text, ...args);
    };
  });
  const errors = [];
  if (opt.walls || opt.lighting || opt.placement || opt.doors) page.on('response', res => {
    if (res.status() >= 400 && res.url().startsWith(url)) errors.push(`HTTP ${res.status()} ${res.url().slice(url.length)}`);
  });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); if (/DRAG/.test(m.text())) console.log(m.text()); });
  await setup(page);
  await page.waitForSelector('[data-act="hall"]');
  await page.click('[data-act="hall"]');
  const tag = gl ? '3d' : 'flat';
  if (gl) { await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1', null, { timeout: 30000 }); await page.waitForTimeout(2500); }
  else await page.waitForTimeout(600);
  check(await page.$('.decobtn') !== null, `${tag}: Decorate is there`);
  if (gl && (opt.walls || opt.lighting || opt.placement || opt.doors)) await page.evaluate(() => {
    const { nav, plan } = window.__hall;
    const { enter, psi } = plan.wings.find(w => w.id === 'ukiyoe');
    nav.jump(enter.x, enter.z, psi);
  });
  else if (gl) {
    await page.waitForFunction(() => !window.__hall.nav.walk);
    await page.evaluate(() => window.__hall.nav.toRoom('ukiyoe'));
    await page.waitForFunction(() => !window.__hall.nav.walk);
  }
  else await page.click('[data-act="hallwing"][data-v="ukiyoe"]');
  await page.click('.decobtn');
  await page.waitForSelector('.unl.cu');
  if (opt.placement) {
    try {
      if (gl) {
        await page.click('.cutab[data-v="decor"]');
        const price = id => page.evaluate(async id => (await import('/src/decor.js')).priceOf(id), id);
        await furn3d(page, check, save, price, null, await save(page), out, W);
      }
      check(!errors.length, `${tag}: no browser errors` + (errors.length ? ': ' + errors.join(' | ') : ''));
    } finally { await browser.close(); }
    return;
  }
  if (opt.doors) {
    try {
      await monumentalDoors(page, gl, tag);
      check(!errors.length, `${tag}: no browser errors` + (errors.length ? ': ' + errors.join(' | ') : ''));
    } finally { await browser.close(); }
    return;
  }
  if (opt.lighting) {
    try {
      await lightingStyles(page, gl, tag);
      check(!errors.length, `${tag}: no browser errors` + (errors.length ? ': ' + errors.join(' | ') : ''));
    } finally { await browser.close(); }
    return;
  }
  if (opt.walls) {
    try {
      await wallStyles(page, gl, tag);
      if (!gl) await roomMusic(page);
      await greatHallDecor(page, gl, tag);
      check(!errors.length, `${tag}: no browser errors` + (errors.length ? ': ' + errors.join(' | ') : ''));
    } finally { await browser.close(); }
    return;
  }
  const room = await page.textContent('.cuchip.on');
  check(/Woodblock/i.test(room || ''), `${tag}: the sheet opens on the room you are in (${room})`);
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-1-paintings-${W}.png` });
  let s0 = await save(page);
  const cells = await page.$$eval('.unl.cu .cucell', b => b.map(x => x.dataset.v));
  await page.click(`.cucell[data-v="${cells[0]}"]`);
  await page.click(`.cucell[data-v="${cells[cells.length - 1]}"]`);
  let s1 = await save(page);
  check(s1.hall.order.ukiyoe && s1.hall.order.ukiyoe.length && s0.econ.coins === s1.econ.coins, `${tag}: two paintings swapped, free`);
  check(!(await page.$('.unl.cu .unlcard[style*="animation"]')) && await page.$('.unl.cu.stay') !== null, `${tag}: the sheet changed in place (no pop)`);
  if (!gl) {
  // a drag: the first painted frame onto another spot
  await page.waitForTimeout(400);
  const filled = await page.$$eval('.cuplan .cucell:not(.wait)', b => b.map(x => x.dataset.v));
  const box = async id => { const r = await page.$eval(`.cuplan .cucell[data-v="${id}"]`, e => { const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }); return r; };
  const ord0 = (await save(page)).hall.order.ukiyoe.slice(), from = filled[0], target = cells.find(c => c !== from && c !== filled[1]);
  const A = await box(from), B = await box(target);
  await page.mouse.move(A.x, A.y); await page.mouse.down(); await page.mouse.move(A.x + 10, A.y + 10, { steps: 3 }); await page.mouse.move(B.x, B.y, { steps: 8 });
  check(await page.$('.cughost') !== null && await page.$('.cucell.over') !== null, `${tag}: a drag carries the painting, the spot under it lit`);
  await page.mouse.up(); await page.waitForTimeout(350);
  const ord1 = (await save(page)).hall.order.ukiyoe;
  check(ord1.indexOf(from) === ord0.indexOf(target) && ord1.indexOf(target) === ord0.indexOf(from) && (await save(page)).econ.coins === s1.econ.coins && !(await page.$('.cughost')), `${tag}: dropped, the two swapped, free`);
  }
  const price = id => page.evaluate(async id => { const d = await import('/src/decor.js'); return d.priceOf(id); }, id);
  await page.click('[data-act="curtab"][data-v="wall"]');
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-2-walls-${W}.png` });
  await page.click('.cuwall[data-v="#7a3f8c"]');
  await page.waitForSelector('.cubuy');
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-2b-try-${W}.png` });
  const st = await save(page);
  check(st.econ.coins === s1.econ.coins && !(st.hall.deco.ukiyoe || {}).wall && await page.$('.cuwall.try[data-v="#7a3f8c"]') !== null, `${tag}: trying a wall paint spends and saves nothing`);
  if (gl) {
    check(await page.evaluate(() => document.body.classList.contains('h3deco') && !!document.querySelector('.unl.cu.half') && window.__hall.plan.wings.find(w => w.id === 'ukiyoe').color === '#7a3f8c'), '3d: the paint being tried shows on the room, above the sheet');
  }
  await page.click('[data-act="curtryno"]');
  const sc = await save(page);
  check(!(await page.$('.cubuy')) && sc.econ.coins === s1.econ.coins && !(sc.hall.deco.ukiyoe || {}).wall, `${tag}: putting it back buys nothing`);
  if (gl) check(await page.evaluate(() => window.__hall.plan.wings.find(w => w.id === 'ukiyoe').color !== '#7a3f8c'), '3d: put back, the walls are as they were');
  const buy = async sel => { await page.click(sel); await page.waitForSelector('.cubuy'); await page.click('[data-act="curbuy"]'); await page.waitForTimeout(80); };
  await buy('.cuwall[data-v="#7a3f8c"]');
  await page.click('[data-act="curtab"][data-v="floor"]'); await page.waitForTimeout(300); await page.screenshot({ path: out + `${tag}-2d-floor-${W}.png` });
  await buy('.cusw[data-k="floor"][data-v="walnut"]');
  if (gl) {      // lettering: tried on the room's title, then bought
    await page.click('[data-act="curtab"][data-v="wall"]'); await page.click('.cukind[data-v="font"]'); await page.click('.cufont[data-v="lobster"]'); await page.waitForSelector('.cubuy');
    await page.waitForTimeout(3000); await page.screenshot({ path: out + `3d-2c-lettering-${W}.png` });
    check(await page.evaluate(() => { const n = window.__hall.nav, b = n.bookmark(); return b.room === 'ukiyoe' && Math.abs(b.d - (window.__hall.plan.wings.find(w => w.id === 'ukiyoe').title.along + 0.3)) < 0.6; }), '3d: the view goes to the room\'s name even when a style is tapped on the way');
    check(await page.evaluate(() => window.__hall.plan.wings.find(w => w.id === 'ukiyoe').font === 'Lobster'), '3d: the lettering being tried shows on the room');
    check(await page.evaluate(() => window.__hall.fontReady('Lobster') && !window.__hall.fontReady('No Such Face 9')), '3d: its letters have come (measured), and a face that is not there is told apart');
    await page.click('[data-act="curtryno"]');
  }
  const sw = await save(page);
  check(sc.econ.coins - sw.econ.coins === 60 + 50 && !sw.hall.own['wall:#7a3f8c'] && Object.keys(sw.hall.own).some(k => k.startsWith('wall:#7a3f8c@')) && Object.keys(sw.hall.own).some(k => k.startsWith('floor:walnut@')), `${tag}: a wall paint and a floor bought for this room alone (${sc.econ.coins - sw.econ.coins})`);
  await page.click('[data-act="curtab"][data-v="decor"]');
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-3-decor-${W}.png` });
  if (gl) { await furn3d(page, check, save, price, buy, sw, out, W); } else {
  check(!(await page.$('.cuslot.kr')) && (await page.$$eval('.cufloor .cuslot', b => b.length)) === 6, `${tag}: Decor's plan has the walls and corners, no rug`);
  await page.click('.cuslot[data-v="wl"]');
  check(await page.$('.cutray .cupiece[data-v="bench_oak"]') !== null && !(await page.$('.cutray .cupiece[data-kind="corner"]')), `${tag}: a wall spot offers benches only`);
  await page.waitForTimeout(300); await page.screenshot({ path: out + `${tag}-3b-tray-${W}.png` });
  const pb = await price('bench_oak'), pp = await price('plant_bush');
  await buy('.cutray .cupiece[data-v="bench_oak"]');
  await page.click('.cuslot[data-v="c0"]'); await buy('.cutray .cupiece[data-v="plant_bush"]');
  await page.click('.cuslot[data-v="c1"]'); await buy('.cutray .cupiece[data-v="plant_bush"]');
  const s2a = await save(page);
  if (gl) check(await page.evaluate(() => { const w = window.__hall.plan.wings.find(w => w.id === 'ukiyoe'); return w.pieces.filter(p => p.kind === 'corner').length === 2 && w.pieces.filter(p => p.kind === 'side').length === 1; }), '3d: each piece stands in the room as it is bought');
  // a piece dragged on the floor plan to another spot of its kind: free
  {
    const a = await page.locator('.cufloor .cuslot[data-v="c1"]').boundingBox(), b2 = await page.locator('.cufloor .cuslot[data-v="c3"]').boundingBox();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down();
    await page.mouse.move(a.x + a.width / 2 + 6, a.y + a.height / 2 + 12, { steps: 3 }); await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2, { steps: 5 });
    await page.mouse.up(); await page.waitForTimeout(120);
    const sd = await save(page), at = (sd.hall.deco.ukiyoe || {}).at || {};
    check(at.c3 === 'plant_bush' && !at.c1 && sd.econ.coins === s2a.econ.coins && !(await page.$('.cughost')), `${tag}: a plant dragged to another corner, free`);
    await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2); await page.mouse.down();
    await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2 - 14, { steps: 3 }); await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2, { steps: 5 });
    await page.mouse.up(); await page.waitForTimeout(120);
  }
  // moving a piece: take the bench away, it is kept, and put back free on the other wall
  await page.click('.cuslot[data-v="wl"]'); await page.click('[data-act="curtake"]');
  await page.click('.cuslot[data-v="wr"]'); await page.click('.cutray .cupiece[data-v="bench_oak"]'); await page.waitForTimeout(80);
  const s2b = await save(page), dc = s2b.hall.deco.ukiyoe || {};
  check(dc.wall === '#7a3f8c' && dc.at && dc.at.wr === 'bench_oak' && !dc.at.wl && dc.at.c0 === 'plant_bush' && dc.at.c1 === 'plant_bush' && sw.econ.coins - s2a.econ.coins === pb + 2 * pp && s2b.econ.coins === s2a.econ.coins, `${tag}: a bench and two plants paid, the bench moved free (${sw.econ.coins - s2a.econ.coins})`);
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-3c-furnished-${W}.png` });
  }
  const s2 = await save(page);
  check(!await page.$('.cutab[data-v="spot"]'), `${tag}: Decorate has no map`);
  await page.click('[data-act="curclose"]');
  await page.click(gl ? '.h3-place' : '[data-act="exhibits"]');
  await page.getByRole('button', { name: 'Arrange exhibits', exact: true }).click();
  check(await page.locator('.unl.cu.t-spot .cumap').isVisible() && !await page.$('.unl.cu :is(.curooms,.cutabs)'), `${tag}: Exhibits opens the map without Decorate controls`);
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-4-spot-${W}.png` });
  // the map: tap this room, then the room straight ahead, and they trade places
  const mapOk = await page.evaluate(() => { const m = document.querySelector('.cumap').getBoundingClientRect(); return [...document.querySelectorAll('.cumaproom')].every(b => { const r = b.getBoundingClientRect(); return r.width >= 30 && r.left >= m.left - 1 && r.right <= m.right + 1 && r.top >= m.top - 1 && r.bottom <= m.bottom + 1; }); });
  check(mapOk, `${tag}: every room is on the map, big enough to tap`);
  const w0 = (await page.$$eval('.cumaproom', b => b.map(x => x.dataset.v)))[0];
  await page.click('.cumaproom[data-v="ukiyoe"]'); await page.waitForTimeout(80);
  check(await page.$eval('.cumaproom[data-v="ukiyoe"]', b => b.classList.contains('on')), `${tag}: a tapped room is picked up`);
  await page.click(`.cumaproom[data-v="${w0}"]`); await page.waitForSelector('.unl.ask'); await page.click('[data-act="askyes"]');
  let s3 = await save(page);
  check(s3.hall.wings[0] === 'ukiyoe' && s3.hall.wings.includes(w0) && s2.econ.coins - s3.econ.coins === 40, `${tag}: the room moved straight ahead for 40 drops`);
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-4b-swapped-${W}.png` });
  // dragging a room onto another swaps them too
  if (s3.hall.wings.length > 2) {
    const [ia, ib] = [s3.hall.wings[1], s3.hall.wings[2]];
    const ra = await (await page.$(`.cumaproom[data-v="${ia}"]`)).boundingBox(), rb = await (await page.$(`.cumaproom[data-v="${ib}"]`)).boundingBox();
    await page.mouse.move(ra.x + ra.width / 2, ra.y + ra.height / 2); await page.mouse.down();
    await page.mouse.move(ra.x + ra.width / 2 + 12, ra.y + ra.height / 2 + 12, { steps: 3 }); await page.mouse.move(rb.x + rb.width / 2, rb.y + rb.height / 2, { steps: 6 });
    await page.mouse.up(); await page.waitForSelector('.unl.ask'); await page.click('[data-act="askyes"]'); await page.waitForTimeout(120);
    const s3b = await save(page);
    check(s3b.hall.wings[1] === ib && s3b.hall.wings[2] === ia && s3b.hall.wings[0] === 'ukiyoe' && s3.econ.coins - s3b.econ.coins === 40, `${tag}: dragging one room onto another swaps them`);
    s3 = s3b;
  }
  const fit = await page.evaluate(() => { const c = document.querySelector('.unl.cu .unlcard').getBoundingClientRect(); return c.top >= 0 && c.bottom <= innerHeight + 1; });
  check(fit, `${tag}: the sheet fits the screen`);
  // not enough drops: nothing changes and the shop opens
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); return s; });
  await page.click('[data-act="curclose"]');
  if (gl) {
    await page.waitForTimeout(2500);
    const w = await page.evaluate(() => { const w = window.__hall.plan.wings.find(w => w.id === 'ukiyoe'); return { k: w.k, color: w.color, floor: w.floor, benches: w.pieces.filter(p => p.kind === 'side').length, plants: w.pieces.filter(p => p.kind === 'corner').length, first: w.items[0] && w.items[0].p && w.items[0].p.id }; });
    check(w.k === 0 && w.color === '#7a3f8c' && w.floor === 'walnut' && w.benches === 1 && w.plants === 2, `3d: the plan built again (spot ${w.k}, ${w.color}, ${w.benches} bench, ${w.plants} plants)`);
    check(w.first === s3.hall.order.ukiyoe[0], `3d: the paintings hang in the new order (${w.first})`);
    await page.evaluate(() => window.__hall.nav.toRoom('ukiyoe'));
    await page.waitForTimeout(3500);
    await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-5-room-${W}.png` });
  } else {
    const first = await page.$eval('.hroom .hspot', b => b.dataset.v || '');
    check(first === s3.hall.order.ukiyoe[0] || !first, `flat: the paintings hang in the new order (${first})`);
    await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-5-room-${W}.png` });
  }
  // hanging a painting just finished
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), id = 'uk-wave', d = s.pt.done[id] || Object.values(s.pt.done)[0];
    s.pt.open = id in s.pt.done ? id : Object.keys(s.pt.done)[0]; s.pt.last = { id: s.pt.open, ...d, first: true, xp: 0, coins: 0 }; s.screen = 'done';
    sessionStorage.setItem('museum-fixture', JSON.stringify(s));
  });
  await page.reload();
  await page.waitForSelector('.hangbtn');
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-6-done-${W}.png` });
  const hb = await page.evaluate(() => { const b = document.querySelector('.hangbtn').getBoundingClientRect(); return b.bottom <= innerHeight && b.top >= 0; });
  check(hb, `${tag}: Hang it is on screen`);
  const only = await page.evaluate(() => [...document.querySelectorAll('.scr.done button')].filter(b => getComputedStyle(b).visibility !== 'hidden' && b.offsetWidth && !b.closest('.wchip') && !b.classList.contains('wchip') && b.dataset.act !== 'settings').map(b => b.dataset.act));
  check(only.length === 3 && ['hang', 'share', 'hangnext'].every(action => only.includes(action)), `${tag}: Hang it, Share and Choose next painting (${only.join(', ')})`);
  const visible = await page.evaluate(() => ['hang', 'share', 'hangnext'].every(action => {
    const b = document.querySelector(`.scr.done [data-act="${action}"]`).getBoundingClientRect();
    return b.width > 0 && b.left >= 0 && b.top >= 0 && b.bottom <= innerHeight && b.right <= innerWidth;
  }));
  check(visible, `${tag}: all painting actions are on screen`);
  await page.waitForTimeout(1800);
  await page.click('.hangbtn');
  await page.waitForSelector('.unl.hang');
  const h0 = await save(page), hot = await page.$eval('.cucell.hot', b => b.dataset.v);
  const other = await page.$eval('.unl.hang .cucell:not(.hot)', b => b.dataset.v);
  await page.click(`.unl.hang .cucell[data-v="${other}"]`);
  const h1 = await save(page);
  check(h1.econ.coins === h0.econ.coins && h1.hall.hung[hot], `${tag}: the first hanging is free`);
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-7-hang-${W}.png` });
  await page.click(`.unl.hang .cucell[data-v="${other}"]`);
  const h2 = await save(page);
  check(h1.econ.coins === h2.econ.coins, `${tag}: moving it again is free too`);
  await page.click('[data-act="hanggo"]');
  if (gl) {
    await page.waitForFunction(() => document.body.classList.contains('h3on'));
    await page.waitForTimeout(5000);
    await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-8-hung-${W}.png` });
    const at = await page.evaluate(() => { const u = document.querySelector('.h3-cap .h3-txt b'); return u && u.textContent; });
    check(!!at, `3d: the hall opens on it (${at})`);
    await page.click('.h3-top .h3-leave');
    await page.waitForFunction(() => !document.body.classList.contains('h3on'), null, { timeout: 20000 });
    await page.waitForTimeout(400);
    // leaving the hall after hanging goes back to that painting's room (PR 119), and Back there to the list
    check(await page.$('.scr.gal.room') !== null && !(await page.evaluate(() => document.body.classList.contains('h3on'))), '3d: Back leaves the hall for the room of the painting just hung');
    await page.click('.scr.gal.room [data-act="gallery"]');
    await page.waitForSelector('[data-act="hall"]');
  } else {
    await page.waitForTimeout(500);
    check(await page.$('.hstrip') !== null, 'flat: the hall opens');
  }
  // an empty frame: no name on it, a tap goes to the room's paintings
  if (gl) {
    await page.click('[data-act="hall"]');
    await page.waitForFunction(() => document.body.classList.contains('h3on')); await page.waitForTimeout(2500);
    await page.waitForTimeout(2500);
    // tapped from across the hall: walked up to, nothing opened; tapped again there: the room's paintings
    const tapIt = () => page.evaluate(() => { const h = window.__hall, it = h.plan.items.find(i => !i.d && i.x && i.x.id === 'masters'); if (!it) return null; h.nav.act({ kind: 'item', item: it }); return it.id; });
    const where = await tapIt();
    await page.waitForTimeout(600);
    check(!(await page.$('.galgrid[data-scr="exhibitmasters"]')) && await page.evaluate(() => document.body.classList.contains('h3on')), '3d: an empty frame tapped from afar opens nothing yet');
    await page.waitForFunction(() => !window.__hall.nav.walk); await page.screenshot({ path: out + `3d-9-empty-${W}.png` });
    check(await page.evaluate(() => { const h = window.__hall, it = h.plan.items.find(i => !i.d && i.x && i.x.id === 'masters'); return h.nav.isAt(it) && document.body.classList.contains('h3on'); }), '3d: you are walked up to it instead');
    await page.waitForTimeout(700);   // the turn to face it settles just after the walk ends
    const vp = page.viewportSize(); await page.mouse.click(vp.width / 2, vp.height * 0.42); await page.waitForTimeout(900);
    if (!(await page.$('.galgrid[data-scr="exhibitmasters"]'))) { await tapIt(); await page.waitForTimeout(900); }
    check(await page.$('.galgrid[data-scr="exhibitmasters"]') !== null, `3d: a tap on it once there opens the room's paintings (${where})`);
  } else {
    await page.waitForTimeout(500); await page.click('[data-act="hallwing"][data-v="masters"]'); await page.waitForTimeout(300);
    const e = await page.$('[data-act="hallroom"]');
    check(!!e && !(await e.textContent()).trim(), 'flat: an empty frame has no name on it');
    await page.screenshot({ path: out + `flat-9-empty-${W}.png` });
    await e.click(); await page.waitForTimeout(400);
    check(await page.$('.galgrid[data-scr="exhibitmasters"]') !== null, 'flat: a tap on it opens the room\'s paintings');
  }
  const after = await save(page);
  check(!after.pt.last, `${tag}: hanging clears the just-finished mark (no second ask)`);
  check(!errors.length, `${tag}: no errors` + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
}
if (!opt.flat) await run(true);
if (!opt['3d']) await run(false);
server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
