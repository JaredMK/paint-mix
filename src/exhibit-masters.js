// Perfect Palette: the Masterpieces exhibit. Famous paintings, all long in the public domain, each redrawn by hand
// as flat shapes with brushwork and shading (paintings.js T and D: tones and details of the colour the player mixed).
// Its pots: the five basics and malachite, the green the basics cannot mix (ochre before Dec 2026: the basics could).
import { P, T, D, l, o } from './paintings.js';
import { MS_STARRY } from './real-ms-starry.js';
import { MS_SCREAM } from './real-ms-scream.js';
import { MS_POKER } from './real-ms-poker.js';
import { MS_PEARL } from './real-ms-pearl.js';
import { MS_MONA } from './real-ms-mona.js';
import { MS_WANDERER } from './real-ms-wanderer.js';
import { MS_WHISTLER } from './real-ms-whistler.js';
import { MS_ARNOLFINI } from './real-ms-arnolfini.js';
import { MS_TEMERAIRE } from './real-ms-temeraire.js';
import { dice, blob, line, edge, stroke, dab, oval, poly, box, strokes } from './artkit.js';

const TAU = Math.PI * 2;
// ---- The Starry Night (Vincent van Gogh, 1889) ----
function starry() {
  const rnd = dice(1889), sky = strokes(), S = [];
  const stars = [[14, 16, 4.2], [60, 12, 3.6], [84, 30, 3], [108, 10, 3.4], [128, 34, 2.8], [150, 14, 3.2], [71, 60, 2.6], [14, 70, 3]];
  const moon = [178, 23];
  const whorl = [[98, 58, 20, 1], [137, 66, 13, -1]];      // x, y, reach, spin
  // which way the paint flows at (x, y)
  const flow = (x, y) => {
    let ax = 1, ay = 0.18 * Math.sin(x / 26 + y / 17);
    for (const [cx, cy, r, s] of whorl) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1, k = 3.2 * Math.exp(-((d / (r * 1.25)) ** 2)); ax += -dy / d * k * s; ay += dx / d * k * s; }
    for (const [cx, cy, r] of stars.concat([[moon[0], moon[1], 7]])) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1, k = 4 * Math.exp(-((d / (r * 2.6)) ** 2)); ax += -dy / d * k; ay += dx / d * k; }
    return Math.atan2(ay, ax);
  };
  const near = (x, y) => { let m = 9; for (const [cx, cy, r] of stars) m = Math.min(m, Math.hypot(x - cx, y - cy) / r); return Math.min(m, Math.hypot(x - moon[0], y - moon[1]) / 7.5); };
  for (let gy = 3; gy < 112; gy += 4.6) for (let gx = -2; gx < 204; gx += 7.4) {
    const x = gx + (rnd() - 0.5) * 5 + (Math.round(gy / 4.6) % 2) * 3.7, y = gy + (rnd() - 0.5) * 3, a = flow(x, y), q = near(x, y);
    if (q < 1.15 || whorl.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r * 0.92)) continue;
    // light and dark run in bands along the flow: by the whorls' rings, else by long waves across the sky
    let v = Math.sin(x / 19 + y / 7.5 + 2 * Math.sin(y / 23));
    for (const [cx, cy, r] of whorl) { const d = Math.hypot(x - cx, y - cy); if (d < r * 1.7) v = Math.sin(d / r * 5.4 + Math.atan2(y - cy, x - cx)) * (1 - d / (r * 1.7)) + v * d / (r * 1.7); }
    if (y > 78) v = Math.max(v, 0.2 + (y - 78) / 40);                         // the glow along the hills
    v += (rnd() - 0.5) * 0.5;
    const len = 6.4 + rnd() * 3, w = 1.5 + rnd() * 0.7, bend = (rnd() - 0.5) * 0.12, tone = [-0.14, 0, 0.14][Math.floor(rnd() * 3)];
    const key = q < 2.1 ? (rnd() < 0.6 ? 'pale' : 'lite') : v > 0.72 ? 'pale' : v > 0.25 ? 'lite' : v > -0.35 ? 'blue' : 'night';
    sky.add(key, tone, dab(x, y, len, w, a, bend));
  }
  S.push(P('night', box(-2, -2, 204, 154)));
  // the big whorl and the long wave of light, the shapes the dabs sit on
  S.push(P('blue', blob([[52, 50], [80, 36], [112, 38], [142, 50], [160, 66], [140, 82], [108, 80], [84, 74], [62, 66]])));
  S.push(...sky.shapes());
  // each whorl: two arms of light winding in, on the dark
  const arm = (cx, cy, r, s, a0, turns, w) => { const pts = [], ws = []; for (let i = 0; i <= 22; i++) { const t = i / 22, rr = r * (1 - t * 0.9), a = a0 + s * t * turns * TAU; pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a) * 0.86]); ws.push(w * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)))); } return stroke(pts, ws); };
  for (const [cx, cy, r, s] of whorl) {
    S.push(D(P('night', oval(cx, cy, r * 0.98, r * 0.86)), -0.1));
    S.push(P('lite', arm(cx, cy, r * 0.95, s, 3.4, 1.55, r * 0.2)), D(P('blue', arm(cx, cy, r * 0.95, s, 3.4 + 2.1, 1.5, r * 0.17))), P('pale', arm(cx, cy, r * 0.93, s, 3.4 + 4.2, 1.5, r * 0.13)), D(P('lite', arm(cx, cy, r * 0.6, s, 1.2, 1.1, r * 0.12)), 0.2));
  }
  // the wave of light rolling in from the left to the big whorl, and the glow along the hills
  S.push(P('lite', stroke([[40, 60], [54, 50], [68, 42], [82, 40]], [1, 4, 4.4, 2])), D(P('pale', stroke([[46, 62], [58, 53], [70, 46]], [1, 2.6, 1]))));
  S.push(P('pale', stroke([[-2, 96], [26, 92], [60, 95], [96, 90], [130, 94], [160, 86]], [3, 3.6, 3, 3.4, 3, 1])));
  // stars: a pale ring, a yellow heart
  for (const [x, y, r] of stars) { S.push(P('pale', oval(x, y, r * 1.9, r * 1.9))); S.push(D(P('gold', oval(x, y, r * 1.25, r * 1.25)), 0.25)); S.push(P('gold', oval(x, y, r * 0.8, r * 0.8))); }
  // the moon: a glow, a disc, the crescent's dark
  S.push(P('pale', oval(moon[0], moon[1], 14, 14)), D(P('gold', oval(moon[0], moon[1], 11, 11)), 0.3), P('moon', oval(moon[0], moon[1], 8, 8)), D(P('gold', oval(moon[0] - 3, moon[1] - 1.5, 5.6, 5.8)), 0.1));
  // the hills
  S.push(P('hill', edge([[64, 112], [84, 100], [104, 96], [124, 101], [146, 90], [168, 84], [186, 88], [202, 80]], [[202, 124], [64, 124]])));
  S.push(D(P('hill', edge([[110, 104], [132, 99], [150, 95], [170, 90], [190, 93], [202, 88]], [[202, 124], [110, 124]])), -0.22));
  S.push(D(P('hill', stroke([[90, 101], [104, 98.5], [118, 101]], 2.2)), 0.25), D(P('hill', stroke([[150, 91], [168, 86.5], [184, 89]], 2.2)), 0.25));
  // the fields and the village
  S.push(P('field', edge([[-2, 120], [30, 116], [70, 111], [100, 114], [140, 110], [202, 114]], [[202, 152], [-2, 152]])));
  S.push(D(P('field', edge([[-2, 136], [40, 132], [90, 128], [140, 133], [202, 128]], [[202, 152], [-2, 152]])), -0.25));
  const house = (x, y, w, h, lit, tone = 0) => { S.push(T(P('wall', box(x, y, w, h)), tone), T(P('roof', poly([[x - 1.2, y], [x + w / 2, y - h * 0.62], [x + w + 1.2, y]])), tone / 2)); S.push(D(P('wall', box(x + w * 0.62, y, w * 0.38, h)), tone - 0.22)); if (lit) S.push(P('moon', box(x + w * 0.2, y + h * 0.32, 2, 2.4))); };
  house(58, 124, 11, 8, 1); house(72, 121, 9, 9, 0, -0.18); house(84, 126, 12, 8, 1); house(121, 123, 10, 8, 1, -0.18); house(134, 126, 13, 9, 0); house(151, 122, 10, 9, 1); house(166, 127, 12, 8, 1, -0.18); house(183, 123, 11, 9, 0);
  house(96, 134, 13, 9, 1, -0.1); house(140, 138, 14, 9, 1); house(64, 137, 12, 9, 0, -0.2); house(172, 139, 13, 9, 1, -0.1);
  // the church
  S.push(P('wall', box(102, 114, 15, 14)), P('roof', poly([[100.5, 114], [109.5, 106], [118.5, 114]])), P('wall', box(107, 100, 5, 9)), P('roof', poly([[106, 100], [109.5, 78], [113, 100]])), P('moon', box(108.3, 119, 2.6, 4.2)));
  S.push(D(P('roof', poly([[109.5, 78], [113, 100], [109.5, 100]])), -0.3), D(P('wall', box(110.5, 114, 6.5, 14)), -0.2));
  // the cypress: a dark flame, with greener tongues licking up it
  S.push(P('cyp', blob([[18, 152], [23, 124], [20, 100], [27, 82], [24, 62], [31, 46], [29, 28], [35, 4], [39, 24], [38, 44], [45, 58], [42, 80], [51, 98], [48, 122], [57, 152]])));
  S.push(P('cyp', blob([[4, 152], [8, 130], [7, 114], [12, 98], [17, 114], [19, 134], [22, 152]])));
  const cy = strokes();
  const tongue = (pts, w, k, t) => cy.add(k, t, stroke(pts, w));
  S.push(P('leaf', stroke([[31, 152], [33, 124], [28, 100], [34, 78], [30, 56], [36, 36], [35, 10]], [4, 5, 4.6, 4, 3.4, 2.6, 1])));
  tongue([[44, 152], [41, 128], [46, 106], [40, 86], [42, 66], [38, 48]], [3, 4, 4, 3.4, 2.6, 1], 'leaf', -0.3);
  tongue([[51, 152], [46, 134], [48, 114]], [3, 3.4, 1], 'leaf', -0.12);
  tongue([[24, 150], [26, 124], [23, 106], [27, 90]], [2.4, 3, 2.4, 1], 'leaf', -0.35);
  tongue([[37, 150], [38, 120], [35, 94], [38, 72], [35, 52]], [2, 2.4, 2.2, 1.8, 1], 'cyp', -0.4);
  tongue([[32, 120], [30, 100], [33, 82]], [1, 1.6, 0.6], 'leaf', 0.1);
  tongue([[12, 150], [13, 128], [12, 106]], [2.4, 2.6, 1], 'leaf', -0.2);
  S.push(...cy.shapes());
  return {
    id: 'ms-starry', name: 'Starry Night', cap: 7, title: 'The Starry Night', by: 'Vincent van Gogh', year: '1889',
    colors: [
      ['night', 'Night blue', 'b5k2'], ['blue', 'Deep sky', 'r1b6'], ['lite', 'Swirl blue', 'b2w3'], ['pale', 'Starlight', 'w5o1'],
      ['gold', 'Star yellow', 'y1'], ['moon', 'Moon orange', 'r1y4'], ['hill', 'Blue hills', 'b3k1w2'], ['field', 'Night field', 'y2b2k1w1'],
      ['wall', 'Village wall', 'b1k1w3'], ['roof', 'Roof slate', 'b1k2'], ['cyp', 'Cypress dark', 'y1b1k4'], ['leaf', 'Cypress green', 'y2b1k2'],
    ],
    shapes: S, ink: '',
  };
}

