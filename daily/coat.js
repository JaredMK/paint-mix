// One coat of matte paint, brushed on side to side and dry: a flat color, faint bristle lines, ends where the brush ran
// out. No light or shadow on it (Jared, 2026-12-31: shine and drips looked wet, torn edges looked like crumpled paper).
const hash = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32; };
const ease = t => t * t * (3 - 2 * t);
function noise(x, y) {                             // smooth, -1 to 1
  const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return 2 * (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) - 1;
}
const kept = new Map();
// w, h: the size in canvas pixels; u: canvas pixels to one of the page's; end: how far the brush's ends wander, in page
// pixels; calm: [x, y, r] in canvas pixels, a round kept perfectly flat (where colors are compared).
export function coat(w, h, c, { seed = 1, u = 1, end = 12, calm = null } = {}) {
  w = Math.round(w); h = Math.round(h);
  const key = [w, h, c, seed, u, end, calm].join(); if (kept.has(key)) return kept.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'), im = g.createImageData(w, h), px = im.data, lum = .3 * c[0] + .59 * c[1] + .11 * c[2], amp = lum < 60 ? 8 : 5;
  const W = w / u, H = h / u, band = Math.max(24, H / Math.max(1, Math.round(H / 62))), top = new Float32Array(w), low = new Float32Array(w);
  for (let i = 0; i < w; i++) { const x = i / u; top[i] = 1.6 + 1.1 * noise(x / 70, seed) + .5 * noise(x / 9, seed + 5); low[i] = H - 1.6 + 1.1 * noise(x / 80, seed + 9) + .5 * noise(x / 8, seed + 13); }
  for (let j = 0; j < h; j++) {
    const y = j / u, s = seed * 31.7;
    // each pass of the brush stops where it likes; each bristle a little before or after
    const pass = q => end * (.45 + .36 * noise(y / band, s + q) + .12 * noise(y / 9, s + q + 3) + .06 * noise(y / 1.4, s + q + 6)), L = pass(20), R = W - pass(40);
    for (let i = 0; i < w; i++) {
      const x = i / u, dx = Math.min(x - L, R - x), dy = Math.min(y - top[i], low[i] - y); if (dx < 0 || dy < -.5) continue;
      let a = Math.min(1, dx * u) * Math.min(1, (dy + .5) * u), k = j * w + i << 2;
      if (dx < end * 2.4) { const t = 1 - dx / (end * 2.4); a *= Math.max(0, Math.min(1, 3.2 + 2.2 * noise(x / 22 + s, y / 1.1) - 3.4 * t * t)); }   // running dry
      if (a <= 0) continue;
      let v = noise(x / 170 + s, y / 2.1) * .6 + noise(x / 70, y / .8 + s) * .5;
      if (calm) v *= Math.max(0, Math.min(1, (Math.hypot(i - calm[0], j - calm[1]) - calm[2]) / (14 * u)));
      v *= amp; px[k] = c[0] + v; px[k + 1] = c[1] + v; px[k + 2] = c[2] + v; px[k + 3] = 255 * a;
    }
  }
  g.putImageData(im, 0, 0);
  if (kept.size > 24) kept.clear(); kept.set(key, cv); return cv;
}
