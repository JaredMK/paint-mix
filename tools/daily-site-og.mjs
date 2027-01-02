// node tools/daily-site-og.mjs [first last] — draws the picture a link to the daily shows when it is texted or posted, one
// for every color in the list (daily/og/N.png, N the color's place in the list) and daily/og.png, the plain one. Each shows
// that day's color, brushed as on the board, so the link shows the color there is to match. The "Daily link picture"
// workflow points index.html at today's every night. Run it again after a change to the days, the mixing or the look
// (needs Pillow for the small files: pip install pillow).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { DAY_COUNT } from '../daily/game.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OUT = ROOT + 'daily/og/', TMP = '/tmp/daily-og/';
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });
const [first = 0, last = DAY_COUNT - 1] = process.argv.slice(2).map(Number);
const PAGE = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: S; src: url(font.woff2); font-weight: 400 900; }
* { margin: 0; box-sizing: border-box; } body { width: 1200px; height: 630px; background: #fbfaf6; font-family: S; color: #121212; position: relative; overflow: hidden; }
h1 { position: absolute; left: 70px; top: 150px; font-size: 104px; font-weight: 800; letter-spacing: -.045em; line-height: .96; }
p { position: absolute; left: 76px; top: 378px; font-size: 35px; line-height: 1.25; font-weight: 600; }
.r { position: absolute; left: 76px; top: 498px; display: flex; gap: 14px; } .r i { width: 54px; height: 54px; border-radius: 50%; } .r i:last-child { box-shadow: inset 0 0 0 2px #cfccc2; }
canvas { position: absolute; left: 596px; top: 46px; width: 560px; height: 538px; } svg { position: absolute; left: 596px; top: 46px; width: 560px; height: 538px; }
.lg { position: absolute; left: 70px; top: 146px; display: grid; gap: 12px; } .lg svg { position: static; display: block; width: auto; height: 90px; overflow: visible; }
</style><p>Mix paints to match<br>today’s color.</p><div class="r"></div><canvas></canvas><svg viewBox="0 0 560 538"><path fill="#fff"/></svg><div class="lg"></div>
<script type="module">
import { coat } from './coat.js'; import { PAINTS, dayRecipe, mixOf } from './game.js';
document.querySelector('.r').innerHTML = PAINTS.map(p => '<i style="background:rgb(' + p[2] + ')"></i>').join('');
// the round you mix in: not quite a circle, as on the board
const N = 90, P = []; for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2, r = 172 * (1 + .012 * Math.sin(2 * a + .8) + .013 * Math.sin(3 * a + 2.4) + .012 * Math.sin(5 * a + 2.8)); P.push((280 + r * Math.cos(a)).toFixed(1) + ' ' + (269 + r * Math.sin(a)).toFixed(1)); }
document.querySelector('path').setAttribute('d', 'M' + P.join('L') + 'z');
window.draw = n => { const cv = document.querySelector('canvas'); cv.width = 1120; cv.height = 1076; cv.getContext('2d').drawImage(coat(1120, 1076, mixOf(dayRecipe(n)), { seed: n + 3, u: 2, end: 13 }), 0, 0); };
// the logo (daily/logo.svg: its shadows, then its letters), set on two lines: KROMA over MIX
const lg = document.querySelector('.lg'), src = await (await fetch('logo.svg')).text();
for (const [a, b] of [[0, 5], [5, 8]]) { lg.insertAdjacentHTML('beforeend', src); const s = lg.lastElementChild, sh = [...s.querySelectorAll('g path')], up = [...s.querySelectorAll('svg > path')];
  [sh, up].forEach(L => L.forEach((e, i) => { if (i < a || i >= b) e.remove(); })); const q = s.getBBox(), v = s.viewBox.baseVal; s.setAttribute('viewBox', [q.x - 2, v.y, q.width + 4, v.height].join(' ')); }
await document.fonts.load('800 100px S'); await document.fonts.load('600 30px S'); window.ready = true;
</script>`;
const b = await chromium.launch();
const work = async part => {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.route('**/*', r => { const u = new URL(r.request().url()); if (u.pathname === '/daily/og-page') return r.fulfill({ contentType: 'text/html', body: PAGE }); return r.fulfill({ path: ROOT + u.pathname.slice(1) }); });
  await p.goto('https://color.test/daily/og-page'); await p.waitForFunction('window.ready');
  for (const n of part) { await p.evaluate(x => window.draw(x), n); await p.screenshot({ path: `${TMP}${n}.png` }); }
  await p.close();
};
const all = []; for (let n = first; n <= last; n++) all.push(n);
await Promise.all([0, 1, 2, 3].map(k => work(all.filter((_, i) => i % 4 === k)))); await b.close();
// 128 colors: enough for flat paint, type and the logo (64 dulled the paint dots beside it), and still small
execFileSync('python3', ['-c', `
import sys
from PIL import Image
for n in range(${first}, ${last} + 1):
    Image.open('${TMP}%d.png' % n).convert('RGB').quantize(128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save('${OUT}%d.png' % n, optimize=True)
`]);
if (first === 0) fs.copyFileSync(`${OUT}0.png`, ROOT + 'daily/og.png');
console.log(`daily link pictures: ${all.length} in daily/og/`);
