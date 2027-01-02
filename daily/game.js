// Today's Color: the rules. No page here, so tests run it alone. The days and the colors are the main game's own
// (tools/test-daily-site.mjs holds them equal), so everyone has the same color on the same day, wherever they play.
import MIXES from './mixes.js?v=22';

export const NAME = 'Kroma Mix';
export const PAINTS = [['r', 'Red', [226, 40, 70]], ['y', 'Yellow', [252, 214, 28]], ['b', 'Blue', [44, 84, 208]], ['k', 'Black', [46, 42, 44]], ['w', 'White', [250, 248, 242]]];
export const paint = k => PAINTS.find(p => p[0] === k);
export const CAP = 8;

// Never reorder: a day's color is its place in the list.
const DAYS = 'r2y1w4 y2k1w2 r1b5w1 r1y2w2 y5b2 r4y1 y2w3 y1b5w1 r2y1k1w3 y6b1 r5b1w1 r1y3w2 y1b1w4 r4y1b1k1 r1y3b1w1 b4k1w1 r2y3k1 y3b1k1 r2w5 r1y3k1w1 y2b3k1 r2y1w3 y3k1w3 r1b4w2 r2y1b1w1 r1y3b3 r5y1w1 y3w2 y1b4 r2y3 y5b1k1 r4b1w1 r1y1k1w4 y1b1w5 r3y1w3 y4k1w1 b2w3 r1y1w4 y3b1k1w1 r2w3 r2y2b1w1 y2b3w2 r2y1w2 r1y2b1w3 r1b4k1w1 r1y1k1w1 y2b1w2 r5y1 y3w1 y1b4w1 r2y2w1 r1y3b2w1 r2b4w1 r1y2w4 y1b1k1w1 r3y1w2 r1y4b1w1 b3k1w1 r2y4w1 y4b1 r1w3 r1y4k1 y2b3k1w1 r2y1k1 y3k1w2 b6w1 r2y4k1 y2b1w3 r6w1 y5w1 y1b4w2 r3y1b1w2 r1y3b2 r1b3 r1y5 y3b2w1 r3y1k1 y3k1 b4k1w2 r1y1w3 y3b1k1w2 r4k1w1 r2y2b1k1 y3b3w1 r3y2w1 y1w5 b5w1 r2y3k1w1 y2b1k1 r5w1 r2y3b1w1 y1b3 r3y2k1w1 r1y3b2k1 r1b4 r1y1k1w3 y1b1k1w2 r3y1w1 y4k1 b2w5 r2y2k1w1 y4b1w1 r3k1w1 r1y2k1w2 y2b2w1 r2y1w1 y2k1w1 b4w1 r3y2b1w1 y2b1w4 r5k1 r2y4b1 y1b3w1 r2y1k1w2 r1y4b2 r1b5 r2y1b1w2 y3b2k1 r4y1k1w1 r1y3b1 b3k1w2 r2y3w2 y4b1w2 r4k1w2 r3y2b2 y2b2k1 r4y2k1 y1w4 b5k1 r1y2w1 y2b1k1w1 r4w1 r2y3b1k1 y2b5 r3y3w1 y1k1w5 r1b3w1 r1y2k1 y3b2w2 r5y2 r1y4b1 b1w3 r1y1w2 r1y2b2 r3k1w2 r2y2b1 y2b2k1w1 r3y1k1w2 r1y2b1w2 b3w1 r2y1b1 y3b1 r4k1 r1y3k1w2 y2b4w1 r3y1b1w1 y2k1w4 r1b4k1 r1y2w3 y1b1k1w3 r4y1k1 y5k1 b2k1w1 r2y3w1 r1y2b2w2 r3k1w3 r1y3k1 y2b2w3 r3y2 y4k1w2 b4k1 r3y2b1k1 y2b1k1w2 r3w1 r2y2b1w2 y1b2w1 r2y1k1w1 y1k1w4 r1b5k1 r1y1k1w2 y3b2k1w1 r4y1w2 r1y5b1 b3k1w3 r2y2w3 r1y2b2w1 r2k1w1 r1y2k1w1 y1b1w2 r4y1b1w1 r1y3b1w2 b5w2 r1y3 y2b1k1w3 r5w2 r1y4k1w1 y2b3 r3y1b1 y1k1w3 r1b3w2 r1y3w1 y4b2w1 r3y1 r1y2b1 b2k1w2 r2y2k1 y4b1k1 r2k1w2 r1y4w2 y2b2k1w2 r3y1k1w1 y3k1w1 b3k1 r2y2k1w2 y3b1w1 r3k1 r1y5k1 y1b2w2 r3y2k1 y1k1w2 r1b4w1 r3y3b1 y2b1w1 r4y1w1 r1y2b1k1 y1b6 r3y3k1 y4b1k1w1 r2k1w3 r1y5w1 y1b1w3 r4y2w1 r1y2b1w1 b3w2 r1y1w5 y3b1w2 r3w2 r2y3b1 y1b2w3 r3y2w2 y2k1w3 r1b3w3 r1y4 y4b2k1 r5y1k1 y6k1 y1b5 r4y2b1 y5b1 r6b1 r1y3w3 y3b2 r4y1b1 y1w3 b5k1w1 r3y2b1 y3b1w3 r5k1w1 r1y2k1w3 y2b3w1'.split(' ');
const DAY_1 = Date.UTC(2026, 11, 22);
export const DAY_COUNT = DAYS.length;       // then the list starts again
export const dayNo = (d = new Date()) => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - DAY_1) / 864e5);
export const dayOf = n => new Date(DAY_1 + n * 864e5), dayAt = (y, m, d) => Math.round((Date.UTC(y, m, d) - DAY_1) / 864e5);   // a day's date (read its UTC parts), and back
export const dayDate = (n, o = { weekday: 'long', month: 'long', day: 'numeric' }) => new Date(DAY_1 + n * 864e5).toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });
export function dayRecipe(n) {
  const m = {}, s = DAYS[((n % DAYS.length) + DAYS.length) % DAYS.length];
  for (const [, k, q] of s.matchAll(/([a-z])(\d)/g)) m[k] = +q;
  return m;
}

