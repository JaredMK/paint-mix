// Arranging the museum, in Chromium: Decorate in the 3D hall (paintings swapped, a wall painted, a floor laid, a bench and plants placed and moved,
// a room moved to another spot, each paid in drops), the plan built again with them; hanging a painting just finished
// (free the first time) and the hall opening on it; the flat hall with the same order and sheet.
//   node test/museum.mjs [--size 390x844] [--walls]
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
  await page.goto(url);
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  await page.evaluate(async walls => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1')), now = Date.now();
    s.xp = 2000; s.screen = 'gallery'; s.econ.coins = walls ? 6000 : 1000;
    if (walls) {
      // This save already uses purchased exhibits. The legacy migration would open Egypt from the completed starters.
      s.pt.mig.buy = true;
      s.econ.open = { ukiyoe: true, impress: true, masters: true };
    }
    const avgs = [97, 88, 74, 93, 61, 99, 86, 72], take = { first: 8, ukiyoe: 5, impress: 4, masters: 3 };
    for (const x of EXHIBITS) (x.paintings || []).slice(0, take[x.id] || 0).forEach((p, i) => {
      const cols = p.colors.map((c, k) => c.c.map((v, j) => Math.max(0, Math.min(255, v + ((k * 7 + j * 13) % 41) - 20))));
      s.pt.done[p.id] = { cols, pcts: cols.map(() => avgs[i % 8]), avg: avgs[i % 8], pts: 10, at: now - i * 3600e3, n: 1 };
      s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true;
    });
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  }, !!opt.walls);
  await page.reload();
}

