// The player's own version of a painting, drawn onto a canvas for the 3D hall (src/hall3d.js) to hang on its walls.
// It looks exactly as paintingSvg draws it (src/paintings.js), from the colors the player mixed (S.pt.done[id].cols).
// A real painting is drawn by hand: an SVG drawn as an image may not load the brushwork pictures it points to.
import { PAPER, paintingSvg, loadArtwork } from './paintings.js';

const rgb = c => (c ? `rgb(${c[0]},${c[1]},${c[2]})` : PAPER);
const imgs = new Map(), paths = new Map();

function load(src) {
  let p = imgs.get(src);
  if (!p) {
    p = new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = no; im.src = src; });
    p.catch(() => imgs.delete(src));
    imgs.set(src, p);
  }
  return p;
}
function shapesOf(p) {
  let s = paths.get(p.id);
  if (!s) {
    s = p.shapes.map(([i, el]) => { const m = /\sd="([^"]*)"/.exec(el); return [i, new Path2D(m ? m[1] : '')]; });
    paths.set(p.id, s);
  }
  return s;
}
function canvasFor(p, px) {
  const W = p.w || 200, H = p.h || 150, k = px / Math.max(W, H);
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(W * k)); cv.height = Math.max(1, Math.round(H * k));
  const x = cv.getContext('2d');
  x.scale(cv.width / W, cv.height / H);
  return { cv, x, W, H };
}

// A real painting: paper, each region in its mixed color, then the brushwork (lighter added, darker taken away).
async function real(p, cols, px) {
  const [pi, mi] = await Promise.all([load(`art/${p.art}-p.jpg`), load(`art/${p.art}-m.jpg`), loadArtwork(p)]);
  const { cv, x, W, H } = canvasFor(p, px);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  x.lineWidth = 0.6; x.lineJoin = 'round'; x.lineCap = 'round';
  for (const [i, path] of shapesOf(p)) {
    const c = rgb(cols[i]);
    x.fillStyle = c; x.strokeStyle = c;
    x.fill(path, 'evenodd'); x.stroke(path);
  }
  x.globalCompositeOperation = 'lighter'; x.drawImage(pi, 0, 0, W, H);
  x.globalCompositeOperation = 'difference'; x.drawImage(mi, 0, 0, W, H);
  x.globalCompositeOperation = 'source-over';
  return cv;
}

// A first painting (drawn shapes and ink lines): its own SVG, made standalone with the few rules it needs.
const STYLE = '<style>.ptshapes{stroke:#1c2a4a;stroke-width:.9;stroke-dasharray:3 2.5;stroke-linejoin:round;stroke-linecap:round}'
  + '.ptshapes .pton{stroke-width:.6;stroke-dasharray:none}.ptink{fill:none;stroke:#1c2a4a;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}'
  + '.ptink .dot{fill:#1c2a4a;stroke:none}</style>';
async function drawn(p, cols, px) {
  const { cv, x, W, H } = canvasFor(p, px);
  const svg = paintingSvg(p, cols, { cls: 'lg' }).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${cv.width}" height="${cv.height}" `).replace(/>/, '>' + STYLE);
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try { x.drawImage(await load(url), 0, 0, W, H); } finally { imgs.delete(url); URL.revokeObjectURL(url); }
  return cv;
}

export function hallPicture(p, d, px) {
  const cols = (d && d.cols) || [];
  return p.art ? real(p, cols, px) : drawn(p, cols, px);
}
