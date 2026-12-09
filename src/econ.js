// Perfect Palette: brushes and coins.
//
// Brushes are the game's pace (both modes): a mix needs a brush in hand; a mix under ECON.breakBelow breaks one; a 100%
// gives one back (never past ECON.max). A broken brush comes back by itself, one every ECON.regenMs. With none left
// the bowl waits: for the next brush, or for coins spent on a refill.
// Coins are earned (a level in Endless, a painting's stars the first time they are earned) and spent (a refill, an
// exhibit opened before the room ahead of it is finished).
//
// Later, real money: a coin pack is earn(E, n, 'pack'); "Unlimited brushes" is E.unlimited = true (no brush is ever
// needed, broken or shown as short). Nothing else needs to change for either.
//
// Pure: every function takes the wallet E (kept in the save as S.econ) and the time, and changes E in place.
export const ECON = {
  max: 10,                       // brushes when full
  regenMs: 20 * 60 * 1000,       // a broken brush comes back after this long
  breakBelow: 70,                // a mix under this match (a miss: it scores nothing) breaks the brush
  refundAt: 100,                 // a mix this good gives a brush back
  start: 50,                     // coins a new wallet holds
  refill: 40,                    // coins for a full set of brushes
  warm: 20,                      // coins to replay an exhibit's "Meet the paints" (the first one is free)
  exhibit: 150,                  // coins to open an exhibit early
  level: 10,                     // coins for each Endless level reached
  star: 10,                      // coins for each star a painting earns, the first time it earns it
};

// What the shop shows for sale once the App Store version has in-app purchases. Not on sale yet: each says "Soon"
// until it has a price. A pack bought is earn(E, coins, 'pack'); Unlimited brushes is E.unlimited = true.
// Placeholder sizes until Jared picks the packs and prices.
export const SHOP = {
  unlimited: null,               // its price once on sale, e.g. '$4.99'
  packs: [{ coins: 200, n: 1, price: null }, { coins: 600, n: 2, price: null }, { coins: 1500, n: 3, price: null }],
};

// stats: what the wallet has seen, for the hidden stats screen (tuning the numbers above).
export const freshEcon = now => ({ b: ECON.max, at: now, coins: ECON.start, unlimited: false, open: {}, st: { broke: 0, back: 0, outs: 0, refills: 0, coinsIn: 0, coinsOut: 0 } });

// A wallet from the save, made whole (an old save has none: a full one).
export function loadEcon(e, now) {
  const E = Object.assign(freshEcon(now), e && typeof e === 'object' ? e : null);
  E.st = Object.assign(freshEcon(now).st, E.st && typeof E.st === 'object' ? E.st : null);
  if (!E.open || typeof E.open !== 'object') E.open = {};
  if (!(E.b >= 0)) E.b = ECON.max;
  E.b = Math.min(ECON.max, Math.floor(E.b));
  if (!(E.coins >= 0)) E.coins = 0;
  if (!(E.at > 0)) E.at = now;
  tick(E, now);
  return E;
}

// The brushes that have come back since E.at. A full set keeps E.at at now, so the next broken one starts its own wait.
// A clock turned back starts the wait over rather than give brushes for nothing.
export function tick(E, now) {
  if (E.at > now) E.at = now;
  if (E.b >= ECON.max) { E.b = ECON.max; E.at = now; return 0; }
  const n = Math.floor((now - E.at) / ECON.regenMs);
  if (n <= 0) return 0;
  const was = E.b;
  E.b = Math.min(ECON.max, E.b + n);
  E.at = E.b >= ECON.max ? now : E.at + n * ECON.regenMs;
  return E.b - was;
}
// ms until the next brush comes back (null: full, or unlimited).
export function nextIn(E, now) { if (E.unlimited || E.b >= ECON.max) return null; return Math.max(0, E.at + ECON.regenMs - now); }
// ms until the set is full again.
export function fullIn(E, now) { const n = nextIn(E, now); return n == null ? 0 : n + (ECON.max - E.b - 1) * ECON.regenMs; }
export const canMix = (E, now) => { tick(E, now); return E.unlimited || E.b > 0; };

// A mix's effect on the brushes: -1 (broken), +1 (one back), 0.
export function afterMix(E, pct, now) {
  tick(E, now);
  if (E.unlimited) return 0;
  if (pct < ECON.breakBelow) {
    if (E.b >= ECON.max) E.at = now;              // the wait for this one starts now
    E.b = Math.max(0, E.b - 1); E.st.broke++;
    if (!E.b) E.st.outs++;
    return -1;
  }
  if (pct >= ECON.refundAt && E.b < ECON.max) { E.b++; E.st.back++; if (E.b >= ECON.max) E.at = now; return 1; }
  return 0;
}

export function earn(E, n, why) { if (!(n > 0)) return 0; E.coins += n; E.st.coinsIn += n; return n; }
export function spend(E, n) { if (!(n >= 0) || E.coins < n) return false; E.coins -= n; E.st.coinsOut += n; return true; }
// A full set for ECON.refill coins (false: not enough coins, or already full).
export function refill(E, now) {
  tick(E, now);
  if (E.b >= ECON.max || !spend(E, ECON.refill)) return false;
  E.b = ECON.max; E.at = now; E.st.refills++;
  return true;
}
// Coins for a painting finished with `stars`, when its best before had `had` (none: never finished).
export const starCoins = (stars, had) => Math.max(0, stars - (had || 0)) * ECON.star;

// "12:05", "1:02:05": a countdown.
export function clock(ms) {
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60, p = v => String(v).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(x)}` : `${m}:${p(x)}`;
}
