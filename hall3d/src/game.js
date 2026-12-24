// The 3D hall inside the game. The game (src/app.js) opens it with what the player has: the exhibits, which are open,
// every finished painting (S.pt.done) and a way to draw one from the player's own colors. Nothing here reads the save.
//
//   openHall(o)  shows the hall (building it, or building it again when the paintings changed); safe to call often.
//   closeHall()  hides it and stops drawing; the visitor's place is kept for the next visit.
//
// o: { exhibits, open: [exhibit ids, in the order opened], done: { id: { cols, avg, at } }, draw(p, d, px) -> canvas
//      (or a promise of one), sound: bool, hint: bool, leave(), paintMore() or null, paint(id), repaint(id), share(id), quick(id or null) }
import * as THREE from 'three';
import { makePlan, at, into, K, areaOf } from './plan.js';
import { SLOT_NAME, slotKind } from '../../src/decor.js';
import { World, baseFov } from './build.js';
import { portal } from './exterior.js';
import { Nav } from './nav.js';
import { smooth } from './geo.js';
import { UI } from './ui.js';
import { Sound } from './sound.js';
import { imageTexture, warmTextures } from './tex.js';
import { setGuest } from './guest.js';

const STEPS = [{ ratio: 1, mirror: true }, { ratio: 0.85, mirror: true }, { ratio: 0.72, mirror: true }, { ratio: 0.72, mirror: false }, { ratio: 0.6, mirror: false }];
const KEEP_MS = 30 * 60e3;          // come back within this and you stand where you were
const SMALL = 256, HI = 900;        // a picture's longest side on the shared sheet, and up close

let H = null;                       // everything, once made

// Keep only the pictures for the current sheet. World owns the full-size canvases with their textures.
const keyOf = (it, px) => it.src + '|' + it.d.at + '|' + it.d.avg + '|' + px;
const small = new Map();            // key -> canvas (or a promise of one)
function thumbnail(it, px) {
  const k = keyOf(it, px);
  let c = small.get(k);
  if (!c) {
    c = Promise.resolve().then(() => H.o.draw(it.p, it.d, px)).then(cv => {
      if (small.get(k) === c) small.set(k, cv);
      return cv;
    });
    c.catch(() => { if (small.get(k) === c) small.delete(k); });
    small.set(k, c);
  }
  return Promise.resolve(c);
}
const ready = (it, px) => { const c = small.get(keyOf(it, px)); return c && !(c instanceof Promise) ? c : null; };

// the shared sheet: every finished picture in the plan, the covers first, each in a cell kept to its own shape
const atlasList = plan => {
  const seen = new Set(), list = [];
  for (const it of [...plan.all.items.filter(i => i.hero), ...plan.all.items]) if (it.d && !seen.has(it.src)) { seen.add(it.src); list.push(it); }
  return list;
};
// what the sheet holds, in order: while this stays the same the sheet does (a wall painted or a bench moved changes no picture)
const atlasKey = (list, maxTex) => maxTex + '#' + list.map(it => keyOf(it, it.w + 'x' + it.h)).join(',');
function makeAtlas(list, maxTex) {
  const n = Math.max(1, list.length), cols = Math.ceil(Math.sqrt(n)), G = 6;
  const long = Math.max(64, Math.min(SMALL, Math.floor(Math.min(2048, maxTex) / cols) - 2 * G)), cell = long + 2 * G;
  const rows = Math.ceil(n / cols), W = cols * cell, Hh = rows * cell;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
  const x = cv.getContext('2d'); x.fillStyle = '#3a332c'; x.fillRect(0, 0, W, Hh);
  const rects = {}, cells = [];
  list.forEach((it, i) => {
    const ar = it.w / it.h, w = ar >= 1 ? long : Math.round(long * ar), h = ar >= 1 ? Math.round(long / ar) : long;
    const cx = (i % cols) * cell + G, cy = Math.floor(i / cols) * cell + G;
    rects[it.src] = [(cx + 0.5) / W, (cy + 0.5) / Hh, (cx + w - 0.5) / W, (cy + h - 0.5) / Hh];
    cells.push({ it, cx, cy, w, h });
  });
  return { cv, x, rects, cells, long };
}
function fillAtlas(A, tex) {
  const gen = H.gen;
  const keys = new Set(A.cells.map(c => keyOf(c.it, A.long)));
  for (const k of small.keys()) if (!keys.has(k)) small.delete(k);
  let last = 0, todo = 0;
  const put = (c, im) => {
    A.x.drawImage(im, c.cx - 3, c.cy - 3, c.w + 6, c.h + 6);       // the edge, spread into the gap so a far mip never shows the gap
    A.x.drawImage(im, c.cx, c.cy, c.w, c.h);
  };
  const flush = force => {
    const now = performance.now();
    if (!force && now - last < 400) return;
    last = now; tex.needsUpdate = true; H.world.dirty = true;
  };
  const waiting = [];
  for (const c of A.cells) { const im = ready(c.it, A.long); if (im) put(c, im); else waiting.push(c); }
  flush(true);
  if (!waiting.length) return;
  todo = waiting.length;
  let next = 0;
  const one = () => {
    if (next >= waiting.length || H.gen !== gen) return;
    const c = waiting[next++];
    thumbnail(c.it, A.long).then(im => { if (H.gen !== gen) return; put(c, im); }, () => {}).then(() => {
      if (H.gen !== gen) return;
      todo--; flush(todo === 0); one();
    });
  };
  for (let k = 0; k < 3; k++) one();
}
// a copy of a picture for the list of rooms
function thumb(it) {
  if (!it || !it.d) return null;
  const im = ready(it, H.atlasLong);
  if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  c.getContext('2d').drawImage(im, 0, 0);
  return c;
}

