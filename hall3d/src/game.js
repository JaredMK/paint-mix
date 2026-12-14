// The 3D hall inside the game. The game (src/app.js) opens it with what the player has: the exhibits, which are open,
// every finished painting (S.pt.done) and a way to draw one from the player's own colours. Nothing here reads the save.
//
//   openHall(o)  shows the hall (building it, or building it again when the paintings changed); safe to call often.
//   closeHall()  hides it and stops drawing; the visitor's place is kept for the next visit.
//   hallOk()     false where there is no WebGL: the game keeps its flat hall then.
//
// o: { exhibits, open: [exhibit ids, in the order opened], done: { id: { cols, avg, at } }, draw(p, d, px) -> canvas
//      (or a promise of one), sound: bool, hint: bool, leave(), paint(id), repaint(id), share(id), quick(id or null) }
import * as THREE from 'three';
import { makePlan, at } from './plan.js';
import { World } from './build.js';
import { Nav } from './nav.js';
import { UI } from './ui.js';
import { Sound } from './sound.js';
import { imageTexture } from './tex.js';

const STEPS = [{ ratio: 1, mirror: true }, { ratio: 0.85, mirror: true }, { ratio: 0.72, mirror: true }, { ratio: 0.72, mirror: false }, { ratio: 0.6, mirror: false }];
const KEEP_MS = 30 * 60e3;          // come back within this and you stand where you were
const SMALL = 256, HI = 900;        // a picture's longest side on the shared sheet, and up close

let H = null;                       // everything, once made

export function hallOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

// ---- the pictures: drawn by the game, kept small for the shared sheet and large for the ones near the eye ----
const keyOf = (it, px) => it.src + '|' + it.d.at + '|' + it.d.avg + '|' + px;
const small = new Map();            // key -> canvas (or a promise of one)
function picture(it, px) {
  const k = keyOf(it, px);
  let c = small.get(k);
  if (!c) {
    c = Promise.resolve().then(() => H.o.draw(it.p, it.d, px)).then(cv => { small.set(k, cv); return cv; });
    c.catch(() => small.delete(k));
    small.set(k, c);
  }
  return Promise.resolve(c);
}
const ready = (it, px) => { const c = small.get(keyOf(it, px)); return c && !(c instanceof Promise) ? c : null; };