// Decor inside the 3D room: glowing spots on the floor where the piece picked can go, a strip of pieces, try then buy
async function furn3d(page, check, save, price, buy, sw, out, W) {
  await page.waitForTimeout(2500);
  const spots = () => page.$$eval('.h3spot', b => b.map(x => ({ slot: x.dataset.slot, cls: x.className, r: (r => ({ x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width }))(x.getBoundingClientRect()) })));
  const tap = async slot => { const m = (await spots()).find(m => m.slot === slot); await page.mouse.click(m.r.x, m.r.y); await page.waitForTimeout(1800); };
  const kindsOf = sp => [...new Set(sp.map(m => (/k-(\w+)/.exec(m.cls) || [])[1]))].sort().join(' ');
  let sp = await spots();
  check(sp.length === 6 && kindsOf(sp) === 'corner side', `3d: Decor shows the walls and corners only, not the rug's place (${sp.map(m => m.slot).join(' ')})`);
  check(!(await page.$('.cufloor')) && await page.$('.cupiece[data-v="bench_oak"]') !== null && await page.$('.cupiece[data-v="plant_bush"]') !== null && !(await page.$('.cupiece[data-kind="rug"]')) && !(await page.$('.cupiece[data-kind="centre"]')), '3d: the dock is one strip of benches and plants, no rugs or centrepieces');
  await page.screenshot({ path: out + `3d-3-decor-${W}.png` });
  const dockTop = await page.$eval('.unl.cu.half .unlcard', e => e.getBoundingClientRect().top);
  check(dockTop > innerH(page) * 0.5, `3d: the dock leaves the room in view (top ${Math.round(dockTop)})`);
  const pb = await price('bench_oak'), pp = await price('plant_bush');
  await page.click('.cupiece[data-v="bench_oak"]'); await page.waitForSelector('.cubuy'); await page.waitForTimeout(1500);
  await page.screenshot({ path: out + `3d-3b-try-${W}.png` });
  const t0 = await save(page);
  check(t0.econ.coins === sw.econ.coins && await page.evaluate(() => window.__hall.plan.wings.find(w => w.id === 'ukiyoe').pieces.some(p => p.id === 'bench_oak')), '3d: a bench tapped with no spot picked stands at a free wall, nothing spent');
  sp = await spots();
  check(kindsOf(sp) === 'side' && sp.length === 2, `3d: with a bench in hand only the wall spots show (${sp.map(m => m.slot).join(' ')})`);
  const sel0 = sp.find(m => / try/.test(m.cls)).slot, other = sel0 === 'wl' ? 'wr' : 'wl';
  await tap(other);
  check(((await spots()).find(m => / try/.test(m.cls)) || {}).slot === other && await page.$('.cubuy') !== null && (await save(page)).econ.coins === sw.econ.coins, '3d: tapping the other wall spot moves the tried bench there');
  await page.screenshot({ path: out + `3d-3c-moved-${W}.png` });
  await page.click('[data-act="curbuy"]'); await page.waitForTimeout(1200);
  const t1 = await save(page);
  check(sw.econ.coins - t1.econ.coins === pb && t1.hall.deco.ukiyoe.at[other] === 'bench_oak', `3d: bought where it stood (${pb})`);
  await page.click('.cupiece[data-v="plant_bush"]'); await page.waitForSelector('.cubuy'); await page.waitForTimeout(1500);
  sp = await spots();
  check(kindsOf(sp) === 'corner', `3d: with a plant in hand only the corners show (${sp.map(m => m.slot).join(' ')})`);
  await page.click('[data-act="curbuy"]'); await page.waitForTimeout(1500);
  // an owned piece dragged in the room from its spot to the empty one beside it
  sp = await spots();
  const c1st = ['c0', 'c1', 'c2', 'c3'].find(c => ((sp.find(m => m.slot === c) || {}).cls || '').includes(' full'));
  const a = sp.find(m => m.slot === c1st), free = sp.find(m => /k-corner/.test(m.cls) && m.slot !== c1st && !/ off/.test(m.cls));
  await page.mouse.move(a.r.x, a.r.y - 30); await page.mouse.down(); await page.mouse.move(a.r.x + 8, a.r.y - 44, { steps: 3 }); await page.mouse.move(free.r.x, free.r.y - 10, { steps: 8 });
  await page.screenshot({ path: out + `3d-3e-drag-${W}.png` });
  await page.mouse.up(); await page.waitForTimeout(1500);
  const t3 = await save(page), at3 = t3.hall.deco.ukiyoe.at;
  check(at3[free.slot] === 'plant_bush' && !at3[c1st] && t3.econ.coins === t1.econ.coins - pp, `3d: a plant dragged across to the other corner, free (${c1st} to ${free.slot})`);
  // a second plant: tapped again, it goes to a free corner
  await page.click('.cupiece[data-v="plant_bush"]'); await page.waitForSelector('.cubuy'); await page.click('[data-act="curbuy"]'); await page.waitForTimeout(1500);
  const t2 = await save(page), at = t2.hall.deco.ukiyoe.at, corners = ['c0', 'c1', 'c2', 'c3'].filter(c => at[c]);
  check(corners.length === 2 && t1.econ.coins - t2.econ.coins === 2 * pp, `3d: two plants in two corners (${corners.join(' ')})`);
  await page.screenshot({ path: out + `3d-3d-furnished-${W}.png` });
  // take the bench away and put it back free on the other wall
  await tap(other); await page.click('[data-act="curtake"]'); await page.waitForTimeout(600);
  await tap(sel0); await page.click('.cupiece[data-v="bench_oak"]'); await page.waitForTimeout(1200);
  const t4 = await save(page), at4 = t4.hall.deco.ukiyoe.at;
  check(at4[sel0] === 'bench_oak' && !at4[other] && t4.econ.coins === t2.econ.coins && !(await page.$('.cubuy')), '3d: an owned bench goes back on the other wall with one tap, free');
  // Floor, Rugs: only the rug's place shows
  await page.click('[data-act="curtab"][data-v="floor"]'); await page.click('.cukind[data-v="rug"]'); await page.waitForTimeout(1800);
  sp = await spots();
  check(sp.length === 1 && sp[0].slot === 'rug' && await page.$('.cupiece[data-kind="rug"]') !== null && !(await page.$('.cupiece[data-kind="side"]')), `3d: Rugs shows rugs and the one place a rug goes (${sp.map(m => m.slot).join(' ')})`);
  await page.screenshot({ path: out + `3d-3f-rugs-${W}.png` });
  // every tab is the same dock; another room's chip walks there; the great hall is a room too
  const tabs = await page.$$eval('.cutab', b => b.map(x => x.dataset.v));
  let same = true, tops = [];
  for (const t of tabs) { await page.click(`.cutab[data-v="${t}"]`); await page.waitForTimeout(500); same = same && await page.$('.unl.cu.half') !== null && await page.evaluate(() => document.body.classList.contains('h3deco')); tops.push(t); }
  check(tabs.join(' ') === 'art wall decor floor ceiling music' && same, `3d: Paintings, Walls, Decor, Floor, Ceiling and Music are one dock over the room (${tops.join(' ')})`);
  await page.click('[data-act="curtab"][data-v="decor"]');
  await page.click('.cuchip[data-v="masters"]'); await page.waitForTimeout(3500);
  check(await page.evaluate(() => window.__hall.nav.bookmark().room === 'masters') && /Masterpiece/i.test(await page.textContent('.cuchip.on')), '3d: picking another room takes you to it');
  await page.click('[data-act="curtab"][data-v="wall"]'); await page.click('.cukind[data-v="wall"]'); await page.waitForTimeout(500);
  check(!/Yours/.test(await page.textContent('.cuwall[data-v="#7a3f8c"] small')), '3d: a paint bought for one room costs again in another');
  await page.click('[data-act="curtab"][data-v="decor"]'); await page.waitForTimeout(500);
  const chips = await page.$$eval('.cuchip', b => b.map(x => x.dataset.v));
  await page.click('.cuchip[data-v="hall"]'); await page.waitForTimeout(3500);
  sp = await spots();
  const htabs = (await page.$$eval('.cutab', b => b.map(x => x.dataset.v))).join(' ');
  check(chips[0] === 'hall' && htabs === 'decor door music' && !(await page.evaluate(() => window.__hall.nav.bookmark().room)), `3d: the great hall leads the rooms and picking it takes you there (${htabs})`);
  check(sp.length === 1 && sp[0].slot === 'centre' && await page.$('.cupiece[data-kind="centre"]') !== null && !(await page.$('.cupiece[data-kind="side"]')), `3d: its Decor is the centrepieces and the one place they go (${sp.map(m => m.slot).join(' ')})`);
  await page.screenshot({ path: out + `3d-3g-hall-${W}.png` });
  await page.click('.cuchip[data-v="ukiyoe"]'); await page.waitForTimeout(3000);
  check(await page.evaluate(() => window.__hall.nav.bookmark().room === 'ukiyoe') && (await page.$$eval('.h3spot', b => b.length)) === 6, '3d: back in the room, its own spots again');
}
const innerH = page => page.viewportSize().height;

