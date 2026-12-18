// node tools/test-paint-mixing.mjs — check the actual hues and every two-paint ratio in the game.
import assert from 'node:assert/strict';
import { paintMix, PM_PAINT } from '../src/mix.js';
import { Color } from '../src/spectral.js';

globalThis.self ??= globalThis; // remote.js reads self during import
const { EXHIBITS_ALL } = await import('../src/exhibits.js');

// Duet holds up to sixteen drops. The two recipes used to share a cache key.
const gold = paintMix({ r: 1, y: 11 }), scarlet = paintMix({ r: 11, y: 1 });
assert.ok(gold[1] > scarlet[1] + 80);
assert.deepEqual(paintMix({ y: 11, r: 1 }), gold);
assert.deepEqual(paintMix({ y: 1, r: 11 }), scarlet);

// Hue alone can give a near-gray mix a passing grade. Require visible chroma too.
for (const [a, b, name, min, max, chroma] of [
  ['r', 'y', 'orange', 35, 70, 0.12],
  ['b', 'y', 'green', 120, 165, 0.09],
  ['r', 'b', 'violet', 280, 325, 0.05],
]) {
  const [, c, h] = new Color(paintMix({ [a]: 1, [b]: 1 })).OKLCh;
  assert.ok(h >= min && h <= max && c >= chroma, `${name} has hue ${h} and chroma ${c}`);
}

const pairs = new Set();
for (const { keys } of EXHIBITS_ALL) {
  for (const a of keys) for (const b of keys) if (a < b) pairs.add(a + b);
}
const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const tolerance = 0.002; // Allow small reversals from rounding to 8-bit sRGB.
for (const [a, b] of pairs) {
  const ramp = new Map();
  for (let total = 1; total <= 8; total++) {
    for (let i = 0; i <= total; i++) {
      const ratio = i / total, c = paintMix({ [a]: total - i, [b]: i });
      if (ramp.has(ratio)) assert.deepEqual(c, ramp.get(ratio), `${a}+${b} changes when scaled to ${total} drops`);
      ramp.set(ratio, c);
    }
  }
  assert.deepEqual(ramp.get(0), PM_PAINT[a].c);
  assert.deepEqual(ramp.get(1), PM_PAINT[b].c);
  const steps = [...ramp.keys()].sort((x, y) => x - y).map(f => new Color(ramp.get(f)).OKLab);
  // Moving away from either end should take us progressively farther from that pot.
  for (const rampSteps of [steps, steps.slice().reverse()]) {
    let farthest = 0;
    for (const step of rampSteps) {
      const d = distance(rampSteps[0], step);
      assert.ok(d + tolerance >= farthest, `${a}+${b} reversed direction`);
      farthest = Math.max(d, farthest);
    }
  }
}
console.log(`Passed three secondary hues and all ratios for ${pairs.size} paint pairs.`);
