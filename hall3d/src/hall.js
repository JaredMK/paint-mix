// The hall itself: a many-sided room under a dome. A side with no wing yet is a plain blind arch, with no sign.
import { Matrix4 } from 'three';
import { K, at, xf } from './plan.js';
import { DOORS } from '../../src/decor.js';
import { lin, mul, mix, lerp, ramp, smooth, clamp } from './geo.js';
import { dim, gain, stain, C, AH, SP, floorSurface, UP, CLAY, GLOSS, bayM, span, outline, archWall, archFill, tunnel, archivolt, strip } from './kit.js';
import { drawPlaque, INK } from './tex.js';
import { hallFinish } from './hallFinish.js';
import { exterior, garden, portal, vestibule } from './exterior.js';

export const EDGE = 0.78;      // how bright the hall's floor is where it meets a passage
// downstairs there is no daylight: the stone is a shade darker and warmer
const LOW = { stone: dim(lin('#dcc8a2'), 0.8), trim: dim(lin('#e6d4ae'), 0.82) };

export function buildHall(plan, Z, sheets) {
  const { N, R, r0, fw, Rc, H, step } = plan;
  const hall = Z('hall');
  const finish = hallFinish(plan.fin, plan.wall ? lin(plan.wall) : plan.low ? LOW.stone : C.stone);
  const S = finish.ink, T = plan.low ? LOW.trim : C.trim;
  const vr = y => ramp([[0, 0.72], [0.3, 0.8], [1.2, 0.92], [2.6, 1], [H - 0.6, 0.97], [H, 0.86]], y);
  const ao = x => 1 - 0.14 * smooth((Math.abs(x) - (fw - 0.7)) / 0.7);
  const stoneAt = (x, y) => dim(S, vr(y) * ao(x));
  const pw = clamp(1.9 * Math.pow(R / 6.2, 0.8), 1.9, 2 * fw - 1.0), ph = pw * 150 / 682, py = (4.52 + H) / 2;
  const d0 = R - 0.035;

  // Use the wing's coordinates across both halves of its passage so tiles and wood grain meet at the join.
  // As built is warm marble. The Stone option uses smaller, cooler slabs.
  const surface = area => {
    const { material, uv, tone } = floorSurface(area.floor || 'stone');
    const stone = area.floor === 'stone', tint = stone ? [0.7, 0.75, 0.82] : tone;
    const vertex = (p, light, sample = p) => {
      const [x, z] = area !== plan ? xf(plan, area, sample[0], sample[2]) : [sample[0], sample[2]];
      return { p, uv: stone ? uv(1.5 * x, 1.5 * z) : uv(x, z), c: dim(tint, light) };
    };
    return { material, vertex };
  };
  const floor = surface(plan);
  const floorStrip = (zone, b, da, db, shade, area = plan) => {
    const { material, vertex } = area === plan ? floor : surface(area);
    const rows = span(da, db, 0.9).map(d => [-AH, 0, AH].map(x => vertex(at(b.psi, x, 0, d), shade(d))));
    zone.geo(material).net(rows, { face: UP });
  };

  for (const b of plan.bays) {
    const M = bayM(b.psi), w = b.wing, zone = w ? Z(w.id) : hall;
    if (b.kind === 'wall') {
      const g = hall.geo(finish.material, M);
      g.grid([-fw, 0, -R], [1, 0, 0], UP, span(0, 2 * fw, 0.7), [0, 0.3, 1.2, 2.6, H - 0.6, H],
        (x, y) => ({ uv: finish.uv(x - fw, y), c: stoneAt(x - fw, y) }), [0, 0, 1]);
      if (plan.fin) finish.bay(hall, M, -fw, R, fw * 2, H);
      else strip(g, [-fw, 0, -R], [1, 0, 0], fw * 2, [0, 0, 1], 0, 0.3, 0.04, dim(S, 0.74), dim(S, 0.92));
      continue;
    }
    archWall(hall.geo(finish.material, M), { d: R, x0: -fw, x1: fw, y1: H, face: 1, col: stoneAt, uv: finish.uv });
    archivolt(hall.geo('wall', M), { d: R, w: 0.2, proud: 0.035, face: 1, col: (x, y) => dim(T, 0.9 + 0.1 * smooth(y / 4.4)) });
    for (const a of [-fw, AH + 0.2]) {
      if (plan.fin) finish.bay(hall, M, a, R, fw - AH - 0.2, H);
      else strip(hall.geo('wall', M), [a, 0, -R], [1, 0, 0], fw - AH - 0.2, [0, 0, 1], 0, 0.3, 0.04, dim(S, 0.74), dim(S, 0.92));
    }

    if (b.kind === 'wing') {
      // the passage into a room is painted the room's own color
      const ink = lin(w.color), len = r0 - R;
      tunnel(zone.geo('wall', M), { d0, d1: r0 + 0.035, col: (d, x, y) => dim(ink, (0.7 + 0.2 * Math.abs(2 * (d - R) / len - 1)) * (0.82 + 0.18 * smooth(y / 2.2))) });
      floorStrip(zone, b, R, r0, d => EDGE - 0.07 * Math.sin(Math.PI * (d - R) / len));
    } else if (b.kind === 'niche') {
      tunnel(hall.geo('wall', M), { d0, d1: R + 0.4, col: (d, x, y) => dim(S, 0.74 * vr(y)), every: 0.4 });
      archFill(hall.geo(finish.material, M), { d: R + 0.4, face: 1, uv: finish.uv, col: (x, y) => dim(S, 0.8 * vr(y) * (1 - 0.1 * smooth((Math.abs(x) - 0.8) / 0.6))) });
      finish.niche(hall, M, R + 0.4);
      floorStrip(hall, b, R, R + 0.4, () => EDGE - 0.1);
    } else if (b.kind === 'link') {
      passage(plan, b, hall, Z, M, floorStrip, surface);
    } else if (b.kind === 'rope') {
      // the next room: its passage runs back into the dark, behind a rope
      const deep = 3.4, fade = d => smooth((d - R) / deep);
      tunnel(hall.geo('wall', M), { d0, d1: R + deep, col: (d, x, y) => mix(dim(C.stone, 0.72 * vr(y)), mul(C.dark, 0.6), fade(d)) });
      archFill(hall.geo('flat', M), { d: R + deep, face: 1, col: () => mul(C.dark, 0.5) });
      floorStrip(hall, b, R, R + deep, d => EDGE * (1 - 0.82 * fade(d)));
      const rope = plan.revealRope ? Z('rope:barrier') : hall, zs = -(R - 0.5);
      for (const sx of [-1.15, 1.15]) {
        rope.geo('gloss', M).lathe([[0.15, 0], [0.15, 0.022], [0.12, 0.04], [0.036, 0.062], [0.022, 0.1], [0.022, 0.9], [0.04, 0.915], [0.047, 0.95], [0.03, 0.985], [0.001, 0.995]], 12, { x: sx, z: zs, c: mul(C.brass, GLOSS) });
        patchUnder(rope, at(b.psi, sx, 0, R - 0.5), 0.3, 0.7);
      }
      const pts = [];
      for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([-1.15 + 2.3 * t, 0.93 - 0.22 * (1 - (2 * t - 1) * (2 * t - 1)), zs]); }
      rope.geo('clay', M).tube(pts, 0.021, 7, mul(C.rope, CLAY));
    } else {
      // the way in: a longer passage, daylight in the doors at its far end
      const de = R + K.vest, t = d => (d - R) / K.vest;
      const entry = portal(plan.door);
      if (entry) {
        vestibule(hall, M, R, de, entry, floor, EDGE, b.psi);
        gates(hall, Z, M, de, entry);
      } else {
        tunnel(hall.geo('wall', M), { d0, d1: de, col: (d, x, y) => dim(C.trim, (0.74 + 0.22 * t(d) * t(d)) * (0.84 + 0.16 * smooth(y / 2.2))) });
        floorStrip(hall, b, R, de, d => EDGE - 0.08 * Math.sin(Math.PI * t(d)) + 0.1 * t(d) * t(d));
        doors(hall, Z, M, de, plan.door);
      }
      garden(Z('door:garden'), M, de);
      exterior(Z('exterior'), M, de, entry);
    }

    // the room's name on a board over its arch (a wing not added yet has none: nothing says it must be a wing)
    const name = w ? w.x.name : b.kind === 'rope' ? 'Coming soon' : b.link?.name;
    if (name) {
      const edge = w ? w.color : b.kind === 'link' ? INK : '#6d7486';
      const [u0, v0, u1, v1] = sheets.plaque.add(drawPlaque(name, edge, w?.font));
      const z = -(R - 0.05), o = 0.045, zb = -(R - 0.014);
      const sign = b.kind === 'rope' && plan.revealRope ? Z('rope:sign') : hall;
      sign.geo('plaque', M).quad([-pw / 2, py - ph / 2, z], [pw / 2, py - ph / 2, z], [pw / 2, py + ph / 2, z], [-pw / 2, py + ph / 2, z],
        { uv: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], c: dim(C.white, 0.97), face: [0, 0, 1] });
      sign.geo('flat', M).quad([-pw / 2 + o, py - ph / 2 - o, zb], [pw / 2 + o, py - ph / 2 - o, zb], [pw / 2 + o, py + ph / 2 - o, zb], [-pw / 2 + o, py + ph / 2 - o, zb], { c: C.navy, face: [0, 0, 1] });
    }
  }

  // a column in every corner
  const hS = H - 0.34;
  for (let m = 0; m < N; m++) {
    const th = (m + 0.5) * step, cx = -Math.sin(th) * (Rc - 0.1), cz = -Math.cos(th) * (Rc - 0.1), tc = Math.PI / 2 - th;
    hall.geo('flat').lathe([
      [[0.37, 0], [0.37, 0.3], [0.33, 0.32]],
      [[0.33, 0.32], [0.348, 0.37], [0.33, 0.42], [0.29, 0.46], [0.27, 0.5]],
      [[0.265, 0.5], [0.262, hS * 0.4], [0.24, hS]],
      [[0.24, hS], [0.266, hS + 0.03], [0.25, hS + 0.07], [0.3, hS + 0.2], [0.35, hS + 0.26]],
      [[0.36, hS + 0.26], [0.36, H]]
    ], 14, { x: cx, z: cz, a0: tc - 2.05, a1: tc + 2.05, c: (k, pt, a) => dim(T, (0.76 + 0.24 * Math.cos(a - tc)) * vr(pt[1])) });
  }

  // round the top of the wall: architrave, frieze, cornice; then the dome and its round skylight
  const kc = 1 / Math.cos(Math.PI / N), a0 = -Math.PI / 2 - step / 2, ring = { a0, a1: a0 + Math.PI * 2, sx: kc, sz: kc, flip: true };
  const shade = [0.76, 0.95, 0.82, 0.92, 0.74, 1];
  const plaster = plan.ceiling === 'plaster', night = plan.ceiling === 'night', gilt = plan.ceiling === 'gilt';
  const gold = lin('#e6b24f'), cornice = gilt ? gold : night ? lin('#7287aa') : T;
  hall.geo('flat').lathe([
    [[R, H], [R - 0.05, H]],
    [[R - 0.05, H], [R - 0.05, H + 0.2]],
    [[R - 0.05, H + 0.2], [R - 0.02, H + 0.2]],
    [[R - 0.02, H + 0.2], [R - 0.02, H + 0.48]],
    [[R - 0.02, H + 0.48], [R - 0.36, H + 0.5]],
    [[R - 0.36, H + 0.5], [R - 0.36, H + 0.58], [R - 0.44, H + 0.7], [R - 0.46, H + 0.8]]
  ], N, { ...ring, c: (k, pt, a, part) => dim(part === 3 || part === 5 ? cornice : T, shade[part] * (part === 5 ? 0.92 + 0.08 * k / 3 : 1)) });

  // downstairs the dome is shallow, and a lamp behind glass stands in for the skylight
  const Rb = R - 0.14, Ro = R * K.oculusK, rise = R * K.domeK * (plan.low ? 0.5 : 1), y0 = H + K.corniceH;
  const P = th => [Ro + (Rb - Ro) * Math.cos(th), y0 + rise * Math.sin(th)];
  const facet = r => 2 * r * Math.tan(Math.PI / N), slope = th => Math.hypot((Rb - Ro) * Math.sin(th), rise * Math.cos(th));
  const nc = Math.max(3, Math.round(facet(Rb) / 1.05));
  const rows = [0.09];
  for (let i = 0; i < 5; i++) { const th = rows[rows.length - 1], nx = th + facet(P(th)[0]) / nc / slope(th); if (nx > 1.34) break; rows.push(nx); }
  const th2 = rows[rows.length - 1], cof = [], cv = [];
  rows.forEach((th, i) => { cof.push(P(th)); cv.push(i); if (i < rows.length - 1) { cof.push(P((th + rows[i + 1]) / 2)); cv.push(i + 0.5); } });
  const top = [0, 0.3, 0.6, 0.85, 1].map(t => P(th2 + (Math.PI / 2 - th2) * t));
  // All finishes share the original profile. Plaster replaces the coffers with fine grain.
  const base = plaster ? lin('#f7d098') : night ? lin('#192a4b') : gilt ? lin('#b77a26') : C.warm;
  const crown = plaster ? lin('#ffead0') : night ? lin('#465e87') : gilt ? lin('#ffe5a4') : C.cool;
  hall.geo(plaster ? 'wall' : 'dome').lathe([[P(0), P(0.045), P(0.09)], cof, top], N, {
    ...ring,
    uv: (k, j, part) => plaster ? [j * nc, k * 0.5] : part === 1 ? [j * nc, cv[k]] : [0.04, 0.04],
    c: (k, pt, a, part) => {
      const t = clamp((pt[1] - y0) / rise, 0, 1);
      if (plan.low) return dim(base, ramp([[0, 0.7], [0.5, 0.78], [1, 0.9]], t));
      if (gilt && part === 1) return dim(gold, k % 2 ? 0.91 : 1.17);
      return dim(mix(base, crown, smooth(t)), ramp([[0, 1], [0.12, 0.9], [0.55, 0.92], [1, 1]], t));
    }
  });
  const yT = y0 + rise;
  hall.geo('flat').lathe([[Ro, yT], [Ro, yT + 0.12], [Ro - 0.06, yT + 0.12], [Ro - 0.06, yT + 0.4]], N, { ...ring, c: (k) => dim(cornice, [0.78, 0.86, 0.7, 0.98][k]) });
  const gl = hall.geo('glow'), rg = (Ro - 0.06) * kc, pane = (Ro - 0.06) / 1.5;
  for (let j = 0; j < N; j++) {
    const a = a0 + j * step, b = a + step, pa = [Math.cos(a) * rg, yT + 0.4, Math.sin(a) * rg], pb = [Math.cos(b) * rg, yT + 0.4, Math.sin(b) * rg];
    gl.tri([0, yT + 0.4, 0], pa, pb, { c: plan.low ? dim(lin('#ffd9a0'), 0.95) : C.white, uv: [[0.5, 0.5], [pa[0] / pane + 0.5, pa[2] / pane + 0.5], [pb[0] / pane + 0.5, pb[2] / pane + 0.5]], face: [0, -1, 0] });
  }

  // The floor is brightest under the skylight.
  const edge = [];
  for (let q = 0; q < N; q++) for (const lx of [fw, AH, 0, -AH]) edge.push(at(q * step, lx, 0, R));
  edge.push(edge[0]);
  const fs = [0, 0.18, 0.4, 0.62, 0.8, 0.92, 1], lightAt = f => (plan.low ? ramp([[0, 0.94], [0.4, 0.9], [0.8, 0.84], [1, EDGE]], f) : ramp([[0, 1.05], [0.4, 1], [0.8, 0.9], [1, EDGE]], f));
  hall.geo(floor.material).net(fs.map(f => edge.map(p => floor.vertex([p[0] * f, 0, p[2] * f], lightAt(f)))), { face: UP });

  // set into it: a band round the edge, a ring in the middle, and a star with one ray for every arch, each in its room's color
  const sh = hall.geo('shade'), y = 0.002;
  const pol = (r, a) => [-Math.sin(a) * r, y, -Math.cos(a) * r];
  for (let q = 0; q < N; q++) {
    const a = (q - 0.5) * step, b = (q + 0.5) * step, c = stain('#5b4a3a', 0.55);
    sh.quad(pol(0.80 * R * kc, a), pol(0.835 * R * kc, a), pol(0.835 * R * kc, b), pol(0.80 * R * kc, b), { c, face: UP });
  }
  for (let j = 0; j < 40; j++) {
    const a = j / 40 * Math.PI * 2, b = (j + 1) / 40 * Math.PI * 2, c = stain('#1c2a4a', 0.6);
    sh.quad(pol(0.128 * R, a), pol(0.158 * R, a), pol(0.158 * R, b), pol(0.128 * R, b), { c, face: UP });
  }
  for (const b of plan.bays) {
    const hex = b.wing ? b.wing.color : b.kind === 'rope' ? '#6d7486' : b.kind === 'entry' || b.kind === 'link' ? '#1c2a4a' : '#a89878';
    const k = b.wing ? 0.72 : 0.5, rw = 0.36 * R, wd = rw * Math.tan(Math.PI / N) * 0.5;
    const tip0 = pol(0.19 * R, b.psi), tip1 = pol(0.765 * R, b.psi), c = at(b.psi, 0, y, rw), L = at(b.psi, -wd, y, rw), Rr = at(b.psi, wd, y, rw);
    sh.tri(tip0, L, c, { c: stain(hex, k), face: UP }); sh.tri(L, tip1, c, { c: stain(hex, k), face: UP });
    sh.tri(tip0, c, Rr, { c: stain(hex, k, 0.86), face: UP }); sh.tri(c, tip1, Rr, { c: stain(hex, k, 0.86), face: UP });
  }
}

