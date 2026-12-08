// Perfect Palette: the Holidays exhibit. Five original scenes round the year: New Year's fireworks, lanterns for
// the Lunar New Year, a basket of painted eggs, a jack-o'-lantern, and a tree with presents under it.
import { P, T, D, l, o, cloud } from './paintings.js';
import { dice, blob, line, edge, stroke, dab, oval, poly, box, strokes } from './artkit.js';

const TAU = Math.PI * 2;

// ---- Fireworks ----
function fireworks() {
  const rnd = dice(2027), S = [];
  // one burst: n rays that droop a little as they fall, each ending in a spark
  const burst = (cx, cy, r, n, rot, w, inner = 0.3) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = rot + i * TAU / n, c = Math.cos(a), s = Math.sin(a), g = r * 0.16;
      d += stroke([[cx + c * r * inner, cy + s * r * inner], [cx + c * r * 0.68, cy + s * r * 0.68 + g * 0.3], [cx + c * r, cy + s * r + g]], [w * 0.45, w, w * 0.5], false) + oval(cx + c * r * 1.1, cy + s * r * 1.1 + g * 1.35, w * 0.62, w * 0.62);
    }
    return d;
  };
  S.push(P('night', box(-2, -2, 204, 116)), D(P('night', box(-2, 56, 204, 58)), 0.05), D(P('night', box(-2, 76, 204, 38)), 0.05), D(P('night', box(-2, 94, 204, 20)), 0.06));
  let stars = ''; for (let i = 0; i < 26; i++) { const r = 0.35 + rnd() * 0.3; stars += oval(rnd() * 200, rnd() * 58, r, r); }
  S.push(D(P('white', stars), -0.15));
  // the rockets' trails, then the bursts back to front
  for (const [x, x2, y] of [[70, 62, 46], [130, 136, 38], [108, 104, 76], [168, 172, 72], [34, 28, 80]]) S.push(D(P('gold', stroke([[x, 110], [x + (x2 - x) * 0.2, 110 - (110 - y) * 0.2], [(x + x2) / 2, 110 - (110 - y) * 0.42]], [0.2, 0.55, 0.2])), -0.2));
  S.push(P('blue', burst(28, 78, 12, 10, 0.2, 1.7)), D(P('white', burst(28, 78, 5, 5, 0.5, 1.1, 0.1))));
  S.push(P('pink', burst(172, 70, 15, 12, 0.1, 1.8)), D(P('white', burst(172, 70, 6, 6, 0.4, 1.2, 0.1))));
  S.push(P('red', burst(136, 36, 27, 16, 0.2, 2.4)), P('pink', burst(136, 36, 14, 8, 0.4, 1.8, 0.2)));
  S.push(P('green', burst(104, 76, 16, 12, 0, 1.9)), D(P('gold', burst(104, 76, 7, 6, 0.3, 1.3, 0.1))));
  S.push(P('gold', burst(62, 44, 31, 18, 0.1, 2.5)), P('white', burst(62, 44, 15, 9, 0.3, 1.9, 0.15)), D(P('gold', oval(62, 44.6, 2.6, 2.6)), 0.4));
  // the skyline: far towers first, then the near ones with their lit windows
  const far = [[-2, 96, 16], [14, 88, 12], [26, 99, 14], [58, 92, 10], [86, 98, 16], [118, 90, 12], [150, 97, 14], [184, 91, 18]];
  for (const [x, y, w] of far) S.push(D(P('city', box(x, y, w, 114 - y)), 0.16));
  const near = [[4, 93, 13], [17, 101, 12], [29, 84, 11], [40, 97, 16], [56, 104, 12], [68, 90, 14], [82, 102, 10], [92, 95, 13], [105, 106, 14], [119, 98, 11], [130, 86, 13], [143, 100, 16], [159, 94, 12], [171, 103, 14], [185, 96, 17]];
  let town = '', lit = '';
  for (const [x, y, w] of near) {
    town += box(x, y, w, 114 - y);
    for (let wy = y + 3; wy < 110; wy += 4.4) for (let wx = x + 2; wx < x + w - 2.4; wx += 3.6) if (rnd() < 0.42) lit += box(wx, wy, 1.8, 2.2);
  }
  town += poly([[33, 84], [34.5, 74], [36, 84]]) + poly([[135, 86], [136.5, 77], [138, 86]]) + box(72, 86, 6, 4);
  S.push(P('city', town + box(-2, 110, 204, 4)), P('lamp', lit));
  // the water, and every burst's light lying on it
  S.push(P('water', box(-2, 114, 204, 40)), D(P('water', box(-2, 114, 204, 5)), -0.3), D(P('water', box(-2, 136, 204, 18)), -0.18));
  const glint = strokes();
  const lie = (k, x, n, sp, t) => { for (let i = 0; i < n; i++) { const y = 120 + i * (30 / n) + rnd() * 2, w = (5 + rnd() * 9) * (1 - i / (n * 1.6)); glint.add(k, t, dab(x + (rnd() - 0.5) * sp, y, w, 0.75, 0, 0)); } };
  lie('gold', 62, 10, 16, 0); lie('red', 136, 9, 14, 0); lie('green', 104, 6, 8, 0); lie('pink', 172, 6, 8, 0); lie('blue', 28, 5, 7, 0); lie('lamp', 96, 7, 150, -0.1); lie('white', 62, 3, 6, 0);
  S.push(...glint.shapes());
  return {
    id: 'ho-fireworks', name: 'Fireworks', cap: 6,
    colors: [
      ['night', 'Night sky', 'b4k2'], ['water', 'Harbour water', 'b3k1w1'], ['city', 'Skyline', 'r1k4'], ['lamp', 'Lit windows', 'r1y4'], ['gold', 'Gold burst', 'y5w1'],
      ['red', 'Red burst', 'r5'], ['pink', 'Pink sparks', 'r2w3'], ['green', 'Green burst', 'y1w1g3'], ['blue', 'Blue burst', 'b1w3'], ['white', 'White', 'w1'],
    ],
    shapes: S, ink: '',
  };
}