const sigOf = o => o.open.join(',') + '#' + Object.keys(o.done).sort().map(id => id + ':' + o.done[id].avg + ':' + o.done[id].at).join(',') + '#' + JSON.stringify(o.order || {}) + JSON.stringify(o.deco || {}) + '#' + (o.centre || '') + JSON.stringify(o.centres || {}) + '#' + (o.door || '') + '#' + (o.decoRoom || '') + '#' + JSON.stringify(o.areas || {}) + JSON.stringify(o.spots || {}) + '#' + !!o.tour + hasBook(o);
// the book on its stand: the player's own museum, once the first tour is over
function hasBook(o) { return !o.visit && !o.tour && !!o.book; }

function build(o) {
  H.relabelPending = false;
  if (H.door) doorShut();
  // built again while it is on show (the player moved something): stay in the same place in the same room
  const walking = !!(H.shown && H.deco && H.dv && (H.nav.walk || H.nav.tele || H.nav.hold));  // finish walking or turning to the preview after a rebuild
  const keep = H.shown && H.plan ? (() => { try { const b = H.nav.bookmark(); delete b.item; return b; } catch (e) { return null; } })() : null;
  const plan = makePlan(o.exhibits, { open: o.open, done: o.done, order: o.order, deco: o.deco, centre: o.centre, centres: o.centres, areas: o.areas, spots: o.spots, door: o.door, book: hasBook(o), firstPick: o.tour && !o.reveal });
  const reframe = H.deco && H.dv?.look === 'door' && H.plan?.door !== plan.door;
  // The room takes over the old roped arch. Keep the camera at that arch when the plan rebuilds.
  const rope = H.plan && H.plan.rope;
  if (keep && keep.bay === 'rope' && rope && o.reveal && plan.bays[rope.i]?.wing?.id === o.reveal) keep.bay = rope.i;
  for (const a of plan.areas) {
    a.fx = o.fx || null;               // the piece just put down: built apart, so it can be seen to land
    a.deco = o.decoRoom || null;       // the room being done up: each of its pieces built apart, to be picked up
  }
  plan.revealRope = !!o.tour;
  // The pictures' sheet is drawn and sent to the graphics card again only when a picture changed: doing up a room keeps it
  // (opening Decorate used to redraw and upload every picture, most of the wait).
  const pics = atlasList(plan), key = atlasKey(pics, H.world.maxTex);
  let fresh = null;
  if (key !== H.atlasKey) {
    H.atlasKey = key;
    H.gen++;
    const A = makeAtlas(pics, H.world.maxTex), tex = imageTexture(A.cv, 1);
    H.atlasLong = A.long;
    H.world.forget();
    H.world.setAtlas(tex, { rects: A.rects });
    fresh = [A, tex];
  }
  setGuest(H.world, null);
  H.world.build(plan);
  H.plan = plan;
  H.nav.setPlan(plan);
  H.ui.setPlan(plan);
  if (fresh) fillAtlas(...fresh);
  if (keep) { H.nav.restore(keep); H.nav.update(0); }
  land(plan);
  if (H.deco) spotsMake();
  if (walking || reframe) { const v = H.dv; H.dv = null; decoView(v); }
  letters(plan);
}

// A room's own lettering: drawn again once its letters have really come. Whether they have is measured on a canvas
// (document.fonts.check says yes too soon in Safari, and a face can be "loaded" a moment before a canvas will draw with it).
// Include the extended Latin used in exhibit names so those letters load before the sign is redrawn.
const fontCv = document.createElement('canvas').getContext('2d'), FONT_PROBE = 'Hamburgefonstiv 1913 QWR Ō';
const fontWide = fam => { fontCv.font = '400 40px ' + fam; return fontCv.measureText(FONT_PROBE).width; };
export const fontReady = f => {
  try {
    return document.fonts.check(`400 40px "${f}"`, FONT_PROBE)
      && (fontWide(`"${f}", monospace`) !== fontWide('monospace') || fontWide(`"${f}", serif`) !== fontWide('serif'));
  } catch (e) { return true; }
};
const lettered = new Set(), lettering = new Set();
function relabel() {
  if (!H || !H.plan) return;
  // Rebuilding the signs resets navigation. Let the walk from outside finish first.
  if (H.shown && H.nav.walk?.approach) { H.relabelPending = true; return; }
  H.sig = '';
  H.world.reletter();
  if (H.shown) { const o = Object.assign({}, H.o, { fx: null, enter: false, focus: null }); openHall(o); if (H.dv) spotsMake(); }
}
function letters(plan) {
  for (const w of plan.all.wings) {
    const f = w.font; if (!f || lettered.has(f) || lettering.has(f)) continue;
    if (fontReady(f)) { lettered.add(f); continue; }
    lettering.add(f);
    let n = 0;
    const done = ok => { lettering.delete(f); if (ok) { lettered.add(f); relabel(); } };
    const poll = () => { if (fontReady(f)) done(true); else if (++n > 40) done(false); else setTimeout(poll, 150); };   // given up after 6 s: tried again at the next build
    try { document.fonts.load('400 40px "' + f + '"', FONT_PROBE).then(poll, poll); } catch (e) { poll(); }
  }
}