// ---- The Scream (Edvard Munch, 1893) ----
function scream() {
  const rnd = dice(1893), S = [];
  const wave = (y, amp, ph, x0 = -4, x1 = 204, n = 9) => Array.from({ length: n }, (_, i) => { const x = x0 + (x1 - x0) * i / (n - 1); return [x, y + amp * Math.sin(i * 1.15 + ph) + (rnd() - 0.5) * 1.2]; });
  // the sky: bands of fire, each a wavy stroke
  S.push(P('fire', box(-2, -2, 204, 70)));
  const bands = [['blood', 5, 6, 0], ['sun', 12, 5, 0.1], ['fire', 18, 4, -0.12], ['blood', 24, 5.5, -0.1], ['sun', 31, 6, 0], ['blood', 39, 4.6, 0.12], ['fire', 44, 3.6, 0.2], ['sun', 49, 5, 0.15], ['blood', 55, 3.4, 0]];
  bands.forEach(([k, y, w, t], i) => { const sh = P(k, stroke(wave(y, 2.6, i * 1.7), w, false)); S.push(t || i > 5 ? D(sh, t) : sh); });
  for (let i = 0; i < 9; i++) S.push(D(P(['sun', 'fire', 'blood'][i % 3], stroke(wave(4 + i * 6.2, 2.2, i * 2.3 + 1, 10 + rnd() * 60, 110 + rnd() * 90, 5), 1.5)), [0.25, -0.15, 0.1][i % 3]));
  // the fjord and the far shore
  S.push(P('fjord', edge([[-2, 62], [40, 58], [90, 61], [150, 57], [202, 60]], [[202, 112], [-2, 112]])));
  S.push(P('glow', stroke([[60, 66], [100, 62], [140, 66], [176, 62], [202, 64]], [2, 6, 7, 6, 5])));
  S.push(D(P('glow', stroke([[96, 76], [126, 72], [156, 77], [186, 73]], [1, 3, 3, 1])), -0.12), D(P('fjord', stroke([[70, 72], [110, 68], [150, 72], [202, 69]], [1, 2.4, 2.4, 2])), -0.2), D(P('fjord', stroke([[100, 84], [140, 80], [202, 84]], [1, 2.6, 2])), 0.2));
  S.push(P('deep', edge([[-2, 60], [26, 55], [52, 58], [74, 66], [92, 80], [110, 88], [150, 92], [202, 90]], [[202, 112], [-2, 112]])));
  S.push(D(P('deep', stroke([[10, 66], [40, 64], [66, 72], [88, 86]], [1, 3, 3, 1])), 0.1), D(P('deep', stroke([[-2, 78], [30, 76], [60, 84], [84, 96]], [2, 3.4, 3, 1])), -0.25));
  S.push(P('land', edge([[60, 100], [96, 92], [140, 96], [202, 92]], [[202, 150], [60, 150]])));
  S.push(D(P('land', stroke([[100, 100], [140, 102], [202, 98]], [1, 3.6, 3])), 0.18), D(P('land', stroke([[110, 112], [160, 114], [202, 110]], [1, 4, 3])), -0.22), D(P('land', stroke([[120, 126], [170, 128], [202, 124]], [1, 4, 3])), 0.12), D(P('land', stroke([[130, 140], [176, 142], [202, 138]], [1, 4, 3])), -0.2));
  // the bridge: a deck running back to the left, its planks, its rail
  S.push(P('deck', poly([[-2, 76], [14, 74], [150, 152], [-2, 152]])));
  for (const [a, b, t] of [[[-2, 92], [96, 152], -0.18], [[-2, 108], [62, 152], 0.14], [[-2, 126], [30, 152], -0.14], [[4, 79], [128, 152], 0.16]]) S.push(D(P('deck', stroke([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], [0.8, 2.2, 3.4], false)), t));
  S.push(P('rail', poly([[10, 62], [16, 61.5], [202, 150], [202, 152], [176, 152], [10, 66]])));
  S.push(P('rail', poly([[12, 72], [15, 71.6], [150, 152], [142, 152]])), D(P('rail', poly([[11, 67], [14, 66.5], [164, 152], [158, 152]])), 0.2));
  for (const [x, y, h] of [[30, 73, 9], [52, 83, 13], [80, 96, 18], [116, 112, 26], [160, 132, 20]]) S.push(D(P('rail', box(x, y, 1.6 + h / 9, h)), -0.2));
  // two walkers at the far end
  for (const [x, y] of [[20, 50], [27, 51]]) S.push(P('robe', blob([[x - 2, y + 22], [x - 2.2, y + 6], [x - 1.2, y + 2.4], [x, y], [x + 1.2, y + 2.4], [x + 2.2, y + 6], [x + 2, y + 22]])));
  // the figure: the robe, the hands, the head
  S.push(P('robe', blob([[82, 152], [86, 132], [90, 116], [94, 104], [100, 100], [108, 100], [114, 106], [116, 120], [119, 136], [124, 152]])));
  S.push(D(P('robe', stroke([[98, 152], [100, 132], [102, 112]], [3.4, 2.6, 1])), 0.09), D(P('robe', stroke([[114, 152], [112, 130], [110, 112]], [4, 3.4, 1])), -0.3));
  S.push(P('robe', stroke([[92, 110], [86, 96], [89, 78]], [6, 5.4, 4], false)), P('robe', stroke([[114, 110], [121, 96], [117, 78]], [6, 5.4, 4], false)));
  S.push(P('face', blob([[103, 62], [110, 65], [113, 73], [112, 82], [109, 92], [106, 100], [102, 101], [98, 96], [94, 86], [92, 76], [95, 67]])));
  S.push(D(P('face', blob([[106, 64], [110, 65.6], [112.6, 73], [111.6, 82], [108.6, 92], [105.6, 99.6], [104, 99], [107, 90], [109, 80], [109, 71]])), -0.2));
  S.push(P('face', blob([[86, 74], [90, 72], [93, 76], [94, 86], [92, 92], [88, 88], [86, 82]])), P('face', blob([[114, 72], [118, 73], [120, 80], [118, 88], [115, 92], [112, 86], [112, 77]])));
  S.push(D(P('face', stroke([[87.4, 76], [88.4, 82], [90.6, 88]], 1.2)), -0.22), D(P('face', stroke([[118, 76], [117.6, 83], [115.6, 88.4]], 1.2)), -0.22));
  const ink = l(oval(98.6, 77, 2.2, 2.6)) + l(oval(107, 76.6, 2.2, 2.6)) + o(98.8, 77.4, 0.9) + o(107, 77, 0.9) + o(101.6, 84, 0.5) + o(103.6, 84, 0.5) + `<path class="dot" d="${oval(102.8, 91.6, 2.4, 4.2, 0.05)}"/>`;
  return {
    id: 'ms-scream', name: 'The Scream', cap: 7, title: 'The Scream', by: 'Edvard Munch', year: '1893',
    colors: [
      ['fire', 'Sky orange', 'r1y3'], ['blood', 'Sky red', 'r3y1'], ['sun', 'Sky gold', 'y3o1'], ['fjord', 'Fjord blue', 'b2w3'], ['glow', 'Evening light', 'y1w3'],
      ['deep', 'Dark shore', 'b3k2'], ['land', 'Far fields', 'y1b2k1w2'], ['deck', 'Bridge planks', 'r1o4'], ['rail', 'Bridge rail', 'r2y2b1'],
      ['robe', 'Dark robe', 'b1k3'], ['face', 'Pale face', 'w5o1'],
    ],
    shapes: S, ink,
  };
}

