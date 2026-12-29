// The bowl's stir never paints a pixel darker than the darkest paint in it, or than the mixed color (black specks, 2026-12-29).
// Every one-paint, two-paint and three-paint bowl of every pigment, alone and over paint already mixed. node tools/test-swirl.mjs
import { painter } from '../src/swirl.js';
import { PM_ALL as ids, PM_PAINT, paintMix } from '../src/mix.js';
const N = 48, img = new Uint8ClampedArray(N * N * 4), bad = [];
let bowls = 0;
const mix = list => { const m = {}; for (const p of list) m[p] = (m[p] || 0) + 1; return paintMix(m).map(Math.round); };
const spot = (i, n) => ({ x: 20 * Math.cos(i * 2.4) * Math.sqrt(i / n), y: 20 * Math.sin(i * 2.4) * Math.sqrt(i / n), r: 13 });
function check(list, before) {
  const all = [...before, ...list], final = mix(all), base = before.length ? mix(before) : null;
  const blobs = list.map((p, i) => ({ ...spot(i, list.length), c: PM_PAINT[p].c }));
  const floor = [0, 1, 2].map(ch => Math.min(final[ch], base ? base[ch] : 255, ...blobs.map(b => b.c[ch])) - 14);
  const draw = painter({ blobs, base, pre: before.length, final, pud: 'x' }, N);
  bowls++;
  for (const u of [0.02, 0.15, 0.35, 0.6, 0.8, 0.95]) {
    draw(u, img); let n = 0;
    for (let i = 0; i < img.length; i += 4) if (img[i + 3] && (img[i] < floor[0] || img[i + 1] < floor[1] || img[i + 2] < floor[2])) n++;
    if (n) { bad.push(`${before.join('')}${before.length ? '+' : ''}${list.join('')} at ${u}: ${n} dark pixels`); break; }
  }
}
for (const p of ids) for (let n = 1; n <= 8; n++) { check(Array(n).fill(p), []); if (n < 8) check([p], Array(n).fill(p)); }
for (const p of ids) for (const q of ids) if (p < q) { check([p, q], []); check([p, p, p, q], []); check([q], [p, p]); check([p, q], [p, q]); for (const r of 'rykw') check([p, q, r, r], []); }
if (bad.length) { console.error(`${bad.length} of ${bowls} bowls have dark specks:\n` + bad.slice(0, 12).join('\n')); process.exit(1); }
console.log(`ok: ${bowls} bowls, no dark specks`);
