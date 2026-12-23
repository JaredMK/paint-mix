// Guest gifts in ordinary Decorate, saves, and a read-only visit. Run with node hall3d/test/gifts.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GUESTS } from '../../src/guests.js';
import { DECOR, GUEST_GIFTS, SLOTS, slotKind, ownCount, spareCount, priceOf } from '../../src/decor.js';
import { curFields, curateHtml, pieceAt } from '../../src/curate.js';
import { packMuseum, unpackMuseum } from '../../src/museum.js';
import { makePlan, walkable, at } from '../src/plan.js';
import { Zone } from '../src/kit.js';
import { addPiece, addRug, placeAt, rugSize } from '../src/decor3d.js';

const exhibits = JSON.parse(fs.readFileSync(new URL('./exhibits.json', import.meta.url)));
const x = exhibits.find(room => room.id === 'first');
const H = curFields({});
function card(id, slot, half) {
  const html = curateHtml(H, { x, wings: [x], slot, half, preview: H, tab: slot === 'rug' ? 'floor' : 'decor',
    fk: 'rug', done: {}, have: 0, coins: n => 'price:' + n });
  return html.match(new RegExp(`<button[^>]*data-act="curput" data-v="${id}"[^>]*>[\\s\\S]*?</button>`))?.[0];
}

assert.equal(GUEST_GIFTS.length, 12);
let placements = 0;
for (const [i, p] of GUEST_GIFTS.entries()) {
  const { id, kind } = p;
  assert.equal(id, 'sg' + i);
  assert.equal(p.name, GUESTS[i].gift);
  assert.equal(kind, { 'Side wall': 'side', Corner: 'corner', Floor: 'rug' }[GUESTS[i].slot]);
  assert.equal(priceOf(id), null);
  assert(!DECOR.some(d => d.id === id));
  const slots = [...SLOTS, 'rug'].filter(s => slotKind(s) === kind);
  for (const half of [true, false]) {
    delete H.own[id];
    H.deco = {};
    assert(!card(id, slots[0], half), 'hidden until the first visit');
    H.own[id] = 1;
    assert.match(card(id, slots[0], half), /Yours/);
    assert.doesNotMatch(card(id, slots[0], half), /price:/);
    H.deco.other = kind === 'rug' ? { rug: id } : { at: { [slots[0]]: id } };
    assert.match(card(id, slots[0], half), /Move here/);
    assert.equal(ownCount(H, id), 1);
    assert.equal(spareCount(H, id), 0);
  }
  for (const slot of slots) {
    H.deco = { first: kind === 'rug' ? { rug: id } : { at: { [slot]: id } } };
    assert.equal(pieceAt(H, 'first', slot), p);
    assert.match(card(id, slot, true), /In use/);
    const snap = unpackMuseum(JSON.parse(JSON.stringify(packMuseum(H, {}, ['first'], 'test'))));
    assert.equal(pieceAt(snap, 'first', slot), p);
    assert.equal(snap.own, undefined);
    const plan = makePlan(exhibits, snap), w = plan.wings[0], zone = new Zone('test');
    if (kind === 'rug') {
      assert.equal(w.rug, p);
      addRug(zone, null, p, 0, 0, ...rugSize(p, w.L));
      assert(zone.g.rug.verts > 0);
    } else {
      const b = w.pieces[0];
      assert.equal(b.p, p);
      assert.deepEqual(w.spots[slot], [b.lx, b.d]);
      addPiece(zone, placeAt(null, b.lx, -b.d, b.ry), p, 1, false);
      assert(zone.g.clay.verts > 0);
      for (const g of Object.values(zone.g)) {
        for (let n = 0; n < g.verts * 3; n += 3) {
          const lx = g.P[n], d = -g.P[n + 2], [x,,z] = at(w.psi, lx, 0, d);
          assert(Math.abs(lx) <= w.hw - 0.05 && d > w.r0 + 0.05 && d < w.r1 - 0.05, p.name + ' clears the wall');
          assert(!walkable(plan, x, z), p.name + ' clears the walk');
        }
      }
    }
    placements++;
  }
}
console.log(`Guest gifts: 12 exclusive items, both Decorate views and ${placements} shared placements pass.`);
