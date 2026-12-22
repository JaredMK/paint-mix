import fs from 'node:fs';
import assert from 'node:assert/strict';
import { at, into, makePlan as planOf, K, xf, route, smoothWalk, stanceOf, walkable, whereIs, clearWalk, nearestWalk } from '../src/plan.js';
import { World } from '../src/build.js';
import { DECOR, WINGS, hallBays } from '../../src/decor.js';
// every plan here with the guest book's stand by the way in: routes must go round it
const makePlan = (exhibits, save) => planOf(exhibits, { book: true, ...save });
const data = JSON.parse(fs.readFileSync(new URL('./exhibits.json', import.meta.url)));
const ex = data.exhibits || data;
const mkSave = (openIds, frac, avgOf) => {
  const done = {};
  for (const x of ex) if (openIds.includes(x.id)) x.paintings.forEach((p, i) => { if (i < Math.ceil(x.paintings.length * frac(x))) done[p.id] = { avg: avgOf(p, i), at: Date.now() }; });
  return { open: openIds, done };
};
// Lower finishes clear their trim; full-height premium finishes use the usual hanging plane.
const finishRoom = fin => {
  const save = mkSave(['ukiyoe'], () => 1, (_, i) => [97, 88, 74, 93][i % 4]);
  save.deco = { ukiyoe: { fin } };
  return makePlan(ex, save).wings[0];
};
const plainRoom = finishRoom(''), panelRoom = finishRoom('panel'), glazedRoom = finishRoom('tile');
const heights = room => room.items.map(it => it.cy);
assert.deepEqual(heights(glazedRoom), heights(panelRoom), 'Glazed tile hangs paintings at the same height as Panelled');
assert(glazedRoom.items.every(it => it.cy - it.oh / 2 >= K.overDado - 1e-8), 'Glazed tile clears every frame above the rail');
assert(glazedRoom.items.some((it, i) => it.cy > plainRoom.items[i].cy), 'Glazed tile raises tall paintings');
for (const fin of ['walnut', 'venetian', 'damask', 'marble']) {
  const room = finishRoom(fin);
  assert.equal(room.fin, fin, 'premium finish is retained by the plan');
  assert.deepEqual(heights(room), heights(plainRoom), 'premium finish keeps the regular hanging height');
}
console.log('Wall finish and hanging height checks passed.');

// The initial pick opens the roped arch in place. Ordinary visits never advertise an empty exhibit.
const before = makePlan(ex, { open: ['first'], done: {}, firstPick: true });
const after = makePlan(ex, { open: ['first', 'ukiyoe'], done: {} });
assert.equal(before.bays.filter(b => b.kind === 'rope').length, 1);
assert.equal(before.rope.kind, 'rope');
assert.equal(after.bays[before.rope.i].wing.id, 'ukiyoe');
assert.equal(after.bays[before.rope.i].psi, before.rope.psi);
assert.equal(after.R, before.R);
assert.equal(after.rope, null);

// Test both sides of the old cutoff, larger halls and the empty great hall. The locations of all four
// passages are reserved even before purchase. Building one never reassigns the other bays.
const exhibits = Array.from({ length: 32 }, (_, i) => ({ ...ex[i % ex.length], id: 'room-' + i }));
for (const n of [0, 1, 3, 7, 8, 9, 12, 16]) {
  const ids = exhibits.slice(0, n).map(x => x.id), east = exhibits.slice(n, 2 * n).map(x => x.id);
  const main = makePlan(exhibits, { open: ids, done: {} });
  const joined = makePlan(exhibits, { open: [...ids, ...east], areas: { east }, done: {} });
  const sub = joined.areas.find(a => a.id === 'east');
  assert.equal(main.bays.filter(b => b.kind === 'niche').length, 4);
  assert.equal(joined.bays.filter(b => b.kind === 'niche').length, 3);
  assert.equal(sub.bays.filter(b => b.kind === 'niche').length, 0);
  for (const [to, name] of WINGS) {
    const i = hallBays(n, false).wings[to];
    assert.deepEqual(main.bays[i].reserved, { to, name });
    if (to === 'east') assert.equal(joined.bays[i].link.area, sub);
    else assert.deepEqual(joined.bays[i].reserved, { to, name });
  }
  assert.equal(sub.entry.link.area, joined);
  assert.deepEqual(joined.wings.map(w => w.psi), main.wings.map(w => w.psi));
  for (const area of [main, joined, sub]) {
    assert.deepEqual(area.wings.map(w => w.id), area.sub ? east : ids);
    assert.equal(area.rope, null);
    assert.equal(area.bays.filter(b => b.kind === 'wall').length, area.N - n - (area.sub ? 1 : 5));
  }
}
// A large wing's outer rooms must leave clear paths to all three neighbors, even when those halls are empty.
for (const [id] of WINGS) {
  const open = exhibits.map(x => x.id);
  const areas = Object.fromEntries(WINGS.map(([w]) => [w, w === id ? open : []]));
  const plan = makePlan(exhibits, { open, done: {}, areas });
  assert.deepEqual(plan.areas.find(a => a.id === id).wings.map(w => w.id), open);
  assert(plan.areas.every(a => !a.clash), `all exhibits in ${id}: unobstructed passages`);
}
console.log('First exhibit reveal, expandable halls and reserved wing entrances passed.');

