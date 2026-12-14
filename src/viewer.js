// A painting full screen, to admire up close: pinch or double-tap to zoom (up to MAX times), drag to look around,
// a mouse wheel too. Opened from the finished screen, the hall's close-up and the 3D hall's picture card.
// The painting is vector: while a finger moves it is moved by a CSS transform (cheap), and once it rests the SVG's
// viewBox is set to what is on screen, so the browser draws it again sharp at the new size.
import { paintingSvg } from './paintings.js';
import { HD } from './hd.js';

const MAX = 6, DOUBLE = 3, REST_MS = 90, HINT_KEY = 'pm-viewhint';
let V = null;                                                           // the open viewer, or null

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

const noGesture = e => e.preventDefault();
export const viewerOpen = () => !!V;

// p: the painting, cols: its colours, o: { title, sub, onClose }
export function openViewer(p, cols, o = {}) {
  if (V) closeViewer();
  const pw = p.w || 200, ph = p.h || 150;
  const root = document.createElement('div');
  root.className = 'pv';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', (o.title || p.name) + ', full screen');
  const hint = (+localStorage.getItem(HINT_KEY) || 0) < 3;
  if (hint) localStorage.setItem(HINT_KEY, (+localStorage.getItem(HINT_KEY) || 0) + 1);
  root.innerHTML = `<div class="pvst">${paintingSvg(p, cols, { cls: 'lg pvsvg', label: o.title || p.name })}</div>
    <button class="pvx" aria-label="Close">${CLOSE}</button>
    <div class="pvcap"><b>${esc(o.title || p.name)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</div>
    ${hint ? '<div class="pvhint">Pinch or double-tap to zoom</div>' : ''}`;
  document.body.appendChild(root);
  const st = root.querySelector('.pvst'), svg = st.querySelector('svg');
  svg.removeAttribute('preserveAspectRatio');
  V = { root, st, svg, pw, ph, o, s: 1, cx: pw / 2, cy: ph / 2, W: 1, H: 1, f: 1, at: null, pts: new Map(), moved: false, tap: 0, tapX: 0, tapY: 0, rest: 0, anim: 0 };
  root.querySelector('.pvx').addEventListener('click', e => { e.stopPropagation(); closeViewer(); });
  st.addEventListener('pointerdown', down);
  st.addEventListener('pointermove', move);
  st.addEventListener('pointerup', up);
  st.addEventListener('pointercancel', up);
  st.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('keydown', key, true);
  window.addEventListener('resize', fit);
  document.addEventListener('gesturestart', noGesture);   // iOS: never zoom the page itself
  fit();
  sharpen(p.art, svg);
  requestAnimationFrame(() => root.classList.add('on'));
}

// A real painting's brushwork comes in twice the size or more (art/hd/, tools/hd.py) for this view alone: loaded as it
// opens, and swapped in once both pictures are in, so the painting never shows half its brushwork.
function sharpen(id, svg) {
  if (!id || !HD.has(id)) return;
  const imgs = ['p', 'm'].map(s => [svg.querySelector(`image[href="art/${id}-${s}.jpg"]`), `art/hd/${id}-${s}.webp`]);
  if (imgs.some(([el]) => !el)) return;
  let left = imgs.length;
  for (const [el, url] of imgs) {
    const im = new Image();
    im.onload = () => { if (--left === 0 && svg.isConnected) { for (const [e, u] of imgs) e.setAttribute('href', u); svg.classList.add('hd'); } };
    im.src = url;
  }
}

export function closeViewer() {
  if (!V) return;
  const v = V; V = null;
  cancelAnimationFrame(v.anim); clearTimeout(v.rest);
  window.removeEventListener('keydown', key, true);
  window.removeEventListener('resize', fit);
  document.removeEventListener('gesturestart', noGesture);
  v.root.classList.remove('on'); v.root.classList.add('off');
  setTimeout(() => v.root.remove(), 200);
  if (v.o.onClose) v.o.onClose();
}

