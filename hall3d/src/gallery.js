// One room: a long gallery in its exhibit's own color. Pictures hang down both walls, the exhibit's cover picture on the end wall.
// Everything is placed from the plan (plan.js), so a room is exactly as long as its pictures need.
import * as THREE from 'three';
import { K, MOULD, rightOf } from './plan.js';
import { lin, mul, mix, ramp, smooth, clamp } from './geo.js';
import { dim, gain, stain, C, AH, TILE, SLAB, floorSurface, UP, CLAY, GLOSS, bayM, span, archWall, archivolt, strip, patch } from './kit.js';
import { WALL_FINISH, drawLabel, drawTitle } from './tex.js';
import { lightRoom, dramaticWash, pictureSpots } from './lighting.js';
import { addPiece, addRug, placeAt, rugSize } from './decor3d.js';

const COVE = 0.8, LIP = 0.05;                      // how far the ceiling's curve reaches in from a wall; the little rail under it
const ROOF = { hw: 1.1, end: 1.5, up: 0.2 };       // the roof light: half its width, how far it stops short of each end wall, how deep it is set
const SKIRT = lin('#3b2a1c');
export const LABEL = { w: 0.40, h: 0.40 * 128 / 384, y: 1.22, gap: 0.14 };
export const TITLE_H = K.titleW * 480 / 640;

const strips = (hexes, ks, boost) => hexes.map((h, i) => mul(lin(h), ks[i] * boost));
// The four frames, plainest first (by the number of stars). `profile` is the moulding's shape from the picture outwards
// ([how far out, how far off the wall]); `cols` paints each strip of it.
export const FRAME = [
  {
    bucket: 'clay',
    profile: [[0, .012], [0, .03], [.012, .034], [.048, .034], [.06, .028], [.06, 0]],
    cols: strips(['#2b241f', '#2b241f', '#2b241f', '#2b241f', '#2b241f'], [0.7, 1.2, 1, 0.9, 0.6], CLAY)
  },
  {
    bucket: 'clay',
    profile: [[0, .012], [0, .026], [.014, .04], [.036, .046], [.07, .04], [.084, .03], [.092, .022], [.092, 0]],
    cols: strips(['#5a3a20', '#7d5230', '#6b4426', '#7d5230', '#6b4426', '#5a3a20', '#5a3a20'], [0.6, 1.12, 1, 1.05, 0.92, 0.8, 0.6], CLAY)
  },
  {
    bucket: 'gloss',
    profile: [[0, .012], [0, .024], [.012, .034], [.03, .03], [.045, .05], [.075, .058], [.095, .046], [.105, .03], [.105, 0]],
    cols: strips(['#aeb3bb', '#e3e5e8', '#aeb3bb', '#c9ccd2', '#e3e5e8', '#c9ccd2', '#aeb3bb', '#aeb3bb'], [0.6, 1.1, 0.8, 1, 1.08, 0.95, 0.85, 0.6], GLOSS)
  },
  {
    bucket: 'gloss',
    profile: [[0, .012], [0, .03], [.016, .044], [.034, .038], [.05, .066], [.082, .078], [.104, .066], [.118, .046], [.128, .03], [.128, 0]],
    cols: strips(['#b8872a', '#f0c95a', '#b8872a', '#d9a938', '#f0c95a', '#d9a938', '#d9a938', '#b8872a', '#b8872a'], [0.6, 1.1, 0.78, 1, 1.1, 1, 0.9, 0.8, 0.6], GLOSS)
  }
];