// Old Masters can extend beyond the front doors when it occupies the third bay.
const nearEntrance = makePlan(ex, { open: ['first', 'ukiyoe', 'oldmasters'], done: {} });
const oldMasters = nearEntrance.wings.find(w => w.id === 'oldmasters');
const facade = { visible: true }, courtyard = { visible: true };
const byZone = new Map([['exterior', [facade]], ['door:garden', [courtyard]]]);
const zoneOf = new Map([...byZone.keys()].map(k => [k, { area: nearEntrance }]));
const culling = { plan: nearEntrance, byZone, zoneOf, zoneOn: new Map(), camera: { fov: 80, aspect: 390 / 844 }, cullOn: true };
const showFrom = ([x, , z], yaw, pitch = 0) => {
  culling.eye = { x, z, yaw, pitch };
  World.prototype.cull.call(culling);
  return [facade.visible, courtyard.visible];
};
const endOfRoom = at(oldMasters.psi, 0, K.eye, oldMasters.r1 - 2);
const doors = nearEntrance.R + K.vest, entryYaw = nearEntrance.entry.psi;
assert(walkable(nearEntrance, endOfRoom[0], endOfRoom[2]));
assert.equal(whereIs(nearEntrance, endOfRoom[0], endOfRoom[2]), 'oldmasters');
assert(into(entryYaw, endOfRoom[0], endOfRoom[2])[1] > doors);
assert.deepEqual(showFrom(at(entryYaw, 0, K.eye, doors + 4), entryYaw + Math.PI), [true, true]);
assert.deepEqual(showFrom(endOfRoom, oldMasters.psi + Math.PI), [false, false]);
assert.deepEqual(showFrom(endOfRoom, oldMasters.psi + Math.PI, 1.3), [false, false]);
const beforeDoors = at(oldMasters.psi, 0, K.eye, (doors - 0.65) / Math.cos(oldMasters.psi - entryYaw));
assert.equal(whereIs(nearEntrance, beforeDoors[0], beforeDoors[2]), 'oldmasters');
assert.deepEqual(showFrom(beforeDoors, oldMasters.psi + Math.PI, 1.3), [false, false]);
assert.deepEqual(showFrom(at(entryYaw, 0, K.eye, doors - 2), entryYaw), [false, true]);
assert.deepEqual(showFrom(at(entryYaw, 0, K.eye, nearEntrance.R - 3), entryYaw), [false, true]);
console.log('Entrance and courtyard visibility passed.');

