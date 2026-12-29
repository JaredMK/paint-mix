// Renders the caption overlay (comp/overlay.html) frame by frame to transparent PNGs.
// usage: node comp/overlay.mjs <reels|store> <soon|now> <fps> <scale> <outdir> <label.png>   (label.png: the logo label scene C saves)
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const [cut = 'reels', variant = 'soon', fps = '60', scale = '1', OUT, label] = process.argv.slice(2);
if (!OUT || !label) { console.error('usage: node comp/overlay.mjs <reels|store> <soon|now> <fps> <scale> <outdir> <label.png>'); process.exit(1); }
const TL = JSON.parse(fs.readFileSync(new URL('./timeline.json', import.meta.url), 'utf8')), W = cut === 'store' ? 886 : 1080, H = 1920;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined }), ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: +scale }), page = await ctx.newPage();
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..'), types = { '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.html': 'text/html' };
await page.route('**/*', r => { const u = new URL(r.request().url()); if (u.pathname === '/__t/overlay.html') return r.fulfill({ path: new URL('./overlay.html', import.meta.url).pathname, contentType: 'text/html' }); if (u.pathname === '/__t/label.png') return r.fulfill({ path: label, contentType: 'image/png' }); const f = path.join(REPO, decodeURIComponent(u.pathname.slice(1))); return fs.existsSync(f) ? r.fulfill({ path: f, contentType: types[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
await page.goto(`https://palette.test/__t/overlay.html?cut=${cut}&var=${variant}&label=${encodeURIComponent('/__t/label.png')}&tl=${encodeURIComponent(JSON.stringify(TL))}`);
await page.evaluate(() => Promise.all([document.fonts.load('100px "Titan One"'), document.fonts.load('700 40px "Karla"'), document.fonts.ready, new Promise(ok => { const i = document.getElementById('logoimg'); if (i.complete) ok(); else i.onload = i.onerror = ok; })]));
const N = Math.round(TL.dur * +fps), map = []; let last = '', lastFile = null, made = 0;
for (let f = 0; f < N; f++) {
  const sig = await page.evaluate(t => { seek(t); return [...document.querySelectorAll('#dim, #stage [style]')].map(e => e.getAttribute('style')).join('|'); }, f / +fps);
  const vis = await page.evaluate(() => [...document.querySelectorAll('.cap')].some(e => e.style.visibility !== 'hidden' && e.textContent.trim() && +getComputedStyle(e).opacity > 0 && [...e.querySelectorAll('.w, .tag')].some(w => +getComputedStyle(w).opacity > 0.001)) || +document.getElementById('dim').style.opacity > 0.001 || +document.getElementById('logo').style.opacity > 0);
  if (!vis) { map.push(null); last = ''; continue; }
  if (sig !== last) { lastFile = `o${String(f).padStart(5, '0')}.png`; await page.screenshot({ path: `${OUT}/${lastFile}`, omitBackground: true, type: 'png' }); last = sig; made++; }
  map.push(lastFile);
}
fs.writeFileSync(`${OUT}/frames.json`, JSON.stringify({ fps: +fps, cut, W: Math.round(W * +scale), H: Math.round(H * +scale), map }));
console.log('overlay frames', N, 'pngs', made); await browser.close();
