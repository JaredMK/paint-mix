// Puts the building together from the plan (plan.js) and draws it.
// Nothing here knows about any one room or picture: every part is made from the plan, which is made from the exhibit list.
import * as THREE from 'three';
import { K, at, into, wrap, yawTo } from './plan.js';
import { clamp } from './geo.js';
import { Zone, AH, dim } from './kit.js';
import { makeMats, BUCKETS } from './mats.js';
import { Sheet, imageTexture } from './tex.js';
import { buildHall } from './hall.js';
import { buildWing, itemMatrix } from './gallery.js';
import { addPerson } from './people.js';
import { addPiece } from './decor3d.js';

const DEG = Math.PI / 180;
// the upright angle of view: wide enough across on a broad screen, never a fish-eye on a tall phone
export const baseFov = aspect => clamp(2 * Math.atan(Math.tan(39 * DEG) / aspect) / DEG, 46, 80);

const SHEETS = {
  // [sheet width, cell width, cell height, how many cells the plan needs, options]
  label: p => [p.items.length > 160 ? 4096 : 2048, 384, 128, p.items.length, {}],
  plaque: p => [2048, 682, 150, p.wings.length + 2, {}],
  title: p => [2560, 640, 480, p.wings.length, { mask: true }]
};
const HI_KEEP = 22;        // full-size pictures kept ready at once

export class World {
  // pics.hi(item) -> a promise of a canvas: the picture at full size (the game draws it from the player's own colours)
  constructor(canvas, pics) {
    this.canvas = canvas; this.pics = pics; this.atlasInfo = { rects: {} };
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' });
    r.setClearColor(0x1b1714, 1);
    this.scene = new THREE.Scene();
    this.scene.matrixWorldAutoUpdate = false;                      // nothing moves but the camera; matrices are set once, in build()
    this.real = new THREE.Group(); this.mirror = new THREE.Group(); this.over = new THREE.Group(); this.marks = new THREE.Group();
    this.mirror.scale.y = -1;                                       // the copy under the polished floors
    this.scene.add(this.real, this.mirror, this.over, this.marks);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 170);
    this.camera.rotation.order = 'YXZ';
    const blank = document.createElement('canvas'); blank.width = blank.height = 4;
    const { M, T, aniso, setShine } = makeMats(r, imageTexture(blank, 1));
    this.M = M; this.T = T; this.aniso = aniso; this.setShine = setShine;
    this.sheets = {};
    this.byZone = new Map(); this.zoneOn = new Map();
    this.overlays = new Map(); this.hiTex = new Map(); this.gen = 0; this.stamp = 0;
    this.size = { w: 1, h: 1, dpr: 1 }; this.quality = { ratio: 1, mirror: true };
    this.fov0 = 60; this.dirty = true; this.cullOn = true;
    this.quad = this.unitQuad();

