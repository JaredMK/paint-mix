// Paint Mix: the paintings. Each is flat vector art drawn by hand for this game, colouring-book style: shapes with ink
// outlines on a 200 by 150 canvas, in drawing order (back to front). Every shape belongs to one of the painting's colours,
// and every colour is a recipe the bowl can really make (never more squirts than the painting's bowl holds), so a
// perfect match is always possible. A painting starts as line art and each colour mixed fills its shapes.
import { PM_ALL, PM_KEYS, emptyRecipe, paintMix, paintSum } from './mix.js';

export const PAPER = '#f6efdf';                   // bare canvas (a shade off white, so white paint shows)
export const PT_W = 200, PT_H = 150;

// ── Shapes: [colour key, an SVG element with no fill] ────────────────────────────────────────────────────────────────
export const n1 = v => +(+v).toFixed(1);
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

// ── The paintings, easiest first ─────────────────────────────────────────────────────────────────────────────────────
const RAW = [
  {
    id: 'boat', name: 'Sailboat', cap: 6,
    colors: [['sky', 'Sky', 'b1w3'], ['sea', 'Sea', 'b1'], ['sun', 'Sun', 'y1'], ['isle', 'Island', 'y1b1'], ['sail', 'Big sail', 'w1'], ['jib', 'Small sail', 'r1'], ['hull', 'Hull', 'r1k1'], ['flag', 'Flag', 'r1y2']],
    shapes: [
      R('sky', -2, -2, 204, 100), C('sun', 160, 32, 15),
      P('isle', 'M-2 98C4 74 22 64 38 76C48 66 66 78 76 98Z'),
      R('sea', -2, 96, 204, 56),
      G('flag', '101,10 118,17 101,24'),
      P('sail', 'M105 28Q136 58 144 96H105Z'), P('jib', 'M96 42Q80 72 62 96H96Z'),
      P('hull', 'M54 104H146Q140 124 124 126H76Q60 124 54 104Z'),
    ],
    ink: l('M100.5 8V104') + l('M14 122q5-4 10 0t10 0') + l('M150 136q5-4 10 0t10 0') + l('M168 112q4-3 8 0t8 0') + l('M30 142q5-4 10 0t10 0') + l('M96 138q5-4 10 0t10 0')
      + l('M52 22q5-5 9 0q4-5 9 0') + l('M78 36q4-4 7 0q3-4 7 0') + l('M66 112H134'),
  },
  {
    id: 'fruit', name: 'Fruit bowl', cap: 6,
    colors: [['wall', 'Wall', 'b1w5'], ['table', 'Table', 'r1y2k1'], ['bowl', 'Bowl', 'w1'], ['band', 'Bowl stripe', 'b1'], ['apple', 'Apple', 'r1'], ['orange', 'Orange', 'r1y2'], ['banana', 'Banana', 'y1'], ['pear', 'Pear', 'y3b1'], ['grapes', 'Grapes', 'r1b1w1'], ['leaf', 'Leaves', 'y1b2']],
    shapes: [
      R('wall', -2, -2, 204, 104), R('table', -2, 102, 204, 50),
      P('banana', 'M108 92Q150 98 163 54L156 50Q146 80 110 80Z'),
      P('leaf', leaf(81, 61, 99, 52, 6)),
      C('apple', 78, 80, 18), C('orange', 110, 80, 16),
      P('bowl', 'M50 96H150Q146 130 116 132H84Q54 130 50 96Z'), P('bowl', 'M86 132H114L119 139H81Z'),
      P('band', 'M52 106H148L145 115H55Z'),
      C('grapes', 50, 95, 6.5), C('grapes', 62, 92, 6.5), C('grapes', 44, 105, 6.5), C('grapes', 56, 104, 6.5), C('grapes', 67, 102, 6.5), C('grapes', 50, 115, 6.5), C('grapes', 61, 114, 6.5), C('grapes', 55, 125, 6.5),
      P('leaf', leaf(60, 88, 44, 80, 5)),
      P('pear', 'M172 96C165 96 166 107 164 113C155 123 157 139 172 139C187 139 189 123 180 113C178 107 179 96 172 96Z'),
    ],
    ink: l('M79 63Q79 57 82 54') + l('M172 96Q172 90 175 88') + l('M60 88Q62 82 66 80') + l('M-2 102H50') + l('M150 102H164') + l('M181 102H202')
      + l('M68 72q3-5 8-5') + l('M103 72q2-4 6-4') + l('M167 118q-3 6-1 12'),
  },
  {
    id: 'cat', name: 'Window cat', cap: 6,
    colors: [['wall', 'Wall', 'y1b1w3'], ['night', 'Night sky', 'b3k1'], ['moon', 'Moon and stars', 'y1w2'], ['frame', 'Window frame', 'w1'], ['sill', 'Windowsill', 'r1y3k1'], ['curt', 'Curtains', 'r2w1'], ['fur', 'Cat', 'r1y4'], ['stripe', 'Stripes', 'r1y1k1'], ['chest', 'Chest and paws', 'y1w5'], ['collar', 'Collar', 'b1'], ['pot', 'Plant pot', 'r1w3'], ['plant', 'Plant', 'y1b2']],
    shapes: [
      R('wall', -2, -2, 204, 154),
      R('frame', 46, 8, 108, 100, 3),
      R('night', 54, 16, 43, 39), R('night', 103, 16, 43, 39), R('night', 54, 61, 43, 39), R('night', 103, 61, 43, 39),
      C('moon', 126, 34, 10), G('moon', star(70, 30, 5, 2, 4)), G('moon', star(86, 44, 3.5, 1.4, 4)), G('moon', star(138, 72, 4, 1.6, 4)),
      R('sill', 38, 106, 124, 10, 2),
      P('curt', 'M-2 -2H40Q44 34 34 70Q28 96 36 128H-2Z'), P('curt', 'M202 -2H160Q156 34 166 70Q172 96 164 128H202Z'),
      P('plant', leaf(64, 86, 54, 60, 6)), P('plant', leaf(65, 86, 68, 54, 6)), P('plant', leaf(66, 86, 80, 66, 5)),
      P('pot', 'M55 90H75L72 106H58Z'), R('pot', 53, 85, 24, 6, 1.5),
      P('fur', 'M118 98C138 104 150 98 151 86C152 78 143 78 143 86C142 93 132 95 120 90Z'),
      P('stripe', 'M151 86C152 78 143 78 143 86C143 88 142 90 141 91L148 95C150 92 151 89 151 86Z'),
      G('fur', '86,50 85,28 99,40'), G('fur', '114,50 115,28 101,40'),
      G('pot', '88.5,44 88,34 94.5,40'), G('pot', '111.5,44 112,34 105.5,40'),
      P('fur', 'M80 106C74 86 82 68 100 66C118 68 126 86 120 106Z'),
      P('stripe', 'M79 92L88 90L88 94L79.5 97Z'), P('stripe', 'M80 81L89 81L88.5 85L79 86Z'), P('stripe', 'M121 92L112 90L112 94L120.5 97Z'), P('stripe', 'M120 81L111 81L111.5 85L121 86Z'),
      E('chest', 100, 90, 9, 14),
      E('fur', 100, 53, 18, 15),
      P('stripe', 'M100 38L97.5 46H102.5Z'), P('stripe', 'M92 39.5L91.5 46.5L95.5 45.5Z'), P('stripe', 'M108 39.5L108.5 46.5L104.5 45.5Z'),
      E('chest', 100, 59, 7.5, 5.5),
      P('collar', 'M86 65Q100 73 114 65L115 69.5Q100 78 85 69.5Z'),
      E('chest', 92, 105, 6.5, 4.5), E('chest', 108, 105, 6.5, 4.5),
    ],
    ink: o(92.5, 51, 2.2) + o(107.5, 51, 2.2) + `<path class="dot" d="M98 56h4l-2 2.6z"/>` + l('M100 58.6v1.6m0 0q-2 2.4-4 .8m4-.8q2 2.4 4 .8') + l('M90 58l-11-2M90 60.5l-11 2M110 58l11-2M110 60.5l11 2')
      + l('M12 -2Q16 40 10 124') + l('M26 -2Q30 40 22 126') + l('M188 -2Q184 40 190 124') + l('M174 -2Q170 40 178 126') + l('M92 108v-2m16 2v-2') + o(100, 73.5, 2),
  },
  {
    id: 'lake', name: 'Mountain lake', cap: 6,
    colors: [['sky', 'Sky', 'b1w4'], ['peaks', 'Mountains', 'r1b1w3'], ['snow', 'Snow and cloud', 'w1'], ['sun', 'Sun', 'r1y3'], ['hills', 'Hills', 'y1b1w1'], ['lake', 'Lake', 'b2w1'], ['meadow', 'Meadow', 'y3b1w2'], ['path', 'Path', 'y1k1w4'], ['pines', 'Pine trees', 'y1b2'], ['wood', 'Trunks and door', 'r1y1b1'], ['cabin', 'Cabin', 'r1'], ['roof', 'Roof', 'b1k1w1'], ['lamp', 'Windows', 'y1']],
    shapes: [
      R('sky', -2, -2, 204, 90), C('sun', 20, 21, 11), P('snow', cloud(140, 26, 42, 15)),
      P('peaks', 'M-4 86L36 30L58 58L96 14L132 60L160 36L204 86Z'),
      P('snow', 'M96 14L83.8 28L89 25.5L93 31L98 25.5L102 30.5L106.8 27.8Z'), P('snow', 'M36 30L27.6 42L32 39.5L36 44.5L40 39.5L44.8 41.2Z'), P('snow', 'M160 36L148.8 45.6L154 43.5L158 48.5L163 43.5L169.2 46.6Z'),
      P('hills', 'M-2 76Q30 58 64 72Q100 86 140 68Q172 58 202 70V98H-2Z'),
      R('lake', -2, 90, 204, 30),
      P('meadow', 'M-2 112Q50 100 96 112Q150 124 202 108V152H-2Z'),
      P('path', 'M142 124H152Q150 134 128 138Q104 142 98 152H74Q84 134 116 130Q138 128 142 124Z'),
      R('wood', 23.5, 116, 5, 9), R('wood', 49.5, 123, 5, 8), R('wood', 185.5, 118, 5, 8),
      P('pines', pine(26, 58, 117, 16)), P('pines', pine(52, 72, 124, 13)), P('pines', pine(188, 70, 119, 12)),
      R('cabin', 157, 82, 7, 14),
      R('cabin', 124, 98, 46, 26), G('roof', '118,100 147,78 176,100'),
      R('wood', 142, 108, 10, 16), R('lamp', 128, 105, 9, 9), R('lamp', 157, 105, 9, 9),
    ],
    ink: l('M132.5 105v9M128 109.5h9M161.5 105v9M157 109.5h9') + o(149.5, 117, 1.1) + l('M36 102h12M66 105h10M98 103h18M106 109h10M4 104h10') + l('M160.5 78q-4-5 0-9t0-9'),
  },
  {
    id: 'light', name: 'Lighthouse', cap: 6,
    colors: [['skyu', 'Evening sky', 'b1w2'], ['skyl', 'Sunset glow', 'r1y1w4'], ['sun', 'Setting sun', 'y1w1'], ['cloud', 'Clouds', 'r1w4'], ['sea', 'Sea', 'r1b5'], ['glit', 'Sun on the water', 'r1y3w2'], ['rock', 'Cliff', 'k1w2'], ['grass', 'Grass', 'y2b1'], ['beam', 'Lamp and beams', 'y1'], ['tower', 'Tower and cottage', 'w1'], ['band', 'Red stripes', 'r1'], ['top', 'Lantern roof and doors', 'k1'], ['roof', 'Cottage roof', 'r2y3k1'], ['reef', 'Rocks', 'b1k1']],
    shapes: [
      R('skyu', -2, -2, 204, 60), P('skyl', 'M-2 50Q50 40 100 50Q150 60 202 46V94H-2Z'),
      P('cloud', cloud(18, 34, 40, 13)), P('cloud', cloud(66, 18, 28, 9)),
      C('sun', 56, 90, 17),
      R('sea', -2, 90, 204, 62),
      E('glit', 56, 98, 15, 2.6), E('glit', 56, 106.5, 10.5, 2.4), E('glit', 56, 115, 6.5, 2.2),
      P('rock', 'M202 152H92Q98 128 114 118Q128 110 132 96Q136 84 150 82L202 78Z'),
      P('grass', 'M131 97Q135 82 152 80L202 75V88Q162 88 147 93Q138 96 131 97Z'),
      G('beam', '163,21 104,6 104,34 163,27'), G('beam', '173,21 202,14 202,34 173,27'),
      R('tower', 132, 71, 20, 15), G('roof', '128.5,72.5 142,60 155.5,72.5'),
      P('top', 'M143.5 86V79.5Q146 76.5 148.5 79.5V86Z'),
      G('tower', '157,87 179,87 174,34 162,34'),
      G('band', '161.05,44 174.95,44 175.9,54 160.1,54'), G('band', '159.1,64 176.9,64 177.85,74 158.15,74'),
      P('top', 'M165 87V80Q168 76 171 80V87Z'),
      R('top', 158.5, 30, 19, 4.5, 1), R('beam', 163, 18, 10, 12), G('top', '159.5,18 168,8 176.5,18'),
      P('reef', 'M-2 152V130Q8 118 20 126Q30 114 42 128Q52 134 54 152Z'), P('reef', 'M64 152Q66 142 74 142Q82 142 84 152Z'),
    ],
    ink: l('M168 18v12') + l('M168 8V4') + l('M112 128q8 4 6 14M140 106q10 2 12 12M170 100q8 6 6 18M150 132q6 6 4 14M188 112q6 8 4 20') + l('M12 100q5-4 10 0t10 0M92 104q5-4 10 0t10 0M70 126q5-4 10 0t10 0M24 114q4-3 8 0')
      + l('M122 44q4-4 7 0q3-4 7 0M106 56q3-3 5 0q2-3 5 0') + l('M135 76.5h4.5v4.5h-4.5z'),
  },
  {
    id: 'flowers', name: 'Sunflowers', cap: 7,
    colors: [['wall', 'Wall', 'b1w3'], ['table', 'Tablecloth', 'r1y1w2'], ['vase', 'Vase', 'b1'], ['band', 'Vase stripe', 'w1'], ['stem', 'Stems', 'y2b1'], ['dark', 'Dark leaves', 'y1b2'], ['lite', 'Light leaves', 'y3b1w2'], ['pa', 'Yellow petals', 'y1'], ['pb', 'Pale petals', 'y1w2'], ['pc', 'Orange petals', 'r1y6'], ['seed', 'Flower hearts', 'r1y1b1'], ['cup', 'Cup', 'r1w3'], ['tea', 'Tea', 'r1y3k1'], ['dish', 'Saucer', 'k1w5'], ['plum', 'Plums', 'r2b1w2']],
    shapes: [
      R('wall', -2, -2, 204, 116), R('table', -2, 112, 204, 40),
      P('stem', 'M98.3 40V74H101.7V40Z'), P('stem', 'M68 60Q84 62 95 74L98 72Q86 58.5 69 56.5Z'), P('stem', 'M132 58Q116 60 105 74L102 72Q114 56.5 131 54.5Z'),
      P('dark', leaf(86, 67, 46, 86, 8)), P('dark', leaf(114, 67, 154, 84, 8)),
      P('lite', leaf(93, 72, 64, 98, 7)), P('lite', leaf(107, 72, 136, 98, 7)),
      P('vase', 'M90 70H110Q108 78 116 88Q124 100 114 124H86Q76 100 84 88Q92 78 90 70Z'),
      P('band', 'M81.5 93.2H118.5Q119.8 98 119.5 102.5H80.5Q80.2 98 81.5 93.2Z'),
      P('pb', petals(64, 52, 8, 20, 12)), C('seed', 64, 52, 9),
      P('pc', petals(138, 50, 8, 20, 12, .26)), C('seed', 138, 50, 9),
      P('pa', petals(100, 32, 9, 23, 13, .1)), C('seed', 100, 32, 10.5),
      E('dish', 162, 132, 22, 5),
      P('cup', 'M172 116Q183 115 182 122Q181 128 171 127L171.5 124Q177.5 124.5 178.2 121.5Q178.8 118.5 172 119Z'),
      P('cup', 'M148 113H174Q174 130 161 131Q148 130 148 113Z'), E('tea', 161, 113, 13, 3.2),
      C('plum', 40, 128, 11), C('plum', 58, 133, 9.5),
    ],
    ink: o(97, 29, 1) + o(103, 30, 1) + o(100, 35, 1) + o(96, 34, 1) + o(104, 35.5, 1) + o(100, 27, 1) + o(62, 50, 1) + o(66, 54, 1) + o(61, 55, 1) + o(67, 49, 1) + o(136, 48, 1) + o(140, 52, 1) + o(135, 53, 1) + o(141, 47, 1)
      + l('M41 117q0-5 4-7') + l('M58 123.5q0-4 3-6') + l('M88 110q12 4 24 0') + l('M66 82L46 86M134 81L154 84') + l('M-2 112H82M118 112H148M174 112H202'),
  },
  {
    id: 'village', name: 'Village street', cap: 7,
    colors: [['sky', 'Sky', 'b1w5'], ['cloud', 'Clouds and clock', 'w1'], ['sun', 'Sun', 'y1'], ['far', 'Far hills', 'y1b1w4'], ['lawn', 'Lawn', 'y3b1w1'], ['road', 'Road', 'y1k1w4'], ['wa', 'Pink house', 'r1w2'], ['wb', 'Yellow house', 'y1w2'], ['wc', 'Blue house', 'b1w2'], ['wd', 'Peach house', 'r1y1w3'], ['church', 'Church', 'k1w5'], ['tile', 'Tiled roofs', 'r3y2k1'], ['slate', 'Slate roofs', 'b1k1w1'], ['door', 'Doors', 'r1y1k1'], ['glass', 'Windows', 'b2k1'], ['tree', 'Trees and bushes', 'y1b2'], ['trunk', 'Tree trunks', 'r1y3k1']],
    shapes: [
      R('sky', -2, -2, 204, 80), C('sun', 178, 20, 11), P('cloud', cloud(22, 30, 40, 14)), P('cloud', cloud(120, 42, 28, 9)),
      P('far', 'M-2 72Q40 40 92 64Q142 36 202 60V122H-2Z'),
      R('trunk', 1, 104, 5, 15), C('tree', 3, 94, 13), R('trunk', 192, 106, 5, 13), C('tree', 195, 96, 12),
      R('road', -2, 118, 204, 18),
      R('wa', 14, 80, 34, 38), G('tile', '9,82 31,60 53,82'),
      R('wb', 48, 68, 34, 50), G('slate', '44,70 65,52 86,70'),
      R('church', 85, 44, 24, 74), G('slate', '81.5,46 97,13 112.5,46'),
      R('wc', 112, 76, 34, 42), G('tile', '108,78 129,58 150,78'),
      R('wd', 146, 86, 38, 32), G('slate', '141.5,88 165,69 188.5,88'),
      C('cloud', 97, 58, 6),
      R('glass', 19, 88, 8, 10), R('glass', 35, 88, 8, 10), R('door', 27, 102, 9, 16),
      R('glass', 54, 76, 8, 10), R('glass', 68, 76, 8, 10), R('glass', 54, 94, 8, 10), R('door', 67, 100, 9, 18),
      P('door', 'M92 118V104Q97 97 102 104V118Z'), P('glass', 'M94 86V76Q97 71 100 76V86Z'),
      R('glass', 117, 84, 8, 10), R('glass', 133, 84, 8, 10), R('door', 125, 100, 9, 18),
      R('glass', 151, 94, 8, 9), R('glass', 171, 94, 8, 9), R('door', 161, 102, 9, 16),
      P('lawn', 'M-2 134Q60 128 110 135Q160 141 202 131V152H-2Z'),
      P('tree', 'M40 141Q40 131 50 133Q54 126 62 132Q71 132 70 141Z'), P('tree', 'M140 143Q140 134 149 135Q153 129 160 134Q168 134 167 143Z'),
    ],
    ink: l('M97 58v-3.5M97 58l2.5 1.5') + l('M97 13V7M94 9.5h6') + l('M23 88v10M39 88v10M58 76v10M72 76v10M58 94v10M121 84v10M137 84v10M155 94v9M175 94v9') + o(34, 111, .9) + o(74, 110, .9) + o(132, 110, .9) + o(168, 111, .9)
      + l('M30 126h14M70 128h14M112 126h14M154 128h14') + l('M72 14q4-4 7 0q3-4 7 0'),
  },
  {
    id: 'reef', name: 'Coral reef', cap: 8,
    colors: [['top', 'Shallow water', 'b1w3'], ['mid', 'Open water', 'b2w1'], ['deep', 'Deep water', 'r1b5'], ['sand', 'Sand', 'r1y3k1w3'], ['rock', 'Rocks', 'k1w2'], ['pink', 'Pink coral', 'r1w2'], ['red', 'Red coral', 'r2w1'], ['anem', 'Anemone', 'r2b1w2'], ['weed', 'Dark seaweed', 'y1b2'], ['kelp', 'Light seaweed', 'y3b1w1'], ['clown', 'Clownfish', 'r1y4'], ['white', 'White stripes', 'w1'], ['fish', 'Yellow fish', 'y1'], ['fin', 'Blue fins', 'b1'], ['shell', 'Turtle shell', 'r1y2b1'], ['skin', 'Turtle', 'y1b1w4'], ['star', 'Starfish', 'r1y1'], ['jelly', 'Jellyfish', 'r1b1w4'], ['chest', 'Treasure chest', 'r2y3k1'], ['iron', 'Iron bands', 'k2w1']],
    shapes: [
      R('top', -2, -2, 204, 46), P('mid', 'M-2 40Q50 32 100 40Q150 48 202 38V96H-2Z'), P('deep', 'M-2 90Q50 98 100 90Q150 82 202 92V132H-2Z'),
      P('jelly', 'M14 30Q14 12 30 12Q46 12 46 30Q42 33.5 38 30Q34 33.5 30 30Q26 33.5 22 30Q18 33.5 14 30Z'),
      G('fin', '163,30 177,20 177,40'), P('fin', 'M140 21.5Q150 9 160 21.5Z'), P('fin', 'M144 39Q150 47 157 39Z'), E('fish', 150, 30, 17, 10.5),
      P('skin', 'M110 53Q122 38 128 45Q120 52 115 58Z'), P('skin', 'M112 70Q124 84 112 88Q104 80 105 71Z'), P('skin', 'M84 70Q76 84 68 80Q74 70 81 66Z'), G('skin', '80,60 68,57 79,65'), E('skin', 127, 60, 8, 6), E('shell', 100, 62, 23, 14.5),
      G('clown', '24,84 11,75 11,93'), P('clown', 'M34 74.5Q42 65 50 75Z'), E('clown', 40, 84, 18, 10.5),
      P('white', 'M33 74.300L38.5 73.600V94.400L33 93.700Z'), P('white', 'M46 74.100L50.5 75.5V92.5L46 93.900Z'),
      P('rock', 'M164 136Q166 116 184 113Q200 113 204 136Z'), P('rock', 'M36 136Q38 119 50 119Q62 119 64 136Z'),
      P('weed', 'M58 132Q52 116 60 104Q65 95 60 86Q71 97 67 109Q62 120 67 132Z'), P('weed', 'M150 132Q144 116 152 104Q157 95 152 84Q163 97 159 109Q154 120 159 132Z'),
      P('kelp', 'M68 132Q65 122 70 114Q73 109 70 102Q78 109 76 117Q73 124 76 132Z'), P('kelp', 'M160 132Q157 122 163 113Q166 107 163 99Q171 107 169 116Q166 124 169 132Z'),
      P('sand', 'M-2 130Q30 124 60 130Q100 136 140 128Q170 124 202 130V152H-2Z'),
      P('pink', 'M8 132Q2 114 14 110Q16 99 27 103Q38 98 41 110Q50 116 42 132Z'),
      P('anem', 'M86 136Q81 118 88 116Q93 118 92 128Q92 111 99 111Q105 113 103 128Q106 115 111 117Q116 121 110 136Z'),
      P('red', 'M178 136V120Q171 116 171 106H175.5Q175.5 112 180 114V100H185V111Q191 109 191 102H195.5Q195.5 114 185 118V136Z'),
      P('chest', 'M118 134Q118 122 133 122Q148 122 148 134Z'), R('chest', 118, 134, 30, 13),
      R('iron', 123, 134, 3.5, 13), R('iron', 139.5, 134, 3.5, 13), R('iron', 131, 131.5, 4.5, 6, 1),
      G('star', star(30, 141, 9, 3.8, 5)),
    ],
    ink: o(140, 27.5, 1.5) + o(52, 81.5, 1.5) + o(130.5, 58.5, 1.1) + l('M22 31q-3 6 0 11t0 10M30 31q3 6 0 11t0 10M38 31q-3 6 0 11t0 10') + l('M88 62h24M94 50.5l-2 11.5l2 12M106 50.5l2 11.5l-2 12')
      + `<circle cx="64" cy="70" r="2.5"/><circle cx="69" cy="62" r="1.8"/><circle cx="174" cy="52" r="2.5"/><circle cx="180" cy="60" r="1.6"/>` + l('M14 114q4 2 5 8M28 108q2 5 0 10M36 116q-3 3-2 8') + l('M123 127.5V134M141.200 127.5V134')
      + o(27, 139, .7) + o(33, 140, .7) + o(30, 144, .7) + l('M96 140h8M150 144h10M60 146h8') + l('M148 30q-3-4 0-8M153 32q-3-4 0-8'),
  },
];

