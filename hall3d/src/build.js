// Puts the building together from the plan (plan.js) and draws it.
// Nothing here knows about any one room or picture: every part is made from the plan, which is made from the exhibit list.
import * as THREE from 'three';
import { K, at, into, wrap, yawTo, xf } from './plan.js';
import { clamp } from './geo.js';
import { Zone, AH, dim } from './kit.js';
import { makeMats, BUCKETS } from './mats.js';
import { Sheet, imageTexture } from './tex.js';
import { buildHall } from './hall.js';
import { buildWing, itemMatrix } from './gallery.js';
import { Visitors, bindVisitors } from './visitors.js';
import { addPerson } from './people.js';
import { addPiece, placeAt } from './decor3d.js';
import { hasGuestGifts, giftLettering } from './guestGifts.js';
import { addBook, bookLettering } from './guestBook.js';

const DEG = Math.PI / 180;
// the upright angle of view: wide enough across on a broad screen, never a fish-eye on a tall phone
export const baseFov = aspect => clamp(2 * Math.atan(Math.tan(39 * DEG) / aspect) / DEG, 46, 80);

const SHEETS = {
  // [sheet width, cell width, cell height, how many cells the plan needs, options]
  label: p => [p.all.items.length > 160 ? 4096 : 2048, 384, 128, p.all.items.length, {}],
  plaque: p => [2048, 682, 150, p.areas.reduce((n, a) => n + a.bays.filter(b => b.wing || b.link || b === a.rope).length, 0), {}],
  title: p => [2560, 640, 480, p.all.wings.length + Number(hasGuestGifts(p)) + Number(!!p.book), { mask: true }]
};
// Everything a room's walls, pictures and furniture are made from, as text: while it stays the same, so do they.
// Its visitors are left out (they are made apart), and so is what a painting looks like (that is on the pictures' sheet).
const roomKey = (a, w, rects, ...more) => JSON.stringify([a.R, a.r0, a.floor, more,
  w.items.map(it => it.d && rects[it.src]), w], (k, v) => {
  if (k === 'wing' || k === 'bay' || k === 'people' || k === 'guest' || k === 'label') return undefined;
  if (!v || typeof v !== 'object') return v;
  return k === 'x' ? [v.id, v.name, v.long, v.who, v.when, v.first] : k === 'p' ? [v.id, v.name, v.by] : k === 'd' ? 1 : v;
});
const HI_KEEP = 22;        // full-size pictures kept ready at once

export class World {
  // pics.hi(item) -> a promise of a canvas: the picture at full size (the game draws it from the player's own colors)
  constructor(canvas, pics) {
    this.canvas = canvas; this.pics = pics; this.atlasInfo = { rects: {} };
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' });
    r.setClearColor(0x1b1714, 1);
    this.scene = new THREE.Scene();
    this.scene.matrixWorldAutoUpdate = false;                      // nothing moves but the camera; matrices are set once, in build()
    // every hall of the museum is built about its own middle and set in place by its group. The eye stays in the frame of the
    // hall it is in: the building is moved about it (root), so nothing that walks or looks has to know where a hall stands
    this.root = new THREE.Group(); this.root.matrixAutoUpdate = false; this.marks = new THREE.Group();
    this.groups = new Map();                                        // hall id -> { g, real, mirror (the copy under the polished floors), over }
    this.scene.add(this.root, this.marks);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 170);
    this.camera.rotation.order = 'YXZ';
    const blank = document.createElement('canvas'); blank.width = blank.height = 4;
    const { M, T, aniso, setShine } = makeMats(r, imageTexture(blank, 1));
    this.M = M; this.T = T; this.aniso = aniso; this.setShine = setShine;
    this.sheets = {};
    this.byZone = new Map(); this.zoneOn = new Map(); this.zoneOf = new Map();
    this.rooms = new Map();                                         // room id -> its meshes' shapes, kept while the room stays as it is
    this.overlays = new Map(); this.hiTex = new Map(); this.gen = 0; this.stamp = 0;
    this.size = { w: 1, h: 1, dpr: 1 }; this.quality = { ratio: 1, mirror: true };
    this.fov0 = 60; this.dirty = true; this.cullOn = true;
    this.quad = this.unitQuad();

