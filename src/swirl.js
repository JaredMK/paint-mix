// The bowl's stir, painted on a small canvas over the well: thick paint, not a pinwheel.
// Each squirt keeps its own color as the bowl turns, fastest at the middle, so the paints draw out into streaks that
// fold round each other. Where streaks grow thin they blend first, and the whole bowl settles into the mixed color.
// The mixed color itself is never worked out here: the last frames are exactly the color the SVG's .pmfin holds.
// Everything is read from the table's own SVG (src/app.js table()), so every mixing screen gets it.
const BOWL = { x: 147, y: 62, r: 39 };
const PUDDLE = 43.6;                     // half the square that holds the palette's puddle (src/palette.js PUD)
const WELL = [230, 223, 205];            // under the paint in a bowl: .pmwell. On the palette the wood shows through
const TURNS = 2.3;                       // how far the paint by the middle is carried round, at the rim about a third of it
const SHARP = 28;                        // a fresh squirt's edge
const EPS = 6;
const num = s => (s.match(/-?\d+(\.\d+)?/g) || []).map(Number);
const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const sat = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };

function scene(svg) {
  const go = svg.querySelector('.pmblobs.go'), fin = svg.querySelector('.pmfin'), bowl = svg.querySelector('.pmbowl');
  if (!go || !fin || !bowl) return null;
  const blobs = [...go.querySelectorAll('.pmblob')].map(el => ({ x: +el.getAttribute('cx') - BOWL.x, y: +el.getAttribute('cy') - BOWL.y, r: +el.getAttribute('r'), c: num(el.getAttribute('fill')).slice(0, 3) }));
  if (!blobs.length) return null;
  const baseEl = go.querySelector('.pmbase'), base = baseEl ? num(baseEl.getAttribute('fill')).slice(0, 3) : null;
  const cs = getComputedStyle(bowl), ms = k => parseFloat(cs.getPropertyValue(k)) || 0;
  const delay = ms('--tm'), dur = ms('--tw');
  if (!(dur > 50)) return null;
  const pre = base ? Math.max(1, svg.querySelectorAll('.pmmk.on').length - blobs.length) : 0;
  return { blobs, base, pre, final: num(fin.getAttribute('fill')).slice(0, 3), delay, dur, pud: fin.tagName === 'path' ? fin.getAttribute('d') : '' };
}

// The puddle's outline as a clip for a canvas whose corner lies `half` up and left of the bowl's middle, at s px a unit.
// (The path is one absolute start and then relative curves.)
function outline(d, half, s) {
  const from = [half - BOWL.x, half - BOWL.y, 0];
  let i = 0;
  return `path("${d.replace(/-?\d+(\.\d+)?/g, v => ((+v + from[Math.min(i++, 2)]) * s).toFixed(2))}")`;
}

// A slow mix (Duet's, for filming) is worked with a palette knife instead: strokes back and forth at turning angles, each
// dragging a band of paint along it, so the colors fold into thinning ribbons the way a painter mixes on the board.
const KNIFE_FROM = 2000;                 // a stir this long (ms) or more uses the knife
const KNIFE = [[0, 0.1, 1], [180, -0.3, 1], [62, 0.25, 0.95], [242, -0.1, 0.95], [118, 0.0, 1], [298, 0.32, 0.9], [20, -0.28, 0.95], [200, 0.18, 1], [92, -0.15, 0.95], [272, 0.25, 0.9], [150, 0.05, 1], [330, -0.2, 0.95]];
const KS = KNIFE.map(([deg, off, a]) => { const t = deg * Math.PI / 180; return { dx: Math.cos(t), dy: Math.sin(t), c: off * BOWL.r, a: a * BOWL.r * 1.2, w: BOWL.r * 0.3 }; });
const K0 = 0.04, K1 = 0.8;               // the strokes run between these parts of the stir; the bowl settles after
export function knifeAt(u) { const v = (u - K0) / (K1 - K0) * KS.length; if (v <= 0) return { j: 0, f: 0 }; if (v >= KS.length) return { j: KS.length, f: 0 }; const j = Math.floor(v), f = v - j; return { j, f: f * f * (3 - 2 * f) }; }
function unknife(x, y, j, f) {           // where the paint now at (x, y) was before the strokes so far
  for (let i = j; i >= 0; i--) {
    const S = KS[i]; if (!S) continue; const amt = i === j ? f : 1; if (!amt) continue;
    const n = -x * S.dy + y * S.dx - S.c, g = Math.exp(-(n * n) / (S.w * S.w)) * S.a * amt;
    x -= S.dx * g; y -= S.dy * g;
  }
  const R = Math.sqrt(x * x + y * y), m = BOWL.r * (0.55 + 0.6 * Math.max(0, 1 - j - f)); if (R > m) { x *= m / R; y *= m / R; }   // no hole at the rim: what came from past the paint takes the paint at its edge
  return [x, y];
}

