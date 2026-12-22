// The hall's layout, worked out from the exhibit list and the save. Nothing in here is placed by hand:
// add a painting to an exhibit and its room grows; open another exhibit and the hall gains an arch.
//
// The shape: a many-sided hall (one side per room, so it grows with the number of exhibits) with a gallery
// leading straight out of every side. Standing in the hall you look down each gallery to the picture on its end wall.
//
// Axes: y is up, the hall's middle is the origin. A direction is a yaw `psi`: 0 looks along -z, a positive yaw turns left.
// Each bay has its own frame: `lx` to the right of its axis, `dist` out from the hall's middle.
import { normDeco, pieceOf, charmOf, fontFamily, ROOM_WALLS, roomWall, WINGS, DOORS, hallBays, heldSpots, slotTurn } from '../../src/decor.js';

export const K = {
  eye: 1.56,            // the visitor's eye height
  S: 0.0066,            // metres per unit of a painting's own size (a 200 wide painting is 1.32 m)
  hero: 1.45,           // the exhibit's cover painting hangs this much bigger, on the end wall
  archW: 2.8,           // an arch's opening
  spring: 2.9,          // where its round top starts (the top is spring + archW / 2)
  pier: 0.95,           // the least wall between two arches
  hallMin: 6.2,         // the hall's least radius (to the middle of a side)
  wallTop: 5.5,         // the hall's wall, up to its cornice
  corniceH: 0.8,
  galW: 5.0, galH: 5.4, // a gallery's width and height
  rail: 4.55,           // a gallery's wall runs up to here; above it the ceiling curves in
  wallT: 0.35,          // the wall between two galleries, each side
  neckMin: 1.6, neckMax: 3.2,   // the passage through the hall's wall
  gap: 1.15,            // the least wall between two frames
  m0: 0.7, m1: 0.8,     // kept clear at a gallery wall's near and far end
  minL: 6.5,            // a gallery's least length
  hang: 1.55,           // a picture's middle above the floor
  low: 0.6,             // a frame's bottom never hangs lower
  dado: 0.86,           // the lower wall finish reaches up to here, its rail 0.05 over it
  overDado: 1.0,        // a frame clears the rail of the lower wall finish
  FA: 0.13,             // room kept for a frame's moulding on each side
  titleW: 1.9,          // the room's name on its right wall
  benchL: 1.4, benchD: 0.46, benchOut: 0.42,   // a bench: its length, its depth, its middle out from the wall
  plantOut: 0.42,       // a potted plant's middle, out from both walls of its corner
  vest: 5.2,            // the way in: a passage this long
  back: 3.1,            // the furthest a visitor stands back from a side wall
  heroBack: 5.0,
  domeK: 0.42,          // the dome's rise, as a share of the hall's radius
  oculusK: 0.2,         // the round skylight's radius, the same way
  rise: 0.9,            // one architectural split level, either up or down (six risers)
  stairLand: 1.0, stairRun: 1.95   // a landing, then the flight, then another level stretch
};
// A second hall is reached by a passage from the great hall. Each end draws its own part of it:
// a: the great hall's part, b: the other hall's (the least; it grows until the two halls' rooms clear each other).
export const LINKS = { wing: { a: 5, b: 5 }, stairs: { a: 5, b: 5 } };
export const SUBS = WINGS.map(([id, name]) => [id, 'wing', name]);   // the halls a player can add: id, how it is reached, its name (src/decor.js WINGS)
export const MAIN_NAME = 'Great hall';
export const FRAMES = ['plain', 'wood', 'silver', 'gold'];           // by the number of stars
export const TIERS = [['wood', 70, 'Wood'], ['silver', 80, 'Silver'], ['gold', 90, 'Gold']];
export const starsOf = avg => TIERS.filter(([, at]) => avg >= at).length;
// how much moulding each frame has (its width on the wall)
export const MOULD = [0.06, 0.092, 0.105, 0.128];

// Each room's wall is one of the game's own paints (src/decor.js, shared with the museum map).
export const WALLS = ROOM_WALLS, wallOf = roomWall;

export const dirOf = psi => [-Math.sin(psi), 0, -Math.cos(psi)];
export const rightOf = psi => [Math.cos(psi), 0, -Math.sin(psi)];
// a point in a bay's frame -> the world
export const at = (psi, lx, y, dist) => { const s = Math.sin(psi), c = Math.cos(psi); return [c * lx - s * dist, y, -s * lx - c * dist]; };
// the world -> a bay's frame: [lx, dist]
export const into = (psi, x, z) => { const s = Math.sin(psi), c = Math.cos(psi); return [c * x - s * z, -s * x - c * z]; };
export const wrap = a => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
// the yaw that looks from (x0, z0) at (x1, z1)
export const yawTo = (x0, z0, x1, z1) => Math.atan2(-(x1 - x0), -(z1 - z0));

