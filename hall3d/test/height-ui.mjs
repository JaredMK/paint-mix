// Wing height choices are permanent, independent purchases; old and shared saves retain their choices.
import assert from 'node:assert/strict';
import { HEIGHTS, normDeco, ownsStyle, stylePrice } from '../../src/decor.js';
import { curFields, curateHtml, curTabs, HALL_ROOM, hallRooms } from '../../src/curate.js';
import { packMuseum, unpackMuseum } from '../../src/museum.js';

assert.deepEqual(HEIGHTS, [['', 'Level', 0], ['raised', 'Raised', 300], ['lowered', 'Lowered', 300]]);
assert.equal(normDeco({ ceiling: 'gilt' }).height, '', 'old wings stay level');
assert.equal(normDeco({ height: 'bogus' }).height, '');
assert.equal(normDeco({ height: 300 }).height, '');
for (const [h, , c] of HEIGHTS) {
  assert.equal(normDeco({ height: h, fin: 'marble' }).height, h);
  assert.equal(normDeco({ height: h, fin: 'marble' }).fin, 'marble');
  assert.equal(stylePrice('height', c, true), c, 'height does not receive the shared-surface price multiplier');
}

const H = curFields({ areas: { north: [], east: [] } });
const north = hallRooms(H).find(x => x.area === 'north'), east = hallRooms(H).find(x => x.area === 'east');
const exhibit = { id: 'first', name: 'First paintings', paintings: [] };
assert(!curTabs(exhibit).some(([k]) => k === 'height'));
assert(!curTabs(HALL_ROOM).some(([k]) => k === 'height'));
assert(curTabs(north).some(([k]) => k === 'height'));

const render = (x, half, tr) => curateHtml(H, { x, wings: [exhibit], tab: 'height', preview: H, half, try: tr, done: {}, coins: n => `<b>price:${n}</b>`, have: 1000, earned: () => false });
const choice = (s, id) => s.match(new RegExp(`<button[^>]*data-k="height" data-v="${id}"[^>]*>[\\s\\S]*?</button>`))?.[0];
const order = s => [...s.matchAll(/data-k="height" data-v="([^"]*)"/g)].map(m => m[1]);
for (const half of [false, true]) {
  const html = render(north, half);
  assert.deepEqual(order(html), ['', 'raised', 'lowered']);
  assert.match(choice(html, ''), /disabled[^>]*>.*Level.*Free/);
  assert.match(choice(html, 'raised'), /Raised.*price:300/);
  assert.match(choice(html, 'lowered'), /Lowered.*price:300/);
  const preview = render(north, half, { k: 'height', v: 'raised', cost: 300, name: 'Raised', sub: 'For this wing' });
  assert.deepEqual(order(preview), order(html), 'preview preserves catalog order');
  assert.match(choice(preview, 'raised'), /class="cusw height-raised try"/);
  assert.match(preview, /Buy · <b>price:300<\/b>/);
}

H.deco[north.id] = { height: 'raised', wall: '#eadfc8' };
H.own[`height:raised@${north.id}`] = 1;
assert(ownsStyle(H, 'height:raised', north.id));
assert(!ownsStyle(H, 'height:raised', east.id));
assert(!ownsStyle(H, 'height:lowered', north.id));
assert.deepEqual(order(render(north, true)), ['raised', '', 'lowered']);
assert.match(choice(render(north, true), 'raised'), /Yours/);
assert.match(choice(render(east, true), 'raised'), /price:300/);
assert.match(choice(render(north, true), ''), /Free/);
const visit = unpackMuseum(JSON.parse(JSON.stringify(packMuseum(H, {}, ['first'], 'test'))));
assert.equal(visit.deco[north.id].height, 'raised');
assert.equal(visit.deco[north.id].wall, '#eadfc8');
assert(!Object.hasOwn(visit, 'own'), 'visits cannot confer ownership');
console.log('Wing heights: catalog, free reset, save normalization, preview, ownership, and sharing pass.');
