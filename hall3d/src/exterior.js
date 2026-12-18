// The entrance from the garden. Built in the same bay frame as the vestibule, looking towards +z.
import { lin, smooth, mix } from './geo.js';
import { archWall, archivolt, C, dim, UP, SLAB, patch, gain } from './kit.js';

export function exterior(zone, M, de) {
  zone.notwin = true;
  const stone = zone.geo('wall', M), g = zone.geo('flat', M), shade = zone.geo('shade', M);
  const z = -de, front = [0, 0, -1], cream = C.trim, sandstone = lin('#d6be98');
  const sky = lin('#6eaddb'), horizon = lin('#b3d9ed');
  g.quad([-22, 5.1, z + 1], [22, 5.1, z + 1], [22, 18, z + 1], [-22, 18, z + 1], { face: front, c: [horizon, horizon, sky, sky] });
  archWall(stone, { d: de, x0: -12, x1: 12, y1: 5.1, face: -1,
    col: (x, y) => dim(sandstone, (0.77 + 0.23 * smooth(y)) * (1 - 0.2 * smooth((y - 4) / 0.9))) });
  archivolt(stone, { d: de, w: 0.26, proud: 0.085, face: -1, col: () => cream });
  archivolt(stone, { d: de + 0.085, w: 0.055, proud: 0.02, face: -1, col: () => C.brass });

  // Travertine landing and stone path, bordered by grass.
  const row = (d, brightness) => [-2.25, 0, 2.25].map(x => ({
    p: [x, 0, z - d], uv: [x / SLAB, d / SLAB], c: dim(C.white, brightness)
  }));
  zone.geo('stone', M).net([row(0, 0.76), row(1, 0.87), row(2, 1), row(10, 1)], { face: UP });
  const block = (x, w, y, h, depth, c) => g.box([x - w / 2, y, z - depth], [x + w / 2, y + h, z],
    n => dim(c, n[1] > 0 ? 1.08 : n[1] < 0 ? 0.69 : n[0] ? 0.82 : 0.97));
  const terra = lin('#b86442'), leaf = lin('#32634a'), tip = lin('#92ac54');
  const sun = a => 0.79 + 0.23 * Math.cos(a + 2.35);
  for (const s of [-1, 1]) {
    const x = s * 2.04;
    g.box([s < 0 ? -12 : 2.25, -0.1, z - 10], [s < 0 ? -2.25 : 12, 0, z], lin('#84a867'));
    block(x, 0.74, 0, 0.34, 0.84, cream);
    g.lathe([[0.37, 0.34], [0.32, 0.41], [0.34, 0.46], [0.26, 0.52], [0.23, 4.36],
      [0.29, 4.42], [0.26, 4.48], [0.34, 4.62]], 20,
      { x, z: z - 0.42, c: (k, pt, a) => dim(cream, sun(a) * (1 - 0.16 * smooth((pt[1] - 4) / 0.6))) });
    block(x, 0.76, 4.62, 0.17, 0.85, cream);
    // A clipped bay tree in a terracotta pot beside each column.
    const bx = s * 1.54, bz = z - 1.33;
    g.lathe([[0.19, 0], [0.26, 0.41], [0.29, 0.42], [0.29, 0.49], [0, 0.49]], 16,
      { x: bx, z: bz, c: (k, pt, a) => dim(terra, sun(a)) });
    g.lathe([[0.04, 0.49], [0.025, 1.1]], 7, { x: bx, z: bz, c: lin('#533724') });
    g.ball([bx, 1.2, bz], 0.37, 0.45, 0.37, 13, 9,
      (k, pt, a) => dim(mix(leaf, tip, smooth(pt[1] + 0.35)), sun(a)));
    patch(shade, bx, bz, 0.002, [[0, gain(0.46)], [0.55, gain(1)]]);
  }
  block(0, 24, 4.79, 0.11, 0.92, cream);
  block(0, 24, 4.90, 0.32, 0.72, sandstone);
  block(0, 24, 5.22, 0.08, 0.82, C.brass);
  block(0, 24, 5.30, 0.17, 1.03, cream);
  // The pediment stands proud of the wall, with a second course along its rake.
  for (const [offset, rise, width, color] of [[0.86, 1, 2.86, cream], [0.88, 0.78, 2.32, dim(sandstone, 0.91)]]) {
    g.tri([-width, 5.47, z - offset], [width, 5.47, z - offset], [0, 5.47 + rise, z - offset],
      { face: front, c: color });
  }
  for (let i = -9; i <= 9; i++) block(i * 0.24, 0.13, 5.08, 0.14, 0.8, cream);
}
