// One coat of matte paint, laid on dry with a wide brush: a few thick strokes one under the other, each put down at one
// end and dragged until the brush ran dry at the other, broad bristle marks along it. No light or shadow on it (Jared,
// 2026-12-31: shine and drips looked wet, torn edges looked like crumpled paper, hair-thin strokes looked thin).
const hash = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32; };
const ease = t => t * t * (3 - 2 * t);
function noise(x, y) {                             // smooth, -1 to 1
  const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return 2 * (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) - 1;
}
const kept = new Map(), sat = v => (v < 0 ? 0 : v > 1 ? 1 : v);
// w, h: the size in canvas pixels; u: canvas pixels to one of the page's; end: how far the strokes' ends wander, in page
// pixels; calm: [x, y, r] in canvas pixels, a round kept perfectly flat (where colors are compared); dir: 1 every stroke
// left to right, 0 there and back; tint: a color for each column of the canvas (3 bytes each) in place of c, never kept.
export function coat(w, h, c, { seed = 1, u = 1, end = 12, calm = null, dir = 0, tint = null } = {}) {
  w = Math.round(w); h = Math.round(h);
  const key = [w, h, c, seed, u, end, calm, dir].join(); if (!tint && kept.has(key)) return kept.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'), im = g.createImageData(w, h), px = im.data, lum = .3 * c[0] + .59 * c[1] + .11 * c[2], amp = lum < 60 ? 10 : 6.5;
  const W = w / u, H = h / u, nb = Math.max(1, Math.round(H / 78)), bh = H / nb, lap = nb > 1 ? 5 : 0, sway = Math.min(3.2, bh * .05), pad = sway + 2.4, s = seed * 31.7;
  const S = [];                                    // the strokes, top to bottom
  for (let k = 0; k < nb; k++) {
    const a = k ? k * bh - lap : pad, b = k < nb - 1 ? (k + 1) * bh + lap : H - pad, hh = (b - a) / 2, yc = (a + b) / 2, rr = Math.min(hh * .4, 11);
    const ltr = dir ? dir > 0 : (k + seed) % 2 === 0, down = end * (.1 + .55 * hash(k + 3, seed)), dry = end * (.15 + .8 * hash(k + 11, seed + 7));
    const wave = new Float32Array(w), L = new Float32Array(h), R = new Float32Array(h);
    for (let i = 0; i < w; i++) wave[i] = sway * noise(i / u / 150 + k * 9.3, s + k) + .7 * noise(i / u / 21, s + k * 5 + 2);
    for (let j = 0; j < h; j++) {
      const y = j / u, t = Math.abs(y - yc), q = Math.max(0, rr - (hh - t)), round = q > rr ? rr : rr - Math.sqrt(rr * rr - q * q);
      // put down: a full, rounded end. Lifted: wherever each clump of bristles gave out.
      const put = down + round + 2.6 * noise(y / 17, s + k * 3) + 1.1 * noise(y / 5, s + k * 3 + 9), lift = dry + round * .5 + end * (.55 + .6 * noise(y / 7, s + k * 13 + 4) + .3 * noise(y / 3.1, s + k * 7 + 8));
      L[j] = ltr ? put : lift; R[j] = W - (ltr ? lift : put);
    }
    S.push({ a, b, yc, hh, ltr, wave, L, R, k });
  }
  for (let j = 0; j < h; j++) {
    const y = j / u, k0 = Math.max(0, Math.min(nb - 1, Math.floor(y / bh)));
    for (let i = 0; i < w; i++) {
      const x = i / u; let A = 0, v = 0;
      for (let n = Math.max(0, k0 - 1); n <= Math.min(nb - 1, k0 + 1); n++) {
        const o = S[n], yy = y - o.wave[i], top = yy - o.a, dy = Math.min(top, o.b - yy), dl = x - o.L[j], dr = o.R[j] - x; if (dy < -.5 || dl < 0 || dr < 0) continue;
        let a = sat((dy + .5) * u) * sat(Math.min(dl, dr) * u);
        const far = o.ltr ? dr : dl, len = end * 3.4;
        if (far < len) { const t = 1 - far / len; a *= sat(3 + 2.6 * noise(x / 30 + s + n * 3, yy / 4.6 + n * 11) - 3.6 * t * t); }   // running dry, in broad streaks
        if (a <= 0) continue;
        let m = .62 * noise(x / 190 + s + n * 3.1, yy / 5.4 + n * 17) + .38 * noise(x / 60 + n, yy / 2.5 + s);
        if (n && top < 3) m -= .3 * (1 - top / 3);   // its edge, where it lies over the stroke above
        v += (m - v) * a; A += a * (1 - A);
      }
      if (A <= 0) continue;
      if (calm) v *= sat((Math.hypot(i - calm[0], j - calm[1]) - calm[2]) / (14 * u));
      v *= amp; const p = j * w + i << 2, q = i * 3; if (tint) { px[p] = tint[q] + v; px[p + 1] = tint[q + 1] + v; px[p + 2] = tint[q + 2] + v; } else { px[p] = c[0] + v; px[p + 1] = c[1] + v; px[p + 2] = c[2] + v; } px[p + 3] = 255 * A;
    }
  }
  g.putImageData(im, 0, 0);
  if (tint) return cv;
  if (kept.size > 24) kept.clear(); kept.set(key, cv); return cv;
}
