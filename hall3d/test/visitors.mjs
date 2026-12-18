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
  assert(Math.hypot(clay.position.getX(bounds[0]) - p.x, clay.position.getZ(bounds[0]) - p.z) < 0.32);
  assert(Math.hypot(p.x - eye.x, p.z - eye.z) > 0.85);
  if (p.wing) assert(wing.visitorSpace(p.x, p.z, p));
};
for (const [name, eye] of [['gallery', { x, z, yaw: wing.psi }], ['hall', { x: 0, z: 0, yaw: yawTo(0, 0, plan.hallPeople[0].x, plan.hallPeople[0].z) }]]) {
  world.eye = eye;
  let moved = false;
  for (let i = 0; i < 900; i++) {
    visitors.update(world, 0.05);
    const a = visitors.move?.a;
    if (!a) continue;
    check(a, eye);
    if (Math.hypot(a.who.x - a.x, a.who.z - a.z) < 0.55) continue;
    const dx = a.who.x - eye.x, dz = a.who.z - eye.z, dist = Math.hypot(dx, dz);
    assert.equal(nav.pickPerson([eye.x, 1.1, eye.z], [dx / dist, 0, dz / dist], 0)?.who.seed, a.who.seed);
    moved = true;
    break;
  }
  assert(moved, name + ' visitor walked');
  plan.deco = name;
  const a = visitors.move.a, initial = [a.who.x, a.who.z, a.facing];
  for (let i = 0; i < 30; i++) visitors.update(world, 0.05);
  assert.deepEqual([a.who.x, a.who.z, a.facing], initial);
  plan.deco = null;
  for (let i = 0; i < 90; i++) visitors.update(world, 0.05);
}

world.eye = { x, z, yaw: wing.psi };
const paired = wing.items.find(it => it.people.length > 1);
assert(paired);
const [speaker, friend] = paired.people;
const actor = who => visitors.actors.find(a => a.who === who);
const start = actor(friend).facing;
for (let i = 0; i < 40; i++) visitors.update(world, 0.05, speaker);
assert(Math.abs(wrap(actor(speaker).facing - yawTo(speaker.x, speaker.z, x, z))) < 0.001);
assert(Math.abs(wrap(actor(friend).facing - start)) > 0.01);
world.dirty = false;
visitors.update(world, 0.05, speaker);
assert.equal(world.dirty, false);
for (let i = 0; i < 15; i++) visitors.update(world, 0.05);
assert.equal(visitors.move, null);
for (let seed = 0; seed < KIND_LIST.length; seed++) {
  const keys = linesFor(plan, { ...speaker, seed }).map(l => l.key);
  for (const key of ['company', 'chandelier', 'warm']) assert(keys.includes(key));
  for (const key of ['bad', 'evening', 'sconces']) assert(!keys.includes(key));
}
console.log('Visitor geometry, walks, picking, pause, conversation and lighting dialogue passed.');