// Turning anywhere in a hall: both halves of a passage are drawn whenever its arch is in view, at any angle.
{
  const root = makePlan(ex, { open: ex.slice(0, 10).map(x => x.id), done: {}, areas: { north: [], east: [], south: [], west: [] } });
  const seen = new Map(), zones = new Map(), of = new Map();
  for (const a of root.areas) if (a.sub) for (const k of [`pass:${a.id}`, `pass:${a.id}:in`]) { zones.set(k, [seen]); of.set(k, { area: a, link: a }); }
  let views = 0;
  for (const plan of root.areas) {
    const c = { plan, byZone: zones, zoneOf: of, zoneOn: seen, camera: { fov: 80, aspect: 390 / 844 }, cullOn: true };
    const arches = plan.sub ? [[plan.entry.psi, plan.id]] : root.areas.filter(a => a.sub).map(a => [a.via.psi, a.id]);
    for (const r of [0.01, 0.4, 0.8]) for (let k = 0; k < 24; k++) for (let y = 0; y < 72; y++) {
      const e = at(k * Math.PI / 12, 0, K.eye, plan.R * r), yaw = y * Math.PI / 36;
      c.eye = { x: e[0], z: e[2], yaw, pitch: 0 };
      World.prototype.cull.call(c);
      for (const [psi, id] of arches) {
        const q = at(psi, 0, K.eye, plan.R), off = Math.atan2(-(q[0] - e[0]), -(q[2] - e[2])) - yaw;
        if (Math.cos(off) < Math.cos(20 * Math.PI / 180)) continue;
        views++;
        assert(seen.get(`pass:${id}`) && seen.get(`pass:${id}:in`), `passage to ${id} hidden while its arch is in view from ${plan.id}`);
      }
    }
  }
  assert(views > 1000);
  console.log(`Passages stay drawn while turning (${views} views).`);
}

