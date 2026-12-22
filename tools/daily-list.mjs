// node tools/daily-list.mjs — makes DAYS in src/daily.js: every color the daily can be, in the order the days take them.
// Baked in, never worked out on the phone, so every phone has the same color whatever its arithmetic. Only ever add to
// the end of the list: a day's color is its place in it.
// A daily color: the five first paints, 2 to 4 of them, 4 to 7 squirts in all (the bowl holds 8), clearly a color (never
// a gray or a mud), and nothing of 3 squirts or fewer already matches it. Neighboring days are far apart.
import { paintMix, paintDist, paintMatch } from '../src/mix.js';
const K = ['r', 'y', 'b', 'k', 'w'], all = [];
const walk = (i, left, m) => { if (i === 5) { const n = 8 - left; if (n) all.push({ m: { ...m }, n, c: paintMix(m) }); return; } for (let q = 0; q <= left; q++) walk(i + 1, left - q, { ...m, [K[i]]: q }); };
walk(0, 8, {});
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const chroma = c => Math.max(...c) - Math.min(...c);
let pool = all.filter(x => { const q = K.map(k => x.m[k]).filter(Boolean); return x.n >= 4 && x.n <= 7 && q.length >= 2 && q.length <= 4 && q.reduce(gcd) === 1 && x.m.k <= 1 && chroma(x.c) >= 60 && Math.max(...x.c) >= 90; })
  .filter(x => !all.some(o => o.n <= 3 && paintMatch(o.c, x.c) === 100));
// no two days' colors that would pass for each other
const kept = []; for (const x of pool.sort((a, b) => a.n - b.n)) if (kept.every(o => paintMatch(o.c, x.c) < 97)) kept.push(x);
// Round the color wheel by the golden section, so neighboring days are far apart and any stretch of days has every hue.
const hue = ([r, g, b]) => { const h = Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b) * 180 / Math.PI; return (h + 360) % 360; };
kept.sort((p, q) => hue(p.c) - hue(q.c));
const n = kept.length; let step = Math.round(n * .382); while (gcd(step, n) !== 1) step++;
const out = Array.from({ length: n }, (_, i) => kept[((i + 16) * step + 3) % n]);
console.log(out.map(x => K.filter(k => x.m[k]).map(k => k + x.m[k]).join('')).join(' '));
if (process.argv[2] === '-v') {
  console.error('pool', pool.length, 'kept', out.length);
  const by = {}; for (const x of out) by[x.n] = (by[x.n] || 0) + 1; console.error('squirts', by);
  console.error('recipes that score 100:', out.map(x => all.filter(o => paintMatch(o.c, x.c) === 100).length).reduce((a, b) => { a[b] = (a[b] || 0) + 1; return a; }, {}));
  // a player who reads the color: tries, among recipes in keeping with what every try's % said, one near what they see
  const T = out.map(x => { let r = []; for (let g = 0; g < 5; g++) { let c = all, n = 0; for (;;) { n++; const w = c.map(o => Math.exp(-paintDist(o.c, x.c) / 45)); let z = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while ((z -= w[i]) > 0 && i < c.length - 1) i++; const p = paintMatch(c[i].c, x.c); if (p === 100 || n > 60) break; const pick = c[i]; c = all.filter(o => o !== pick && paintDist(o.c, x.c) < paintDist(pick.c, x.c) * 1.25); } r.push(n); } return r; }).flat().sort((a, b) => a - b);
  console.error('tries p10/50/90', T[T.length * .1 | 0], T[T.length >> 1], T[T.length * .9 | 0]);
}