// the shared sheet: every finished picture in the plan, the covers first, each in a cell kept to its own shape
function makeAtlas(plan, maxTex) {
  const seen = new Set(), list = [];
  for (const it of [...plan.items.filter(i => i.hero), ...plan.items]) if (it.d && !seen.has(it.src)) { seen.add(it.src); list.push(it); }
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
    picture(c.it, A.long).then(im => { if (H.gen !== gen) return; put(c, im); }, () => {}).then(() => {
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

const sigOf = o => o.open.join(',') + '#' + Object.keys(o.done).sort().map(id => id + ':' + o.done[id].avg + ':' + o.done[id].at).join(',') + '#' + JSON.stringify(o.order || {}) + JSON.stringify(o.deco || {}) + '#' + (o.centre || '');

function build(o) {
  // built again while it is on show (the player moved something): stay in the same place in the same room
  const keep = H.shown && H.plan ? (() => { try { const b = H.nav.bookmark(); delete b.item; return b; } catch (e) { return null; } })() : null;
  const plan = makePlan(o.exhibits, { open: o.open, done: o.done, order: o.order, deco: o.deco, centre: o.centre });
  plan.fx = o.fx || null;               // the piece just put down: built apart, so it can be seen to land
  H.gen++;
  const A = makeAtlas(plan, H.world.maxTex), tex = imageTexture(A.cv, 1);
  H.atlasLong = A.long;
  H.world.forget();
  H.world.setAtlas(tex, { rects: A.rects });
  H.world.build(plan);
  H.plan = plan;
  H.nav.setPlan(plan);
  H.ui.setPlan(plan);
  fillAtlas(A, tex);
  if (keep) { H.nav.restore(keep); H.nav.update(0); }
  land(plan);
}

// ---- a piece just put down is seen to land: lowered the last hand's breadth onto its spot (a rug is rolled out) ----
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const M1 = new THREE.Matrix4(), M2 = new THREE.Matrix4();
function land(plan) {
  H.fx = null;
  const f = plan.fx, list = f && H.world.byZone.get('fx');
  if (!list || !list.length || calm()) return;
  const w = plan.wings.find(q => q.id === f.room), sp = f.slot === 'centre' ? null : w && w.spots[f.slot];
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

// ---- decorating: the game's sheet takes the foot of the screen and the hall shows the room being done up ----
// v: null (done), or { room, slot } (slot: one of the room's spots, 'centre' for the middle of the great hall, or none:
// the whole room from its door). The hall's own controls are put away meanwhile; a drag still looks round.
export function decoView(v) {
  if (!H || !H.plan) return;
  const on = !!v;
  if (on !== !!H.deco) { H.deco = on; H.root.classList.toggle('deco', on); H.ui.reset(); if (!on) H.ui.layout(); }
  if (!on || !H.shown) return;
  const p = H.plan, nav = H.nav, go = (x, z, o) => nav.goTo(x, z, Object.assign({ brisk: true }, o));
  if (v.slot === 'centre') { const q = at(p.entry.psi, 0, 0, p.R * 0.62); go(q[0], q[2], { point: [0, 1.1, 0] }); return; }
  const w = p.wings.find(q => q.id === v.room); if (!w) return;
  const sp = v.slot && w.spots[v.slot], lo = w.r0 + 0.45, hi = w.r1 - 0.9, cl = d => Math.max(lo, Math.min(hi, d));
  let lx = 0, d = lo, look = [0, 0.9, w.r0 + w.L * 0.62];
  if (sp && v.slot === 'rug') look = [0, 0, sp[1]];
  else if (sp && v.slot[0] === 'w') { lx = -Math.sign(sp[0]) * w.hw * 0.42; d = cl(sp[1] - 2.3); look = [sp[0], 0.55, sp[1]]; }
  else if (sp) { const far = v.slot === 'c0' || v.slot === 'c1'; lx = -Math.sign(sp[0]) * w.hw * 0.3; d = cl(sp[1] + (far ? -3.3 : 3.3)); look = [sp[0], 0.7, sp[1]]; }
  const q = at(w.psi, lx, 0, d), pt = at(w.psi, look[0], look[1], look[2]);
  go(q[0], q[2], { point: pt });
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
  root.append(canvas, ui);
  const app = document.getElementById('app');
  document.body.insertBefore(root, app || null);

  H = { root, canvas, o, gen: 0, sig: '', mark: null, raf: 0, shown: false, plan: null, atlasLong: SMALL };
  const world = H.world = new World(canvas, { hi: it => picture(it, HI) });
  const sound = H.sound = new Sound(!!o.sound);
  let quiet = true;
  H.quiet = v => { quiet = v; };
  const nav = H.nav = new Nav(world, {
    ctx: c => H.ui && H.ui.setCtx(c),
    toast: t => H.ui && H.ui.toast(t),
    quick: it => H.ui && H.ui.openQuick(it),
    chat: who => H.ui && H.ui.chat(who),
    fade: on => H.ui && H.ui.fade(on),
    step: (v, floor) => sound.step(v, floor),
    enter: (where, wing, was) => { sound.setSpace(wing ? 'room' : 'hall'); if (wing && was !== '' && !quiet) sound.chime(); if (H.o.room) H.o.room(wing ? wing.id : null); },
    used: what => H.ui && H.ui.used(what),
    tap: () => !!H.deco || (!!H.ui && H.ui.tapped()),
    leave: () => H.o.leave()
  });
  H.ui = new UI(ui, {
    nav, sound,
    get plan() { return H.plan; },
    project,
    thumb,
    leave: () => H.o.leave(),
    paint: id => H.o.paint(id),
    repaint: id => H.o.repaint(id),
    share: id => H.o.share(id),
    view: id => H.o.view && H.o.view(id),
    quick: id => H.o.quick && H.o.quick(id)
  });
  nav.attach(canvas);

  let size = '';
  H.fit = () => {
    if (!H.shown) return;
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight, dpr = window.devicePixelRatio || 1;
    const key = w + 'x' + h + '@' + dpr;
    if (key === size) return;
    size = key;
    world.resize(w, h, dpr); nav.resize(w, h); H.ui.layout();
    nav.update(0); world.render();
  };
  window.addEventListener('resize', H.fit);
  if (window.ResizeObserver) new ResizeObserver(H.fit).observe(canvas);
  window.addEventListener('keydown', e => {
    if (!H.shown) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (H.deco) return;
    if (H.ui.key(e) || nav.key(e)) e.preventDefault();
  });
  root.addEventListener('pointerup', () => { if (sound.on) { sound.start(); } }, true);
  document.addEventListener('visibilitychange', () => {
    if (!H.shown) return;
    if (document.hidden) sound.rest(); else { sound.wake(); H.lastT = 0; world.dirty = true; }
  });
  canvas.addEventListener('webglcontextrestored', () => { world.dirty = true; });

  // the frame loop: move, and draw only when something changed; if frames come slowly, a little softer, a step at a time
  let step = 0, slow = 0, times = [];
  H.lastT = 0;
  const frame = t => {
    H.raf = 0;
    if (!H.shown) return;
    const real = H.lastT ? (t - H.lastT) / 1000 : 0.016;
    H.lastT = t;
    const live = nav.update(Math.min(real, 0.1));
    if (H.fx) landStep(t);
    if (world.dirty) world.render();
    if (H.ui.talker) H.ui.placeBub();
    if (live && step < STEPS.length - 1) {
      if (real < 0.4) times.push(real);
      if (times.length >= 30) {
        const m = times.sort((a, b) => a - b)[15];
        times = [];
        slow = m > 0.024 ? slow + 1 : 0;
        if (slow >= 2) { slow = 0; step++; world.setQuality(STEPS[step]); world.dirty = true; }
      }
    } else if (!live) times = [];
    H.raf = requestAnimationFrame(frame);
  };
  H.loop = () => { if (!H.raf) { H.lastT = 0; H.raf = requestAnimationFrame(frame); } };

  window.__hall = { get world() { return H.world; }, get nav() { return H.nav; }, get ui() { return H.ui; }, get plan() { return H.plan; }, stats: () => H.world.stats() };
}

export function openHall(o) {
  if (!H) make(o);
  H.o = o;
  H.sound.on = !!o.sound;
  if (H.sound.out) H.sound.setOn(!!o.sound);
  const sig = sigOf(o), first = !H.plan, again = !H.shown;
  if (sig !== H.sig) { H.sig = sig; build(o); }
  const focus = o.focus && H.plan.items.find(it => it.id === o.focus);
  if (!again) { if (focus) H.nav.toItem(focus); return; }
  H.shown = true;
  H.root.hidden = false;
  document.body.classList.add('h3on');
  H.quiet(true);
  H.fit();
  const mark = H.mark && Date.now() - H.mark.at < KEEP_MS ? H.mark.b : null;
  if (mark) { H.nav.restore(mark); H.ui.reset(); if (focus) H.nav.toItem(focus); }
  else if (focus) {
    // come to see a painting just hung: in at the door and straight to it
    const p = H.plan;
    H.ui.reset();
    H.nav.jump(p.start.x, p.start.z, p.start.yaw, 0);
    H.nav.toItem(focus);
  } else {
    // in at the door, then a few steps in to where the whole hall is in view
    const p = H.plan;
    H.ui.reset();
    H.nav.jump(p.start.x, p.start.z, p.start.yaw, 0);
    const v = H.nav.viewSpot();
    H.nav.goTo(v.x, v.z, { yaw: v.yaw, done: () => { if (H.o.hint) H.ui.hintStart(); } });
  }
  H.nav.update(0); H.world.render();
  H.quiet(false);
  H.loop();
  if (first) document.documentElement.dataset.hall3d = '1';
}

export function closeHall() {
  if (!H || !H.shown) return;
  try { H.mark = { b: H.nav.bookmark(), at: Date.now() }; } catch (e) { H.mark = null; }
  H.shown = false;
  H.ui.reset();
  H.root.hidden = true;
  document.body.classList.remove('h3on');
  if (H.raf) cancelAnimationFrame(H.raf);
  H.raf = 0;
  H.sound.rest();
}