// ---- a piece just put down is seen to land: lowered the last hand's breadth onto its spot (a rug is rolled out) ----
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const M1 = new THREE.Matrix4(), M2 = new THREE.Matrix4();
function land(plan) {
  H.fx = null;
  const f = plan.fx, list = f && H.world.byZone.get('fx:' + f.slot);
  if (!list || !list.length || calm()) return;
  const w = plan.all.wings.find(q => q.id === f.room), sp = f.slot === 'centre' ? null : w && w.spots[f.slot];
  if (f.slot !== 'centre' && !sp) return;
  const pos = sp ? at(w.psi, sp[0], 0, sp[1]) : [0, 0, 0];
  H.fx = { list, x: pos[0], z: pos[2], rug: f.slot === 'rug', t0: 0, T: f.slot === 'rug' ? 420 : 460 };
  landStep(performance.now());
}
function landStep(now) {
  const f = H.fx; if (!f) return;
  if (!f.t0) f.t0 = now;
  const k = Math.min(1, (now - f.t0) / f.T), e = 1 - Math.pow(1 - k, 3);
  // down from a little above, a touch small, and a slight give as it meets the floor
  const give = k > 0.7 ? Math.sin((k - 0.7) / 0.3 * Math.PI) * 0.035 : 0;
  const s = f.rug ? 0.55 + 0.45 * e : 0.9 + 0.1 * e, sy = f.rug ? 1 : s - give, lift = f.rug ? 0 : 0.42 * (1 - e) * (1 - e);
  M1.makeTranslation(f.x, lift, f.z).multiply(M2.makeScale(s + (f.rug ? 0 : give), sy, s + (f.rug ? 0 : give))).multiply(M2.makeTranslation(-f.x, 0, -f.z));
  for (const m of f.list) { if (m.userData.bucket === 'shade') continue; m.matrix.copy(M1); m.updateMatrixWorld(true); }
  H.world.dirty = true;
  if (k >= 1) { for (const m of f.list) { m.matrix.identity(); m.updateMatrixWorld(true); } H.fx = null; }
}

// The same hinged leaves on entry and exit. On entry the doors follow the walk rather
// than the clock, so the opening stays clear even on a phone drawing slowly.
function startDoors(walk = null) {
  const p = H.plan, de = p.R + K.vest - 0.035, hx = portal(p.door)?.hinge ?? K.archW / 2 - 0.1;
  H.door = { t0: 0, walk, leaves: [['door:L', at(p.entry.psi, -hx, 0, de), -1], ['door:R', at(p.entry.psi, hx, 0, de), 1]] };
}
function doorOut() {
  if (!H || H.door || H.deco) return;
  H.nav.locked = true;
  if (calm()) { H.o.leave(); return; }
  startDoors();
  H.sound.tick();
}
function doorStep(now) {
  const f = H.door; if (!f) return;
  if (!f.t0) f.t0 = now;
  const t = now - f.t0;
  let e = smooth(t / 760);
  if (f.walk) {
    const left = f.walk.approach - f.walk.s;
    if (H.nav.walk !== f.walk || left < -1.5) { doorShut(); return; }
    e = smooth((4.8 - left) / 4.3);
    if (e && !f.opening) { f.opening = true; H.sound.tick(); }
  }
  for (const [zone, q, s] of f.leaves) {
    M1.makeTranslation(q[0], 0, q[2]).multiply(M2.makeRotationY(s * e * 1.36)).multiply(M2.makeTranslation(-q[0], 0, -q[2]));
    for (const m of H.world.byZone.get(zone) || []) { m.matrix.copy(M1); m.updateMatrixWorld(true); }
  }
  H.world.dirty = true;
  if (f.walk) return;
  if (t > 520) H.ui.day(true);
  if (t > 980 && !f.gone) { f.gone = true; H.o.leave(); }
}
function doorShut() {
  if (!H || !H.door) return;
  for (const [zone] of H.door.leaves) for (const m of H.world.byZone.get(zone) || []) { m.matrix.identity(); m.updateMatrixWorld(true); }
  if (H.door.walk) delete H.door.walk.approach;
  H.door = null; H.world.dirty = true;
}