// bays in the order they fill: straight ahead of the way in, then right, left, right, left...
const slotYaw = (i, step) => slotTurn(i) * step;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const seedOf = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = seed => { let a = (seed >>> 0) || 1; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// What the player has done to a room (save.deco[id]: { wall, fin, floor, rug, at: { slot: piece } }, src/decor.js) adds
// up to how pretty it is (charmOf). A prettier room draws more people (and in the game, more paint drops: src/hall.js).
// A room's paintings in the order of the round (left wall in, the end wall, the right wall out), as the player arranged
// them (order: [ids]); any the order leaves out (new ones) go where they would have gone.
export function seqOf(x, order) {
  const hero = x.paintings.find(p => p.id === x.cover) || x.paintings[0];
  const rest = x.paintings.filter(p => p !== hero), nl = Math.ceil(rest.length / 2);
  const def = [...rest.slice(0, nl), hero, ...rest.slice(nl)];
  if (!Array.isArray(order) || !order.length) return def;
  const out = [], seen = new Set();
  for (const id of order) { const p = def.find(q => q.id === id); if (p && !seen.has(id)) { seen.add(id); out.push(p); } }
  def.forEach((p, i) => { if (!seen.has(p.id)) out.splice(Math.min(i, out.length), 0, p); });
  return out;
}

// exhibits: the game's own list. save: { open: [exhibit ids], done: { paintingId: { avg, at } },
//   order: { exhibitId: [painting ids in the round's order] }, deco: { exhibitId: { wall, fin, floor, ceiling, mood, fixture, rug, at } }, centre: piece id } (the last three may be left out)
// spec: one hall of the museum. { id, name, rooms: [exhibit ids], links: [{ to, kind, name, own }] (the great hall's ways to
//   the other halls), back: { to, kind, name, own } (another hall's way back to it), low, centre: the piece in its middle }
function makeArea(exhibits, save, spec) {
  // rooms keep the order they were opened in, so a new room never makes the others swap places
  const open = spec.rooms.map(id => exhibits.find(x => x.id === id)).filter(Boolean);
  const n = open.length, sub = !!spec.back, links = spec.links || [];
  // which arch is whose: src/decor.js hallBays (the map of the museum reads the same)
  const held = sub ? {} : heldSpots(save, open.map(x => x.id));
  const lay = hallBays(n, sub, save.firstPick, held), N = lay.N;
  const step = Math.PI * 2 / N, t = Math.tan(Math.PI / N);
  const hw = K.galW / 2, hwOut = hw + K.wallT, ah = K.archW / 2;
  let R = Math.max(K.hallMin, (K.archW + K.pier) / (2 * t));
  let r0 = Math.max(R + K.neckMin, hwOut / t);
  R = Math.max(R, r0 - K.neckMax);
  const fw = R * t;                    // half a side of the hall
  const Rc = R / Math.cos(Math.PI / N);  // out to a corner

  const bays = [];
  for (let i = 0; i < N; i++) bays.push({ i, psi: wrap(slotYaw(i, step)), kind: 'wall', wing: null });
  bays[N - 1].psi = Math.PI;
  const rope = bays[lay.rope] || null;
  if (sub) { bays[N - 1].kind = 'link'; bays[N - 1].link = spec.back; }
  else {
    bays[N - 1].kind = 'entry';
    if (rope) rope.kind = 'rope';
    for (const [to, name] of WINGS) {
      const b = bays[lay.wings[to]], link = links.find(l => l.to === to);
      if (link) { b.kind = 'link'; b.link = link; }
      else if (!(to in held)) { b.kind = 'niche'; b.reserved = { to, name }; }
    }
  }
  const linkBays = bays.filter(b => b.kind === 'link');

  const items = [], wings = [], people = [];
  open.forEach((x, k) => {
    const bay = bays[lay.rooms[k]], psi = bay.psi;
    const seq = seqOf(x, save.order && save.order[x.id]), nl = Math.ceil((seq.length - 1) / 2);
    const hero = seq[nl], rest = seq.filter(p => p !== hero);
    const dc = normDeco(save.deco && save.deco[x.id]), sideL = pieceOf(dc.at.wl), sideR = pieceOf(dc.at.wr);
    const mk = (p, wall, big) => {
      const d = save.done[p.id] || null, s = K.S * (p.scale || 1) * (big ? K.hero : 1);
      return { id: p.id, src: p.src || p.id, p, x, wing: null, wall, hero: !!big, w: (p.w || 200) * s, h: (p.h || 150) * s, d, stars: d ? starsOf(d.avg) : -1 };
    };
    const left = rest.slice(0, nl).map(p => mk(p, 'L'));
    const right = rest.slice(nl).map(p => mk(p, 'R'));           // in the order they are met coming back: far end first
    const end = mk(hero, 'E', true);
    const title = { title: true, w: K.titleW };
    const span = it => (it.title || it.side ? it.w : it.w + 2 * K.FA);
    // a bench or a table stands against a wall between two frames: half way down the left wall, half way down the right
    const lseq = left.slice(), benchL = { side: true, w: sideL ? sideL.w || K.benchL : 0 }, benchR = { side: true, w: sideR ? sideR.w || K.benchL : 0 };
    if (sideL) lseq.splice(Math.ceil(left.length / 2), 0, benchL);
    const need = seq => K.m0 + K.m1 + seq.reduce((s, it) => s + span(it), 0) + K.gap * (seq.length + 1);
    const rseq = [title, ...right.slice().reverse()];            // near end first
    if (sideR) rseq.splice(1 + Math.floor(right.length / 2), 0, benchR);
    const L = Math.max(K.minL, need(lseq), need(rseq));
    const r1 = r0 + L;
    const place = seq => {
      const free = L - K.m0 - K.m1 - seq.reduce((s, it) => s + span(it), 0), sp = free / (seq.length + 1);
      let c = K.m0 + sp;
      for (const it of seq) { it.along = c + span(it) / 2; c += span(it) + sp; }
    };
    place(lseq); place(rseq);
    const wing = { id: x.id, x, k, bay, psi, r0, r1, L, hw, color: dc.wall || wallOf(x, Math.max(0, save.open.indexOf(x.id))), area: spec.id, fin: dc.fin, floor: dc.floor, ceiling: dc.ceiling, mood: dc.mood, fixture: dc.fixture, font: fontFamily(dc.font), rug: pieceOf(dc.rug), beauty: charmOf(dc, x.id), items: [], title: null, people: [], pieces: [] };
    // each piece: its middle on the floor, which way its front faces (ry, in the room's own frame: into the room)
    const piece = (p, slot, lx, d, sd, ry) => wing.pieces.push({ id: p.id, p, kind: p.kind, slot, lx, d, side: sd, ry, pos: at(psi, lx, 0, d), seed: seedOf('pc:' + x.id + slot + p.id) });
    if (sideL) piece(sideL, 'wl', -(hw - (sideL.out || K.benchOut)), r0 + benchL.along, -1, Math.PI / 2);
    if (sideR) piece(sideR, 'wr', hw - (sideR.out || K.benchOut), r0 + benchR.along, 1, -Math.PI / 2);
    // Keep the preview centered on each piece. A wider corner piece stands farther out from both walls.
    wing.spots = { rug: [0, r0 + L / 2], wl: [-(hw - (sideL?.out || K.benchOut)), r0 + (sideL ? benchL.along : L / 2)], wr: [hw - (sideR?.out || K.benchOut), r0 + (sideR ? benchR.along : L / 2)] };
    for (let j = 0; j < 4; j++) {
      const slot = 'c' + j, p = pieceOf(dc.at[slot]), out = p?.out || K.plantOut;
      const sd = j % 2 ? 1 : -1, d = j < 2 ? r1 - out : r0 + out, lx = sd * (hw - out);
      wing.spots[slot] = [lx, d];
      if (p) piece(p, slot, lx, d, sd, Math.atan2(-lx, d - (r0 + L / 2)));
    }
    bay.kind = 'wing'; bay.wing = wing;
    const low = dc.fin === 'panel' || dc.fin === 'tile' ? K.overDado : K.low;
    const yc = it => Math.max(K.hang, low + K.FA + it.h / 2);
    const fin = (it, lx, dist, yaw, maxBack) => {
      it.wing = wing; it.yaw = wrap(yaw); it.cy = yc(it);
      it.pos = at(psi, lx, it.cy, dist);
      it.nrm = [Math.sin(yaw), 0, Math.cos(yaw)];        // out of the wall, towards whoever looks at it
      it.right = rightOf(yaw);                           // the viewer's right
      it.maxBack = maxBack;
      it.ow = it.w + 2 * MOULD[Math.max(0, it.stars)]; it.oh = it.h + 2 * MOULD[Math.max(0, it.stars)];
      it.index = items.length; items.push(it); wing.items.push(it);
    };
    // the round a visitor makes: in along the left wall, the end wall, back along the right wall
    for (const it of left) fin(it, -hw, r0 + it.along, psi + Math.PI / 2, K.back);
    fin(end, 0, r1, psi, Math.min(K.heroBack, L - 1.4));
    for (const it of right) fin(it, hw, r0 + it.along, psi - Math.PI / 2, K.back);
    wing.title = { along: title.along, pos: at(psi, hw, 1.86, r0 + title.along), yaw: wrap(psi - Math.PI / 2), w: K.titleW };
    wing.hero = end;
    const en = at(psi, 0, 0, r0 + Math.min(1.7, L * 0.22));
    wing.enter = { x: en[0], z: en[2], yaw: psi };
    wings.push(wing);
  });

  // the people: more of them the better the frame, none at an empty one. Each stands to one side of a picture and looks at it,
  // clear of the middle of the room, of each other, and of the view of anyone who stands back from a picture.
  const SPOTS = [[-1, 0.36, 1.05], [1, 0.4, 1.45], [-1, 0.5, 1.85]];   // side, beyond the frame's edge, out from the wall
  const taken = [];
  const inView = (it, x, z) => {
    const dx = x - it.pos[0], dz = z - it.pos[2];
    const d = dx * it.nrm[0] + dz * it.nrm[2], l = dx * it.right[0] + dz * it.right[2];
    const back = it.maxBack + 0.3;
    if (d < 0 || d > back) return false;
    return Math.abs(l) < (it.ow / 2 + 0.1) * (1 - d / back) + 0.3;
  };
  const near = (q, x, z, r) => (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z) < r * r;
  // somewhere to stand, and (looser: the aisle, and in front of a picture) somewhere to walk through
  const freeAt = (w, x, z, self) => {
    const [lx, d] = into(w.psi, x, z);
    if (Math.abs(lx) > hw - 0.4 || Math.abs(lx) < 0.62 || d < r0 + 0.55 || d > w.r1 - 0.4) return false;
    // where someone is on their way to counts as taken too
    for (const q of taken) if (q !== self && (near(q, x, z, 0.68) || q.to && near(q.to, x, z, 0.68))) return false;
    for (const it of w.items) if (inView(it, x, z)) return false;
    return true;
  };
  for (const it of items) { it.people = []; it.rnd = rnd(seedOf('v:' + it.id)); it.flip = it.rnd() < 0.5 ? -1 : 1; }
  // nobody stands in a bench or a plant
  for (const w of wings) {
    for (const b of w.pieces) {
      if (b.kind === 'side') for (const f of [-0.5, 0, 0.5]) { const q = at(w.psi, b.lx - b.side * 0.2, 0, b.d + f * (b.p.w || K.benchL)); taken.push({ x: q[0], z: q[2] }); }
      else taken.push({ x: b.pos[0], z: b.pos[2] });
    }
  }
  // gold draws three, silver two, wood one; but a room only holds so many before it stops being a quiet place to look,
  // so each room is filled in turn: everyone's first admirer (best frames first), then the seconds, then the thirds
  for (const w of wings) {
    const offGuest = (x, z, self, gap) => {
      const q = w.guest;
      return !q || q === self || !near(q, x, z, q.space + gap) && !(q.to && near(q.to, x, z, q.space + gap));
    };
    w.visitorSpace = (x, z, self) => freeAt(w, x, z, self) && offGuest(x, z, self, 0.3);
    w.visitorWay = (x, z, self) => {
      const [lx, d] = into(w.psi, x, z);
      return Math.abs(lx) < hw - 0.4 && d > r0 + 0.4 && d < w.r1 - 0.4 && offGuest(x, z, self, 0.2) &&
        taken.every(q => q === self || !near(q, x, z, q.seed === undefined ? 0.66 : 0.52));
    };
    // a prettier room: one more admirer at every painting hung (two, past a point), and room for them
    const extra = w.beauty >= 6 ? 2 : w.beauty >= 2 ? 1 : 0;
    const room = clamp(Math.round(w.L * 0.6), 3, 9) + extra * 2;
    const asks = [];
    for (const it of w.items) for (let j = 0; j < (it.d ? Math.min(3, it.stars + extra) : 0); j++) asks.push([j * 10 - it.stars, it, j]);
    asks.sort((a, b) => a[0] - b[0] || a[1].index - b[1].index);
    for (const [, it, j] of asks) {
      if (w.people.length >= room) break;
      const [sd, off, back] = SPOTS[j], f = sd * it.flip, R0 = it.rnd;
      const tries = [[f, off, back], [-f, off, back], [f, off + 0.2, back + 0.32], [-f, off + 0.2, back + 0.32], [f, off + 0.05, back - 0.3], [-f, off + 0.05, back - 0.3]];
      for (const [side, o2, b2] of tries) {
        const lat = side * (it.ow / 2 + o2 + (R0() - 0.5) * 0.1), bk = Math.max(0.8, b2 + (R0() - 0.5) * 0.12);
        const x = it.pos[0] + it.right[0] * lat + it.nrm[0] * bk, z = it.pos[2] + it.right[2] * lat + it.nrm[2] * bk;
        if (!freeAt(it.wing, x, z)) continue;
        // looking at a point on the picture a little towards their own side
        const tx = it.pos[0] + it.right[0] * side * it.w * 0.12, tz = it.pos[2] + it.right[2] * side * it.w * 0.12;
        const who = { x, z, yaw: yawTo(x, z, tx, tz), seed: seedOf('p:' + it.id + ':' + j), item: it, wing: it.wing, r: 0.3 };
        it.people.push(who); it.wing.people.push(who); people.push(who); taken.push(who);
        break;
      }
    }
  }
  for (const it of items) { delete it.rnd; delete it.flip; }
  // a few in the hall itself, more as more gold hangs: by a pier, looking down a gallery or up at the roof
  const golds = items.filter(it => it.stars === 3).length, hung = items.filter(it => it.d).length;
  const inHall = hung ? Math.min(2 + Math.floor(golds / 4), Math.max(2, Math.floor(N / 2))) : 0;
  const hallPeople = [];
  // the guest book's stand: inside the hall on the right as you come in, turned to the way in
  let book = null;
  if (!sub && save.book) {
    const psi = bays[N - 1].psi, lx = -1.45, d = R - 2.1;
    const p = at(psi, lx, 0, d), q = at(psi, 0, 0, d + 1.25), l = Math.hypot(q[0] - p[0], q[2] - p[2]);
    const fx = (q[0] - p[0]) / l, fz = (q[2] - p[2]) / l;
    book = { x: p[0], z: p[2], r: 0.62, ry: Math.atan2(fx, fz), height: 1.3, hit: 0.42, read: [p[0] + fx, p[2] + fz] };
  }
  const RH = rnd(seedOf('hall:' + n + ':' + hung));
  const lit = wings.filter(w => w.items.some(it => it.d));
  for (let j = 0; j < inHall && lit.length; j++) {
    const w = lit[(j * 3 + 1) % lit.length];
    const side = j % 2 ? 1 : -1, lx = side * (K.archW / 2 + 0.55 + RH() * 0.5), dist = R - 1.5 - RH() * 1.3;
    const p = at(w.psi, lx, 0, dist), tgt = at(w.psi, 0, 0, r0 + 3);
    const who = { x: p[0], z: p[2], yaw: yawTo(p[0], p[2], tgt[0], tgt[2]) + (RH() - 0.5) * 0.3, seed: seedOf('h:' + j + ':' + w.id), item: null, wing: null, r: 0.3 };
    if (book && Math.hypot(book.x - who.x, book.z - who.z) < 1.3) continue;
    if (hallPeople.some(q => Math.hypot(q.x - who.x, q.z - who.z) < 0.9)) continue;
    hallPeople.push(who); people.push(who);
  }

  // where feet may go: the hall, each passage, each gallery, the way in
  const regions = [{ kind: 'disc', r: R - 0.8, where: 'hall' }];
  // what stands in the middle of the great hall, and the ground it takes
  const cp = pieceOf(spec.centre), centre = cp && cp.kind === 'centre' ? { id: cp.id, p: cp, r: cp.r || 0.6 } : null;
  const block = centre ? Math.min(centre.r + 0.4, R - 2.2) : 0;
  for (const w of wings) {
    regions.push({ kind: 'rect', psi: w.psi, x0: -0.78, x1: 0.78, d0: R - 1.3, d1: r0 + 0.95, where: w.id, wing: w });
    regions.push({ kind: 'rect', psi: w.psi, x0: -(hw - 0.72), x1: hw - 0.72, d0: r0 + 0.72, d1: w.r1 - 0.8, where: w.id, wing: w });
  }
  const entry = bays[N - 1];
  if (!sub) regions.push({ kind: 'rect', psi: entry.psi, x0: -0.7, x1: 0.7, d0: R - 1.3, d1: R + K.vest - 1.1, where: 'entry' });
  // a passage to another hall: this hall's part of it, and a step past where the other's begins
  for (const b of linkBays) regions.push({ kind: 'rect', psi: b.psi, x0: -0.78, x1: 0.78, d0: R - 1.3, d1: R + b.link.own + 0.6, where: 'link:' + b.link.to, link: b });

  // open air, wall to wall: what the eye can see across
  const air = [{ kind: 'ngon', R }];
  for (const w of wings) {
    air.push({ kind: 'rect', psi: w.psi, x0: -ah, x1: ah, d0: R - 0.05, d1: r0 + 0.05 });
    air.push({ kind: 'rect', psi: w.psi, x0: -hw, x1: hw, d0: r0, d1: w.r1 });
  }
  if (!sub) {
    air.push({ kind: 'rect', psi: entry.psi, x0: -ah, x1: ah, d0: R - 0.05, d1: R + K.vest });
    if (rope) air.push({ kind: 'rect', psi: rope.psi, x0: -ah, x1: ah, d0: R - 0.05, d1: R + 0.5 });
  }
  for (const b of linkBays) air.push({ kind: 'rect', psi: b.psi, x0: -ah, x1: ah, d0: R - 0.05, d1: R + b.link.own + 0.7 });

  const H = K.wallTop + Math.max(0, Math.min(1.6, (R - K.hallMin) * 0.25));    // a wider hall is a taller one
  const st = at(entry.psi, 0, 0, sub ? R - 1.5 : R + K.vest - 1.5);
  const start = { x: st[0], z: st[2], yaw: wrap(entry.psi + Math.PI) };
  const tour = items.slice();   // already in the order of the round: room by room, left wall, end wall, right wall
  // the floor is level but for a flight of stairs, which the great hall draws
  const flights = linkBays.filter(b => b.link.kind === 'stairs' && !sub);
  const floorY = (x, z) => {
    for (const b of flights) {
      const [lx, d] = into(b.psi, x, z);
      if (Math.abs(lx) < ah + 0.3 && d > R + K.stairLand && d <= R + b.link.own + 0.7) return b.link.rise * Math.min(1, (d - R - K.stairLand) / K.stairRun);
    }
    return 0;
  };
  const { ceiling, floor, wall, fin, height } = normDeco(save.deco?.[sub ? 'hall:' + spec.id : 'hall']);
  return { id: spec.id, name: spec.name, sub, low: !!spec.low, ceiling, N, n, step, R, r0, fw, Rc, H, bays, wings, items, tour, people, hallPeople, regions, air, entry, start,
    floor: sub ? floor : '', wall, fin, height: sub ? height : '',
    rope, links: linkBays, floorY, exhibits, save, centre, block, book, frame: { x: 0, y: 0, z: 0, rot: 0 } };
}

// a place in one hall's own frame -> another's: [x, z]; and a yaw
export function xf(from, to, x, z) {
  if (from === to) return [x, z];
  let f = from.frame, s = Math.sin(f.rot), c = Math.cos(f.rot);
  const wx = c * x + s * z + f.x, wz = -s * x + c * z + f.z;
  f = to.frame; s = Math.sin(f.rot); c = Math.cos(f.rot);
  const dx = wx - f.x, dz = wz - f.z;
  return [c * dx - s * dz, s * dx + c * dz];
}
export const xfYaw = (from, to, yaw) => wrap(yaw + from.frame.rot - to.frame.rot);

// the ground a hall takes, as shapes in the great hall's frame (to keep two halls' rooms out of each other)
function ground(a, via = null, reserveTo = 0) {
  const out = [], rect = (psi, hx, d0, d1, tag) => {
    const q = [[-hx, d0], [hx, d0], [hx, d1], [-hx, d1]].map(([lx, d]) => { const p = at(psi, lx, 0, d); return xf(a, a.root, p[0], p[2]); });
    q.tag = tag; out.push(q);
  };
  const hub = []; for (let k = 0; k < 16; k++) { const t = k / 16 * Math.PI * 2; hub.push(xf(a, a.root, Math.sin(t) * (a.Rc + 0.6), Math.cos(t) * (a.Rc + 0.6))); }
  hub.tag = 'hub'; out.push(hub);
  for (const w of a.wings) rect(w.psi, w.hw + K.wallT + 0.5, a.R, w.r1 + 0.9, 'room');
  if (!a.sub) rect(a.entry.psi, 3.2, a.R, a.R + K.vest + 7, 'room');
  for (const b of a.links) {
    const end = a.R + b.link.own - 0.05;
    rect(b.psi, K.archW / 2 + 0.7, a.R, b === via || b.link.area ? end : Math.max(end, reserveTo), 'link:' + b.link.to + ':' + a.id);
  }
  return out;
}
function meet(p, q) {
  for (const poly of [p, q]) for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], nx = b[1] - a[1], nz = a[0] - b[0];
    let p0 = Infinity, p1 = -Infinity, q0 = Infinity, q1 = -Infinity;
    for (const v of p) { const t = v[0] * nx + v[1] * nz; p0 = Math.min(p0, t); p1 = Math.max(p1, t); }
    for (const v of q) { const t = v[0] * nx + v[1] * nz; q0 = Math.min(q0, t); q1 = Math.max(q1, t); }
    if (p1 <= q0 || q1 <= p0) return false;
  }
  return true;
}