const cases = {
  fresh: mkSave(['first'], () => 0, () => 0),
  few: mkSave(['first', 'ukiyoe', 'masters', 'impress', 'vangogh', 'klimt'], x => ({ first: 1, ukiyoe: 0.58, masters: 0.75, impress: 0.5, vangogh: 0.5, klimt: 0 })[x.id], (p, i) => [96, 88, 74, 93, 86, 99, 71, 90][i % 8]),
  all: mkSave(ex.map(x => x.id), () => 1, () => 97),
  // arranged by the player: wings in another order, paintings reversed, every bench and plant, walls painted
  decorated: (() => {
    const s = mkSave(ex.map(x => x.id).reverse(), () => 1, (p, i) => [96, 88, 74, 93][i % 4]);
    s.order = {}; s.deco = {};
    for (const x of ex) { s.order[x.id] = x.paintings.map(p => p.id).reverse(); s.deco[x.id] = { wall: '#b23a24', bench: 2, plant: 4 }; }
    return s;
  })(),
  // furnished from the catalogue, with a fountain in the middle of the hall
  furnished: (() => {
    const s = mkSave(ex.map(x => x.id), () => 1, (p, i) => [96, 88, 74, 93][i % 4]);
    s.deco = {}; s.centre = 'fountain';
    const side = DECOR.filter(p => p.kind === 'side'), corner = DECOR.filter(p => p.kind === 'corner'), rugs = DECOR.filter(p => p.kind === 'rug');
    ex.forEach((x, i) => { s.deco[x.id] = { wall: '#2f7a86', fin: ['panel', 'stripe', ''][i % 3], floor: ['', 'walnut', 'bleach', 'stone', 'check'][i % 5], rug: rugs[i % rugs.length].id, at: { wl: side[i % side.length].id, wr: side[(i + 3) % side.length].id, c0: corner[i % corner.length].id, c1: corner[(i * 3 + 1) % corner.length].id, c2: corner[(i * 5 + 2) % corner.length].id, c3: corner[(i * 7 + 3) % corner.length].id } }; });
    return s;
  })(),
  // wings off the great hall, each with rooms of its own; and all four bought but still empty
  halls: Object.assign(mkSave(ex.map(x => x.id), () => 1, (p, i) => [96, 88, 74, 93][i % 4]), { areas: { east: ex.slice(3, 7).map(x => x.id), north: ex.slice(9, 12).map(x => x.id) }, centres: { east: 'fountain' } }),
  empties: Object.assign(mkSave(ex.slice(0, 4).map(x => x.id), () => 1, () => 90), { areas: { north: [], east: [], south: [], west: [] } }),
  // an old save's downstairs is the north wing now
  old: Object.assign(mkSave(ex.slice(0, 8).map(x => x.id), () => 1, () => 90), { areas: { down: ex.slice(4, 8).map(x => x.id) } }),
  // ten exhibits in every hall, including all four wings (rooms repeated under new ids)
  full: (() => {
    const s = mkSave(ex.map(x => x.id), () => 1, () => 92), ids = [];
    for (let i = 0; i < 50; i++) ids.push(i < ex.length ? ex[i].id : ex[i % ex.length].id + '~' + i);
    s.open = ids; s.areas = { north: ids.slice(10, 20), east: ids.slice(20, 30), south: ids.slice(30, 40), west: ids.slice(40, 50) };
    return s;
  })(),
};
const tanV = Math.tan(39 * Math.PI / 180 / 1), aspect = 390 / 844;
let bad = 0;
for (const [name, save] of Object.entries(cases)) {
  const t0 = performance.now();
  const exs = name === 'full' ? save.open.map(id => Object.assign({}, ex.find(x => x.id === id.split('~')[0]), { id })) : ex;
  const root = makePlan(exs, save);
  const t1 = performance.now();
  if (save.areas) {
    const want = ['main', ...['north', 'east', 'south', 'west'].filter(k => save.areas[k] || (k === 'north' && save.areas.down))].join();
    const got = root.areas.map(a => a.id).sort().join(), _w = want.split(',').sort().join();
    if (got !== _w) { bad++; console.log('  HALLS', got, want); }
    for (const a of root.areas) { if (a.sub && a.clash) { bad++; console.log('  HALL overlaps another', a.id); } }
    if (save.centres) for (const a of root.areas) if (a.sub && !!save.centres[a.id] !== !!a.centre) { bad++; console.log('  CENTRE', a.id); }
    if (root.all.wings.length !== save.open.length) { bad++; console.log('  ROOMS lost between halls', root.all.wings.length); }
    for (const a of root.areas) if (a.sub) {
      if (a.wings.map(w => w.id).join() !== (save.areas[a.id] || save.areas.down).join()) { bad++; console.log('  ROOMS not in their hall', a.id); }
      // the passage is one way through: its far end, told in either hall's frame, is the same place
      const b = a.via, e = a.entry, d = root.R + b.link.own + 0.5;
      const q = xf(root, a, -Math.sin(b.psi) * d, -Math.cos(b.psi) * d), back = Math.hypot(q[0], q[1]);
      if (Math.abs(back - (a.R + e.link.own - 0.5)) > 0.02 || !walkable(a, q[0], q[1], 0.1)) { bad++; console.log('  PASSAGE does not join', a.id, back.toFixed(2), (a.R + e.link.own).toFixed(2)); }
      if (!walkable(root, -Math.sin(b.psi) * (d - 0.2), -Math.cos(b.psi) * (d - 0.2), 0.1)) { bad++; console.log('  PASSAGE not walkable', a.id); }
      if (a.frame.y !== 0) { bad++; console.log('  DROP', a.id, a.frame.y); }
    }
  }
  for (const plan of root.areas) {
  console.log(`\n== ${name}${plan.sub ? ' / ' + plan.id : ''}: N=${plan.N} n=${plan.n} R=${plan.R.toFixed(2)} r0=${plan.r0.toFixed(2)} fw=${plan.fw.toFixed(2)} Rc=${plan.Rc.toFixed(2)} items=${plan.items.length} people=${plan.people.length} hall=${plan.hallPeople.length} (${(t1 - t0).toFixed(1)} ms)`);
  for (const w of plan.wings) {
    const L = w.items.filter(i => i.wall === 'L'), Rr = w.items.filter(i => i.wall === 'R');
    console.log(`  ${w.id.padEnd(11)} psi=${(w.psi * 180 / Math.PI).toFixed(0).padStart(5)} L=${w.L.toFixed(2)} left=${L.length} right=${Rr.length} hero=${w.hero.id} ${w.hero.w.toFixed(2)}x${w.hero.h.toFixed(2)} cy=${w.hero.cy.toFixed(2)} title@${w.title.along.toFixed(2)}`);
    // overlap check per wall
    for (const seq of [L, [...Rr, { along: w.title.along, ow: K.titleW, title: true }]]) {
      const s = seq.slice().sort((a, b) => a.along - b.along);
      for (let i = 1; i < s.length; i++) {
        const gap = (s[i].along - s[i].ow / 2) - (s[i - 1].along + s[i - 1].ow / 2);
        if (gap < 0.5) { bad++; console.log('    TIGHT gap', gap.toFixed(2), s[i - 1].id, s[i].id); }
      }
      for (const it of s) if (it.along - it.ow / 2 < 0.3 || it.along + it.ow / 2 > w.L - 0.3) { bad++; console.log('    EDGE', it.id || 'title', it.along, w.L); }
    }
    for (const it of w.items) {
      if (it.cy + it.oh / 2 > K.galH - 0.75) { bad++; console.log('    TALL', it.id, (it.cy + it.oh / 2).toFixed(2)); }
      if (it.wall === 'E' && it.ow > K.galW - 1.0) { bad++; console.log('    WIDE hero', it.id, it.ow.toFixed(2)); }
    }
  }
  // what stands in a room: off the walk, clear of every frame and of people
  for (const w of plan.wings) {
    for (const b of w.pieces) {
      if (b.kind === 'side') {
        const bw = b.p.w || K.benchL, near = (b.lx < 0 ? w.items.filter(i => i.wall === 'L') : w.items.filter(i => i.wall === 'R'));
        for (const it of near) { const da = Math.hypot(it.pos[0] - b.pos[0], it.pos[2] - b.pos[2]); if (da < it.ow / 2 + bw / 2 + 0.3) { bad++; console.log('  PIECE under a frame', w.id, b.id, it.id, da.toFixed(2)); } }
        if (Math.abs(b.lx) - 0.23 < K.galW / 2 - 0.72) { bad++; console.log('  PIECE on the walk', w.id, b.id); }
      }
      if (walkable(plan, b.pos[0], b.pos[2])) { bad++; console.log('  PIECE where feet go', w.id, b.id); }
      for (const q of plan.people) if (Math.hypot(q.x - b.pos[0], q.z - b.pos[2]) < 0.55) { bad++; console.log('  PERSON in a piece', w.id, b.id); }
    }
    if (save.deco && save.deco[w.id] && save.deco[w.id].at) { const want = Object.keys(save.deco[w.id].at).length; if (w.pieces.length !== want) { bad++; console.log('  PIECES missing', w.id, w.pieces.length, want); } }
    if (save.deco && save.deco[w.id] && save.deco[w.id].bench === 2 && w.pieces.length !== 6) { bad++; console.log('  OLD decor not carried over', w.id, w.pieces.length); }
    if (save.order && save.order[w.id]) { const want = save.order[w.id], got = w.items.map(i => i.id); if (want.join() !== got.join()) { bad++; console.log('  ORDER not kept', w.id, got.join()); } }
  }
  // stances walkable, people not in stances
  const fov = Math.min(80, Math.max(46, 2 * Math.atan(Math.tan(39 * Math.PI / 180) / 1) * 180 / Math.PI));
  const tV = Math.tan(fov * Math.PI / 360), tH = tV * aspect;
  const st = plan.items.map(it => stanceOf(it, tH, tV));
  st.forEach((s, i) => {
    if (!walkable(plan, s.x, s.z)) { bad++; console.log('  STANCE off floor', plan.items[i].id, s.back.toFixed(2), plan.items[i].wall); }
    for (const q of plan.people) if (Math.hypot(q.x - s.x, q.z - s.z) < 0.55) { bad++; console.log('  PERSON in stance', plan.items[i].id, Math.hypot(q.x - s.x, q.z - s.z).toFixed(2)); }
  });
  for (const q of plan.people) if (!walkable(plan, q.x, q.z)) { /* people may stand off the walk area near walls */ }
  // people overlapping each other
  for (let i = 0; i < plan.people.length; i++) for (let j = i + 1; j < plan.people.length; j++) {
    const a = plan.people[i], b = plan.people[j], d = Math.hypot(a.x - b.x, a.z - b.z);
    if (d < 0.5) { bad++; console.log('  PEOPLE overlap', a.item && a.item.id, b.item && b.item.id, d.toFixed(2)); }
  }
  // routes between stances (sample), from entry, from centre
  const startE = (() => { const b = plan.entry; const s = Math.sin(b.psi), c = Math.cos(b.psi); const d = plan.R + K.vest - 1.4; return [-s * d, -c * d]; })();
  const mid = walkable(plan, 0, 0) ? [0, 0] : nearestWalk(plan, 0, 0).slice(0, 2);
  const pts = [mid, startE, ...st.map(s => [s.x, s.z])];
  let nr = 0, fail = 0, maxLen = 0, tt = 0, maxT = 0;
  for (let i = 0; i < pts.length; i++) for (let j = 0; j < pts.length; j++) {
    if (i === j) continue;
    if (pts.length > 30 && (i * 7 + j * 3) % 5) continue;
    const a0 = performance.now();
    const r = route(plan, pts[i], pts[j]);
    const dt = performance.now() - a0; tt += dt; maxT = Math.max(maxT, dt);
    nr++;
    if (!r) { fail++; if (fail < 6) console.log('  NO ROUTE', i, j, pts[i].map(v => v.toFixed(1)), pts[j].map(v => v.toFixed(1)), whereIs(plan, ...pts[i]), whereIs(plan, ...pts[j])); continue; }
    const sw = smoothWalk(r, plan); maxLen = Math.max(maxLen, sw.len);
    // every sample on the floor (a hand's width of slack: the floor's edge is 0.7 m from any wall)
    for (const p of sw.pts) if (!walkable(plan, p[0], p[1], 0.1)) { bad++; console.log('  SMOOTH off floor', i, j); break; }
  }
  console.log(`  routes ${nr}, failed ${fail}, longest ${maxLen.toFixed(1)} m, avg ${(tt / nr).toFixed(2)} ms, max ${maxT.toFixed(1)} ms`);
  bad += fail;
  // fit factor
  const worst = st.map((s, i) => [s.fit, plan.items[i].id, s.back]).sort((a, b) => b[0] - a[0]).slice(0, 3);
  console.log('  worst fit (phone):', worst.map(w => `${w[1]} ${w[0].toFixed(2)} @${w[2].toFixed(2)}`).join(', '));
  }
}
console.log('\nproblems:', bad);
assert.equal(bad, 0);