const table = new Map();
{
  const bin = atob(MIXES); let i = 0;
  for (let r = 0; r <= CAP; r++) for (let y = 0; r + y <= CAP; y++) for (let b = 0; r + y + b <= CAP; b++) for (let k = 0; r + y + b + k <= CAP; k++) for (let w = 0; r + y + b + k + w <= CAP; w++) {
    table.set(`${r}${y}${b}${k}${w}`, [bin.charCodeAt(i++), bin.charCodeAt(i++), bin.charCodeAt(i++)]);
  }
}
export const sum = m => Object.values(m).reduce((a, b) => a + b, 0);
export const counts = seq => seq.reduce((m, k) => { m[k] = (m[k] || 0) + 1; return m; }, {});
export const mixOf = m => table.get([...'rybkw'].map(k => m[k] || 0).join('')).slice();
// How close two colors look, 0 to 100.
export function match(a, b) {
  const rm = (a[0] + b[0]) / 2, dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2];
  return Math.max(0, 100 - Math.round(Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db) / 3));
}
// A word on how close the mix came.
const SAYS = [[100, 'Gone!'], [95, 'Just a smidge off'], [88, 'So close'], [75, 'Nice, closer'], [60, 'Getting warmer'], [40, 'Keep going'], [20, 'Way off'], [0, 'Nope']];
export const saysOf = pct => SAYS.find(s => pct >= s[0])[1];
export const triesWord = n => (n === 1 ? '1 try' : `${n} tries`);

// Hints: from the 8th try and every 2 tries after. The first says how many spots the color uses, the second how many
// paints, and each one after locks a right splash on the dish (Jared, 2026-12-31; the game's own daily only locks).
export const CLUES = 2;
const HINT_AT = 8, HINT_STEP = 2, count = (seq, k) => seq.filter(x => x === k).length;
export const hintsDue = (m, taken, tries) => (tries < HINT_AT ? 0 : Math.min(sum(m) + CLUES, 1 + Math.floor((tries - HINT_AT) / HINT_STEP)) - taken);
export function nextSplash(m, locks, best = []) {
  const short = k => m[k] - count(locks, k), left = Object.keys(m).filter(k => short(k) > 0), fresh = left.filter(k => !locks.includes(k));
  if (!fresh.length) return left.sort((a, b) => short(b) - short(a))[0];
  return fresh.sort((a, b) => best.includes(a) - best.includes(b) || m[a] - m[b])[0];
}
export function lockIn(seq, locks) {
  const rest = seq.slice(); let missing = 0;
  for (const k of locks) { const i = rest.indexOf(k); if (i < 0) missing++; else rest.splice(i, 1); }
  return { seq: [...locks, ...rest].slice(0, CAP), whole: !missing };
}

// { day: tries } summed up as Wordle does.
export function record(log, today) {
  const days = Object.keys(log).map(Number).sort((a, b) => a - b), bars = Array(10).fill(0);
  let total = 0, run = 0, best = 0;
  days.forEach((d, i) => { total += log[d]; bars[Math.min(log[d], 10) - 1]++; run = i && days[i - 1] === d - 1 ? run + 1 : 1; best = Math.max(best, run); });
  return { played: days.length, avg: days.length ? total / days.length : 0, streak: days.length && days[days.length - 1] >= today - 1 ? run : 0, best, bars };
}