// exhibits: the game's own list. save: as above, and areas: { north: [exhibit ids], east, south, west }: the wings the
// player has added (there once its list is there, even an empty one) and the rooms moved into each; centres: { wing: the
// piece in its middle }; spots: { side: the great hall's exhibit standing where that wing could go }. The great hall keeps the rest. (An old save's `down` is the north wing.)
// The plan returned is the great hall's; plan.areas lists every hall (each a plan of its own, laid out round its own middle,
// with frame: where it sits and how it is turned against the great hall), plan.all every hall's rooms, pictures and people.
export function makePlan(exhibits, save) {
  const sv = Object.assign({}, save.areas), cs = save.centres || {}; if (Array.isArray(sv.down) && !Array.isArray(sv.north)) sv.north = sv.down;
  const subs = SUBS.filter(([id]) => Array.isArray(sv[id])), taken = new Set();
  const rooms = {};
  for (const [id] of subs) { rooms[id] = sv[id].filter(r => save.open.includes(r) && !taken.has(r)); rooms[id].forEach(r => taken.add(r)); }
  const main = makeArea(exhibits, save, {
    id: 'main', name: MAIN_NAME, rooms: save.open.filter(r => !taken.has(r)), centre: save.centre,
    links: subs.map(([to, _, name]) => {
      const h = normDeco(save.deco?.['hall:' + to]).height;
      const rise = h === 'raised' ? K.rise : h === 'lowered' ? -K.rise : 0;
      const kind = rise ? 'stairs' : 'wing';
      return { to, kind, name, rise, own: LINKS[kind].a };
    })
  });
  main.door = DOORS.some(([id]) => id === save.door) ? save.door : '';
  main.root = main; main.areas = [main];
  for (const b of main.links) {
    const { to, kind, name, rise } = b.link;
    let a = null;
    for (let own = LINKS[kind].b, tries = 0; tries < 40; own += 2, tries++) {
      a = makeArea(exhibits, save, { id: to, name, rooms: rooms[to], back: { to: 'main', kind, name: MAIN_NAME, own, rise: rise ? -rise : 0 }, centre: cs[to] });
      a.clash = false;
      a.root = main;
      const D = main.R + b.link.own + own + a.R, c = at(b.psi, 0, 0, D);
      a.frame = { x: c[0], y: rise, z: c[2], rot: b.psi };
      const mine = ground(a), joint = 'link:' + to + ':main', back = 'link:main:' + to;
      // Keep the ways to wings still to be placed clear beyond this hall. Once a gallery crosses
      // a neighboring passage, lengthening that passage can never move it out of the gallery.
      const reach = D + a.wings.reduce((r, w) => Math.max(r, w.r1), a.Rc) + K.galW;
      const clash = main.areas.some(o => ground(o, b, reach).some(p => mine.some(q =>
        !(p.tag === joint && (q.tag === back || q.tag === 'hub')) && !(q.tag === back && p.tag === 'hub' && o === main) && meet(p, q))));
      if (!clash) break;
      a.clash = true;
    }
    b.link.area = a; a.entry.link.area = main; a.via = b;
    main.areas.push(a);
  }
  main.all = { wings: [], items: [], people: [] };
  for (const a of main.areas) { a.areas = main.areas; a.all = main.all; main.all.wings.push(...a.wings); main.all.items.push(...a.items); main.all.people.push(...a.people); }
  return main;
}
export const areaOf = (plan, id) => plan.areas.find(a => a.id === id) || null;
export const areaOfRoom = (plan, id) => plan.areas.find(a => a.wings.some(w => w.id === id)) || null;