// ---- Lanterns ----
function lanterns() {
  const rnd = dice(88), S = [];
  S.push(P('dusk', box(-2, -2, 204, 110)), D(P('dusk', box(-2, -2, 204, 36)), -0.22), D(P('dusk', box(-2, 34, 204, 26)), -0.1));
  S.push(P('peach', edge([[-2, 86], [50, 80], [110, 84], [160, 78], [202, 82]], [[202, 112], [-2, 112]])), D(P('peach', edge([[-2, 96], [60, 92], [130, 96], [202, 92]], [[202, 112], [-2, 112]])), 0.3));
  S.push(P('moon', oval(180, 68, 11, 11)), D(P('moon', oval(177, 65, 2.6, 2.1)), -0.1), D(P('moon', oval(184, 72, 1.8, 1.4)), -0.1), D(P('moon', oval(181, 62, 1.2, 1)), -0.1));
  // the roofs: far ones as a paler band, then three near houses with upturned eaves and lit windows
  S.push(P('wall', edge([[-2, 102], [18, 96], [30, 102], [52, 94], [70, 102], [96, 97], [120, 103], [144, 95], [166, 102], [186, 96], [202, 101]], [[202, 154], [-2, 154]])));
  const house = (x, y, w, h) => {
    S.push(T(P('wall', box(x + 3, y + 5, w - 6, h)), -0.25));
    S.push(P('roof', blob([[x - 6, y + 4], [x - 2, y + 5.4], [x + w * 0.25, y - 4], [x + w / 2, y - 7], [x + w * 0.75, y - 4], [x + w + 2, y + 5.4], [x + w + 6, y + 4], [x + w + 3, y + 8], [x + w / 2, y + 7], [x - 3, y + 8]], 0.7)));
    S.push(D(P('roof', stroke([[x - 3, y + 7.4], [x + w / 2, y + 6.4], [x + w + 3, y + 7.4]], 1.4, false)), -0.4));
    for (let wx = x + 7; wx < x + w - 10; wx += 9) S.push(P('lamp', box(wx, y + 12, 5, 6.4)), D(P('wall', box(wx + 2.2, y + 12, 0.7, 6.4))), D(P('wall', box(wx, y + 14.8, 5, 0.7))));
  };
  house(-6, 112, 60, 44); house(70, 118, 52, 40); house(140, 110, 66, 46);
  S.push(D(P('wall', box(-2, 138, 204, 16)), -0.3));
  // two cords, each with its lanterns: the far row small, the near row big
  const cord = (pts, w) => S.push(P('tassel', stroke(pts, w, false)));
  const lantern = (x, y, r) => {
    const ry = r * 0.86;
    S.push(P('tassel', stroke([[x, y - ry - r * 0.5], [x, y - ry]], r * 0.1, false)));
    S.push(P('red', oval(x, y, r, ry)), P('glow', oval(x, y + ry * 0.05, r * 0.52, ry * 0.7)));
    S.push(D(P('red', stroke([[x - r * 0.62, y - ry * 0.7], [x - r * 0.84, y], [x - r * 0.62, y + ry * 0.7]], [0.2, r * 0.13, 0.2])), -0.3), D(P('red', stroke([[x + r * 0.62, y - ry * 0.7], [x + r * 0.84, y], [x + r * 0.62, y + ry * 0.7]], [0.2, r * 0.13, 0.2])), -0.3));
    S.push(D(P('red', stroke([[x - r * 0.3, y - ry * 0.92], [x - r * 0.44, y], [x - r * 0.3, y + ry * 0.92]], [0.2, r * 0.09, 0.2])), -0.22), D(P('red', stroke([[x + r * 0.3, y - ry * 0.92], [x + r * 0.44, y], [x + r * 0.3, y + ry * 0.92]], [0.2, r * 0.09, 0.2])), -0.22));
    S.push(D(P('glow', oval(x - r * 0.12, y - ry * 0.2, r * 0.2, ry * 0.3)), 0.4));
    S.push(P('gold', box(x - r * 0.42, y - ry - r * 0.12, r * 0.84, r * 0.26)), P('gold', box(x - r * 0.36, y + ry - r * 0.12, r * 0.72, r * 0.24)));
    let t = ''; for (let i = -2; i <= 2; i++) t += stroke([[x + i * r * 0.1, y + ry + r * 0.1], [x + i * r * 0.14 + (rnd() - 0.5) * r * 0.1, y + ry + r * 0.95]], r * 0.085, false);
    S.push(P('tassel', t));
  };
  const sag = (x, x1, y1, x2, y2, dip) => { const t = (x - x1) / (x2 - x1); return y1 + (y2 - y1) * t + dip * 4 * t * (1 - t); };
  cord([[-2, 40], [50, 49], [100, 51], [150, 47], [202, 38]], 0.6);
  for (const x of [48, 98, 146]) lantern(x, sag(x, -2, 40, 202, 38, 12) + 9.4, 6.6);
  cord([[-2, 8], [50, 22], [100, 26], [150, 21], [202, 6]], 0.9);
  for (const [x, r] of [[24, 12], [72, 14.5], [124, 14], [176, 12]]) lantern(x, sag(x, -2, 8, 202, 6, 19) + r * 1.34, r);
  return {
    id: 'ho-lanterns', name: 'Lanterns', cap: 6,
    colors: [
      ['dusk', 'Dusk sky', 'r1b3w2'], ['peach', 'Last light', 'r1y1w4'], ['moon', 'Full moon', 'y1w5'], ['roof', 'Roof tiles', 'b2k3'], ['wall', 'House walls', 'r2b1k2w1'],
      ['lamp', 'Lit windows', 'y2w3'], ['red', 'Lantern red', 'r5y1'], ['glow', 'Lantern glow', 'r2y3'], ['gold', 'Gold trim', 'y5w1'], ['tassel', 'Tassels', 'r3k1'],
    ],
    shapes: S, ink: '',
  };
}

