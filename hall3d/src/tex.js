// Every surface's texture is drawn here on a canvas (plaster, oak, stone, the dome's coffers, the lettering),
// so the hall needs no picture files but the paintings themselves.
import * as THREE from 'three';
import { rng } from './geo.js';

export const INK = '#1c2a4a', PARCH = '#f2e6cc';
export const FONT_D = '"Titan One", "Arial Black", sans-serif', FONT_T = 'Karla, "Helvetica Neue", Arial, sans-serif';

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c, o = {}) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = o.aniso || 1;
  t.generateMipmaps = o.mip !== false;
  t.minFilter = o.mip === false ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter;
  if (o.data) t.colorSpace = THREE.NoColorSpace;      // a mask, not a color
  t.needsUpdate = true;
  return t;
};

// A surface's canvas is drawn once and kept: the game can draw them ahead of the first visit (warmTextures), a few at a time
const drawn = new Map();
const kept = (id, draw) => { let c = drawn.get(id); if (!c) drawn.set(id, c = draw()); return c; };

// noise that repeats every `size` pixels: a few layers of smoothed random values
function tileNoise(size, cells, seed) {
  const R = rng(seed), g = new Float32Array(cells * cells);
  for (let i = 0; i < g.length; i++) g[i] = R();
  const out = new Float32Array(size * size), k = cells / size;
  // where each column falls among the cells, worked out once (the same sums as doing it per pixel)
  const X0 = new Int32Array(size), X1 = new Int32Array(size), TX = new Float64Array(size);
  for (let x = 0; x < size; x++) {
    const f = x * k, i = Math.floor(f), t = f - i;
    X0[x] = i; X1[x] = (i + 1) % cells; TX[x] = t * t * (3 - 2 * t);
  }
  for (let y = 0; y < size; y++) {
    const r0 = X0[y] * cells, r1 = X1[y] * cells, ty = TX[y], o = y * size;
    for (let x = 0; x < size; x++) {
      const tx = TX[x], a = g[r0 + X0[x]], b = g[r0 + X1[x]], c = g[r1 + X0[x]], d = g[r1 + X1[x]];
      out[o + x] = a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
    }
  }
  return out;
}
function fbm(size, seed, layers) {
  const out = new Float32Array(size * size);
  let sum = 0;
  for (const [cells, amp] of layers) {
    const n = tileNoise(size, cells, seed + cells * 7);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    sum += amp;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}

// painted plaster: nearly white, it multiplies the wall's own color
export function plaster(aniso) {
  const c = kept('plaster', () => {
    const S = 256, c = canvas(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
    const n = fbm(S, 11, [[4, 0.5], [16, 0.3], [64, 0.35], [128, 0.3]]);
    for (let i = 0; i < S * S; i++) {
      const v = 232 + (n[i] - 0.5) * 46;
      im.data[i * 4] = v; im.data[i * 4 + 1] = v; im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return c;
  });
  return tex(c, { repeat: true, aniso });
}

// Size of one repeat in metres. Wood and stone supply their own colors. The two
// monochrome maps pick up the room's paint from the wall's vertex colors.
export const WALL_FINISH = {
  walnut: { w: 1.7, h: 4.55, color: '#80482e' },
  venetian: { w: 3.6, h: 3.6 },
  damask: { w: 0.66, h: 0.88 },
  marble: { w: 4.8, h: 4.55, color: '#fffaf4' }
};

// A continuous map keeps stripes and limewash aligned across the curved
// openings in a hall. Galleries apply both directly to their flat walls.
export const HALL_MAPS = {
  ...WALL_FINISH, stripe: { w: 0.42, h: 1.7 }, limewash: { w: 3.2, h: 3.2 }
};

// A half-drop silk repeat. Each palmette and its curling stems are mirrored about the stalk.
function damask(x) {
  x.fillStyle = '#cacaca';
  x.fillRect(0, 0, 256, 256);
  const leaf = new Path2D('M0 54 C-4 38 -24 30 0 4 C24 30 4 38 0 54 M4 64 Q12 30 39 34 Q26 38 32 46 Q22 46 4 64 M4 80 C27 41 56 60 46 70 C36 80 35 66 41 65 Q28 61 4 80 M2 97 Q15 70 35 77 Q27 93 2 97');
  const stem = new Path2D('M0 122 C9 87 70 103 74 48 C77 8 37 9 45 26 C52 37 64 22 55 21 M0 108 Q64 95 59 57 Q56 39 70 38 M0 117 L0 42');
  x.lineCap = 'round'; x.lineWidth = 3.4;
  for (const [cx, cy] of [[128, 0], [128, 256], [0, 128], [256, 128]]) {
    for (const dir of [-1, 1]) {
      x.save(); x.translate(cx, cy - 64); x.scale(dir, 1);
      x.fillStyle = '#f6f6f6'; x.strokeStyle = '#ededed';
      x.fill(leaf); x.stroke(stem);
      x.fill(new Path2D('M61 84 Q91 68 86 33 Q98 49 99 47 Q101 74 61 84 M20 103 Q52 83 75 95 Q54 113 20 103'));
      x.restore();
    }
  }
  x.fillStyle = '#ffffff21';
  for (let u = 0; u < 256; u += 2) x.fillRect(u, 0, 1, 256);
}

export function wallMap(id, aniso) {
  const S = id === 'marble' ? 512 : 256, c = canvas(S, S), x = c.getContext('2d');
  if (id === 'stripe') {
    x.fillStyle = '#ececec'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#bfbfbf'; x.fillRect(S / 4, 0, S / 2, S);
  } else if (id === 'damask') damask(x);
  else {
    const im = x.createImageData(S, S), rand = rng(429);
    const a = fbm(S, 37, [[4, 1], [8, 0.45], [16, 0.18], [64, 0.09]]);
    const b = fbm(S, 75, [[6, 1], [18, 0.48], [48, 0.23], [112, 0.12]]);
    for (let i = 0; i < S * S; i++) {
      const u = i % S / S, v = (i / S | 0) / S, p = a[i] - 0.5, q = b[i] - 0.5;
      let r, g, blue;
      if (id === 'limewash') {
        const v = 221 + 93 * p + 37 * q + 7 * (rand() - 0.5);
        r = v + 4; g = v; blue = v - 4;
      } else if (id === 'walnut') {
        // Long, gently deflected ribbons of grain with darker pores.
        const grain = (u + p * 0.09 + q * 0.012) * Math.PI * 2;
        r = g = blue = 211 + 26 * Math.sin(grain * 4) + 17 * Math.sin(grain * 19)
          + 11 * Math.sin(grain * 51) + 8 * Math.sin(grain * 103) - rand() * 10;
      } else if (id === 'marble') {
        // Fold broad diagonal bands into smoky veins, with fine branching ochre seams.
        const d = u + v + p * 0.46 + q * 0.18;
        const seam = d - Math.round(d), branch = d * 2 + q * 0.5;
        const gray = Math.max(0, 1 - Math.abs(seam) * 19) ** 2 * (0.82 + p + q);
        const thread = Math.max(0, 1 - Math.abs(branch - Math.round(branch)) * 61) * (0.7 - p);
        const gold = Math.max(0, 1 - Math.abs(seam + p * 0.17 - q * 0.28) * 96) * (0.73 - q);
        blue = 235 + p * 46 + q * 36 - 66 * gray - 54 * thread - 101 * gold;
        g = blue + gold * 39 - gray * 6;
        r = blue + gold * 72 - gray * 9;
      } else {
        // Burnished lime plaster, with pale clouds and the broken edges of trowel strokes.
        r = g = blue = 218 + 66 * p + 50 * q + 9 * Math.tanh(22 * (p + q)) + 5 * (rand() - 0.5);
      }
      im.data[i * 4] = r; im.data[i * 4 + 1] = g; im.data[i * 4 + 2] = blue; im.data[i * 4 + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    if (id === 'marble') {
      // Fine vertical joints between full-height slabs.
      for (const u of [0, S / 2]) {
        x.fillStyle = '#3926152b'; x.fillRect(u, 0, 1, S);
        x.fillStyle = '#ffffff65'; x.fillRect(u + 1, 0, 1, S);
      }
    }
    if (id === 'venetian') {
      // Overlapping passes of a rounded steel blade. Wrap them over both seams.
      for (let i = 0; i < 530; i++) {
        const u = rand() * S, v = rand() * S, angle = rand() * Math.PI, length = 8 + rand() * 18;
        x.fillStyle = rand() < 0.55 ? '#fff2' : '#0000000a';
        for (const left of [u, u + (u < S / 2 ? S : -S)]) for (const top of [v, v + (v < S / 2 ? S : -S)]) {
          x.beginPath(); x.ellipse(left, top, length, length * 0.36, angle, 0, Math.PI); x.fill();
        }
      }
    }
  }
  return tex(c, { repeat: true, aniso });
}

// polished stone for the hall's floor: warm and pale, with soft veins, laid in big slabs (one tile is 2 x 2 slabs)
export function stone(aniso) {
  const c = kept('stone', () => {
    const S = 512, c = canvas(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
    const a = fbm(S, 5, [[3, 0.6], [8, 0.5], [32, 0.3], [128, 0.22]]);
    const b = fbm(S, 23, [[4, 0.7], [12, 0.4], [48, 0.2]]);
    const R = rng(91), slab = [0.97 + R() * 0.06, 0.97 + R() * 0.06, 0.97 + R() * 0.06, 0.97 + R() * 0.06];
    for (let i = 0; i < S * S; i++) {
      const px = i % S, py = (i / S) | 0, h = S / 2;
      // veins where one noise field crosses its middle
      const vein = Math.max(0, 1 - Math.abs(b[i] - 0.5) * 26);
      let v = 0.86 + (a[i] - 0.5) * 0.3 - vein * 0.09;
      v *= slab[(px < h ? 0 : 1) + (py < h ? 0 : 2)];
      const jx = Math.min(px % h, h - (px % h)), jy = Math.min(py % h, h - (py % h)), j = Math.min(jx, jy);
      if (j < 1.5) v *= 0.8; else if (j < 2.5) v *= 0.93;
      im.data[i * 4] = Math.min(255, 255 * v); im.data[i * 4 + 1] = Math.min(255, 247 * v); im.data[i * 4 + 2] = Math.min(255, 232 * v); im.data[i * 4 + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return c;
  });
  return tex(c, { repeat: true, aniso });
}

// The wing floor is a fan of triangles. Tile the polished stone itself so checks cross triangle edges.
export function checkedStone(base) {
  const h = base.image.width / 2, c = canvas(2 * h, 2 * h), x = c.getContext('2d');
  x.drawImage(base.image, 0, 0);
  x.fillStyle = 'rgba(0,0,0,.58)';
  x.fillRect(0, 0, h, h); x.fillRect(h, h, h, h);
  return tex(c, { repeat: true, aniso: base.anisotropy });
}

// a herringbone oak floor. One tile is 20 x 20 plank widths and repeats both ways (see the notes in build.js for its size on the floor)
export function oak(aniso) {
  const c = kept('oak', () => {
    const S = 1024, U = 20, n = 5, px = S / U;
    const c = canvas(S, S), x = c.getContext('2d'), R = rng(77);
    x.fillStyle = '#8a5f35'; x.fillRect(0, 0, S, S);
    const plank = (gx, gy, w, h) => {
      const tone = R(), warm = R();
      const l = 0.86 + tone * 0.26;
      const col = `rgb(${Math.round((176 + warm * 14) * l)},${Math.round((126 + warm * 6) * l)},${Math.round(74 * l)})`;
      for (const ox of [-U, 0, U]) for (const oy of [-U, 0, U]) {
        const X = (gx + ox) * px, Y = (gy + oy) * px, W = w * px, H = h * px;
        if (X > S || Y > S || X + W < 0 || Y + H < 0) continue;
        x.fillStyle = col; x.fillRect(X, Y, W, H);
        // the grain runs along the plank
        x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
        const G = rng(Math.floor(tone * 1e6) + 3);
        for (let i = 0; i < 9; i++) {
          x.strokeStyle = `rgba(${G() < 0.5 ? '60,34,12' : '255,226,170'},${0.05 + G() * 0.08})`;
          x.lineWidth = 0.6 + G() * 1.6;
          x.beginPath();
          if (w > h) { const yy = Y + G() * H; x.moveTo(X, yy); x.bezierCurveTo(X + W * 0.3, yy + (G() - 0.5) * 6, X + W * 0.7, yy + (G() - 0.5) * 6, X + W, yy + (G() - 0.5) * 4); }
          else { const xx = X + G() * W; x.moveTo(xx, Y); x.bezierCurveTo(xx + (G() - 0.5) * 6, Y + H * 0.3, xx + (G() - 0.5) * 6, Y + H * 0.7, xx + (G() - 0.5) * 4, Y + H); }
          x.stroke();
        }
        x.restore();
        x.strokeStyle = 'rgba(46,26,10,0.55)'; x.lineWidth = 1.4; x.strokeRect(X + 0.5, Y + 0.5, W - 1, H - 1);
        x.strokeStyle = 'rgba(255,230,180,0.10)'; x.lineWidth = 1; x.strokeRect(X + 2, Y + 2, W - 4, H - 4);
      }
    };
    // planks lying flat step up to the right; the upright ones fill between them
    for (let k = -U; k < U * 2; k++) for (let j = -2; j <= 2; j++) {
      const hx = k + 2 * n * j, hy = k;
      const mod = v => ((v % U) + U) % U;
      if (k >= 0 && k < U) {
        if (hx >= 0 && hx < U) plank(mod(hx), mod(hy), n, 1);
        const vx = k + n + 2 * n * j, vy = k - n + 1;
        if (vx >= 0 && vx < U) plank(mod(vx), mod(vy), 1, n);
      }
    }
    return c;
  });
  return tex(c, { repeat: true, aniso });
}

// Polished terrazzo with angular chips in a warm stone base.
export function terrazzo(aniso) {
  const c = kept('terrazzo', () => {
    const S = 256, c = canvas(S, S), x = c.getContext('2d'), random = rng(51);
    const colors = ['#f4e9d6', '#b3a390', '#8e654e', '#80635e', '#55645e', '#604d46'];
    x.fillStyle = '#d7c9b4';
    x.fillRect(0, 0, S, S);
    for (let i = 0; i < 170; i++) {
      const radius = 1 + random() ** 2 * 6, angle = random() * Math.PI * 2;
      const px = radius + random() * (S - radius * 2), py = radius + random() * (S - radius * 2);
      x.fillStyle = colors[Math.floor(random() * colors.length)];
      x.beginPath();
      for (let j = 0; j < 5; j++) {
        const a = angle + j * Math.PI * 2 / 5, d = radius * (0.55 + random() * 0.45);
        x.lineTo(px + Math.cos(a) * d, py + Math.sin(a) * d);
      }
      x.closePath();
      x.fill();
    }
    return c;
  });
  return tex(c, { repeat: true, aniso });
}

// Alternating squares of walnut planks with dark joints and fine grain.
export function parquet(aniso) {
  const c = kept('parquet', () => {
    const S = 256, c = canvas(S, S), x = c.getContext('2d'), random = rng(83);
    const square = S / 2, plank = square / 4;
    const colors = ['#8d5e3c', '#a06d47', '#875437', '#966140', '#a77550'];
    x.fillStyle = '#503322';
    x.fillRect(0, 0, S, S);
    for (let row = 0; row < 2; row++) for (let col = 0; col < 2; col++) {
      x.save();
      x.translate(square * (col + 0.5), square * (row + 0.5));
      if ((row + col) % 2) x.rotate(Math.PI / 2);
      x.translate(-square / 2, -square / 2);
      for (let i = 0; i < 4; i++) {
        const y = i * plank;
        x.fillStyle = colors[Math.floor(random() * colors.length)];
        x.fillRect(1, y + 1, square - 2, plank - 2);
        for (let j = 0; j < 7; j++) {
          const gy = y + 4 + random() * (plank - 8);
          x.strokeStyle = random() < 0.5 ? 'rgba(49,25,13,.17)' : 'rgba(230,177,120,.20)';
          x.beginPath();
          x.moveTo(2, gy);
          x.bezierCurveTo(square * 0.35, gy + 2, square * 0.72, gy - 2, square - 2, gy);
          x.stroke();
        }
      }
      x.restore();
    }
    return c;
  });
  return tex(c, { repeat: true, aniso });
}

// one sunk panel of the dome, repeated
export function coffer() {
  const S = 256, c = canvas(S, S), x = c.getContext('2d');
  x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, S, S);
  const step = (m, top, side, bottom, face) => {
    const a = m, b = S - m;
    x.fillStyle = face; x.fillRect(a, a, b - a, b - a);
    const w = 14;
    x.fillStyle = top; x.beginPath(); x.moveTo(a, a); x.lineTo(b, a); x.lineTo(b - w, a + w); x.lineTo(a + w, a + w); x.fill();
    x.fillStyle = bottom; x.beginPath(); x.moveTo(a, b); x.lineTo(b, b); x.lineTo(b - w, b - w); x.lineTo(a + w, b - w); x.fill();
    x.fillStyle = side; x.beginPath(); x.moveTo(a, a); x.lineTo(a + w, a + w); x.lineTo(a + w, b - w); x.lineTo(a, b); x.fill();
    x.beginPath(); x.moveTo(b, a); x.lineTo(b - w, a + w); x.lineTo(b - w, b - w); x.lineTo(b, b); x.fill();
  };
  // lit from below (the light sits behind the cornice): the upper step of each recess is bright, the lower in shade
  step(26, '#ffffff', '#d2d2d2', '#a9a9a9', '#dcdcdc');
  step(58, '#f6f6f6', '#c4c4c4', '#9e9e9e', '#cfcfcf');
  x.fillStyle = '#e6e6e6'; x.beginPath(); x.arc(S / 2, S / 2, 20, 0, 7); x.fill();
  x.fillStyle = '#b5b5b5'; x.beginPath(); x.arc(S / 2, S / 2 + 2, 11, 0, 7); x.fill();
  x.fillStyle = '#f2f2f2'; x.beginPath(); x.arc(S / 2, S / 2, 9, 0, 7); x.fill();
  return tex(c, { repeat: true, aniso: 4 });
}

// one pane of a gallery's roof light, repeated: bright frosted glass in a dark glazing bar
export function glass() {
  const S = 128, c = canvas(S, S), x = c.getContext('2d');
  x.fillStyle = '#5b5448'; x.fillRect(0, 0, S, S);
  const g = x.createRadialGradient(S / 2, S / 2, S * 0.1, S / 2, S / 2, S * 0.72);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.6, '#fff6e2'); g.addColorStop(1, '#efdcb8');
  x.fillStyle = g; x.fillRect(4, 4, S - 8, S - 8);
  return tex(c, { repeat: true, aniso: 4 });
}

// a ball lit the way everything shiny in the hall is lit: a bright window up and to the left, a glow from below
function ball(S, paint) {
  const c = canvas(S, S), x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, S, S);
  paint(x, S);
  const t = tex(c, { mip: true });
  return t;
}
export function matcaps() {
  const gloss = ball(256, (x, S) => {
    let g = x.createRadialGradient(S * 0.5, S * 0.5, 0, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0, '#8f8f8f'); g.addColorStop(0.6, '#6e6e6e'); g.addColorStop(0.86, '#454545'); g.addColorStop(1, '#2a2a2a');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    // the light from above
    g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(255,255,255,0.42)'); g.addColorStop(0.45, 'rgba(255,255,255,0.05)'); g.addColorStop(1, 'rgba(0,0,0,0.3)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    g = x.createRadialGradient(S * 0.36, S * 0.24, 0, S * 0.36, S * 0.24, S * 0.34);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    g = x.createRadialGradient(S * 0.7, S * 0.84, 0, S * 0.7, S * 0.84, S * 0.3);
    g.addColorStop(0, 'rgba(255,240,215,0.35)'); g.addColorStop(1, 'rgba(255,240,215,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
  });
  const clay = ball(256, (x, S) => {
    let g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, '#f2f2f2'); g.addColorStop(0.35, '#c9c9c9'); g.addColorStop(0.75, '#8a8a8a'); g.addColorStop(1, '#666');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    g = x.createRadialGradient(S * 0.5, S * 0.5, S * 0.2, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.3)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    g = x.createRadialGradient(S * 0.4, S * 0.22, 0, S * 0.4, S * 0.22, S * 0.4);
    g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
  });
  return { gloss, clay };
}

// ---- lettering ----

const fit = (x, text, font, size, maxW, min = 10) => {
  let s = size;
  for (;;) { x.font = font.replace('%', s); if (x.measureText(text).width <= maxW || s <= min) return s; s -= 2; }
};

// A sheet of equal cells, each drawn once and then used as a patch of one texture.
export class Sheet {
  constructor(w, h, cw, ch, o = {}) {
    this.w = w; this.h = h; this.cw = cw; this.ch = ch; this.cols = Math.floor(w / cw); this.rows = Math.floor(h / ch);
    this.c = canvas(w, h); this.x = this.c.getContext('2d');
    this.n = 0; this.o = o; this.held = [];      // what is lettered in each cell (a drawing's key), so it is not drawn twice
    // a mask sheet is white lettering on black: its brightness is how solid the lettering is (see mats.js, title)
    this.tex = tex(this.c, { aniso: o.aniso || 4, data: !!o.mask });
    this.wipe(0, 0, w, h);
  }
  wipe(X, Y, w, h) { const x = this.x; if (this.o.mask) { x.fillStyle = '#000'; x.fillRect(X, Y, w, h); } else x.clearRect(X, Y, w, h); }
  get room() { return this.cols * this.rows - this.n; }
  // draw(x, w, h) paints one cell; the answer is its corner of the sheet: [u0, v0, u1, v1], v measured upwards as three.js does
  add(draw) {
    const i = Math.min(this.n, this.cols * this.rows - 1); this.n++;
    const X = (i % this.cols) * this.cw, Y = Math.floor(i / this.cols) * this.ch, x = this.x, e = 0.75;      // e: stay off the neighbours
    const at = [(X + e) / this.w, 1 - (Y + this.ch - e) / this.h, (X + this.cw - e) / this.w, 1 - (Y + e) / this.h];
    if (draw.key && this.held[i] === draw.key) return at;
    this.held[i] = draw.key;
    x.save(); x.beginPath(); x.rect(X, Y, this.cw, this.ch); x.clip(); this.wipe(X, Y, this.cw, this.ch); x.translate(X, Y);
    draw(x, this.cw, this.ch);
    x.restore();
    this.tex.needsUpdate = true;
    return at;
  }
  clear() { this.n = 0; }                 // from the first cell again: a cell with the same words in it stays as it is
  forget() { this.held.length = 0; }      // the letters themselves changed (a font arrived): draw every cell again
}

// the board over an arch: the room's name, the game's own way (parchment, navy letters)
// a room's own lettering (the player's pick), with the game's own behind it
const keyed = (draw, ...key) => Object.assign(draw, { key: JSON.stringify(key) });
const fam = f => (f ? `"${f}", ` : '') + FONT_D;
export const drawPlaque = (name, edge, font) => keyed((x, w, h) => {
  const FONT_D = fam(font);
  x.fillStyle = PARCH; x.fillRect(0, 0, w, h);
  x.fillStyle = edge || INK; x.fillRect(0, h - 16, w, 16);
  x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle';
  const mid = (h - 16) / 2;
  const s = fit(x, name, `400 %px ${FONT_D}`, Math.round(h * 0.56), w - 90);
  x.font = `400 ${s}px ${FONT_D}`;
  x.fillText(name, w / 2, mid + s * 0.04);
}, name, edge, font);

// the card beside a picture
export const drawLabel = (name, line, font) => keyed((x, w, h) => {
  const FONT_D = fam(font);
  x.fillStyle = '#f6eedc'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(28,42,74,0.35)'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, w - 3, h - 3);
  x.fillStyle = INK; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  const s = fit(x, name, `400 %px ${FONT_D}`, 44, w - 40);
  x.font = `400 ${s}px ${FONT_D}`; x.fillText(name, 20, h * 0.5);
  x.fillStyle = '#4a4a55';
  const s2 = fit(x, line, `700 %px ${FONT_T}`, 28, w - 40);
  x.font = `700 ${s2}px ${FONT_T}`; x.fillText(line, 20, h * 0.5 + 38);
}, name, line, font);

// a room's name lettered straight onto its wall (clear background): the name big, a short bar, then a line or two about it
const wrapText = (x, text, font, size, maxW) => {
  // on one line if it fits, else on two; the letters only get smaller if two lines are not enough
  for (let s = size; ; s -= 2) {
    x.font = font.replace('%', s);
    if (x.measureText(text).width <= maxW) return { s, rows: [text] };
    const words = text.split(' ');
    let best = null;
    for (let i = 1; i < words.length; i++) {
      const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
      const wa = x.measureText(a).width, wb = x.measureText(b).width;
      if (wa <= maxW && wb <= maxW && (!best || Math.abs(wa - wb) < best.d)) best = { d: Math.abs(wa - wb), rows: [a, b] };
    }
    if (best) return { s, rows: best.rows };
    if (s <= 20) return { s, rows: [text] };
  }
};
export const drawTitle = (name, lines, color, font) => keyed((x, w, h) => {
  const FONT_D = fam(font);
  const pad = 10, maxW = w - pad * 2, fontD = `400 %px ${FONT_D}`;
  x.fillStyle = color; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  const subs = lines.filter(Boolean);
  const lay = cap => {
    // the name on one line, or on two if that lets its letters be a good deal bigger
    const one = fit(x, name, fontD, cap, maxW);
    let rows = [name], s = one;
    const words = name.split(' ');
    for (let i = 1; i < words.length; i++) {
      const two = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
      const s2 = Math.min(fit(x, two[0], fontD, cap, maxW), fit(x, two[1], fontD, cap, maxW));
      if (s2 >= one * 1.25 && s2 > (rows.length === 2 ? s : 0)) { rows = two; s = s2; }
    }
    const out = [];
    let y = s * 0.80;
    rows.forEach((t, i) => { if (i) y += s * 1.04; out.push({ t, y, font: fontD.replace('%', s) }); });
    y += s * 0.24;
    const bar = y; y += 8;
    subs.forEach((line, i) => {
      const f = font ? fontD : `${i === 0 ? 700 : 500} %px ${FONT_T}`;
      const wr = wrapText(x, line, f, i === 0 ? 46 : 40, maxW);
      wr.rows.forEach((t, k) => { y += wr.s * (k === 0 ? 1.22 : 1.2); out.push({ t, y, font: f.replace('%', wr.s) }); });
      y += 4;
    });
    return { out, bar, total: y + 12 };
  };
  let L = lay(116);
  for (let cap = 104; L.total > h - 12 && cap >= 56; cap -= 12) L = lay(cap);
  const y0 = Math.max(4, (h - L.total) / 2);
  for (const r of L.out) { x.font = r.font; x.fillText(r.t, pad, y0 + r.y); }
  x.fillRect(pad, y0 + L.bar, 170, 8);
}, name, lines, color, font);

export const imageTexture = (im, aniso) => {
  const t = new THREE.Texture(im);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso || 1; t.needsUpdate = true;
  return t;
};

// The slow canvases, one per call, for drawing ahead of the first visit (no screen needed). Returns false when all are drawn.
const AHEAD = [['plaster', plaster], ['stone', stone], ['oak', oak], ['terrazzo', terrazzo], ['parquet', parquet]];
export function warmTextures() {
  const next = AHEAD.find(([id]) => !drawn.has(id));
  if (!next) return false;
  next[1](1).dispose();
  return true;
}
