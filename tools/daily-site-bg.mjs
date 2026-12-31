// node tools/daily-site-bg.mjs [dir] — draws the daily site's paint splotches (bg.png, bg-wide.png, in /tmp/bg unless given
// a dir); save them as daily/bg.webp and daily/bg-wide.webp. Poured paint: round edges that run together, thrown drops,
// a soft light along the top. Jared, 2026-12-31: rough edges and a dry-brush grain looked like crumpled paper.
import fs from 'node:fs';
import { chromium } from 'playwright';
const out = process.argv[2] || '/tmp/bg'; fs.mkdirSync(out, { recursive: true });
let s = 23; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
function splot(cx, cy, R, c) {
  let o = `<circle cx="${cx}" cy="${cy}" r="${R * .74}"/>`; const n = 9, a0 = r() * 6.28;
  for (let k = 0; k < n; k++) {                    // lobes round the pool; some throw an arm with a drop at its end
    const a = a0 + k / n * 6.283 + r() * .3, q = R * (.6 + r() * .22), z = R * (.2 + r() * .17); o += `<circle cx="${cx + q * Math.cos(a)}" cy="${cy + q * Math.sin(a)}" r="${z}"/>`;
    if (k % 2) { const e = R * (1.12 + r() * .28), w = R * (.05 + r() * .06); o += `<circle cx="${cx + e * Math.cos(a)}" cy="${cy + e * Math.sin(a)}" r="${w * 1.25}"/>`; if (k % 4 === 1) o += `<path d="M${cx + q * Math.cos(a)} ${cy + q * Math.sin(a)}L${cx + e * Math.cos(a)} ${cy + e * Math.sin(a)}" stroke="${c}" stroke-width="${w * 1.5}"/>`; }
  }
  return `<g fill="${c}" filter="url(#p)">${o}</g>`;
}
const Y = '#fbdf92', P = '#f8c6b9', B = '#c3d4f4', G = '#c8e5d2';
const F = `<filter id="p" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceGraphic" stdDeviation="5"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11" result="g"/>
<feGaussianBlur in="g" stdDeviation="4.500" result="h"/><feOffset in="h" dx="3" dy="4.500" result="o1"/><feComposite in="g" in2="o1" operator="out" result="lit"/><feFlood flood-color="#fff" flood-opacity=".6"/><feComposite in2="lit" operator="in" result="hi"/><feGaussianBlur in="hi" stdDeviation=".6" result="hi"/>
<feOffset in="h" dx="-3" dy="-4.500" result="o2"/><feComposite in="g" in2="o2" operator="out" result="dim"/><feFlood flood-color="#6a5a48" flood-opacity=".16"/><feComposite in2="dim" operator="in" result="lo"/>
<feMerge><feMergeNode in="g"/><feMergeNode in="lo"/><feMergeNode in="hi"/></feMerge></filter>`;
const sets = { bg: [390, 844, [[312, 4, 66, B], [10, 22, 70, Y], [396, 330, 70, P], [-6, 430, 66, B], [382, 672, 84, Y], [48, 812, 78, G], [214, 846, 30, P]]],
  'bg-wide': [1440, 900, [[120, 100, 130, Y], [330, 14, 56, B], [60, 520, 110, B], [260, 860, 120, G], [1330, 90, 120, P], [1130, 14, 50, Y], [1400, 480, 96, G], [1250, 800, 130, Y], [960, 896, 50, B]]] };
const b = await chromium.launch();
for (const [n, [W, H, L]] of Object.entries(sets)) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: n === 'bg' ? 2 : 1.5 });
  await p.setContent(`<style>*{margin:0}svg{display:block}</style><svg width="${W}" height="${H}">${F}<rect width="100%" height="100%" fill="#fff"/>${L.map(x => splot(...x)).join('')}</svg>`);
  await p.screenshot({ path: `${out}/${n}.png` });
}
await b.close();
