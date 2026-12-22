// node tools/test-economy.mjs — welcome period, brush timers, saved wallets and Brush Refills.
import assert from 'node:assert/strict';
import { ECON, SHOP, packBonus, addRefills, freshEcon, loadEcon, graceRemaining, hasGrace, tick, nextIn, fullIn, canMix, afterMix, awardLevelRefills, refill, starCoins, earn, spend } from '../src/econ.js';

const t = 1_800_000_000_000;
const hour = 60 * 60 * 1000;
const end = t + 6 * hour;
const save = E => JSON.parse(JSON.stringify(E));
assert.equal(ECON.graceMs, 6 * hour);
assert.equal(ECON.max, 10);
assert.equal(ECON.regenMs, 20 * 60 * 1000);
assert.equal(ECON.breakBelow, 70);
assert.ok(!('refill' in ECON));

// The packs: a bigger one is better value, and bought refills are kept until used.
assert.deepEqual(SHOP.packs.map(k => [k.coins, k.price, packBonus(k)]), [[200, .99, 0], [1300, 4.99, 30], [8100, 19.99, 100]]);
assert.deepEqual(SHOP.refills.map(k => [k.refills, k.price, packBonus(k)]), [[1, .99, 0], [7, 4.99, 30], [40, 19.99, 100]]);
{
  const E = freshEcon(t - 7 * hour);
  assert.equal(addRefills(E, 7), 7);
  assert.equal(addRefills(E, 0), 0);
  assert.equal(loadEcon(save(E), t).brushRefills, 7);
}

// Fresh player can make arbitrarily many misses until the exact six-hour mark,
// without using brushes, incurring costs, or increasing actual brush-break statistics.
let E = freshEcon(t);
assert.equal(E.brushRefills, 0);
assert.equal(E.refillLevel, 1);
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
// Even a wallet with enough drops for the old price needs an earned refill.
assert.equal(refill(E, end + ECON.regenMs), false);
assert.equal(E.b, 1);
assert.equal(E.st.refills, 0);
assert.equal(awardLevelRefills(E, 4, 5), 1);
assert.equal(refill(E, end + ECON.regenMs), true);
assert.equal(E.b, ECON.max);
assert.equal(E.coins, ECON.start);
assert.equal(E.st.coinsOut, 0);
assert.equal(E.brushRefills, 0);
assert.equal(E.st.refills, 1);
assert.equal(refill(E, end + ECON.regenMs), false);

// Milestones can arrive in one jump, including during grace. Replaying a level after a reset earns nothing.
E = freshEcon(t);
assert.equal(awardLevelRefills(E, 1, 4), 0);
assert.equal(E.refillLevel, 4);
assert.equal(awardLevelRefills(E, 4, 5), 1);
assert.equal(awardLevelRefills(E, 4, 5), 0);
assert.equal(awardLevelRefills(E, 5, 9), 0);
assert.equal(awardLevelRefills(E, 9, 21), 3);
assert.equal(E.brushRefills, 4);
assert.equal(E.refillLevel, 21);
assert.equal(awardLevelRefills(E, 21, 1), 0);
E = loadEcon(save(E), t, 1);
assert.equal(E.refillLevel, 21);
assert.equal(awardLevelRefills(E, 1, 20), 0);
assert.equal(awardLevelRefills(E, 20, 25), 1);
assert.equal(E.brushRefills, 5);
assert.equal(E.st.coinsIn, 0);
assert.equal(E.coins, ECON.start);
// If a level change was skipped, only crossings in the current interval count.
E = freshEcon(t);
assert.equal(awardLevelRefills(E, 11, 15), 1);
assert.equal(E.refillLevel, 15);

// A double tap or a brush restored just before the tap cannot consume a spare refill.
E = loadEcon({ b: 0, at: t, brushRefills: 2, coins: 0 }, t);
assert.equal(refill(E, t), true);
assert.equal(E.b, ECON.max);
assert.equal(refill(E, t), false);
assert.equal(afterMix(E, 0, t), -1);
assert.equal(refill(E, t + ECON.regenMs), false);
assert.equal(E.b, ECON.max);
assert.equal(E.brushRefills, 1);
assert.equal(E.st.refills, 1);
assert.equal(E.coins, 0);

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
E.brushRefills = 1;
assert.ok(canMix(E, t));
assert.equal(nextIn(E, t), null);
assert.equal(fullIn(E, t), 0);
assert.equal(afterMix(E, 0, t), 0);
assert.equal(E.b, 0);
assert.equal(refill(E, t), false);
assert.equal(E.brushRefills, 1);
assert.equal(E.coins, ECON.start);
assert.equal(tick(E, t + ECON.regenMs), 1);
assert.equal(E.b, 1);
assert.equal(tick(E, end), 9);
assert.equal(E.b, ECON.max);

// Established saves do not acquire a new grace period, and their inventory,
// drops and earned rewards survive: no inferred first-open timestamp from regen.
const legacy = { b: 3, at: t, coins: 77, st: { broke: 12, coinsIn: 50, refills: 2 }, open: { example: true } };
E = loadEcon(legacy, t, 14);
assert.equal(E.refillLevel, 14);
assert.equal(E.brushRefills, 0);
assert.equal(E.st.refills, 2);
assert.equal(awardLevelRefills(E, 1, 14), 0);
assert.equal(awardLevelRefills(E, 14, 15), 1);
for (const invalid of [-1, 1.5, '5', null, Infinity]) {
  const repaired = loadEcon({ ...legacy, brushRefills: invalid, refillLevel: invalid }, t, 12);
  assert.equal(repaired.brushRefills, 0);
  assert.equal(repaired.refillLevel, 12);
}
assert.equal(hasGrace(E, t), false);
assert.equal(E.b, 3);
assert.equal(E.coins, 77);
assert.equal(E.st.broke, 12);
assert.equal(E.st.coinsIn, 50);
assert.equal(E.open.example, true);
E = loadEcon(undefined, t);
assert.equal(E.refillLevel, 1);
assert.equal(E.brushRefills, 0);
assert.equal(E.b, ECON.max);
assert.equal(hasGrace(E, t), false);
assert.equal(afterMix(E, 0, t), -1);

// Unlimited preserves any saved refills. Standard drop rewards and spending still work.
E.unlimited = true;
E.brushRefills = 1;
assert.equal(afterMix(E, 0, t), 0);
assert.equal(refill(E, t), false);
assert.equal(E.brushRefills, 1);
assert.equal(nextIn(E, t), null);
assert.equal(starCoins(3, 1), 20);
assert.equal(earn(E, starCoins(3, 1), 'stars'), 20);
assert.ok(spend(E, 10));

console.log('Economy tests passed for grace, regeneration, migration, refill rewards and spending.');
