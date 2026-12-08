// Perfect Palette: the drawing kit the later exhibits share. Everything returns SVG path data (a string) for
// paintings.js's P(colour, d), so a picture is still a list of flat shapes; the kit only makes them less stiff:
// smooth outlines through points, strokes with a body, brush dabs along a flow, and a seeded dice so a picture
// is the same on every phone.
// It imports nothing, so paintings.js can use it too.
export const n1 = v => +(+v).toFixed(1);
const f = n1;
// A seeded random number (mulberry32): rnd = dice(7); rnd() -> 0..1
export const dice = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// A smooth closed outline through the points (Catmull-Rom as cubic Béziers). k: how round (1 = full).
export function blob(pts, k = 1) {
  const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6 * k)} ${f(p1[1] + (p2[1] - p0[1]) / 6 * k)} ${f(p2[0] - (p3[0] - p1[0]) / 6 * k)} ${f(p2[1] - (p3[1] - p1[1]) / 6 * k)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}
// The smooth open line through the points, as the segment part of a path ("C…C…", no leading M).
function run(pts, k = 1) {
  const n = pts.length; let d = '';
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, n - 1)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6 * k)} ${f(p1[1] + (p2[1] - p0[1]) / 6 * k)} ${f(p2[0] - (p3[0] - p1[0]) / 6 * k)} ${f(p2[1] - (p3[1] - p1[1]) / 6 * k)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
// A smooth open line, for the ink layer: l(line(pts)).
export const line = (pts, k = 1) => `M${f(pts[0][0])} ${f(pts[0][1])}` + run(pts, k);
// A shape whose top edge runs smoothly through `top` (left to right) and whose other edges are the straight lines
// through `rest` (going back): hills, shores, a wave's back. edge(top, [[200,150],[0,150]]).
export const edge = (top, rest, k = 1) => line(top, k) + rest.map(p => `L${f(p[0])} ${f(p[1])}`).join('') + 'Z';
// A stroke with a body: the smooth line through pts, as wide as w (a number, or one per point), ends tapering to a
// point when taper (default) or cut square.
export function stroke(pts, w, taper = true) {
  const n = pts.length, ws = pts.map((_, i) => (Array.isArray(w) ? w[i] : w) * (taper && (i === 0 || i === n - 1) ? 0.05 : 1) / 2);
  const L = [], Rr = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, n - 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
    L.push([pts[i][0] - dy / m * ws[i], pts[i][1] + dx / m * ws[i]]); Rr.push([pts[i][0] + dy / m * ws[i], pts[i][1] - dx / m * ws[i]]);
  }
  Rr.reverse();
  return line(L) + `L${f(Rr[0][0])} ${f(Rr[0][1])}` + run(Rr) + 'Z';
}
// One brush dab: a short fat stroke at (x, y), `len` long and `w` wide, lying along angle a (radians), bent by `bend`.
export function dab(x, y, len, w, a, bend = 0) {
  const c = Math.cos(a), s = Math.sin(a), h = len / 2, x1 = x - c * h, y1 = y - s * h, x2 = x + c * h, y2 = y + s * h;
  const nx = -s, ny = c, b = bend * len;
  return `M${f(x1)} ${f(y1)}Q${f(x + nx * (w + b))} ${f(y + ny * (w + b))} ${f(x2)} ${f(y2)}Q${f(x - nx * (w - b))} ${f(y - ny * (w - b))} ${f(x1)} ${f(y1)}Z`;
}
// An ellipse as path data (so several can share one shape), turned by rot radians.
export function oval(cx, cy, rx, ry, rot = 0) {
  const c = Math.cos(rot), s = Math.sin(rot), p = (a, b) => `${f(cx + a * c - b * s)} ${f(cy + a * s + b * c)}`, d = rot * 180 / Math.PI;
  return `M${p(-rx, 0)}A${f(rx)} ${f(ry)} ${f(d)} 1 0 ${p(rx, 0)}A${f(rx)} ${f(ry)} ${f(d)} 1 0 ${p(-rx, 0)}Z`;
}
export const poly = pts => 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
export const box = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
// Brushwork gathered by colour and tone: add(key, tone, d), then shapes() gives one detail shape per colour and tone.
export const strokes = () => { const m = new Map(); return { add(k, t, d) { const id = k + '|' + t; m.set(id, (m.get(id) || '') + d); }, shapes() { return [...m].map(([id, d]) => { const [k, t] = id.split('|'); return [k, `<path d="${d}"/>`, +t, 1]; }); } }; };