// A soft-edged patch of light or shade on a wall, round a rectangle (worked in the picture's own frame: x right, y up, z off the wall).
// It spreads `grow` = [left, bottom, right, top] beyond `rect` = [left, bottom, right, top], with round corners, through
// `rings` = [[how far out 0..1, strength 0..1], ...]. col(strength, height 0..1) -> the color there.
export function spread(g, lift, rect, grow, rings, col, m = 5) {
  const [l, b, r, t] = rect, [gl, gb, gr, gt] = grow;
  const corners = [[r, t, gr, gt], [l, t, gl, gt], [l, b, gl, gb], [r, b, gr, gb]];      // anticlockwise from the top right
  const rows = rings.map(([f, s]) => {
    const row = [];
    corners.forEach(([cx, cy, gx, gy], q) => {
      for (let i = 0; i <= m; i++) {
        const a = (q + i / m) * Math.PI / 2;
        const x = cx + Math.cos(a) * f * gx, y = cy + Math.sin(a) * f * gy;
        row.push({ p: [x, y, lift], c: col(s, clamp((y - b) / (t - b), 0, 1)) });
      }
    });
    row.push(row[0]);
    return row;
  });
  g.net(rows, { face: [0, 0, 1] });
}

// the frame of flat ceiling between an outer and an inner rectangle ([x0, d0, x1, d1] each) at height y
function ceilRing(g, y, A, B, cA, cB) {
  const P = (x, d) => [x, y, -d], face = [0, -1, 0], c = [cA, cA, cB, cB];
  const quad = (...points) => g.quad(...points, { c, face, uv: points.map(([x, , z]) => [x / TILE, -z / TILE]) });
  quad(P(A[0], A[1]), P(A[2], A[1]), P(B[2], B[1]), P(B[0], B[1]));
  quad(P(A[2], A[1]), P(A[2], A[3]), P(B[2], B[3]), P(B[2], B[1]));
  quad(P(A[2], A[3]), P(A[0], A[3]), P(B[0], B[3]), P(B[2], B[3]));
  quad(P(A[0], A[3]), P(A[0], A[1]), P(B[0], B[1]), P(B[0], B[3]));
}

// Repeating coffers fit around all four sides of the skylight. Each section fills its own span exactly.
function cofferPanels(g, y, A, B, color) {
  const P = (x, d) => [x, y, -d], face = [0, -1, 0];
  const [x0, d0, x1, d1] = A, [a, b, c, d] = B;
  for (const [left, near, right, far] of [[x0, d0, a, d1], [c, d0, x1, d1], [a, d0, c, b], [a, d, c, d1]]) {
    const cols = Math.max(1, Math.round((right - left) / 0.72)), rows = Math.max(1, Math.round((far - near) / 0.72));
    g.quad(P(left, near), P(right, near), P(right, far), P(left, far),
      { c: color, face, uv: [[0, 0], [cols, 0], [cols, rows], [0, rows]] });
  }
}

// Walnut mouldings enclose the pictures in tall bays. Split the space between
// frames after reserving room for the caption, which always sits on the viewer's right.
function boiserie(g, [o, U, len, face], w, side) {
  const cuts = [0];
  if (side !== 'E') {
    const spans = w.items.filter(it => it.wall === side).map(it => {
      const caption = it.d ? LABEL.gap + LABEL.w : 0;
      return [it.along - it.ow / 2 - (side === 'R' ? caption : 0), it.along + it.ow / 2 + (side === 'L' ? caption : 0)];
    });
    if (side === 'R') spans.push([w.title.along - w.title.w / 2, w.title.along + w.title.w / 2]);
    spans.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < spans.length; i++) cuts.push((spans[i - 1][1] + spans[i][0]) / 2);
  }
  cuts.push(len);
  const profile = [[0, 0], [0.016, 0.016], [0.026, 0.018], [0.035, 0.011], [0.052, 0.028], [0.08, 0.028], [0.096, 0]];
  const colors = ['#391d13', '#b97443', '#4b2415', '#96512c', '#63321e', '#361d14'].map(lin);
  for (let i = 1; i < cuts.length; i++) {
    const u = (cuts[i - 1] + cuts[i]) / 2, width = cuts[i] - cuts[i - 1] - 0.32;
    const panel = (lo, hi) => g.frame([o[0] + u * U[0], (lo + hi) / 2, o[2] + u * U[2]], U, UP, face, width, hi - lo, profile, j => colors[j]);
    panel(0.29, 0.38);
    panel(0.59, K.rail - 0.22);
  }
}

