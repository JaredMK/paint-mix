// Paint Mix: the first exhibit, Japanese woodblock prints. Six famous prints by Hokusai and Hiroshige (1830s to 1850s,
// long in the public domain), each redrawn by hand for this game as a simple colouring-book picture: flat shapes and ink
// outlines on the 200 by 150 canvas, like the starter paintings (src/paintings.js). No scan or photograph of a print is
// used. The tall prints (Sudden Shower, Plum Garden, Fireworks) are drawn as a wide crop.
// The exhibit has its own six pots: the printers' colours (src/mix.js). Every colour below is a recipe of those six,
// no bigger than its print's bowl, so each can be mixed exactly.
import { C, E, G, P, R, l, n1, o, petals, pine, star } from './paintings.js';

// A wisp of cloud: its left end, its base line, its width and height.
const wisp = (x, y, w, h) => `M${x} ${y}Q${n1(x + w * .14)} ${n1(y - h)} ${n1(x + w * .34)} ${n1(y - h * .6)}Q${n1(x + w * .5)} ${n1(y - h * 1.4)} ${n1(x + w * .68)} ${n1(y - h * .6)}Q${n1(x + w * .88)} ${n1(y - h)} ${x + w} ${y}Q${n1(x + w * .5)} ${n1(y + h * .5)} ${x} ${y}Z`;
// The title slip every print carries in a corner: a narrow label with a few brush marks.
const slip = (c, x, y) => R(c, x, y, 11, 26, 1);
const slipInk = (x, y) => l(`M${x + 3.5} ${y + 4}v5M${x + 7.5} ${y + 4}v8M${x + 3.5} ${y + 12}v9M${x + 7.5} ${y + 15}v6`);
// A plum blossom: five petals round a heart.
const bloom = (cx, cy, r = 6.5, rot = -1.57) => [P('bloom', petals(cx, cy, 2, r, 5, rot)), C('heart', cx, cy, 2.2)];
// A small tree far off, in blossom: where its trunk stands.
const farTree = (x, y) => [
  P('far', `M${x - 2} ${y}L${x - 1} ${y - 11}L${x - 8} ${y - 19}L${x - 6} ${y - 21}L${x} ${y - 15}L${x + 5} ${y - 24}L${x + 7.5} ${y - 22.5}L${x + 2} ${y - 11}L${x + 2.5} ${y}Z`),
  C('bloom', x - 8.5, y - 22.5, 3.4), C('bloom', x + 7.5, y - 26, 3.4), C('bloom', x - 1, y - 20, 3), C('bloom', x + 9, y - 17, 2.8), C('bloom', x - 11, y - 15, 2.8),
];
// Someone walking, bent under a hat or an umbrella (as in the prints, no face shows): where their feet are, the colour
// of their coat and of what they hold over them, and its shape ('hat': a wide straw cone; 'umb': a half-shut umbrella).
const walker = (x, y, coat, top, kind = 'hat') => [
  R('skin', x - 4.2, y - 8, 3, 8), R('skin', x + 1.2, y - 8, 3, 8),
  P(coat, `M${x - 5} ${y - 22}h10l2.5 15h-15z`),
  kind === 'umb' ? G(top, `${x - 13},${y - 20} ${x + 1},${y - 36} ${x + 13},${y - 20} ${x},${y - 23}`) : G(top, `${x - 10.5},${y - 20.5} ${x},${y - 29} ${x + 10.5},${y - 20.5}`),
];
// A hut under snow: its wall's top left corner and width. The thatched roof is its own colour, with snow lying
// along the ridge (the top third of the roof), so painting the snowy hills never paints the roofs.
const hut = (x, y, w) => {
  const mx = n1(x + w / 2), hw = w / 2 + 5, k = 0.36;
  return [R('wall', x, y, w, 11), G('roof', `${x - 5},${y + .5} ${mx},${y - 13} ${x + w + 5},${y + .5}`),
    G('snow', `${n1(mx - hw * k)},${n1(y - 13 + 13.5 * k)} ${mx},${y - 13.6} ${n1(mx + hw * k)},${n1(y - 13 + 13.5 * k)}`)];
};
// A bare tree with snow on its boughs: where it stands, how tall.
const snowTree = (x, y, h) => [
  P('tree', `M${x - 2.5} ${y}L${x - 1.5} ${n1(y - h * .45)}L${x - 9} ${n1(y - h * .72)}L${x - 7} ${n1(y - h * .78)}L${x - .5} ${n1(y - h * .6)}L${x} ${y - h}L${x + 2.5} ${y - h}L${x + 2} ${n1(y - h * .52)}L${x + 9} ${n1(y - h * .84)}L${x + 11} ${n1(y - h * .78)}L${x + 2.5} ${n1(y - h * .36)}L${x + 3} ${y}Z`),
  E('snow', x - 8.5, n1(y - h * .8), 4.6, 2.6), E('snow', x + 10.5, n1(y - h * .86), 4.6, 2.6), E('snow', x + 1.2, n1(y - h * 1.02), 4, 2.4),
];
// Rain: thin ink lines down the whole picture at two slants.
const rain = () => {
  let a = '', b = '';
  for (let x = -6; x < 232; x += 9) a += `M${x} -2L${x - 22} 152`;
  for (let x = 2; x < 250; x += 15) b += `M${x} -2L${x - 40} 152`;
  return `<path d="${a}" stroke-width=".7" opacity=".7"/><path d="${b}" stroke-width=".5" opacity=".55"/>`;
};
// A pier of the rain bridge: two posts and a brace, from under the side beam down into the river.
const pier = x => { const y = n1(122 - (x + 2) * .098); return [R('wood', x, y, 4.6, n1(154 - y)), R('wood', x + 14, n1(y - 1.4), 4.6, n1(155.4 - y)), G('wood', `${x - 4},${n1(y + 13)} ${x + 23},${n1(y + 10.4)} ${x + 23},${n1(y + 14.6)} ${x - 4},${n1(y + 17.2)}`)]; };
// Two posts of the fireworks bridge, from under its deck into the river.
const posts = (x, y) => [R('bridge', x, y, 4, n1(137 - y)), R('bridge', x + 9, y, 4, n1(137 - y))];
// Sparks in a ring round a burst.
const ring = (cx, cy, r, n, rr, rot = 0) => Array.from({ length: n }, (_, i) => { const a = rot + i * 2 * Math.PI / n; return C('ember', n1(cx + r * Math.cos(a)), n1(cy + r * Math.sin(a)), rr); });