// Each wing owns a level approach. The great hall draws the other half of the passage,
// including both landings and all six risers if the wing is raised or lowered.
function passage(plan, b, hall, Z, M, floorStrip, surface) {
  const { R } = plan, { own, rise, to } = b.link, d0 = R - 0.035, d1 = R + own;
  const wing = plan.sub ? plan : b.link.area, color = wing.wall ? lin(wing.wall) : C.trim;
  const finish = hallFinish(wing.fin, color);
  const light = y => 0.8 * (0.84 + 0.16 * smooth(y / 2.2));
  const shade = d => EDGE - 0.08 * smooth((d - R) / own);
  // A half of its own to draw: it shows through this arch long before the hall past it does.
  const half = Z(`pass:${plan.sub ? plan.id + ':in' : to}`);
  half.link = wing;
  if (!rise || plan.sub) {
    finish.passage(half, M, d0, d1, light, plan.sub);
    floorStrip(half, b, R, d1, shade, wing);
    return;
  }
  const zone = half;
  zone.notwin = true;    // There is no single reflection plane along the flight.
  const n = 6, h = rise / n, run = K.stairRun, t = run / n;
  const start = R + K.stairLand, end = start + run;
  const lift = d => rise * clamp((d - start) / run, 0, 1);

  // Shear only the middle section. The decorated walls, panelling and vault
  // follow the handrails without rotating the cut at the end of either landing.
  for (const [a, b] of [[d0, start], [start, end], [end, d1]]) {
    const slope = (lift(b) - lift(a)) / (b - a);
    const transform = new Matrix4().makeShear(0, 0, 0, 0, 0, -slope).setPosition(0, lift(a) - slope * a, 0);
    finish.passage(zone, M.clone().multiply(transform), a, b, light, false, d1);
  }

  // Draw the walking surface in the wing's floor coordinates all the way
  // through the passage. A riser crosses the smooth eye path at its midpoint.
  const { material, vertex } = surface(wing);
  const floor = zone.geo('step:' + material), g = zone.geo('flat', M);
  const row = (d, y, k, offset = 0) => [-AH, -AH + 0.14, 0, AH - 0.14, AH].map(x =>
    vertex(at(b.psi, x, y, d), k * (Math.abs(x) === AH ? 0.85 : 1),
      offset ? at(b.psi, x, 0, d + offset) : undefined));
  const sign = Math.sign(rise), riserFace = at(b.psi, 0, 0, -sign);
  for (let i = 0; i <= n; i++) {
    const a = i ? start + t * (i - 0.5) : R, y = i * h;
    const d = i === n ? d1 : start + t * (i + 0.5);
    const left = i ? (sign > 0 ? 0.92 : 0.63) : shade(a);
    const right = i === n ? shade(d) : (sign > 0 ? 0.63 : 0.92);
    floor.net([row(a, y, left), row((a + d) / 2, y, shade((a + d) / 2) + 0.055), row(d, y, right)], { face: UP });
    if (i === n) break;
    const bottom = Math.min(y, y + h), top = bottom + Math.abs(h);
    const face = [0, 0, sign];
    floor.net([row(d, bottom, 0.57, -h), row(d, top - 0.028, 0.43)], { face: riserFace });
    const lip = -d + sign * 0.012;
    g.quad([-AH, top - 0.028, -d], [AH, top - 0.028, -d], [AH, top, lip], [-AH, top, lip], { c: dim(C.brass, 0.8), face });
    g.quad([-AH, top, lip], [AH, top, lip], [AH, top + 0.002, -d - sign * 0.032], [-AH, top + 0.002, -d - sign * 0.032], { c: dim(C.brass, 1.13), face: UP });
  }

  for (const s of [-1, 1]) {
    const face = [-s, 0, 0], x = s * (AH - 0.037);
    // The skirt drops below each tread, closing the gap at the inclined wall.
    const skirt = (d, y) => [x, lift(d) + y, -d];
    for (const [a, b] of [[R, start], [start, end], [end, d1]]) {
      const c = dim(finish.ink, 0.68), e = dim(finish.ink, 0.9);
      g.quad(skirt(a, -0.09), skirt(b, -0.09), skirt(b, 0.15), skirt(a, 0.15), { face, c: [c, c, e, e] });
      g.quad(skirt(a, 0.15), skirt(b, 0.15), [s * AH, lift(b) + 0.15, -b], [s * AH, lift(a) + 0.15, -a], { face: UP, c: e });
    }
    // The rail returns to the wall on each landing, supported by brass brackets.
    const brass = zone.geo('gloss', M), gold = mul(C.brass, GLOSS);
    const rail = (d, inset = 0.13, y = 0.92) => [s * (AH - inset), lift(d) + y, -d];
    const a = start - 0.43, b = end + 0.43;
    brass.tube([rail(a, 0), rail(a), rail(start), rail(end), rail(b), rail(b, 0)], 0.034, 9, gold);
    for (const d of [start - 0.12, (start + end) / 2, end + 0.12]) {
      brass.tube([rail(d, 0, 0.77), rail(d, 0.13, 0.8), rail(d)], 0.018, 7, gold);
      brass.ball(rail(d, 0.033, 0.77), 0.028, 0.062, 0.062, 8, 5, gold);
    }
  }
}

