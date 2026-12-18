// Front of the museum, in the entry bay's coordinates. Negative z leads out to the garden.
import { at } from './plan.js';
import { lin, smooth, mix, rng, lerp } from './geo.js';
import { archWall, archivolt, C, dim, UP, patch, gain, AH, SP, TILE, outline, span } from './kit.js';

// Half-width of the stone opening, spring of the arch, rise above that spring.
// The square imperial gateway carries a crest in place of a fanlight.
export function portal(style) {
  const gothic = style === 'gothic', imperial = style === 'imperial';
  if (!gothic && !imperial && style !== 'roman') return null;
  const [w, spring, rise] = gothic ? [1.65, 3.74, 2.57] : imperial ? [2.15, 5.3, 0] : [1.82, 3.42, 1.82];
  const top = spring + rise;
  const arc = (off = 0) => {
    const r = w + off;
    if (imperial) return [[-r, top + off], [r, top + off]];
    // A lancet is struck from two centers, a Roman arch from one.
    const shift = (rise * rise - w * w) / (2 * w), a = Math.acos(shift / (r + shift));
    return Array.from({ length: 25 }, (_, i) => {
      const th = a * (1 - Math.abs(i - 12) / 12);
      return [Math.sign(i - 12) * ((r + shift) * Math.cos(th) - shift), spring + (r + shift) * Math.sin(th)];
    });
  };
  return { style, gothic, imperial, w, spring, top, arc, hinge: w - 0.1, height: top + 0.74, width: w + 0.79 };
}

// The vestibule opens out from the original hall arch into a high, square entrance chamber.
// Its first row shares every point with the arch, its last with the inside face of the portal.
export function vestibule(zone, M, R, de, entry, floor, edge, psi) {
  const { width, height, arc, gothic } = entry, g = zone.geo('wall', M);
  const from = outline(), wall = lin(gothic ? '#bcb4a9' : '#e1d1b9');
  const amount = d => smooth((d - R) / 3.65);
  const rows = span(R, de, 0.57);
  g.net(rows.map(d => {
    const f = amount(d), light = 0.75 + 0.16 * smooth((d - R) / (de - R));
    return from.map(([x, y], i) => {
      const X = lerp(x, x * width / AH, f), Y = lerp(y, height * Math.min(y / SP, 1), f);
      const u = y > SP ? height + X + width : x < 0 ? Y : 2 * (height + width) - Y;
      return { p: [X, Y, -d], uv: [u / TILE, d / TILE], c: dim(wall, light * (0.76 + 0.24 * smooth(Y / 2)) * (i === 4 || i === from.length - 5 ? 0.86 : 1)) };
    });
  }), { face: [1, 0, 0] });
  zone.geo(floor.material).net(rows.map(d => [-1, 0, 1].map(t => {
    const p = at(psi, t * lerp(AH, width, amount(d)), 0, d);
    return floor.vertex(p, edge + amount(d) * (0.15 - 0.13 * Math.abs(t)));
  })), { face: UP });
  archWall(g, { d: de, x0: -width, x1: width, y1: height, arc: arc(), face: 1,
    col: (x, y) => dim(wall, 0.72 + 0.22 * smooth(y / 2) - 0.1 * smooth((Math.abs(x) - width + 0.45) / 0.45)) });
}

const sun = a => 0.84 + 0.2 * Math.cos(a + 2.35);
const cutStone = c => n => dim(c, n[1] > 0 ? 1.08 : n[1] < 0 ? 0.68 : n[0] ? 0.78 : 0.97);
export function exterior(zone, M, de, entry) {
  zone.notwin = true;
  const stone = zone.geo('wall', M), g = zone.geo('flat', M);
  const z = -de, front = [0, 0, -1], cream = C.trim, sandstone = lin(entry?.gothic ? '#a79e91' : '#d6be98');
  const sky = lin('#6eaddb'), horizon = lin('#cfe5f1');
  const h = entry ? entry.height : 4.79, w = entry ? entry.width + 0.31 : 2.04;
  g.quad([-22, h, z + 1], [22, h, z + 1], [22, 18, z + 1], [-22, 18, z + 1], { face: front, c: [horizon, horizon, sky, sky] });
  archWall(stone, { d: de, x0: -12, x1: 12, y1: h + 0.3, arc: entry?.arc(), face: -1,
    col: (x, y) => dim(sandstone, (0.77 + 0.23 * smooth(y)) * (1 - 0.2 * smooth((y - h + 0.8) / 0.9))) });
  if (!entry) {
    archivolt(stone, { d: de, w: 0.26, proud: 0.085, face: -1, col: () => cream });
    archivolt(stone, { d: de + 0.085, w: 0.055, proud: 0.02, face: -1, col: () => C.brass });
  }
  const block = (x, width, y, height, depth, c) => g.box([x - width / 2, y, z - depth], [x + width / 2, y + height, z], cutStone(c));
  for (const s of [-1, 1]) {
    const x = s * w;
    block(x, 0.74, 0, 0.34, 0.84, cream);
    patch(zone.geo('shade', M), x, z - 0.49, 0.002, [[0, gain(0.48)], [0.92, gain(1)]], 16);
    g.lathe([[0.37, 0.34], [0.32, 0.41], [0.34, 0.46], [0.26, 0.52], [0.23, h - 0.43],
      [0.29, h - 0.37], [0.26, h - 0.31], [0.34, h - 0.17]], 20,
      { x, z: z - 0.42, c: (k, pt, a) => dim(cream, sun(a) * (1 - 0.16 * smooth((pt[1] - h + 0.79) / 0.6))) });
    block(x, 0.76, h - 0.17, 0.17, 0.85, cream);
    block(s * (w + 2.8), 4.85, 0, 0.31, 0.3, cream);
    for (let y = 0.36; y < h; y += 0.48) block(s * (w + 2.8), 4.85, y, 0.012, 0.012, dim(sandstone, 0.77));
  }
  block(0, 24, h, 0.11, 0.92, cream);
  block(0, 24, h + 0.11, 0.32, 0.72, sandstone);
  block(0, 24, h + 0.43, 0.08, 0.82, C.brass);
  block(0, 24, h + 0.51, 0.17, 1.03, cream);
  for (const [offset, rise, width, color] of [[0.86, 1.14, w + 0.82, cream], [0.88, 0.84, w + 0.25, dim(sandstone, 0.91)]]) {
    g.tri([-width, h + 0.68, z - offset], [width, h + 0.68, z - offset], [0, h + 0.68 + rise, z - offset], { face: front, c: color });
  }
  for (let i = -12; i <= 12; i++) block(i * 0.24, 0.13, h + 0.29, 0.14, 0.8, cream);
}

