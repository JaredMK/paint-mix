// Paint Mix: the paintings. Each is flat vector art drawn by hand for this game, coloring-book style: shapes with ink
// outlines on a 200 by 150 canvas, in drawing order (back to front). Every shape belongs to one of the painting's colors,
// and every color is a recipe the bowl can really make (never more squirts than the painting's bowl holds), so a
// perfect match is always possible. A painting starts as line art and each color mixed fills its shapes.
import { PM_ALL, PM_KEYS, emptyRecipe, paintMix, paintMatch, paintSum } from './mix.js';
import { n1, blob, stroke, dab, oval, poly, box } from './artkit.js';
import { FIRST_SPLIT } from './first-split.js';
export { n1 };

export const PAPER = '#f6efdf';                   // bare canvas (a shade off white, so white paint shows)
export const PT_W = 200, PT_H = 150;

// ── Shapes: [color key, an SVG element with no fill] ────────────────────────────────────────────────────────────────
export const P = (c, d) => [c, `<path d="${d}"/>`];
export const C = (c, cx, cy, r) => [c, `<circle cx="${cx}" cy="${cy}" r="${r}"/>`];
export const E = (c, cx, cy, rx, ry, rot) => [c, `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`];
export const R = (c, x, y, w, h, rx) => [c, `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''}/>`];
export const G = (c, pts) => [c, `<polygon points="${pts}"/>`];

// A cloud sitting on a flat base: its left end, its base line, its width and height.
export const cloud = (x, y, w, h) => `M${x} ${y}Q${x} ${n1(y - h * .55)} ${n1(x + w * .2)} ${n1(y - h * .55)}Q${n1(x + w * .28)} ${n1(y - h)} ${n1(x + w * .5)} ${n1(y - h * .85)}Q${n1(x + w * .7)} ${n1(y - h * 1.05)} ${n1(x + w * .8)} ${n1(y - h * .55)}Q${x + w} ${n1(y - h * .55)} ${x + w} ${y}Z`;
// A pine: its middle, its tip, its base line, its half width (three tiers).
export const pine = (cx, ty, by, hw) => { const h = by - ty, a = ty + h * .36, b = ty + h * .68, q = [[0, ty], [.45, a], [.2, a], [.75, b], [.35, b], [1, by]]; return 'M' + q.map(([k, y]) => `${n1(cx + hw * k)} ${n1(y)}`).concat(q.slice(1).reverse().map(([k, y]) => `${n1(cx - hw * k)} ${n1(y)}`)).join('L') + 'Z'; };
// A ring of petals round a middle: inner and outer radius, how many.
export const petals = (cx, cy, r1, r2, n, rot = 0) => { let d = ''; for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n, w = Math.PI / n * 1.05, p = (r, t) => `${n1(cx + r * Math.cos(t))} ${n1(cy + r * Math.sin(t))}`; d += `M${p(r1, a - w)}Q${p(r2 * .95, a - w * .75)} ${p(r2, a)}Q${p(r2 * .95, a + w * .75)} ${p(r1, a + w)}Z`; } return d; };
// A star's points.
export const star = (cx, cy, r1, r2, n, rot = -Math.PI / 2) => Array.from({ length: n * 2 }, (_, i) => { const a = rot + i * Math.PI / n, r = i % 2 ? r2 : r1; return `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`; }).join(' ');
// A leaf from its stalk end to its tip, w wide.
export const leaf = (x1, y1, x2, y2, w) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * w, ny = (x2 - x1) / L * w; return `M${x1} ${y1}Q${n1(mx + nx)} ${n1(my + ny)} ${x2} ${y2}Q${n1(mx - nx)} ${n1(my - ny)} ${x1} ${y1}Z`; };

// Ink details drawn over the paint: lines (l), dots (o).
export const l = d => `<path d="${d}"/>`;
export const o = (cx, cy, r = 1.6) => `<circle class="dot" cx="${cx}" cy="${cy}" r="${r}"/>`;

// ── Shading ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// A shape's tone: the same mixed color, shaded (t < 0, towards a deep blue shadow) or lit (t > 0, towards warm light),
// so a painting has form without more colors to mix. A shape is [color, element, tone]; the colors are in toned().
export const T = (shape, t) => [shape[0], shape[1], t];
// A detail: a shape that is not marked out on the bare canvas and comes with its color (brush dabs, a shadow's edge).
// Every color needs at least one plain shape, so the player sees where it goes.
export const D = (shape, t = 0) => [shape[0], shape[1], t, 1];
// The shadow side of a ball or an oval: what is left of it when the same oval, moved s radii towards the light, is taken
// away. a: which way the shadow lies (radians, 0 = right, PI / 2 = down).
export const cres = (cx, cy, rx, ry, a, s) => {
  const c = Math.cos(a), n = Math.sin(a), h = Math.sqrt(1 - s * s / 4), mx = -c * s / 2, my = -n * s / 2, p = (x, y) => `${n1(cx + x * rx)} ${n1(cy + y * ry)}`;
  return `M${p(mx - n * h, my + c * h)}A${rx} ${ry} 0 1 0 ${p(mx + n * h, my - c * h)}A${rx} ${ry} 0 0 1 ${p(mx - n * h, my + c * h)}Z`;
};
// One side of a leaf (leaf() above), up to its midrib: w's sign picks the side.
export const halfLeaf = (x1, y1, x2, y2, w) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1; return `M${x1} ${y1}Q${n1(mx - (y2 - y1) / L * w)} ${n1(my + (x2 - x1) / L * w)} ${x2} ${y2}Z`; };
// The right half of a pine (pine() above).
export const pineR = (cx, ty, by, hw) => { const h = by - ty, a = ty + h * .36, b = ty + h * .68; return `M${cx} ${ty}` + [[.45, a], [.2, a], [.75, b], [.35, b], [1, by], [0, by]].map(([k, y]) => `L${n1(cx + hw * k)} ${n1(y)}`).join('') + 'Z'; };
// A house: its wall, the shade under its eaves and down its left side, its roof (apex, then the eaves' ends and height)
// and the roof's shaded half.
const house = (k, x, y, w, h, rk, ax, ay, x1, x2, ey) => [R(k, x, y, w, h), D(P(k, box(x + .2, ey, w - .4, 3.4)), -.2), D(P(k, box(x + .2, ey, 4.6, y + h - ey)), -.12), G(rk, `${x1},${ey} ${ax},${ay} ${x2},${ey}`), D(P(rk, poly([[ax, ay], [x1, ey], [ax, ey]])), -.22)];

