// Hall finishes wrap the bays, blind arches and passage walls, leaving the
// trim, columns, exhibit names and doors independent of the wall treatment.
import { lin, mul, mix } from './geo.js';
import { AH, SP, TILE, C, GLOSS, UP, dim, strip, tunnel, outline } from './kit.js';
import { HALL_MAPS, WALL_FINISH } from './tex.js';

const GOLD = lin('#bd8e48'), EDGE = lin('#f3d595'), PANEL = lin('#ede1c5');
const front = [0, 0, 1], right = [1, 0, 0];

export function hallFinish(id, color) {
  const map = HALL_MAPS[id], material = map ? id : 'wall';
  const uv = (x, y) => map ? [x / map.w, y / map.h] : [x / TILE, y / TILE];
  const ink = map?.color ? lin(map.color) : color;
  const tone = WALL_FINISH[id] && id !== 'marble' ? 1.1 : 1;
  const paint = id === 'limewash' ? mix(ink, C.trim, 0.065) : dim(ink, tone);

  // Trim a straight run of wall between columns, down a passage or in a niche.
  function trim(zone, M, o, U, N, len, height, niche = false) {
    if (!id || len <= 0) return;
    const g = zone.geo('flat', M);
    const band = (lo, hi, depth, c, edge) => strip(g, o, U, len, N, lo, hi, depth, c, edge);
    const pos = (x, y, z) => [o[0] + U[0] * x + N[0] * z, y, o[2] + U[2] * x + N[2] * z];
    if (id === 'tile') {
      const grout = dim(mix(ink, C.trim, 0.54), 0.84), tile = zone.geo('gloss', M);
      const n = Math.max(1, Math.round(len / 0.34)), w = len / n;
      band(0.18, 1.18, 0.012, grout);
      for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
        const l = w * i + 0.006, r = w * (i + 1) - 0.006, b = 0.188 + 0.25 * j;
        const base = dim(ink, 0.78 + 0.08 * Math.sin(i * 2.7 + j * 3.1)), edge = mix(base, C.trim, 0.24);
        tile.quad(pos(l, b, 0.02), pos(r, b, 0.02), pos(r, b + 0.236, 0.02), pos(l, b + 0.236, 0.02),
          { c: [base, base, edge, edge].map(c => mul(c, GLOSS)), face: N });
      }
      band(1.18, 1.235, 0.032, dim(ink, 0.7), C.trim);
    } else if (id === 'panel' || id === 'walnut') {
      const wood = id === 'walnut', n = Math.max(1, Math.round(len / (wood ? 1.5 : 0.92))), w = len / n;
      if (!wood) band(0.18, 1.18, 0.01, dim(PANEL, 0.81));
      band(1.18, 1.24, 0.034, dim(wood ? ink : PANEL, 0.74), wood ? GOLD : C.trim);
      const profile = [[0, 0.011], [0.025, 0.033], [0.045, 0.033], [0.064, 0.011]];
      const rim = wood ? [dim(ink, 0.58), GOLD, dim(ink, 0.86)] : [dim(PANEL, 0.68), PANEL, dim(PANEL, 0.93)];
      const panel = (i, lo, hi) => g.frame(pos((i + 0.5) * w, (lo + hi) / 2, 0), U, UP, N, w - 0.27, hi - lo, profile, j => rim[j]);
      if (w > 0.36) for (let i = 0; i < n; i++) {
        panel(i, 0.34, 1.03);
        if (wood) panel(i, 1.42, height - 0.19);
      }
    }
    if (WALL_FINISH[id]) {
      band(0.18, 0.215, 0.025, GOLD, EDGE);
      if (niche) {
        // The inset fillet follows the curved head of a blind arch.
        const rim = (inset, c) => outline(-inset).map(([x, y]) => ({
          p: [x, Math.max(0.215, y), o[2] + 0.016], c
        }));
        g.net([rim(0.055, EDGE), rim(0.083, GOLD)], { face: front });
      } else band(height - 0.09, height - 0.055, 0.025, GOLD, EDGE);
    }
    band(0, 0.18, 0.034, dim(ink, 0.69), dim(ink, 0.96));
  }

  function bay(zone, M, x, d, len, h) {
    trim(zone, M, [x, 0, -d], right, front, len, h);
  }

  function niche(zone, M, d) {
    trim(zone, M, [-AH, 0, -d], right, front, 2 * AH, SP, true);
  }

  // The arch's developed length runs up one wall, over the vault and down
  // the other. Both halves of a link share a texture origin at their join.
  function passage(zone, M, d0, d1, light, back, join = d1) {
    tunnel(zone.geo(material, M), {
      d0, d1, uv: map && ((d, u, total) => back ? uv(join - d, total - u) : uv(d - join, u)),
      col: (d, x, y) => dim(paint, light(y))
    });
    for (const s of [-1, 1]) trim(zone, M, [s * AH, 0, -d0], [0, 0, -1], [-s, 0, 0], d1 - d0, SP);
  }
  return { ink: paint, material, uv, bay, niche, passage };
}