// a little shade on the floor under something standing on it
function patchUnder(zone, p, r, k) {
  const g = zone.geo('shade');
  for (let j = 0; j < 12; j++) {
    const a = j / 12 * Math.PI * 2, b = (j + 1) / 12 * Math.PI * 2;
    g.tri([p[0], 0.003, p[2]], [p[0] + Math.cos(a) * r, 0.003, p[2] + Math.sin(a) * r], [p[0] + Math.cos(b) * r, 0.003, p[2] + Math.sin(b) * r], { c: [gain(k), gain(1), gain(1)], face: UP });
  }
}

// Light and dark faces on the carved reliefs. The same work faces the hall and the steps.
function doorWork(g, z, side) {
  const face = [0, 0, side], p = (x, y, h = 0) => [x, y, z + h * side];
  const rect = (a, b, c, d, color, h = 0) => g.quad(p(a, b, h), p(c, b, h), p(c, d, h), p(a, d, h), { c: color, face });
  // A strip with a raised central ridge, used for the glazing bars and the rays of the fanlight.
  function bar(x, y, u, v, w, color, h = 0) {
    const len = Math.hypot(u - x, v - y), dx = (y - v) * w / len, dy = (u - x) * w / len;
    const crest = h + w * 0.62;
    for (const s of [-1, 1]) {
      const c = dim(color, s > 0 ? 1.18 : 0.73);
      g.quad(p(x + dx * s, y + dy * s, h), p(u + dx * s, v + dy * s, h), p(u, v, crest), p(x, y, crest), { c, face });
    }
  }
  // Inlaid jewel or flower. Each point is a separate facet meeting the raised central stone.
  function jewel(x, y, rx, ry, n, inset, colors, h) {
    const point = i => {
      const a = i * Math.PI / n, k = i % 2 ? inset : 1;
      return p(x + rx * k * Math.sin(a), y + ry * k * Math.cos(a), h);
    };
    for (let i = 0; i < 2 * n; i++) {
      g.tri(point(i), point(i + 1), p(x, y, h + Math.min(0.04, rx * 0.4)), { c: colors[i % colors.length], face });
    }
  }
  function rim(x, y, w, h, color) {
    g.frame(p(x, y), [1, 0, 0], UP, face, w, h,
      [[0, 0.001], [0.014, 0.026], [0.035, 0.026], [0.052, 0.001]], i => dim(color, [0.62, 1.26, 0.88][i]));
  }
  return { p, face, rect, bar, jewel, rim };
}