// ── The paintings, easiest first ─────────────────────────────────────────────────────────────────────────────────────
// Each is lit from one side: its shading is details (sh) in a tone of the color they lie on, so the bare drawing stays
// clean and a color brings its own shadows and lights with it. Ink is kept to small things (eyes, stalks, birds).
const sh = (k, d, t) => D(P(k, d), t);
const RAW = [
  {
    id: 'boat', name: 'Sailboat', cap: 8,                                     // the sun is on the right
    colors: [['sky', 'Sky', 'b3w2'], ['sea', 'Sea', 'b1'], ['sun', 'Sun', 'y1'], ['isle', 'Island', 'y1b1k2'], ['sail', 'Big sail', 'w1'], ['jib', 'Small sail', 'r1'], ['hull', 'Hull', 'r1k2'], ['flag', 'Flag', 'r3y1']],
    shapes: [
      R('sky', -2, -2, 204, 100), sh('sky', box(-2, 58, 204, 40), .16), sh('sky', box(-2, 80, 204, 18), .32),
      C('sun', 160, 32, 15), sh('sun', oval(163, 29, 9, 9), .3),
      P('isle', 'M-2 98C4 74 22 64 38 76C48 66 66 78 76 98Z'), sh('isle', 'M-2 98C4 74 22 64 38 76C24 74 14 84 10 98Z', -.2), sh('isle', 'M8 98Q36 88 68 92L76 98Z', -.2),
      R('sea', -2, 96, 204, 56), sh('sea', box(-2, 96, 204, 3.5), .22), sh('sea', box(-2, 118, 204, 34), -.1), sh('sea', box(-2, 136, 204, 16), -.2),
      sh('sea', blob([[56, 127], [78, 130], [100, 129], [124, 131], [146, 127], [136, 134], [112, 137], [88, 136], [66, 134]]), -.34),
      sh('sea', dab(22, 122, 13, 1, 0, .2) + dab(160, 137, 13, 1, 0, .2) + dab(34, 143, 12, 1, 0, .2) + dab(100, 145, 13, 1, 0, .2) + dab(186, 124, 9, .9, 0, .2) + dab(60, 113, 9, .8, 0, .2) + dab(128, 142, 8, .8, 0, .2), .3),
      sh('sun', dab(160, 101, 15, .9, 0) + dab(158, 106.5, 10, .8, 0) + dab(162, 112, 7, .7, 0) + dab(159, 118, 4.5, .6, 0), .15),
      G('flag', '101,10 118,17 101,24'), sh('flag', poly([[101, 17], [118, 17], [101, 24]]), -.16),
      P('sail', 'M105 28Q136 58 144 96H105Z'), sh('sail', 'M105 28Q117 62 112 96H105Z', -.13), sh('sail', 'M105 90H142.6L144 96H105Z', -.13),
      P('jib', 'M96 42Q80 72 62 96H96Z'), sh('jib', 'M96 42Q86 72 82 96H62Q80 72 96 42Z', -.18),
      P('hull', 'M54 104H146Q140 124 124 126H76Q60 124 54 104Z'), sh('hull', 'M54 104H146L144.6 108H55.4Z', .28), sh('hull', 'M60 116H140Q136 124 124 126H76Q64 124 60 116Z', -.3),
    ],
    ink: l('M100.5 8V104') + l('M52 22q5-5 9 0q4-5 9 0') + l('M78 36q4-4 7 0q3-4 7 0'),
  },
  {
    id: 'fruit', name: 'Fruit bowl', cap: 8,                                  // the light falls from the upper left
    colors: [['wall', 'Wall', 'b1w1'], ['table', 'Table', 'r2y1k3'], ['bowl', 'Bowl', 'w1'], ['band', 'Bowl stripe', 'b1'], ['apple', 'Apple', 'r1'], ['orange', 'Orange', 'r3y1'], ['banana', 'Banana', 'y1'], ['pear', 'Pear', 'y2b1k1'], ['grapes', 'Grapes', 'r1b2'], ['leaf', 'Leaves', 'y1b2k3']],
    shapes: [
      R('wall', -2, -2, 204, 104), sh('wall', poly([[150, -2], [202, -2], [202, 102], [112, 102]]), -.07), sh('wall', box(-2, 92, 204, 10), -.08),
      R('table', -2, 102, 204, 50), sh('table', box(-2, 102, 204, 3), .2), sh('table', box(-2, 136, 204, 16), -.16),
      sh('table', oval(116, 139.6, 40, 4), -.38), sh('table', oval(185, 138.4, 17, 3.2), -.38),
      P('banana', 'M108 92Q150 98 163 54L156 50Q146 80 110 80Z'), sh('banana', 'M108 92Q150 98 163 54L160.4 52.4Q149 91 109 87.6Z', -.16),
      P('leaf', leaf(81, 61, 99, 52, 6)), sh('leaf', halfLeaf(81, 61, 99, 52, 6), -.22),
      C('apple', 78, 80, 18), sh('apple', cres(78, 80, 18, 18, .8, .5), -.2), sh('apple', oval(70.5, 71, 4.2, 2.4, -.7), .42),
      C('orange', 110, 80, 16), sh('orange', cres(110, 80, 16, 16, .8, .5), -.18), sh('orange', oval(103.5, 72, 3.8, 2.2, -.7), .42),
      P('bowl', 'M50 96H150Q146 130 116 132H84Q54 130 50 96Z'), sh('bowl', 'M124 96H150Q146 130 116 132H104Q124 126 124 96Z', -.13),
      P('bowl', 'M86 132H114L119 139H81Z'), sh('bowl', 'M103 132H114L119 139H104.5Z', -.13),
      P('band', 'M52 106H148L145 115H55Z'), sh('band', 'M123 106H148L145 115H120Z', -.22),
      ...[[50, 95], [62, 92], [44, 105], [56, 104], [67, 102], [50, 115], [61, 114], [55, 125]].flatMap(([x, y]) => [C('grapes', x, y, 6.5), sh('grapes', cres(x, y, 6.5, 6.5, .8, .55), -.24), sh('grapes', oval(x - 2.3, y - 2.6, 1.7, 1.1, -.7), .4)]),
      P('leaf', leaf(60, 88, 44, 80, 5)), sh('leaf', halfLeaf(60, 88, 44, 80, -5), -.22),
      P('pear', 'M172 96C165 96 166 107 164 113C155 123 157 139 172 139C187 139 189 123 180 113C178 107 179 96 172 96Z'),
      sh('pear', 'M174 96.6C178 99 177.4 108 180 113C189 123 187 139 172 139C181 134 182 124 176.4 114C174.4 108 175.4 102 174 96.6Z', -.2), sh('pear', oval(166.6, 123, 2, 5.4, .15), .38),
    ],
    ink: l('M79 63Q79 57 82 54') + l('M172 96Q172 90 175 88') + l('M60 88Q62 82 66 80'),
  },
  {
    id: 'cat', name: 'Window cat', cap: 8,                                    // lamplight from the left, inside the room
    colors: [['wall', 'Wall', 'y2b2k1w1'], ['night', 'Night sky', 'b2k1'], ['moon', 'Moon and stars', 'y2w1'], ['frame', 'Window frame', 'w1'], ['sill', 'Windowsill', 'r2y1k2'], ['curt', 'Curtains', 'r1'], ['fur', 'Cat', 'r1y1'], ['stripe', 'Stripes', 'r2k1'], ['chest', 'Chest and paws', 'y2w3'], ['collar', 'Collar', 'b1'], ['pot', 'Plant pot', 'r2w1'], ['plant', 'Plant', 'y1b2k3']],
    shapes: [
      R('wall', -2, -2, 204, 154), sh('wall', box(36, 128, 128, 3), -.16), sh('wall', box(38, 116, 124, 3.4), -.22),
      sh('wall', 'M40 -2Q44 34 34 70Q28 96 36 128H42.5Q35 96 41 70Q50.5 34 46 -2Z', -.16), sh('wall', 'M160 -2Q156 34 166 70Q172 96 164 128H157.5Q165 96 159 70Q149.5 34 154 -2Z', -.16),
      R('frame', 46, 8, 108, 100, 3), sh('frame', box(149.4, 11, 4.6, 95), -.13), sh('frame', box(97, 16, 2.6, 84) + box(54, 55, 92, 2.4), -.13),
      R('night', 54, 16, 43, 39), R('night', 103, 16, 43, 39), R('night', 54, 61, 43, 39), R('night', 103, 61, 43, 39),
      sh('night', oval(126, 34, 16.5, 16.5), .1), sh('night', box(54, 16, 43, 4) + box(103, 16, 43, 4) + box(54, 61, 43, 4) + box(103, 61, 43, 4), -.3),
      C('moon', 126, 34, 10), sh('moon', oval(123, 31, 2.6, 2.1) + oval(130.4, 37.4, 2, 1.6) + oval(128.6, 28.6, 1.2, 1), -.12),
      G('moon', star(71, 29, 5, 2, 4)), G('moon', star(63, 45, 3.5, 1.4, 4)), G('moon', star(138, 72, 4, 1.6, 4)),
      R('sill', 38, 106, 124, 10, 2), sh('sill', box(39.5, 106.2, 121, 2), .2), sh('sill', box(39.5, 112.6, 121, 3.2), -.25), sh('sill', oval(106, 109.4, 27, 2.4), -.3),
      P('curt', 'M-2 -2H40Q44 34 34 70Q28 96 36 128H-2Z'), P('curt', 'M202 -2H160Q156 34 166 70Q172 96 164 128H202Z'),
      sh('curt', stroke([[11, -2], [14.5, 40], [9, 127]], [3, 4.4, 5], false) + stroke([[27, -2], [30, 40], [22.5, 127]], [3, 4.4, 5], false) + stroke([[189, -2], [185.5, 40], [191, 127]], [3, 4.4, 5], false) + stroke([[173, -2], [170, 40], [177.5, 127]], [3, 4.4, 5], false), -.2),
      sh('curt', stroke([[19, -2], [22.5, 40], [16, 127]], [1.4, 2, 2.4], false) + stroke([[36, -2], [38.4, 36], [30.4, 80]], [1.4, 2, .4], false) + stroke([[181, -2], [177.5, 40], [184, 127]], [1.4, 2, 2.4], false) + stroke([[164, -2], [161.6, 36], [169.6, 80]], [1.4, 2, .4], false), .2),
      P('plant', leaf(64, 86, 54, 60, 6)), sh('plant', halfLeaf(64, 86, 54, 60, -6), -.2), P('plant', leaf(65, 86, 68, 54, 6)), sh('plant', halfLeaf(65, 86, 68, 54, -6), -.2), P('plant', leaf(66, 86, 80, 66, 5)), sh('plant', halfLeaf(66, 86, 80, 66, -5), -.2),
      P('pot', 'M55 90H75L72 106H58Z'), sh('pot', 'M68 90H75L72 106H66.6Z', -.18), sh('pot', box(55.4, 91, 19.2, 1.8), -.18), R('pot', 53, 85, 24, 6, 1.5), sh('pot', box(69.6, 85.6, 6.6, 4.8), -.18),
      P('fur', 'M118 98C138 104 150 98 151 86C152 78 143 78 143 86C142 93 132 95 120 90Z'), sh('fur', 'M118 98C138 104 150 98 151 86C149.6 95 138 99.6 119 94.6Z', -.2),
      P('stripe', 'M151 86C152 78 143 78 143 86C143 88 142 90 141 91L148 95C150 92 151 89 151 86Z'),
      G('fur', '86,50 85,28 99,40'), G('fur', '114,50 115,28 101,40'),
      G('pot', '88.5,44 88,34 94.5,40'), G('pot', '111.5,44 112,34 105.5,40'),
      P('fur', 'M80 106C74 86 82 68 100 66C118 68 126 86 120 106Z'), sh('fur', 'M106 66.6C120 70 126 86 120 106H111.6C117 90 114.6 76 106 66.6Z', -.17),
      P('stripe', 'M79 92L88 90L88 94L79.5 97Z'), P('stripe', 'M80 81L89 81L88.5 85L79 86Z'), P('stripe', 'M121 92L112 90L112 94L120.5 97Z'), P('stripe', 'M120 81L111 81L111.5 85L121 86Z'),
      E('chest', 100, 90, 9, 14), sh('chest', cres(100, 90, 9, 14, .5, .45), -.13),
      E('fur', 100, 53, 18, 15), sh('fur', cres(100, 53, 18, 15, .9, .32), -.15),
      P('stripe', 'M100 38L97.5 46H102.5Z'), P('stripe', 'M92 39.5L91.5 46.5L95.5 45.5Z'), P('stripe', 'M108 39.5L108.5 46.5L104.5 45.5Z'),
      E('chest', 100, 59, 7.5, 5.5),
      P('collar', 'M86 65Q100 73 114 65L115 69.5Q100 78 85 69.5Z'), sh('collar', 'M85.4 67.6Q100 76 114.6 67.6L115 69.5Q100 78 85 69.5Z', -.25),
      E('chest', 92, 105, 6.5, 4.5), sh('chest', cres(92, 105, 6.5, 4.5, 1.2, .5), -.13), E('chest', 108, 105, 6.5, 4.5), sh('chest', cres(108, 105, 6.5, 4.5, 1.2, .5), -.13),
    ],
    ink: o(92.5, 51, 2.2) + o(107.5, 51, 2.2) + `<path class="dot" d="M98 56h4l-2 2.6z"/>` + l('M100 58.6v1.6m0 0q-2 2.4-4 .8m4-.8q2 2.4 4 .8') + l('M90 58l-9-1.6M90 60.5l-9 1.6M110 58l9-1.6M110 60.5l9 1.6')
      + l('M92 108v-2m16 2v-2') + o(100, 73.5, 2),
  },
  {
    id: 'lake', name: 'Mountain lake', cap: 8,                                // the sun is on the left
    colors: [['sky', 'Sky', 'b1w1'], ['peaks', 'Mountains', 'r2b2k1w1'], ['snow', 'Snow and cloud', 'w1'], ['sun', 'Sun', 'r2y1'], ['hills', 'Hills', 'y1b1'], ['lake', 'Lake', 'b5w1'], ['meadow', 'Meadow', 'y2b1'], ['path', 'Path', 'y1k2w1'], ['pines', 'Pine trees', 'y1b2k2'], ['wood', 'Trunks and door', 'y1k5'], ['cabin', 'Cabin', 'r1'], ['roof', 'Roof', 'r1b2'], ['lamp', 'Windows', 'y1']],
    shapes: [
      R('sky', -2, -2, 204, 90), sh('sky', box(-2, 40, 204, 50), .2), sh('sky', box(-2, 58, 204, 32), .36),
      C('sun', 20, 21, 11), sh('sun', oval(18, 19, 6.4, 6.4), .3),
      P('snow', cloud(140, 26, 42, 15)), sh('snow', cloud(144.5, 26, 34, 6), -.12),
      P('peaks', 'M-4 86L36 30L58 58L96 14L132 60L160 36L204 86Z'),
      sh('peaks', poly([[36, 30], [58, 58], [66, 86], [44, 86], [47, 64], [39, 50]]) + poly([[96, 14], [132, 60], [140, 86], [108, 86], [112, 62], [101, 44], [103, 30]]) + poly([[160, 36], [204, 86], [174, 86], [176, 68], [166, 54]]), -.2),
      P('snow', 'M96 14L83.8 28L89 25.5L93 31L98 25.5L102 30.5L106.8 27.8Z'), P('snow', 'M36 30L27.6 42L32 39.5L36 44.5L40 39.5L44.8 41.2Z'), P('snow', 'M160 36L148.8 45.6L154 43.5L158 48.5L163 43.5L169.2 46.6Z'),
      sh('snow', poly([[96, 14], [106.8, 27.8], [102, 30.5], [98, 25.5], [97, 26.6]]) + poly([[36, 30], [44.8, 41.2], [40, 39.5], [37.4, 42.8]]) + poly([[160, 36], [169.2, 46.6], [163, 43.5], [161.2, 45.3]]), -.16),
      P('hills', 'M-2 76Q30 58 64 72Q100 86 140 68Q172 58 202 70V98H-2Z'), sh('hills', 'M-2 84Q34 72 70 84Q104 94 142 80Q172 72 202 80V98H-2Z', -.15),
      R('lake', -2, 90, 204, 30), sh('lake', box(-2, 90, 204, 4.5), -.22),
      sh('lake', dab(42, 102, 15, .8, 0) + dab(74, 106, 9, .7, 0) + dab(106, 102, 17, .8, 0) + dab(98, 108.5, 10, .7, 0) + dab(9, 104, 10, .7, 0) + dab(60, 98, 8, .6, 0) + dab(120, 97.4, 7, .6, 0) + dab(186, 100, 9, .7, 0), .32),
      P('meadow', 'M-2 112Q50 100 96 112Q150 124 202 108V152H-2Z'), sh('meadow', 'M-2 136Q50 126 100 140Q150 152 202 138V152H-2Z', -.13),
      sh('meadow', oval(40, 125.4, 13, 2.2) + oval(64, 131.6, 11, 2) + poly([[124, 124], [170, 124], [184, 128.4], [132, 128.4]]), -.28),
      P('path', 'M142 124H152Q150 134 128 138Q104 142 98 152H74Q84 134 116 130Q138 128 142 124Z'), sh('path', 'M152 124Q150 134 128 138Q104 142 98 152H92Q98 140 124 135.6Q146 131.6 148.4 124Z', -.14),
      R('wood', 23.5, 116, 5, 9), R('wood', 49.5, 123, 5, 8), R('wood', 185.5, 118, 5, 8),
      P('pines', pine(26, 58, 117, 16)), P('pines', pine(52, 72, 124, 13)), P('pines', pine(188, 70, 119, 12)),
      sh('pines', pineR(26, 58, 117, 16) + pineR(52, 72, 124, 13) + pineR(188, 70, 119, 12), -.22),
      R('cabin', 157, 82, 7, 14), sh('cabin', box(160.8, 82.4, 3, 13), -.25),
      R('cabin', 124, 98, 46, 26), sh('cabin', box(124.2, 100, 45.6, 4), -.28), G('roof', '118,100 147,78 176,100'), sh('roof', poly([[147, 78], [176, 100], [147, 100]]), -.22),
      R('wood', 142, 108, 10, 16), sh('wood', box(148.6, 108.3, 3.2, 15.4), -.25), R('lamp', 128, 105, 9, 9), R('lamp', 157, 105, 9, 9),
    ],
    ink: l('M132.5 105v9M128 109.5h9M161.5 105v9M157 109.5h9') + o(144.6, 117, 1) + l('M160.5 78q-3-4 0-7.5t0-7'),
  },
  {
    id: 'light', name: 'Lighthouse', cap: 8,                                  // the sun sets on the left
    colors: [['skyu', 'Evening sky', 'b2w1'], ['skyl', 'Sunset glow', 'r2y1w1'], ['halo', 'Sun glow', 'r2y1'], ['sun', 'Setting sun', 'y4w1'], ['cloud', 'Clouds', 'r2w1'], ['sea', 'Sea', 'r1b3'], ['glit', 'Sun on the water', 'r2y3'], ['rock', 'Cliff', 'k4w1'], ['grass', 'Grass', 'y2b2k1'], ['beam', 'Lamp and beams', 'y1'], ['tower', 'Tower and cottage', 'w1'], ['band', 'Red stripes', 'r1'], ['top', 'Lantern roof and doors', 'k1'], ['roof', 'Cottage roof', 'r3y1k2'], ['reef', 'Rocks', 'b1k2']],
    shapes: [
      R('skyu', -2, -2, 204, 60), sh('skyu', box(-2, -2, 204, 20), -.16), sh('skyu', box(-2, 36, 204, 24), .16),
      P('skyl', 'M-2 50Q50 40 100 50Q150 60 202 46V94H-2Z'), T(P('halo', oval(56, 90, 66, 22)), .4), sh('halo', oval(56, 90, 38, 12), .62),
      P('cloud', cloud(18, 34, 40, 13)), sh('cloud', cloud(21.5, 34, 33, 5), -.16), P('cloud', cloud(66, 18, 28, 9)), sh('cloud', cloud(68.5, 18, 23, 3.6), -.16),
      C('sun', 56, 90, 17), sh('sun', oval(56, 90, 11, 11), .35),
      R('sea', -2, 90, 204, 62), sh('sea', box(-2, 90, 204, 3), .12), sh('sea', box(-2, 124, 204, 28), -.2),
      sh('sea', dab(17, 101, 12, .8, 0, .2) + dab(100, 105, 13, .8, 0, .2) + dab(80, 127, 13, .9, 0, .2) + dab(28, 114, 9, .7, 0, .2) + dab(108, 92.6, 8, .5, 0) + dab(92, 140, 10, .8, 0, .2), .14),
      E('glit', 56, 98, 15, 2.6), E('glit', 56, 106.5, 10.5, 2.4), E('glit', 56, 115, 6.5, 2.2),
      P('rock', 'M202 152H92Q98 128 114 118Q128 110 132 96Q136 84 150 82L202 78Z'),
      sh('rock', poly([[152, 96], [202, 90], [202, 152], [154, 152], [162, 130], [148, 112]]), -.15),
      sh('rock', 'M94 152Q100 130 115.4 120Q129.4 112 133.4 98Q137 109 123 122Q107 133 103 152Z', .22),
      sh('rock', 'M133 97.6Q139 96 147 93Q162 88 202 88V92.6Q164 93 149.6 97.4Q141 100.4 134 101Z', -.32),
      sh('rock', poly([[118, 126], [128, 121], [125, 152], [112, 152]]) + poly([[176, 104], [188, 101], [190, 152], [181, 152], [184, 124]]), -.27),
      P('grass', 'M131 97Q135 82 152 80L202 75V88Q162 88 147 93Q138 96 131 97Z'), sh('grass', 'M134 95Q150 89 202 84V88Q162 88 147 93Q138 96 131 97Z', -.18), sh('grass', 'M133.6 90Q137 83 152 81.4L132 96Z', .16),
      G('beam', '163,21 104,6 104,34 163,27'), G('beam', '173,21 202,14 202,34 173,27'), sh('beam', poly([[163, 22.6], [104, 15], [104, 25], [163, 25.4]]) + poly([[173, 22.6], [202, 20], [202, 28], [173, 25.4]]), .45),
      R('tower', 132, 71, 20, 15), sh('tower', box(145.4, 71.3, 6.3, 14.4), -.14), G('roof', '128.5,72.5 142,60 155.5,72.5'), sh('roof', poly([[142, 60], [155.5, 72.5], [142, 72.5]]), -.22),
      P('top', 'M143.5 86V79.5Q146 76.5 148.5 79.5V86Z'),
      G('tower', '157,87 179,87 174,34 162,34'), sh('tower', poly([[169.5, 34], [174, 34], [179, 87], [171, 87]]), -.14),
      G('band', '161.05,44 174.95,44 175.9,54 160.1,54'), G('band', '159.1,64 176.9,64 177.85,74 158.15,74'), sh('band', poly([[169.8, 44], [174.95, 44], [175.9, 54], [170.1, 54]]) + poly([[170.35, 64], [176.9, 64], [177.85, 74], [170.65, 74]]), -.22),
      P('top', 'M165 87V80Q168 76 171 80V87Z'),
      R('top', 158.5, 30, 19, 4.5, 1), R('beam', 163, 18, 10, 12), sh('beam', box(166, 18.4, 4, 11.2), .55), G('top', '159.5,18 168,8 176.5,18'), sh('top', poly([[168, 8], [159.5, 18], [168, 18]]), .1),
      P('reef', 'M-2 152V130Q8 118 20 126Q30 114 42 128Q52 134 54 152Z'), P('reef', 'M64 152Q66 142 74 142Q82 142 84 152Z'),
      sh('reef', 'M-2 152V143Q26 137 53.4 147L54 152Z', -.22), sh('reef', 'M20 126Q30 114 42 128Q52 134 54 152H40Q40 136 32 128Q27 122 20 126Z' + 'M74 142Q82 142 84 152H77Q78 146 74 142Z', -.14),
    ],
    ink: l('M168 18v12') + l('M168 8V4') + l('M122 44q4-4 7 0q3-4 7 0M106 56q3-3 5 0q2-3 5 0') + l('M135 76.5h4.5v4.5h-4.5z'),
  },
  {
    id: 'flowers', name: 'Sunflowers', cap: 8,                                // the light falls from the upper left
    colors: [['wall', 'Wall', 'b3w2'], ['table', 'Tablecloth', 'r4y2w1'], ['vase', 'Vase', 'b1'], ['band', 'Vase stripe', 'w1'], ['stem', 'Stems', 'y2b2k1'], ['dark', 'Dark leaves', 'y1b2k2'], ['lite', 'Light leaves', 'y2b1'], ['pa', 'Yellow petals', 'y1'], ['pb', 'Pale petals', 'y2w1'], ['pc', 'Orange petals', 'r1y1'], ['seed', 'Flower hearts', 'y1k6'], ['cup', 'Cup', 'r2w1'], ['tea', 'Tea', 'r2y1k2'], ['dish', 'Saucer', 'k3w2'], ['plum', 'Plums', 'r2b1k3w1']],
    shapes: [
      R('wall', -2, -2, 204, 116), sh('wall', poly([[156, -2], [202, -2], [202, 112], [124, 112]]), -.07), sh('wall', box(-2, 102, 204, 10), -.08),
      R('table', -2, 112, 204, 40), sh('table', box(-2, 112, 204, 2.6), .25), sh('table', box(-2, 139, 204, 13), -.13),
      sh('table', oval(113, 124.6, 27, 3.2) + oval(56, 140.4, 25, 3) + oval(169, 136.6, 23, 2.8), -.3),
      P('stem', 'M98.3 40V74H101.7V40Z'), P('stem', 'M68 60Q84 62 95 74L98 72Q86 58.5 69 56.5Z'), P('stem', 'M132 58Q116 60 105 74L102 72Q114 56.5 131 54.5Z'), sh('stem', 'M100.2 40V74H101.7V40Z', -.2),
      P('dark', leaf(86, 67, 46, 86, 8)), sh('dark', halfLeaf(86, 67, 46, 86, 8), -.22), P('dark', leaf(114, 67, 154, 84, 8)), sh('dark', halfLeaf(114, 67, 154, 84, 8), -.22),
      P('lite', leaf(93, 72, 64, 98, 7)), sh('lite', halfLeaf(93, 72, 64, 98, 7), -.16), P('lite', leaf(107, 72, 136, 98, 7)), sh('lite', halfLeaf(107, 72, 136, 98, 7), -.16),
      P('vase', 'M90 70H110Q108 78 116 88Q124 100 114 124H86Q76 100 84 88Q92 78 90 70Z'), sh('vase', 'M104 70H110Q108 78 116 88Q124 100 114 124H104.6Q113 100 107 88Q102.6 78 104 70Z', -.24),
      sh('vase', stroke([[84.4, 106], [85, 113], [87.6, 120.6]], 2) + stroke([[92.4, 73], [90, 80], [86.6, 86.6]], 1.6), .3),
      P('band', 'M81.5 93.2H118.5Q119.8 98 119.5 102.5H80.5Q80.2 98 81.5 93.2Z'), sh('band', 'M108.4 93.2H118.5Q119.8 98 119.5 102.5H109.6Q109.8 98 108.4 93.2Z', -.16),
      sh('pb', petals(64, 52, 8, 18.6, 12, Math.PI / 12), -.2), P('pb', petals(64, 52, 8, 20, 12)), C('seed', 64, 52, 9), sh('seed', cres(64, 52, 9, 9, .8, .5), -.3),
      sh('pc', petals(138, 50, 8, 18.6, 12, .26 + Math.PI / 12), -.2), P('pc', petals(138, 50, 8, 20, 12, .26)), C('seed', 138, 50, 9), sh('seed', cres(138, 50, 9, 9, .8, .5), -.3),
      sh('pa', petals(100, 32, 9, 21.4, 13, .1 + Math.PI / 13), -.2), P('pa', petals(100, 32, 9, 23, 13, .1)), C('seed', 100, 32, 10.5), sh('seed', cres(100, 32, 10.5, 10.5, .8, .5), -.3),
      E('dish', 162, 132, 22, 5), sh('dish', cres(162, 132, 22, 5, 1.2, .4), -.16),
      P('cup', 'M172 116Q183 115 182 122Q181 128 171 127L171.5 124Q177.5 124.5 178.2 121.5Q178.8 118.5 172 119Z'),
      P('cup', 'M148 113H174Q174 130 161 131Q148 130 148 113Z'), sh('cup', 'M165.6 113H174Q174 130 161 131Q167.6 126 165.6 113Z', -.16), E('tea', 161, 113, 13, 3.2), sh('tea', oval(157, 112.5, 5.4, 1), .3),
      C('plum', 40, 128, 11), sh('plum', cres(40, 128, 11, 11, .8, .5), -.24), sh('plum', oval(35.4, 122.4, 2.8, 1.7, -.7), .35),
      C('plum', 58, 133, 9.5), sh('plum', cres(58, 133, 9.5, 9.5, .8, .5), -.24), sh('plum', oval(54, 128.2, 2.4, 1.5, -.7), .35),
    ],
    ink: o(97, 29, 1) + o(103, 30, 1) + o(100, 35, 1) + o(96, 34, 1) + o(104, 35.5, 1) + o(100, 27, 1) + o(62, 50, 1) + o(66, 54, 1) + o(61, 55, 1) + o(67, 49, 1) + o(136, 48, 1) + o(140, 52, 1) + o(135, 53, 1) + o(141, 47, 1)
      + l('M41 117q0-5 4-7') + l('M58 123.5q0-4 3-6'),
  },
  {
    id: 'village', name: 'Village street', cap: 8,                            // the sun is on the right
    colors: [['sky', 'Sky', 'b1w1'], ['cloud', 'Clouds and clock', 'w1'], ['sun', 'Sun', 'y1'], ['far', 'Far hills', 'y2b2k1w2'], ['lawn', 'Lawn', 'y3b1k1'], ['road', 'Road', 'y1k2w1'], ['wa', 'Pink house', 'r4w1'], ['wb', 'Yellow house', 'y2w1'], ['wc', 'Blue house', 'b2w1'], ['wd', 'Peach house', 'r4y2w1'], ['church', 'Church', 'k3w2'], ['tile', 'Tiled roofs', 'r3y1k3'], ['slate', 'Slate roofs', 'r1b2'], ['door', 'Doors', 'r2k1'], ['glass', 'Windows', 'b1k1'], ['tree', 'Trees and bushes', 'y1b2k3'], ['trunk', 'Tree trunks', 'r2y1k2']],
    shapes: [
      R('sky', -2, -2, 204, 80), sh('sky', box(-2, 34, 204, 46), .22),
      C('sun', 178, 20, 11), sh('sun', oval(180, 18, 6.4, 6.4), .3),
      P('cloud', cloud(22, 30, 40, 14)), sh('cloud', cloud(25.5, 30, 33, 5.4), -.12), P('cloud', cloud(120, 42, 28, 9)), sh('cloud', cloud(122.5, 42, 23, 3.6), -.12),
      P('far', 'M-2 72Q40 40 92 64Q142 36 202 60V122H-2Z'), sh('far', 'M-2 72Q40 40 92 64Q60 58 30 78Q12 90 -2 96Z', -.12), sh('far', 'M92 64Q142 36 202 60Q160 50 128 68Q108 80 100 96Z', -.12),
      R('trunk', 1, 104, 5, 15), sh('trunk', box(1.2, 104, 2, 15), -.2), C('tree', 3, 94, 13), sh('tree', cres(3, 94, 13, 13, 2.4, .5), -.22),
      R('trunk', 192, 106, 5, 13), sh('trunk', box(192.2, 106, 2, 13), -.2), C('tree', 195, 96, 12), sh('tree', cres(195, 96, 12, 12, 2.4, .5), -.22),
      R('road', -2, 118, 204, 28), sh('road', box(-2, 118, 204, 3), -.22), sh('road', box(30, 125.4, 14, 1.6) + box(70, 127.4, 14, 1.6) + box(112, 125.4, 14, 1.6) + box(154, 127.4, 14, 1.6), .45),
      ...house('wa', 14, 80, 34, 38, 'tile', 31, 60, 9, 53, 82),
      ...house('wb', 48, 68, 34, 50, 'slate', 65, 52, 44, 86, 70),
      ...house('church', 85, 44, 24, 74, 'slate', 97, 13, 81.5, 112.5, 46),
      ...house('wc', 112, 76, 34, 42, 'tile', 129, 58, 108, 150, 78),
      ...house('wd', 146, 86, 38, 32, 'slate', 165, 69, 141.5, 188.5, 88),
      C('cloud', 97, 58, 6), sh('cloud', cres(97, 58, 6, 6, 2.4, .4), -.12),
      ...[[19, 88, 10], [35, 88, 10], [54, 76, 10], [68, 76, 10], [54, 94, 10], [117, 84, 10], [133, 84, 10], [151, 94, 9], [171, 94, 9]].flatMap(([x, y, h]) => [R('glass', x, y, 8, h), sh('glass', poly([[x + 8, y], [x + 8, y + h * .62], [x + 2.6, y]]), .28)]),
      P('glass', 'M94 86V76Q97 71 100 76V86Z'),
      ...[[27, 102, 16], [67, 100, 18], [125, 100, 18], [161, 102, 16]].flatMap(([x, y, h]) => [R('door', x, y, 9, h), sh('door', box(x + .2, y + .2, 3, h - .4), -.22)]),
      P('door', 'M92 118V104Q97 97 102 104V118Z'), sh('door', 'M92 118V104Q93.4 102 95 100.8V118Z', -.22),
      P('lawn', 'M-2 134Q60 128 110 135Q160 141 202 131V152H-2Z'), sh('lawn', 'M-2 144Q60 139 110 146Q160 151 202 142V152H-2Z', -.13), sh('lawn', oval(53, 141.4, 18, 2.2) + oval(151.6, 143.4, 16, 2.2), -.28),
      P('tree', 'M40 141Q40 131 50 133Q54 126 62 132Q71 132 70 141Z'), sh('tree', 'M40 141Q40 131 50 133Q46.4 136 52 141Z', -.22), sh('tree', 'M56 130.4Q60 129.6 62 132Q67.6 132 69.4 136Q64 132.6 56 130.4Z', .16),
      P('tree', 'M140 143Q140 134 149 135Q153 129 160 134Q168 134 167 143Z'), sh('tree', 'M140 143Q140 134 149 135Q145.6 138 151 143Z', -.22), sh('tree', 'M154.6 132.6Q158 131.8 160 134Q165 134 166.6 138Q161.6 134.8 154.6 132.6Z', .16),
    ],
    ink: l('M97 58v-3.5M97 58l2.5 1.5') + l('M97 13V7M94 9.5h6') + l('M23 88v10M39 88v10M58 76v10M72 76v10M58 94v10M121 84v10M137 84v10M155 94v9M175 94v9') + o(34, 111, .9) + o(74, 110, .9) + o(132, 110, .9) + o(168, 111, .9)
      + l('M72 14q4-4 7 0q3-4 7 0'),
  },
  {
    id: 'reef', name: 'Coral reef', cap: 8,                                   // the light comes down from the surface
    colors: [['top', 'Shallow water', 'b3w2'], ['mid', 'Open water', 'b7w1'], ['deep', 'Deep water', 'r1b3'], ['sand', 'Sand', 'r2y3k2'], ['rock', 'Rocks', 'k4w1'], ['pink', 'Pink coral', 'r4w1'], ['red', 'Red coral', 'r7w1'], ['anem', 'Anemone', 'r3b1k3w1'], ['weed', 'Dark seaweed', 'y1b2k3'], ['kelp', 'Light seaweed', 'y3b1k1'], ['clown', 'Clownfish', 'r1y1'], ['white', 'White stripes', 'w1'], ['fish', 'Yellow fish', 'y1'], ['fin', 'Blue fins', 'b1'], ['shell', 'Turtle shell', 'r1y1k4'], ['skin', 'Turtle', 'y2b2k1w2'], ['star', 'Starfish', 'r5y1'], ['jelly', 'Jellyfish', 'r1b1k1w1'], ['chest', 'Treasure chest', 'r3y1k2'], ['iron', 'Iron bands', 'r3y1b4']],
    shapes: [
      R('top', -2, -2, 204, 46), sh('top', poly([[62, -2], [78, -2], [68, 42], [56, 42]]) + poly([[100, -2], [110, -2], [104, 44], [96, 44]]) + poly([[184, -2], [196, -2], [192, 42], [184, 42]]) + poly([[-2, -2], [8, -2], [4, 42], [-2, 42]]), .22),
      P('mid', 'M-2 40Q50 32 100 40Q150 48 202 38V96H-2Z'), sh('mid', 'M-2 40Q50 32 100 40Q150 48 202 38V47Q150 57 100 49Q50 41 -2 49Z', .16), sh('mid', 'M-2 76Q50 84 100 76Q150 68 202 78V96H-2Z', -.1),
      P('deep', 'M-2 90Q50 98 100 90Q150 82 202 92V132H-2Z'), sh('deep', 'M-2 110Q50 118 100 110Q150 102 202 112V132H-2Z', -.22),
      P('jelly', 'M14 30Q14 12 30 12Q46 12 46 30Q42 33.5 38 30Q34 33.5 30 30Q26 33.5 22 30Q18 33.5 14 30Z'),
      sh('jelly', 'M14 30Q14 25 16.6 21Q22 27 30 27Q38 27 43.4 21Q46 25 46 30Q42 33.5 38 30Q34 33.5 30 30Q26 33.5 22 30Q18 33.5 14 30Z', -.15), sh('jelly', oval(24, 17.6, 4.4, 2, -.5), .35),
      G('fin', '163,30 177,20 177,40'), sh('fin', poly([[163, 30], [177, 30], [177, 40]]), -.2), P('fin', 'M140 21.5Q150 9 160 21.5Z'), P('fin', 'M144 39Q150 47 157 39Z'),
      E('fish', 150, 30, 17, 10.5), sh('fish', cres(150, 30, 17, 10.5, 1.57, .42), -.16),
      P('skin', 'M110 53Q122 38 128 45Q120 52 115 58Z'), P('skin', 'M112 70Q124 84 112 88Q104 80 105 71Z'), P('skin', 'M84 70Q76 84 68 80Q74 70 81 66Z'), G('skin', '80,60 68,57 79,65'),
      sh('skin', 'M112 70Q124 84 112 88Q116 80 108.6 70.6Z' + 'M84 70Q76 84 68 80Q76 77 81 68Z', -.18),
      E('skin', 127, 60, 8, 6), sh('skin', cres(127, 60, 8, 6, 1.57, .45), -.18),
      E('shell', 100, 62, 23, 14.5), sh('shell', cres(100, 62, 23, 14.5, 1.57, .36), -.25), sh('shell', oval(93, 52.6, 8.4, 2.2, -.16), .16),
      G('clown', '24,84 11,75 11,93'), sh('clown', poly([[24, 84], [11, 84], [11, 93]]), -.18), P('clown', 'M34 74.5Q42 65 50 75Z'),
      E('clown', 40, 84, 18, 10.5), sh('clown', cres(40, 84, 18, 10.5, 1.57, .42), -.16),
      P('white', 'M33 74.300L38.5 73.600V94.400L33 93.700Z'), P('white', 'M46 74.100L50.5 75.5V92.5L46 93.900Z'), sh('white', poly([[33, 89.7], [38.5, 90.2], [38.5, 94.4], [33, 93.7]]) + poly([[46, 90.2], [50.5, 89.2], [50.5, 92.5], [46, 93.9]]), -.16),
      P('rock', 'M164 136Q166 116 184 113Q200 113 204 136Z'), sh('rock', 'M184 113Q200 113 204 136H187Q191 124 184 113Z', -.18),
      P('rock', 'M36 136Q38 119 50 119Q62 119 64 136Z'), sh('rock', 'M50 119Q62 119 64 136H52.6Q55.6 127 50 119Z', -.18),
      P('weed', 'M58 132Q52 116 60 104Q65 95 60 86Q71 97 67 109Q62 120 67 132Z'), P('weed', 'M150 132Q144 116 152 104Q157 95 152 84Q163 97 159 109Q154 120 159 132Z'),
      sh('weed', stroke([[64, 132], [60.6, 118], [65, 106], [64.6, 95]], [2.6, 2.8, 2.4, .6], false) + stroke([[156, 132], [152.6, 118], [157, 106], [156.6, 94]], [2.6, 2.8, 2.4, .6], false), -.22),
      P('kelp', 'M68 132Q65 122 70 114Q73 109 70 102Q78 109 76 117Q73 124 76 132Z'), P('kelp', 'M160 132Q157 122 163 113Q166 107 163 99Q171 107 169 116Q166 124 169 132Z'),
      sh('kelp', stroke([[73.4, 132], [71.6, 123], [74.6, 115], [74, 108]], [2, 2.2, 1.8, .4], false) + stroke([[166, 132], [164.2, 123], [167.6, 114], [167, 106]], [2, 2.2, 1.8, .4], false), -.18),
      P('sand', 'M-2 130Q30 124 60 130Q100 136 140 128Q170 124 202 130V152H-2Z'), sh('sand', 'M-2 143Q50 138 100 145Q150 149 202 142V152H-2Z', -.11),
      sh('sand', dab(100, 140, 10, .7, 0, .2) + dab(158, 145, 12, .7, 0, .2) + dab(64, 146.6, 9, .6, 0, .2) + dab(188, 147, 8, .6, 0, .2) + dab(8, 139, 8, .6, 0, .2), -.2),
      sh('sand', oval(26, 133.4, 19, 2) + oval(99, 137.4, 14, 1.8) + oval(134, 147.6, 17, 1.8) + oval(182, 137.2, 9, 1.6), -.22),
      P('pink', 'M8 132Q2 114 14 110Q16 99 27 103Q38 98 41 110Q50 116 42 132Z'), sh('pink', 'M8 132Q6 126 7.4 121Q24 128 45 122Q45.6 128 42 132Z', -.15),
      sh('pink', stroke([[14, 114], [18, 117], [19, 123]], 2) + stroke([[28, 107], [30, 112.6], [28, 119]], 2) + stroke([[36.6, 115], [34, 119], [34.4, 124.6]], 2), -.24), sh('pink', stroke([[11, 113.6], [15.6, 108.6], [20, 104.6]], 1.4) + stroke([[28, 102.6], [33, 102.4], [37.6, 105]], 1.4), .3),
      P('anem', 'M86 136Q81 118 88 116Q93 118 92 128Q92 111 99 111Q105 113 103 128Q106 115 111 117Q116 121 110 136Z'), sh('anem', 'M86 136Q84.6 131 84.8 127Q98 132 113.2 127Q113 132 110 136Z', -.2),
      P('red', 'M178 136V120Q171 116 171 106H175.5Q175.5 112 180 114V100H185V111Q191 109 191 102H195.5Q195.5 114 185 118V136Z'), sh('red', box(182.3, 100.3, 2.6, 35.6) + box(193.4, 102.3, 2, 6) + box(173.6, 106.3, 1.8, 5), -.22),
      P('chest', 'M118 134Q118 122 133 122Q148 122 148 134Z'), sh('chest', 'M121 130.6Q123 124.6 133 124.6Q143 124.6 145 130.6Q140 126.8 133 126.8Q126 126.8 121 130.6Z', .22),
      R('chest', 118, 134, 30, 13), sh('chest', box(118.2, 134, 29.6, 2.6), -.32), sh('chest', box(118.2, 143, 29.6, 3.8), -.16),
      R('iron', 123, 134, 3.5, 13), R('iron', 139.5, 134, 3.5, 13), R('iron', 131, 131.5, 4.5, 6, 1),
      G('star', star(30, 141, 9, 3.8, 5)), sh('star', oval(30, 141.2, 3.2, 3.2), -.14),
    ],
    ink: o(140, 27.5, 1.5) + o(52, 81.5, 1.5) + o(130.5, 58.5, 1.1) + l('M22 31q-3 6 0 11t0 10M30 31q3 6 0 11t0 10M38 31q-3 6 0 11t0 10') + l('M90 62h20M94.6 52.6l-1.6 9.4l1.6 9.6M105.4 52.6l1.6 9.4l-1.6 9.6')
      + `<circle cx="64" cy="70" r="2.5"/><circle cx="69" cy="62" r="1.8"/><circle cx="174" cy="52" r="2.5"/><circle cx="180" cy="60" r="1.6"/>`
      + l('M148 30q-3-4 0-8M153 32q-3-4 0-8'),
  },
];