function painter(sc, N) {
  const { blobs, base, pre, final, pud } = sc, knife = sc.dur >= KNIFE_FROM, turns = TURNS, under = WELL, nb = blobs.length, total = nb + pre;
  // the distinct colors in the bowl and each one's share of the squirts
  const cols = [], share = [], of = new Uint8Array(nb);
  const slotOf = c => { let i = cols.findIndex(o => o[0] === c[0] && o[1] === c[1] && o[2] === c[2]); if (i < 0) { i = cols.length; cols.push(c); share.push(0); } return i; };
  blobs.forEach((b, i) => { of[i] = slotOf(b.c); share[of[i]] += 1 / total; });
  const bi = base ? slotOf(base) : -1; if (base) share[bi] += pre / total;
  const nc = cols.length, logc = cols.map(c => c.map(v => Math.log(v + EPS)));
  // A blend of paints is close to the product of their colors. What is left to the true mixed color is made up as the blend nears the whole bowl's.
  const corr = [0, 1, 2].map(ch => Math.log(final[ch] + EPS) - share.reduce((s, w, i) => s + w * logc[i][ch], 0));
  const far = 1 + share.reduce((s, w) => s + w * w, 0) - 2 * Math.min(...share);
  const bx = Float32Array.from(blobs, b => b.x), by = Float32Array.from(blobs, b => b.y), ir = Float32Array.from(blobs, b => 1 / b.r);
  // with paint already mixed under them, the fresh squirts spread to about their share of the bowl; alone, they fill it
  const area = blobs.reduce((s, b) => s + b.r * b.r, 0);
  const grow = base ? Math.max(0.25, Math.sqrt(Math.min(0.8, nb / total) * BOWL.r * BOWL.r / area) - 1) : 5;
  const D = new Float32Array(nb), acc = new Float32Array(nc), half = pud ? PUDDLE : BOWL.r - 0.9, px = 2 * half / N;
  const lim = pud ? Infinity : (half + px * 0.2) * (half + px * 0.2);
  return function draw(u, data) {
    if (u >= 1) { for (let i = 0; i < data.length; i += 4) { data[i] = final[0]; data[i + 1] = final[1]; data[i + 2] = final[2]; data[i + 3] = 255; } return; }
    const e1 = 1 - (1 - u) * (1 - u), turn = Math.PI * 2 * turns * (0.25 * u + 0.75 * e1 * smooth(0, 0.25, u) + 0.75 * e1 * (1 - smooth(0, 0.25, u)) * u * 4);
    // the stir's middle wanders round the bowl, as a spoon does, so the streaks fold over rather than run in rings
    const sr = 6.5 * Math.sin(Math.PI * Math.min(1, u * 1.1)), sa = Math.PI * 2 * (0.15 + 1.35 * u), ox = sr * Math.cos(sa), oy = sr * Math.sin(sa);
    const g = grow * smooth(0, base ? 0.45 : 0.4, u), layer = (1 - sat(u / 0.16)) ** 2;
    const kn = knife ? knifeAt(u) : null;
    const soft = knife ? 1 / (SHARP * Math.exp(-0.7 * u)) : 1 / (SHARP * Math.exp(-4.4 * u)), settle = knife ? smooth(0.8, 0.995, u) : smooth(0.58, 0.97, u);
    let o = 0;
    for (let y = 0; y < N; y++) {
      const py = (y + 0.5) * px - half;
      for (let x = 0; x < N; x++, o += 4) {
        const pxx = (x + 0.5) * px - half;
        if (pxx * pxx + py * py > lim) { data[o + 3] = 0; continue; }
        let sx, sy, k;
        if (kn) { [sx, sy] = unknife(pxx, py, kn.j, kn.f); k = 1 / (soft + (kn.j + kn.f) * 0.035); }
        else {
          const qx = pxx - ox, qy = py - oy, rho = Math.sqrt(qx * qx + qy * qy) / BOWL.r, den = 0.4 + rho;
          const phi = turn / den, cs = Math.cos(phi), sn = Math.sin(phi);
          sx = ox + qx * cs + qy * sn; sy = oy - qx * sn + qy * cs;
          // drawn-out paint is thin paint: the more a streak has been stretched here, the softer its edge
          k = 1 / (soft + turn * rho / (den * den) / 15);
        }
        let near = 1e9, best = 1e9;
        for (let i = 0; i < nb; i++) {
          const dx = sx - bx[i], dy = sy - by[i], d = Math.sqrt(dx * dx + dy * dy) * ir[i];
          if (d < near) near = d;
          const b = d - i * layer; D[i] = b; if (b < best) best = b;     // a later squirt lies over an earlier one, until they are stirred
        }
        acc.fill(0); let sum = 0;
        for (let i = 0; i < nb; i++) { const t = (D[i] - best) * k; let w = 1 / (1 + t * t); w *= w; acc[of[i]] += w; sum += w; }
        const cover = sat((1 + g - near) * Math.max(k, 1.4) * (base ? 1 : 1.6) + 0.5), fresh = base ? cover / sum : 1 / sum;
        let off = 0, l0 = 0, l1 = 0, l2 = 0;
        for (let c = 0; c < nc; c++) {
          let w = acc[c] * fresh; if (c === bi) w += 1 - cover;
          w += (share[c] - w) * settle;
          const d = w - share[c]; off += d * d;
          const L = logc[c]; l0 += w * L[0]; l1 += w * L[1]; l2 += w * L[2];
        }
        let m = 1 - Math.sqrt(off / far); m = m <= 0 ? 0 : m * Math.sqrt(m);
        let r = Math.exp(l0 + m * corr[0]) - EPS, gg = Math.exp(l1 + m * corr[1]) - EPS, b = Math.exp(l2 + m * corr[2]) - EPS;
        let a = 255;
        if (!base && cover < 1) { if (pud) a = cover * 255; else { r = under[0] + (r - under[0]) * cover; gg = under[1] + (gg - under[1]) * cover; b = under[2] + (b - under[2]) * cover; } }
        data[o] = r; data[o + 1] = gg; data[o + 2] = b; data[o + 3] = a;
      }
    }
  };
}

