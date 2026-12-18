// Lighting is normalized from old saves, bought independently per exhibit, and included in shared visits.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MOODS, FIXTURES, normDeco, charmOf, ownsStyle, stylePrice } from '../../src/decor.js';
import { packMuseum, unpackMuseum } from '../../src/museum.js';
import { makePlan } from '../src/plan.js';

assert.deepEqual(MOODS.map(s => s.slice(0, 3)), [['', 'Daylight', 0], ['warm', 'Warm', 100], ['dramatic', 'Dramatic', 200], ['evening', 'Evening', 300]]);
assert.deepEqual(FIXTURES.map(s => s.slice(0, 3)), [['', 'As built', 0], ['sconces', 'Brass sconces', 150], ['spots', 'Picture spotlights', 250], ['chandelier', 'Crystal chandelier', 600]]);
const dc = { wall: '#123456', fin: 'marble', ceiling: 'gilt', mood: 'evening', fixture: 'chandelier' };
const legacy = normDeco({ fin: dc.fin });
assert.deepEqual([legacy.mood, legacy.fixture, legacy.fin], ['', '', dc.fin], 'old room retains its finish and receives the lighting defaults');
assert.deepEqual([normDeco({ mood: 'unknown', fixture: 4 }).mood, normDeco({ mood: 'unknown', fixture: 4 }).fixture], ['', ''], 'invalid saved styles fall back independently');
assert.equal(normDeco({ mood: 'warm', fixture: 'unknown' }).mood, 'warm');
assert.equal(normDeco({ mood: 'unknown', fixture: 'spots' }).fixture, 'spots');
const hall = { deco: { ukiyoe: dc, masters: { mood: 'warm', fixture: 'sconces' } }, own: { 'mood:evening@ukiyoe': 1, 'fixture:chandelier@ukiyoe': 1 } };
for (const key of ['mood:evening', 'fixture:chandelier']) {
  assert(ownsStyle(hall, key, 'ukiyoe'));
  assert(!ownsStyle(hall, key, 'masters'));
}
const unlit = { ...dc, mood: '', fixture: '' };
assert.equal(charmOf(dc, 'ukiyoe'), charmOf(unlit, 'ukiyoe') + 2, 'both purchased styles earn room charm');
const packed = packMuseum(hall, {}, ['ukiyoe', 'masters'], 'test');
const visit = unpackMuseum(JSON.parse(JSON.stringify(packed)));
assert.deepEqual(visit.deco, hall.deco, 'visits preserve each room’s independent lighting styles');
assert(!Object.hasOwn(visit, 'own'), 'visits contain no store ownership');
const exhibits = JSON.parse(fs.readFileSync(new URL('./exhibits.json', import.meta.url)));
const plan = makePlan(exhibits, visit);
for (const room of visit.open) {
  const w = plan.wings.find(w => w.id === room), expected = normDeco(hall.deco[room]);
  assert.deepEqual([w.mood, w.fixture, w.fin, w.ceiling], [expected.mood, expected.fixture, expected.fin, expected.ceiling], `${room}: visit plan has both lighting styles and existing finishes`);
}
const oldVisit = unpackMuseum({ v: 1, open: ['ukiyoe'], deco: { ukiyoe: { fin: 'marble' } }, done: {} });
const wing = makePlan(exhibits, oldVisit).wings[0];
assert.deepEqual([wing.mood, wing.fixture, wing.fin], ['', '', 'marble'], 'old visit has original lighting');
// Shared hall styles cost three times their exhibit prices, while distinct catalogs retain their regular prices.
for (const k of ['wall', 'fin', 'floor', 'ceiling']) {
  assert.equal(stylePrice(k, 100, true), 300);
  assert.equal(stylePrice(k, 100, false), 100);
  assert.equal(stylePrice(k, 0, true), 0);
}
for (const k of ['door', 'decor', 'music', 'fixture', 'mood']) assert.equal(stylePrice(k, 100, true), 100);
const styledHall = { ...hall, areas: { east: ['masters'] }, deco: { ...hall.deco, hall: { fin: 'marble', wall: '#123456' }, 'hall:east': { fin: 'tile', wall: '#987654' } } };
const sharedHall = unpackMuseum(JSON.parse(JSON.stringify(packMuseum(styledHall, {}, ['ukiyoe', 'masters'], 'test'))));
const styledPlan = makePlan(exhibits, sharedHall);
assert.equal(styledPlan.fin, 'marble');
assert.equal(styledPlan.wall, '#123456');
assert.equal(styledPlan.areas.find(a => a.id === 'east').fin, 'tile');
assert.equal(styledPlan.areas.find(a => a.id === 'east').wall, '#987654');
assert.equal(styledPlan.wings[0].fin, 'marble');
console.log('Lighting and hall styles: catalogs, save defaults, ownership, prices, charm, and visit plans pass.');