// The arch and fixed transom stay put. Each leaf, its glazing bars, relief and pulls turn together.
function doors(zone, Z, M, de, style) {
  const oak = style === 'oak', bronze = style === 'bronze', gilded = style === 'gilded', opal = style === 'opal';
  const fancy = gilded || opal, classic = !oak && !bronze && !fancy;
  const [, , , frameColor, trimColor] = DOORS.find(([id]) => id === style) || DOORS[0];
  const base = classic ? C.navy : lin(frameColor), trim = classic ? base : lin(trimColor);
  const panel = opal ? lin('#bbe5df') : gilded ? lin('#b66b29') : dim(base, 1.25);
  const facets = [1.25, 0.75, 1.04, 0.87].map(k => dim(trim, k));
  const pearl = ['#f7f6ff', '#75d7d2', '#79aad8', '#ddc7f5', '#9becda', '#fff6e8'].map(lin);
  const g = zone.geo('flat', M), hinge = AH - 0.1, half = 0.035;
  const outer = outline(0).filter(p => p[1] >= SP);
  for (const side of [1, -1]) {
    const z = -de + half * side;
    const arch = doorWork(g, z, side);
    arch.rect(-AH, 0, -hinge, SP, base);
    arch.rect(hinge, 0, AH, SP, base);
    arch.rect(-hinge, 2.56, hinge, 2.73, base);
    const arc = (r, h, c) => outer.map(([x, y]) => ({ p: arch.p(x * r / AH, SP + (y - SP) * r / AH, h), c }));
    g.net([arc(AH, 0, base), arc(AH - 0.09, 0, base)], { face: arch.face });
    if (!classic) {
      g.net([arc(AH - 0.016, 0.006, dim(trim, 0.65)), arc(AH - 0.045, 0.03, dim(trim, 1.3)),
        arc(AH - 0.074, 0.006, trim)], { face: arch.face });
      for (const s of [-1, 1]) arch.bar(s * (AH - 0.045), 0, s * (AH - 0.045), SP, 0.029, trim, 0.005);
      arch.rect(-hinge, 2.607, hinge, 2.68, trim, 0.01);
    }
    // A plain fan, a bronze sunrise, or a crown of gold with opal inlay.
    const rays = classic ? 4 : oak ? 6 : bronze ? 8 : 12;
    for (let i = 1; i < rays; i++) {
      const a = i * Math.PI / rays, dx = Math.cos(a), dy = Math.sin(a);
      const radial = (r, offset = 0) => [r * dx - offset * dy, SP + r * dy + offset * dx];
      arch.bar(...radial(classic ? 0.04 : 0.17), ...radial(AH - 0.06), classic ? 0.016 : 0.022, trim, 0.004);
      if (fancy && i % 2) {
        const tip = arch.p(...radial(1.27), 0.034), root = arch.p(...radial(0.48), 0.034);
        for (const s of [-1, 1]) {
          const edge = arch.p(...radial(0.99, s * 0.155), 0.034);
          g.tri(root, tip, edge, { face: arch.face, c: opal ? [pearl[1], pearl[0], pearl[s + 3]] : facets[s + 1] });
        }
      }
    }
    arch.bar(0, 2.72, 0, SP, 0.02, trim, 0.01);
    if (!classic) {
      arch.jewel(0, SP, 0.32, 0.32, 12, 0.72, facets, 0.035);
      arch.jewel(0, SP, 0.14, 0.14, 6, 0.98, opal ? pearl : [base, panel], 0.08);
    }

    for (const s of [-1, 1]) {
      const leaf = Z(s < 0 ? 'door:L' : 'door:R'), lg = leaf.geo('flat', M);
      const { rect, bar, jewel, rim, p } = doorWork(lg, z, side);
      const xa = s < 0 ? -hinge : 0.07, xb = s < 0 ? -0.07 : hinge, x = (xa + xb) / 2;
      const rail = (a, b, c, d) => rect(a, b, c, d, base);
      rail(s < 0 ? -0.07 : 0, 0, s < 0 ? 0 : 0.07, 2.56);
      // The panel and surround share edges, with no coplanar faces.
      const panelL = xa + 0.1, panelR = xb - 0.1, panelBottom = 0.14, panelTop = 0.84;
      rail(xa, 0, xb, panelBottom);
      rail(xa, panelTop, xb, 0.98);
      rail(xa, panelBottom, panelL, panelTop);
      rail(panelR, panelBottom, xb, panelTop);
      rect(panelL, panelBottom, panelR, panelTop, panel);
      const left = xa + 0.09, right = xb - 0.09;
      rail(xa, 0.98, left, 2.44);
      rail(right, 0.98, xb, 2.44);
      rail(xa, 2.44, xb, 2.56);
      if (classic) {
        rail(x - 0.016, 0.98, x + 0.016, 2.44);
        rail(left, 1.7, x - 0.016, 1.732);
        rail(x + 0.016, 1.7, right, 1.732);
      } else {
        rim(x, 0.49, panelR - panelL, 0.7, trim);
        rim(x, 1.71, right - left, 1.46, trim);
        bar(s * 0.034, 0.03, s * 0.034, 2.53, 0.021, trim, 0.004);
        if (oak) {
          // Twin recessed carvings and three narrow lights per leaf.
          for (const sign of [-1, 1]) {
            const u = x + sign * 0.25;
            rim(u, 0.49, 0.31, 0.51, base);
            jewel(u, 0.49, 0.115, 0.214, 4, 0.63, facets, 0.01);
            bar(x + sign * 0.175, 0.98, x + sign * 0.175, 2.44, 0.025, base);
          }
          bar(left, 2.12, right, 2.12, 0.024, base, 0.018);
        } else if (bronze) {
          // A lozenge grille in patinated bronze, with rivets round the hammered panel.
          for (const sign of [-1, 1]) {
            for (const y of [0.98, 2.44]) bar(x, y, x + sign * 0.525, 1.71, 0.034, trim, 0.004);
            for (const y of [0.226, 0.754]) jewel(x + sign * 0.42, y, 0.048, 0.048, 4, 0.92, facets, 0.005);
          }
          jewel(x, 0.49, 0.36, 0.29, 8, 0.53, facets, 0.01);
          bar(x, 0.98, x, 2.44, 0.017, base, 0.03);
        } else {
          // Gold sunbursts or cut opal stars, with open glass between their rays.
          const n = opal ? 8 : 12;
          for (let i = 0; i < n; i++) {
            const a = 2 * Math.PI * i / n, dx = Math.cos(a), dy = Math.sin(a);
            const r = Math.min((right - x) / Math.abs(dx), 0.73 / Math.abs(dy));
            bar(x + dx * 0.12, 1.71 + dy * 0.12, x + dx * r, 1.71 + dy * r, 0.022, trim, 0.005);
          }
          jewel(x, 1.71, 0.4, 0.58, n, 0.43, facets, 0.026);
          jewel(x, 1.71, 0.162, opal ? 0.276 : 0.18, opal ? 4 : 8, 0.86, opal ? pearl : [base, panel], 0.07);
          jewel(x, 0.49, 0.445, 0.332, 8, 0.51, facets, 0.01);
          jewel(x, 0.49, 0.17, 0.14, 4, 0.76, opal ? pearl : [base, panel], 0.055);
          for (const y of [0.046, 2.508]) rect(xa, y - 0.019, xb, y + 0.019, trim, 0.01);
        }
      }
      const handle = s * 0.109;
      leaf.geo('gloss', M).tube([p(handle, 1.02), p(handle, 1.05, 0.075), p(handle, 1.33, 0.075), p(handle, 1.36)],
        classic ? 0.014 : 0.023, 8, mul(bronze ? trim : C.brass, GLOSS));
      // Solid returns at the meeting edge and around the glass are visible as the doors open.
      if (side === 1) {
        const edge = (a, b, c, d, face) => lg.quad(p(a, b), p(c, d), p(c, d, -2 * half), p(a, b, -2 * half), { c: dim(base, 0.75), face });
        edge(0, 0, 0, 2.56, [-s, 0, 0]);
        edge(left, 0.98, left, 2.44, [1, 0, 0]);
        edge(right, 0.98, right, 2.44, [-1, 0, 0]);
        edge(left, 0.98, right, 0.98, UP);
        edge(left, 2.44, right, 2.44, [0, -1, 0]);
      }
    }
  }
}