// Called after a render that plays a mix (the first Mix, or a scored one with fresh paint in the bowl).
// Without a canvas, or with reduced motion, the SVG's own swirl plays as before.
export function startSwirl(root) {
  const svg = root.querySelector('.pmsvg'), box = svg && svg.parentNode;
  if (!svg || !box || still()) return;
  const sc = scene(svg); if (!sc) return;
  const canvas = document.createElement('canvas'), ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;
  const place = () => {
    const a = svg.getBoundingClientRect(), b = box.getBoundingClientRect(), vb = svg.viewBox.baseVal, s = a.width / vb.width, half = sc.pud ? PUDDLE : BOWL.r - 0.9, d = 2 * half * s;
    const edge = sc.pud ? `clip-path:${outline(sc.pud, half, s)}` : 'border-radius:50%';
    canvas.style.cssText = `position:absolute;left:${(a.left - b.left + (BOWL.x - vb.x) * s - d / 2).toFixed(2)}px;top:${(a.top - b.top + (BOWL.y - vb.y) * s - d / 2).toFixed(2)}px;width:${d.toFixed(2)}px;height:${d.toFixed(2)}px;${edge};pointer-events:none;visibility:${canvas.style.visibility || 'hidden'}`;
    return d;
  };
  canvas.className = 'pmstir'; canvas.setAttribute('aria-hidden', 'true');
  let N = Math.max(96, Math.min(184, Math.round(place() * Math.min(2, window.devicePixelRatio || 1) / 8) * 8));
  let draw, img;
  const size = n => { N = n; canvas.width = canvas.height = N; img = ctx.createImageData(N, N); draw = painter(sc, N); };
  size(N);
  svg.after(canvas);
  // the palette knife working the paint, drawn over it while a stroke runs (the slow mix only)
  const knife = sc.dur >= KNIFE_FROM, half = sc.pud ? PUDDLE : BOWL.r - 0.9;
  const blade = u => {
    if (!knife) return; const { j, f } = knifeAt(u), S = KS[j]; if (!S || u >= 1) return;
    const q = N / (2 * half), t = (-1.25 + 2.5 * f) * BOWL.r * Math.sign(S.a), nx = -S.dy, ny = S.dx;
    const x = (half + nx * S.c + S.dx * t) * q, y = (half + ny * S.c + S.dy * t) * q, L = BOWL.r * 0.9 * q, W = BOWL.r * 0.3 * q;
    const fade = Math.min(1, f * 6, (1 - f) * 6);
    ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * fade; ctx.translate(x, y); ctx.rotate(Math.atan2(S.dy, S.dx) + Math.PI / 2 + 0.35);
    ctx.lineWidth = Math.max(1, q * 0.9); ctx.strokeStyle = '#1f2a44';
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(W * 0.25, W * 0.3, W, L / 2, 0, 0, Math.PI * 2); ctx.fill();   // its shadow
    const g = ctx.createLinearGradient(-W, 0, W, 0); g.addColorStop(0, '#e9ecf1'); g.addColorStop(0.55, '#b9c0cb'); g.addColorStop(1, '#8f97a4');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -L / 2); ctx.quadraticCurveTo(W * 0.95, -L * 0.3, W * 0.8, L * 0.05); ctx.lineTo(W * 0.12, L / 2); ctx.lineTo(-W * 0.12, L / 2); ctx.lineTo(-W * 0.8, L * 0.05); ctx.quadraticCurveTo(-W * 0.95, -L * 0.3, 0, -L / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(-W * 0.18, L / 2, W * 0.36, L * 0.8); ctx.strokeRect(-W * 0.18, L / 2, W * 0.36, L * 0.8);   // the neck, going off the board
    ctx.restore();
  };
  const t0 = performance.now();
  let raf = 0, shown = false, slow = 0, frames = 0;
  const frame = ms => {
    const u = (ms - sc.delay) / sc.dur;
    if (u < 0) return true;
    if (!shown) { shown = true; place(); canvas.style.visibility = 'visible'; svg.classList.add('live'); }
    const a = performance.now();
    draw(Math.min(1, u), img.data); ctx.putImageData(img, 0, 0); blade(Math.min(1, u));
    // a phone that can't keep up paints a smaller picture rather than drop frames
    if (++frames <= 4 && performance.now() - a > 9 && ++slow === 2 && N > 104) { size(Math.round(N * 0.62 / 8) * 8); draw(Math.min(1, u), img.data); ctx.putImageData(img, 0, 0); }   // resizing clears it
    return u < 1;
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; canvas.remove(); svg.classList.remove('live'); };
  const tick = () => { raf = 0; if (!canvas.isConnected) return; if (frame(performance.now() - t0)) raf = requestAnimationFrame(tick); else stop(); };
  raf = requestAnimationFrame(tick);
  // for tests and filming: hold the stir at a moment (ms since the render)
  canvas.pmSeek = ms => { cancelAnimationFrame(raf); raf = 0; if (!frame(ms)) stop(); };
}
