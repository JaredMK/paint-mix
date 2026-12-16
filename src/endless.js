// Paint Mix: Endless mode's ladder. A player starts with red, yellow and blue; white, black, magenta and cyan are
// unlocked on the way up, one at a time, and between unlocks the targets get more involved (more paints, uneven amounts).
// The bowl holds 8 squirts at every level, as in the Gallery (Jared, 2026-12-15). A target is always a recipe of the paints the player has, no bigger than the bowl, so it can always
// be mixed exactly.
import { PM_ALL, PM_PAINT, paintMatch, paintMix } from './mix.js';

export const START = ['r', 'y', 'b'];

// A target's recipe is a shape (the amounts of each paint, largest first; which paints is drawn at random) from one of
// five tiers, easy to hard. Every level draws the tier by its weights (`w`, the share of targets from each tier) and then
// a shape of that tier evenly, so every level keeps some small, relaxing mixes and the big ones come in slowly (Jared,
// 2026-12-16: from level 11 on every target used to be 4-5 paints and 6-8 squirts). Each level also says how many squirts
// the bowl holds (8 everywhere, as in the Gallery: Jared, 2026-12-15) and, on some, the paint it unlocks (`add`). A level
// that unlocks a paint deals as the level before it: the new paint's lesson is the step up.
export const TIERS = {
  one: [[1]],                                                                              // a pot as it is
  easy: [[1, 1], [2, 1], [3, 1]],                                                          // 2 paints, 2-4 squirts
  med: [[3, 2], [1, 1, 1], [2, 1, 1], [2, 2, 1], [3, 1, 1]],                               // 2-3 paints, 3-5
  hard: [[3, 2, 1], [1, 1, 1, 1], [2, 1, 1, 1], [2, 2, 1, 1], [4, 2, 1]],                   // 3-4 paints, 4-7
  top: [[3, 2, 1, 1], [1, 1, 1, 1, 1], [4, 2, 1, 1], [3, 2, 2, 1], [2, 1, 1, 1, 1], [3, 3, 1, 1], [2, 2, 2, 1, 1]], // 4-5 paints, 5-8
};
export const TIER_ORDER = ['one', 'easy', 'med', 'hard', 'top'];
export const LEVELS = [
  { cap: 8, w: { one: 20, easy: 80 } },
  { cap: 8, w: { easy: 70, med: 30 } },
  { cap: 8, add: 'w', w: { easy: 70, med: 30 } },
  { cap: 8, w: { easy: 50, med: 50 } },
  { cap: 8, add: 'k', w: { easy: 50, med: 50 } },
  { cap: 8, w: { easy: 40, med: 50, hard: 10 } },
  { cap: 8, add: 'm', w: { easy: 40, med: 50, hard: 10 } },
  { cap: 8, w: { easy: 30, med: 50, hard: 20 } },
  { cap: 8, add: 'c', w: { easy: 30, med: 50, hard: 20 } },
  { cap: 8, w: { easy: 25, med: 45, hard: 25, top: 5 } },
  { cap: 8, w: { easy: 25, med: 35, hard: 30, top: 10 } },
  { cap: 8, w: { easy: 25, med: 30, hard: 30, top: 15 } },
];
// A tier for a level by its weights, then a shape of it that fits the paints there are (a tier with none falls back to
// the next easier one).
export function pickShape(level, nKeys, rnd = Math.random) {
  const w = LEVELS[clampLv(level) - 1].w, tot = TIER_ORDER.reduce((a, t) => a + (w[t] || 0), 0);
  let x = rnd() * tot, ti = 0;
  for (; ti < TIER_ORDER.length - 1; ti++) { x -= w[TIER_ORDER[ti]] || 0; if (x < 0) break; }
  for (let i = ti; i >= 0; i--) {
    const fit = TIERS[TIER_ORDER[i]].filter(s => s.length <= nKeys);
    if (fit.length) return fit[Math.floor(rnd() * fit.length)];
  }
  return [1];
}
// An exhibit's paints in Endless (a practice set) have a level of their own: they start gentle whatever the player's
// level, and climb one level for every SET_STEP mixes of 85% or better made with them, up to the player's own level.
// It only picks the targets: points, levels and brushes are the player's as ever.
export const SET_START = 2, SET_STEP = 3;
export const setLevel = (playerLv, good) => Math.max(1, Math.min(clampLv(playerLv), SET_START + Math.floor(Math.max(0, good || 0) / SET_STEP)));
// Levels are earned with points: a mix's points (3, 2 or 1 by its band) fill the level's bar. Each level costs more than
// the one before, 10 points to leave level 1 (6 before 2026-12-15: one perfect mix nearly cleared it) and 2 more for every level after, up to NEED_MAX, and the levels never end
// (the recipes are as hard as they get from the last entry of LEVELS on).
// Endless's own scoring on top of the bands: a match of 100% is worth EXACT.pts, and only it is called Perfect here
// (95% and up without it: NEAR_WORD). Every target is a recipe the bowl can make, so 100% can always be had.
export const EXACT = { at: 100, pts: 5, word: 'Perfect!' };
export const NEAR_WORD = 'Excellent!';
export const NEED_0 = 10, NEED_STEP = 2, NEED_MAX = 60;
const curve = n0 => lv => Math.min(NEED_MAX, n0 + NEED_STEP * (Math.max(1, lv) - 1));
export const needAt = curve(NEED_0);
// A save of format 3 counted its points on the old curve (6 to leave level 1): as points on this one, the same level and as
// far along it.
const needOld = curve(6);
export function xpOfOld(xp) {
  let lv = 1, left = Math.max(0, Math.floor(xp || 0));
  while (left >= needOld(lv)) { left -= needOld(lv); lv++; }
  let out = 0;
  for (let i = 1; i < lv; i++) out += needAt(i);
  return out + Math.round(left / needOld(lv) * needAt(lv));
}
// Where a total of level points stands: { lv, into: points into that level, need: points the level takes }.
export function levelAt(xp) {
  let lv = 1, left = Math.max(0, Math.floor(xp || 0));
  while (left >= needAt(lv)) { left -= needAt(lv); lv++; }
  return { lv, into: left, need: needAt(lv) };
}
export const levelOf = xp => levelAt(xp).lv;
// A save from before the points counted held `good`, its mixes of 85% or better, five to a level and twelve levels at
// most: as level points, the same level and as far along it.
export const OLD_PER_LEVEL = 5;
export function xpOfGood(good) {
  const lv = Math.min(LEVELS.length, 1 + Math.floor(good / OLD_PER_LEVEL)), part = lv < LEVELS.length ? (good % OLD_PER_LEVEL) / OLD_PER_LEVEL : 0;
  let xp = 0;
  for (let i = 1; i < lv; i++) xp += needAt(i);
  return xp + Math.round(part * needAt(lv));
}
export const clampLv = level => Math.max(1, Math.min(LEVELS.length, level));

