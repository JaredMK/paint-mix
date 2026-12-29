// The daily color: one color a day, the same for everyone, and the score is how many tries it takes to match it 100%.
// A day's color is its place in this list, so it needs no connection. tools/daily-list.mjs made it; it goes round again
// after the last. Never reorder it: phones on different builds would have different colors.
const DAYS = ('r2y1w4 y2k1w2 r1b5w1 r1y2w2 y5b2 r4y1 y2w3 y1b5w1 r2y1k1w3 y6b1 r5b1w1 r1y3w2 y1b1w4 r4y1b1k1 r1y3b1w1 b4k1w1 r2y3k1 y3b1k1 r2w5 r1y3k1w1 y2b3k1 r2y1w3 y3k1w3 r1b4w2 r2y1b1w1 r1y3b3 r5y1w1 y3w2 y1b4 r2y3 y5b1k1 r4b1w1 r1y1k1w4 y1b1w5 r3y1w3 y4k1w1 b2w3 r1y1w4 y3b1k1w1 r2w3 r2y2b1w1 y2b3w2 r2y1w2 r1y2b1w3 r1b4k1w1 r1y1k1w1 y2b1w2 r5y1 y3w1 y1b4w1 r2y2w1 r1y3b2w1 r2b4w1 r1y2w4 y1b1k1w1 r3y1w2 r1y4b1w1 b3k1w1 r2y4w1 y4b1 r1w3 r1y4k1 y2b3k1w1 r2y1k1 y3k1w2 b6w1 r2y4k1 y2b1w3 r6w1 y5w1 y1b4w2 r3y1b1w2 r1y3b2 r1b3 r1y5 y3b2w1 r3y1k1 y3k1 b4k1w2 r1y1w3 y3b1k1w2 r4k1w1 r2y2b1k1 y3b3w1 r3y2w1 y1w5 b5w1 r2y3k1w1 y2b1k1 r5w1 r2y3b1w1 y1b3 r3y2k1w1 r1y3b2k1 r1b4 r1y1k1w3 y1b1k1w2 r3y1w1 y4k1 b2w5 r2y2k1w1 y4b1w1 r3k1w1 r1y2k1w2 y2b2w1 r2y1w1 y2k1w1 b4w1 r3y2b1w1 y2b1w4 r5k1 r2y4b1 y1b3w1 r2y1k1w2 r1y4b2 r1b5 r2y1b1w2 y3b2k1 r4y1k1w1 r1y3b1 b3k1w2 r2y3w2 y4b1w2 r4k1w2 r3y2b2 y2b2k1 r4y2k1 y1w4 b5k1 r1y2w1 y2b1k1w1 r4w1 r2y3b1k1 y2b5 r3y3w1 y1k1w5 r1b3w1 r1y2k1 y3b2w2 r5y2 r1y4b1 b1w3 r1y1w2 r1y2b2 r3k1w2 r2y2b1 y2b2k1w1 r3y1k1w2 r1y2b1w2 b3w1 r2y1b1 y3b1 r4k1 r1y3k1w2 y2b4w1 r3y1b1w1 y2k1w4 r1b4k1 r1y2w3 y1b1k1w3 r4y1k1 y5k1 b2k1w1 r2y3w1 r1y2b2w2 r3k1w3 r1y3k1 y2b2w3 r3y2 y4k1w2 b4k1 r3y2b1k1 y2b1k1w2 r3w1 r2y2b1w2 y1b2w1 r2y1k1w1 y1k1w4 r1b5k1 r1y1k1w2 y3b2k1w1 r4y1w2 r1y5b1 b3k1w3 r2y2w3 r1y2b2w1 r2k1w1 r1y2k1w1 y1b1w2 r4y1b1w1 r1y3b1w2 b5w2 r1y3 y2b1k1w3 r5w2 r1y4k1w1 y2b3 r3y1b1 y1k1w3 r1b3w2 r1y3w1 y4b2w1 r3y1 r1y2b1 b2k1w2 r2y2k1 y4b1k1 r2k1w2 r1y4w2 y2b2k1w2 r3y1k1w1 y3k1w1 b3k1 r2y2k1w2 y3b1w1 r3k1 r1y5k1 y1b2w2 r3y2k1 y1k1w2 r1b4w1 r3y3b1 y2b1w1 r4y1w1 r1y2b1k1 y1b6 r3y3k1 y4b1k1w1 r2k1w3 r1y5w1 y1b1w3 r4y2w1 r1y2b1w1 b3w2 r1y1w5 y3b1w2 r3w2 r2y3b1 y1b2w3 r3y2w2 y2k1w3 r1b3w3 r1y4 y4b2k1 r5y1k1 y6k1 y1b5 r4y2b1 y5b1 r6b1 r1y3w3 y3b2 r4y1b1 y1w3 b5k1w1 r3y2b1 y3b1w3 r5k1w1 r1y2k1w3 y2b3w1').split(' ');
const DAY_1 = Date.UTC(2026, 11, 22);

