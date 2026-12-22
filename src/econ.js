// Perfect Palette: brushes, Brush Refills and coins (shown to players as paint drops).
//
// Brushes are the game's pace (both modes): a mix needs a brush in hand; a mix under ECON.breakBelow breaks one (no mix
// gives one back: ECON.refundAt is off). A broken brush comes back by itself, one every ECON.regenMs. With none left
// the bowl waits for the next brush or a Brush Refill. For six hours after the first opening,
// brushes are protected and every mix is available. The set and ordinary regeneration remain intact.
// Every fifth level and each newly opened exhibit earn a Brush Refill. One restores the whole set.
// Coins earned from levels and stars pay for exhibits, decorations, music and practice.
//
// Real money (the iOS app only, src/store.js): a pack bought goes in by grantPack. "Unlimited brushes" would be
// E.unlimited = true (no brush is ever needed, broken or shown as short); nothing sells it.
//
// Pure: every function takes the wallet E (kept in the save as S.econ) and the time, and changes E in place.
export const ECON = {
  graceMs: 6 * 60 * 60 * 1000,   // wall-clock welcome period, beginning at first open
  max: 10,                       // brushes when full
  regenMs: 20 * 60 * 1000,       // a broken brush comes back after this long
  breakBelow: 70,                // a mix under this match (a miss: it scores nothing) breaks the brush
  refundAt: null,                // a mix this good gives a brush back; null: none ever does (Jared's call, 2026-12-09)
  start: 50,                     // coins a new wallet holds
  warm: 20,                      // coins to replay an exhibit's "Meet the paints" (the first one is free)
  exhibit: 150,                  // coins to open an exhibit (every room but the first paintings)
  level: 10,                     // coins for each Endless level reached
  star: 10,                      // coins for each star a painting earns, the first time it earns it
};

// The coin and refill packs the shop shows. id: the consumable's product ID in App Store Connect (never reuse or rename one).
// price: US dollars, shown on the web page, where nothing is on sale; the app shows Apple's own price. A bigger
// pack gives more coins per dollar: the bonus over the smallest pack's rate grows with each (Jared's call: not linear).
// No Unlimited brushes, and three packs of each only (Jared's calls).
// The $4.99 packs are a 30% bonus and the $19.99 ones 100%. A 30% bonus is 6.5 refills: 7 are given, and it is still called 30%.
const PRODUCT = 'com.jarheadlabs.perfectpalette.';
export const SHOP = {
  packs: [
    { id: PRODUCT + 'drops200', coins: 200, price: 0.99 },
    { id: PRODUCT + 'drops1300', coins: 1300, price: 4.99 },
    { id: PRODUCT + 'drops8100', coins: 8100, price: 19.99 },
  ],
  refills: [
    { id: PRODUCT + 'refills1', refills: 1, price: 0.99 },
    { id: PRODUCT + 'refills7', refills: 7, price: 4.99, bonus: 30 },
    { id: PRODUCT + 'refills40', refills: 40, price: 19.99 },
  ],
};
// A pack's bonus over the smallest pack's amount per dollar, in whole 5% steps (0 for the smallest), unless it names its own.
export const packBonus = (k, base = k.refills ? SHOP.refills[0] : SHOP.packs[0]) => k.bonus
  ?? Math.round(((k.refills || k.coins) / k.price) / ((base.refills || base.coins) / base.price) * 20 - 20) * 5;

// stats: what the wallet has seen, for the hidden stats screen (tuning the numbers above).
export const freshEcon = now => ({
  b: ECON.max, at: now, graceUntil: now + ECON.graceMs, graceSeen: now,
  brushRefills: 0, refillLevel: 1, coins: ECON.start, unlimited: false, open: {}, songs: {},
  tx: [],                                                            // App Store transactions already given (grantPack)
  st: { broke: 0, back: 0, outs: 0, refills: 0, coinsIn: 0, coinsOut: 0 },
});

const validLevel = n => Number.isSafeInteger(n) && n >= 1;

// A wallet from the save, made whole (an old save has none: a full one).
export function loadEcon(e, now, currentLevel = 1) {
  const E = Object.assign(freshEcon(now), e && typeof e === 'object' ? e : null);
  // Start older wallets at their current level. Past levels and purchases earn no retroactive refills.
  if (!Number.isSafeInteger(E.brushRefills) || E.brushRefills < 0) E.brushRefills = 0;
  if (!validLevel(e?.refillLevel)) E.refillLevel = validLevel(currentLevel) ? currentLevel : 1;
  // A pre-grace wallet has no reliable first-open clock: its "at" records brush regeneration, not the first opening.
  // Do not grant another welcome period to an existing save (including a save from before wallets).
  if (!e || !Number.isFinite(e.graceUntil) || e.graceUntil <= 0) E.graceUntil = null;
  E.graceSeen = E.graceUntil === null ? null
    : Math.max(E.graceUntil - ECON.graceMs, Number.isFinite(e.graceSeen) ? e.graceSeen : 0);
  E.st = Object.assign(freshEcon(now).st, E.st && typeof E.st === 'object' ? E.st : null);
  if (!Array.isArray(E.tx)) E.tx = [];
  if (!E.open || typeof E.open !== 'object') E.open = {};
  if (!(E.b >= 0)) E.b = ECON.max;
  E.b = Math.min(ECON.max, Math.floor(E.b));
  if (!(E.coins >= 0)) E.coins = 0;
  if (!(E.at > 0)) E.at = now;
  tick(E, now);
  return E;
}