// ---- decorating: the game's dock takes the foot of the screen and the hall shows the room being done up ----
// v: null (done), or { room, slot, look } (slot: one of the room's spots, 'centre' for the middle of the great hall, or
// none; look: 'title', 'ceiling', 'door', 'height', 'lighting' or 'chandelier'). The room is seen whole, from its door or from its far end, and the view
// only moves when the spot picked is out of sight. The hall's own controls are put away; a drag still looks round.
export function decoView(v) {
  if (!H || !H.plan) return;
  const on = !!v, was = H.dv;
  if (on !== !!H.deco) { H.deco = on; H.root.classList.toggle('deco', on); H.ui.reset(); if (!on) H.ui.layout(); }
  H.dv = v || null;
  spotsMake();
  if (!on || !H.shown) return;
  const nav = H.nav, go = (x, z, o) => nav.goTo(x, z, Object.assign({ brisk: true }, o));
  // a room in another hall: walked to first, through the passage or down the stairs
  const far = v.look === 'height' ? H.plan : v.area ? areaOf(H.plan, v.area) || H.plan : v.slot === 'centre' || v.room === 'hall' ? H.plan : areaOf(H.plan, (H.plan.all.wings.find(q => q.id === v.room) || {}).area);
  if (far && far !== nav.plan) { nav.cross(far, () => { if (H.dv === v) { H.dv = null; decoView(v); } }); return; }
  const p = nav.plan;
  const fresh = !was || was.room !== v.room || (was.slot === 'centre') !== (v.slot === 'centre') || (was.look || '') !== (v.look || '') || (was.area || '') !== (v.area || '');
  const hub = v.room === 'hall' || v.room.startsWith('hall:');
  if (hub && v.look === 'height') {
    // View the wing from the main hall: the change in elevation stays in front of the camera.
    const bay = p.links.find(b => b.link.to === v.area || 'hall:' + b.link.to === v.room);
    if (fresh && bay) {
      const q = at(bay.psi, 0, 0, p.R - 0.1);
      go(q[0], q[2], { yaw: bay.psi, pitch: -0.46 });
    }
    return;
  }
  if (hub && v.look === 'ceiling') {
    if (fresh) {
      // Across the dome, with the skylight just above center and the cornice still in view.
      const back = p.R * 0.7, q = at(p.entry.psi, 0, 0, back);
      const height = p.H + K.corniceH + p.R * K.domeK - K.eye;
      go(q[0], q[2], { yaw: p.entry.psi + Math.PI, pitch: Math.atan2(height, back) - 0.13 });
    }
    return;
  }
  if (hub && v.look === 'wall') {
    if (fresh) {
      // See the hall's wall surface and the neighboring arches, rather than looking down an open exhibit.
      const bay = p.bays.find(b => b.kind === 'wall') || p.bays.find(b => b.kind === 'niche') || p.bays.find(b => b.kind === 'wing') || p.entry;
      const q = at(bay.psi, 0, 0, -p.R * 0.45), focus = at(bay.psi, 0, p.H * 0.42, p.R);
      go(q[0], q[2], { point: focus });
    }
    return;
  }
  if (v.look === 'door' && !p.sub) {
    if (fresh) {
      // Fit the full arch between the top controls and the floating Buy bar.
      const h = H.canvas.clientHeight || nav.h, aspect = (H.canvas.clientWidth || nav.w) / h;
      const entry = portal(p.door), width = entry ? entry.w + 1.09 : K.archW / 2 + 0.18;
      const tan = Math.tan(baseFov(aspect) * Math.PI / 360), tall = entry ? entry.top + 0.4 : K.spring + K.archW / 2;
      const back = Math.min(K.vest + 1.5, Math.max(tall / Math.max(1, 2 - 340 / h), width / aspect) / tan);
      const q = at(p.entry.psi, 0, 0, p.R + K.vest - back);
      go(q[0], q[2], { yaw: p.entry.psi, pitch: Math.atan2(tall / 2 - K.eye, back) - (entry ? 58 / h : 0.07) });
    }
    return;
  }
  if (v.slot === 'centre' || hub) {
    if (!fresh) return;
    if (v.look === 'floor') {
      const q = at(p.entry.psi, 0, 0, p.R * 0.71);
      go(q[0], q[2], { yaw: p.entry.psi + Math.PI, pitch: -0.37 });
    } else if (p.sub && v.slot !== 'centre') {
      const m = nav.midSpot(); go(m.x, m.z, { yaw: m.yaw });
    } else {
      const q = at(p.entry.psi, 0, 0, p.R * 0.62); go(q[0], q[2], { point: [0, 1.1, 0] });
    }
    return;
  }
  const w = p.wings.find(q => q.id === v.room); if (!w) return;
  const lo = w.r0 + 0.45, hi = w.r1 - 0.9, cl = d => Math.max(lo, Math.min(hi, d));
  const to = (lx, d, look) => { const q = at(w.psi, lx, 0, d), pt = look.length === 3 && look.world ? look : at(w.psi, look[0], look[1], look[2]); go(q[0], q[2], { point: pt }); };
  if (v.look === 'ceiling') {
    if (fresh) {
      const q = at(w.psi, 0, 0, cl(w.r0 + Math.min(2.6, w.L * 0.25)));
      go(q[0], q[2], { yaw: w.psi, pitch: 0.63 });
    }
    return;
  }
  if (v.look === 'lighting' || v.look === 'chandelier') {
    // Frame the full room for ambient moods and wall fixtures, higher for the hanging centerpiece.
    if (fresh) {
      if (v.look === 'chandelier') {
        const d = lo, center = w.r0 + w.L / (2 * Math.max(1, Math.round(w.L / 7)));
        const q = at(w.psi, 0, 0, d);
        go(q[0], q[2], { yaw: w.psi, pitch: Math.atan2(4.25 - K.eye, center - d) - 0.30 });
      } else {
        const c = w.r0 + w.L / 2, back = cl(c - 4.6);
        to(0, back, [0, 0.5, c]);
      }
    }
    return;
  }
  if (v.look === 'title') { if (fresh) { const q = at(w.psi, -w.hw * 0.45, 0, cl(w.r0 + w.title.along + 0.3)); go(q[0], q[2], { point: w.title.pos }); } return; }
  const sp = v.slot && w.spots[v.slot];
  if (sp && v.close) {
    // a guest's gift or bench, tried in one spot: near enough to see what it is, whichever corner it is in
    if (!fresh && was.slot === v.slot) return;
    const side = sp[1] - lo > w.r1 - sp[1] ? -1 : 1, d = cl(sp[1] + side * (v.slot[0] === 'c' ? 1.7 : 3));   // benches and rugs are bigger than what goes in a corner
    to(sp[0] * 0.25, d, [sp[0], 0.1, sp[1]]);
    return;
  }
  if (!fresh && (!sp || inSight(at(w.psi, sp[0], 0, sp[1])))) return;
  // stood at the back of the room, where Decorate first shows it whole, and never walked on from there (Jared
  // 2026-12-16): a spot down the room is looked at down the room; one of the two corners by the door, behind, is
  // turned round to, from the same place
  const c = w.r0 + w.L / 2, back = cl(c - 4.6);
  if (sp && (v.slot === 'c2' || v.slot === 'c3')) to(0, back, [sp[0], 0.35, sp[1]]);
  else to(0, back, [0, -0.3, c]);
}