// ---- where a visitor can stand, and how to get from one place to another ----

const inRegion = (rg, x, z, grow = 0) => {
  if (rg.kind === 'disc') return x * x + z * z <= (rg.r + grow) * (rg.r + grow);
  const [lx, d] = into(rg.psi, x, z);
  return lx >= rg.x0 - grow && lx <= rg.x1 + grow && d >= rg.d0 - grow && d <= rg.d1 + grow;
};
export const regionAt = (plan, x, z) => plan.regions.find(rg => inRegion(rg, x, z, 0.02)) || null;
// slack: how far past the floor's edge still counts (the edge keeps well clear of the walls, so a hand's width is nothing)
export const walkable = (plan, x, z, slack = 0) => !(plan.book && Math.hypot(x - plan.book.x, z - plan.book.z) < plan.book.r - slack) && !(plan.block && x * x + z * z < (plan.block - slack) * (plan.block - slack)) && plan.regions.some(rg => inRegion(rg, x, z, 0.02 + slack));
// the nearest place to (x, z) where feet may go
export function nearestWalk(plan, x, z) {
  let best = null, bd = Infinity;
  for (const rg of plan.regions) {
    let px, pz;
    if (rg.kind === 'disc') { const l = Math.hypot(x, z) || 1, k = Math.min(1, rg.r / l); px = x * k; pz = z * k; }
    else {
      const [lx, d] = into(rg.psi, x, z);
      const p = at(rg.psi, Math.max(rg.x0, Math.min(rg.x1, lx)), 0, Math.max(rg.d0, Math.min(rg.d1, d)));
      px = p[0]; pz = p[2];
    }
    const dd = (px - x) * (px - x) + (pz - z) * (pz - z);
    if (dd < bd) { bd = dd; best = [px, pz, rg]; }
  }
  // off the centrepiece's ground
  if (plan.block && best[0] * best[0] + best[1] * best[1] < plan.block * plan.block) {
    const l = Math.hypot(best[0], best[1]), k = (plan.block + 0.03) / (l || 1);
    if (l < 1e-4) { best[0] = 0; best[1] = plan.block + 0.03; } else { best[0] *= k; best[1] *= k; }
  }
  // and off the guest book's
  const b = plan.book;
  if (b) {
    const dx = best[0] - b.x, dz = best[1] - b.z, l = Math.hypot(dx, dz);
    if (l < b.r) { const k = (b.r + 0.03) / (l || 1); best[0] = b.x + (l ? dx * k : Math.sin(b.ry) * (b.r + 0.03)); best[1] = b.z + (l ? dz * k : Math.cos(b.ry) * (b.r + 0.03)); }
  }
  return best;
}
const inAir = (plan, x, z) => {
  for (const a of plan.air) {
    if (a.kind === 'ngon') {
      let inside = true;
      for (const b of plan.bays) { if (into(b.psi, x, z)[1] > a.R) { inside = false; break; } }
      if (inside) return true;
    } else {
      const [lx, d] = into(a.psi, x, z);
      if (lx >= a.x0 && lx <= a.x1 && d >= a.d0 && d <= a.d1) return true;
    }
  }
  return false;
};
// how far the eye sees from a towards b before a wall: 1 if all the way ([x, z] each)
export function sight(plan, a, b) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), steps = Math.max(1, Math.ceil(len / 0.12));
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    if (!inAir(plan, a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)) return (i - 1) / steps;
  }
  return 1;
}
// which room a place is in: 'hall', 'entry' or an exhibit's id
export const whereIs = (plan, x, z) => { const rg = regionAt(plan, x, z) || nearestWalk(plan, x, z)[2]; return rg.where; };