// ── Built once: each colour's recipe and the colour it mixes to ──────────────────────────────────────────────────────
const RECIPE = new RegExp(`([${PM_ALL.join('')}])(\\d)`, 'g');
const recipe = s => { const m = emptyRecipe(); s.replace(RECIPE, (_, k, n) => { m[k] = +n; }); return m; };
// A painting from its drawing. `more` is what an exhibit adds (src/exhibits.js): keys (its pots, in their order; the five
// where none are given) and ex (the exhibit's id). by, year and title are a print's own credits.
export function buildPainting(p, more = {}) {
  // A real painting (tools/export.py): `real` holds its colours and each one's traced regions; the brushwork is two
  // pictures in art/, laid over the mixed colours (see paintingSvg).
  if (p.real) p = { ...p, colors: p.real.colors.map((c, i) => [c[0], (p.names && p.names[i]) || c[1], c[2]]), shapes: p.real.paths.map((d, i) => ['c' + i, `<path fill-rule="evenodd" d="${d}"/>`]), ink: '', art: p.id };
  const keys = p.colors.map(c => c[0]);
  const colors = p.colors.map(([, name, rec]) => { const m = recipe(rec); return { name, m, c: paintMix(m), n: paintSum(m) }; });
  const shapes = p.shapes.map(([k, el, t, d]) => { const i = keys.indexOf(k); if (i < 0) throw new Error(`${p.id}: no colour ${k}`); return t || d ? [i, el, t || 0, d ? 1 : 0] : [i, el]; });
  return { id: p.id, name: p.name, cap: p.cap, colors, shapes, ink: p.ink, keys: p.keys || more.keys || PM_KEYS, ex: more.ex || null, art: p.art || '', by: p.by || '', year: p.year || '', title: p.title || '' };
}
export const PAINTINGS = RAW.map(p => buildPainting(p));
export const PM_ORDER = PM_KEYS;

