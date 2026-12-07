// Paint Mix: Endless mode's ladder. A player starts with red, yellow and blue; white, black, magenta and cyan are
// unlocked on the way up, one at a time, and between unlocks the targets get more involved (more paints, uneven amounts,
// a bigger bowl). A target is always a recipe of the paints the player has, no bigger than the bowl, so it can always
// be mixed exactly.
import { PM_ALL, PM_PAINT, paintMatch, paintMix } from './mix.js';

export const START = ['r', 'y', 'b'];

// Each level: how many squirts the bowl holds, the shapes a target's recipe is drawn from (the amounts of each paint,
// largest first; which paints is drawn at random) and, on some, the paint it unlocks (`add`). A level that unlocks a
// paint is a gentle one: the new paint is the lesson.
export const LEVELS = [
  { cap: 6, shapes: [[1], [1, 1], [2, 1]] },
  { cap: 6, shapes: [[1, 1], [2, 1], [3, 1], [1, 1, 1]] },
  { cap: 6, add: 'w', shapes: [[1, 1], [2, 1], [3, 1], [1, 1, 1]] },
  { cap: 6, shapes: [[2, 1], [3, 2], [1, 1, 1], [2, 1, 1]] },
  { cap: 6, add: 'k', shapes: [[2, 1], [3, 1], [1, 1, 1], [2, 1, 1]] },
  { cap: 6, shapes: [[3, 2], [2, 1, 1], [2, 2, 1], [3, 1, 1], [1, 1, 1, 1]] },
  { cap: 6, add: 'm', shapes: [[2, 1], [3, 1], [2, 1, 1], [2, 2, 1]] },
  { cap: 7, shapes: [[3, 2], [2, 2, 1], [3, 2, 1], [1, 1, 1, 1], [2, 1, 1, 1]] },
  { cap: 7, add: 'c', shapes: [[2, 1], [3, 2], [2, 1, 1], [2, 2, 1], [1, 1, 1, 1]] },
  { cap: 7, shapes: [[3, 2, 1], [2, 1, 1, 1], [2, 2, 1, 1], [4, 2, 1]] },
  { cap: 8, shapes: [[2, 2, 1, 1], [3, 2, 1, 1], [1, 1, 1, 1, 1], [4, 2, 1, 1]] },
  { cap: 8, shapes: [[3, 2, 1, 1], [2, 1, 1, 1, 1], [3, 2, 2, 1], [2, 2, 2, 1, 1], [3, 3, 1, 1]] },
];
export const PER_LEVEL = 5;                       // good matches to the next level
export const levelOf = good => Math.min(LEVELS.length, 1 + Math.floor(good / PER_LEVEL));
const clampLv = level => Math.max(1, Math.min(LEVELS.length, level));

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
  const k = LEVELS[clampLv(level) - 1].add;
  return k && !own.includes(k) && !START.includes(k) ? k : null;
}
// The next paint still to come after a level: { k, lv }, or null once the player has them all.
export function nextUnlock(level, own = []) {
  for (let lv = clampLv(level) + 1; lv <= LEVELS.length; lv++) { const k = unlockAt(lv, own); if (k) return { k, lv }; }
  return null;
}

// A new target for a level from the paints in `keys`: { m: the recipe, c: its colour }, kept well apart from the recent
// targets' colours. `must` is a paint the recipe has to hold (the one just unlocked); on the level that unlocks a paint
// it is in most targets anyway.
export function newTarget(level, keys, recent, must, rnd = Math.random) {
  const L = LEVELS[clampLv(level) - 1];
  const shapes = L.shapes.filter(s => s.length <= keys.length);
  let pick = null;
  for (let a = 0; a < 40; a++) {
    const shape = shapes[Math.floor(rnd() * shapes.length)], ks = keys.slice(), m = {};
    for (const k of PM_ALL) m[k] = 0;
    for (let i = ks.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), t = ks[i]; ks[i] = ks[j]; ks[j] = t; }
    const want = must && keys.includes(must) ? must : L.add && keys.includes(L.add) && rnd() < 0.6 ? L.add : null;
    if (want) { const at = ks.indexOf(want); if (at >= shape.length) { const to = Math.floor(rnd() * shape.length); ks[at] = ks[to]; ks[to] = want; } }
    shape.forEach((n, i) => { m[ks[i]] = n; });
    const c = paintMix(m);
    pick = { m, c };
    if (!(recent || []).some(r => paintMatch(r, c) > 88)) break;
  }
  return pick;
}

export const paintNames = keys => keys.map(k => PM_PAINT[k].name).join(', ');