// ── Built once: each color's recipe and the color it mixes to ──────────────────────────────────────────────────────
const RECIPE = new RegExp(`([${PM_ALL.join('')}])(\\d)`, 'g');
const recipe = s => { const m = emptyRecipe(); s.replace(RECIPE, (_, k, n) => { m[k] = +n; }); return m; };
// A painting from its drawing. `more` is what an exhibit adds (src/exhibits.js): keys (its pots, in their order; the five
// where none are given) and ex (the exhibit's id). by, year and title are a print's own credits.
// Two colors of a real painting that match at MERGE_AT% or better are one color to mix (Dec 2026, Jared: every color
// the pots could mix was too many). paintMatch gives whole numbers, so 93 is 92.5% rounded up. Going through the colors
// in play order, a color that matches one already kept is dropped and its shapes take the kept color; the brushwork
// pictures and the drawing order stay as they were. kept: each color's place in the play order before the merge (saves).
export const MERGE_AT = 93;
// Catalog entries already know every target, save index and region's color. Only drawing needs the path strings.
const traces = new WeakMap();
const region = (i, attrs) => [i, `<path fill-rule="evenodd" ${attrs}/>`];
export async function loadArtwork(p) {
  const entry = traces.get(p);
  if (!entry) return;
  if (entry.pending) return entry.pending;
  const { data } = entry;
  entry.pending = data.load(entry.retry ? '?retry=' + entry.retry : '').then(({ paths }) => {
    if (paths.length !== data.regions.length) throw new Error(`${p.id}: mismatched artwork`);
    p.shapes = data.regions.map(([color, index]) => region(color, `d="${paths[index]}"`));
    traces.delete(p);
    // Each render owns its colors, masks and stroke styles. Fill only the still-mounted paths, leaving
    // the viewer's zoom, HD images and any newer render intact.
    if (typeof document !== 'undefined') {
      for (const group of document.querySelectorAll(`[data-trace="${p.id}"]`)) {
        for (const el of group.querySelectorAll('[data-region]')) {
          el.setAttribute('d', paths[el.dataset.region]);
          el.removeAttribute('data-region');
        }
        group.removeAttribute('data-trace');
      }
    }
  }).catch(error => {
    entry.pending = null;
    entry.retry++; // A failed dynamic import can be cached by URL. Retry on the next draw.
    throw error;
  });
  return entry.pending;
}

