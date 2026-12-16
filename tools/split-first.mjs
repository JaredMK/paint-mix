// Splits the first paintings' shades into colours of their own (split1, Dec 2026, Jared) and writes src/first-split.js.
// Each tone of a colour (a shadow or a light, paintings.js T/D) becomes its own colour: the nearest mix the five paints
// make in the painting's bowl. Then, as a real painting's, colours that match at MERGE_AT are one (the bases first, in
// their order, then each base's shades, darkest last and lights after). A shade that merges back into its own colour,
// or that shows less than MIN_AREA of the picture, stays a tone of its colour as drawn.
// Run: node tools/split-first.mjs   (needs Playwright's Chromium to measure what each shade shows)
import { FIRST_FLAT, MERGE_AT } from '../src/paintings.js';
import { paintMix, paintMatch, emptyRecipe } from '../src/mix.js';
import fs from 'fs'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const MIN_AREA = 0.0025;                                    // of the picture (75 of 30,000 square units at 200 by 150: about 15 pixels square on a phone)
const SHADOW = [30, 38, 72], LIGHT = [255, 248, 228];
const toned = (c, t) => (!t ? c : c.map((v, k) => Math.round(v + ((t < 0 ? SHADOW : LIGHT)[k] - v) * Math.abs(t))));
const str = (keys, r) => keys.map((k, i) => (r[i] ? k + r[i] : '')).join('');
function allMixes(keys, cap) {
  const out = [];
  (function go(i, left, cur) { if (i === keys.length) { const n = cur.reduce((a, b) => a + b, 0); if (n) out.push(cur.slice()); return; } for (let v = 0; v <= left; v++) { cur[i] = v; go(i + 1, left - v, cur); } cur[i] = 0; })(0, cap, keys.map(() => 0));
  return out.map(r => { const m = emptyRecipe(); keys.forEach((k, i) => { if (r[i]) m[k] = r[i]; }); return { rec: str(keys, r), n: r.reduce((a, b) => a + b, 0), c: paintMix(m) }; });
}
// What each tone of each colour shows of the picture (its share), drawn in order on a 400 by 300 canvas.
async function areas(page, p) {
  const groups = [...new Set(p.shapes.map(([i, , t = 0]) => `${i}@${t}`))];
  const body = p.shapes.map(([i, el, t = 0]) => { const g = groups.indexOf(`${i}@${t}`) + 1; const c = `rgb(${g & 255},${(g >> 8) & 255},0)`; return el.replace('/>', ` fill="${c}" stroke="none"/>`); }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" width="400" height="300" shape-rendering="crispEdges"><rect width="200" height="150" fill="rgb(0,0,0)"/>${body}</svg>`;
  const counts = await page.evaluate(async src => {
    const img = new Image(); img.src = 'data:image/svg+xml;base64,' + btoa(src); await img.decode();
    const cv = document.createElement('canvas'); cv.width = 400; cv.height = 300; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, 400, 300).data, n = {}; for (let k = 0; k < d.length; k += 4) { const g = d[k] + d[k + 1] * 256; n[g] = (n[g] || 0) + 1; } return n;
  }, svg);
  return Object.fromEntries(groups.map((g, k) => [g, (counts[k + 1] || 0) / 120000]));
}
const shadeName = (base, neg, pos, t) => {
  if (t < 0) { const k = neg.indexOf(t); return `${base} ${['shadow', 'deep shadow', 'darkest shadow', 'darkest shadow'][Math.min(k, 3)]}`; }
  const k = pos.indexOf(t); return `${base} ${['light', 'highlight', 'brightest light', 'brightest light'][Math.min(k, 3)]}`;
};
const browser = await chromium.launch(), page = await browser.newPage();
const OUT = {}, report = [];
for (const p of FIRST_FLAT) {
  const mixes = allMixes(p.keys, p.cap), area = await areas(page, p);
  const best = want => { let b = null, bm = -1; for (const x of mixes) { const m = paintMatch(x.c, want); if (m > bm || (m === bm && x.n < b.n)) { bm = m; b = x; } } return { ...b, fit: bm }; };
  // the bases, then each base's shades
  const list = p.colors.map((c, i) => ({ i, t: 0, name: c.name, rec: Object.keys(c.m).filter(k => c.m[k]).map(k => k + c.m[k]).join(''), c: c.c }));
  p.colors.forEach((c, i) => {
    const ts = [...new Set(p.shapes.filter(s => s[0] === i).map(s => s[2] || 0))].filter(t => t);
    const neg = ts.filter(t => t < 0).sort((a, b) => b - a), pos = ts.filter(t => t > 0).sort((a, b) => a - b);
    for (const t of [...neg, ...pos]) { const b = best(toned(c.c, t)); list.push({ i, t, name: shadeName(c.name, neg, pos, t), rec: b.rec, c: b.c, fit: b.fit, area: area[`${i}@${t}`] }); }
  });
  const kept = [], to = {};
  for (const s of list) {
    const tone = () => { to[`${s.i}@${s.t}`] = [to[`${s.i}@0`][0], s.t, 1]; };
    if (s.t && s.area < MIN_AREA) { tone(); s.why = 'small'; continue; }
    const j = kept.findIndex(k => paintMatch(k.c, s.c) >= MERGE_AT);
    if (j < 0) { to[`${s.i}@${s.t}`] = [kept.length, 0, 0]; kept.push(s); continue; }
    if (s.t && kept[j].i === s.i && kept[j].t === 0) { tone(); s.why = 'same mix'; continue; }
    to[`${s.i}@${s.t}`] = [j, 0, s.t ? 0 : 1]; s.why = `into ${kept[j].name}`;
    if (!s.t) to[`${s.i}@0`] = [j, 0, 1];
  }
  // a base merged into another colour (never at present) keeps its plain shapes plain: fix the flag
  for (const k of Object.keys(to)) if (k.endsWith('@0')) to[k][2] = 1;
  OUT[p.id] = { colors: kept.map(s => [s.name, s.rec]), to };
  report.push(`${p.id}: ${p.colors.length} -> ${kept.length}` + list.filter(s => s.why).map(s => `\n  ${s.name} (${s.rec}, ${s.fit ?? 100}%, ${((s.area ?? 1) * 100).toFixed(2)}%): ${s.why}`).join(''));
}
await browser.close();
const js = `// Written by tools/split-first.mjs: the first paintings' shades as colours of their own (paintings.js splitFirst).\n` +
  `// colors: [name, recipe] in play order; to['i@t']: the drawn colour i's tone t -> [new colour, tone left, stays a detail].\n` +
  `export const FIRST_SPLIT = {\n` + Object.entries(OUT).map(([id, o]) => `  ${JSON.stringify(id)}: {\n    colors: ${JSON.stringify(o.colors)},\n    to: ${JSON.stringify(o.to)},\n  },`).join('\n') + `\n};\n`;
fs.writeFileSync(new URL('../src/first-split.js', import.meta.url), js);
console.log(report.join('\n'));