// The day's number on this phone's calendar (0 on December 22, 2026): the color changes at midnight where the player is.
export const dayNo = (d = new Date()) => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - DAY_1) / 864e5);
export const dayName = n => new Date(DAY_1 + n * 864e5).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' });
// The screen's title: "Today’s Color • Dec 29"; a color still open after its midnight is no longer today's.
export const dayTitle = (n, today = n) => `${today > n ? 'Daily' : 'Today’s'} Color • ${new Date(DAY_1 + n * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}`;
export function dayRecipe(n) {
  const m = {}, s = DAYS[((n % DAYS.length) + DAYS.length) % DAYS.length];
  for (const [, k, q] of s.matchAll(/([a-z])(\d)/g)) m[k] = +q;
  return m;
}
export const triesWord = n => (n === 1 ? '1 try' : `${n} tries`);

// Every day finished, { day: tries }, summed up: how many, the average, the days in a row up to `today` (or to the day
// before, while today's is still to play) and the most ever, and how many took 1, 2 … 9 and 10 or more tries.
export function dailyStats(log, today) {
  const days = Object.keys(log).map(Number).sort((a, b) => a - b), bars = Array(10).fill(0);
  let sum = 0, run = 0, best = 0;
  days.forEach((d, i) => { const t = log[d]; sum += t; bars[Math.min(t, 10) - 1]++; run = i && days[i - 1] === d - 1 ? run + 1 : 1; best = Math.max(best, run); });
  const last = days[days.length - 1];
  return { played: days.length, avg: days.length ? sum / days.length : 0, streak: days.length && last >= today - 1 ? run : 0, best, bars };
}

// The result as text to paste anywhere: a row a try in the emoji square of its color, a square for every full 20%
// (one at least), so only 100% has five, and a * after the % for every hint taken. A long game keeps its first 5 rows and its last 6.
const ROWS = 12;
function oklab([r, g, b]) {
  const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, R = f(r), G = f(g), B = f(b);
  const l = Math.cbrt(.4122214708 * R + .5363325363 * G + .0514459929 * B), m = Math.cbrt(.2119034982 * R + .6806995451 * G + .1073969566 * B), s = Math.cbrt(.0883024619 * R + .2817188376 * G + .6299787005 * B);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
}
// By hue: the grays are black or white, a dull or dark orange is brown, a pale pink goes with the purples.
export function square(c) {
  const [L, a, b] = oklab(c), C = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  if (C < .035) return L < .6 ? '⬛' : '⬜';
  if (h >= 285 && h < 345 || (h >= 345 || h < 15) && (L > .72 || C < .1)) return '🟪';
  if (h >= 195 && h < 285) return '🟦';
  if (h >= 112 && h < 195) return '🟩';
  if (h >= 15 && h < 100 && (L < .58 && C < .16 || L < .7 && C < .13)) return '🟫';
  return h >= 82 && h < 112 ? '🟨' : h >= 38 && h < 82 ? '🟧' : '🟥';
}
export const hintStars = tries => '*'.repeat(tries.reduce((a, t) => a + (t.h || 0), 0));
export const HINT_KEY = '* hint';
export function dailyText(n, tries, link = '') {
  const row = t => `${square(t.c).repeat(Math.max(1, Math.floor(t.pct / 20)))} ${t.pct}%${hintStars([t])}`;
  const rows = tries.length <= ROWS ? tries.map(row) : [...tries.slice(0, 5).map(row), `… ${tries.length - 11} more${hintStars(tries.slice(5, -6))}`, ...tries.slice(-6).map(row)];
  return `Perfect Palette #${n + 1}\n${triesWord(tries.length)}\n\n${rows.join('\n')}${hintStars(tries) ? `\n\n${HINT_KEY}` : ''}${link ? `\n\n${link}` : ''}`;
}

// Hints (Jared, 2026-12-23): from the 8th try and every 2 tries after, until the color is matched, the Hint button puts
// one right splash of the recipe on the palette and locks it there. locks: the splashes locked so far, in order.
const HINT_AT = 8, HINT_STEP = 2;
const sum = m => Object.values(m).reduce((a, b) => a + b, 0);
const count = (seq, k) => seq.filter(x => x === k).length;
export const hintsDue = (m, locks, tries) => (tries < HINT_AT ? 0 : Math.min(sum(m), 1 + Math.floor((tries - HINT_AT) / HINT_STEP)) - locks.length);
// The next splash: a paint not locked yet comes first (one the nearest try went without, then the one there is least of), then more of the one still most short.
export function nextSplash(m, locks, best = []) {
  const short = k => m[k] - count(locks, k), left = Object.keys(m).filter(k => short(k) > 0), fresh = left.filter(k => !locks.includes(k));
  if (!fresh.length) return left.sort((a, b) => short(b) - short(a))[0];
  return fresh.sort((a, b) => best.includes(a) - best.includes(b) || m[a] - m[b])[0];
}
// Paints put on the palette with the locked splashes first; those missing are added, within the room there is (cap).
// whole: nothing had to be added or left out.
export function lockIn(seq, locks, cap) {
  const rest = seq.slice(); let missing = 0;
  for (const k of locks) { const i = rest.indexOf(k); if (i < 0) missing++; else rest.splice(i, 1); }
  return { seq: [...locks, ...rest].slice(0, cap), whole: !missing };
}