// ---- Painted eggs ----
function eggs() {
  const rnd = dice(404), S = [];
  const egg = (cx, cy, rx, ry, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot), pts = []; for (let i = 0; i < 12; i++) { const t = i * TAU / 12, x = rx * Math.cos(t) * (1 + 0.14 * Math.sin(t)), y = ry * Math.sin(t); pts.push([cx + x * c - y * s, cy + x * s + y * c]); } return blob(pts); };
  // a point on an egg, u across (-1..1) and v down (-1..1), so its patterns follow its tilt
  const on = (cx, cy, rx, ry, rot, u, v) => { const c = Math.cos(rot), s = Math.sin(rot), x = u * rx * Math.sqrt(Math.max(0, 1 - v * v)) * (1 + 0.14 * v), y = v * ry; return [cx + x * c - y * s, cy + x * s + y * c]; };
  const band = (e, v, w, wob = 0) => stroke([-0.86, -0.45, 0, 0.45, 0.86].map((u, i) => on(...e, u, v + (i % 2 ? wob : -wob))), w, false);
  const dots = (e, v, n, r) => { let d = ''; for (let i = 0; i < n; i++) { const [x, y] = on(...e, -0.66 + i * 1.32 / (n - 1), v); d += oval(x, y, r, r); } return d; };
  S.push(P('sky', box(-2, -2, 204, 110)), D(P('sky', box(-2, 60, 204, 50)), 0.35));
  S.push(P('white', cloud(8, 30, 50, 16)), P('white', cloud(140, 22, 46, 14)), D(P('white', cloud(20, 30, 28, 6)), -0.1), D(P('white', cloud(152, 22, 26, 5)), -0.1));
  S.push(P('leaf', edge([[-2, 96], [30, 86], [64, 92], [100, 84], [140, 92], [172, 86], [202, 94]], [[202, 112], [-2, 112]])), D(P('leaf', edge([[-2, 100], [40, 94], [100, 98], [160, 93], [202, 99]], [[202, 112], [-2, 112]])), 0.18));
  S.push(P('grass', edge([[-2, 106], [40, 101], [100, 105], [160, 100], [202, 105]], [[202, 154], [-2, 154]])), D(P('grass', edge([[-2, 134], [50, 128], [120, 135], [202, 129]], [[202, 154], [-2, 154]])), -0.14));
  // tulips either side
  const tulip = (x, y, h, k, lean) => {
    S.push(P('leaf', stroke([[x, y], [x + lean * 0.4, y - h * 0.5], [x + lean, y - h]], 1.6, false)));
    S.push(P('leaf', blob([[x, y], [x - 5, y - h * 0.3], [x - 7.4, y - h * 0.66], [x - 2.6, y - h * 0.34]])), P('leaf', blob([[x, y], [x + 5, y - h * 0.26], [x + 8, y - h * 0.56], [x + 2.6, y - h * 0.3]])));
    S.push(D(P('leaf', stroke([[x, y - 1], [x - 3.6, y - h * 0.32], [x - 6.6, y - h * 0.62]], [0.4, 1, 0.3])), -0.3));
    const fx = x + lean, fy = y - h;
    S.push(P(k, blob([[fx - 5.4, fy - 9], [fx - 2.6, fy - 6.4], [fx, fy - 11], [fx + 2.6, fy - 6.4], [fx + 5.4, fy - 9], [fx + 6, fy - 2.6], [fx + 3.4, fy + 2], [fx - 3.4, fy + 2], [fx - 6, fy - 2.6]], 0.8)));
    S.push(D(P(k, blob([[fx + 1.6, fy - 6], [fx + 5.2, fy - 8.4], [fx + 5.8, fy - 2.6], [fx + 3.2, fy + 1.6], [fx + 3, fy - 3]])), -0.2), D(P(k, stroke([[fx - 4, fy - 6], [fx - 4.4, fy - 2], [fx - 2.6, fy + 0.6]], [0.4, 1.2, 0.4])), 0.35));
  };
  tulip(16, 122, 38, 'tulip', -2); tulip(31, 126, 30, 'yellow', 2); tulip(44, 120, 42, 'pink', 1); tulip(170, 122, 40, 'yellow', -1); tulip(186, 126, 32, 'tulip', 2);
  // the handle (behind the eggs), the eggs, then the basket in front of them
  S.push(P('rim', stroke([[61, 96], [64, 56], [100, 30], [136, 56], [139, 96]], 5.6, false)));
  S.push(D(P('rim', stroke([[62.6, 94], [65.6, 57], [100, 32.4], [134.4, 57], [137.4, 94]], [0.4, 1.6, 1.8, 1.6, 0.4])), 0.25), D(P('rim', stroke([[59.4, 94], [62, 54.6], [100, 27.6], [138, 54.6], [140.6, 94]], [0.4, 1.2, 1.2, 1.2, 0.4])), -0.3));
  const E = { lil: [70, 83, 11, 14.6, -0.3], yel: [87, 78, 11.4, 15, 0.12], pnk: [105, 80, 11.6, 15.4, -0.1], blu: [122, 79, 11, 14.6, 0.24], mnt: [136, 85, 10.4, 13.6, 0.5] };
  S.push(P('lilac', egg(...E.lil)), D(P('white', band(E.lil, -0.42, 2, 0.07))), D(P('white', band(E.lil, 0.02, 2, 0.07))), D(P('pink', dots(E.lil, -0.2, 4, 1.3))));
  S.push(P('mint', egg(...E.mnt)), D(P('white', dots(E.mnt, -0.5, 3, 1.5))), D(P('white', dots(E.mnt, -0.08, 4, 1.5))), D(P('tulip', band(E.mnt, -0.3, 1.2))));
  S.push(P('yellow', egg(...E.yel)), D(P('tulip', band(E.yel, -0.5, 1.6, 0.1))), D(P('blue', band(E.yel, -0.14, 3.2))), D(P('white', dots(E.yel, -0.14, 5, 0.9))), D(P('tulip', band(E.yel, 0.22, 1.6, 0.1))));
  S.push(P('blue', egg(...E.blu)), D(P('white', band(E.blu, -0.46, 1.6, 0.12))), D(P('yellow', dots(E.blu, -0.16, 4, 1.6))), D(P('white', band(E.blu, 0.14, 1.6, 0.12))));
  S.push(P('pink', egg(...E.pnk)), D(P('white', band(E.pnk, -0.56, 1.8))), D(P('lilac', band(E.pnk, -0.26, 3.4, 0.05))), D(P('white', dots(E.pnk, -0.26, 4, 1))), D(P('white', band(E.pnk, 0.04, 1.8))));
  for (const k of ['yel', 'pnk', 'blu']) { const [x, y] = on(...E[k], -0.42, -0.62); S.push(D(P('white', oval(x, y, 2, 3, E[k][4] + 0.5)))); }
  const bx = y => [56 + (y - 92) * 0.24, 144 - (y - 92) * 0.24];
  S.push(P('wicker', blob([[56, 92], [100, 94], [144, 92], [138, 124], [130, 140], [100, 143], [70, 140], [62, 124]], 0.6)));
  const wv = strokes();
  for (let r = 0; r < 5; r++) { const y = 98 + r * 8.6, [x0, x1] = bx(y + 4), n = 8, w = (x1 - x0 - 4) / n; for (let i = 0; i < n; i++) wv.add('wicker', (i + r) % 2 ? -0.2 : 0.16, blob([[x0 + 2 + i * w + 0.5, y + 1], [x0 + 2 + (i + 0.5) * w, y], [x0 + 2 + (i + 1) * w - 0.5, y + 1], [x0 + 2 + (i + 1) * w - 0.5, y + 7], [x0 + 2 + (i + 0.5) * w, y + 8], [x0 + 2 + i * w + 0.5, y + 7]], 0.6)); }
  S.push(...wv.shapes());
  S.push(P('rim', stroke([[54, 93], [100, 96], [146, 93]], 6.4, false)));
  for (let i = 0; i < 16; i++) { const x = 57 + i * 5.7; S.push(D(P('rim', dab(x, 93.4 + 2.6 * Math.sin((x - 54) / 92 * Math.PI), 5.6, 1.3, 0.8, 0)), i % 2 ? 0.3 : -0.25)); }
  S.push(D(P('grass', oval(100, 143, 40, 4.4)), -0.3));
  // the bow on the handle
  S.push(P('tulip', blob([[100, 31], [90, 23], [84, 27], [86, 36], [92, 37]])), P('tulip', blob([[100, 31], [110, 23], [116, 27], [114, 36], [108, 37]])), P('tulip', stroke([[99, 33], [95, 42], [96, 50]], [3, 2.6, 2], false)), P('tulip', stroke([[101, 33], [106, 41], [105, 49]], [3, 2.6, 2], false)));
  S.push(D(P('tulip', oval(100, 31.6, 3, 2.8)), -0.25), D(P('tulip', stroke([[97, 31], [90, 28], [87, 31]], [0.4, 1.4, 0.4])), -0.22), D(P('tulip', stroke([[103, 31], [110, 28], [113, 31]], [0.4, 1.4, 0.4])), -0.22));
  // two eggs in the grass, and a chick
  const g1 = [36, 137, 9.4, 12.4, 1.2], g2 = [150, 140, 8.6, 11.4, -1.3];
  S.push(D(P('grass', oval(37, 145, 13, 3)), -0.3), P('blue', egg(...g1)), D(P('white', band(g1, -0.3, 1.6, 0.1))), D(P('white', band(g1, 0.3, 1.6, 0.1))), D(P('pink', dots(g1, 0, 4, 1.2))));
  S.push(D(P('grass', oval(150, 147.6, 12, 2.8)), -0.3), P('lilac', egg(...g2)), D(P('white', dots(g2, -0.36, 3, 1.3))), D(P('yellow', band(g2, 0.06, 2.2))), D(P('white', dots(g2, 0.46, 3, 1.3))));
  S.push(D(P('grass', oval(176, 143, 12, 2.6)), -0.3), P('beak', stroke([[173, 136], [172.4, 142], [169.6, 143]], 1, false)), P('beak', stroke([[179, 136], [179.6, 142], [182.6, 143]], 1, false)));
  S.push(P('yellow', oval(176, 128, 10.4, 9.6)), P('yellow', oval(180, 115, 7, 6.6)), D(P('yellow', blob([[168, 126], [176, 124], [181, 129], [176, 134], [169, 132]])), -0.14), D(P('yellow', oval(178, 112.6, 2.6, 1.8)), 0.4));
  S.push(P('beak', poly([[186, 113.6], [191.4, 115.6], [186, 117.6]])), D(P('yellow', stroke([[178, 109], [179, 105.6], [181.4, 104.6]], 0.9, false))), D(P('yellow', stroke([[180, 108.8], [182.4, 106], [184.6, 106]], 0.9, false))));
  for (let i = 0; i < 20; i++) { const x = 6 + i * 10 + (rnd() - 0.5) * 6, y = 112 + rnd() * 38; if (x > 58 && x < 142 && y < 146) continue; S.push(D(P('grass', stroke([[x, y], [x + 1, y - 4], [x + 3, y - 7]], [1.4, 1, 0.3])), i % 2 ? -0.28 : 0.3)); }
  return {
    id: 'ho-eggs', name: 'Painted Eggs', cap: 6,
    colors: [
      ['sky', 'Spring sky', 'b1w5'], ['leaf', 'Leaf green', 'y1k1g3'], ['grass', 'Spring grass', 'y2w2g1'], ['rim', 'Basket rim', 'r2y2b1'], ['wicker', 'Wicker', 'r1y2k1w2'], ['lilac', 'Lilac', 'r1b1w4'], ['mint', 'Mint', 'w4g1'],
      ['blue', 'Egg blue', 'b1w2'], ['yellow', 'Chick yellow', 'y3w2'], ['pink', 'Pink', 'r1w4'], ['tulip', 'Tulip red', 'r4w1'], ['white', 'White', 'w1'], ['beak', 'Beak orange', 'r1y3'],
    ],
    shapes: S, ink: o(182.4, 114, 0.9),
  };
}