export function buildWing(plan, w, zone, ctx) {
  const { r0 } = plan, { r1, L, hw, psi } = w, M = bayM(psi);
  const finish = WALL_FINISH[w.fin], surface = finish ? w.fin : 'wall';
  const ink = lin(finish?.color || w.color);
  const uv = (u, y) => finish ? [u / finish.w, y / finish.h] : [u / TILE, y / TILE];
  const tone = finish && surface !== 'marble' ? 1.1 : 1;
  const vr = y => ramp([[0, 0.52], [0.5, 0.7], [1.4, 0.93], [2.2, 1], [3.6, 0.96], [K.rail, 0.84]], y);
  const cr = (u, len) => 1 - 0.16 * smooth(1 - Math.min(u, len - u) / 0.9);
  const wash = w.fin === 'limewash';
  const ys = wash ? span(0, K.rail, 0.24) : [0, 0.5, 1.4, 2.2, 3.6, K.rail];
  // the four walls, as [where it starts, the way it runs, how long, which way it faces]
  const WALL = {
    L: [[-hw, 0, -r0], [0, 0, -1], L, [1, 0, 0]],
    R: [[hw, 0, -r0], [0, 0, -1], L, [-1, 0, 0]],
    E: [[-hw, 0, -r1], [1, 0, 0], 2 * hw, [0, 0, 1]],
    D: [[-hw, 0, -r0], [1, 0, 0], 2 * hw, [0, 0, -1]]       // the one with the doorway in it
  };

  for (const k of ['L', 'R', 'E']) {
    const [o, U, len, face] = WALL[k];
    const color = (u, v) => {
      const light = vr(v) * cr(u, len);
      if (!wash) return dim(ink, light * tone);
      const cloud = 0.5 + 0.22 * Math.sin(u * 2.8 + Math.sin(v * 3.7))
        + 0.18 * Math.sin(v * 5.1 - u * 1.2) + 0.09 * Math.sin(u * 7.7 + v * 8.3);
      return dim(mix(ink, C.trim, cloud * 0.16), light * (0.87 + cloud * 0.19));
    };
    zone.geo(surface, M).grid(o, U, UP, span(0, len, wash ? 0.24 : 1.0), ys,
      (u, v) => ({ c: color(u, v), uv: uv(u, v) }), face);
  }
  archWall(zone.geo(surface, M), { d: r0, uv, x0: -hw, x1: hw, y1: K.rail, face: -1, col: (x, y) => dim(ink, vr(y) * cr(x + hw, 2 * hw) * 0.94 * tone) });
  archivolt(zone.geo('wall', M), { d: r0, w: 0.2, proud: 0.035, face: -1, col: (x, y) => dim(C.trim, 0.8 + 0.1 * smooth(y / 4.4)) });

  // a dark skirting round the foot of the walls
  const sk = (o, U, len, Nn) => strip(zone.geo('flat', M), o, U, len, Nn, 0, 0.14, 0.02, dim(SKIRT, 0.9), dim(SKIRT, 1.25));
  for (const k of ['L', 'R', 'E']) sk(WALL[k][0], WALL[k][1], WALL[k][2], WALL[k][3]);
  sk([-hw, 0, -r0], [1, 0, 0], hw - AH - 0.2, [0, 0, -1]);
  sk([AH + 0.2, 0, -r0], [1, 0, 0], hw - AH - 0.2, [0, 0, -1]);
  // Raised or patterned finishes go over the base plaster.
  if (finish) {
    const g = zone.geo('flat', M), gold = lin('#c59b58'), gleam = lin('#f3d595');
    for (const k of ['L', 'R', 'E']) {
      const [o, U, len, face] = WALL[k];
      if (surface === 'walnut') boiserie(g, WALL[k], w, k);
      strip(g, o, U, len, face, K.rail - 0.065, K.rail - 0.035, 0.025, gold, gleam);
      strip(g, o, U, len, face, 0.14, 0.16, 0.02, dim(gold, 0.8), gold);
    }
  } else if (w.fin === 'panel') {
    const PAN = lin('#e6d8b8'), top = K.dado;
    for (const k of ['L', 'R', 'E']) {
      const [o, U, len, Nn] = WALL[k], g = zone.geo('flat', M);
      strip(g, o, U, len, Nn, 0.14, top, 0.012, dim(PAN, 0.72), dim(PAN, 0.86));
      strip(g, o, U, len, Nn, top, top + 0.05, 0.03, dim(PAN, 0.8), dim(PAN, 0.98));
      const n = Math.max(1, Math.round(len / 0.95)), pw = len / n;
      for (let i = 0; i < n; i++) strip(g, [o[0] + U[0] * (i * pw + 0.09), 0, o[2] + U[2] * (i * pw + 0.09)], U, pw - 0.18, Nn, 0.25, top - 0.1, 0.024, dim(PAN, 0.8), dim(PAN, 0.95));
    }
  } else if (w.fin === 'stripe') {
    const c = [0.74, 0.74, 0.74], SW = 0.16;
    for (const k of ['L', 'R', 'E']) {
      const [o, U, len, Nn] = WALL[k], g = zone.geo('shade', M), n = Math.max(1, Math.round(len / (SW * 2))), pw = len / n;
      for (let i = 0; i < n; i++) {
        const u0 = i * pw + pw * 0.25, u1 = u0 + pw * 0.5, P = (u, y) => [o[0] + U[0] * u + Nn[0] * 0.003, y, o[2] + U[2] * u + Nn[2] * 0.003];
        g.quad(P(u0, 0.14), P(u1, 0.14), P(u1, K.rail), P(u0, K.rail), { c, face: Nn });
      }
    }
  } else if (w.fin === 'tile') {
    const bottom = 0.14, top = K.dado, rows = 4, rowH = (top - bottom) / rows, joint = 0.011;
    const grout = dim(mix(ink, C.trim, 0.38), 0.78);
    for (const k of ['L', 'R', 'E']) {
      const [o, U, len, face] = WALL[k];
      const tile = zone.geo('gloss', M);
      strip(zone.geo('flat', M), o, U, len, face, bottom, top, 0.005, grout, grout);
      const columns = Math.max(1, Math.round(len / 0.32)), width = len / columns;
      const point = (u, y) => [o[0] + U[0] * u + face[0] * 0.012, y, o[2] + U[2] * u + face[2] * 0.012];
      for (let row = 0; row < rows; row++) {
        const y0 = bottom + row * rowH + joint, y1 = y0 + rowH - 2 * joint;
        for (let col = 0; col < columns; col++) {
          const u0 = col * width + joint, u1 = u0 + width - 2 * joint;
          const shade = 0.85 + 0.08 * Math.sin(col * 2.7 + row * 3.1), base = dim(ink, shade);
          const edge = mix(base, C.trim, 0.2);
          tile.quad(point(u0, y0), point(u1, y0), point(u1, y1), point(u0, y1),
            { c: [base, base, edge, edge].map(c => mul(c, GLOSS)), face });
        }
      }
      strip(tile, o, U, len, face, top, top + 0.04, 0.022, mul(dim(ink, 0.74), GLOSS), mul(mix(ink, C.trim, 0.28), GLOSS));
    }
  }

  // Over the walls, the ceiling curves in above the original cornice.
  const roof = w.ceiling === 'plaster' ? lin('#ffe6b7') : w.ceiling === 'night' ? lin('#293d63') : C.trim;
  const prof = [[0, K.rail, 0.55], [LIP, K.rail, 0.55], [LIP, K.rail, 0.93], [LIP, K.rail + 0.1, 0.96]];
  for (let i = 0; i <= 7; i++) {
    const a = i / 7 * Math.PI / 2;
    prof.push([LIP + COVE * (1 - Math.cos(a)), K.rail + 0.1 + (K.galH - K.rail - 0.1) * Math.sin(a), 0.9 + 0.06 * Math.sin(a * 2) - 0.06 * smooth(i / 7)]);
  }
  for (const k of ['L', 'R', 'E', 'D']) {
    const [o, U, len, Nn] = WALL[k];
    const rows = prof.map(([f, y, s]) => [f, len - f].map(u => ({
      p: [o[0] + U[0] * u + Nn[0] * f, y, o[2] + U[2] * u + Nn[2] * f],
      c: dim(y > K.rail ? roof : C.trim, s)
    })));
    zone.geo('flat', M).net(rows, { face: [0, -1, 0] });
  }
  // the flat of the ceiling, and the long roof light set into it
  const inset = LIP + COVE, A = [-(hw - inset), r0 + inset, hw - inset, r1 - inset], B = [-ROOF.hw, r0 + ROOF.end, ROOF.hw, r1 - ROOF.end];
  const yc = K.galH, yg = K.galH + ROOF.up;
  ceilRing(zone.geo(w.ceiling === 'plaster' ? 'wall' : 'flat', M), yc, A, B, dim(roof, 0.84), dim(roof, 0.97));
  if (w.ceiling === 'gilt') {
    cofferPanels(zone.geo('dome', M), yc - 0.008, A, B, lin('#e7d8af'));
    const border = B.map((v, i) => v + (i < 2 ? -0.045 : 0.045));
    const gold = lin('#c6a05a');
    ceilRing(zone.geo('flat', M), yc - 0.016, border, B, dim(gold, 0.82), dim(gold, 1.03));
  }
  {
    const g = zone.geo('flat', M), c = [dim(C.warm, 0.9), dim(C.warm, 0.9), dim(C.warm, 1), dim(C.warm, 1)];
    const P = (x, d, y) => [x, y, -d];
    g.quad(P(B[0], B[1], yc), P(B[0], B[3], yc), P(B[0], B[3], yg), P(B[0], B[1], yg), { c, face: [1, 0, 0] });
    g.quad(P(B[2], B[1], yc), P(B[2], B[3], yc), P(B[2], B[3], yg), P(B[2], B[1], yg), { c, face: [-1, 0, 0] });
    g.quad(P(B[0], B[1], yc), P(B[2], B[1], yc), P(B[2], B[1], yg), P(B[0], B[1], yg), { c, face: [0, 0, -1] });
    g.quad(P(B[0], B[3], yc), P(B[2], B[3], yc), P(B[2], B[3], yg), P(B[0], B[3], yg), { c, face: [0, 0, 1] });
    const n = Math.max(2, Math.round((B[3] - B[1]) / ROOF.hw));
    zone.geo('glow', M).quad(P(B[0], B[1], yg), P(B[2], B[1], yg), P(B[2], B[3], yg), P(B[0], B[3], yg), { uv: [[0, 0], [2, 0], [2, n], [0, n]], c: C.white, face: [0, -1, 0] });
  }

  // the floor: oak laid in a herringbone, brightest under the roof light
  const fl = x => ramp([[0, 1], [1.4, 0.97], [1.9, 0.9], [hw, 0.74]], Math.abs(x));
  const fe = d => 1 - 0.2 * smooth(1 - Math.min(d - r0, r1 - d) / 1.0);
  const xs = [-hw, -1.9, -AH, 0, AH, 1.9, hw];
  if (w.floor === 'stone') {
    zone.geo('stone', M).net(span(r0, r1, 1.2).map(d => xs.map(x => ({ p: [x, 0, -d], uv: [x / SLAB, d / SLAB], c: dim(C.white, fl(x) * fe(d) * 0.98) }))), { face: UP });
  } else if (w.floor === 'check') {
    // squares of pale and dark stone, set on the diagonal's own grid across the room
    const n = 6, q = 2 * hw / n, g = zone.geo('stone', M), m = Math.max(1, Math.round(L / q)), ql = L / m;
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const x0 = -hw + i * q, d0 = r0 + j * ql, k = (i + j) % 2 ? 0.42 : 1.04;
      const P = (x, d) => ({ p: [x, 0, -d], uv: [x / SLAB * 0.5, d / SLAB * 0.5], c: dim(C.white, fl(x) * fe(d) * k) });
      g.net([[P(x0, d0), P(x0 + q, d0)], [P(x0, d0 + ql), P(x0 + q, d0 + ql)]], { face: UP });
    }
  } else {
    const { material, uv, tone } = floorSurface(w.floor);
    const rows = span(r0, r1, 1.2).map(d => xs.map(x => ({
      p: [x, 0, -d], uv: uv(x, material === 'oak' ? d : d - r0), c: dim(tone, fl(x) * fe(d))
    })));
    zone.geo(material, M).net(rows, { face: UP });
  }
  // a dark sill where the stone of the passage meets the oak
  {
    const g = zone.geo('shade', M), c = stain('#3b2a1c', 0.7), y = 0.002;
    g.quad([-AH, y, -(r0 - 0.05)], [AH, y, -(r0 - 0.05)], [AH, y, -(r0 + 0.05)], [-AH, y, -(r0 + 0.05)], { c, face: UP });
  }

  const wallInk = lightRoom(zone, w, M, ROOF, ink);
  for (const it of w.items) addPicture(zone, it, wallInk, ctx);
  // what the player has furnished the room with
  // (the one just put down goes into a zone of its own, so it can be seen to land: ctx.fx)
  // (in the room being done up every piece is in a zone of its own, so each can be picked up and moved about)
  const fx = plan.fx && plan.fx.room === w.id && ctx.fx ? plan.fx.slot : null, apart = s => (ctx.fx && (plan.deco === w.id || fx === s) ? ctx.fx(s) : zone);
  for (const b of w.pieces || []) addPiece(apart(b.slot), placeAt(M, b.lx, -b.d, b.ry), b.p, b.seed, true, ctx.giftLabels);
  if (w.rug) { const [rw, rl] = rugSize(w.rug, L); addRug(apart('rug'), M, w.rug, 0, -(r0 + L / 2), rw, rl); }

  // the room's name, lettered straight onto the wall by the door
  {
    const x = w.x, t = w.title, Rt = rightOf(t.yaw), Nt = [Math.sin(t.yaw), 0, Math.cos(t.yaw)];
    const lum = 0.2126 * wallInk[0] + 0.7152 * wallInk[1] + 0.0722 * wallInk[2];
    const lines = x.first ? ['Every great artist started somewhere'] : [x.who && x.who !== (x.long || x.name) ? x.who : null, x.when];
    const [u0, v0, u1, v1] = ctx.sheets.title.add(drawTitle(x.long || x.name, lines, '#ffffff', w.font));
    const tc = lum > 0.24 ? C.navy : C.parch;
    const tw = t.w, th = TITLE_H;
    const P = (a, b) => [t.pos[0] + Rt[0] * a + Nt[0] * 0.004, t.pos[1] + b, t.pos[2] + Rt[2] * a + Nt[2] * 0.004];
    zone.geo('title').quad(P(-tw / 2, -th / 2), P(tw / 2, -th / 2), P(tw / 2, th / 2), P(-tw / 2, th / 2), { uv: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], c: tc, face: Nt });
  }
}