function mergeColors(b) {
  const cc = b.colors.map(c => c.c);
  const kept = [], to = b.colors.map((c, i) => { const j = kept.findIndex(k => paintMatch(cc[k], cc[i]) >= MERGE_AT); if (j >= 0) return j; kept.push(i); return kept.length - 1; });
  return Object.assign(b, { colors: kept.map(i => b.colors[i]), shapes: b.shapes.map(([i, ...rest]) => [to[i], ...rest]), kept });
}
export function buildPainting(p, more = {}) {
  if (p.real?.load) {
    const { targets, orig, kept, size: [w, h] } = p.real;
    const colors = targets.map(([name, rec, c], j) => {
      const m = recipe(rec);
      return { name: p.names?.[kept[j]] || name, m, c, n: paintSum(m) };
    });
    const b = { id: p.id, name: p.name, cap: p.cap, colors, shapes: null, ink: '', keys: p.keys || more.keys || PM_KEYS,
      ex: more.ex || null, art: p.id, w, h, by: p.by || '', year: p.year || '', title: p.title || '', orig, kept };
    traces.set(b, { data: p.real, retry: 0 });
    return b;
  }
  // A real painting (tools/export.py): `real` holds its colors, each one's traced regions and, where it is not the
  // usual 200 by 150, its own size (a tall print keeps its shape); the brushwork is two
  // pictures in art/, laid over the mixed colors (see paintingSvg). tools/focal.py moves a color to the end of the list
  // without changing its id ("c12" stays "c12"), so `orig` (each color's place as export.py listed it) carries saves over.
  // The shapes are still drawn in export.py's order (by id): neighbouring paths overlap a little at their edges and the
  // brushwork pictures were made against that order, so only the play order changes, never the finished picture.
  if (p.real) p = { ...p, colors: p.real.colors.map((c, i) => [c[0], (p.names && p.names[i]) || c[1], c[2]]), shapes: p.real.paths.map((d, i) => [p.real.colors[i][0], `<path fill-rule="evenodd" d="${d}"/>`]).sort((a, b) => a[0].slice(1) - b[0].slice(1)), ink: '', art: p.id };
  const keys = p.colors.map(c => c[0]);
  const colors = p.colors.map(([, name, rec]) => { const m = recipe(rec); return { name, m, c: paintMix(m), n: paintSum(m) }; });
  const shapes = p.shapes.map(([k, el, t, d]) => { const i = keys.indexOf(k); if (i < 0) throw new Error(`${p.id}: no color ${k}`); return t || d ? [i, el, t || 0, d ? 1 : 0] : [i, el]; });
  const b = { id: p.id, name: p.name, cap: p.cap, colors, shapes, ink: p.ink, keys: p.keys || more.keys || PM_KEYS, ex: more.ex || null, art: p.art || '', w: (p.real && p.real.size ? p.real.size : [PT_W, PT_H])[0], h: (p.real && p.real.size ? p.real.size : [PT_W, PT_H])[1], by: p.by || '', year: p.year || '', title: p.title || '', orig: p.real ? p.real.colors.map(c => +c[0].slice(1)) : null, kept: null };
  return p.real ? mergeColors(b) : b;
}
// The first paintings as drawn: each color with its shadows and lights as tones of it (one mix lit or shaded).
export const FIRST_FLAT = RAW.map(p => buildPainting(p));
// split1 (Dec 2026, Jared: like the real paintings, every shade its own color to mix): tools/split-first.mjs gives each
// tone of a color its own recipe (the nearest the five paints make in the bowl), merged at MERGE_AT like a real painting,
// and writes src/first-split.js. A shade that is the same mix as its color, or too small to see, stays a tone of it.
// to['i@t']: [the new color, the tone left on the shape, whether it stays a detail].
function splitFirst(b) {
  const s = FIRST_SPLIT[b.id]; if (!s) return b;
  const colors = s.colors.map(([name, rec]) => { const m = recipe(rec); return { name, m, c: paintMix(m), n: paintSum(m) }; });
  const shapes = b.shapes.map(([i, el, t = 0, d = 0]) => { const x = s.to[`${i}@${t}`]; if (!x) throw new Error(`${b.id}: no split for ${i}@${t}`);
    const [j, t2, keep] = x, d2 = keep ? d : 0; return t2 || d2 ? [j, el, t2, d2] : [j, el]; });
  return { ...b, colors, shapes };
}
export const PAINTINGS = FIRST_FLAT.map(splitFirst);
export const PM_ORDER = PM_KEYS;