// ---- Girl with a Pearl Earring (Johannes Vermeer, about 1665) ----
function pearl() {
  const S = [];
  S.push(P('dark', box(-2, -2, 204, 154)));
  // the jacket and the collar
  S.push(P('coat', edge([[40, 156], [52, 128], [70, 112], [90, 104], [112, 102], [136, 110], [156, 128], [170, 156]], [])));
  S.push(D(P('coat', edge([[112, 102], [136, 110], [156, 128], [170, 156]], [[126, 156], [122, 128], [114, 112]])), -0.32));
  S.push(D(P('coat', stroke([[58, 150], [66, 128], [82, 113]], [1, 4, 1])), 0.1), D(P('coat', stroke([[84, 152], [89, 130], [97, 116]], [1, 3, 1])), -0.18));
  S.push(T(P('linen', blob([[82, 106], [95, 100], [110, 100], [122, 105], [113, 111], [98, 113], [87, 111]])), 0.4));
  S.push(D(P('linen', blob([[104, 102], [122, 105], [113, 111], [103, 112.4]])), 0.05));
  // the neck, in shadow under the jaw
  S.push(P('shade', blob([[92, 92], [112, 84], [118, 96], [118, 106], [102, 109], [91, 105]])));
  S.push(D(P('skin', blob([[91.6, 96], [99, 96.6], [101, 103], [99, 108.4], [92, 105.6]])), -0.1));
  // the yellow cloth hanging from the turban's knot
  S.push(P('gold', blob([[118, 16], [128, 20], [134, 40], [137, 66], [141, 92], [145, 116], [138, 120], [130, 104], [124, 80], [121, 54], [117, 34]])));
  S.push(D(P('gold', stroke([[123, 24], [128, 50], [132, 78], [138, 108]], [1, 4, 4, 1])), -0.28), D(P('gold', stroke([[130, 30], [135, 58], [139, 84], [143, 108]], [0.6, 2, 2, 0.6])), 0.3));
  // the face
  S.push(P('skin', blob([[83, 42], [80, 52], [79.6, 61], [77.6, 70], [79.6, 76], [80.6, 84], [84, 92], [91, 97.6], [99, 96], [108, 89], [114, 78], [117, 64], [115, 48], [102, 40]])));
  S.push(P('shade', blob([[113, 52], [116.4, 58], [117, 66], [114, 78], [108, 89], [99, 96], [94, 97], [103, 91], [109, 81], [112, 69], [111.6, 59]])));       // the far cheek and jaw
  S.push(D(P('shade', blob([[79.8, 55], [84, 56.6], [86.4, 60], [84, 62], [80, 61.6]])), 0.25));                                                           // the eye socket by the nose
  S.push(D(P('shade', stroke([[86, 60], [84.6, 68], [82.4, 73.4], [86, 75.6]], [0.6, 1.6, 2, 0.6])), 0.2));                                              // the side of the nose
  S.push(D(P('shade', stroke([[84, 89], [88, 91], [93, 90]], [0.6, 1.8, 0.6])), 0.3));                                                                     // under the lip
  S.push(D(P('skin', oval(96, 73, 5.4, 4.4)), 0.3), D(P('skin', stroke([[83, 47], [90, 45.6], [98, 46.6]], [1, 3, 1])), 0.3));   // light on the cheek, brow and nose
  // the lips
  S.push(P('lips', blob([[83, 80.6], [85.6, 79.4], [88, 80.2], [90.4, 79.4], [94, 81.6], [90.6, 82.8], [86, 82.6]])));
  S.push(P('lips', blob([[83.6, 83.6], [86.4, 83.4], [91, 83.6], [93.6, 82.6], [91.6, 86], [87.6, 87], [84.6, 85.6]])));
  S.push(D(P('lips', oval(88.4, 85, 1.5, 0.8)), 0.4), D(P('lips', stroke([[83.4, 82.6], [88, 83.2], [93.8, 82]], 0.9)), -0.5));
  // the eyes: the white, the iris
  S.push(P('linen', blob([[82.6, 60], [85, 58.4], [88, 59], [89.4, 60.8], [86, 62], [83.4, 61.6]])), P('linen', blob([[96.4, 60.4], [100, 58], [104.4, 58.6], [107, 61], [103, 62.6], [98.6, 62.4]])));
  S.push(D(P('dark', oval(86, 60.2, 1.9, 2)), -0.2), D(P('dark', oval(101.6, 60.2, 2.3, 2.3)), -0.2), D(P('linen', oval(85.4, 59.5, 0.5, 0.5)), 0.4), D(P('linen', oval(100.8, 59.4, 0.6, 0.6)), 0.4));
  // the turban: blue wound round the head, a paler fold, the shadowed back
  S.push(P('blue', blob([[81, 46], [80, 34], [86, 20], [98, 11], [112, 10], [124, 18], [128, 32], [124, 46], [118, 54], [116, 46], [104, 41], [90, 41]])));
  S.push(P('sky', blob([[82, 42], [84, 30], [92, 19], [104, 14], [100, 22], [94, 30], [91, 41]])));
  S.push(D(P('blue', blob([[112, 10], [124, 18], [128, 32], [124, 46], [118, 54], [116, 46], [119, 34], [117, 20]])), -0.35));
  S.push(D(P('blue', stroke([[96, 40], [100, 28], [108, 16]], [1, 2.4, 1])), -0.22), D(P('blue', stroke([[106, 41], [110, 30], [114, 18]], [1, 2, 1])), 0.14), D(P('sky', stroke([[86, 40], [88, 30], [95, 21]], [0.8, 2.2, 0.8])), 0.35));
  S.push(P('gold', blob([[112, 10], [118, 8], [124, 13], [126, 20], [120, 22], [115, 17]])));                                                             // the knot
  // the pearl
  S.push(P('pearl', oval(111.6, 92, 3.6, 4)), D(P('pearl', oval(112.4, 93, 2.6, 2.9)), -0.35), D(P('pearl', oval(110.2, 90.2, 1.2, 1.3)), 0.75), D(P('pearl', oval(112.2, 94.6, 1.3, 0.7)), 0.3));
  const ink = l(line([[82.4, 59.6], [85, 58], [88.2, 58.6], [89.6, 60.4]])) + l(line([[96, 60.2], [100, 57.6], [104.6, 58.2], [107.4, 60.8]]));
  return {
    id: 'ms-pearl', name: 'Pearl Earring', cap: 8, title: 'Girl with a Pearl Earring', by: 'Johannes Vermeer', year: 'about 1665',
    colors: [
      ['dark', 'Dark room', 'b1k5'], ['coat', 'Ochre jacket', 'k1o4'], ['linen', 'White linen', 'k1w6'], ['skin', 'Skin in light', 'w4o1'], ['shade', 'Skin in shadow', 'r1y1k1w5'],
      ['gold', 'Yellow cloth', 'y1w1o3'], ['blue', 'Turban blue', 'r1b5w1'], ['sky', 'Turban light', 'b1w3'], ['lips', 'Lips', 'r1o2'], ['pearl', 'Pearl grey', 'b1k2w4'],
    ],
    shapes: S, ink,
  };
}

