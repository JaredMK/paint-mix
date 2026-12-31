// node tools/daily-site-bg.mjs [dir] — draws the daily site's paint splotches (bg.png, bg-wide.png, in /tmp/bg unless given
// a dir); save them as daily/bg.webp and daily/bg-wide.webp. Perfect Palette's flat, pale splotches, one dry coat each: no
// light, shadow or drips (Jared, 2026-12-31: those looked wet; torn edges looked like crumpled paper).
import fs from 'node:fs';
import { chromium } from 'playwright';
const out = process.argv[2] || '/tmp/bg'; fs.mkdirSync(out, { recursive: true });
let s = 23; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
function splot(cx, cy, R, c) {                      // a pool, lobes run into it, drops thrown clear, as on Perfect Palette's pages
  let o = `<circle cx="${cx}" cy="${cy}" r="${R}"/>`; const n = 6, a0 = r() * 6.28;
  for (let k = 0; k < n; k++) { const a = a0 + k / n * 6.283 + r() * .5, q = R * (.78 + r() * .2), z = R * (.3 + r() * .24); o += `<circle cx="${cx + q * Math.cos(a)}" cy="${cy + q * Math.sin(a)}" r="${z}"/>`; if (k % 2) { const e = R * (1.42 + r() * .22); o += `<circle cx="${cx + e * Math.cos(a + .45)}" cy="${cy + e * Math.sin(a + .45)}" r="${R * (.06 + r() * .08)}"/>`; } }
  return `<g fill="${c}" filter="url(#p)">${o}</g>`;
}
const Y = '#fbdf92', P = '#f8c6b9', B = '#c3d4f4', G = '#c8e5d2';
const F = `<filter id="p" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceGraphic" stdDeviation="3"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11" result="g"/>
<feTurbulence type="fractalNoise" baseFrequency=".008 .42" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 2.6 0 0 -1.1"/><feComposite in2="g" operator="in" result="b"/><feComponentTransfer in="b" result="b"><feFuncA type="linear" slope=".16"/></feComponentTransfer>
<feMerge><feMergeNode in="g"/><feMergeNode in="b"/></feMerge></filter>`;
const sets = { bg: [390, 844, [[312, 4, 66, B], [10, 22, 70, Y], [396, 330, 70, P], [-6, 430, 66, B], [382, 672, 84, Y], [48, 812, 78, G], [214, 846, 30, P]]],
  'bg-wide': [1440, 900, [[120, 100, 130, Y], [330, 14, 56, B], [60, 520, 110, B], [260, 860, 120, G], [1330, 90, 120, P], [1130, 14, 50, Y], [1400, 480, 96, G], [1250, 800, 130, Y], [960, 896, 50, B]]] };
const b = await chromium.launch();
for (const [n, [W, H, L]] of Object.entries(sets)) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: n === 'bg' ? 2 : 1.5 });
  await p.setContent(`<style>*{margin:0}svg{display:block}</style><svg width="${W}" height="${H}">${F}<rect width="100%" height="100%" fill="#fbfaf6"/>${L.map(x => splot(...x)).join('')}</svg>`);
  await p.screenshot({ path: `${out}/${n}.png` });
}
await b.close();
