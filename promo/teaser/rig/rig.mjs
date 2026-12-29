// Shared filming rig: serves the game from the repo, opens a phone-sized page.
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');      // promo/teaser/rig is three folders into the repository
export const ORIGIN = 'https://palette.test';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.wasm': 'application/wasm', '.ico': 'image/x-icon' };

// Runs in the page before the game: (1) Math.random from a seed, so two filming passes are the same;
// (2) every AudioContext the game makes is an offline one that the filming loop renders in step with the frames,
//     so the game's own sounds are recorded exactly where they play.
function inPage({ seed, audio, maxSec }) {
  if (seed != null) { let a = seed >>> 0; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  if (audio && window.OfflineAudioContext) {
    const OAC = window.OfflineAudioContext, SR = 48000, list = window.__audio = [];
    function Fake() {
      const ctx = new OAC(2, SR * maxSec, SR), rec = { ctx, born: performance.now(), t: 0, frame: 0, started: false, done: null, rs: null, rr: null };
      rec.rs = ctx.suspend.bind(ctx); rec.rr = ctx.resume.bind(ctx); list.push(rec);
      Object.defineProperty(ctx, 'state', { get: () => 'running', configurable: true });
      ctx.resume = () => Promise.resolve(); ctx.suspend = () => Promise.resolve(); ctx.close = () => Promise.resolve();
      return ctx;
    }
    window.AudioContext = window.webkitAudioContext = Fake;
    window.__audioAdvance = async ms => {
      for (const r of list) {
        if (r.over) continue;
        r.t += ms / 1000; const next = Math.round(r.t * SR / 128);
        if (next <= r.frame) continue;
        if (next * 128 >= SR * maxSec - 128) { r.over = true; continue; }
        const p = r.rs(next * 128 / SR);
        if (!r.started) { r.started = true; r.done = r.ctx.startRendering(); } else r.rr();
        await p; r.frame = next;
      }
      return list.map(r => r.t);
    };
    window.__audioNow = () => list.map(r => ({ t: r.t, born: r.born }));
    // the rendered sound of context i from `from` to `to` seconds (its own clock), as 16-bit stereo PCM in base64 pieces
    window.__audioDump = async (i, from, to) => {
      const r = list[i]; if (!r || !r.started) return null;
      if (!r.buf) { r.over = true; r.rr(); r.buf = await r.done; }
      const a = Math.max(0, Math.floor(from * SR)), b = Math.min(r.buf.length, Math.ceil(to * SR)), n = Math.max(0, b - a);
      const L = r.buf.getChannelData(0), R = r.buf.getChannelData(1), out = new Int16Array(n * 2);
      for (let k = 0; k < n; k++) { out[2 * k] = Math.max(-32768, Math.min(32767, Math.round(L[a + k] * 32767))); out[2 * k + 1] = Math.max(-32768, Math.min(32767, Math.round(R[a + k] * 32767))); }
      const u8 = new Uint8Array(out.buffer); let s = ''; const parts = [];
      for (let k = 0; k < u8.length; k += 0x8000) parts.push(btoa(String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000))));
      return { sr: SR, n, parts };
    };
  }
}

export async function open({ width = 390, height = 845, dpr = 2, time = null, save = null, hash = '', args = [], tz = 'America/New_York', prefs = null, seed = null, audio = false, maxSec = 200, patch = {}, extra = {} } = {}) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', ...args] });
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, serviceWorkers: 'block', timezoneId: tz, hasTouch: true, isMobile: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push('console: ' + m.text()); });
  page.setDefaultTimeout(30000);
  await page.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.origin !== ORIGIN) return r.abort();
    const rel = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname.slice(1));
    if (extra[rel]) return r.fulfill({ body: extra[rel].body, contentType: extra[rel].type || 'text/html' });
    const f = path.join(REPO, rel);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: 'no' });
    if (patch[rel]) return r.fulfill({ body: patch[rel](fs.readFileSync(f, 'utf8')), contentType: TYPES[path.extname(f)] });
    return r.fulfill({ path: f, contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  if (time !== null) { await page.clock.install({ time }); await page.clock.pauseAt(time + 10); }
  await page.addInitScript(inPage, { seed, audio, maxSec });
  if (save || prefs) await page.addInitScript(([x, p]) => { if (!sessionStorage.__set) { sessionStorage.__set = 1; if (x) localStorage.setItem('paintmix.v1', x); if (p) localStorage.setItem('paintmix.prefs', p); } }, [save ? (typeof save === 'string' ? save : JSON.stringify(save)) : null, prefs ? JSON.stringify(prefs) : null]);
  await page.goto(ORIGIN + '/' + hash);
  return { browser, ctx, page, errors, save: () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1'))) };
}

export function writeWav(file, dump) {
  const data = Buffer.concat(dump.parts.map(p => Buffer.from(p, 'base64'))), h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(dump.sr, 24); h.writeUInt32LE(dump.sr * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(file, Buffer.concat([h, data]));
}