// ---- Mona Lisa (Leonardo da Vinci, about 1503) ----
function mona() {
  const S = [];
  S.push(P('haze', box(-2, -2, 204, 154)), D(P('haze', edge([[-2, 30], [60, 34], [140, 30], [202, 26]], [[202, 70], [-2, 70]])), 0.3));
  // far peaks, the lake, the hills: the right side sits higher than the left
  S.push(P('peak', edge([[-2, 48], [10, 40], [18, 46], [30, 34], [40, 46], [52, 42], [64, 52], [80, 50]], [[80, 80], [-2, 80]], 0.5)));
  S.push(P('peak', edge([[120, 44], [134, 36], [144, 42], [156, 28], [166, 40], [178, 32], [190, 40], [202, 34]], [[202, 74], [120, 74]], 0.5)));
  S.push(D(P('peak', edge([[-2, 56], [20, 50], [44, 56], [80, 58]], [[80, 80], [-2, 80]])), -0.18), D(P('peak', poly([[30, 34], [40, 46], [36, 50], [29, 44]])), 0.25), D(P('peak', poly([[156, 28], [166, 40], [161, 44], [154, 38]])), 0.25));
  S.push(P('lake', edge([[118, 56], [150, 54], [202, 56]], [[202, 72], [118, 72]])), D(P('lake', stroke([[130, 60], [160, 59], [190, 61]], [0.6, 1.6, 0.6])), 0.4));
  S.push(P('lake', edge([[-2, 62], [40, 60], [80, 63]], [[80, 74], [-2, 74]])));
  S.push(P('earth', edge([[-2, 70], [24, 64], [50, 70], [80, 66]], [[80, 154], [-2, 154]])), P('earth', edge([[118, 70], [146, 64], [176, 70], [202, 66]], [[202, 154], [118, 154]])));
  S.push(D(P('earth', edge([[-2, 92], [30, 84], [60, 92], [80, 90]], [[80, 154], [-2, 154]])), -0.2), D(P('earth', edge([[118, 96], [150, 88], [180, 96], [202, 92]], [[202, 154], [118, 154]])), -0.2), D(P('earth', stroke([[124, 76], [150, 72], [180, 77]], [1, 3, 1])), 0.2));
  // the winding road, the bridge
  S.push(P('road', stroke([[10, 124], [30, 112], [22, 98], [42, 90], [34, 78], [50, 70]], [7, 6, 5, 4, 3, 1.6], false)));
  S.push(P('road', box(144, 80, 38, 2.6)), D(P('road', box(144, 82.6, 38, 0.9)), -0.3));
  for (const x of [146, 155.4, 164.8, 174.2]) S.push(D(P('road', `M${x} 83.5v7h2.2v-4.4q0-2.6 2.4-2.6v0z`), -0.22), D(P('road', `M${x + 9.4} 83.5v7h-2.2v-4.4q0-2.6-2.4-2.6z`), -0.22));
  // the dress and the wrap over her shoulder
  S.push(P('dress', edge([[30, 156], [40, 128], [58, 110], [80, 100], [100, 98], [122, 100], [146, 110], [164, 130], [172, 156]], [])));
  S.push(P('wrap', edge([[108, 99], [124, 100], [146, 110], [164, 130], [172, 156], [128, 156], [130, 130], [120, 112]], [])));
  S.push(D(P('wrap', stroke([[126, 104], [140, 124], [146, 152]], [1, 3.4, 2])), -0.3), D(P('wrap', stroke([[136, 108], [154, 130], [160, 152]], [1, 3, 2])), 0.14), D(P('dress', stroke([[52, 152], [58, 128], [72, 112]], [2, 3, 1])), 0.06));
  // the hair, falling to the shoulders
  S.push(P('hair', blob([[84, 26], [100, 21], [114, 25], [123, 38], [126, 56], [128, 78], [133, 100], [126, 108], [116, 100], [100, 92], [84, 100], [74, 108], [66, 100], [72, 78], [74, 56], [77, 38]])));
  S.push(D(P('hair', stroke([[76, 56], [72, 80], [70, 100]], [1, 3, 1])), 0.12), D(P('hair', stroke([[124, 56], [127, 80], [129, 100]], [1, 3, 1])), -0.35));
  // the chest, the neck, the face
  S.push(P('skin', blob([[82, 92], [98, 88], [114, 92], [124, 103], [116, 113], [100, 117], [84, 113], [76, 103]])));
  S.push(P('skin', poly([[90, 70], [110, 70], [113, 96], [87, 96]])), P('shade', poly([[90, 72], [110, 72], [110.8, 84], [104, 88.6], [96, 88.6], [89.4, 84]])));
  S.push(P('skin', blob([[98, 28], [110, 31], [117, 42], [118, 56], [115, 68], [108, 78], [99, 83], [91, 79], [84, 69], [81, 56], [82, 42], [88, 32]])));
  S.push(P('shade', blob([[113, 36], [117, 44], [118, 56], [115, 68], [108, 78], [101, 82.6], [108, 74], [112.6, 64], [114.4, 54], [114, 44]])));
  S.push(D(P('shade', oval(89.6, 54.4, 4.4, 2.6)), 0.35), D(P('shade', oval(104.6, 54.4, 4.6, 2.6)), 0.25), D(P('shade', stroke([[96.6, 55], [95.6, 63], [94, 68.4], [97.6, 70]], [0.6, 1.5, 2, 0.6])), 0.2));
  S.push(D(P('shade', blob([[91.6, 75.4], [95, 74.6], [99, 75], [102.6, 74.4], [100, 76.6], [95, 77]])), 0.3), D(P('shade', stroke([[92, 80.4], [96.6, 81.6], [101, 80.2]], [0.4, 1.3, 0.4])), 0.35));
  S.push(D(P('skin', oval(97, 40, 8, 4.4)), 0.3), D(P('skin', oval(90, 64, 3.6, 3)), 0.25), D(P('skin', oval(97, 100, 9, 4)), 0.22));
  S.push(D(P('hair', oval(90, 54.6, 1.7, 1.6)), -0.2), D(P('hair', oval(104.4, 54.6, 1.8, 1.6)), -0.2));
  S.push(D(P('hair', stroke([[86, 54], [89.6, 52.6], [93.4, 54]], 0.9)), -0.2), D(P('hair', stroke([[100.4, 54], [104.6, 52.6], [108.6, 54.2]], 0.9)), -0.2));
  S.push(D(P('hair', stroke([[91, 75.4], [93, 76.4], [96.6, 76.8], [100.4, 76.4], [102.8, 75], [103.6, 74]], 0.8)), 0.15));          // the smile
  const ink = '';
  return {
    id: 'ms-mona', name: 'Mona Lisa', cap: 8, title: 'Mona Lisa', by: 'Leonardo da Vinci', year: 'about 1503',
    colors: [
      ['haze', 'Hazy sky', 'b1w6o1'], ['peak', 'Far peaks', 'b2w4o1'], ['lake', 'Still water', 'b1w5'], ['earth', 'Olive hills', 'b1k1o4'], ['road', 'Winding road', 'w1o3'],
      ['dress', 'Dark dress', 'b1k3'], ['wrap', 'Shoulder wrap', 'k1o4'], ['hair', 'Dark hair', 'r1y1k4'], ['skin', 'Skin in light', 'w5o2'], ['shade', 'Soft shadow', 'k1w2o4'],
    ],
    shapes: S, ink,
  };
}