// ---- the spots of the room being furnished: a ring on the floor at each, to tap; what stands on one can be dragged
// to another of its kind (the game moves it: o.spot(slot), o.move(from, to)) ----
const P4 = new THREE.Vector3();
// where a point of the hall is on the screen, whether or not it is in view: { x, y, dist, off: -1 | 0 | 1 }
function seen(x, y, z) {
  const c = H.world.camera, cv = H.canvas;
  c.updateMatrixWorld();
  P4.set(x, y, z).applyMatrix4(c.matrixWorldInverse);
  const cx = P4.x, dist = -P4.z;
  if (dist < 0.15) return { off: cx < 0 ? -1 : 1, dist };
  P4.applyMatrix4(c.projectionMatrix);
  const w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
  const out = { x: (P4.x + 1) / 2 * w, y: (1 - P4.y) / 2 * h, dist, off: 0, w, h };
  if (Math.abs(P4.x) > 0.97 || P4.y < -0.97 || P4.y > 0.9) out.off = P4.x < 0 ? -1 : 1;
  return out;
}
function inSight(pos) {
  const s = seen(pos[0], pos[1], pos[2]);
  return !s.off && s.dist < 6.2 && s.x > s.w * 0.1 && s.x < s.w * 0.9 && s.y > s.h * 0.14 && s.y < s.h * 0.93;
}
// ---- the guide: on a new player's first walk (o.guide, an exhibit's id), a marker over that room's way in, or a chip
// at the edge of the screen pointing the way; a tap walks there. Gone once stood in the room. ----
function wingAt(id) {
  const p = H.plan; if (!p || !id) return null;
  for (const a of [p].concat(p.areas || [])) { const w = a.wings && a.wings.find(q => q.id === id); if (w) return { w, a }; }
  return null;
}
// o.guide 'soon': the roped-off "coming soon" bay of the main hall, where the free pick is made
function ropeAt() {
  const p = H.nav && H.nav.plan; if (!p || !p.rope || p.sub) return null;
  const q = at(p.rope.psi, 0, 0, p.R + 0.9); return { x: q[0], z: q[2] };
}
function guideTarget() {
  const id = H.o && H.o.guide; if (!id || H.deco) return null;
  if (id === 'soon') { const e = ropeAt(); return e ? { e, name: 'the empty room', rope: true } : null; }
  if (H.here === id) return null;
  const m = wingAt(id); if (!m || m.a !== H.nav.plan) return null;
  return { e: m.w.enter, name: (m.w.x && m.w.x.name) || 'the room' };
}
function guidePlace() {
  const g = H.guideEl; if (!g) return;
  const m = guideTarget();
  if (!m) { if (!g.hidden) { g.hidden = true; g.dataset.key = ''; } return; }
  g.hidden = false;
  const e = m.e, s = seen(e.x, 1.7, e.z), w = H.canvas.clientWidth || window.innerWidth, h = H.canvas.clientHeight || window.innerHeight;
  let key;
  if (s.off || s.x < 30 || s.x > w - 30 || s.y < 120 || s.y > h - 60) { const side = s.off ? s.off : s.x < w / 2 ? -1 : 1; key = `edge ${side < 0 ? 'l' : 'r'}|translate(${side < 0 ? 34 : w - 34}px,${Math.round(h * 0.46)}px)`; }
  else key = `on|translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) scale(${Math.max(0.7, Math.min(1.2, 5 / s.dist)).toFixed(3)})`;
  if (key === g.dataset.key) return;
  g.dataset.key = key;
  const [cls, t] = key.split('|');
  g.className = 'h3guide ' + cls; g.style.transform = t;
  g.setAttribute('aria-label', 'Walk to ' + m.name);
}
function spotsMake() {
  const box = H.spotBox, v = H.dv, p = H.plan, here = H.nav.plan;
  H.spots = [];
  if (!box) return;
  const list = [];
  const kinds = (v && v.kinds) || [];                                    // only the spots the piece in hand can go
  if (v && p && kinds.includes('centre')) { const t = (v.area && areaOf(p, v.area)) || p; if (here === t) list.push({ slot: 'centre', pos: [0, 0, 0], full: !!t.centre }); }
  else if (v && p && kinds.length) {
    const w = here.wings.find(q => q.id === v.room);      // its spots are shown once stood in its own hall
    if (w) for (const s of ['c0', 'c1', 'wl', 'wr', 'c2', 'c3', 'rug']) {
      if (!kinds.includes(slotKind(s))) continue;
      const sp = w.spots[s];
      list.push({ slot: s, wing: w, sp, pos: at(w.psi, sp[0], 0, sp[1]), full: s === 'rug' ? !!w.rug : w.pieces.some(b => b.slot === s) });
    }
  }
  const tr = H.o && H.o.trySlot;
  const old = new Map([...box.children].map(b => [b.dataset.slot, b]));
  for (const m of list) {
    let b = old.get(m.slot);
    if (b) old.delete(m.slot);
    else {
      b = document.createElement('button'); b.type = 'button'; b.dataset.slot = m.slot;
      const label = document.createElement('b'); label.textContent = SLOT_NAME[m.slot];
      b.append(document.createElement('i'), label);
      b.addEventListener('click', e => { if (e.detail === 0 && H.o.spot) H.o.spot(b.dataset.slot); });      // from the keyboard
      box.append(b);
    }
    m.kind = slotKind(m.slot); m.el = b; m.key = '';
    b.className = 'h3spot k-' + m.kind + (m.slot === v.slot ? ' on' : '') + (m.full ? ' full' : '') + (tr === m.slot ? ' try' : '');
    b.setAttribute('aria-label', SLOT_NAME[m.slot] + (m.full ? '' : ': empty'));
    H.spots.push(m);
  }
  for (const b of old.values()) b.remove();
  spotsPlace();
}
function spotsPlace() {
  const list = H.spots; if (!list || !list.length) return;
  const w = H.canvas.clientWidth || window.innerWidth, h = H.canvas.clientHeight || window.innerHeight;
  const top = Math.min(Math.max(66, (H.nav.inset.top || 0) + 13), h * 0.4);
  const bottom = h - (H.o.trySlot ? 105 : 23), span = Math.max(0, bottom - top);
  const spots = list.map(m => ({ m, s: seen(m.pos[0], 0.02, m.pos[2]) }));
  const count = { '-1': 0, 1: 0 }, placed = { '-1': 0, 1: 0 };
  for (const { s } of spots) if (s.off) count[s.off]++;
  for (const { m, s } of spots) {
    let transform, size = '';
    if (s.off) {
      // Share the available height on each edge, even when all the room's spots are out of view.
      const n = count[s.off] - 1, step = Math.min(46, span / Math.max(1, n));
      const y = top + (span - step * n) / 2 + step * placed[s.off]++;
      size = `${Math.min(36, Math.max(22, Math.floor(step - 3)))}px`;
      transform = `translate(${s.off < 0 ? 26 : w - 26}px,${y.toFixed(1)}px)`;
    } else {
      const k = Math.max(0.5, Math.min(1.3, 4.2 / s.dist));
      transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) scale(${k.toFixed(3)})`;
    }
    m.off = s.off;
    const key = `${s.off}|${transform}|${size}`;
    if (key === m.key) continue;
    m.key = key;
    m.el.classList.toggle('off', !!s.off); m.el.classList.toggle('offl', s.off < 0); m.el.classList.toggle('offr', s.off > 0);
    m.el.style.transform = transform;
    m.el.style.setProperty('--spot-size', size);
  }
}
// the piece under a finger: the nearest one whose shape on the screen the finger is on
function pieceUnder(px, py) {
  let best = null, bd = 46;
  for (const m of H.spots || []) {
    if (!m.full || m.off || m.kind === 'rug') continue;
    const a = seen(m.pos[0], 0.05, m.pos[2]), b = seen(m.pos[0], m.kind === 'centre' ? 1.6 : 0.9, m.pos[2]);
    if (a.off && b.off) continue;
    const ax = a.x, ay = a.y, bx = b.x, by = b.y, l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
    const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / l2)), d = Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay));
    if (d < bd) { bd = d; best = m; }
  }
  return best;
}
const M3 = new THREE.Matrix4(), M4 = new THREE.Matrix4();
function grabMove(e) {
  const g = H.grab; if (!g || e.pointerId !== g.id) return;
  const m = g.m, r = H.canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
  if (!g.on) {
    if (Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 8) return;
    g.list = m.full && (m.kind === 'side' || m.kind === 'corner') ? H.world.byZone.get('fx:' + m.slot) : null;
    if (!g.list || !g.list.length) { g.dead = true; return; }
    g.on = true; H.fx = null; H.root.classList.add('grabbing'); m.el.classList.add('lift');
  }
  if (g.dead) return;
  e.preventDefault();
  const c = H.world.camera.position, d = H.nav.ray(px, py);
  if (d[1] > -0.03) return;
  const t = -c.y / d[1], w = m.wing;
  let [lx, dd] = into(w.psi, c.x + d[0] * t, c.z + d[2] * t);
  lx = Math.max(-(w.hw - 0.35), Math.min(w.hw - 0.35, lx)); dd = Math.max(w.r0 + 0.35, Math.min(w.r1 - 0.35, dd));
  // the spot of its kind it is nearest: where it goes if let go now
  let over = m, bd = Infinity;
  for (const q of H.spots) { if (q.kind !== m.kind) continue; const k = Math.hypot(q.sp[0] - lx, q.sp[1] - dd); if (k < bd) { bd = k; over = q; } }
  if (over !== g.over) { if (g.over) g.over.el.classList.remove('over'); g.over = over; if (over !== m) over.el.classList.add('over'); }
  const q = at(w.psi, lx, 0, dd), turn = m.kind === 'side' && over !== m;
  const place = lift => { M3.makeTranslation(q[0], lift, q[2]); if (turn) M3.multiply(M4.makeRotationY(Math.PI)); return M3.multiply(M4.makeTranslation(-m.pos[0], 0, -m.pos[2])); };
  for (const mesh of g.list) { mesh.matrix.copy(place(mesh.userData.bucket === 'shade' ? 0 : 0.14)); mesh.updateMatrixWorld(true); }
  H.world.dirty = true;
}
function grabEnd(e, drop) {
  const g = H.grab; if (!g || (e && e.pointerId !== g.id)) return;
  H.grab = null;
  H.root.classList.remove('grabbing');
  if (!g.on) { if (drop && !g.dead && H.o.spot) H.o.spot(g.m.slot); return; }
  g.m.el.classList.remove('lift'); if (g.over) g.over.el.classList.remove('over');
  const put = () => { for (const mesh of g.list) { mesh.matrix.identity(); mesh.updateMatrixWorld(true); } H.world.dirty = true; };
  if (drop && g.over && g.over !== g.m && H.o.move) { const sig = H.sig; H.o.move(g.m.slot, g.over.slot); if (H.sig === sig) put(); }
  else put();
}

// a point in the hall on the screen, in CSS pixels; null behind the eye or off the screen
const P3 = new THREE.Vector3();
function project(x, y, z) {
  const c = H.world.camera, cv = H.canvas;
  c.updateMatrixWorld();
  P3.set(x, y, z).project(c);
  if (P3.z > 1 || P3.z < -1 || Math.abs(P3.x) > 1.05 || Math.abs(P3.y) > 1.05) return null;
  const w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
  return { x: (P3.x + 1) / 2 * w, y: (1 - P3.y) / 2 * h };
}

function make(o) {
  const root = document.createElement('div');
  root.id = 'hall3d';
  const canvas = document.createElement('canvas'); canvas.className = 'h3view';
  const ui = document.createElement('div'); ui.className = 'h3ui';
  const spotBox = document.createElement('div'); spotBox.className = 'h3spots';
  const guideEl = document.createElement('button'); guideEl.type = 'button'; guideEl.className = 'h3guide'; guideEl.hidden = true;
  guideEl.innerHTML = '<i aria-hidden="true"></i>';
  root.append(canvas, ui, spotBox, guideEl);
  const app = document.getElementById('app');
  document.body.insertBefore(root, app || null);

  H = { root, canvas, spotBox, guideEl, here: null, spots: [], dv: null, grab: null, o, gen: 0, sig: '', mark: null, raf: 0, shown: false, plan: null, atlasLong: SMALL };
  const world = H.world = new World(canvas, { hi: async it => H.o.draw(it.p, it.d, HI) });
  const sound = H.sound = new Sound(!!o.sound);
  let quiet = true;
  H.quiet = v => { quiet = v; };
  const nav = H.nav = new Nav(world, {
    ctx: c => H.ui && H.ui.setCtx(c),
    toast: t => H.ui && H.ui.toast(t),
    quick: it => H.ui && H.ui.openQuick(it),
    empty: it => { if (H.o.pick) H.o.pick(it.x.id); else if (H.ui) H.ui.toast('Not painted yet'); },
    chat: who => H.ui && H.ui.chat(who),
    book: () => H.ui && H.ui.app.guestBook && H.ui.readBook(),
    fade: on => H.ui && H.ui.fade(on),
    step: (v, floor) => sound.step(v, floor),
    enter: (where, wing, was) => { H.here = wing ? wing.id : null; sound.setSpace(wing ? 'room' : 'hall'); if (wing && was !== '' && !quiet) sound.chime(); if (H.o.room) H.o.room(wing ? wing.id : null); },
    used: what => H.ui && H.ui.used(what),
    tap: () => !!H.deco || (!!H.ui && H.ui.tapped()),
    soon: () => { if (H.o.soon) H.o.soon(); else if (H.ui) H.ui.toast('Coming soon'); },
    door: () => doorOut(),
    area: a => { if (H.ui) H.ui.area(a); if (H.deco) spotsMake(); if (H.o.area) H.o.area(a.id); }
  });
  H.ui = new UI(ui, {
    nav, sound,
    get plan() { return H.plan; },
    project,
    thumb,
    leave: () => H.o.leave(),
    get paintMore() { return H.o.paintMore || null; },
    paint: id => H.o.paint(id),
    repaint: id => H.o.repaint(id),
    share: id => H.o.share(id),
    view: id => H.o.view && H.o.view(id),
    pick: id => H.o.pick && H.o.pick(id),
    soon: () => { if (H.o.soon) H.o.soon(); else H.ui.toast('Coming soon'); },
    quick: id => H.o.quick && H.o.quick(id),
    get arrange() { return H.o.arrange; },
    get canAdd() { return H.o.canAdd; },
    get visit() { return H.o.visit || null; },
    get guestBook() { return !H.o.visit && !H.o.tour && !H.o.decoRoom && H.o.guestBook; },
    get visits() { return H.o.visits || null; },
    get canView() { return !!H.o.view; }
  });
  nav.attach(canvas);
  // Any deliberate interaction can skip the approach, including opening a sheet or Settings.
  // Keep the tutorial arrow under the finger until its click starts the guided walk.
  const skip = e => { if (H.shown && H.door?.walk && !guideEl.contains(e.target)) { nav.skipApproach(); doorShut(); } };
  document.addEventListener('pointerdown', skip, true);
  document.addEventListener('keydown', skip, true);
  guideEl.addEventListener('click', () => {
    const id = H.o && H.o.guide; if (!id) return;
    // one tap: back from the rope (a beat to take the bay in, then its list), or into the room and up to its first hung picture
    if (id === 'soon') { nav.toRope(() => setTimeout(() => { if (H.shown && H.o.guide === 'soon' && H.o.soon) H.o.soon(); }, 1100)); return; }
    const m = wingAt(id); if (!m) return;
    const it = m.w.items && (m.w.items.find(q => q.d) || m.w.items[0]);   // a hung picture, wherever it was moved to
    if (it && m.a === nav.plan) nav.toItem(it); else nav.toRoom(id);
  });
  // decorating: a finger on a spot's ring, or on what stands there, picks it (a drag carries the piece off)
  root.addEventListener('pointerdown', e => {
    if (!H.deco || H.grab || !H.spots.length || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const b = e.target.closest && e.target.closest('.h3spot'), r = canvas.getBoundingClientRect();
    const m = b ? H.spots.find(q => q.el === b) : e.target === canvas ? pieceUnder(e.clientX - r.left, e.clientY - r.top) : null;
    if (!m) return;
    e.stopPropagation();
    H.grab = { m, id: e.pointerId, x0: e.clientX, y0: e.clientY, on: false };
  }, true);
  window.addEventListener('pointermove', grabMove, { passive: false });
  window.addEventListener('pointerup', e => grabEnd(e, true));
  window.addEventListener('pointercancel', e => grabEnd(e, false));

  let size = '';
  H.fit = (draw = true) => {
    if (!H.shown) return;
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight, dpr = window.devicePixelRatio || 1;
    const key = w + 'x' + h + '@' + dpr;
    if (key === size) return;
    size = key;
    world.resize(w, h, dpr); nav.resize(w, h); H.ui.layout();
    if (draw) { nav.update(0); world.render(); }
  };
  window.addEventListener('resize', H.fit);
  if (window.ResizeObserver) new ResizeObserver(H.fit).observe(canvas);
  window.addEventListener('keydown', e => {
    if (!H.shown) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (H.deco || H.reveal) return;
    if (H.ui.key(e) || nav.key(e)) e.preventDefault();
  });
  root.addEventListener('pointerup', () => { if (sound.on) { sound.start(); } }, true);
  document.addEventListener('visibilitychange', () => {
    if (!H.shown) return;
    if (document.hidden) sound.rest(); else { sound.wake(); H.lastT = 0; world.dirty = true; }
  });
  canvas.addEventListener('webglcontextrestored', () => { world.dirty = true; });

  // the frame loop: move, and draw only when something changed; if frames come slowly, a little softer, a step at a time
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let step = 0, slow = 0, times = [];
  H.lastT = 0;
  const frame = t => {
    H.raf = 0;
    if (!H.shown) return;
    const real = H.lastT ? (t - H.lastT) / 1000 : 0.016;
    H.lastT = t;
    const live = nav.update(Math.min(real, 0.1));
    if (H.fx) landStep(t);
    if (H.door) doorStep(t);
    if (H.relabelPending && !nav.walk) relabel();
    if (H.reveal) {
      revealStep(t);
      if (!H.shown) return;
    }
    if (!reduced?.matches && !H.deco && !H.reveal && !H.door && !nav.locked && !nav.tele) {
      world.visitors.update(world, real, H.ui.talker, { visiting: H.ui.focused, going: nav.walk?.end });
    }
    if (world.dirty) world.render();
    if (H.deco) spotsPlace();
    guidePlace();
    if (H.ui.talker) H.ui.placeBub();
    if (live && step < STEPS.length - 1) {
      if (real < 0.4) times.push(real);
      if (times.length >= 30) {
        const m = times.sort((a, b) => a - b)[15];
        times = [];
        slow = m > 0.024 ? slow + 1 : 0;
        if (slow >= 2) { slow = 0; step++; world.setQuality(STEPS[step]); world.render(); }   // drawn again at once: a resized canvas is blank
      }
    } else if (!live) times = [];
    H.raf = requestAnimationFrame(frame);
  };
  H.loop = () => { if (!H.raf) { H.lastT = 0; H.raf = requestAnimationFrame(frame); } };

  window.__hall = { get spots() { return H.spots; }, get world() { return H.world; }, get nav() { return H.nav; }, get ui() { return H.ui; }, get plan() { return H.plan; }, fontReady, stats: () => H.world.stats() };
}

// Before the first visit, while the player is doing something else: draw the walls' and floors' surfaces a little at a
// time, so opening the museum does not have to. `busy` says when to wait (a mix being stirred).
export function warm(busy = () => false) {
  const step = () => {
    if (H) return;
    if (busy()) { setTimeout(step, 600); return; }
    if (warmTextures()) setTimeout(step, 120);
  };
  setTimeout(step, 0);
}
export function openHall(o) {
  if (!H) make(o);
  H.o = o;
  H.sound.on = !!o.sound;
  if (H.sound.out) H.sound.setOn(!!o.sound);
  const sig = sigOf(o), first = !H.plan, again = !H.shown;
  if (sig !== H.sig) { H.sig = sig; build(o); }
  setGuest(H.world, H.ui.app.guestBook ? o.guest : null);
  H.ui.syncGuest(H.world.guest);
  H.ui.syncPaint();
  const focus = o.focus && H.plan.all.items.find(it => it.id === o.focus);
  const home = () => { if (H.nav.plan !== H.plan) { H.nav.useArea(H.plan); H.world.setArea(H.plan); H.ui.area(H.plan); if (o.area) o.area('main'); } };
  if (!again) { if (focus) H.nav.toItem(focus); return; }
  H.shown = true;
  H.root.hidden = false;
  document.body.classList.add('h3on');
  H.quiet(true);
  H.fit(false);                      // sized here, drawn once below, from where the walk in begins
  // come in from the list of exhibits (o.enter): always in at the door; back from a painting or Settings: where you stood
  const mark = !o.enter && H.mark && Date.now() - H.mark.at < KEEP_MS ? H.mark.b : null;
  if (mark) { H.nav.restore(mark); H.ui.reset(); if (o.area) o.area(H.nav.plan === H.plan ? 'main' : H.nav.plan.id); if (focus) H.nav.toItem(focus); }
  else if (focus) {
    // come to see a painting just hung: in at the door and straight to it
    const p = H.plan;
    H.ui.reset(); home();
    H.nav.jump(p.start.x, p.start.z, p.start.yaw, 0);
    H.nav.toItem(focus);
  } else {
    H.ui.reset(); home();
    const hint = () => { if (H.o.hint) H.ui.hintStart(); };
    if (calm()) {
      const v = H.nav.midSpot();
      H.nav.jump(v.x, v.z, v.yaw); hint();
    } else {
      H.nav.walkIn(o.enter && !o.decoRoom ? 7.2 : 0, hint);
      if (H.nav.walk?.approach) startDoors(H.nav.walk);
    }
  }
  H.nav.update(0); H.world.render();
  H.quiet(false);
  H.loop();
  if (first) document.documentElement.dataset.hall3d = '1';
}

// Clear the rope and sign in the scene, then hold on the opened arch for a beat.
export function revealRope(open, done) {
  if (!H || !H.shown || !H.plan.rope || calm()) { done(); return; }
  const nav = H.nav;
  nav.jump(nav.x, nav.z, nav.yaw, nav.pitch);
  nav.locked = true;
  H.root.inert = true;
  H.reveal = { open, done, start: performance.now() };
}
function revealStep(now) {
  const r = H.reveal, elapsed = now - r.start;
  const t = Math.min(1, elapsed / 650), eased = t * t * (3 - 2 * t);
  if (t < 1) {
    for (const [zone, rise] of [['rope:barrier', -1.1], ['rope:sign', 1.5]]) {
      for (const mesh of H.world.byZone.get(zone) || []) {
        mesh.matrix.makeTranslation(0, rise * eased, 0);
        mesh.updateMatrixWorld(true);
      }
    }
    H.world.dirty = true;
  } else if (r.open) {
    const open = r.open;
    r.open = null;
    r.openedAt = now;
    open();
  } else if (now - r.openedAt >= 900) {
    H.reveal = null;
    r.done();
  }
}

export function closeHall() {
  if (!H || !H.shown) return;
  try { H.mark = { b: H.nav.bookmark(), at: Date.now() }; } catch (e) { H.mark = null; }
  H.shown = false;
  if (H.relabelPending) H.sig = '';
  H.reveal = null;
  H.root.inert = false;
  doorShut();
  H.ui.reset();
  H.root.hidden = true;
  document.body.classList.remove('h3on');
  if (H.raf) cancelAnimationFrame(H.raf);
  H.raf = 0;
  H.sound.rest();
}