// ---- Jack-o'-lantern ----
function pumpkin() {
  const rnd = dice(1031), S = [];
  S.push(P('night', box(-2, -2, 204, 120)), D(P('night', box(-2, -2, 204, 30)), -0.25), D(P('night', box(-2, 70, 204, 50)), 0.1));
  let stars = ''; for (let i = 0; i < 22; i++) { const r = 0.4 + rnd() * 0.3; stars += oval(rnd() * 200, rnd() * 60, r, r); }
  S.push(D(P('white', stars), -0.1));
  S.push(P('moon', oval(148, 42, 25, 25)), D(P('moon', oval(140, 34, 5, 4)), -0.1), D(P('moon', oval(157, 50, 3.6, 3)), -0.1), D(P('moon', oval(152, 30, 2.4, 2)), -0.1), D(P('moon', oval(138, 52, 2, 1.6)), -0.1));
  S.push(D(P('night', stroke([[100, 58], [130, 54], [170, 57], [198, 53]], [1, 4, 5, 1])), 0.14), D(P('night', stroke([[4, 30], [30, 27], [64, 31]], [1, 4, 1])), 0.14));
  // bats across the moon
  const bat = (x, y, s, a) => { const c = Math.cos(a), n = Math.sin(a), q = (u, v) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s]; return poly([q(0, -1.4), q(1, -2.4), q(1.4, -1), q(3.4, -3), q(7.4, -2), q(6, -0.6), q(4.6, 0.2), q(3.2, -0.2), q(2, 1), q(0.9, 0.4), q(0, 2), q(-0.9, 0.4), q(-2, 1), q(-3.2, -0.2), q(-4.6, 0.2), q(-6, -0.6), q(-7.4, -2), q(-3.4, -3), q(-1.4, -1), q(-1, -2.4)]); };
  S.push(P('black', bat(136, 36, 1.5, -0.2)), P('black', bat(164, 26, 1, 0.25)), P('black', bat(108, 22, 0.8, -0.1)));
  // the hill, the bare tree and the fence
  S.push(P('hill', edge([[-2, 96], [40, 84], [86, 92], [130, 82], [170, 90], [202, 84]], [[202, 124], [-2, 124]])), D(P('hill', edge([[-2, 108], [60, 100], [130, 106], [202, 100]], [[202, 124], [-2, 124]])), -0.2));
  S.push(P('black', stroke([[24, 112], [25, 86], [22, 62], [26, 40]], [7, 5, 3.4, 1.4], false)), P('black', stroke([[23, 70], [12, 56], [8, 42]], [2.6, 1.8, 0.4])), P('black', stroke([[24, 60], [36, 48], [44, 34]], [2.6, 1.8, 0.4])), P('black', stroke([[13, 54], [4, 52]], [1.4, 0.3])), P('black', stroke([[35, 49], [44, 48], [50, 43]], [1.4, 1, 0.3])), P('black', stroke([[25, 46], [20, 34], [21, 26]], [1.6, 1, 0.3])));
  let fence = ''; for (let i = 0; i < 8; i++) { const x = 118 + i * 11.4, h = 14 + (i % 3) * 1.6; fence += poly([[x, 112], [x + 0.4, 112 - h], [x + 2.2, 112 - h - 3], [x + 4, 112 - h], [x + 4.4, 112]]); }
  S.push(P('black', fence + box(114, 101, 90, 1.8) + box(114, 107, 90, 1.8)));
  // the porch boards
  S.push(P('wood', box(-2, 112, 204, 42)));
  for (let i = 0; i < 5; i++) S.push(D(P('wood', box(-2, 112 + i * 8.6 + (i ? 0 : 0), 204, 0.9)), -0.4));
  for (let i = 0; i < 9; i++) { const y = 112 + Math.floor(rnd() * 5) * 8.6; S.push(D(P('wood', box(rnd() * 200, y, 0.9, 8.6)), -0.4)); }
  S.push(D(P('wood', box(-2, 112, 204, 3)), -0.3), D(P('wood', oval(88, 139, 52, 6)), -0.38), D(P('wood', oval(164, 141, 22, 3.6)), -0.38));
  // the ghost peeking in from the left
  S.push(P('white', blob([[26, 92], [34, 98], [37, 112], [38, 128], [34.6, 132], [31, 128], [27.6, 132.6], [24, 128], [20.6, 132.6], [17, 128], [14, 132], [12, 120], [14, 104], [18, 95]], 0.8)));
  S.push(D(P('white', blob([[32, 98], [37, 112], [38, 128], [34.6, 132], [33, 122], [32.6, 108]])), -0.14), P('white', stroke([[36, 108], [43, 104], [46, 98]], [4, 3.4, 2.6], false)));
  // the small pumpkin, then the big one with its lit face
  const lobes = (cx, cy, rx, ry, k) => { S.push(P(k, oval(cx, cy, rx, ry))); for (const [u, w, t] of [[-0.62, 0.42, -0.16], [0.62, 0.42, -0.22], [-0.3, 0.4, 0.08], [0.32, 0.4, -0.08], [0, 0.36, 0.14]]) S.push(D(P(k, oval(cx + u * rx, cy + Math.abs(u) * ry * 0.06, rx * w, ry * (1 - Math.abs(u) * 0.2))), t)); };
  S.push(P('stem', stroke([[162, 114], [163, 108], [167, 105]], [3.6, 3, 2.4], false)));
  lobes(163, 127, 19, 14.6, 'rust');
  S.push(P('stem', stroke([[86, 78], [87, 68], [94, 62]], [7, 5.4, 4.4], false)), D(P('stem', stroke([[85, 77], [86, 68], [92, 63]], [0.6, 1.8, 0.6])), 0.25), P('stem', stroke([[90, 74], [104, 70], [108, 76], [102, 79]], [0.6, 1.2, 1, 0.3])));
  lobes(88, 108, 46, 33, 'orange');
  S.push(D(P('orange', oval(64, 92, 7, 4, -0.6)), 0.3));
  const face = poly([[60, 100], [72, 86], [79, 102]]) + poly([[98, 102], [105, 86], [117, 100]]) + poly([[84, 108], [88.6, 101], [93, 108]])
    + poly([[56, 112], [64, 116], [67, 112.6], [71, 118], [78, 120], [81, 115.6], [85, 121], [92, 121], [95.6, 115.6], [99, 120], [106, 118], [109, 112.6], [112.6, 116], [120, 112], [115, 124], [106, 130], [102, 126.4], [98.6, 131.6], [91, 133], [88, 128.6], [85, 133], [78, 131.6], [74.6, 126.4], [71, 130], [61, 124]]);
  S.push(P('flame', face), D(P('flame', oval(88, 126, 9, 4)), 0.5), D(P('flame', poly([[66, 98.6], [72, 91], [75.6, 99.6]])), 0.5), D(P('flame', poly([[101.6, 99.6], [105, 91], [111, 98.6]])), 0.5));
  // fallen leaves
  for (const [x, y, a, k] of [[22, 142, 0.4, 'rust'], [132, 146, -0.6, 'orange'], [186, 118, 0.9, 'rust'], [10, 122, -0.3, 'orange'], [122, 124, 0.2, 'flame']]) S.push(D(P(k, dab(x, y, 10, 3, a, 0.12)), k === 'flame' ? -0.1 : 0));
  return {
    id: 'ho-pumpkin', name: "Jack-o'-lantern", cap: 6,
    colors: [
      ['night', 'Night sky', 'r1b3k1w1'], ['moon', 'Harvest moon', 'y1w5'], ['hill', 'Dark hill', 'r1b3k2'], ['black', 'Black', 'b1k5'], ['wood', 'Porch boards', 'r2y2b1k1'], ['white', 'White', 'w1'],
      ['stem', 'Stem green', 'y1k1g2'], ['rust', 'Rust', 'r3y2k1'], ['orange', 'Pumpkin orange', 'r2y3'], ['flame', 'Candle glow', 'y4w1'],
    ],
    shapes: S, ink: o(22, 106, 1.9) + o(29.6, 106.6, 1.9) + `<ellipse class="dot" cx="26" cy="114" rx="1.8" ry="2.6"/>`,
  };
}