// the picture's own frame of reference: x to the viewer's right, y up, z out of the wall
export const itemMatrix = it => new THREE.Matrix4().makeBasis(new THREE.Vector3(...it.right), new THREE.Vector3(0, 1, 0), new THREE.Vector3(...it.nrm)).setPosition(it.pos[0], it.pos[1], it.pos[2]);
const X = [1, 0, 0], Zn = [0, 0, 1], O = [0, 0, 0];

function addPicture(zone, it, ink, ctx) {
  const Mi = itemMatrix(it), s = Math.max(0, it.stars), f = FRAME[s], lit = !!it.d;
  const hw = it.w / 2, hh = it.h / 2, ow = it.ow / 2, oh = it.oh / 2, z = f.profile[0][1];
  zone.geo(f.bucket, Mi).frame(O, X, UP, Zn, it.w, it.h, f.profile, k => f.cols[k]);
  if (lit) {
    const [u0, v0, u1, v1] = ctx.atlas.rects[it.src];
    const lo = dim(C.white, 0.93), hi = C.white;
    zone.geo('paint', Mi).quad([-hw, -hh, z], [hw, -hh, z], [hw, hh, z], [-hw, hh, z], { uv: [[u0, 1 - v1], [u1, 1 - v1], [u1, 1 - v0], [u0, 1 - v0]], c: [lo, lo, hi, hi], face: Zn });
  } else {
    // nothing in it yet: the bare wall, in the frame's own shadow
    const lo = dim(ink, 0.6), hi = dim(ink, 0.46);
    zone.geo('wall', Mi).quad([-hw, -hh, z], [hw, -hh, z], [hw, hh, z], [-hw, hh, z], { uv: [[0, 0], [it.w / TILE, 0], [it.w / TILE, it.h / TILE], [0, it.h / TILE]], c: [lo, lo, hi, hi], face: Zn });
  }

  if (it.wing.mood === 'dramatic') dramaticWash(zone, Mi, it);
  if (it.wing.fixture === 'spots') pictureSpots(zone, Mi, it);
  else {
    // a brass picture light over it
    const top = oh, bl = clamp(it.w * 0.5, 0.3, 0.9), by = top + 0.13, bz = 0.2;
    const brass = mul(C.brass, GLOSS * (lit ? 1 : 0.4));
    const g = zone.geo('gloss', Mi);
    g.ball([0, top + 0.2, 0.004], 0.032, 0.032, 0.01, 10, 4, brass);
    g.tube([[0, top + 0.2, 0.006], [0, top + 0.238, 0.09], [0, top + 0.215, 0.165], [0, by + 0.012, bz]], 0.009, 6, brass);
    g.tube([[-bl / 2, by, bz], [bl / 2, by, bz]], 0.021, 8, brass, true);
    if (lit) {
      const c = mul(C.warm, 1.0);
      zone.geo('flat', Mi).quad([-bl / 2 + 0.02, by - 0.0215, bz - 0.014], [bl / 2 - 0.02, by - 0.0215, bz - 0.014], [bl / 2 - 0.02, by - 0.0215, bz + 0.014], [-bl / 2 + 0.02, by - 0.0215, bz + 0.014], { c, face: [0, -1, 0] });
    }
  }
  if (lit) {
    // Allow for the brighter beams of the spotlights on pale walls.
    const wash = it.wing.fixture === 'spots' ? 0.24 : 1;
    spread(zone.geo('light', Mi), 0.004, [-ow, -oh, ow, oh], [0.6, 0.85, 0.6, 0.34], [[0, 1], [0.3, 0.6], [0.62, 0.24], [1, 0]],
      (k, h) => { const a = wash * k * (0.2 + 0.3 * h); return gain(a, a * 0.92, a * 0.72); });
  }
  // the frame's shadow on the wall under it
  spread(zone.geo('shade', Mi), 0.003, [-ow, -oh, ow, oh], [0.035, 0.12, 0.035, 0], [[0, 1], [0.45, 0.5], [1, 0]], k => gain(1 - 0.42 * k));

  // the card beside it (an empty frame has none: nothing says what will hang there)
  if (!lit) { it.label = null; return; }
  const p = it.p, line = p.by ? 'Inspired by ' + p.by : 'Painted by you';
  const [u0, v0, u1, v1] = ctx.sheets.label.add(drawLabel(p.name, line, it.wing && it.wing.font));
  const room = it.wall === 'E' ? K.galW / 2 - 0.3 : Infinity;
  const lx = Math.min(ow + LABEL.gap + LABEL.w / 2, room - LABEL.w / 2), ly = LABEL.y - it.cy, lw = LABEL.w / 2, lh = LABEL.h / 2;
  it.label = { x: lx, y: ly };
  const lc = dim(C.white, lit ? 0.98 : 0.8);
  zone.geo('label', Mi).quad([lx - lw, ly - lh, 0.006], [lx + lw, ly - lh, 0.006], [lx + lw, ly + lh, 0.006], [lx - lw, ly + lh, 0.006], { uv: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], c: lc, face: Zn });
  spread(zone.geo('shade', Mi), 0.003, [lx - lw, ly - lh, lx + lw, ly + lh], [0.012, 0.03, 0.012, 0], [[0, 1], [1, 0]], k => gain(1 - 0.38 * k), 3);
}
