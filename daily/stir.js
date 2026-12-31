// The stir: thick paint on a small canvas over the dish. Each squirt keeps its own color as the dish turns, so the paints
// draw out into streaks that fold round each other and settle into the mixed color. (The main game's src/swirl.js, cut to a round dish.)
const R = 39, TURNS = 2.3, SHARP = 28, EPS = 6;
const sat = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// sc: { blobs: [{ x, y, r, c }] from the dish's middle, base: the color already mixed (or null), pre: its squirts, final, under }
function painter({ blobs, base, pre, final, under }, N) {
  const nb = blobs.length, total = nb + pre, cols = [], share = [], of = new Uint8Array(nb);
  const slot = c => { let i = cols.findIndex(o => o.join() === c.join()); if (i < 0) { i = cols.length; cols.push(c); share.push(0); } return i; };
  blobs.forEach((b, i) => { of[i] = slot(b.c); share[of[i]] += 1 / total; });
  const bi = base ? slot(base) : -1; if (base) share[bi] += pre / total;
  const nc = cols.length, logc = cols.map(c => c.map(v => Math.log(v + EPS)));
  const corr = [0, 1, 2].map(ch => Math.log(final[ch] + EPS) - share.reduce((s, w, i) => s + w * logc[i][ch], 0));
  const far = 1 + share.reduce((s, w) => s + w * w, 0) - 2 * Math.min(...share), area = blobs.reduce((s, b) => s + b.r * b.r, 0);
  const grow = base ? Math.max(.25, Math.sqrt(Math.min(.8, nb / total) * R * R / area) - 1) : 5;
  const D = new Float32Array(nb), acc = new Float32Array(nc), px = 2 * R / N;
  return function draw(u, data) {
    if (u >= 1) { for (let i = 0; i < data.length; i += 4) { data[i] = final[0]; data[i + 1] = final[1]; data[i + 2] = final[2]; data[i + 3] = 255; } return; }
    const e1 = 1 - (1 - u) * (1 - u), q = smooth(0, .25, u), turn = Math.PI * 2 * TURNS * (.25 * u + .75 * e1 * q + .75 * e1 * (1 - q) * u * 4);
    const sr = 6.5 * Math.sin(Math.PI * Math.min(1, u * 1.1)), sa = Math.PI * 2 * (.15 + 1.35 * u), ox = sr * Math.cos(sa), oy = sr * Math.sin(sa);
    const g = grow * smooth(0, base ? .45 : .4, u), layer = (1 - sat(u / .16)) ** 2, soft = 1 / (SHARP * Math.exp(-4.4 * u)), settle = smooth(.58, .97, u);
    for (let y = 0, o = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) {
      const pxx = (x + .5) * px - R, py = (y + .5) * px - R;
      if (pxx * pxx + py * py > (R + px) * (R + px)) { data[o + 3] = 0; continue; }
      const qx = pxx - ox, qy = py - oy, rho = Math.sqrt(qx * qx + qy * qy) / R, den = .4 + rho, phi = turn / den, cs = Math.cos(phi), sn = Math.sin(phi);
      const sx = ox + qx * cs + qy * sn, sy = oy - qx * sn + qy * cs, k = 1 / (soft + turn * rho / (den * den) / 15);
      let near = 1e9, best = 1e9;
      for (let i = 0; i < nb; i++) { const dx = sx - blobs[i].x, dy = sy - blobs[i].y, d = Math.sqrt(dx * dx + dy * dy) / blobs[i].r; if (d < near) near = d; const b = d - i * layer; D[i] = b; if (b < best) best = b; }
      acc.fill(0); let sum = 0;
      for (let i = 0; i < nb; i++) { const t = (D[i] - best) * k; let w = 1 / (1 + t * t); w *= w; acc[of[i]] += w; sum += w; }
      const cover = sat((1 + g - near) * Math.max(k, 1.4) * (base ? 1 : 1.6) + .5), fresh = base ? cover / sum : 1 / sum;
      let off = 0, l0 = 0, l1 = 0, l2 = 0;
      for (let c = 0; c < nc; c++) { let w = acc[c] * fresh; if (c === bi) w += 1 - cover; w += (share[c] - w) * settle; const d = w - share[c]; off += d * d; l0 += w * logc[c][0]; l1 += w * logc[c][1]; l2 += w * logc[c][2]; }
      let m = nc < 2 ? 1 : Math.max(0, 1 - Math.sqrt(off / far)); m *= Math.sqrt(m);
      const v = [l0, l1, l2];
      for (let ch = 0; ch < 3; ch++) { const p = Math.exp(v[ch] + m * corr[ch]) - EPS; data[o + ch] = base || cover >= 1 ? p : under[ch] + (p - under[ch]) * cover; }
      data[o + 3] = 255;
    }
  };
}

// Plays the stir on `canvas` for ms; resolves when it has settled. A slow phone gets a smaller picture, not dropped frames.
export function stir(canvas, sc, ms) {
  const g = canvas.getContext('2d'); let N, img, draw;
  const size = n => { N = n; canvas.width = canvas.height = n; img = g.createImageData(n, n); draw = painter(sc, n); };
  size(Math.max(96, Math.min(200, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio || 1) / 8) * 8)));
  return new Promise(ok => {
    const t0 = performance.now(); let slow = 0, frames = 0;
    const tick = () => {
      const u = Math.min(1, (performance.now() - t0) / ms), a = performance.now();
      draw(u, img.data); g.putImageData(img, 0, 0);
      if (++frames <= 5 && performance.now() - a > 9 && ++slow === 2 && N > 104) { size(Math.round(N * .62 / 8) * 8); draw(u, img.data); g.putImageData(img, 0, 0); }
      u < 1 ? requestAnimationFrame(tick) : ok();
    };
    tick();
  });
}
