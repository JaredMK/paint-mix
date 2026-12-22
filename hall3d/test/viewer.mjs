// A finished painting full screen (src/viewer.js), in Chromium: from the finished screen (yours and the original) and
// the flat hall's close-up; a double tap zooms in and out, a pinch zooms, a drag pans and stays inside the painting,
// the viewBox is set sharp once it rests, Escape and the close button put it away. Shots to hall3d/shots/viewer.
//   node test/viewer.mjs [--size 390x844]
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
const root = new URL('../../', import.meta.url).pathname, out = new URL('../shots/viewer/', import.meta.url).pathname;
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

const browser = await chromium.launch({ args: ['--disable-webgl', '--disable-3d-apis'] });   // the flat hall
const ctx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await seedOnReload(page);
await page.route('https://firestore.googleapis.com/**', route => route.fulfill({ json: { fields: {} } }));
await page.goto(url);
await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
const ID = await page.evaluate(async () => {
  const { EXHIBITS } = await import('/src/exhibits.js');
  const s = JSON.parse(localStorage.getItem('paintmix.v1'));
  const x = EXHIBITS.find(x => x.id === 'ukiyoe'), p = x.paintings[0];
  s.xp = 2000; s.econ = s.econ || {}; s.econ.open = Object.assign(s.econ.open || {}, { [x.id]: true }); s.screen = 'done'; s.pt.open = p.id; s.pt.room = x.id; s.pt.seen[x.id] = true; s.pt.warmed[x.id] = true;
  s.pt.done[p.id] = { cols: p.colors.map(c => c.c), pcts: p.colors.map(() => 96), avg: 96, pts: 10, at: Date.now(), n: 1 };
  sessionStorage.setItem('museum-fixture', JSON.stringify(s));
  return p.id;
});
await page.reload();
await page.waitForSelector('.dpair [data-v="yours"]');
await page.screenshot({ path: out + `1-done-${W}.png` });
const cdp = await ctx.newCDPSession(page);
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
const vb = () => page.evaluate(() => document.querySelector('.pv svg').getAttribute('viewBox').split(' ').map(Number));
const isZoomed = () => page.evaluate(() => document.querySelector('.pv').classList.contains('zoomed'));

// yours, from the finished screen
await page.click('.dpair [data-v="yours"]');
await page.waitForSelector('.pv.on'); await page.waitForTimeout(400);
check(await page.evaluate(() => document.querySelector('.pvcap b').textContent.length > 0 && /by you/.test(document.querySelector('.pvcap small').textContent)), 'yours opens full screen, named');
const full = await vb();
await page.waitForFunction(() => document.querySelector('.pv svg').classList.contains('hd'), null, { timeout: 5000 }).catch(() => {});
check(await page.evaluate(id => { const s = document.querySelector('.pv svg'), h = [...s.querySelectorAll('image')].map(i => i.getAttribute('href'));
  return s.classList.contains('hd') && h.includes(`art/hd/${id}-p.webp`) && h.includes(`art/hd/${id}-m.webp`) && !h.some(x => x.startsWith(`art/${id}-`)); }, ID), 'the sharp brushwork (art/hd) swaps in');
await page.screenshot({ path: out + `2-full-${W}.png` });
// double tap: zoom in about the tap
await touch('touchStart', [[W / 2, H / 2]]); await touch('touchEnd', []);
await page.waitForTimeout(80);
await touch('touchStart', [[W / 2, H / 2]]); await touch('touchEnd', []);
await page.waitForTimeout(500);
const z = await vb();
check(await isZoomed() && z[2] < full[2] / 2.5, `double tap zooms in (${(full[2] / z[2]).toFixed(1)}x)`);
await page.screenshot({ path: out + `3-double-${W}.png` });
// drag a long way: stays inside the painting
await touch('touchStart', [[50, 300]]);
for (let i = 1; i <= 10; i++) await touch('touchMove', [[50 + i * 120, 300 + i * 80]]);
await touch('touchEnd', []); await page.waitForTimeout(250);
const d = await vb();
check(d[0] >= -0.01 && (d[1] >= -0.01 || d[3] > 150), `drag pans and stops at the painting's edge (${d[0].toFixed(1)}, ${d[1].toFixed(1)})`);
check(await page.evaluate(() => !document.querySelector('.pv svg').style.transform), 'sharp again once it rests (viewBox, no transform)');
// pinch out further
await touch('touchStart', [[W / 2 - 30, H / 2], [W / 2 + 30, H / 2]]);
for (let i = 1; i <= 8; i++) await touch('touchMove', [[W / 2 - 30 - i * 15, H / 2], [W / 2 + 30 + i * 15, H / 2]]);
await touch('touchEnd', []); await page.waitForTimeout(250);
const p2 = await vb();
check(p2[2] < d[2] * 0.6, `pinch zooms in (${(full[2] / p2[2]).toFixed(1)}x)`);
await page.screenshot({ path: out + `4-pinch-${W}.png` });
// double tap again: back to the whole painting
await touch('touchStart', [[W / 2, H / 2]]); await touch('touchEnd', []); await page.waitForTimeout(80);
await touch('touchStart', [[W / 2, H / 2]]); await touch('touchEnd', []); await page.waitForTimeout(500);
check(!(await isZoomed()), 'double tap again shows the whole painting');
// one tap hides the name and the close button
await touch('touchStart', [[W / 2, H / 2]]); await touch('touchEnd', []); await page.waitForTimeout(450);
check(await page.evaluate(() => document.querySelector('.pv').classList.contains('bare')), 'a tap hides the name and close button');
await touch('touchStart', [[W / 2, H / 2]]); await touch('touchEnd', []); await page.waitForTimeout(450);
await page.click('.pvx'); await page.waitForTimeout(350);
check(!(await page.$('.pv')), 'the close button puts it away');
check(await page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).screen === 'done'), 'still on the finished screen');
// the original
await page.click('.dpair [data-v="orig"]'); await page.waitForSelector('.pv.on'); await page.waitForTimeout(300);
check(await page.evaluate(() => /original/i.test(document.querySelector('.pvcap small').textContent)), 'the original opens too');
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
check(!(await page.$('.pv')), 'Escape puts it away');
// the flat hall's close-up
await page.evaluate(id => { const s = JSON.parse(localStorage.getItem('paintmix.v1')); s.screen = 'gallery'; s.hall = Object.assign(s.hall || {}, { wing: 'ukiyoe' }); sessionStorage.setItem('museum-fixture', JSON.stringify(s)); }, ID);
await page.reload();
await page.waitForSelector('[data-act="hall"]'); await page.click('[data-act="hall"]'); await page.waitForTimeout(800);
await page.click('[data-act="hallpick"]'); await page.waitForTimeout(500);
await page.screenshot({ path: out + `5-close-${W}.png` });
await page.click('.hclose [data-act="view"]'); await page.waitForSelector('.pv.on'); await page.waitForTimeout(300);
check(true, 'the hall close-up opens it full screen');
await page.screenshot({ path: out + `6-hall-full-${W}.png` });
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
check(!errors.length, 'no errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
await browser.close(); server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
