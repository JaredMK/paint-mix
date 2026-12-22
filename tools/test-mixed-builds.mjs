// node tools/test-mixed-builds.mjs — a deploy whose files reach the phone a few at a time, as GitHub's edge can serve them.
// The last build stays whole until the new one is, a phone already holding a mix mends itself, and the save survives.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { chromium } from 'playwright';
import { BUILD } from '../src/build.js';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json' };
const OLD = 'pm-v1', dates = { old: 'Tue, 22 Dec 2026 14:42:46 GMT', now: 'Tue, 22 Dec 2026 14:44:46 GMT' };
const legacy = process.argv[2];      // a git ref's sw.js and boot.js, to see the failure this guards against
const { execFileSync } = await import('node:child_process');
const at = file => legacy && ['sw.js', 'src/boot.js'].includes(file) ? execFileSync('git', ['show', `${legacy}:${file}`]) : readFile(new URL('../' + file, import.meta.url));

let edge = () => 'old', offline = false;      // which build the edge holds of a file
const server = createServer(async (req, res) => {
  const file = new URL(req.url, 'http://localhost').pathname.slice('/paint-mix/'.length) || 'index.html';
  if (offline) return req.socket.destroy();
  try {
    let data = await at(file);
    const build = edge(file);
    if (build === 'old') {
      if (file === 'sw.js' || file === 'src/build.js') data = String(data).replace(/'pm-v\d+'/, `'${OLD}'`);
      if (file === 'src/econ.js') data = String(data).replace('export function loadEcon', 'export const loadEconomy = loadEcon;\nfunction loadEcon');
      if (file === 'src/app.js') data = String(data).replace(/\bloadEcon\b(?=[^}]*\} from '\.\/econ\.js')/, 'loadEconomy as loadEcon');
    }
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'max-age=600',
      'Last-Modified': dates[build], 'Content-Security-Policy': "connect-src 'self'" });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { res.writeHead(404).end(); }
});

const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {});
const mix = file => file === 'src/econ.js' ? 'old' : 'now';
const home = page => page.locator('.scr.home').waitFor({ timeout: 40000 });
const build = page => page.evaluate(async () => (await (await fetch('src/build.js')).text()).match(/pm-v\d+/)[0]);
const update = page => page.evaluate(async () => {
  const reg = await navigator.serviceWorker.ready;
  await reg.update().catch(() => {});
  const next = reg.installing || reg.waiting;
  if (next) await new Promise(done => { const look = () => { if (['activated', 'redundant'].includes(next.state)) done(); }; next.addEventListener('statechange', look); look(); });
});
const xp = page => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).xp);
async function start() {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base + 'privacy.html');
  await page.evaluate(() => { localStorage.setItem('paintmix.prefs', '{"music":false}'); localStorage.setItem('paintmix.v1', '{"v":1,"e":4,"xp":70,"rounds":30,"screen":"home"}'); });
  return { context, page };
}
let base;
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}/paint-mix/`;

  // An update while the edge still holds one of the old files.
  let { context, page } = await start();
  await page.goto(base); await home(page);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  edge = mix;
  await update(page);
  await page.goto(base);
  await home(page);
  assert.equal(await build(page), OLD, 'the last build stays while the new one is not whole');
  edge = () => 'now';
  await update(page);
  await page.goto(base); await home(page);
  assert.equal(await build(page), BUILD, 'then the new one takes over');
  assert.equal(await xp(page), 70);
  console.log('An update caught halfway keeps the last build, then moves on.');

  // A phone whose worker already holds a mix of this very build.
  await page.goto(base + 'privacy.html');
  const breakCache = () => page.evaluate(async () => {
    const name = (await caches.keys()).find(n => n.startsWith('perfect-palette:')), cache = await caches.open(name);
    const text = (await (await cache.match('src/econ.js')).text()).replace('export function loadEcon', 'function loadEcon');
    await cache.put('src/econ.js', new Response(text, { headers: { 'Content-Type': 'text/javascript' } }));
  });
  await breakCache();
  await page.close();
  page = await context.newPage();      // not from the page's memory
  offline = true;
  await page.goto(base);
  await page.getByText('Perfect Palette couldn’t open.').waitFor();
  await page.locator('.boot-screen small').getByText('loadEcon').waitFor();
  assert.ok(await page.evaluate(async () => (await caches.keys()).length), 'offline, nothing is thrown away');
  offline = false;
  await page.reload();
  await home(page);
  assert.equal(await xp(page), 70, 'the save is kept');
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 40000 });
  await context.close();
  console.log('A phone holding a mix mends itself once online, save kept.');

  // No worker yet, and the browser's own cache holds an old file.
  ({ context, page } = await start());
  edge = () => 'old';
  await page.evaluate(() => fetch('src/econ.js'));
  edge = () => 'now';
  await page.goto(base);
  await home(page);
  assert.equal(await xp(page), 70);
  await context.close();
  console.log('A first visit with a stale file in the browser cache recovers.');
} finally { server.close(); server.closeAllConnections(); await browser.close(); }