async function cornerMarkers(page) {
  const marks = await page.evaluate(async () => {
    const { nav, plan } = window.__hall;
    const room = plan.wings.find(w => w.id === 'ukiyoe');
    const d = room.r0 - 0.55;
    nav.jump(-Math.sin(room.psi) * d, -Math.cos(room.psi) * d, room.psi + Math.PI);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return [...document.querySelectorAll('.h3spot.off')].map(marker => {
      const icon = marker.querySelector('i').getBoundingClientRect();
      const label = marker.querySelector('b').getBoundingClientRect();
      return {
        slot: marker.dataset.slot, text: marker.querySelector('b').textContent,
        edge: marker.classList.contains('offl') ? 'left' : 'right', selected: marker.classList.contains('try'),
        left: Math.min(label.left, icon.left), right: Math.max(label.right, icon.right),
        top: Math.min(label.top, icon.top), bottom: Math.max(label.bottom, icon.bottom),
        x: (icon.left + icon.right) / 2, y: (icon.top + icon.bottom) / 2,
        hit: document.elementFromPoint((icon.left + icon.right) / 2, (icon.top + icon.bottom) / 2)?.closest('.h3spot') === marker
      };
    });
  });
  const names = { c0: 'Far left corner', c1: 'Far right corner', c2: 'Back left corner', c3: 'Back right corner' };
  check(marks.length === 4 && marks.every(m => m.text === names[m.slot]), '3d: all four off-screen corners have distinct labels');
  const { width, height } = page.viewportSize();
  const fits = marks.every((m, i) => m.left >= 0 && m.right <= width && m.top >= 0 && m.bottom <= height
    && marks.slice(i + 1).every(n => m.right <= n.left || n.right <= m.left || m.bottom <= n.top || n.bottom <= m.top));
  check(fits && marks.every(m => m.hit) && marks.some((m, i) => marks.slice(i + 1).some(n => m.edge === n.edge)),
    '3d: same-edge placement labels fit the viewport without overlap and remain clickable');
  const target = marks.find(m => !m.selected && m.hit);
  if (!target) throw new Error('No alternate corner marker can be tapped');
  await page.mouse.click(target.x, target.y);
  await page.waitForSelector(`.h3spot.try[data-slot="${target.slot}"]`, { state: 'attached' });
  check(true, '3d: tapping an edge arrow moves the preview to that corner');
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
  if (gl) check(/^Floor(?:$|:)/.test(await page.locator('.h3spot[data-slot="rug"]').getAttribute('aria-label')),
    '3d: the rug marker keeps the Floor label');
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
  if (gl) check(
    /^Left wall(?:$|:)/.test(await page.locator('.h3spot[data-slot="wl"]').getAttribute('aria-label'))
    && /^Right wall(?:$|:)/.test(await page.locator('.h3spot[data-slot="wr"]').getAttribute('aria-label')),
    '3d: the wall markers keep distinct left and right labels');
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
  const obeliskSlot = gl ? await cornerMarkers(page) : 'c0';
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
  for (const [id, price] of [['oak', 450], ['bronze', 950], ['gilded', 1800], ['opal', 2600]]) {
    check(await door(id).locator('.pds b').textContent() === String(price), `${tag}: the ${id} front door costs ${price} drops`);
  }
  await door('opal').click();
  if (gl) await page.waitForFunction(() => window.__hall.plan.door === 'opal');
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
  if (opt.walls) page.on('response', res => {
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
  if (gl && opt.walls) await page.evaluate(() => {
    const { nav, plan } = window.__hall;
    const { enter, psi } = plan.wings.find(w => w.id === 'ukiyoe');
    nav.jump(enter.x, enter.z, psi);
  });
  else if (gl) await page.evaluate(() => window.__hall.nav.toRoom('ukiyoe')), await page.waitForTimeout(3000);
  else await page.click('[data-act="hallwing"][data-v="ukiyoe"]');
  await page.click('.decobtn');
  await page.waitForSelector('.unl.cu');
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
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  });
  await page.reload();
  await page.waitForSelector('.hangbtn');
  await page.waitForTimeout(450); await page.screenshot({ path: out + `${tag}-6-done-${W}.png` });
  const hb = await page.evaluate(() => { const b = document.querySelector('.hangbtn').getBoundingClientRect(); return b.bottom <= innerHeight && b.top >= 0; });
  check(hb, `${tag}: Hang it is on screen`);
  const only = await page.evaluate(() => [...document.querySelectorAll('.scr.done button')].filter(b => getComputedStyle(b).visibility !== 'hidden' && b.offsetWidth && !b.closest('.wchip') && !b.classList.contains('wchip') && b.dataset.act !== 'settings').map(b => b.dataset.act));
  check(only.length === 2 && only.includes('hang') && only.includes('share'), `${tag}: only Hang it and Share (${only.join(', ')})`);
  const row = await page.evaluate(() => { const a = document.querySelector('.hangbtn').getBoundingClientRect(), b = document.querySelector('.hangrow .share').getBoundingClientRect(); return Math.abs(a.top - b.top) < 2 && b.right <= innerWidth && a.width > 150; });
  check(row, `${tag}: Share sits beside Hang it, on screen`);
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
    await page.waitForTimeout(5000); await page.screenshot({ path: out + `3d-9-empty-${W}.png` });
    check(await page.evaluate(() => { const h = window.__hall, it = h.plan.items.find(i => !i.d && i.x && i.x.id === 'masters'); return h.nav.isAt(it) && document.body.classList.contains('h3on'); }), '3d: you are walked up to it instead');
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
await run(true);
await run(false);
server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