// ---- The tree ----
function tree() {
  const rnd = dice(1225), S = [];
  S.push(P('wall', box(-2, -2, 204, 116)));
  for (let x = 6; x < 200; x += 16) S.push(D(P('wall', box(x, -2, 6, 116)), 0.3));
  S.push(P('floor', box(-2, 114, 204, 40)), D(P('floor', box(-2, 114, 204, 4)), -0.4), T(P('white', box(-2, 108, 204, 6.4)), -0.06));
  for (let i = 1; i < 4; i++) S.push(D(P('floor', box(-2, 114 + i * 10, 204, 0.8)), -0.35));
  for (let i = 0; i < 7; i++) S.push(D(P('floor', box(rnd() * 200, 114 + Math.floor(rnd() * 4) * 10, 0.8, 10)), -0.35));
  // the window: night outside, snow falling, snow on the sill
  S.push(P('white', box(10, 20, 58, 66)), P('pane', box(14, 24, 50, 58)));
  S.push(D(P('pane', edge([[14, 66], [30, 60], [48, 66], [64, 61]], [[64, 82], [14, 82]])), -0.25));
  let snow = ''; for (let i = 0; i < 20; i++) { const r = 0.7 + rnd() * 0.6; snow += oval(16 + rnd() * 46, 26 + rnd() * 44, r, r); }
  S.push(D(P('white', snow)), D(P('white', edge([[14, 77], [26, 73], [40, 76], [54, 72.6], [64, 76]], [[64, 82], [14, 82]]))), P('white', box(37.6, 24, 2.8, 58)), P('white', box(14, 50, 50, 2.8)), T(P('white', box(6, 84, 66, 5)), -0.08));
  // the rug, the tub and the trunk
  S.push(P('rug', oval(128, 136, 62, 13)), D(P('rug', oval(128, 136, 52, 9.6)), 0.25), D(P('rug', oval(128, 136, 44, 7)), -0.15));
  S.push(P('floor', box(124, 112, 8, 12)), P('red', blob([[114, 120], [142, 120], [139, 136], [117, 136]], 0.3)), D(P('red', box(113, 119, 30, 3.4)), -0.25), D(P('red', blob([[134, 122.4], [142, 120], [139, 136], [133, 136]], 0.3)), -0.2));
  // the tree, tier by tier from the bottom, each with its needles brushed on
  const cx = 128, nd = strokes();
  const tier = (top, bot, hw) => {
    const n = Math.round(hw / 5), pts = [[cx, top]];
    pts.push([cx + hw * 0.5, top + (bot - top) * 0.6], [cx + hw, bot]);
    for (let i = 1; i < n * 2; i++) pts.push([cx + hw - i * hw / n, bot + (i % 2 ? -4.6 : 0.6)]);
    pts.push([cx - hw, bot], [cx - hw * 0.5, top + (bot - top) * 0.6]);
    S.push(P('pine', blob(pts, 0.55)));
    for (let i = 0; i < hw * 1.5; i++) { const v = 0.25 + rnd() * 0.72, u = (rnd() * 2 - 1) * 0.7, x = cx + u * hw * v, y = top + (bot - top) * v - 2; nd.add('pine', u > 0.25 ? -0.25 : u < -0.3 ? 0.14 : rnd() < 0.5 ? -0.14 : 0.1, dab(x, y, 5.4 + rnd() * 2, 1.3, Math.PI / 2 - u * 0.9, 0)); }
    S.push(D(P('pine', stroke([[cx - hw * 0.9, bot - 5], [cx, bot - 8.6], [cx + hw * 0.9, bot - 5]], [0.4, 3, 0.4])), -0.4));
  };
  const tiers = [[76, 118, 44], [54, 96, 36], [34, 74, 27], [15, 52, 18]];
  for (const t of tiers) tier(...t);
  S.push(...nd.shapes());
  // garlands, baubles and the star
  const gar = (y, hw, dip) => { let d = ''; for (let i = 0; i <= 12; i++) { const u = i / 12 * 2 - 1; d += oval(cx + u * hw, y + dip * (1 - u * u) - Math.abs(u) * 2, 1.25, 1.25); } return d; };
  S.push(P('gold', gar(40, 9, 3.4) + gar(62, 16, 4.4) + gar(84, 23, 5.4) + gar(105, 30, 6)));
  const bauble = (x, y, r, k) => S.push(P(k, oval(x, y, r, r)), D(P(k, oval(x - r * 0.3, y - r * 0.34, r * 0.3, r * 0.24)), 0.55), D(P(k, stroke([[x + r * 0.1, y + r * 0.8], [x + r * 0.7, y + r * 0.4], [x + r * 0.84, y - r * 0.2]], [0.3, r * 0.3, 0.3])), -0.25));
  for (const [x, y, r, k] of [[122, 33, 2.8, 'red'], [136, 46, 2.9, 'blue'], [116, 52, 3, 'frost'], [128, 68, 3.2, 'red'], [144, 70, 3, 'frost'], [110, 74, 3.1, 'blue'], [100, 94, 3.4, 'red'], [122, 92, 3.4, 'frost'], [140, 90, 3.3, 'blue'], [156, 96, 3.3, 'red'], [112, 112, 3.5, 'blue'], [136, 112, 3.6, 'red'], [92, 114, 3.3, 'frost'], [158, 114, 3.4, 'frost']]) bauble(x, y, r, k);
  const star = (x, y, r1, r2) => poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }));
  S.push(P('gold', star(cx, 13, 9.4, 4)), D(P('gold', star(cx, 13, 4.4, 1.9)), 0.5));
  // the presents
  const gift = (x, y, w, h, k, rk) => {
    S.push(P(k, box(x, y, w, h)), D(P(k, box(x + w * 0.62, y, w * 0.38, h)), -0.18), D(P(k, box(x, y, w, 2)), -0.25), P(rk, box(x + w * 0.42, y, w * 0.14, h)), P(rk, box(x, y + h * 0.42, w, h * 0.14)));
    const bx = x + w * 0.49;
    S.push(P(rk, blob([[bx, y], [bx - 6, y - 6.4], [bx - 8.6, y - 2.6], [bx - 4, y + 0.4]])), P(rk, blob([[bx, y], [bx + 6, y - 6.4], [bx + 8.6, y - 2.6], [bx + 4, y + 0.4]])), D(P(rk, oval(bx, y - 0.6, 2, 1.8)), -0.25));
  };
  gift(60, 118, 30, 24, 'red', 'gold'); gift(84, 128, 24, 18, 'frost', 'red'); gift(160, 122, 28, 22, 'blue', 'white'); gift(146, 132, 20, 14, 'gold', 'red');
  return {
    id: 'ho-tree', name: 'The Tree', cap: 6,
    colors: [
      ['wall', 'Wallpaper', 'b1k1w4'], ['floor', 'Floorboards', 'r2y2b1'], ['white', 'White', 'w1'], ['pane', 'Night outside', 'b3k1w1'], ['rug', 'Rug', 'r2b1w2'], ['pine', 'Pine green', 'b1k1g3'],
      ['red', 'Holly red', 'r5'], ['gold', 'Gold', 'y5w1'], ['blue', 'Bauble blue', 'b2w2'], ['frost', 'Frosted mint', 'w3g1'],
    ],
    shapes: S, ink: '',
  };
}

export const HOLIDAYS = {
  id: 'holidays', name: 'Holidays', long: 'Holidays: five scenes from round the year', when: 'All year round', who: 'Five celebrations', noun: 'scene', cover: 'ho-fireworks',
  keys: ['r', 'y', 'b', 'k', 'w', 'g'], after: null,
  card: {
    say: 'Five scenes from round the year: fireworks at midnight, lanterns for the Lunar New Year, painted eggs, a jack-o\'-lantern and a tree with presents under it. Bright colours on dark nights, so <b>emerald</b> joins the usual five.',
    pots: { r: 'Red', y: 'Yellow', b: 'Blue', k: 'Black', w: 'White', g: 'Emerald' },
    foot: 'Six paints here. Emerald on its own is the green of pine and holly.',
  },
  paintings: [fireworks(), lanterns(), eggs(), pumpkin(), tree()],
};