// Three openings larger than the standard fanlight. The masonry and tracery stay fixed.
// Each leaf carries its own panel work, grille and handle, on both faces.
function gates(zone, Z, M, de, entry) {
  const { style, w, hinge, arc, spring, top, gothic, imperial } = entry;
  const [, , , stone, accent] = DOORS.find(([id]) => id === style);
  const g = zone.geo('flat', M), base = lin(stone), trim = lin(accent);
  const gold = lin('#d7aa52'), metal = lin(gothic ? '#3c3436' : imperial ? stone : '#405854');
  const high = imperial ? 4.25 : spring - 0.14;
  const facets = [0.72, 1.19, 0.95, 1.33].map(k => dim(gold, k));
  for (const side of [1, -1]) {
    const z = -de + 0.035 * side, a = doorWork(g, z, side);
    const block = (x, y, width, height, d, c) => g.box([x - width / 2, y, -de - (side < 0 ? d : 0)],
      [x + width / 2, y + height, -de + (side > 0 ? d : 0)], n => dim(c, n[1] ? 0.74 + n[1] * 0.32 : n[0] ? 0.77 : 1));
    const ring = (off, h, c) => arc(off).map(([x, y]) => ({ p: a.p(x, y, h), c }));
    const band = (off, d, width, color) => g.net([
      ring(off, d, dim(color, 0.67)), ring(off + width * 0.33, d + 0.05, dim(color, 1.12)),
      ring(off + width * 0.77, d + 0.05, color), ring(off + width, d, dim(color, 0.68))
    ], { face: a.face });
    const trace = (cx, cy, rx, ry, color, thick, depth) => {
      const pt = i => [cx + rx * Math.sin(i * Math.PI / 12), cy + ry * Math.cos(i * Math.PI / 12)];
      for (let i = 0; i < 24; i++) a.bar(...pt(i), ...pt(i + 1), thick, color, depth);
    };
    a.rect(-hinge, high, hinge, high + 0.14, metal);
    a.rect(-hinge, high + 0.04, hinge, high + 0.09, gold, 0.008);
    for (const s of [-1, 1]) {
      a.rect(s * hinge, 0, s * w, spring, metal);
      const x = s * (w + 0.36);
      if (imperial) {
        block(x, 0, 0.61, top, 0.23, base);
        for (let i = -2; i <= 2; i++) block(x + i * 0.1, 0.48, 0.025, top - 0.86, 0.25, i % 2 ? dim(trim, 0.76) : trim);
        for (const y of [0, top - 0.34]) block(x, y, 0.74, 0.34, 0.31, base);
        for (const y of [0.32, top - 0.39, top - 0.12]) block(x, y, 0.71, 0.06, 0.33, trim);
      } else {
        // Clustered shafts follow each Gothic rib. Roman columns end in a broad impost.
        const n = gothic ? 3 : 1;
        for (let i = 0; i < n; i++) {
          const r = gothic ? 0.084 : 0.22, px = gothic ? s * (w + 0.1 + i * 0.18) : x;
          const shaft = gothic ? dim(trim, 0.92 + 0.07 * i) : base;
          g.lathe([[r * 1.3, 0.24], [r * 1.32, 0.31], [r, 0.39], [r * 0.9, spring - 0.33],
            [r * 1.1, spring - 0.29], [r, spring - 0.24], [r * 1.3, spring - 0.13]], 14,
            { x: px, z: a.p(0, 0, 0.12)[2], c: (k, pt, t) => dim(shaft, (0.84 + 0.23 * Math.sin(t * side + 0.54)) * (k === 4 ? 0.84 : 1)) });
        }
        for (const y of [0, spring - 0.14]) block(x, y, 0.72, y ? 0.14 : 0.25, 0.44, gothic ? trim : base);
        block(x, spring - 0.16, 0.74, 0.038, 0.45, gothic ? base : trim);
      }
    }
    if (imperial) {
      block(0, top, w * 2 + 1.48, 0.43, 0.27, base);
      for (const y of [top, top + 0.33]) block(0, y, w * 2 + 1.5, 0.07, 0.35, trim);
      for (let i = -8; i <= 8; i++) a.jewel(i * 0.32, top + 0.2, 0.078, 0.078, 4, 0.57, facets, 0.25);
      for (let i = -7; i <= 7; i++) {
        const x = i * 0.27, y = high + 0.28 + 0.4 * (1 - (x / hinge) ** 2);
        a.bar(x, high + 0.13, x, y, 0.024, metal);
        a.jewel(x, y, 0.07, 0.15, 4, 0.48, facets, 0.02);
      }
      trace(0, high + 0.49, 0.45, 0.45, gold, 0.035, 0.04);
      a.jewel(0, high + 0.49, 0.42, 0.42, 12, 0.58, facets, 0.06);
      a.jewel(0, high + 0.49, 0.19, 0.19, 8, 0.93, [base, dim(base, 1.35)], 0.11);
    } else if (gothic) {
      for (let i = 0; i < 3; i++) band(i * 0.18, 0.08, 0.18, i === 1 ? dim(trim, 0.76) : trim);
      band(-0.1, 0, 0.1, metal);
      // A stained-glass rose with eight lobes above two pointed lights.
      const y = spring + 1.02;
      trace(0, y, 0.87, 0.87, metal, 0.06, 0.012);
      trace(0, y, 0.79, 0.79, gold, 0.017, 0.04);
      for (let i = 0; i < 8; i++) {
        const u = 2 * Math.PI * i / 8;
        const x = 0.55 * Math.cos(u), h = y + 0.55 * Math.sin(u);
        trace(x, h, 0.21, 0.21, metal, 0.024, 0.01);
        a.jewel(x, h, 0.19, 0.19, 6, 0.82, (i % 2 ? ['#437eac', '#71b8c5'] : ['#843348', '#c9615c']).map(lin), 0.015);
      }
      a.jewel(0, y, 0.36, 0.36, 8, 0.6, facets, 0.03);
      for (const s of [-1, 1]) {
        a.bar(s * 0.47, spring, s * 1.16, spring + 0.78, 0.055, metal);
        a.bar(s * 1.16, spring + 0.78, s * 1.52, spring, 0.055, metal);
      }
    } else {
      band(-0.1, 0, 0.1, metal);
      const inner = arc(0), outer = arc(0.43);
      for (let i = 0; i < inner.length - 1; i++) {
        const p = j => a.p(...inner[j], 0.12), q = j => a.p(...outer[j], 0.12);
        g.quad(p(i), p(i + 1), q(i + 1), q(i), { face: a.face, c: dim(base, i % 2 ? 1 : 0.94) });
        a.bar(...inner[i], ...outer[i], 0.009, trim, 0.125);
        if (i % 2 === 0) a.bar(0, spring, ...inner[i], 0.035, metal);
      }
      band(0.41, 0.1, 0.12, base);
      band(0.02, 0.12, 0.09, base);
      band(-0.68, 0.01, 0.075, gold);
      block(0, top - 0.02, 0.39, 0.61, 0.27, base);
      a.jewel(0, top + 0.25, 0.17, 0.17, 8, 0.7, facets, 0.25);
      a.jewel(0, spring, 0.46, 0.46, 16, 0.8, facets, 0.044);
    }
    for (const s of [-1, 1]) {
      const leaf = Z(s < 0 ? 'door:L' : 'door:R'), lg = leaf.geo('flat', M);
      const { p, bar, rect, rim, jewel } = doorWork(lg, z, side);
      const X = s * hinge / 2, l = X - hinge / 2 + 0.14, r = X + hinge / 2 - 0.14;
      const low = imperial ? 0.68 : gothic ? 1.05 : 1.24;
      rect(X - hinge / 2, 0, X + hinge / 2, low, metal);
      rect(X - hinge / 2, low, l, high, metal);
      rect(r, low, X + hinge / 2, high, metal);
      rect(l, high - 0.14, r, high, metal);
      rim(X, (high + low - 0.14) / 2, r - l, high - low - 0.14, gold);
      const count = imperial ? 3 : 2, step = (r - l) / count;
      for (let i = 0; i < count; i++) {
        const x = l + step * (i + 0.5);
        rim(x, low / 2, step - 0.14, low - 0.32, gold);
        jewel(x, low / 2, 0.17, imperial ? 0.14 : 0.28, gothic ? 4 : 8, 0.63, facets, 0.01);
      }
      if (gothic) {
        for (let i = 0; i < 3; i++) {
          const x = l + (i + 0.5) * (r - l) / 3, dx = (r - l) / 6;
          for (const d of [-dx, dx]) {
            bar(x + d, high - 0.64, x, high - 0.12, 0.03, trim, 0.01);
            if (d > 0 && i < 2) bar(x + d, low, x + d, high - 0.64, 0.034, trim, 0.01);
          }
          jewel(x, high - 0.67, 0.135, 0.26, 4, 0.66, [lin('#297489'), lin('#63b1ba')], 0.015);
          bar(x, low, x, high - 0.43, 0.012, gold);
        }
      } else if (imperial) {
        for (let i = 1; i < 8; i++) {
          const x = lerp(l, r, i / 8), h = high - 0.52 + (i % 2) * 0.12;
          bar(x, low, x, h, 0.033, metal);
          bar(x, low, x, h, 0.012, gold, 0.021);
          jewel(x, h, 0.096, 0.21, 4, 0.44, facets, 0.03);
          for (const y of [low + 0.29, high - 0.93]) jewel(x, y, 0.064, 0.072, 6, 0.89, facets, 0.034);
        }
        for (const y of [low + 0.29, high - 0.93]) bar(l, y, r, y, 0.036, gold, 0.008);
        for (const sign of [-1, 1]) {
          const pt = t => [X + sign * (0.4 + (0.4 - t * 0.33) * Math.cos(t * 8 + Math.PI)), 2.14 + (0.85 - t * 0.68) * Math.sin(t * 8 + Math.PI)];
          for (let j = 0; j < 24; j++) bar(...pt(j / 24), ...pt((j + 1) / 24), 0.026, gold, 0.047);
        }
        jewel(X, 2.14, 0.24, 0.39, 8, 0.5, facets, 0.08);
      } else {
        for (let i = 1; i < 4; i++) {
          const x = lerp(l, r, i / 4), y = lerp(low, high - 0.14, i / 4);
          bar(x, low, x, high - 0.14, 0.03, metal);
          bar(l, y, r, y, 0.031, metal);
          for (let j = 1; j < 4; j++) jewel(x, lerp(low, high - 0.14, j / 4), 0.06, 0.06, 4, 0.72, facets, 0.025);
        }
      }
      const handle = s * 0.085;
      leaf.geo('gloss', M).tube([p(handle, 1.08), p(handle, 1.14, 0.1), p(handle, 1.64, 0.1), p(handle, 1.7)], 0.027, 8, mul(gold, GLOSS));
      if (side === 1) for (const [x, y1, y2, normal] of [[0, 0, high, -s], [l, low, high - 0.14, 1], [r, low, high - 0.14, -1]]) {
        lg.quad(p(x, y1), p(x, y2), p(x, y2, -0.07), p(x, y1, -0.07), { c: dim(metal, 0.73), face: [normal, 0, 0] });
      }
    }
  }
}
