// The player's own version of a painting, drawn onto a canvas for the 3D hall (src/hall3d.js) to hang on its walls.
// It looks exactly as paintingSvg draws it (src/paintings.js), from the colors the player mixed (S.pt.done[id].cols).
// A real painting is drawn by hand: an SVG drawn as an image may not load the brushwork pictures it points to.
import { PAPER, paintingSvg, loadArtwork } from './paintings.js';
import { BUILD } from './build.js';

const rgb = c => (c ? `rgb(${c[0]},${c[1]},${c[2]})` : PAPER);
const imgs = new Map(), paths = new Map();
const IMGS = 24;            // brushwork pictures kept ready: a full museum has hundreds, too much memory to hold for a phone

function load(src) {
  let p = imgs.get(src);
  if (!p) {
    p = new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = no; im.src = src; });
    p.catch(() => imgs.delete(src));
    imgs.set(src, p);
    if (imgs.size > IMGS) imgs.delete(imgs.keys().next().value);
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

const draw = (p, cols, px) => (p.art ? real(p, cols, px) : drawn(p, cols, px));

// The small copies (the museum's sheet of every picture) are kept on the phone once drawn. A full museum took half a
// minute to fill in at each visit: every painting's shapes and brushwork read and drawn again. Kept for one build only,
// since a new one may bring new art. Without storage they are simply drawn each time.
const SMALL = 256;          // the longest side of a copy worth keeping
const DB = 'paintmix.pics', STORE = 'small';
let shelf = null;           // a promise of { db, had: Map(key -> { px, jpg }) }, or of null
const openShelf = () => shelf || (shelf = new Promise(ok => {
  const none = () => ok(null);
  // Storage that never answers (Safari has done it) must not hold the pictures up. Counted from after the museum is built,
  // which can keep the phone busy for longer than this.
  setTimeout(() => setTimeout(none, 2000), 0);
  try {
    const rq = indexedDB.open(DB, 1);
    rq.onupgradeneeded = () => rq.result.createObjectStore(STORE);
    rq.onerror = rq.onblocked = none;
    rq.onsuccess = () => {
      const db = rq.result, had = new Map();
      try {
        const cur = db.transaction(STORE, 'readwrite').objectStore(STORE).openCursor();
        cur.onerror = none;
        cur.onsuccess = () => {
          const c = cur.result; if (!c) { ok({ db, had }); return; }
          if (String(c.key).startsWith(BUILD + '|')) had.set(c.key, c.value); else c.delete();
          c.continue();
        };
      } catch (e) { none(); }
    };
  } catch (e) { none(); }
}));
// Named by the colors themselves, so a painting done again never shows its old copy.
function keyOf(p, cols) {
  let h = 2166136261;
  for (const c of cols) for (const v of c || [-1]) h = Math.imul(h ^ (v + 1), 16777619);
  return `${BUILD}|${p.id}|${cols.length}|${h >>> 0}`;
}
async function unpack({ jpg, w, h }) {
  const url = URL.createObjectURL(new Blob([jpg], { type: 'image/jpeg' }));
  try {
    const im = new Image(); im.src = url; await im.decode();
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    cv.getContext('2d').drawImage(im, 0, 0, w, h);
    return cv;
  } finally { URL.revokeObjectURL(url); }
}
// Putting a copy by costs a little each time (the picture is packed as a JPEG), and a museum's worth at once made the
// first walk round stutter. So they wait until no picture has been drawn for a moment, then go one at a time.
const later = [];
let saving = 0, drew = 0;
const QUIET = 900, GAP = 180;
function saveNext() {
  saving = 0;
  if (!later.length) return;
  const wait = QUIET - (performance.now() - drew);
  if (wait > 0) { saving = setTimeout(saveNext, wait); return; }
  const [s, key, id, px, cv] = later.shift();
  const next = () => { if (!saving) saving = setTimeout(saveNext, GAP); };
  try {
    cv.toBlob(async b => {
      try {
        if (!b) return;
        const pic = { px, w: cv.width, h: cv.height, jpg: await b.arrayBuffer() }, st = s.db.transaction(STORE, 'readwrite').objectStore(STORE);
        for (const k of s.had.keys()) if (k !== key && k.startsWith(`${BUILD}|${id}|`)) { s.had.delete(k); st.delete(k); }      // its colors before
        s.had.set(key, pic); st.put(pic, key);
      } catch (e) { /* full, or closed: drawn again next time */ }
      next();
    }, 'image/jpeg', 0.92);
  } catch (e) { next(); }
}
function keep(s, key, id, px, cv) {
  later.push([s, key, id, px, cv]);
  drew = performance.now();
  if (!saving) saving = setTimeout(saveNext, QUIET);
}

// kept: false for someone else's museum, whose pictures are drawn and not put by.
export async function hallPicture(p, d, px, kept = true) {
  const cols = (d && d.cols) || [];
  if (px > SMALL || !kept) return draw(p, cols, px);
  const s = await openShelf(), key = keyOf(p, cols), was = s && s.had.get(key);
  if (was && was.px >= px) { try { return await unpack(was); } catch (e) { /* drawn afresh below */ } }
  const cv = await draw(p, cols, px);
  if (s) keep(s, key, p.id, px, cv);
  return cv;
}
