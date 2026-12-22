// The guest book on its stand, just inside the great hall. Like the gifts, its parts join the hall's own meshes.
import { Matrix4 } from 'three';
import { lin, mul } from './geo.js';
import { stain, patch } from './kit.js';
import { FONT_D } from './tex.js';
import { group, part, box, ball, cyl, rod, path, ring } from './guestGifts.js';

const WOOD = '#8a4b2b', DARK = '#5d3020', BRASS = '#e6a342', COVER = '#b5332c', PAPER = '#fbf1da', INK = '#3a4a78';
const TILT = 0.5;       // the desk leans towards the reader

// The sign's words, in a cell of the wall lettering sheet.
export function bookLettering(sheet) {
  const [u0, v0, u1, v1] = sheet.add((x, w, h) => {
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `400 100px ${FONT_D}`;
    x.fillText('GUEST BOOK', w / 2, h / 2 + 4, w - 24);
  });
  const mid = (v0 + v1) / 2, half = (v1 - v0) * 0.125;
  return [[u0, mid - half], [u1, mid - half], [u1, mid + half], [u0, mid + half]];
}

// One page: rises out of the fold, then falls away to its outer edge.
function page(p, side, y, c) {
  const n = 8, W = 0.3, D = 0.2;
  const rise = t => y + 0.034 * Math.sin(Math.min(1, t * 1.25) * Math.PI) * (1 - t * 0.35) + 0.012 * (1 - t);
  part(p, 0, 0, 0, c, (g, col) => {
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n, xa = side * a * W, xb = side * b * W;
      const ca = mul(col, 0.74 + 0.3 * Math.min(1, a * 3.5)), cb = mul(col, 0.74 + 0.3 * Math.min(1, b * 3.5));
      g.quad([xa, rise(a), D], [xb, rise(b), D], [xb, rise(b), -D], [xa, rise(a), -D], { c: [ca, cb, cb, ca], face: [0, 9, 0] });
      g.quad([xa, y - 0.02, D], [xb, y - 0.02, D], [xb, rise(b), D], [xa, rise(a), D], { c: mul(col, 0.8), face: [0, 0, 9] });
    }
    g.quad([side * W, y - 0.02, D], [side * W, y - 0.02, -D], [side * W, rise(1), -D], [side * W, rise(1), D], { c: mul(col, 0.72), face: [side * 9, 0, 0] });
  });
  return (x, z) => [x * side, rise(x / W) + 0.004, z];
}

function model() {
  const g = group(null);
  // a stepped foot and a turned post
  cyl(g, 0, 0.035, 0, 0.29, 0.31, 0.07, DARK, 28);
  cyl(g, 0, 0.095, 0, 0.21, 0.25, 0.05, WOOD, 28);
  cyl(g, 0, 0.17, 0, 0.075, 0.15, 0.1, WOOD, 20);
  cyl(g, 0, 0.47, 0, 0.058, 0.075, 0.52, WOOD, 20);
  ball(g, 0, 0.5, 0, 0.092, 0.075, 0.092, WOOD);
  cyl(g, 0, 0.235, 0, 0.086, 0.086, 0.022, BRASS, 20);
  cyl(g, 0, 0.735, 0, 0.086, 0.066, 0.022, BRASS, 20);
  cyl(g, 0, 0.82, 0, 0.15, 0.06, 0.15, WOOD, 20);

  const desk = group(g, 0, 0.97, 0); desk.rotation.x = TILT;
  box(desk, 0, 0, 0, 0.8, 0.045, 0.56, WOOD);
  box(desk, 0, -0.032, 0, 0.72, 0.03, 0.48, DARK);
  box(desk, 0, 0.038, 0.262, 0.8, 0.055, 0.034, DARK);
  // the book, open at a page the guests have written on
  box(desk, 0, 0.034, 0.015, 0.66, 0.02, 0.44, COVER);
  const left = page(desk, -1, 0.062, PAPER), right = page(desk, 1, 0.062, PAPER);
  desk.children.slice(-2).forEach(n => { n.position.z = 0.015; });
  const line = (at, x0, x1, z, r = 0.0032, c = INK) => { const pts = []; for (let i = 0; i <= 6; i++) { const q = at(x0 + (x1 - x0) * i / 6, z + 0.004 * Math.sin(i * 2.6 + z * 40)); q[2] += 0.015; pts.push(q); } path(desk, pts, r, c); };
  for (let i = 0; i < 6; i++) line(left, 0.27, 0.07 + (i * 37 % 5) * 0.018, -0.135 + i * 0.05);
  line(left, 0.13, 0.06, 0.165, 0.005, COVER);
  for (let i = 0; i < 3; i++) line(right, 0.06, 0.25 - (i * 23 % 4) * 0.02, -0.135 + i * 0.05);
  line(right, 0.17, 0.25, 0.025, 0.005, '#2f7f74');
  // a ribbon down the fold and over the ledge
  path(desk, [[0.012, 0.082, -0.2], [0.012, 0.08, 0.05], [0.014, 0.085, 0.22], [0.02, 0.07, 0.288], [0.026, -0.05, 0.296]], 0.008, '#e6a342');
  // the pen, left on the page
  rod(desk, [0.09, 0.118, 0.17], [0.245, 0.112, 0.075], 0.011, '#253b6e');
  rod(desk, [0.075, 0.112, 0.179], [0.09, 0.118, 0.17], 0.006, BRASS);
  ring(desk, 0.36, 0.028, -0.2, 0.012, 0.004, BRASS);

  // the sign under the desk
  const sign = group(g, 0, 0.71, 0.255); sign.rotation.x = -0.12;
  box(sign, 0, 0, 0, 0.6, 0.155, 0.026, DARK);
  box(sign, 0, 0, 0.012, 0.565, 0.12, 0.014, PAPER);
  for (const s of [-1, 1]) rod(g, [s * 0.22, 0.785, 0.246], [s * 0.22, 0.86, 0.2], 0.008, BRASS);
  group(sign, 0, 0, 0.0215, (geo, rug, uv) => geo('title').quad([-0.265, -0.0497, 0], [0.265, -0.0497, 0], [0.265, 0.0497, 0], [-0.265, 0.0497, 0], { c: lin('#8f2520'), uv }));
  g.updateMatrixWorld();
  return g;
}

let made = null;
export function addBook(zone, matrix, uv) {
  made = made || model();
  patch(zone.geo('shade', matrix), 0, 0, 0.003, [[0, stain('#3b2a1c', 0.55)], [1, [1, 1, 1]]], 18, 0.52, 0.46);
  const m = new Matrix4();
  made.traverse(node => { if (node.draw) { m.multiplyMatrices(matrix, node.matrixWorld); node.draw(b => zone.geo(b, m), false, uv); } });
}
