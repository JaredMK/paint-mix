// Paint Mix: the colour maths, copied from the Paint Mix mini-game in Tic Tac Chaos (src/games/paintmix/rules.js),
// unchanged where it matters: the same five paints, the same mixing, the same match and the same scoring bands.
// The paints mix as paints do (Kubelka and Munk's sum: each paint's absorption over its scattering, channel by channel,
// averaged by amount and strength, then back to a colour): red and yellow make orange, yellow and blue green, red and
// blue purple, all three brown; white tints, black shades.

export const PM_KEYS = ['r', 'y', 'b', 'k', 'w'];
// Each paint's own colour and its strength in a mix (in tenths).
export const PM_PAINT = {
  r: { name: 'Red', c: [226, 40, 70], s: 10 },
  y: { name: 'Yellow', c: [252, 214, 28], s: 16 },
  b: { name: 'Blue', c: [44, 84, 208], s: 10 },
  k: { name: 'Black', c: [46, 42, 44], s: 6 },
  w: { name: 'White', c: [250, 248, 242], s: 25 },
};
const ksOf = v => { const R = Math.max(5, v) / 255; return (1 - R) * (1 - R) / (2 * R); };
const KS = {}; for (const k of PM_KEYS) KS[k] = PM_PAINT[k].c.map(ksOf);

// ms: a squirt going in (each), the pause before the swirl, the swirl, the bowl's slide to the target, the match counting up.
export const PMT = { drop: 95, pre: 160, swirl: 760, slide: 380, count: 520 };
const PER = 3;                                   // distance units a point of match

// The scoring bands (as Tic Tac Chaos's defaults): a match of at least band% scores pts.
export const BANDS = [
  { at: 95, pts: 3, word: 'Perfect!' },
  { at: 85, pts: 2, word: 'Great!' },
  { at: 70, pts: 1, word: 'Close' },
];
export const GOOD = 85;                          // a match this good keeps the streak going

export const paintSum = m => PM_KEYS.reduce((s, k) => s + (m[k] || 0), 0);
export const emptyRecipe = () => ({ r: 0, y: 0, b: 0, k: 0, w: 0 });

// The colour a recipe mixes to: [r, g, b], whole numbers 0..255 (an empty bowl: its white enamel).
export function paintMix(m) {
  let tot = 0; const acc = [0, 0, 0];
  for (const k of PM_KEYS) { const n = m[k] || 0; if (!n) continue; const w = n * PM_PAINT[k].s; tot += w; for (let i = 0; i < 3; i++) acc[i] += w * KS[k][i]; }
  if (!tot) return [244, 241, 232];
  return acc.map(a => { const q = a / tot; return Math.max(0, Math.min(255, Math.round(255 * (1 + q - Math.sqrt(q * q + 2 * q))))); });
}
// How far apart two colours look (red, green and blue weighted as the eye weighs them), and that as a match, 0..100.
export function paintDist(a, b) { const rm = (a[0] + b[0]) / 2, dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2]; return Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db); }
export function paintMatch(a, b) { return Math.max(0, 100 - Math.round(paintDist(a, b) / PER)); }
// What a mix scores against its target: { pct, pts, band (0 the best, -1 none) }.
export function paintScore(mix, target) {
  const pct = paintMatch(mix, target), band = BANDS.findIndex(x => pct >= x.at);
  return { pct, pts: band < 0 ? 0 : BANDS[band].pts, band };
}

// Endless mode: the levels. Each is the shapes a target's recipe is drawn from (the amounts of each paint, largest first;
// which paints are drawn at random) and how many squirts the bowl holds. Levels 2 to 5 are Tic Tac Chaos's difficulties.
export const LEVELS = [
  { cap: 6, shapes: [[1], [1, 1], [2, 1]] },
  { cap: 6, shapes: [[1, 1], [2, 1], [3, 1]] },
  { cap: 6, shapes: [[2, 1], [3, 1], [3, 2], [1, 1, 1]] },
  { cap: 6, shapes: [[3, 2], [1, 1, 1], [2, 1, 1], [2, 2, 1]] },
  { cap: 6, shapes: [[2, 1, 1], [2, 2, 1], [3, 1, 1], [3, 2, 1], [1, 1, 1, 1]] },
  { cap: 7, shapes: [[3, 2, 1], [1, 1, 1, 1], [2, 1, 1, 1], [2, 2, 1, 1], [4, 2, 1]] },
  { cap: 8, shapes: [[2, 1, 1, 1], [2, 2, 1, 1], [3, 2, 1, 1], [1, 1, 1, 1, 1], [4, 2, 1, 1]] },
  { cap: 8, shapes: [[2, 2, 1, 1], [3, 2, 1, 1], [2, 1, 1, 1, 1], [3, 2, 2, 1], [2, 2, 2, 1, 1], [3, 3, 1, 1]] },
];
export const PER_LEVEL = 5;                       // good matches to the next level
export const levelOf = good => Math.min(LEVELS.length, 1 + Math.floor(good / PER_LEVEL));

// A new target for a level: { m: the recipe, c: its colour }, kept well apart from the recent targets' colours.
export function newTarget(level, recent, rnd = Math.random) {
  const L = LEVELS[Math.max(1, Math.min(LEVELS.length, level)) - 1];
  let pick = null;
  for (let a = 0; a < 40; a++) {
    const shape = L.shapes[Math.floor(rnd() * L.shapes.length)], ks = PM_KEYS.slice(), m = emptyRecipe();
    for (let i = ks.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), t = ks[i]; ks[i] = ks[j]; ks[j] = t; }
    shape.forEach((n, i) => { m[ks[i]] = n; });
    const c = paintMix(m);
    pick = { m, c };
    if (!(recent || []).some(r => paintMatch(r, c) > 88)) break;
  }
  return pick;
}