const flat = a => a.reduce((out, s) => (Array.isArray(s[0]) ? out.concat(s) : out.concat([s])), []);

const PRINTS = [
  {
    id: 'uk-fuji', name: 'Red Fuji', cap: 6, by: 'Hokusai', year: 'c. 1831', title: 'Fine Wind, Clear Morning',
    colors: [['high', 'High sky', 'p1'], ['sky', 'Sky', 'p1e2'], ['cloud', 'Clouds and snow', 'e1'], ['low', 'Lower slopes', 'v1y2'], ['fuji', 'Mountain', 'v1'], ['peak', 'Summit', 'v3i1'], ['wood', 'Forest', 'p1y2'], ['pine', 'Trees', 'p1y1i1']],
    shapes: flat([
      R('sky', -2, -2, 204, 154),
      P('high', 'M-2 -2H202V26Q176 34 150 27Q120 20 92 28Q60 36 30 28Q14 24 -2 28Z'),
      P('cloud', wisp(8, 46, 34, 5)), P('cloud', wisp(50, 42, 30, 5)), P('cloud', wisp(-8, 60, 32, 5)), P('cloud', wisp(30, 58, 36, 5)), P('cloud', wisp(72, 56, 26, 4.5)),
      P('cloud', wisp(8, 74, 32, 5)), P('cloud', wisp(46, 72, 28, 4.5)), P('cloud', wisp(-6, 90, 30, 5)), P('cloud', wisp(28, 88, 26, 4.5)),
      P('cloud', wisp(146, 38, 30, 5)), P('cloud', wisp(170, 52, 36, 5)), P('cloud', wisp(180, 68, 28, 4.5)),
      P('low', 'M-2 130Q22 120 40 106Q90 66 123 24L133 24Q152 56 180 88Q192 97 202 102V152H-2Z'),
      P('fuji', 'M40 106Q90 66 123 24L133 24Q152 56 180 88Q160 98 138 92Q112 86 90 98Q62 110 40 106Z'),
      P('peak', 'M123 24L126 22L129 24.5L133 24Q138.7 33.6 145.2 43.2L138 41L134 52L128 42L122 53L117 42L109.1 40.7Q116.4 32.4 123 24Z'),
      G('cloud', '125,27 122,45 129.5,28'), G('cloud', '131,28 134.5,44 135,29.5'),
      P('wood', 'M-2 128Q14 116 30 122Q44 108 62 116Q78 104 96 112Q112 102 130 110Q150 100 168 108Q186 100 202 108V152H-2Z'),
      P('pine', pine(16, 120, 141, 7.5)), P('pine', pine(46, 115, 136, 7.5)), P('pine', pine(80, 110, 132, 7.5)), P('pine', pine(114, 108, 130, 7.5)), P('pine', pine(150, 106, 128, 7.5)), P('pine', pine(184, 106, 128, 7.5)),
      P('pine', pine(30, 130, 152, 7.5)), P('pine', pine(64, 126, 148, 7.5)), P('pine', pine(98, 124, 146, 7.5)), P('pine', pine(132, 122, 144, 7.5)), P('pine', pine(168, 120, 142, 7.5)),
      slip('cloud', 8, 5),
    ]),
    ink: slipInk(8, 5) + l('M100 60Q94 70 86 78M112 58Q108 70 102 80M150 62Q154 72 162 80M140 60Q142 70 146 78') + o(8, 142, 1) + o(50, 144, 1) + o(82, 142, 1) + o(116, 140, 1) + o(150, 138, 1) + o(186, 138, 1) + o(196, 146, 1) + o(14, 148, 1),
  },
  {
    id: 'uk-wave', name: 'Great Wave', cap: 6, by: 'Hokusai', year: 'c. 1831', title: 'Under the Wave off Kanagawa',
    colors: [['sky', 'Sky', 'v1e5'], ['storm', 'Storm cloud', 'v1i1e4'], ['fuji', 'Mount Fuji', 'i1e1'], ['sea', 'Far sea', 'p1e3'], ['deep', 'The wave', 'p1'], ['mid', 'Wave stripes', 'p1e1'], ['foam', 'Foam and snow', 'e1'], ['boat', 'Boats', 'v1y1e4'], ['men', 'Rowers', 'i1']],
    shapes: flat([
      R('sky', -2, -2, 204, 154),
      P('storm', 'M-2 86Q30 66 66 74Q96 56 126 66Q156 52 202 64V116H-2Z'),
      P('fuji', 'M102 108Q120 95 126.5 83L131.5 83Q140 96 160 108Z'),
      G('foam', '126.5,83 131.5,83 136.5,91 132.5,89 130.5,94 127.5,89 123,92'),
      P('sea', 'M-2 104Q60 100 110 106Q150 110 176 100Q190 94 202 92V152H-2Z'),
      P('deep', 'M-2 152V62Q18 50 32 32Q48 10 78 10Q108 12 122 46Q110 34 98 36Q84 40 80 60Q78 86 96 106Q118 126 150 130Q178 130 202 118V152Z'),
      P('mid', 'M-2 92Q26 70 40 44Q52 24 74 20Q58 32 50 54Q38 88 -2 116Z'),
      P('mid', 'M16 152Q52 112 60 74Q62 50 80 32Q72 56 74 82Q78 118 54 152Z'),
      P('mid', 'M92 152Q104 136 98 116Q116 132 146 138Q124 142 116 152Z'),
      P('foam', 'M22 48Q30 26 46 14Q62 4 82 5Q112 8 126 50L119 44L118.5 53L112.5 45L110 55L104.5 45L100.5 53L97 44.5L91.5 51L90.5 44Q88 30 74 22Q56 18 44 32Q36 42 32 54Q26 54 22 48Z'),
      C('foam', 131, 60, 2.4), C('foam', 124, 67, 2), C('foam', 138, 70, 2.2), C('foam', 117, 75, 2), C('foam', 143, 58, 2), C('foam', 111, 65, 2.2), C('foam', 130, 76, 1.8),
      P('boat', 'M28 104Q48 118 76 112L77 117Q48 126 26 109Z'),
      C('men', 40, 108, 2.7), C('men', 50, 111, 2.7), C('men', 60, 112, 2.7), C('men', 70, 111, 2.7),
      P('boat', 'M100 114Q128 128 166 112L168 117Q130 136 98 119Z'),
      C('men', 112, 118, 2.7), C('men', 122, 120.5, 2.7), C('men', 132, 121, 2.7), C('men', 142, 119.5, 2.7), C('men', 152, 117, 2.7),
      P('boat', 'M150 140Q178 144 202 128V135Q178 152 148 145Z'),
      C('men', 164, 139.5, 2.7), C('men', 174, 138.5, 2.7), C('men', 184, 136, 2.7), C('men', 194, 132, 2.7),
      slip('foam', 8, 5),
    ]),
    ink: slipInk(8, 5) + l('M50 22Q62 12 80 12M40 34Q46 24 54 20') + l('M166 104q5-4 10 0t10 0M112 100q4-3 8 0M70 140q5-4 10 0t10 0M132 146q4-3 8 0'),
  },
  {
    id: 'uk-plum', name: 'Plum Garden', cap: 6, by: 'Hiroshige', year: '1857', title: 'Plum Garden at Kameido',
    colors: [['red', 'Red sky', 'n1'], ['pink', 'Rosy sky', 'n1e1'], ['pale', 'Pale sky', 'n1e4'], ['lawn', 'Far lawn', 'p1y3e2'], ['far', 'Far trees', 'i1e2'], ['folk', 'Visitors', 'p1e1'], ['fence', 'Fence', 'v1y1i1e3'], ['ground', 'Grass', 'p1y3'], ['trunk', 'Old plum tree', 'v1i1'], ['bloom', 'Blossom', 'e1'], ['heart', 'Blossom hearts', 'y1']],
    shapes: flat([
      R('red', -2, -2, 204, 36),
      P('pink', 'M-2 30Q50 24 100 30Q150 36 202 28V66H-2Z'),
      P('pale', 'M-2 60Q50 54 100 60Q150 66 202 58V96H-2Z'),
      R('lawn', -2, 92, 204, 20),
      farTree(20, 97), farTree(148, 97), farTree(186, 96),
      P('folk', 'M113 91h7l1.5 11h-10z'), P('folk', 'M124 92h6.5l1.5 10h-9.5z'), P('folk', 'M57 92h6.5l1.5 10h-9.5z'),
      R('fence', -2, 98, 204, 5.5),
      P('ground', 'M-2 110Q50 104 100 110Q150 116 202 108V152H-2Z'),
      P('trunk', 'M92 54L84 97L89.5 97.5L99 55Z'), P('trunk', 'M112 47L117.5 9L122.5 10L120 48Z'), P('trunk', 'M156 55L168 15L172.8 16.5L164 57Z'), P('trunk', 'M42 78L21 55L25 51.5L47 71Z'),
      P('trunk', 'M-2 98Q24 94 44 74Q58 58 60 -2H80Q80 30 72 53Q96 43 126 47Q166 53 202 39V53Q168 67 128 61Q98 57 74 73Q52 93 30 114Q14 126 -2 130Z'),
      bloom(118, 9, 7, .2), bloom(125.5, 27, 6), bloom(109, 31, 6, .6), bloom(171, 14, 7, 1), bloom(159, 36, 6, .3), bloom(177, 35, 6),
      bloom(20, 52, 7, .9), bloom(33, 62, 5.5), bloom(85, 100, 7, .4), bloom(97, 80, 5.5, 1.2), bloom(143, 43, 5.5, .8), bloom(192, 30, 6, .5), bloom(48, 20, 6.5, 1.1),
      C('bloom', 130, 14, 2.6), C('bloom', 103, 18, 2.6), C('bloom', 182, 22, 2.6), C('bloom', 12, 64, 2.6), C('bloom', 76, 88, 2.6), C('bloom', 150, 28, 2.6),
      slip('heart', 8, 5),
    ]),
    ink: slipInk(8, 5) + o(116.5, 88.5, 2.4) + o(127.2, 89.5, 2.4) + o(60.2, 89.5, 2.4) + l('M70 98v5.5M100 98v5.5M138 98v5.5M168 98v5.5M196 98v5.5')
      + l('M6 112Q30 104 48 84M64 40Q68 20 66 4M90 52Q120 50 150 56') + l('M40 128q4-5 8 0M120 130q4-5 8 0M170 124q4-5 8 0M80 140q4-5 8 0M150 144q4-5 8 0'),
  },
  {
    id: 'uk-snow', name: 'Night Snow', cap: 6, by: 'Hiroshige', year: 'c. 1833', title: 'Evening Snow at Kanbara',
    colors: [['night', 'Night sky', 'v1i2'], ['dusk', 'Low sky', 'v1i1e3'], ['mount', 'Far mountain', 'i1e5'], ['snow', 'Snow', 'e1'], ['shade', 'Snow shadows', 'p1e5'], ['wall', 'Huts', 'v1y1i1e2'], ['roof', 'Thatched roofs', 'v2y2i1'], ['tree', 'Bare trees', 'v3i1'], ['umb', 'Umbrella', 'y2e1'], ['coat', 'Blue coat', 'p1e1'], ['straw', 'Straw hats and cape', 'y1i1e4'], ['robe', 'Purple coat', 'n1i1'], ['skin', 'Bare legs', 'v1e3']],
    shapes: flat([
      R('night', -2, -2, 204, 60),
      P('dusk', 'M-2 44Q50 38 100 44Q150 50 202 42V104H-2Z'),
      C('snow', 20, 14, 2.2), C('snow', 50, 26, 2.2), C('snow', 78, 10, 2.2), C('snow', 106, 26, 2.2), C('snow', 134, 12, 2.2), C('snow', 162, 28, 2.2), C('snow', 188, 12, 2.2), C('snow', 36, 38, 2.2),
      C('snow', 92, 42, 2), C('snow', 120, 56, 2), C('snow', 186, 44, 2), C('snow', 6, 30, 2), C('snow', 148, 36, 2), C('snow', 64, 34, 2),
      P('mount', 'M92 104Q126 62 150 48Q166 42 178 52Q192 64 202 68V106H92Z'),
      P('snow', 'M-2 56Q24 42 52 54Q78 64 104 88Q114 98 126 106H-2Z'),
      hut(19, 67, 26), hut(52, 79, 26),
      snowTree(92, 104, 30),
      hut(152, 95, 32), snowTree(190, 108, 34),
      P('snow', 'M-2 102Q50 96 100 106Q150 116 202 104V152H-2Z'),
      P('shade', 'M-2 141Q30 134 64 141Q30 145 -2 149Z'), P('shade', 'M104 145Q150 136 202 139V147Q150 143 104 149Z'), P('shade', 'M30 112Q52 106 76 112Q52 113 30 116Z'),
      E('shade', 68, 131.5, 10, 2.4), E('shade', 96, 135.5, 10, 2.4), E('shade', 148, 130.5, 10, 2.4),
      walker(60, 131, 'coat', 'umb', 'umb'), walker(88, 135, 'straw', 'straw'), walker(140, 130, 'robe', 'straw'),
      snowTree(5, 110, 38),
    ]),
    ink: l('M20 73v5M27 71v7M58 85v5M65 83v7M162 100v6M172 98v8') + l('M61 107L60.5 96') + l('M116 124h8M168 122h10M24 128h8'),
  },
  {
    id: 'uk-rain', name: 'Sudden Shower', cap: 6, by: 'Hiroshige', year: '1857', title: 'Sudden Shower over Shin-Ohashi Bridge',
    colors: [['sky', 'Rainy sky', 'i1e4'], ['cloud', 'Storm cloud', 'v1i5'], ['bank', 'Far bank', 'v1i2e3'], ['river', 'River', 'p1i1e4'], ['deep', 'Deep water', 'p1i1e1'], ['straw', 'Straw hats and raft', 'y1i1e4'], ['deck', 'Bridge', 'v1y1e4'], ['wood', 'Bridge timbers', 'v2y1i1'], ['umb', 'Umbrellas', 'y1e2'], ['blue', 'Blue robes', 'p1'], ['red', 'Red robes', 'v1'], ['skin', 'Bare legs', 'v1e3']],
    shapes: flat([
      R('sky', -2, -2, 204, 154),
      P('cloud', 'M-2 -2H202V18Q186 30 166 22Q150 34 128 24Q108 36 86 26Q62 38 40 26Q20 34 -2 24Z'),
      P('bank', 'M-2 62Q10 55 22 60Q40 51 60 56Q84 45 108 50Q134 41 158 46Q182 37 202 40V54L-2 76Z'),
      P('river', 'M-2 74L202 52V152H-2Z'),
      P('deep', 'M-2 118Q60 106 120 108Q170 108 202 96V152H-2Z'),
      G('straw', '4,86 44,80 46,85.5 6,92'),
      R('skin', 21.5, 75, 2.8, 6.5), R('skin', 26, 74.5, 2.8, 6.5), P('red', 'M20 64h8l1.5 11h-11z'), G('straw', '16,65 24,58.5 32,65'),
      pier(18), pier(88), pier(158),
      G('deck', '-2,98 202,80 202,96 -2,116'),
      G('wood', '-2,116 202,96 202,102 -2,123'),
      R('skin', 49.5, 97, 3, 8), R('skin', 54, 97, 3, 8), R('skin', 61.5, 96.5, 3, 8), R('skin', 66, 96.5, 3, 8),
      P('blue', 'M47.5 83h9.5l1 14.5h-11.5z'), P('red', 'M59 82.5h9.5l2 14.5h-12.5z'), P('umb', 'M42 84Q58 64 75 83Z'),
      R('skin', 100.5, 92, 3, 8), R('skin', 105.5, 92, 3, 8), P('blue', 'M98.5 78h11l2 14.5h-15z'), G('straw', '93,79 104,70 115,79'),
      R('skin', 144.5, 88, 3, 8), R('skin', 149, 88, 3, 8), R('skin', 156.5, 87.5, 3, 8), R('skin', 161, 87.5, 3, 8),
      P('red', 'M142.5 74h9.5l1 14.5h-11.5z'), P('blue', 'M154 73.5h9.5l2 14.5h-12.5z'), P('umb', 'M137 75Q153 55 170 74Z'),
      slip('red', 183, 30),
    ]),
    ink: rain() + slipInk(183, 30) + l('M30 63L40 84') + l('M58.5 84V71M153.5 75V62'),
  },
  {
    id: 'uk-fire', name: 'Fireworks', cap: 7, by: 'Hiroshige', year: '1858', title: 'Fireworks at Ryogoku',
    colors: [['night', 'Night sky', 'v1i5'], ['glow', 'Evening haze', 'i1e2'], ['burst', 'Firework', 'y1e4'], ['ember', 'Red sparks', 'v1'], ['trail', 'Rocket trail', 'n1e2'], ['shore', 'Far shore', 'v1i3e3'], ['river', 'River', 'p2i1'], ['crowd', 'Crowd on the bridge', 'v1i1e5'], ['bridge', 'Bridge and boat roofs', 'v3y1i2'], ['hull', 'Boats', 'v2y1i1e3'], ['cabin', 'Paper screens', 'e1'], ['lamp', 'Lanterns', 'v1y3']],
    shapes: flat([
      R('night', -2, -2, 204, 92),
      P('glow', 'M-2 70Q50 62 100 68Q150 74 202 64V102H-2Z'),
      P('trail', 'M86 94Q96 50 136 34L138.5 38.5Q104 54 92 95Z'),
      ring(150, 30, 26, 10, 2.7, .3), C('ember', 120, 64, 2.3), C('ember', 132, 72, 2.3), C('ember', 176, 66, 2.3), C('ember', 164, 74, 2.3), C('ember', 148, 68, 2.3),
      G('burst', star(150, 30, 18, 6.5, 8)),
      G('burst', star(34, 24, 7, 2.8, 4)), G('burst', star(70, 13, 6, 2.4, 4)), G('burst', star(98, 34, 5.5, 2.2, 4)), G('burst', star(16, 52, 5.5, 2.2, 4)), G('burst', star(191, 13, 5.5, 2.2, 4)),
      P('shore', 'M-2 94Q20 86 44 90Q70 84 96 90Q130 84 160 90Q184 86 202 90V104H-2Z'),
      C('lamp', 24, 94.5, 2.8), C('lamp', 60, 93, 2.8), C('lamp', 122, 92.5, 2.8), C('lamp', 178, 93.5, 2.8),
      R('river', -2, 100, 204, 54),
      posts(26, 114.5), posts(70, 111.5), posts(118, 111.2), posts(164, 113.5),
      P('crowd', 'M-2 105Q100 91 202 105V112Q100 98 -2 112Z'),
      P('bridge', 'M-2 112Q100 98 202 112V119Q100 105 -2 119Z'),
      E('lamp', 96, 131, 5, 1.6), E('lamp', 184, 143, 5, 1.6), E('lamp', 100, 146, 4.5, 1.5),
      P('hull', 'M152 127Q172 133 198 127L196 132Q173 138 155 132Z'), R('cabin', 162, 118, 24, 9.5), P('bridge', 'M158 118.5Q174 111 190 118.5Z'), C('lamp', 156, 122, 2.8), C('lamp', 192.5, 122, 2.8),
      P('hull', 'M12 138Q40 146 76 138L73 144.5Q42 151 16 144.5Z'), R('cabin', 25, 127, 36, 11.5), P('bridge', 'M20 127.5Q43 118 66 127.5Z'), C('lamp', 19.5, 132.5, 3.2), C('lamp', 67.5, 132.5, 3.2),
      P('hull', 'M112 139Q136 146 164 138L161.5 143.5Q137 150 115 144.5Z'), C('lamp', 146, 130, 3.4),
      slip('ember', 8, 5),
    ]),
    ink: slipInk(8, 5) + Array.from({ length: 19 }, (_, i) => { const t = (i + .5) / 19; return o(n1(-2 + 204 * t), n1(105.5 - 28 * t * (1 - t)), 1.3); }).join('')
      + l('M33 127v11.5M43 127v11.5M53 127v11.5M170 118v9.5M178 118v9.5') + l('M146 133.4V140') + o(124, 137.5, 1.8) + o(132, 138.5, 1.8) + o(154, 137.5, 1.8)
      + l('M176 148q4-3 8 0M4 126q4-3 8 0M84 138q4-3 8 0'),
  },
];

export const WOODBLOCK = {
  id: 'ukiyoe', name: 'Woodblock prints', long: 'Japanese woodblock prints', when: 'Japan, 1830s to 1850s', who: 'Hokusai and Hiroshige',
  noun: 'print', cover: 'uk-wave',
  // The pots, in their order: the two reds (bengara, then the beni rose), yellow, the two blues, and cream where white
  // would be. There is no black pot: indigo is the dark here, as it was for the printers (it would only repeat it).
  keys: ['v', 'n', 'y', 'p', 'i', 'e'],
  // The card that opens the exhibit: what to say, and a word under each pot.
  card: {
    say: 'Every colour in these prints had its own carved block. In the 1830s a new blue arrived from Europe, <b>Prussian blue</b>, and Hokusai’s Great Wave made it famous. The reds are older: <b>bengara</b>, an iron red, and <b>beni</b>, pressed from safflowers.',
    pots: { v: 'Bengara red', n: 'Beni rose', y: 'Yellow', p: 'Prussian blue', i: 'Indigo', e: 'Cream paper' },
    foot: 'No white or black here. The paper is your white and indigo is your dark.',
  },
  paintings: PRINTS,
};