// What a new paint is for, shown as it is unlocked: a line, and a small sum (two paints and what they make).
export const UNLOCK = {
  w: { say: 'Makes any colour lighter', demo: ['r', 'w'] },
  k: { say: 'Makes any colour darker', demo: ['b', 'k'] },
  m: { say: 'For pinks and violets', demo: ['m', 'w'] },
  c: { say: 'For bright greens and teals', demo: ['c', 'y'] },
};

// The paints a player has at a level, in the order of their pots: the three they start with, then any they already
// owned (`own`: a player from before the ladder keeps black and white), then the ladder's in the order unlocked.
// A pot never changes its place once it is there.
export function paintsAt(level, own = []) {
  const keys = START.concat(own.filter(k => PM_ALL.includes(k) && !START.includes(k)));
  for (let i = 0; i < clampLv(level); i++) { const k = LEVELS[i].add; if (k && !keys.includes(k)) keys.push(k); }
  return keys;
}
// The paint reaching a level unlocks for this player (null: none, or one they already own).
export function unlockAt(level, own = []) {
  const k = level <= LEVELS.length ? LEVELS[clampLv(level) - 1].add : null;
  return k && !own.includes(k) && !START.includes(k) ? k : null;
}
// The next paint still to come after a level: { k, lv }, or null once the player has them all.
export function nextUnlock(level, own = []) {
  for (let lv = Math.max(1, level) + 1; lv <= LEVELS.length; lv++) { const k = unlockAt(lv, own); if (k) return { k, lv }; }
  return null;
}