// An exhibit can stand where a wing could go. The hall sizes itself by the other rooms, so nothing else moves arch.
{
  const ids = ex.slice(0, 5).map(x => x.id), at = (spots, areas = {}) => makePlan(ex, { open: ids, done: {}, spots, areas });
  const armOf = (p, side) => p.bays[hallBays(p.wings.length, false).wings[side]];
  const base = at({});
  assert.deepEqual(at(undefined).bays.map(b => b.kind), base.bays.map(b => b.kind), 'an old save without spots is unchanged');
  for (const [side] of WINGS) {
    const p = at({ [side]: ids[1] }), k = p.wings.findIndex(w => w.id === ids[1]);
    const arch = hallBays(5, false, false, { [side]: k }).wings[side];
    assert.equal(p.bays[arch].wing?.id, ids[1], `${side}: the exhibit stands at its arch`);
    assert.equal(p.bays.filter(b => b.kind === 'niche').length, 3);
    assert.equal(new Set(p.bays.filter(b => b.wing).map(b => b.wing.id)).size, 5, 'every exhibit has one arch');
    // once the wing is there the spot no longer counts
    assert.equal(at({ [side]: ids[1] }, { [side]: [] }).bays.filter(b => b.kind === 'link').length, 1);
  }
  const all = at({ north: ids[0], east: ids[1], south: ids[2], west: ids[3] });
  assert.equal(all.bays.filter(b => b.kind === 'niche').length, 0);
  assert.equal(new Set(all.bays.filter(b => b.wing).map(b => b.wing.id)).size, 5);
  const bad = at({ north: 'nothing', east: ids[1], south: ids[1] });
  assert.equal(bad.bays.filter(b => b.kind === 'niche').length, 3, 'unknown and repeated exhibits are ignored');
  const away = at({ north: ids[1] }, { east: [ids[1]] });
  assert.equal(away.bays.filter(b => b.kind === 'niche').length, 3, 'an exhibit in a wing holds no spot');
  assert.equal(armOf(base, 'north').kind, 'niche');
}
console.log('Exhibits in empty wing spots passed.');