    // where a walk will end: a ring on the floor
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.235, 48).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xf2e6cc, transparent: true, opacity: 0, depthWrite: false }));
    ring.renderOrder = 5; ring.visible = false; ring.matrixAutoUpdate = false;
    this.ring = ring; this.marks.add(ring);
  }

  // the sheet every picture's small copy is on, and where each sits on it
  setAtlas(tex, info) {
    const was = this.M.paint.map;
    tex.anisotropy = this.aniso;
    this.M.paint.map = tex; this.M.paint.needsUpdate = true; this.atlasInfo = info;
    if (was && was !== tex) was.dispose();
    this.dirty = true;
  }
  // the pictures changed (a painting finished or painted again): let go of every full-size copy
  forget() {
    for (const t of this.hiTex.values()) if (t.tex) t.tex.dispose();
    this.hiTex.clear();
  }
  get maxTex() { return this.renderer.capabilities.maxTextureSize || 4096; }

  unitQuad() {
    const g = new THREE.BufferGeometry(), lo = dim([1, 1, 1], 0.93);
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute([...lo, ...lo, 1, 1, 1, 1, 1, 1], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    return g;
  }

  // the lettering sheets are as big as this plan's pictures and rooms need
  sizeSheets(plan) {
    for (const k of Object.keys(SHEETS)) {
      const [w, cw, ch, n, o] = SHEETS[k](plan), cols = Math.floor(w / cw), h = Math.max(1, Math.ceil(n / cols)) * ch;
      const s = this.sheets[k];
      if (s && s.w === w && s.h === h) { s.clear(); continue; }
      if (s) s.tex.dispose();
      this.sheets[k] = new Sheet(w, h, cw, ch, { aniso: this.aniso, ...o });
    }
    const M = this.M, S = this.sheets;
    if (M.label.map !== S.label.tex) { M.label.map = S.label.tex; M.label.needsUpdate = true; }
    if (M.plaque.map !== S.plaque.tex) { M.plaque.map = S.plaque.tex; M.plaque.needsUpdate = true; }
    if (M.title.alphaMap !== S.title.tex) { M.title.alphaMap = S.title.tex; M.title.needsUpdate = true; }
  }

  clear() {
    for (const list of this.byZone.values()) for (const m of list) { m.parent.remove(m); if (!m.userData.twin) m.geometry.dispose(); }
    this.byZone.clear(); this.zoneOn.clear();
    for (const o of this.overlays.values()) if (o.mesh) { this.over.remove(o.mesh); o.mesh.material.dispose(); }
    this.overlays.clear();
    this.gen++;
  }

  build(plan) {
    const t0 = performance.now();
    this.clear();
    this.plan = plan;
    this.sizeSheets(plan);
    const zones = new Map();
    const Z = name => { let z = zones.get(name); if (!z) zones.set(name, z = new Zone(name)); return z; };
    buildHall(plan, Z, this.sheets);
    for (const w of plan.wings) {
      buildWing(plan, w, Z(w.id), { sheets: this.sheets, atlas: this.atlasInfo, fx: s => Z('fx:' + s) });
      if (plan.deco !== w.id) for (const who of w.people) addPerson(Z(w.id), who);      // the room being done up is cleared of visitors
    }
    for (const who of plan.hallPeople) addPerson(Z('hall'), who);
    if (plan.centre) addPiece(Z(plan.deco || (plan.fx && plan.fx.slot === 'centre') ? 'fx:centre' : 'hall'), new THREE.Matrix4(), plan.centre.p, 7);

    let tris = 0;
    for (const [name, zone] of zones) {
      const list = [];
      for (const bucket of Object.keys(zone.g)) {
        const g = zone.g[bucket];
        if (g.empty) continue;
        if (!this.M[bucket]) throw new Error('no material for ' + bucket);
        const geom = g.build();
        tris += geom.index.count / 3;
        const mesh = new THREE.Mesh(geom, this.M[bucket]);
        mesh.matrixAutoUpdate = false; mesh.renderOrder = BUCKETS[bucket].order || 0; mesh.userData = { zone: name, bucket };
        this.real.add(mesh); list.push(mesh);
        if (BUCKETS[bucket].twin) {
          const twin = new THREE.Mesh(geom, this.M[bucket]);
          twin.matrixAutoUpdate = false; twin.userData = { zone: name, bucket, twin: true };
          this.mirror.add(twin); list.push(twin);
        }
      }
      this.byZone.set(name, list); this.zoneOn.set(name, true);
    }
    this.scene.updateMatrixWorld(true);
    this.mirror.visible = this.quality.mirror;
    this.built = { ms: Math.round(performance.now() - t0), tris, zones: zones.size, meshes: this.real.children.length + this.mirror.children.length };
    this.dirty = true;
    return this.built;
  }

  resize(w, h, dpr) {
    this.size = { w, h, dpr };
    const r = this.renderer;
    r.setPixelRatio(Math.min(dpr || 1, 2) * this.quality.ratio);
    r.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.fov0 = baseFov(w / h);
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  // q: { ratio: share of the screen's own sharpness, mirror: draw the copy under the floors }
  setQuality(q) {
    Object.assign(this.quality, q);
    this.mirror.visible = this.quality.mirror;
    this.setShine(this.quality.mirror ? 1 : 0);
    this.renderer.setPixelRatio(Math.min(this.size.dpr || 1, 2) * this.quality.ratio);
    this.renderer.setSize(this.size.w, this.size.h, false);
    this.dirty = true;
  }

  place(x, z, yaw, pitch, fov) {
    const c = this.camera;
    c.position.set(x, K.eye, z); c.rotation.set(pitch, yaw, 0);
    if (fov && Math.abs(c.fov - fov) > 1e-4) { c.fov = fov; c.updateProjectionMatrix(); }
    this.eye = { x, z, yaw, pitch };
    this.dirty = true;
  }

  setRing(x, z, alpha) {
    const r = this.ring;
    r.visible = alpha > 0.01;
    if (r.visible) { r.matrix.makeTranslation(x, 0.006, z); r.updateMatrixWorld(true); r.material.opacity = alpha; }
    this.dirty = true;
  }

  // ---- which rooms can be seen from where the eye is (through the arches), so the rest are not drawn ----
  cull() {
    const plan = this.plan, e = this.eye;
    if (!plan || !e) return;
    const on = new Map();
    const all = () => { for (const k of this.byZone.keys()) on.set(k, true); };
    const c = this.camera, tv = Math.tan(c.fov * DEG / 2), th = tv * c.aspect;
    const depth = Math.cos(e.pitch) - tv * Math.abs(Math.sin(e.pitch));
    if (!this.cullOn || depth <= 0.05) all();
    else {
      const hh = Math.atan(th / depth) + 5 * DEG, cone = [-hh, hh];
      // the stretch of the horizon a doorway takes up, measured from straight ahead
      const arc = (P, Q) => {
        const a = wrap(yawTo(e.x, e.z, P[0], P[2]) - e.yaw), d = wrap(yawTo(e.x, e.z, Q[0], Q[2]) - e.yaw - a);
        let lo = Math.min(a, a + d), hi = Math.max(a, a + d);
        const mid = (lo + hi) / 2, turn = Math.round(mid / (Math.PI * 2)) * Math.PI * 2;
        return [lo - turn, hi - turn];
      };
      const hit = (a, b) => a[0] <= b[1] && a[1] >= b[0];
      const cut = (a, b) => [Math.max(a[0], b[0]), Math.min(a[1], b[1])];
      const door = (w, d) => arc(at(w.psi, -AH, 0, d), at(w.psi, AH, 0, d));
      // which room is the eye in, and is it in the room itself or the passage to it?
      let home = null, inside = false;
      for (const w of plan.wings) {
        const [lx, d] = into(w.psi, e.x, e.z);
        if (Math.abs(lx) <= w.hw + 0.1 && d > plan.R - 0.4 && d < w.r1 + 0.1) { home = w; inside = d > plan.r0 + 0.3; break; }
      }
      on.set('hall', true);
      if (home && inside) {
        // from inside a room: the hall through its doorway, and the other rooms through that and the hall
        let gap = cut(cone, door(home, plan.r0));
        if (gap[0] > gap[1]) on.set('hall', false);
        else gap = cut(gap, door(home, plan.R));
        for (const w of plan.wings) on.set(w.id, w === home || (gap[0] <= gap[1] && hit(gap, door(w, plan.R))));
      } else {
        for (const w of plan.wings) on.set(w.id, w === home || hit(cone, door(w, plan.R)));
      }
    }
    for (const [k, list] of this.byZone) {
      const v = on.get(k) !== false;
      if (this.zoneOn.get(k) === v) continue;
      this.zoneOn.set(k, v);
      for (const m of list) m.visible = v;
    }
  }

  // ---- the pictures near the eye are swapped for their full-size files (the sheet they all share is small) ----
  hi(it) {
    const src = it.src;
    let t = this.hiTex.get(src);
    if (!t) {
      t = { tex: null, at: 0 };
      t.ready = this.pics.hi(it).then(im => { t.tex = imageTexture(im, this.aniso); return t.tex; });
      t.ready.catch(() => { this.hiTex.delete(src); });
      this.hiTex.set(src, t);
    }
    t.at = ++this.stamp;
    return t.ready;
  }
  sharpen(items) {
    const gen = this.gen, want = new Map();
    for (const it of items) if (it.d && want.size < HI_KEEP) want.set(it.id, it);
    for (const [id, o] of this.overlays) {
      if (want.has(id)) continue;
      if (o.mesh) { this.over.remove(o.mesh); o.mesh.material.dispose(); this.dirty = true; }
      this.overlays.delete(id);
    }
    for (const [id, it] of want) {
      if (this.overlays.has(id)) { const t = this.hiTex.get(it.src); if (t) t.at = ++this.stamp; continue; }
      const o = { mesh: null };
      this.overlays.set(id, o);
      this.hi(it).then(tex => {
        if (this.gen !== gen || this.overlays.get(id) !== o) return;
        const mesh = new THREE.Mesh(this.quad, new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
        mesh.matrixAutoUpdate = false;
        mesh.matrix.copy(itemMatrix(it)).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.0128)).multiply(new THREE.Matrix4().makeScale(it.w, it.h, 1));
        this.over.add(mesh); mesh.updateMatrixWorld(true);
        o.mesh = mesh; this.dirty = true;
      }, () => {});
    }
    // let go of the full-size files that have not been wanted for longest
    if (this.hiTex.size > HI_KEEP + 8) {
      const used = new Set([...want.values()].map(it => it.src));
      const old = [...this.hiTex].filter(([src, t]) => !used.has(src) && t.tex).sort((a, b) => a[1].at - b[1].at);
      for (const [src, t] of old.slice(0, this.hiTex.size - HI_KEEP)) { t.tex.dispose(); this.hiTex.delete(src); }
    }
  }

  render() {
    this.cull();
    this.renderer.render(this.scene, this.camera);
    this.dirty = false;
  }
  stats() {
    const i = this.renderer.info;
    return { calls: i.render.calls, triangles: i.render.triangles, geometries: i.memory.geometries, textures: i.memory.textures, built: this.built, zones: [...this.zoneOn].filter(([, v]) => v).map(([k]) => k) };
  }
}