// A brand-new player's first two targets are the plainest mixes there are, while the hand hint teaches play: orange
// (a red and a yellow), then green (a blue and a yellow). `n` is the rounds played so far; null once they are done.
export const FIRST = [{ r: 1, y: 1 }, { b: 1, y: 1 }];
export function firstTarget(n, keys) {
  const f = FIRST[n];
  if (!f || !Object.keys(f).every(k => keys.includes(k))) return null;
  const m = {};
  for (const k of PM_ALL) m[k] = f[k] || 0;
  return { m, c: paintMix(m) };
}

// A new target for a level from the paints in `keys`: { m: the recipe, c: its colour }, kept well apart from the recent
// targets' colours. `must` is a paint the recipe has to hold (the one just unlocked); on the level that unlocks a paint
// it is in most targets anyway.
// `plain`: no leaning to the level's new paint (a practice set of an exhibit's paints, which the ladder knows nothing of).
export function newTarget(level, keys, recent, must, rnd = Math.random, plain = false) {
  const L = LEVELS[clampLv(level) - 1];
  let pick = null;
  for (let a = 0; a < 40; a++) {
    const shape = pickShape(level, keys.length, rnd), ks = keys.slice(), m = {};
    for (const k of PM_ALL) m[k] = 0;
    for (let i = ks.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), t = ks[i]; ks[i] = ks[j]; ks[j] = t; }
    const want = must && keys.includes(must) ? must : !plain && L.add && keys.includes(L.add) && rnd() < 0.6 ? L.add : null;
    if (want) { const at = ks.indexOf(want); if (at >= shape.length) { const to = Math.floor(rnd() * shape.length); ks[at] = ks[to]; ks[to] = want; } }
    shape.forEach((n, i) => { m[ks[i]] = n; });
    const c = paintMix(m);
    pick = { m, c };
    if (!(recent || []).some(r => paintMatch(r, c) > 88)) break;
  }
  return pick;
}

// The lesson after a new paint is unlocked: the next few targets are small and each holds the new paint, so a player
// sees what it does with one other paint at a time before it turns up in the level's bigger recipes. Each step is the
// squirts of the new paint and of the paints mixed with it: first the pair its card showed, then another partner,
// then uneven amounts either way, then two partners at once.
export const LESSON = [[1, [1]], [1, [1]], [1, [2]], [2, [1]], [1, [1, 1]]];
// Step `i` of the lesson for paint `k`: { m, c, with: the partners used }. `used` are the partners the lesson's earlier
// steps took: fresh ones come first, so the new paint is met with as many of the others as there are.
export function lessonTarget(k, i, keys, used = [], recent, rnd = Math.random) {
  const [n, others] = LESSON[Math.max(0, Math.min(LESSON.length - 1, i))];
  const rest = keys.filter(x => x !== k), demo = UNLOCK[k] && UNLOCK[k].demo.find(x => x !== k);
  let pick = null;
  for (let a = 0; a < 30; a++) {
    const pool = rest.slice();
    for (let j = pool.length - 1; j > 0; j--) { const t = Math.floor(rnd() * (j + 1)), x = pool[j]; pool[j] = pool[t]; pool[t] = x; }
    pool.sort((x, y) => (used.includes(x) ? 1 : 0) - (used.includes(y) ? 1 : 0));
    if (i === 0 && a === 0 && rest.includes(demo)) { pool.splice(pool.indexOf(demo), 1); pool.unshift(demo); }
    const m = {}; for (const x of PM_ALL) m[x] = 0;
    m[k] = n;
    const mates = pool.slice(0, others.length);
    mates.forEach((x, j) => { m[x] = others[j]; });
    const c = paintMix(m);
    pick = { m, c, with: mates };
    if (!(recent || []).some(r => paintMatch(r, c) > 88)) break;
  }
  return pick;
}

export const paintNames = keys => keys.map(k => PM_PAINT[k].name).join(', ');