    // a font that arrives late: what was lettered without it is lettered again at the next build
    document.fonts?.addEventListener?.('loadingdone', () => this.reletter());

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
    for (const src of this.hiTex.keys()) this.dropHi(src);
  }
  dropHi(src) {
    const { tex } = this.hiTex.get(src);
    this.hiTex.delete(src);
    if (tex) {
      tex.dispose();
      tex.image.width = 0;       // release the canvas backing store too
    }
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
    for (const list of this.byZone.values()) for (const m of list) { m.parent.remove(m); if (!m.userData.twin && !m.userData.kept) m.geometry.dispose(); }
    this.byZone.clear(); this.zoneOn.clear(); this.zoneOf.clear();
    for (const o of this.overlays.values()) if (o.mesh) { o.mesh.parent.remove(o.mesh); o.mesh.material.dispose(); }
    this.overlays.clear();
    for (const G of this.groups.values()) this.root.remove(G.g);
    this.groups.clear();
    this.gen++;
  }

  // A font arrived (or was measured afresh): the lettering is drawn again at the next build.
  reletter() { for (const s of Object.values(this.sheets)) s.forget(); }

  // plan: the great hall's, with every hall of the museum in plan.areas. `here`: the hall the eye is in
  build(plan, here = plan) {
    const t0 = performance.now();
    this.clear();
    this.visitors = new Visitors();
    this.sizeSheets(plan);
    const giftLabels = hasGuestGifts(plan) ? giftLettering(this.sheets.title) : null;
    const bookLabel = plan.book ? bookLettering(this.sheets.title) : null;
    const zones = new Map(), crowds = [], S = this.sheets, old = this.rooms, rooms = this.rooms = new Map();
    let label0 = S.label.n, title0 = S.title.n;
    for (const a of plan.areas) {
      const f = a.frame, G = { g: new THREE.Group(), real: new THREE.Group(), mirror: new THREE.Group(), over: new THREE.Group() };
      G.g.matrixAutoUpdate = false;
      G.g.matrix.makeRotationY(f.rot).setPosition(f.x, f.y, f.z);
      G.mirror.scale.y = -1; G.mirror.visible = this.quality.mirror;
      G.g.add(G.real, G.mirror, G.over); this.root.add(G.g); this.groups.set(a.id, G);
      // a hall's own walls are 'hall' to the code that builds them; the rooms keep their exhibits' names
      const Z = (name, wing = null) => {
        const key = name === 'hall' && a.sub ? 'hall@' + a.id : name;
        let z = zones.get(key);
        if (!z) { zones.set(key, z = new Zone(key)); z.area = a; z.wing = wing || a.wings.find(w => w.id === name) || null; z.fx = name.startsWith('fx:'); }
        return z;
      };
      // A room that is as it was keeps its shapes: doing up one room builds that room and the halls, not the whole museum.
      const same = new Map(), fresh = new Map();
      for (const w of a.wings) {
        const key = roomKey(a, w, this.atlasInfo.rects, label0, title0, S.label.w, S.label.h, S.title.w, S.title.h), was = old.get(w.id);
        // The room being done up has its pieces in zones of their own, so it is made each time. How it was before stays by.
        const apart = a.deco === w.id || !!(a.fx && a.fx.room === w.id);
        if (apart) { if (was) rooms.set(w.id, was); }
        else if (was && was.key === key) { same.set(w.id, was); rooms.set(w.id, was); }
        else { const room = { key }; fresh.set(w.id, room); rooms.set(w.id, room); }
        label0 += w.items.filter(it => it.d).length; title0++;
      }
      const spare = new Zone('');                                  // where the hall's part of a room that is kept goes
      buildHall(a, (name, wing) => (same.has(name) ? spare : Z(name, wing)), S);
      for (const w of a.wings) {
        const zone = Z(w.id, w), was = same.get(w.id);
        if (was) {
          for (const [sheet, draw] of was.letters) S[sheet].add(draw);
          w.items.forEach((it, i) => { it.label = was.labels[i]; });
          zone.kept = was;
        } else {
          const room = fresh.get(w.id), letters = [];
          const lettering = sheet => ({ add: draw => { letters.push([sheet, draw]); return S[sheet].add(draw); } });
          buildWing(a, w, zone, { sheets: { label: lettering('label'), title: lettering('title') }, giftLabels, atlas: this.atlasInfo, fx: s => Z('fx:' + s) });
          if (room) { Object.assign(room, { letters, labels: w.items.map(it => it.label) }); zone.keep = room; }
        }
        // The visitors move, so they are meshes of their own. The room being done up is cleared of them.
        if (a.deco !== w.id && w.people.length) {
          const crowd = new Zone(w.id); crowd.area = a;
          for (const who of w.people) addPerson(crowd, who);
          crowds.push(crowd);
        }
      }
      for (const who of a.hallPeople) addPerson(Z('hall'), who);
      if (a.book) addBook(Z('hall'), placeAt(null, a.book.x, a.book.z, a.book.ry), bookLabel);
      const mine = a.sub ? 'hall:' + a.id : 'hall';      // one hall's centrepiece at a time is built apart: the one being done up
      if (a.centre) addPiece(Z(a.deco === mine || (a.fx && a.fx.slot === 'centre' && a.fx.room === mine) ? 'fx:centre' : 'hall'), new THREE.Matrix4(), a.centre.p, 7);
    }

    let tris = 0, meshes = 0;
    const put = zone => {
      const list = [], { name } = zone, G = this.groups.get(zone.area.id), room = zone.kept || zone.keep;
      const shapes = zone.kept ? zone.kept.shapes : Object.keys(zone.g).filter(bucket => !zone.g[bucket].empty).map(bucket => [bucket, zone.g[bucket].build()]);
      if (zone.keep) zone.keep.shapes = shapes;
      for (const [bucket, geom] of shapes) {
        if (!this.M[bucket]) throw new Error('no material for ' + bucket);
        tris += geom.index.count / 3;
        const mesh = new THREE.Mesh(geom, this.M[bucket]);
        mesh.matrixAutoUpdate = false; mesh.renderOrder = BUCKETS[bucket].order || 0; mesh.userData = { zone: name, bucket, kept: !!room };
        G.real.add(mesh); list.push(mesh);
        if (BUCKETS[bucket].twin && !zone.notwin) {
          const twin = new THREE.Mesh(geom, this.M[bucket]);
          twin.matrixAutoUpdate = false; twin.userData = { zone: name, bucket, twin: true };
          G.mirror.add(twin); list.push(twin);
        }
      }
      this.visitors.actors.push(...bindVisitors(zone, list));
      meshes += list.length;
      return list;
    };
    for (const [name, zone] of zones) {
      this.byZone.set(name, put(zone)); this.zoneOn.set(name, true); this.zoneOf.set(name, { area: zone.area, wing: zone.wing, fx: zone.fx, link: zone.link });
    }
    for (const crowd of crowds) this.byZone.get(crowd.name).push(...put(crowd));
    for (const [id, room] of old) if (rooms.get(id) !== room) for (const [, geom] of room.shapes) geom.dispose();
    this.root0 = plan;
    this.setArea(here);
    this.built = { ms: Math.round(performance.now() - t0), tris, zones: zones.size, meshes };
    this.dirty = true;
    return this.built;
  }

  // the hall the eye is in: the building is set about it
  setArea(a) {
    this.plan = a;
    this.root.matrix.copy(this.groups.get(a.id).g.matrix).invert();
    this.scene.updateMatrixWorld(true);
    this.dirty = true;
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
    for (const G of this.groups.values()) G.mirror.visible = this.quality.mirror;
    this.setShine(this.quality.mirror ? 1 : 0);
    this.renderer.setPixelRatio(Math.min(this.size.dpr || 1, 2) * this.quality.ratio);
    this.renderer.setSize(this.size.w, this.size.h, false);
    this.dirty = true;
  }

  place(x, z, yaw, pitch, fov) {
    const c = this.camera;
    c.position.set(x, K.eye + (this.plan ? this.plan.floorY(x, z) : 0), z); c.rotation.set(pitch, yaw, 0);
    if (fov && Math.abs(c.fov - fov) > 1e-4) { c.fov = fov; c.updateProjectionMatrix(); }
    this.eye = { x, z, yaw, pitch };
    this.dirty = true;
  }

  setRing(x, z, alpha) {
    const r = this.ring;
    r.visible = alpha > 0.01;
    if (r.visible) { r.matrix.makeTranslation(x, 0.006 + (this.plan ? this.plan.floorY(x, z) : 0), z); r.updateMatrixWorld(true); r.material.opacity = alpha; }
    this.dirty = true;
  }

  // ---- which rooms can be seen from where the eye is (through the arches), so the rest are not drawn ----
  cull() {
    const plan = this.plan, e = this.eye;
    if (!plan || !e) return;
    const on = new Map(), halls = new Map(), links = new Map();     // room id -> seen; hall id -> seen; wing hall id -> the passage to it seen
    const [entryX, entryD] = into(plan.entry.psi, e.x, e.z);
    const atEntry = Math.abs(entryX) <= AH + 0.3;
    const beyondInnerArch = entryD >= plan.R - 0.4;
    // Rooms beside the entrance can extend past the façade. Only the approach itself is outdoors.
    const outside = !plan.sub && atEntry && entryD > plan.R + K.vest - 0.5;
    const gardenClear = plan.sub || atEntry || !beyondInnerArch;
    let every = false, garden = true;
    const c = this.camera, tv = Math.tan(c.fov * DEG / 2), th = tv * c.aspect;
    const depth = Math.cos(e.pitch) - tv * Math.abs(Math.sin(e.pitch));
    if (!this.cullOn || depth <= 0.05) every = true;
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
      const none = a => a[0] > a[1];
      // a doorway of hall `h` (this one or another), `d` out from that hall's middle
      const door = (w, d, h = plan) => {
        const P = at(w.psi, -AH, 0, d), Q = at(w.psi, AH, 0, d);
        if (h === plan) return arc(P, Q);
        const p = xf(h, plan, P[0], P[2]), q = xf(h, plan, Q[0], Q[2]);
        return arc([p[0], 0, p[1]], [q[0], 0, q[1]]);
      };
      // which room is the eye in, and is it in the room itself or the passage to it?
      let home = null, inside = false;
      for (const w of plan.wings) {
        const [lx, d] = into(w.psi, e.x, e.z);
        if (Math.abs(lx) <= w.hw + 0.1 && d > plan.R - 0.4 && d < w.r1 + 0.1) { home = w; inside = d > plan.r0 + 0.3; break; }
      }
      halls.set(plan.id, true);
      let look = cone;                    // what can be seen of this hall's round wall
      if (home && inside) {
        // from inside a room: the hall through its doorway, and the other rooms through that and the hall
        look = cut(cone, door(home, plan.r0));
        if (none(look)) halls.set(plan.id, false);
        else look = cut(look, door(home, plan.R));
        for (const w of plan.wings) on.set(w.id, w === home || (!none(look) && hit(look, door(w, plan.R))));
      } else {
        for (const w of plan.wings) on.set(w.id, w === home || hit(cone, door(w, plan.R)));
      }
      // From the rotunda or a gallery, the entire courtyard is behind the inner arch.
      if (!plan.sub && !beyondInnerArch)
        garden = !none(look) && hit(look, door(plan.entry, plan.R));
      // the other halls: each only through the way that joins it to the great hall. The passage shows as soon as its near
      // arch does; the hall past it, and that hall's rooms, only through the far arch too.
      const through = (from, view, via, there, theirs) => {       // -> [the passage's stretch, the far hall's]
        if (!view || none(view)) return [null, null];
        const [lx, d] = into(via.psi, e.x, e.z);
        const near = from === plan && Math.abs(lx) < AH + 0.3 && d > plan.R - 0.4 ? view : cut(view, door(via, from.R, from));
        if (none(near)) return [null, null];
        const far = cut(near, door(theirs, there.R, there));
        return [near, none(far) ? null : far];
      };
      const past = (o, gap) => {
        halls.set(o.id, !!gap);
        for (const w of o.wings) on.set(w.id, !!gap && hit(gap, door(w, o.R, o)));
      };
      const main = plan.sub ? plan.root : plan;
      let view = look;
      if (plan.sub) {
        const [near, far] = through(plan, look, plan.entry, main, plan.via);
        links.set(plan.id, !!near); past(main, far); view = far;
      }
      for (const o of plan.areas) {
        if (o === plan || o === main) continue;
        const [near, far] = through(main, view, o.via, o, o.entry);
        links.set(o.id, !!near); past(o, far);
      }
    }
    for (const [k, list] of this.byZone) {
      const z = this.zoneOf.get(k);
      const v = k === 'exterior' ? outside : k === 'door:garden' ? outside || (gardenClear && garden && halls.get(z.area.id) !== false)
        : every || (z.link ? links.get(z.link.id) !== false : z.wing ? on.get(z.wing.id) !== false : (z.fx && z.area === plan) || halls.get(z.area.id) !== false);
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
      // One at a time with a breath between: a room's worth drawn in the same moment made walking in stutter.
      const turn = (this.hiLine || Promise.resolve()).then(() => this.hiTex.get(src) === t ? this.pics.hi(it) : null);
      this.hiLine = turn.then(() => new Promise(r => setTimeout(r, 24)), () => {});
      t.ready = turn.then(im => {
        if (!im) return null;
        // A room change or repaint can replace this request before the drawing finishes.
        if (this.hiTex.get(src) !== t) { im.width = 0; return null; }
        t.tex = imageTexture(im, this.aniso);
        return t.tex;
      });
      t.ready.catch(() => { if (this.hiTex.get(src) === t) this.hiTex.delete(src); });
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
      if (o.mesh) { o.mesh.parent.remove(o.mesh); o.mesh.material.dispose(); this.dirty = true; }
      this.overlays.delete(id);
    }
    // Reserve space for this room before drawing. Pending requests count against the same limit.
    const used = new Set([...want.values()].map(it => it.src));
    const spare = [...this.hiTex].filter(([src]) => !used.has(src)).sort((a, b) => b[1].at - a[1].at);
    for (const [src] of spare.slice(HI_KEEP - used.size)) this.dropHi(src);
    for (const [id, it] of want) {
      if (this.overlays.has(id)) { const t = this.hiTex.get(it.src); if (t) t.at = ++this.stamp; continue; }
      const o = { mesh: null };
      this.overlays.set(id, o);
      this.hi(it).then(tex => {
        if (!tex || this.gen !== gen || this.overlays.get(id) !== o) return;
        const mesh = new THREE.Mesh(this.quad, new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
        mesh.matrixAutoUpdate = false;
        mesh.matrix.copy(itemMatrix(it)).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.0128)).multiply(new THREE.Matrix4().makeScale(it.w, it.h, 1));
        this.groups.get(it.wing.area).over.add(mesh); mesh.updateMatrixWorld(true);
        o.mesh = mesh; this.dirty = true;
      }, () => { if (this.overlays.get(id) === o) this.overlays.delete(id); });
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