// The result as text: a row of the nearest emoji square a try, a square for every full 20%, a * for every hint.
function oklab([r, g, b]) {
  const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, R = f(r), G = f(g), B = f(b);
  const l = Math.cbrt(.4122214708 * R + .5363325363 * G + .0514459929 * B), m = Math.cbrt(.2119034982 * R + .6806995451 * G + .1073969566 * B), s = Math.cbrt(.0883024619 * R + .2817188376 * G + .6299787005 * B);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
}
export function square(c) {
  const [L, a, b] = oklab(c), C = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  if (C < .035) return L < .6 ? '⬛' : '⬜';
  if (h >= 285 && h < 345 || (h >= 345 || h < 15) && (L > .72 || C < .1)) return '🟪';
  if (h >= 195 && h < 285) return '🟦';
  if (h >= 112 && h < 195) return '🟩';
  if (h >= 15 && h < 100 && (L < .58 && C < .16 || L < .7 && C < .13)) return '🟫';
  return h >= 82 && h < 112 ? '🟨' : h >= 38 && h < 82 ? '🟧' : '🟥';
}
export const stars = tries => '*'.repeat(tries.reduce((a, t) => a + (t.h || 0), 0));
export function shareText(n, tries, link) {
  const row = t => `${square(t.c).repeat(Math.max(1, Math.floor(t.pct / 20)))} ${t.pct}%${stars([t])}`;
  const rows = tries.length <= 12 ? tries.map(row) : [...tries.slice(0, 5).map(row), `… ${tries.length - 11} more${stars(tries.slice(5, -6))}`, ...tries.slice(-6).map(row)];
  return `${NAME} #${n + 1}\n${triesWord(tries.length)}\n\n${rows.join('\n')}${stars(tries) ? '\n\n* hint' : ''}\n\n${link}`;
}

// The move to a new address (kromamix.art): a browser keeps a site's save under its address, so the old address hands
// the record over in the link it sends people on with (#from=…), and the new one takes it in. carryIn trusts nothing
// in it: anyone can write a link, so only a record of exactly the save's shape comes through, and it only ever fills
// what the new address lacks (mergeSave).
const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi, keys = a => Array.isArray(a) && a.length <= CAP && a.every(k => typeof k === 'string' && PAINTS.some(p => p[0] === k));
export function carryOut(S, id, x) {
  const s = JSON.stringify({ v: 1, log: S.log, day: S.day, id, ...(x ? { x: 1 } : {}) }), b = new TextEncoder().encode(s); let t = ''; for (const x of b) t += String.fromCharCode(x);
  return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function carryIn(text) {
  let o; try { const t = atob(String(text).replace(/-/g, '+').replace(/_/g, '/')); o = JSON.parse(new TextDecoder().decode(Uint8Array.from(t, c => c.charCodeAt(0)))); } catch (e) { return null; }
  if (!o || o.v !== 1 || !o.log || typeof o.log !== 'object' || Array.isArray(o.log)) return null;
  const log = {}; for (const [d, t] of Object.entries(o.log)) if (/^\d{1,5}$/.test(d) && int(t, 1, 9999)) log[+d] = t;
  const D = o.day; let day = null;
  if (D && int(D.n, 0, 99999) && keys(D.seq) && int(D.pre || 0, 0, D.seq.length) && keys(D.hints || []) && Array.isArray(D.tries) && D.tries.length <= 2000
    && D.tries.every(t => t && Array.isArray(t.c) && t.c.length === 3 && t.c.every(v => int(v, 0, 255)) && int(t.pct, 0, 100) && keys(t.seq) && (t.h == null || int(t.h, 0, 99))))
    day = { n: D.n, seq: D.seq.slice(), pre: D.pre || 0, tries: D.tries.map(t => ({ c: t.c.slice(), pct: t.pct, seq: t.seq.slice(), ...(t.h ? { h: t.h } : {}) })), hints: (D.hints || []).slice(), done: D.done === true && D.tries.some(t => t.pct === 100), ...(int(D.info, 0, CLUES) ? { info: D.info } : {}) };
  return { log, day, id: typeof o.id === 'string' && /^[0-9a-f]{16}$/.test(o.id) ? o.id : null, x: o.x === 1 };
}
// What came along fills in what is missing here and never replaces a day played here: every day this address has no
// tries for, and the day's own play when it is later, or the same day and further on.
export function mergeSave(S, inc) {
  for (const [d, t] of Object.entries(inc.log)) if (!(S.log[d] > 0)) S.log[d] = t;
  const a = S.day, b = inc.day;
  if (b && (!a || b.n > a.n || (b.n === a.n && !a.done && (b.done || b.tries.length > a.tries.length)))) S.day = b;
  return S;
}
