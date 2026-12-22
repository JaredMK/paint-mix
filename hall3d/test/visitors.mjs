// Exercise the actual merged visitor geometry without WebGL. The game suite
// separately renders and taps the same visitors in the browser.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makePlan, at, yawTo, wrap } from '../src/plan.js';
import { Zone } from '../src/kit.js';
import { addPerson } from '../src/people.js';
import { bindVisitors, Visitors } from '../src/visitors.js';
import { Nav } from '../src/nav.js';
import { KIND_LIST, linesFor } from '../src/talk.js';

const ex = JSON.parse(fs.readFileSync(new URL('exhibits.json', import.meta.url)));
const room = ex.find(x => x.id === 'ukiyoe');
const done = Object.fromEntries(room.paintings.slice(0, 5).map(p => [p.id, { avg: 99 }]));
const plan = makePlan(ex, { open: [room.id], done, deco: { [room.id]: { at: { wl: 'bench_oak' }, mood: 'warm', fixture: 'chandelier' } } });
const wing = plan.wings[0], visitors = new Visitors();
const world = { plan, fov0: 80, camera: { aspect: 390 / 844, fov: 80 }, zoneOn: new Map() };
for (const [id, people] of [['hall', plan.hallPeople], [wing.id, wing.people]]) {
  const zone = new Zone(id);
  zone.area = plan;
  for (const who of people) addPerson(zone, who);
  assert.deepEqual(Object.keys(zone.g), ['clay', 'shade']);
  const meshes = Object.entries(zone.g).map(([bucket, g]) => ({ userData: { bucket }, geometry: g.build() }));
  visitors.actors.push(...bindVisitors(zone, meshes));
  world.zoneOn.set(id, true);
}
const nav = new Nav(world);
nav.setPlan(plan);
const [x, , z] = at(wing.psi, 0, 0, wing.r0 + 0.9);
const check = (a, eye) => {
  const { who: p, shade, clay, shadowAt, bounds } = a;
  assert(Math.abs(shade.position.getX(shadowAt) - p.x) < 0.001);
  assert(Math.abs(shade.position.getZ(shadowAt) - p.z) < 0.001);
  assert(Math.hypot(clay.position.getX(bounds[0]) - p.x, clay.position.getZ(bounds[0]) - p.z) < 0.4);
  assert(clay.position.array.every(Number.isFinite));
  if (a.walk?.pace > 0.3) {
    assert(Math.hypot(p.x - eye.x, p.z - eye.z) > 0.8, 'walked into the player');
    if (p.wing) assert(wing.visitorWay(p.x, p.z, p), 'walked into something');
    else assert(Math.hypot(p.x, p.z) > plan.block && Math.hypot(p.x, p.z) < plan.R - 0.6);
  }
};
const snapshot = list => list.map(({ who, body }) => [who.x, who.z, body.facing, ...body.now]);
for (const [name, eye] of [['gallery', { x, z, yaw: wing.psi }], ['hall', { x: 0, z: 0, yaw: yawTo(0, 0, plan.hallPeople[0].x, plan.hallPeople[0].z) }]]) {
  world.eye = eye;
  const here = visitors.actors.filter(a => (a.who.wing ? 'gallery' : 'hall') === name), from = snapshot(here);
  const walked = new Set(), stirred = new Set();
  let together = 0;
  // two minutes
  for (let i = 0; i < 2400; i++) {
    visitors.update(world, 0.05);
    here.forEach((a, k) => {
      check(a, eye);
      if (a.body.now.some((v, j) => Math.abs(v - from[k][j + 3]) > 0.02)) stirred.add(a);
      if (Math.hypot(a.who.x - from[k][0], a.who.z - from[k][1]) > 0.55) walked.add(a);
    });
    together = Math.max(together, here.filter(a => a.walk).length);
    for (const a of here) for (const b of here) if (a !== b) assert(Math.hypot(a.who.x - b.who.x, a.who.z - b.who.z) > 0.38, 'two people in one place');
  }
  console.log(name, 'people', here.length, 'moved', stirred.size, 'walked', walked.size, 'at once', together);
  assert(stirred.size > 0 && walked.size > 0, name + ' visitors are alive');
  if (name === 'gallery') assert(walked.size >= stirred.size / 2 && together > 1);   // those out of view wait
  for (const it of wing.items) for (const p of it.people) assert.equal(p.item, it);
  const [a] = [...walked], dx = a.who.x - eye.x, dz = a.who.z - eye.z, dist = Math.hypot(dx, dz);
  assert(nav.pickPerson([eye.x, 1.1, eye.z], [dx / dist, 0, dz / dist], 0));
  plan.deco = name;
  const still = snapshot(here);
  for (let i = 0; i < 30; i++) visitors.update(world, 0.05);
  assert.deepEqual(snapshot(here), still);
  plan.deco = null;
}

world.eye = { x, z, yaw: wing.psi };
let paired;
for (let i = 0; i < 4000 && !paired; i++) {
  visitors.update(world, 0.05);
  paired = wing.items.find(it => it.people.filter(p => !visitors.actors.find(a => a.who === p).walk).length > 1);
}
assert(paired);
const actor = who => visitors.actors.find(a => a.who === who);
const [speaker, friend] = paired.people.filter(p => !actor(p).walk);
const spot = [speaker.x, speaker.z];
for (let i = 0; i < 80; i++) visitors.update(world, 0.05, speaker);
const off = who => Math.abs(wrap(actor(who).body.facing - yawTo(who.x, who.z, x, z)));
assert(off(speaker) < 0.05, 'the speaker faces the player');
assert.deepEqual([speaker.x, speaker.z], spot);
assert(Math.abs(wrap(actor(friend).body.facing - yawTo(friend.x, friend.z, friend.tx ?? paired.pos[0], friend.tz ?? paired.pos[2]))) > 0.05, 'the friend turns to listen');
// nobody in view: nothing to draw
world.eye = { x, z, yaw: wing.psi + Math.PI };
world.dirty = false;
visitors.actors.forEach(a => { if (!a.who.wing) world.zoneOn.set(a.zone, false); });
visitors.update(world, 0.05);
assert.equal(world.dirty, false);
for (let seed = 0; seed < KIND_LIST.length; seed++) {
  const keys = linesFor(plan, { ...speaker, seed }).map(l => l.key);
  for (const key of ['company', 'chandelier', 'warm']) assert(keys.includes(key));
  for (const key of ['bad', 'evening', 'sconces']) assert(!keys.includes(key));
}
console.log('Visitor geometry, walks, picking, pause, conversation and lighting dialogue passed.');
