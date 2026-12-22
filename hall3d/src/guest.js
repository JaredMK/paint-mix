// One guest book pose at a time. The pose and its reflection share geometry,
// and belong to the room's visibility zone just like the walking visitors.
// guestMotion.js brings them to life.
import * as THREE from 'three';
import { Geo } from './geo.js';
import { patch, gain } from './kit.js';
import { areaOf, at, into, yawTo } from './plan.js';
import { guestMaterial } from './guestRig.js';
import { GuestMotion } from './guestMotion.js';
import { cast } from './guests/cast.js';

// Stand beside the aisle near the far painting. Prefer an unobstructed view
// from the aisle, where tapping the guest takes the player.
// Someone who dropped in for one painting stands just this side of it instead, so it shows behind them.
function guestSpot(wing, index, eye, near) {
  const pair = index === 5, wide = pair || index === 11;
  const space = wide ? 0.81 : 0.59;
  const depth = pair ? 4.65 : 4.12;
  const side = [1, -1, 1, -1, 1, 1, -1, 1, -1, 1, -1, -1][index];
  const item = near && wing.items.find(it => it.id === near);
  const [lx, along] = item ? into(wing.psi, item.pos[0], item.pos[2]) : [0, 0];
  const goal = item && lx ? along - item.ow / 2 - 0.7 : wing.r1 - 2.42;
  const first = item && lx ? Math.sign(lx) : side;
  let best = null, score = Infinity;
  for (let d = wing.r1 - 1.3; d > wing.r0 + 1; d -= 0.25) {
    const distance = Math.min(depth, d - wing.r0 + 0.45);
    const [cx, , cz] = at(wing.psi, 0, 0, d - distance);
    for (const sign of [first, -first]) for (const offset of [0.89, 1.12, 1.35, 0.71]) {
      if (offset < space) continue;
      const [x, , z] = at(wing.psi, sign * offset, 0, d);
      if (eye && Math.hypot(eye.x - x, eye.z - z) < space + 0.35) continue;
      const free = wing.visitorSpace(x, z);
      let cost = (free ? 0 : 100) + Math.abs(d - goal) + (depth - distance) * 3 +
        Math.abs(offset - 0.89) + (sign === first ? 0 : 0.24);
      if (cost >= score) continue;
      for (const q of wing.people) {
        const u = Math.max(0, Math.min(1, ((q.x - cx) * (x - cx) + (q.z - cz) * (z - cz)) / (distance ** 2 + offset ** 2)));
        const gap = Math.hypot(q.x - cx - (x - cx) * u, q.z - cz - (z - cz) * u);
        cost += 50 * Math.max(0, space + 0.3 - gap);
      }
      if (cost >= score) continue;
      score = cost;
      best = { x, z, wing, space, cx, cz, yaw: yawTo(cx, cz, x, z), hit: pair ? 0.6 : 0.34 };
    }
  }
  return best;
}

function removeGuest(world) {
  const who = world.guest;
  if (!who) return;
  const { wing, meshes } = who;
  const remove = (list, value) => list.splice(list.indexOf(value), 1);
  for (const mesh of meshes) {
    mesh.removeFromParent();
    remove(world.byZone.get(wing.id), mesh);
    if (!mesh.userData.twin) mesh.geometry.dispose();
  }
  remove(areaOf(world.root0, wing.area).people, who);
  remove(world.root0.all.people, who);
  wing.guest = world.guest = null;
  world.dirty = true;
}

// Changing pages can advance the queue while the museum stays built.
export function setGuest(world, guest) {
  if (world.guest?.guest.index === guest?.index && world.guest?.wing.id === guest?.room && world.guest?.guest.near === guest?.near) return;
  removeGuest(world);
  if (!guest) return;
  const wing = world.root0.all.wings.find(w => w.id === guest.room);
  if (!wing) return;
  const { index } = guest;
  const area = areaOf(world.root0, wing.area);
  const who = guestSpot(wing, index, area === world.plan && world.eye, guest.near);
  const { x, z, yaw } = who;
  world.M.guest ||= guestMaterial(world.M.clay);
  const body = cast(index, world.M.guest);
  body.rotation.y += yaw + Math.PI;
  body.position.set(x, 0, z);
  who.height = body.geometry.boundingBox.max.y * body.scale.y;
  // A hand, camera or folding stool can stick out past the usual tap target.
  const picker = new THREE.Raycaster();
  who.hitProp = (origin, direction) => {
    picker.ray.origin.fromArray(origin);
    picker.ray.direction.fromArray(direction);
    return picker.intersectObject(body, false).length > 0;
  };
  const shadow = new Geo();
  for (const dx of index === 5 ? [-0.29, 0.29] : [0]) {
    patch(shadow, dx, 0, 0.003, [[0, gain(0.52)], [0.2, gain(0.64)], [0.46, gain(1)]], 18, 1, 0.86, 0);
  }
  const shade = new THREE.Mesh(shadow.build(), world.M.shade);
  shade.renderOrder = 1;
  const twin = body.clone();
  twin.userData.twin = true;
  const groups = world.groups.get(area.id);
  groups.real.add(body, shade);
  groups.mirror.add(twin);
  who.meshes = [body, shade, twin];
  who.guest = guest;
  who.motion = new GuestMotion(who, world.M.guest.userData.pose);
  for (const mesh of who.meshes) mesh.visible = world.zoneOn.get(wing.id);
  world.byZone.get(wing.id).push(...who.meshes);
  wing.guest = world.guest = who;
  area.people.push(who);
  area.all.people.push(who);
  world.dirty = true;
}
