// The decor catalog is always available at its regular prices, in both museum views.
import assert from 'node:assert/strict';
import { DECOR, normDeco, ownCount, pieceOf, priceOf } from '../../src/decor.js';
import { curFields, curateHtml } from '../../src/curate.js';

const x = { id: 'first', name: 'First paintings', paintings: [] };
const H = curFields({});
const render = (o = {}) => curateHtml(H, { x, wings: [x], tab: 'decor', preview: H, slot: 'wl', half: true, done: {}, have: 1000, coins: n => `<b>price:${n}</b>`, earned: () => false, ...o });
const button = (html, id) => html.match(new RegExp(`<button[^>]*data-act="curput" data-v="${id}"[^>]*>[\\s\\S]*?</button>`))?.[0];
const regular = (html, p) => {
  const card = button(html, p.id);
  assert.ok(card, `${p.name} is sold in the shop`);
  assert.ok(card.includes(`price:${p.cost}`), `${p.name} costs ${p.cost}`);
  assert.doesNotMatch(card, /<em>|<s>|\bRare\b|\bToday\b/);
};
const oldRare = ['r_settee', 'r_urn', 'r_amphora', 'r_bust', 'r_lemon', 'r_rug', 'r_bench'];
for (const id of oldRare) assert.equal(priceOf(id), pieceOf(id).cost);
for (const p of DECOR) assert.equal(priceOf(p.id), p.cost);
assert.equal(priceOf('not-a-piece'), null);
const dock = render(), flatWall = render({ half: false }), flatCorner = render({ half: false, slot: 'c0' });
for (const html of [dock, flatWall, flatCorner]) assert.doesNotMatch(html, /cudeliv|curdeliv|\bRare\b|\bToday\b|Today's delivery/);
for (const p of DECOR.filter(p => p.kind === 'side' || p.kind === 'corner')) {
  regular(dock, p);
  regular(p.kind === 'side' ? flatWall : flatCorner, p);
}
for (const half of [false, true]) regular(render({ tab: 'floor', fk: 'rug', slot: 'rug', half }), pieceOf('r_rug'));

// Keeping the old IDs preserves formerly rare items already owned and placed in old saves.
H.own.r_settee = 2;
H.deco.first = { at: { wl: 'r_settee' } };
assert.equal(ownCount(H, 'r_settee'), 2);
assert.equal(normDeco(H.deco.first).at.wl, 'r_settee');
assert.match(button(render(), 'r_settee'), /Yours/);
const preview = render({ try: { k: 'piece', id: 'r_urn', slot: 'c0', name: 'Gilded urn', sub: 'Yours to move any time', cost: 180 } });
assert.match(preview, /Buy · <b>price:180<\/b>/);
assert.deepEqual([...render().matchAll(/data-act="curput" data-v="([^"]*)"/g)].map(m => m[1]), [...preview.matchAll(/data-act="curput" data-v="([^"]*)"/g)].map(m => m[1]), 'preview preserves the saved catalog order');
console.log('Store: base prices, permanent stock, no delivery tags, preserved ownership and catalog order pass.');