const near = (plan, a, b) => {
  // the people a walk from a to b could meet
  const out = [], x0 = Math.min(a[0], b[0]) - 1, x1 = Math.max(a[0], b[0]) + 1, z0 = Math.min(a[1], b[1]) - 1, z1 = Math.max(a[1], b[1]) + 1;
  for (const q of plan.people) if (q.x > x0 && q.x < x1 && q.z > z0 && q.z < z1) out.push(q);
  return out;
};
// is the straight walk from a to b all on the floor and clear of people? ([x, z] each)
export function clearWalk(plan, a, b, skipEnds = 0.0) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), steps = Math.max(2, Math.ceil(len / 0.22));
  const ppl = near(plan, a, b);
  for (let i = 0; i <= steps; i++) {
    const f = i / steps, x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
    if (!walkable(plan, x, z)) return false;
    const along = f * len;
    if (along < skipEnds || len - along < skipEnds) continue;
    for (const q of ppl) if ((q.x - x) * (q.x - x) + (q.z - z) * (q.z - z) < (q.space || 0.5) ** 2) return false;
  }
  return true;
}
// stepping stones for longer walks: down the middle of each gallery, each side of its passage, round the hall
function stones(plan, whereA, whereB) {
  const pts = plan.block ? [] : [[0, 0]];
  const ring = Math.max(plan.R * 0.5, (plan.block || 0) + 0.7);
  for (const b of plan.bays) { const p = at(b.psi, 0, 0, ring); pts.push([p[0], p[2]]); const q = at(b.psi + plan.step / 2, 0, 0, ring); pts.push([q[0], q[2]]); }
  const add = (psi, dist) => { const p = at(psi, 0, 0, dist); pts.push([p[0], p[2]]); };
  for (const w of plan.wings) {
    add(w.psi, plan.R - 1.25);
    if (w.id !== whereA && w.id !== whereB) continue;
    add(w.psi, plan.r0 + 0.9);
    for (let d = plan.r0 + 2.4; d < w.r1 - 1.2; d += 2.2) add(w.psi, d);
    add(w.psi, w.r1 - 1.6);
  }
  add(plan.entry.psi, plan.R - 1.25);
  if (!plan.sub && (whereA === 'entry' || whereB === 'entry')) { add(plan.entry.psi, plan.R + 1.2); add(plan.entry.psi, plan.R + K.vest - 1.4); }
  for (const b of plan.links) { add(b.psi, plan.R - 1.25); add(b.psi, plan.R + 1.2); add(b.psi, plan.R + b.link.own + 0.5); }
  return pts;
}
// the way from a to b as a line of points, or null if there is none
export function route(plan, a, b) {
  if (clearWalk(plan, a, b, 0.55)) return [a, b];
  const pts = [a, b, ...stones(plan, whereIs(plan, a[0], a[1]), whereIs(plan, b[0], b[1]))];
  const n = pts.length, dist = new Array(n).fill(Infinity), prev = new Array(n).fill(-1), done = new Array(n).fill(false);
  const memo = new Map();
  const ok = (i, j) => {
    const key = i < j ? i * n + j : j * n + i;
    if (!memo.has(key)) memo.set(key, clearWalk(plan, pts[i], pts[j], i < 2 || j < 2 ? 0.55 : 0));
    return memo.get(key);
  };
  dist[0] = 0;
  for (;;) {
    let u = -1, best = Infinity;
    for (let i = 0; i < n; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
    if (u < 0) return null;
    if (u === 1) break;
    done[u] = true;
    for (let v = 0; v < n; v++) {
      if (done[v] || v === u) continue;
      const d = Math.hypot(pts[v][0] - pts[u][0], pts[v][1] - pts[u][1]);
      if (dist[u] + d >= dist[v]) continue;
      if (!ok(u, v)) continue;
      dist[v] = dist[u] + d; prev[v] = u;
    }
  }
  const out = [];
  for (let u = 1; u >= 0; u = prev[u]) out.unshift(pts[u]);
  return out;
}
// round the corners of a walk and sample it finely: [[x, z], ...] with a running length beside it
export function smoothWalk(pts, plan = null) {
  let line = pts;
  if (pts.length > 2) {
    line = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1], b = pts[i], c = pts[i + 1];
      const la = Math.hypot(b[0] - a[0], b[1] - a[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]);
      if (la < 1e-4 || lc < 1e-4) { line.push(b); continue; }
      // a round corner, as wide as the floor allows; a sharp one if none fits
      let cut = Math.min(1.1, la * 0.45, lc * 0.45), arc = null;
      for (let tries = 0; tries < 4 && !arc; tries++, cut *= 0.5) {
        const p0 = [b[0] + (a[0] - b[0]) * (cut / la), b[1] + (a[1] - b[1]) * (cut / la)];
        const p1 = [b[0] + (c[0] - b[0]) * (cut / lc), b[1] + (c[1] - b[1]) * (cut / lc)];
        const cur = [];
        for (let k = 0; k <= 8; k++) {
          const f = k / 8, g = 1 - f;
          cur.push([g * g * p0[0] + 2 * g * f * b[0] + f * f * p1[0], g * g * p0[1] + 2 * g * f * b[1] + f * f * p1[1]]);
        }
        if (!plan || cur.every(q => walkable(plan, q[0], q[1], 0.06))) arc = cur;
      }
      if (arc) line.push(...arc); else line.push(b);
    }
    line.push(pts[pts.length - 1]);
  }
  const out = [line[0]], acc = [0];
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 1e-6) continue;
    const m = Math.max(1, Math.ceil(l / 0.12));
    for (let k = 1; k <= m; k++) { out.push([a[0] + (b[0] - a[0]) * (k / m), a[1] + (b[1] - a[1]) * (k / m)]); acc.push(acc[acc.length - 1] + l / m); }
  }
  return { pts: out, acc, len: acc[acc.length - 1] };
}
// where to stand to take in a picture: far enough back that it fills the view (hfov, vfov: the view's half angles' tangents)
export function stanceOf(it, tanH, tanV) {
  const m = 0.22;
  const need = Math.max((it.ow / 2 + m) / tanH, (it.oh / 2 + m) / tanV);
  const back = Math.max(1.25, Math.min(it.maxBack, need));
  return { x: it.pos[0] + it.nrm[0] * back, z: it.pos[2] + it.nrm[2] * back, yaw: it.yaw, back, fit: need / back };
}