// ── Drawing ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
// A shape's tone: the same mixed colour, shaded (t < 0, towards a deep blue shadow) or lit (t > 0, towards warm light),
// so a painting has form without more colours to mix. A shape is [colour, element, tone]; see T() below.
const SHADOW = [30, 38, 72], LIGHT = [255, 248, 228];
const toned = (c, t) => (!c || !t ? c : c.map((v, k) => Math.round(v + ((t < 0 ? SHADOW : LIGHT)[k] - v) * Math.abs(t))));
export const T = (shape, t) => [shape[0], shape[1], t];
// A detail: a shape that is not marked out on the bare canvas and comes with its colour (brush dabs, a shadow's edge).
// Every colour needs at least one plain shape, so the player sees where it goes.
export const D = (shape, t = 0) => [shape[0], shape[1], t, 1];
// A painting as an SVG. cols: the paint on each colour so far ([r, g, b], or nothing for bare canvas).
// opts: cur (the colour being mixed now: its shapes pulse), fill (the colour being painted in: its shapes are drawn bare
// with the paint over them under the brush's mask, see app.js), cls, label.
export function paintingSvg(p, cols, opts = {}) {
  const { cur = -1, fill = -1, cls = '', label = p.name } = opts;
  let body = '';
  for (const [i, el, t, det] of p.art ? [] : p.shapes) {
    const c = toned(cols[i], t);
    if (det && !c) continue;                       // a detail (brushwork, shading) is only there once its colour is
    if (i === fill && c) body += (det ? '' : el.replace('/>', ` fill="${PAPER}"/>`)) + el.replace('/>', ` fill="${rgb(c)}" mask="url(#ptmask)" stroke="${rgb(c)}" class="ptnew"/>`);
    else if (i === cur && !c) body += el.replace('/>', ` fill="${PAPER}" class="ptcur"/>`);
    else body += el.replace('/>', c ? ` fill="${rgb(c)}" stroke="${rgb(c)}" class="pton"/>` : ` fill="${PAPER}"/>`);
  }
  if (p.art) {
    // A real painting: the paint lies under its brushwork (what is lighter than a region's own colour is added, what is
    // darker taken away), and bare canvas lies over it, thin enough for the drawing to show through faintly.
    let on = '', bare = '';
    for (const [i, el] of p.shapes) {
      const c = cols[i];
      if (i === fill && c) on += el.replace('/>', ` fill="${PAPER}" stroke="none"/>`) + el.replace('/>', ` fill="${rgb(c)}" mask="url(#ptmask)" stroke="${rgb(c)}" class="ptnew"/>`);
      else if (c) on += el.replace('/>', ` fill="${rgb(c)}" stroke="${rgb(c)}" class="pton"/>`);
      else bare += el.replace('/>', i === cur ? ` fill="${PAPER}" class="ptcur"/>` : ` fill="${PAPER}"/>`);
    }
    const pic = (s, mode) => `<image href="art/${p.art}-${s}.jpg" x="0" y="0" width="${PT_W}" height="${PT_H}" preserveAspectRatio="none" style="mix-blend-mode:${mode}"/>`;
    body = `<rect x="-2" y="-2" width="${PT_W + 4}" height="${PT_H + 4}" fill="${PAPER}" stroke="none"/>${on}${pic('p', 'plus-lighter')}${pic('m', 'difference')}<g class="ptbare">${bare}</g>`;
  }
  const defs = fill >= 0 ? `<defs><mask id="ptmask" maskUnits="userSpaceOnUse" x="-10" y="-10" width="${PT_W + 20}" height="${PT_H + 20}"><path id="ptbrush" d="" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"/></mask></defs>` : '';
  return `<svg class="ptsvg ${cls}" viewBox="0 0 ${PT_W} ${PT_H}" role="img" aria-label="${label}"${cur >= 0 ? ` style="--tc:${rgb(p.colors[cur].c)}"` : ''}>${defs}<rect x="-2" y="-2" width="${PT_W + 4}" height="${PT_H + 4}" fill="${PAPER}"/><g class="ptshapes${p.art ? ' real' : ''}">${body}</g><g class="ptink">${p.ink}</g>${fill >= 0 ? '<g id="ptbr" class="ptbr" style="display:none"><path class="ptbrh" d="M2 -2L15 -15"/><path class="ptbrt" d="M0 0Q-1 -5 3 -6Q7 -7 6 -3Q5 1 0 0Z"/></g>' : ''}</svg>`;
}