// Milliseconds left in the one-time welcome period. The high-water timestamp prevents a backward clock adjustment
// from increasing the remaining time, and tick permanently closes the period when it reaches zero.
export function graceRemaining(E, now) {
  return E.graceUntil == null ? 0 : Math.max(0, E.graceUntil - Math.max(now, E.graceSeen ?? now));
}
export const hasGrace = (E, now) => graceRemaining(E, now) > 0;

// The brushes that have come back since E.at. A full set keeps E.at at now, so the next broken one starts its own wait.
// A clock turned back starts the wait over rather than give brushes for nothing.
export function tick(E, now) {
  if (E.graceUntil != null) {
    if (!hasGrace(E, now)) { E.graceUntil = null; E.graceSeen = null; }
    else E.graceSeen = Math.max(now, E.graceSeen ?? now);
  }
  if (E.at > now) E.at = now;
  if (E.b >= ECON.max) { E.b = ECON.max; E.at = now; return 0; }
  const n = Math.floor((now - E.at) / ECON.regenMs);
  if (n <= 0) return 0;
  const was = E.b;
  E.b = Math.min(ECON.max, E.b + n);
  E.at = E.b >= ECON.max ? now : E.at + n * ECON.regenMs;
  return E.b - was;
}
// ms until the next brush comes back (null: full, unlimited, or welcome period).
export function nextIn(E, now) { if (E.unlimited || hasGrace(E, now) || E.b >= ECON.max) return null; return Math.max(0, E.at + ECON.regenMs - now); }
// ms until the set is full again.
export function fullIn(E, now) { const n = nextIn(E, now); return n == null ? 0 : n + (ECON.max - E.b - 1) * ECON.regenMs; }
export const canMix = (E, now) => { tick(E, now); return E.unlimited || hasGrace(E, now) || E.b > 0; };

// A mix's effect on the brushes: -1 (broken), +1 (one back), 0.
export function afterMix(E, pct, now) {
  tick(E, now);
  if (E.unlimited || hasGrace(E, now)) return 0;
  if (pct < ECON.breakBelow) {
    if (E.b >= ECON.max) E.at = now;              // the wait for this one starts now
    E.b = Math.max(0, E.b - 1); E.st.broke++;
    if (!E.b) E.st.outs++;
    return -1;
  }
  if (ECON.refundAt != null && pct >= ECON.refundAt && E.b < ECON.max) { E.b++; E.st.back++; if (E.b >= ECON.max) E.at = now; return 1; }
  return 0;
}

export function earn(E, n, why) { if (!(n > 0)) return 0; E.coins += n; E.st.coinsIn += n; return n; }
// Refills bought: kept until they are used.
export function addRefills(E, n) { if (!(n > 0)) return 0; E.brushRefills += n; return n; }
// A pack paid for, once per App Store transaction. Returns the pack, or null if this transaction was already given.
export function grantPack(E, id, tx) {
  const k = SHOP.packs.concat(SHOP.refills).find(p => p.id === id);
  if (!k || E.tx.includes(tx)) return null;
  E.tx = E.tx.concat(tx).slice(-200);
  if (k.refills) addRefills(E, k.refills); else earn(E, k.coins, 'pack');
  return k;
}
export function spend(E, n) { if (!(n >= 0) || E.coins < n) return false; E.coins -= n; E.st.coinsOut += n; return true; }
// Keep the highest level reached in the wallet so resetting Endless cannot earn a milestone twice.
export function awardLevelRefills(E, before, after) {
  const from = Math.max(before, E.refillLevel);
  E.refillLevel = Math.max(from, after);
  const count = Math.floor(E.refillLevel / 5) - Math.floor(from / 5);
  E.brushRefills += count;
  return count;
}

// Apply any natural regeneration first so a full set never costs a Brush Refill.
export function refill(E, now) {
  tick(E, now);
  if (E.unlimited || hasGrace(E, now) || E.b >= ECON.max || !E.brushRefills) return false;
  E.brushRefills--;
  E.b = ECON.max; E.at = now; E.st.refills++;
  return true;
}
// Coins for a painting finished with `stars`, when its best before had `had` (none: never finished).
export const starCoins = (stars, had) => Math.max(0, stars - (had || 0)) * ECON.star;

// "12:05", "1:02:05": a countdown.
// A wait to the minute, no seconds: "3:10" (hours and minutes), "9 min" under an hour.
export function clockHM(ms) {
  const m = Math.max(1, Math.ceil(ms / 60000)), h = Math.floor(m / 60);
  return h ? `${h}:${String(m % 60).padStart(2, '0')}` : `${m} min`;
}
export function clock(ms) {
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60, p = v => String(v).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(x)}` : `${m}:${p(x)}`;
}