// A shared courtyard, seen from the vestibule and on the walk in. Use a dry,
// opaque stone surface outside so the garden doesn't reflect like the polished hall.
export function garden(zone, M, de) {
  const g = zone.geo('flat', M), stone = zone.geo('wall', M), shade = zone.geo('shade', M);
  const z = -de, rand = rng(480), front = [0, 0, 1];
  const cream = lin('#e1d7c3'), coping = lin('#eee6d4'), border = lin('#918d84');
  const block = (x, d, y, w, depth, height, c) => g.box([x - w / 2, y, z - d - depth / 2], [x + w / 2, y + height, z - d + depth / 2], cutStone(c), 'u');
  const horizon = lin('#fbf6ea'), blue = lin('#7cafd0');
  // Wrap the sky round the courtyard so it fills the whole opening at oblique angles.
  const sky = [[0, horizon], [1.7, horizon], [5, lin('#cce0ed')], [11, blue], [28, blue]];
  g.net(sky.map(([y, c]) => [[-7, 0], [-7, 12], [7, 12], [7, 0]].map(([x, d]) =>
    ({ p: [x, y, z - d], c }))), { face: [1, 0, 0] });
  for (const k of [0, 1, 2]) {
    let last;
    const tint = lin(['#c9d6d1', '#aabfb7', '#7e9885'][k]);
    for (let i = 0; i <= 60; i++) {
      const x = i / 4 - 7.5, d = z - 11.9 + k * 0.22;
      const y = 2.66 - k * 0.37 + Math.sin(x * 0.81 + k * 3) * 0.22 + Math.cos(x * 1.6 + k) * 0.09 + rand() * 0.12;
      if (last) g.quad([x - 0.25, 0, d], [x, 0, d], [x, y, d], last, { face: front, c: [horizon, horizon, tint, tint] });
      last = [x, y, d];
    }
  }
  // Staggered limestone flags, with a pair of dark inlaid borders.
  g.quad([-7, -0.004, z], [7, -0.004, z], [7, -0.004, z - 12], [-7, -0.004, z - 12], { c: border, face: UP });
  for (let j = 0; j < 15; j++) {
    const d = j * 0.7;
    const slab = (l, r, color) => {
      const row = t => [l + 0.004, r - 0.004].map(x => ({
        p: [x, 0, z - t], uv: [x / TILE, t / TILE], c: dim(color, 0.73 + 0.27 * smooth(t / 3) - 0.13 * smooth((Math.abs(x) - 1.8) / 1.1))
      }));
      stone.net([row(d + 0.004), row(d + 0.696)], { face: UP });
    };
    const joints = j % 2 ? [-2.05, -1.54, -0.51, 0.51, 1.54, 2.05] : [-2.05, -1.025, 0, 1.025, 2.05];
    for (let i = 1; i < joints.length; i++) slab(joints[i - 1], joints[i], dim(cream, 0.94 + 0.08 * rand()));
    for (const s of [-1, 1]) {
      const cuts = [2.05, 2.16, 2.47, 2.52, 3.5, 4.5, 5.5];
      for (let i = 1; i < cuts.length; i++) {
        const a = cuts[i - 1], b = cuts[i];
        slab(s < 0 ? -b : a, s < 0 ? -a : b, i === 1 || i === 3 ? border : i === 2 ? coping : cream);
      }
    }
  }
  // Stone planters, clipped hedges and Italian cypresses. Uneven rings break up the silhouettes.
  const cypress = (x, d, y, h, r) => {
    const dark = lin('#223a32'), light = lin('#8f995c');
    const levels = [0, 0.07, 0.22, 0.39, 0.54, 0.69, 0.83, 0.94, 1];
    stone.net(levels.map((t, i) => {
      const pts = [];
      for (let j = 0; j < 11; j++) {
        const a = Math.PI * 2 * j / 11, rr = [0.28, 0.8, 1, 0.96, 0.84, 0.69, 0.44, 0.23, 0][i] * r * (0.83 + 0.27 * rand());
        const c = dim(mix(dark, light, t * t * 0.48 + 0.28 * rand()), 0.83 + 0.34 * Math.cos(a + 0.21));
        pts.push({ p: [x + Math.cos(a) * rr, y + h * t + rr * rand() * 0.25, z - d + Math.sin(a) * rr], uv: [1.2 * j, 1.3 * i], c });
      }
      // Tufts of foliage catch the sky light along the silhouette.
      if (i > 0 && i < levels.length - 1) for (let j = 0; j < pts.length; j++) {
        const { p, c } = pts[j], [u, v, w] = p;
        const dx = (u - x) * 0.16, dz = (w - z + d) * 0.16;
        g.tri([u - dz, v, w + dx], [u + dz, v, w - dx],
          [u + dx * rand(), v + 0.09 + rand() * 0.095, w + dz * rand()], { face: [dx, 0, dz], c: [dim(c, 0.9), c, dim(c, 1.17)] });
      }
      return pts.concat(pts[0]);
    }), { face: [1, 0, 0] });
  };
  for (const s of [-1, 1]) {
    const x = s * 3.42;
    // A continuous boundary keeps daylight out from below the hedges.
    block(s * 4.28, 5.5, 0, 0.25, 11, 1.01, cream);
    block(s * 4.28, 5.5, 1.01, 0.32, 11, 0.1, coping);
    block(x, 5.48, 0, 1.47, 7.7, 0.39, dim(cream, 0.85));
    block(x, 5.48, 0.39, 1.58, 7.84, 0.085, coping);
    block(x, 5.48, 0.46, 1.26, 7.53, 0.25, lin('#485a37'));
    for (let i = 0; i < 3; i++) cypress(x, 2.32 + i * 2.83, 0.67, 3.6 + rand(), 0.57);
    for (let i = 0; i < 22; i++) {
      g.ball([x - s * 0.39, 0.72, z - 2 - i * 0.33], 0.27, 0.12 + rand() * 0.065, 0.25, 7, 4,
        (k, pt, a) => dim(lin('#74814e'), 0.54 + 0.12 * k + rand() * 0.15));
    }
    for (let i = 0; i < 4; i++) cypress(s * (1.7 + 1.15 * i), 10.25 + rand(), 0.45, 2.7 + rand() * 1.5, 0.38 + rand() * 0.2);
    // Raking sunlight from the right casts soft spires over the limestone.
    for (let i = 0; i < 3; i++) {
      const d = 2.32 + i * 2.83;
      patch(shade, x - 0.93, z - d - 0.44, 0.002, [[0, gain(0.71)], [0.78, gain(0.8)], [1, gain(1)]], 12, 1.65, 0.47, -0.45);
    }
    patch(shade, s * 2.74, z - 5.4, 0.002, [[0, gain(0.57)], [1, gain(1)]], 16, 0.64, 4.7);
  }
  // Balustrade and a bronze tazza on the garden axis.
  block(0, 9.75, 0, 12, 0.43, 0.27, cream);
  block(0, 9.75, 0.88, 12, 0.44, 0.12, coping);
  const profile = (x, d, pts, c, n) => g.lathe(pts, n, { x, z: z - d, c: (k, pt, a) => dim(c, 0.8 + Math.cos(a - 0.46) * 0.2) });
  for (let i = -15; i <= 15; i++) {
    if (i % 5 === 0) block(i * 0.36, 9.75, 0.27, 0.35, 0.4, 0.61, cream);
    else profile(i * 0.36, 9.75, [[0.1, 0.27], [0.075, 0.38], [0.115, 0.5], [0.05, 0.76], [0.115, 0.88]], cream, 7);
  }
  patch(shade, 0, z - 8.92, 0.002, [[0, gain(0.5)], [1.3, gain(1)]], 16, 1, 0.65);
  for (const [w, y, h] of [[1.38, 0, 0.16], [1.14, 0.16, 0.12], [0.92, 0.28, 0.77], [1.11, 1.05, 0.13]]) block(0, 8.92, y, w, w, h, cream);
  profile(0, 8.92, [[0.38, 1.18], [0.35, 1.25], [0.15, 1.35], [0.22, 1.45], [0.47, 1.52], [0.66, 1.66], [0.71, 1.85], [0.81, 1.9], [0.81, 1.95], [0.71, 1.98]], lin('#526759'), 24);
}