// ── Drawing ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
// A shape's tone: the same mixed color, shaded (t < 0, towards a deep blue shadow) or lit (t > 0, towards warm light),
// so a painting has form without more colors to mix. A shape is [color, element, tone]; see T() above.
const SHADOW = [30, 38, 72], LIGHT = [255, 248, 228];
const toned = (c, t) => (!c || !t ? c : c.map((v, k) => Math.round(v + ((t < 0 ? SHADOW : LIGHT)[k] - v) * Math.abs(t))));
// A painting as an SVG. cols: the paint on each color so far ([r, g, b], or nothing for bare canvas).
// opts: cur (the color being mixed now: its shapes pulse), fill (the color being painted in: its shapes are drawn bare
// with the paint over them under the brush's mask, see app.js), cls, label.
export function paintingSvg(p, cols, opts = {}) {
  const { cur = -1, fill = -1, cls = '', label = p.name } = opts;
  // The painting's own size. A small picture (a tile, a card) is always 4 by 3: a painting of another shape fills it, cropped.
  const PT_W = p.w || 200, PT_H = p.h || 150, own = PT_W * 3 !== PT_H * 4, small = !/\blg\b/.test(cls);
  const css = (cur >= 0 ? `--tc:${rgb(p.colors[cur].c)};` : '') + (own && !small ? `--ar:${(PT_W / PT_H).toFixed(4)};` : '');
  let body = '';
  for (const [i, el, t, det] of p.art ? [] : p.shapes) {
    const c = toned(cols[i], t);
    if (det && !c) continue;                       // a detail (brushwork, shading) is only there once its color is
    if (i === fill && c) body += (det ? '' : el.replace('/>', ` fill="${PAPER}"/>`)) + el.replace('/>', ` fill="${rgb(c)}" mask="url(#ptmask)" stroke="${rgb(c)}" class="ptnew"/>`);
    else if (i === cur && !c) body += el.replace('/>', ` fill="${PAPER}" class="ptcur"/>`);
    else body += el.replace('/>', c ? ` fill="${rgb(c)}" stroke="${rgb(c)}" class="pton"/>` : ` fill="${PAPER}"/>`);
  }
  if (p.art) {
    // A real painting: the paint lies under its brushwork (what is lighter than a region's own color is added, what is
    // darker taken away), and bare canvas lies over it, thin enough for the drawing to show through faintly.
    let on = '', bare = '';
    const entry = traces.get(p);
    if (entry && !entry.pending) loadArtwork(p).catch(error => console.warn('Artwork unavailable', p.id, error));
    const shapes = p.shapes || entry.data.regions.map(([color, index]) => region(color, `data-region="${index}"`));
    for (const [i, el] of shapes) {
      const c = cols[i];
      if (i === fill && c) on += el.replace('/>', ` fill="${PAPER}" stroke="none"/>`) + el.replace('/>', ` fill="${rgb(c)}" mask="url(#ptmask)" stroke="${rgb(c)}" class="ptnew"/>`);
      else if (c) on += el.replace('/>', ` fill="${rgb(c)}" stroke="${rgb(c)}" class="pton"/>`);
      else bare += el.replace('/>', i === cur ? ` fill="${PAPER}" class="ptcur"/>` : ` fill="${PAPER}"/>`);
    }
    const pic = (s, mode) => `<image href="art/${p.art}-${s}.jpg" x="0" y="0" width="${PT_W}" height="${PT_H}" preserveAspectRatio="none" style="mix-blend-mode:${mode}"/>`;
    body = `<rect x="-2" y="-2" width="${PT_W + 4}" height="${PT_H + 4}" fill="${PAPER}" stroke="none"/>${on}${pic('p', 'plus-lighter')}${pic('m', 'difference')}<g class="ptbare">${bare}</g>`;
    if (entry) body = `<g data-trace="${p.id}">${body}</g>`;
  }
  const defs = fill >= 0 ? `<defs><mask id="ptmask" maskUnits="userSpaceOnUse" x="-10" y="-10" width="${PT_W + 20}" height="${PT_H + 20}"><path id="ptbrush" d="" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"/></mask></defs>` : '';
  return `<svg class="ptsvg ${cls}" viewBox="0 0 ${PT_W} ${PT_H}" role="img" aria-label="${label}"${own && small ? ' preserveAspectRatio="xMidYMid slice"' : ''}${css ? ` style="${css}"` : ''}>${defs}<rect x="-2" y="-2" width="${PT_W + 4}" height="${PT_H + 4}" fill="${PAPER}"/><g class="ptshapes${p.art ? ' real' : ''}">${body}</g><g class="ptink">${p.ink}</g>${fill >= 0 ? '<g id="ptbr" class="ptbr" style="display:none"><path class="ptbrh" d="M2 -2L15 -15"/><path class="ptbrt" d="M0 0Q-1 -5 3 -6Q7 -7 6 -3Q5 1 0 0Z"/></g>' : ''}</svg>`;
}