// ---- The Water Lily Pond (Claude Monet, 1899) ----
function lilies() {
  const rnd = dice(1899), S = [], bg = strokes(), wt = strokes();
  const arch = x => 58 - 25 * (1 - ((x - 100) / 104) ** 2);                    // the bridge's deck at x
  S.push(P('bush', box(-2, -2, 204, 80)));
  // the trees behind: dabs hanging like willow, lighter in the middle where the sun comes through
  for (let gy = 2; gy < 70; gy += 4.4) for (let gx = 0; gx < 202; gx += 5.2) {
    const x = gx + (rnd() - 0.5) * 5, y = gy + (rnd() - 0.5) * 4, sun = Math.exp(-(((x - 112) / 46) ** 2)) * (1 - y / 110) + (rnd() - 0.5) * 0.5;
    const k = sun > 0.62 ? 'sun' : sun > 0.28 ? 'leaf' : rnd() < 0.3 ? 'leaf' : 'bush';
    bg.add(k, [-0.2, 0, 0.12][Math.floor(rnd() * 3)] + (k === 'leaf' && sun < 0.28 ? -0.25 : 0), dab(x, y, 5 + rnd() * 3, 1.6 + rnd(), Math.PI / 2 + (rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.2));
  }
  S.push(P('leaf', blob([[70, 6], [84, -4], [100, 4], [118, -4], [140, 4], [152, 16], [160, 30], [150, 40], [154, 52], [138, 50], [124, 62], [108, 54], [92, 58], [84, 46], [70, 44], [76, 30], [66, 20]])), P('sun', blob([[98, 10], [112, 4], [126, 8], [138, 20], [130, 30], [134, 40], [118, 38], [108, 46], [100, 34], [92, 28]])));
  S.push(...bg.shapes());
  // the pond: dark with the trees' reflections, violet where the sky gets in
  S.push(P('water', box(-2, 66, 204, 88)));
  S.push(P('violet', stroke([[40, 80], [80, 78.6], [120, 80.4], [160, 79]], 2.6)), P('violet', stroke([[70, 104], [110, 102.6], [150, 104.6], [190, 103]], 3.4)), P('violet', stroke([[10, 120], [50, 118.6], [96, 120.6]], 3.6)), P('violet', stroke([[60, 138], [110, 136.4], [170, 138.6]], 4.2)));
  S.push(D(P('violet', stroke([[96, 88], [130, 87], [176, 88.6]], 2.2)), 0.2), D(P('violet', stroke([[20, 96], [50, 95], [84, 96.4]], 2.4)), -0.15), D(P('violet', stroke([[120, 121], [160, 120], [200, 121.6]], 3)), 0.2), D(P('violet', stroke([[-2, 147], [40, 145.6], [80, 147.4]], 3.6)), 0.15));
  for (let gy = 70; gy < 150; gy += 5) for (let gx = 0; gx < 202; gx += 6) {
    const x = gx + (rnd() - 0.5) * 6, y = gy + (rnd() - 0.5) * 4, r = rnd();
    if (r < 0.5) wt.add(r < 0.2 ? 'bush' : r < 0.36 ? 'water' : 'leaf', r < 0.2 ? 0 : r < 0.36 ? [0.12, -0.2][Math.floor(rnd() * 2)] : -0.35, dab(x, y, 6 + rnd() * 4, 1.4 + rnd() * 0.6, Math.PI / 2 + (rnd() - 0.5) * 0.3));
  }
  S.push(...wt.shapes());
  // the lily pads, in drifts that grow as they come nearer, and their flowers
  const pads = strokes(), fl = [];
  for (const [y0, n, sz] of [[74, 16, 2.6], [84, 13, 3.4], [96, 11, 4.4], [111, 9, 5.6], [128, 8, 7], [145, 7, 8.4]]) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) / n * 204 + (rnd() - 0.5) * 12, y = y0 + (rnd() - 0.5) * sz * 1.3, rx = sz * (0.8 + rnd() * 0.5), ry = rx * 0.34;
    if (rnd() < 0.18) continue;
    pads.add('pad', [-0.18, 0, 0, 0.16][Math.floor(rnd() * 4)], oval(x, y, rx, ry));
    if (rnd() < 0.42) fl.push([x + (rnd() - 0.5) * rx, y - ry * 0.8, sz * 0.26, rnd() < 0.55 ? 'pink' : 'bloom']);
  }
  S.push(P('pad', oval(52, 128, 9, 3)), P('pad', oval(150, 145, 10, 3.4)), P('pad', oval(118, 97, 5.4, 1.9)));
  S.push(...pads.shapes());
  S.push(P('pink', oval(52, 126, 2.4, 1.6)), P('bloom', oval(150, 142.6, 2.6, 1.7)));
  for (const [x, y, r, k] of fl) S.push(D(P(k, oval(x, y, r * 1.5, r)), 0), D(P(k, oval(x - r * 0.3, y - r * 0.3, r * 0.7, r * 0.45)), 0.4));
  // reeds on both banks
  for (const [x0, dir] of [[2, 1], [198, -1]]) for (let i = 0; i < 9; i++) { const x = x0 + dir * i * 3.2, h = 26 + rnd() * 22; S.push(D(P(i % 2 ? 'sun' : 'leaf', stroke([[x, 100 - i], [x + dir * 2, 100 - i - h / 2], [x + dir * (5 + rnd() * 4), 100 - i - h]], [2, 1.6, 0.4])), i % 3 ? -0.2 : 0)); }
  // the bridge: the deck's arc, its shadow, the rail and its posts
  const deck = Array.from({ length: 9 }, (_, i) => [-4 + i * 26, arch(-4 + i * 26)]);
  S.push(D(P('bridge', stroke(deck.map(([x, y]) => [x, y + 3]), 3, false)), -0.45));
  for (let i = 0; i < 9; i++) { const x = 4 + i * 24; S.push(D(P('bridge', box(x - 0.9, arch(x) - 13, 1.8, 13)), i % 2 ? -0.25 : -0.1)); }
  S.push(P('bridge', stroke(deck, 4.4, false)), P('bridge', stroke(deck.map(([x, y]) => [x, y - 13]), 2.4, false)), D(P('bridge', stroke(deck.map(([x, y]) => [x, y - 6.6]), 1.2, false)), -0.12));
  S.push(D(P('bridge', stroke(deck.map(([x, y]) => [x, y - 1.2]), 1.1, false)), 0.35), D(P('bridge', stroke(deck.map(([x, y]) => [x, y - 13.6]), 0.8, false)), 0.35));
  return {
    id: 'ms-lilies', name: 'Water Lily Pond', cap: 7, title: 'The Water Lily Pond', by: 'Claude Monet', year: '1899',
    colors: [
      ['bush', 'Deep leaves', 'y1b2k1'], ['leaf', 'Willow green', 'y2b1w1'], ['sun', 'Sunlit leaves', 'y5b1w1'], ['water', 'Pond water', 'y1b5w1'], ['violet', 'Sky in the water', 'r1b3w2'],
      ['pad', 'Lily pads', 'y1b1w5'], ['pink', 'Pink lilies', 'r1w5'], ['bloom', 'White lilies', 'y1w6'], ['bridge', 'Footbridge', 'b1w3o1'],
    ],
    shapes: S, ink: '',
  };
}