// ── Where it is: scale s (1 = the whole painting fits) and the painting point at the screen's middle (cx, cy) ─────────
function fit() {
  const v = V; if (!v) return;
  const r = v.st.getBoundingClientRect();
  v.W = Math.max(1, r.width); v.H = Math.max(1, r.height);
  v.f = Math.min(v.W / v.pw, v.H / v.ph) * 0.94;                        // a little room round it at full view
  clamp(); commit();
}
function clamp() {
  const v = V;
  v.s = Math.min(MAX, Math.max(1, v.s));
  const k = v.f * v.s;
  for (const [c, len, view] of [['cx', v.pw, v.W], ['cy', v.ph, v.H]]) {
    const half = view / 2 / k;
    v[c] = len <= 2 * half ? len / 2 : Math.min(len - half, Math.max(half, v[c]));
  }
}
// draw it sharp where it is: the viewBox shows exactly the screen
function commit() {
  const v = V, k = v.f * v.s;
  v.svg.setAttribute('viewBox', `${(v.cx - v.W / 2 / k).toFixed(3)} ${(v.cy - v.H / 2 / k).toFixed(3)} ${(v.W / k).toFixed(3)} ${(v.H / k).toFixed(3)}`);
  v.svg.style.transform = '';
  v.at = { s: v.s, cx: v.cx, cy: v.cy };
  v.root.classList.toggle('zoomed', v.s > 1.02);
}
// while moving: the last sharp drawing, moved and scaled to where it is now; sharp again once it rests
function show() {
  const v = V, a = v.at, k = v.f * v.s, sc = v.s / a.s;
  const tx = v.W / 2 - sc * v.W / 2 + (a.cx - v.cx) * k, ty = v.H / 2 - sc * v.H / 2 + (a.cy - v.cy) * k;
  v.svg.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${sc.toFixed(4)})`;
  v.root.classList.toggle('zoomed', v.s > 1.02);
  clearTimeout(v.rest);
  v.rest = setTimeout(() => { if (V === v && !v.pts.size && !v.anim) commit(); }, REST_MS);
}
// zoom to s keeping the painting point under screen point (x, y) where it is
function zoomAt(s, x, y) {
  const v = V, k0 = v.f * v.s;
  const px = v.cx + (x - v.W / 2) / k0, py = v.cy + (y - v.H / 2) / k0;
  v.s = Math.min(MAX, Math.max(1, s));
  const k = v.f * v.s;
  v.cx = px - (x - v.W / 2) / k; v.cy = py - (y - v.H / 2) / k;
  clamp();
}
// a smooth zoom (a double tap)
function glide(s, x, y) {
  const v = V, from = { s: v.s, cx: v.cx, cy: v.cy };
  zoomAt(s, x, y);
  const to = { s: v.s, cx: v.cx, cy: v.cy }, t0 = performance.now(), ms = 260;
  cancelAnimationFrame(v.anim);
  const step = t => {
    if (V !== v) return;
    const u = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - u, 3);
    // the scale by ratio, so the zoom feels even
    v.s = from.s * Math.pow(to.s / from.s, e); v.cx = from.cx + (to.cx - from.cx) * e; v.cy = from.cy + (to.cy - from.cy) * e;
    if (u < 1) { show(); v.anim = requestAnimationFrame(step); } else { v.anim = 0; commit(); }
  };
  v.anim = requestAnimationFrame(step);
}

// ── Fingers ───────────────────────────────────────────────────────────────────────────────────────────────────────
const local = e => { const r = V.st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
function pinch() {
  const [a, b] = [...V.pts.values()];
  return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
function down(e) {
  const v = V; if (!v) return;
  e.preventDefault();
  v.st.setPointerCapture(e.pointerId);
  if (v.anim) { cancelAnimationFrame(v.anim); v.anim = 0; }
  v.pts.set(e.pointerId, local(e));
  if (v.pts.size === 1) { v.moved = false; v.start = local(e); }
  if (v.pts.size === 2) { v.moved = true; v.pin = pinch(); }
  v.root.classList.add('hand');
}
function move(e) {
  const v = V; if (!v || !v.pts.has(e.pointerId)) return;
  const was = v.pts.get(e.pointerId), now = local(e);
  if (v.pts.size === 1) {
    if (!v.moved && Math.hypot(now.x - v.start.x, now.y - v.start.y) < 8) return;
    v.moved = true;
    const k = v.f * v.s;
    v.cx -= (now.x - was.x) / k; v.cy -= (now.y - was.y) / k;
    v.pts.set(e.pointerId, now);
    clamp(); show();
  } else {
    v.pts.set(e.pointerId, now);
    const p = pinch(), o = v.pin;
    // pan with the fingers' middle, then zoom about it
    const k = v.f * v.s;
    v.cx -= (p.x - o.x) / k; v.cy -= (p.y - o.y) / k;
    zoomAt(v.s * p.d / o.d, p.x, p.y);
    v.pin = p;
    show();
  }
}
function up(e) {
  const v = V; if (!v || !v.pts.has(e.pointerId)) return;
  const at = v.pts.get(e.pointerId);
  v.pts.delete(e.pointerId);
  if (v.pts.size === 1) { v.moved = true; return; }                     // one finger of a pinch lifted: carry on panning
  if (v.pts.size) return;
  v.root.classList.remove('hand');
  if (v.moved) { commit(); return; }
  // a tap: a second one soon after zooms in there (or back out); one alone shows or hides the name and the close button
  const t = performance.now();
  if (t - v.tap < 300 && Math.hypot(at.x - v.tapX, at.y - v.tapY) < 30) {
    clearTimeout(v.tapT); v.tap = 0;
    glide(v.s > 1.02 ? 1 : DOUBLE, at.x, at.y);
    return;
  }
  v.tap = t; v.tapX = at.x; v.tapY = at.y;
  v.tapT = setTimeout(() => { if (V === v) v.root.classList.toggle('bare'); }, 300);
}
function wheel(e) {
  const v = V; if (!v) return;
  e.preventDefault();
  const p = local(e), d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  zoomAt(v.s * Math.exp(-d * 0.0022), p.x, p.y);
  show();
}
function key(e) {
  if (!V) return;
  if (e.key === 'Escape') { closeViewer(); }
  else if (e.key === '+' || e.key === '=') glide(V.s * 1.6, V.W / 2, V.H / 2);
  else if (e.key === '-') glide(V.s / 1.6, V.W / 2, V.H / 2);
  else { if (e.key !== 'Tab') e.stopImmediatePropagation(); return; }   // nothing behind it moves while it is open
  e.preventDefault(); e.stopImmediatePropagation();
}
