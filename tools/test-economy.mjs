// node tools/test-economy.mjs — welcome period, brush timers, saved wallets and refill costs.
import assert from 'node:assert/strict';
import { ECON, freshEcon, loadEcon, graceRemaining, hasGrace, tick, nextIn, fullIn, canMix, afterMix, refill, starCoins, earn, spend } from '../src/econ.js';

const t = 1_800_000_000_000;
const hour = 60 * 60 * 1000;
const end = t + 6 * hour;
const save = E => JSON.parse(JSON.stringify(E));
assert.equal(ECON.graceMs, 6 * hour);
assert.equal(ECON.max, 10);
assert.equal(ECON.regenMs, 20 * 60 * 1000);
assert.equal(ECON.breakBelow, 70);
assert.equal(ECON.refill, 40);

// Fresh player can make arbitrarily many misses until the exact six-hour mark,
// without using brushes, incurring costs, or increasing actual brush-break statistics.
let E = freshEcon(t);
assert.equal(graceRemaining(E, t), 6 * hour);
assert.equal(nextIn(E, t), null);
assert.equal(fullIn(E, t), 0);
for (let i = 0; i < 100; i++) {
  assert.ok(canMix(E, t + i * 1000));
  assert.equal(afterMix(E, 0, t + i * 1000), 0);
}
assert.equal(E.b, ECON.max);
assert.equal(E.coins, ECON.start);
assert.equal(E.st.broke, 0);
assert.equal(E.st.outs, 0);
assert.equal(afterMix(E, 69, end - 1), 0);
assert.equal(graceRemaining(E, end - 1), 1);
assert.equal(afterMix(E, 69, end), -1);
assert.equal(E.b, 9);
assert.equal(E.st.broke, 1);
assert.equal(E.graceUntil, null);
assert.equal(nextIn(E, end), ECON.regenMs);
assert.equal(fullIn(E, end), ECON.regenMs);

// The ordinary 10-brush set and precise 20-minute regeneration are unchanged.
assert.equal(afterMix(E, 70, end), 0);
for (let i = 0; i < 9; i++) assert.equal(afterMix(E, 69, end), -1);
assert.equal(E.b, 0);
assert.equal(E.st.outs, 1);
assert.equal(canMix(E, end + ECON.regenMs - 1), false);
assert.equal(nextIn(E, end + ECON.regenMs - 1), 1);
assert.equal(fullIn(E, end + ECON.regenMs - 1), 1 + 9 * ECON.regenMs);
assert.equal(canMix(E, end + ECON.regenMs), true);
assert.equal(E.b, 1);
assert.equal(refill(E, end + ECON.regenMs), true);
assert.equal(E.b, ECON.max);
assert.equal(E.coins, ECON.start - ECON.refill);
assert.equal(E.st.refills, 1);
assert.equal(refill(E, end + ECON.regenMs), false);

// The grace countdown is wall time, persists across a save, and expires offline.
E = freshEcon(t);
tick(E, t + hour);
E = loadEcon(save(E), t + 4 * hour);
assert.equal(graceRemaining(E, t + 4 * hour), 2 * hour);
assert.equal(afterMix(E, 0, t + 4 * hour), 0);
E = loadEcon(save(E), end + hour);
assert.equal(hasGrace(E, end + hour), false);
assert.equal(E.graceUntil, null);
assert.equal(E.b, ECON.max);
assert.equal(afterMix(E, 0, end + hour), -1);

// A clock turned back cannot restore consumed grace or re-open an expired period.
E = freshEcon(t);
tick(E, t + 5 * hour);
assert.equal(graceRemaining(E, t + 5 * hour), hour);
E = loadEcon(save(E), t + hour);
assert.equal(graceRemaining(E, t + hour), hour);
tick(E, end);
E = loadEcon(save(E), t);
assert.equal(graceRemaining(E, t), 0);
assert.equal(hasGrace(E, t), false);

// Grace bypasses gating without changing inventory or misleadingly charging a refill;
// normal regeneration continues if a saved wallet happens to have a partial set.
E = freshEcon(t);
E.b = 0;
assert.ok(canMix(E, t));
assert.equal(nextIn(E, t), null);
assert.equal(fullIn(E, t), 0);
assert.equal(afterMix(E, 0, t), 0);
assert.equal(E.b, 0);
assert.equal(refill(E, t), false);
assert.equal(E.coins, ECON.start);
assert.equal(tick(E, t + ECON.regenMs), 1);
assert.equal(E.b, 1);
assert.equal(tick(E, end), 9);
assert.equal(E.b, ECON.max);

// Established saves do not acquire a new grace period, and their inventory,
// drops and earned rewards survive: no inferred first-open timestamp from regen.
const legacy = { b: 3, at: t, coins: 77, st: { broke: 12, coinsIn: 50 }, open: { example: true } };
E = loadEcon(legacy, t);
assert.equal(hasGrace(E, t), false);
assert.equal(E.b, 3);
assert.equal(E.coins, 77);
assert.equal(E.st.broke, 12);
assert.equal(E.st.coinsIn, 50);
assert.equal(E.open.example, true);
E = loadEcon(undefined, t);
assert.equal(E.b, ECON.max);
assert.equal(hasGrace(E, t), false);
assert.equal(afterMix(E, 0, t), -1);

// Unlimited remains supported by the wallet; no added exhibit reward.
E.unlimited = true;
assert.equal(afterMix(E, 0, t), 0);
assert.equal(refill(E, t), false);
assert.equal(nextIn(E, t), null);
assert.equal(starCoins(3, 1), 20);
assert.equal(earn(E, starCoins(3, 1), 'stars'), 20);
assert.ok(spend(E, 10));

console.log('Economy tests passed: first-open grace, expiry, saved clocks, legacy wallet, brush/refill timing and standard rewards.');