export const MASTERS = {
  id: 'masters', name: 'Masterpieces', long: 'Masterpieces', when: '1434 to 1903', who: 'Van Eyck, Leonardo and others', noun: 'painting',
  cover: 'ms-starry', keys: ['r', 'y', 'b', 'k', 'w', 'Y'], after: null,
  card: {
    say: 'You’ve seen these before. The brushstrokes are theirs, the colours are up to you. New on the shelf: <b>malachite</b>, a green stone painters ground into paint.',
    pots: { r: 'Red', y: 'Yellow', b: 'Blue', k: 'Black', w: 'White', Y: 'Malachite' },
    foot: 'Malachite and a little black make the deep old greens.',
  },
  paintings: [
    { id: 'ms-wanderer', name: 'Sea of Fog', cap: 7, title: 'Wanderer above the Sea of Fog', by: 'Caspar David Friedrich', year: 'about 1818', real: MS_WANDERER },
    { id: 'ms-whistler', name: "Whistler's Mother", cap: 7, title: 'Arrangement in Grey and Black No. 1', by: 'James McNeill Whistler', year: '1871', real: MS_WHISTLER },
    { id: 'ms-starry', name: 'Starry Night', cap: 7, title: 'The Starry Night', by: 'Vincent van Gogh', year: '1889', real: MS_STARRY },
    { id: 'ms-scream', name: 'The Scream', cap: 7, title: 'The Scream', by: 'Edvard Munch', year: '1893', real: MS_SCREAM },
    { id: 'ms-pearl', name: 'Pearl Earring', cap: 8, title: 'Girl with a Pearl Earring', by: 'Johannes Vermeer', year: 'about 1665', real: MS_PEARL },
    { id: 'ms-mona', name: 'Mona Lisa', cap: 8, title: 'Mona Lisa', by: 'Leonardo da Vinci', year: 'about 1503', real: MS_MONA },
    { id: 'ms-arnolfini', name: 'Arnolfini', cap: 7, title: 'The Arnolfini Portrait', by: 'Jan van Eyck', year: '1434', real: MS_ARNOLFINI },
    { id: 'ms-poker', name: 'Poker Dogs', cap: 7, title: 'A Friend in Need', by: 'Cassius Marcellus Coolidge', year: '1903', real: MS_POKER },
    { id: 'ms-temeraire', name: 'Temeraire', cap: 7, title: 'The Fighting Temeraire', by: 'J. M. W. Turner', year: '1839', real: MS_TEMERAIRE },
    // lilies() below is the hand-drawn version: held back until it is redone from the painting.
  ],
};
