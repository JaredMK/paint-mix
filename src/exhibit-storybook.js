// Perfect Palette: the Storybook Classics exhibit. Scenes from children's books whose first editions are in the public
// domain everywhere, each drawn afresh after the first edition's pictures (never a later film's): John Tenniel's Alice
// (1865, 1871), Beatrix Potter's Peter Rabbit (1902), W. W. Denslow's Wizard of Oz (1900).
import { P, T, D, l, o, cloud, petals } from './paintings.js';
import { dice, blob, line, edge, stroke, dab, oval, poly, box, strokes } from './artkit.js';

// ---- Humpty Dumpty (Through the Looking-Glass, 1871) ----
function humpty() {
  const rnd = dice(1871), S = [];
  S.push(P('sky', box(-2, -2, 204, 100)), D(P('sky', box(-2, 50, 204, 50)), 0.3));
  S.push(P('white', cloud(14, 34, 46, 16)), P('white', cloud(136, 26, 52, 18)), D(P('white', cloud(150, 26, 30, 7)), -0.12), D(P('white', cloud(26, 34, 26, 6)), -0.12));
  S.push(P('hill', edge([[-2, 80], [30, 70], [64, 78], [100, 72]], [[100, 100], [-2, 100]])), P('hill', edge([[100, 76], [140, 66], [176, 74], [202, 68]], [[202, 100], [100, 100]])));
  S.push(D(P('hill', edge([[-2, 88], [40, 80], [80, 88], [130, 80], [202, 86]], [[202, 100], [-2, 100]])), -0.2));
  for (const [x, y, r] of [[22, 66, 7], [34, 70, 5], [170, 62, 8], [184, 67, 6]]) S.push(D(P('hill', oval(x, y, r, r * 1.15)), -0.35), D(P('hill', oval(x - r * 0.25, y - r * 0.3, r * 0.5, r * 0.55)), -0.15));
  // the wall: mortar, then the bricks course by course, then the coping stones
  S.push(P('stone', box(-2, 94, 204, 60)));
  const br = strokes(), tones = [-0.22, -0.1, 0, 0, 0.12];
  for (let row = 0; row < 7; row++) for (let i = -1; i < 9; i++) { const x = i * 24 + (row % 2) * 12 + 1, y = 102 + row * 8; br.add('brick', tones[Math.floor(rnd() * tones.length)], box(x, y, 22.4, 6.6)); }
  S.push(...br.shapes().map(s => [s[0], s[1], s[2]]));
  S.push(D(P('brick', box(-2, 101, 204, 3)), -0.5));                                            // the coping's shadow
  for (let i = 0; i < 6; i++) S.push(T(P('stone', box(-3 + i * 34.6, 92, 33.6, 9)), i % 2 ? 0.25 : 0.1));
  S.push(D(P('stone', box(-2, 99.4, 204, 1.6)), -0.25));
  // Humpty: legs first (they hang in front of the wall), then the egg, his trousers, his cravat
  const leg = (x, dx) => {
    S.push(P('white', stroke([[x, 94], [x + dx, 110], [x + dx * 1.4, 124]], 6.4, false)));
    for (const t of [0.2, 0.5, 0.8]) { const y = 96 + t * 28, xx = x + dx * (t * 1.45); S.push(D(P('red', poly([[xx - 3.4, y - 1.6], [xx + 3.4, y - 1], [xx + 3.4, y + 1.8], [xx - 3.4, y + 1.2]])))); }
    S.push(P('boot', blob([[x + dx * 1.4 - 3.6, 122], [x + dx * 1.4 + 3.6, 122], [x + dx * 1.4 + (dx > 0 ? 9 : 4), 128], [x + dx * 1.4 + (dx > 0 ? 8 : 4), 132], [x + dx * 1.4 - (dx > 0 ? 4 : 8), 132], [x + dx * 1.4 - (dx > 0 ? 4 : 9), 128]])));
  };
  leg(88, -3); leg(112, 3);
  S.push(P('blue', stroke([[72, 62], [58, 74], [52, 88]], [7, 6, 5], false)), P('egg', oval(51.4, 90.4, 4, 3.4)));                      // the arm resting on the wall
  S.push(P('blue', stroke([[129, 60], [144, 50], [152, 36]], [7, 6, 5], false)), P('egg', oval(153, 33, 3.8, 4.2)));                    // the arm that waves
  S.push(D(P('blue', stroke([[70, 66], [58, 77], [53, 88]], [1, 2.4, 1])), -0.25), D(P('blue', stroke([[131, 63], [146, 52], [153, 39]], [1, 2.4, 1])), -0.25));
  const egg = [[100, 18], [116, 24], [128, 40], [133, 60], [130, 80], [120, 93], [100, 98], [80, 93], [70, 80], [67, 60], [72, 40], [84, 24]];
  S.push(P('egg', blob(egg)));
  S.push(D(P('egg', blob([[118, 26], [128, 40], [133, 60], [130, 80], [122, 90], [125, 74], [126, 56], [123, 40]])), -0.16), D(P('egg', oval(88, 32, 8, 5, -0.6)), 0.5));
  S.push(P('blue', blob([[68, 70], [84, 77], [100, 79], [116, 77], [132, 70], [130, 80], [120, 93], [100, 98], [80, 93], [70, 80]])));
  S.push(D(P('blue', blob([[120, 76], [132, 70], [130, 80], [120, 93], [108, 97], [116, 88]])), -0.28), D(P('blue', stroke([[78, 80], [80, 88], [88, 94]], [1, 2.6, 1])), 0.2));
  S.push(P('red', stroke([[67.6, 68], [84, 75], [100, 77], [116, 75], [132.4, 68]], 5.4, false)), D(P('red', stroke([[104, 79.2], [118, 77.4], [132, 70.6]], 1.6, false)), -0.3));
  S.push(P('gold', poly([[100, 76], [89, 70], [89, 83]])), P('gold', poly([[100, 76], [111, 70], [111, 83]])), D(P('gold', oval(100, 76.4, 2.8, 3)), -0.25), D(P('gold', poly([[100, 76], [111, 76.6], [111, 83]])), -0.18), D(P('gold', poly([[100, 76], [89, 76.6], [89, 83]])), -0.18));
  // his face
  S.push(P('cheek', oval(80, 58, 5, 3.6)), P('cheek', oval(120, 58, 5, 3.6)));
  S.push(P('white', oval(90, 44, 4.6, 5.6)), P('white', oval(110, 44, 4.6, 5.6)), D(P('egg', stroke([[98, 50], [100, 56], [103, 55]], [0.6, 2, 0.6])), -0.3));
  const ink = o(91, 45.4, 2) + o(109, 45.4, 2) + l(line([[84, 35], [89, 33], [94, 35.4]])) + l(line([[106, 35.4], [111, 33], [116, 35]])) + l(line([[84, 61], [91, 66], [100, 67.6], [109, 66], [116, 61]])) + l(line([[82.6, 59.4], [84, 61], [85.8, 60.6]])) + l(line([[114.2, 60.6], [116, 61], [117.4, 59.4]]));
  return {
    id: 'sb-humpty', name: 'Humpty Dumpty', cap: 6, title: 'Humpty Dumpty, from Through the Looking-Glass', by: 'John Tenniel', year: '1871',
    colors: [
      ['sky', 'Summer sky', 'b1w4'], ['white', 'White', 'w1'], ['hill', 'Far hills', 'y1b1w1'], ['stone', 'Wall stone', 'k1w4'], ['brick', 'Red brick', 'r2y1k1w2'],
      ['egg', 'Eggshell', 'w5o1'], ['cheek', 'Rosy cheeks', 'r1w4o1'], ['blue', 'Blue suit', 'r1b5'], ['red', 'Red sash', 'r5y1'], ['gold', 'Gold bow', 'y1w1o3'], ['boot', 'Black boots', 'b1k3'],
    ],
    shapes: S, ink,
  };
}

// ---- The White Rabbit (Alice's Adventures in Wonderland, 1865) ----
function rabbit() {
  const rnd = dice(1865), S = [], hd = strokes();
  S.push(P('sky', box(-2, -2, 204, 70)), P('white', cloud(126, 30, 50, 16)), D(P('white', cloud(138, 30, 30, 6)), -0.1), P('white', cloud(6, 22, 36, 11)));
  // the hedge, leaf by leaf, and the bank with the rabbit hole
  S.push(P('hedge', edge([[-2, 52], [20, 44], [44, 50], [70, 42], [98, 48], [128, 42], [156, 50], [180, 44], [202, 50]], [[202, 100], [-2, 100]])));
  for (let gy = 48; gy < 96; gy += 4.6) for (let gx = 0; gx < 204; gx += 5.6) { const x = gx + (rnd() - 0.5) * 5, y = gy + (rnd() - 0.5) * 4; if (y < 52 + 6 * Math.sin(x / 13)) continue; hd.add(rnd() < 0.35 ? 'grass' : 'hedge', [-0.25, -0.12, 0.1][Math.floor(rnd() * 3)], dab(x, y, 4.4 + rnd() * 2, 1.8 + rnd(), rnd() * 3.1, 0)); }
  S.push(...hd.shapes());
  S.push(P('grass', edge([[-2, 100], [40, 94], [90, 98], [140, 92], [202, 98]], [[202, 154], [-2, 154]])));
  S.push(D(P('grass', edge([[-2, 126], [50, 118], [110, 126], [160, 120], [202, 126]], [[202, 154], [-2, 154]])), -0.16), D(P('grass', stroke([[10, 106], [50, 101], [90, 105]], [1, 3, 1])), 0.2), D(P('grass', stroke([[124, 100], [160, 97], [196, 102]], [1, 3, 1])), 0.2));
  S.push(P('earth', oval(168, 100, 17, 12)), P('hole', oval(168, 102, 12, 9)), D(P('earth', stroke([[152, 98], [168, 89], [184, 98]], [1, 3, 1])), 0.2));
  const daisy = (x, y, r) => { let d = ''; for (let i = 0; i < 7; i++) { const a = i * 0.9; d += oval(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, r * 0.62, r * 0.4, a); } S.push(D(P('white', d)), D(P('gold', oval(x, y, r * 0.5, r * 0.42)))); };
  for (const [x, y, r] of [[18, 116, 3], [40, 136, 3.6], [182, 138, 3.8], [158, 142, 3], [26, 144, 2.8], [124, 142, 3]]) daisy(x, y, r);
  for (let i = 0; i < 16; i++) { const x = 6 + i * 12.6 + (rnd() - 0.5) * 6, y = 112 + rnd() * 36; S.push(D(P('grass', stroke([[x, y], [x + 1, y - 4], [x + 3, y - 7]], [1.4, 1, 0.3])), i % 2 ? -0.3 : 0.25)); }
  // the umbrella, tucked under his far arm
  S.push(P('navy', stroke([[104, 74], [124, 100], [142, 126]], [2, 6, 1.2])), D(P('navy', stroke([[108, 80], [124, 101], [138, 121]], [0.6, 1.6, 0.6])), 0.18), P('gold', stroke([[104, 74], [99, 67], [94, 68], [94.6, 72]], 1.6, false)));
  // his feet and tail
  S.push(P('white', oval(121, 112, 6, 5.6)), D(P('white', oval(123, 113.6, 3.6, 3.2)), -0.14));
  S.push(P('white', blob([[84, 116], [96, 116], [98, 128], [92, 136], [72, 139], [64, 136], [66, 131], [80, 128]])), P('white', blob([[100, 116], [112, 116], [114, 128], [110, 137], [90, 141], [82, 138], [84, 133], [98, 129]])));
  S.push(D(P('white', blob([[66, 135], [72, 136.6], [92, 134], [91, 136.6], [72, 139.4], [64, 137]])), -0.16), D(P('white', blob([[84, 137], [90, 138.6], [110, 135], [109.4, 138], [90, 141.4], [82, 139]])), -0.16), D(P('white', stroke([[100, 118], [100.6, 127], [97, 131]], [1, 2, 0.6])), -0.14));
  // the coat, the waistcoat, the collar and bow
  S.push(P('coat', blob([[84, 62], [102, 59], [114, 68], [120, 88], [121, 108], [116, 121], [98, 123], [82, 120], [77, 104], [77, 82], [79, 68]])));
  S.push(D(P('coat', blob([[108, 62], [114, 68], [120, 88], [121, 108], [116, 121], [106, 122.4], [110, 104], [110, 82]])), -0.25));
  S.push(P('vest', blob([[80, 68], [90, 66], [93, 88], [92, 116], [82, 119], [77.6, 104], [77.6, 82]])), D(P('vest', stroke([[90, 70], [91.6, 92], [90.6, 114]], [0.6, 2, 0.6])), -0.25));
  for (const y of [78, 88, 98, 108]) S.push(D(P('gold', oval(84.4, y, 1.3, 1.3))));
  S.push(D(P('coat', stroke([[92, 64], [96, 76], [95, 92]], [1, 3, 1])), 0.2), D(P('coat', stroke([[98, 100], [106, 99], [112, 101]], 1.4)), -0.3), D(P('coat', stroke([[100, 112], [108, 111.4], [115, 113]], 1.2)), -0.2));
  S.push(P('white', blob([[80, 60], [90, 57], [100, 59], [98, 65], [88, 67], [80, 65]])), P('bow', poly([[86, 64], [79, 60.6], [79.6, 68.6]])), P('bow', poly([[86, 64], [93, 60.4], [93, 68.4]])), D(P('bow', oval(86, 64.2, 1.7, 1.9)), -0.3));
  // the arm, the paw, the watch on its chain
  S.push(D(P('gold', stroke([[84, 92], [78, 96], [70, 92], [64, 88]], 0.9, false)), -0.1));
  S.push(P('coat', stroke([[102, 70], [92, 82], [76, 86]], [9, 8.4, 7], false)), D(P('coat', stroke([[100, 76], [90, 86], [77, 89]], [1, 2.4, 1])), -0.28), P('white', oval(72, 85.6, 4.4, 3.8)), D(P('white', oval(72.6, 87, 3, 2)), -0.14));
  S.push(P('gold', oval(63, 84, 6, 6)), P('white', oval(63, 84, 4.4, 4.4)), D(P('gold', oval(63, 77.2, 1.5, 1.5)), -0.15));
  // the head and the long ears
  for (const [a, b, c] of [[[102, 36], [110, 20], [112, 3]], [[107, 38], [120, 24], [128, 8]]]) { S.push(P('white', stroke([a, b, c], [6, 8, 2.4]))); S.push(P('pink', stroke([[a[0] + 1, a[1] - 3], b, [c[0] - 0.6, c[1] + 4]], [1.6, 3.6, 0.8]))); }
  S.push(P('white', blob([[74, 49], [80, 40], [90, 33], [102, 32], [110, 38], [112, 48], [107, 57], [96, 61], [84, 59], [76, 55]])));
  S.push(D(P('white', blob([[104, 34], [110, 38], [112, 48], [107, 57], [98, 60.6], [104, 52], [106, 42]])), -0.14), D(P('white', oval(84, 54, 5, 3.2)), -0.1));
  S.push(P('pink', blob([[73.6, 48], [76.4, 46.6], [78, 48.6], [75.6, 51]])));
  const ink = o(91, 43, 2.3) + l(line([[86.6, 39], [91, 37.4], [95, 39.4]])) + l('M79 51.4L70 50') + l('M79.4 53L71 54.6') + l('M63 84V81M63 84L65 85.4');
  S.push(D(P('white', oval(90.2, 42.2, 0.7, 0.7)), 0.5));
  return {
    id: 'sb-rabbit', name: 'The White Rabbit', cap: 6, title: 'The White Rabbit, from Alice\'s Adventures in Wonderland', by: 'John Tenniel', year: '1865',
    colors: [
      ['sky', 'Morning sky', 'b1w5'], ['white', 'White', 'w1'], ['hedge', 'Hedge green', 'y1b2k1'], ['grass', 'Meadow green', 'y2b1w1'], ['earth', 'Bank earth', 'r2y2k1w1'], ['hole', 'Rabbit hole', 'r1y1k4'],
      ['coat', 'Tweed coat', 'k1o4'], ['vest', 'Red waistcoat', 'r5y1'], ['bow', 'Blue bow', 'b3w1'], ['gold', 'Gold watch', 'y1w1o3'], ['pink', 'Pink ears', 'r1w5'], ['navy', 'Umbrella', 'b1k3'],
    ],
    shapes: S, ink,
  };
}

// ---- Peter Rabbit (The Tale of Peter Rabbit, 1902) ----
function peter() {
  const rnd = dice(1902), S = [];
  S.push(P('sky', box(-2, -2, 204, 60)), D(P('sky', box(-2, 26, 204, 34)), 0.35));
  // the garden fence, pale by pale
  S.push(P('wood', box(-2, 36, 204, 3.4)), P('wood', box(-2, 50, 204, 3.4)));
  for (let i = 0; i < 17; i++) { const x = 2 + i * 12.2; S.push(T(P('wood', poly([[x, 26], [x + 3.2, 21], [x + 6.4, 26], [x + 6.4, 60], [x, 60]])), [0, -0.14, 0.14][i % 3])); }
  // the beds: dark earth, furrows, rows of lettuces
  S.push(P('soil', box(-2, 58, 204, 96)));
  for (const [y, t] of [[66, 0.14], [86, -0.2], [110, 0.12], [140, -0.2]]) S.push(D(P('soil', stroke([[-2, y], [50, y - 2], [100, y + 1], [150, y - 2], [202, y]], y / 22, false)), t));
  const lettuce = (x, y, r) => { S.push(P('leaf', oval(x, y, r * 1.1, r * 0.8)), D(P('leaf', oval(x, y + r * 0.2, r * 1.1, r * 0.62)), -0.3), P('heart', petals(x, y - r * 0.1, r * 0.2, r * 0.95, 7, 0.3).replace(/Z(?=M)/g, 'Z')), D(P('heart', oval(x, y - r * 0.15, r * 0.36, r * 0.3)), 0.35)); };
  for (const [x, y, r] of [[14, 76, 6], [38, 77, 6.4], [140, 76, 6.2], [164, 77, 6], [188, 75, 6.4], [10, 100, 8.4], [42, 101, 8.8], [160, 100, 8.6], [192, 101, 8.4], [22, 134, 11.4], [178, 134, 11.6]]) lettuce(x, y, r);
  // the spade, and the robin on it
  S.push(P('wood', box(57, 62, 3, 52)), P('wood', box(52.4, 59, 12, 3.6)), D(P('wood', box(58.8, 62, 1.2, 52)), -0.25), P('iron', blob([[51, 112], [66, 112], [66, 126], [58.5, 134], [51, 126]], 0.5)), D(P('iron', poly([[58.5, 113], [66, 113], [66, 126], [58.5, 133]])), -0.22));
  S.push(P('fur', blob([[50, 53], [54, 48.6], [60, 49], [64, 53], [69, 55], [63, 58.4], [55, 59]])), P('radish', blob([[50.6, 53], [53, 51], [56, 53], [57, 57], [54, 59], [51, 57]])), D(P('fur', poly([[50.4, 52], [47.4, 52.6], [50.4, 53.8]])), -0.5));
  // radishes pulled up beside him
  const radish = (x, y, a) => { const c = Math.cos(a), sn = Math.sin(a); S.push(D(P('leaf', stroke([[x, y], [x + c * 6, y + sn * 6], [x + c * 12 - sn * 2, y + sn * 12 + c * 2]], [1, 3.4, 0.6])), -0.1), D(P('leaf', stroke([[x, y], [x + c * 5 + sn * 3, y + sn * 5 - c * 3], [x + c * 10 + sn * 5, y + sn * 10 - c * 5]], [1, 3, 0.6])), 0.15), P('radish', oval(x - c * 3.4, y - sn * 3.4, 4.2, 3.4, a)), D(P('radish', oval(x - c * 4.4, y - sn * 4.4 - 0.8, 1.6, 1, a)), 0.45), D(P('radish', stroke([[x - c * 7, y - sn * 7], [x - c * 11, y - sn * 11]], [1.2, 0.3], false)), 0.3)); };
  radish(134, 138, -0.5); radish(146, 131, -2.4);
  // Peter: tail, haunch and feet, the blue jacket, his head and ears
  S.push(P('white', oval(74, 118, 5.6, 5.2)), D(P('white', oval(72.6, 119.4, 3.4, 3)), -0.14));
  S.push(P('fur', blob([[78, 112], [90, 106], [104, 110], [110, 122], [104, 132], [88, 134], [78, 126]])), P('fur', blob([[90, 128], [116, 127], [125, 131], [124, 135.4], [92, 136]])), D(P('fur', blob([[92, 133], [124, 133], [124, 135.6], [92, 136.2]])), -0.25), D(P('fur', stroke([[84, 114], [94, 111], [103, 115]], [1, 3, 1])), 0.22));
  S.push(P('white', blob([[104, 70], [113, 72], [116, 84], [115, 100], [109, 112], [102, 100], [102, 82]])), D(P('white', blob([[110, 74], [113.4, 76], [116, 84], [115, 100], [110, 110], [112, 96], [112.6, 84]])), -0.12));
  S.push(P('coat', blob([[84, 70], [96, 62], [106, 66], [108, 80], [107, 98], [104, 114], [88, 117], [77, 108], [75, 90], [78, 76]])));
  S.push(D(P('coat', blob([[84, 70], [90, 66], [86, 80], [84, 98], [88, 116], [77, 108], [75, 90], [78, 76]])), -0.22), D(P('coat', stroke([[100, 68], [103, 84], [101, 104]], [1, 2.6, 1])), 0.25));
  for (const y of [82, 92, 102]) S.push(P('brass', oval(104.4, y, 1.5, 1.5)));
  for (const [a, b, c] of [[[100, 44], [90, 30], [84, 12]], [[105, 42], [99, 26], [97, 8]]]) { S.push(P('fur', stroke([a, b, c], [6, 8.4, 2.6]))); S.push(P('pink', stroke([[a[0] - 1, a[1] - 5], b, [c[0] + 0.4, c[1] + 5]], [1.4, 3.6, 0.8]))); }
  S.push(P('fur', blob([[93, 54], [97, 44], [107, 38], [118, 40], [126, 47], [128, 54], [123, 61], [111, 65], [100, 63]])));
  S.push(D(P('fur', blob([[93, 54], [97, 44], [103, 40], [100, 50], [102, 60], [100, 63]])), -0.2), D(P('fur', oval(108, 44, 5, 2.6, -0.3)), 0.25));
  S.push(P('white', blob([[116, 54], [124, 51], [128.4, 54], [124, 61], [114, 64], [112, 59]])), P('pink', blob([[126, 50.4], [129, 51.6], [128.4, 54.4], [125.6, 53.4]])));
  // the sleeve, the paws, the radish he is eating
  radish(131, 67, -0.9);
  S.push(P('coat', stroke([[96, 72], [106, 78], [118, 72]], [9, 8, 6.4], false)), D(P('coat', stroke([[96, 76], [106, 82], [117, 76]], [1, 2.4, 1])), -0.28), P('fur', oval(122, 70, 4.2, 3.6)), D(P('fur', oval(122.6, 71.4, 2.6, 1.8)), -0.2));
  const ink = o(114.6, 48.4, 2.2) + o(61.6, 52, 0.8);
  S.push(D(P('white', oval(113.8, 47.6, 0.7, 0.7)), 0.5));
  return {
    id: 'sb-peter', name: 'Peter Rabbit', cap: 6, title: 'The Tale of Peter Rabbit', by: 'Beatrix Potter', year: '1902',
    colors: [
      ['sky', 'Pale sky', 'b1w5'], ['wood', 'Fence wood', 'w1o2'], ['soil', 'Garden soil', 'r2y2b1'], ['leaf', 'Outer leaves', 'y1b1w1'], ['heart', 'Lettuce hearts', 'y3b1w2'],
      ['fur', 'Rabbit brown', 'r1y1k1w2'], ['white', 'White', 'w1'], ['coat', 'Blue jacket', 'b2w3'], ['brass', 'Brass buttons', 'y1w1o3'], ['pink', 'Pink ears', 'r1w5'], ['radish', 'Radish red', 'r5y1'], ['iron', 'Spade iron', 'k1w2'],
    ],
    shapes: S, ink,
  };
}

// ---- The Scarecrow on the road to the Emerald City (The Wonderful Wizard of Oz, 1900) ----
function oz() {
  const rnd = dice(1900), S = [], cf = strokes();
  S.push(P('sky', box(-2, -2, 204, 80)), D(P('sky', box(-2, 40, 204, 40)), 0.35), P('white', cloud(10, 22, 40, 12)), P('white', cloud(84, 16, 34, 10)));
  // the Emerald City: towers and domes, lit from the left
  S.push(D(P('gem', oval(150, 60, 44, 30)), 0.72));                                              // its glow on the sky
  const tower = (x, w, top, dome) => { S.push(P('city', box(x, top, w, 70 - top)), D(P('city', box(x + w * 0.6, top, w * 0.4, 70 - top)), -0.25), P('gem', dome ? oval(x + w / 2, top, w * 0.62, w * 0.5) : poly([[x - 1, top], [x + w / 2, top - w * 1.5], [x + w + 1, top]])), D(P('gem', dome ? oval(x + w * 0.36, top - w * 0.16, w * 0.2, w * 0.14) : poly([[x + w / 2, top - w * 1.5], [x + w + 1, top], [x + w / 2, top]])), dome ? 0.5 : -0.25)); if (dome) S.push(D(P('gem', box(x + w / 2 - 0.4, top - w * 0.5 - 4, 0.8, 4)), -0.2)); };
  tower(122, 7, 46, 0); tower(131, 9, 38, 1); tower(142, 8, 28, 0); tower(152, 11, 34, 1); tower(165, 7, 24, 0); tower(173, 9, 42, 1); tower(183, 6, 50, 0);
  S.push(P('city', box(116, 56, 78, 14)), D(P('city', box(116, 56, 78, 2)), 0.3));
  for (let i = 0; i < 6; i++) S.push(D(P('gem', box(121 + i * 13, 60, 3.4, 5)), 0.3));
  // the green country, the poppy field, the corn
  S.push(P('field', edge([[-2, 70], [40, 64], [90, 70], [140, 66], [202, 70]], [[202, 154], [-2, 154]])), D(P('field', edge([[-2, 96], [60, 88], [120, 96], [202, 90]], [[202, 154], [-2, 154]])), -0.14));
  S.push(P('field', oval(100, 70, 9, 5)), D(P('field', oval(22, 66, 12, 6)), -0.25), D(P('field', oval(98, 69, 7, 4)), -0.25));
  for (let i = 0; i < 46; i++) { const y = 84 + rnd() * 66, x = 134 + (y - 84) * 0.2 + rnd() * (66 - (y - 84) * 0.2), r = 1 + (y - 80) / 34; S.push(i < 5 ? P('poppy', oval(x, y, r * 1.2, r)) : D(P('poppy', oval(x, y, r * 1.2, r)), i % 4 ? 0 : -0.2)); if (r > 2) S.push(D(P('crow', oval(x, y + r * 0.1, r * 0.3, r * 0.26)))); }
  S.push(P('corn', edge([[-2, 84], [20, 80], [40, 84], [44, 154]], [[-2, 154]])));
  for (let i = 0; i < 44; i++) { const x = rnd() * 40 - 2, y = 90 + rnd() * 62; cf.add('corn', [-0.25, -0.12, 0.2][i % 3], stroke([[x, y], [x + 1.4, y - 9], [x + 4, y - 16]], [2, 1.6, 0.4])); cf.add('corn', [0.2, -0.25, -0.1][i % 3], dab(x + 4, y - 15, 5, 1.6, -1.2 + rnd())); }
  S.push(...cf.shapes());
  // the road of yellow brick, winding up to the gates
  const mid = [[84, 154], [92, 128], [112, 106], [136, 90], [150, 78], [154, 70]], wid = [70, 50, 30, 16, 8, 4];
  S.push(P('road', stroke(mid, wid, false)));
  for (let i = 0; i < 13; i++) { const t = i / 13, k = t * t * 0.9 + t * 0.1, j = Math.min(4, Math.floor((1 - k) * 0 + k * 5)), u = k * 5 - j, x = mid[4 - j][0] + (mid[5 - j][0] - mid[4 - j][0]) * (1 - u), y = mid[4 - j][1] + (mid[5 - j][1] - mid[4 - j][1]) * (1 - u), w = (wid[4 - j] + (wid[5 - j] - wid[4 - j]) * (1 - u)) * 0.48; if (w > 3) S.push(D(P('road', stroke([[x - w, y + w * 0.1], [x, y - w * 0.04], [x + w, y - w * 0.12]], 0.3 + w / 26, false)), -0.3)); }
  S.push(D(P('road', stroke([[60, 154], [76, 126], [100, 104], [128, 88]], [5, 4, 2.4, 1])), 0.3));
  // the Scarecrow on his pole
  S.push(P('pole', box(60.4, 60, 3.2, 96)), P('pole', box(26, 77, 72, 3)), D(P('pole', box(62.4, 60, 1.2, 96)), -0.25));
  for (const [x, dx] of [[54, -2], [66, 2]]) { S.push(P('suit', stroke([[x, 108], [x + dx, 124], [x + dx * 1.2, 138]], [9, 8, 7], false)), D(P('suit', stroke([[x + 1.6, 110], [x + dx + 1.6, 124], [x + dx * 1.2 + 1.6, 137]], [1, 2.6, 1])), -0.3), P('boot', blob([[x + dx * 1.2 - 4, 136], [x + dx * 1.2 + 4, 136], [x + dx * 1.2 + 4 + dx * 2, 143], [x + dx * 1.2 - 4 + dx * 2, 143]], 0.6))); for (const a of [-0.5, 0, 0.5]) S.push(D(P('corn', dab(x + dx * 1.2 + a * 5, 135, 5, 1.2, 1.57 + a * 0.7)), 0.15)); }
  S.push(P('suit', blob([[50, 70], [62, 67], [74, 70], [77, 96], [72, 112], [52, 112], [47, 96]])), D(P('suit', blob([[66, 68], [74, 70], [77, 96], [72, 112], [64, 112], [68, 94]])), -0.25));
  S.push(P('suit', stroke([[52, 73], [38, 77], [24, 79]], [9, 8.4, 7.4], false)), P('suit', stroke([[72, 73], [86, 77], [100, 78]], [9, 8.4, 7.4], false)), D(P('suit', stroke([[52, 77], [38, 81], [25, 82.4]], [1, 2.2, 1])), -0.3), D(P('suit', stroke([[72, 77], [86, 81], [99, 81.6]], [1, 2.2, 1])), -0.3));
  for (const [x, d] of [[23, -1], [101, 1]]) for (const a of [-0.6, -0.2, 0.2, 0.6]) S.push(D(P('corn', dab(x + d * 2.4, 79 + a * 5, 7, 1.3, (d > 0 ? 0 : 3.14) + a * 0.8)), a > 0 ? -0.15 : 0.15));
  S.push(P('poppy', stroke([[48.6, 98], [62, 100], [75.4, 98]], 2.6, false)), D(P('corn', stroke([[52, 68], [62, 71], [72, 68]], [1.6, 3.4, 1.6])), 0.1));
  S.push(P('sack', blob([[62, 42], [70, 45], [73, 54], [70, 64], [62, 68], [54, 64], [51, 54], [54, 45]])), D(P('sack', blob([[66, 43.4], [70, 45], [73, 54], [70, 64], [64, 67.4], [68, 60], [69, 52]])), -0.16));
  S.push(P('suit', blob([[48, 46], [62, 41], [76, 44], [77, 47.4], [62, 46], [48, 49.4]])), P('suit', blob([[53, 44], [58, 32], [66, 20], [72, 16], [70, 28], [71, 43]])), D(P('suit', blob([[66, 20], [72, 16], [70, 28], [71, 43], [65, 42.4], [66, 30]])), -0.25));
  S.push(P('crow', blob([[84, 71], [88, 66], [94, 66.4], [98, 70], [104, 72], [98, 75.6], [88, 76]])), D(P('corn', poly([[84.4, 69.6], [80.6, 71], [84.6, 72]])), -0.2));
  S.push(P('poppy', poly([[62, 54], [60, 59], [64, 59]])));
  const ink = o(57.6, 53, 1.5) + o(66.6, 53, 1.5) + l(line([[56, 61], [59, 63.4], [62, 64], [65.6, 63.2], [68.4, 60.6]])) + o(87.6, 69, 0.6);
  return {
    id: 'sb-oz', name: 'The Scarecrow', cap: 6, title: 'The Scarecrow, from The Wonderful Wizard of Oz', by: 'W. W. Denslow', year: '1900',
    colors: [
      ['sky', 'Kansas sky', 'b1w4'], ['white', 'White', 'w1'], ['city', 'Emerald walls', 'k1o1g4'], ['gem', 'Emerald domes', 'w1o1g3'], ['field', 'Green country', 'y2b1w2g1'],
      ['road', 'Yellow brick', 'y3w1o1'], ['corn', 'Straw', 'w1o2'], ['poppy', 'Poppy red', 'r5y1'], ['suit', 'Blue suit', 'b3w1'], ['sack', 'Sack face', 'w5o1'], ['pole', 'Old wood', 'r2y2b1'], ['boot', 'Boots', 'r1y1k4'], ['crow', 'Crow black', 'b1k3'],
    ],
    shapes: S, ink,
  };
}

// ---- Alice and the Cheshire Cat (Alice's Adventures in Wonderland, 1865) ----
function cheshire() {
  const rnd = dice(18650), S = [], lf = strokes();
  S.push(P('sky', box(-2, -2, 204, 154)), D(P('sky', box(-2, 60, 204, 60)), 0.35));
  // the wood behind, pale with distance
  S.push(P('mist', edge([[-2, 74], [16, 60], [34, 70], [54, 56], [76, 68], [98, 58], [120, 70], [142, 60], [160, 70]], [[160, 120], [-2, 120]])));
  for (const x of [12, 40, 74, 112, 138]) S.push(D(P('mist', box(x, 70, 3, 44)), -0.14));
  S.push(P('grass', edge([[-2, 112], [40, 106], [100, 112], [150, 106], [202, 110]], [[202, 154], [-2, 154]])), D(P('grass', edge([[-2, 134], [60, 126], [120, 134], [202, 128]], [[202, 154], [-2, 154]])), -0.16));
  S.push(P('path', stroke([[96, 154], [100, 136], [114, 123], [134, 116], [156, 113]], [34, 20, 10, 5, 2], false)), D(P('path', stroke([[90, 154], [96, 138], [110, 124]], [5, 4, 1])), 0.3));
  for (let i = 0; i < 14; i++) { const x = 4 + i * 14.6 + (rnd() - 0.5) * 8, y = 118 + rnd() * 32; if (x > 76 && x < 128) continue; S.push(D(P('grass', stroke([[x, y], [x + 1, y - 4], [x + 3, y - 7]], [1.4, 1, 0.3])), i % 2 ? -0.3 : 0.25)); }
  // the tree: trunk, the bough the Cat lies on, leaves
  S.push(P('bark', blob([[150, 154], [154, 120], [152, 86], [156, 58], [152, 30], [156, -4], [186, -4], [182, 30], [184, 60], [180, 90], [184, 124], [192, 154]], 0.8)));
  S.push(P('bark', stroke([[160, 60], [130, 52], [96, 50], [60, 44], [34, 34]], [16, 12, 10, 8, 4], false)));
  S.push(D(P('bark', blob([[172, 154], [172, 120], [170, 86], [174, 58], [171, 30], [174, -4], [186, -4], [182, 30], [184, 60], [180, 90], [184, 124], [192, 154]], 0.8)), -0.25), D(P('bark', stroke([[156, 63], [130, 56], [96, 54], [62, 48]], [3, 3.4, 3, 1])), -0.28));
  for (const [a, b] of [[[160, 100], [163, 112]], [[166, 20], [164, 34]], [[158, 132], [160, 146]], [[164, 72], [166, 84]]]) S.push(D(P('bark', stroke([a, [(a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2], b], 1.2)), -0.35));
  for (let i = 0; i < 150; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()), c = [[30, 22, 34, 16], [96, 8, 50, 12], [176, 6, 34, 18], [140, 30, 14, 8], [196, 60, 10, 30]][i % 5], x = c[0] + Math.cos(a) * r * c[2], y = c[1] + Math.sin(a) * r * c[3]; lf.add(rnd() < 0.4 ? 'leaf' : 'bush', [-0.22, 0, 0.14][Math.floor(rnd() * 3)], dab(x, y, 6 + rnd() * 3, 2 + rnd(), rnd() * 3.14)); }
  S.push(P('bush', blob([[-2, -2], [70, -2], [62, 12], [44, 22], [30, 36], [12, 30], [-2, 38]])), P('leaf', blob([[60, -2], [140, -2], [128, 12], [100, 16], [72, 12]])), P('bush', blob([[150, -2], [202, -2], [202, 24], [186, 22], [168, 16]])));
  S.push(...lf.shapes());
  // the Cheshire Cat: tail, striped body, the great head and the grin
  S.push(P('cat', stroke([[132, 44], [140, 56], [136, 72], [141, 82]], [6, 6.4, 5.6, 3], false)), D(P('stripe', stroke([[138, 54], [141, 55]], 2.4, false))), D(P('stripe', stroke([[135, 64], [139, 65]], 2.4, false))), D(P('stripe', stroke([[136, 74], [139.6, 75]], 2.2, false))));
  S.push(P('cat', blob([[86, 36], [100, 26], [118, 26], [132, 34], [136, 46], [126, 52], [100, 52], [84, 48]])), D(P('cat', blob([[92, 46], [110, 49], [128, 46], [134, 46], [126, 52], [100, 52], [86, 49]])), -0.2));
  for (const [x, w] of [[104, 4.4], [113, 4.8], [122, 4.4], [130, 3.4]]) S.push(P('stripe', stroke([[x - 2, 28 + Math.abs(x - 112) * 0.3], [x, 36], [x - 1, 45]], [1, w, 1])));
  S.push(P('cat', blob([[72, 46], [78, 50], [84, 52], [82, 46]])), P('cat', blob([[94, 48], [100, 53], [107, 54], [104, 48]])));          // forepaws over the bough
  S.push(P('cat', poly([[62, 22], [61, 6], [73, 15]])), P('cat', poly([[88, 14], [99, 5], [99, 22]])), P('pink', poly([[64, 19], [63.4, 10.4], [70, 15.6]])), P('pink', poly([[91, 15], [96.8, 9.6], [96.8, 19]])));
  S.push(P('cat', blob([[80, 11], [92, 14], [100, 24], [101, 34], [95, 43], [80, 47], [65, 43], [59, 34], [60, 24], [68, 14]])), D(P('cat', blob([[92, 14], [100, 24], [101, 34], [95, 43], [84, 46.4], [92, 38], [95, 28]])), -0.16));
  for (const [x1, y1, x2, y2] of [[76, 12, 77, 18], [80, 11.4, 80, 19], [84, 12, 83, 18], [61, 28, 66, 29.4], [60.6, 33, 65.6, 33], [100, 28, 95, 29.4], [100.6, 33, 95.6, 33]]) S.push(D(P('stripe', stroke([[x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2], [x2, y2]], [0.8, 2.2, 0.6]))));
  S.push(P('eye', oval(72.6, 25.6, 4, 3.4)), P('eye', oval(87.4, 25.6, 4, 3.4)), P('pink', poly([[78.2, 30], [81.8, 30], [80, 32.4]])));
  S.push(P('white', blob([[65, 34], [72, 37.4], [80, 38.4], [88, 37.4], [95, 34], [92, 40.6], [86, 43.6], [80, 44.4], [74, 43.6], [68, 40.6]])));
  const ink = l(oval(72.6, 25.6, 0.9, 2.6)) + l(oval(87.4, 25.6, 0.9, 2.6)) + l(line([[63.6, 32.6], [65, 34], [72, 37.4], [80, 38.4], [88, 37.4], [95, 34], [96.4, 32.6]])) + l(line([[68, 40.6], [74, 41.6], [80, 42], [86, 41.6], [92, 40.6]])) + [71, 75.5, 80, 84.5, 89].map((x, i) => l(`M${x} ${37.6 + (i === 2 ? 0.8 : i % 4 ? 0.5 : 0)}V${43 + (i === 2 ? 1.2 : i % 4 ? 0.6 : -0.6)}`)).join('');
  // Alice, from behind, looking up
  for (const x of [40, 49]) S.push(P('white', box(x, 134, 4.4, 10)), P('shoe', blob([[x - 1, 143], [x + 5.4, 143], [x + 6, 147.6], [x - 1.6, 147.6]], 0.6)));
  S.push(P('dress', blob([[38, 100], [54, 100], [58, 112], [66, 136], [46, 139], [26, 136], [34, 112]])), D(P('dress', blob([[50, 112], [58, 112], [66, 136], [54, 138], [54, 124]])), -0.22), D(P('dress', stroke([[36, 116], [32, 126], [30, 135]], [1, 2.6, 1])), 0.25));
  S.push(P('dress', oval(34.4, 103, 5, 4.6)), P('dress', oval(57.6, 103, 5, 4.6)), P('skin', stroke([[33, 106], [36, 116], [44, 120]], 2.8, false)), P('skin', stroke([[59, 106], [56, 116], [48, 120]], 2.8, false)));
  S.push(P('white', stroke([[40, 100], [44, 110], [46, 113]], 2.4, false)), P('white', stroke([[52, 100], [48, 110], [46, 113]], 2.4, false)), P('white', blob([[46, 113], [38, 109.6], [37, 117.6]])), P('white', blob([[46, 113], [54, 109.6], [55, 117.6]])), P('white', stroke([[45, 114], [43, 124], [41, 130]], [1.6, 2.4, 1])), P('white', stroke([[47, 114], [49, 124], [51, 130]], [1.6, 2.4, 1])));
  S.push(D(P('white', oval(46, 113.4, 1.9, 1.9)), -0.14));
  S.push(P('skin', box(43.4, 94, 5.2, 7)), P('hair', blob([[46, 76], [53, 78.6], [56, 86], [55.6, 96], [57, 106], [50, 108], [46, 105], [42, 108], [35, 106], [36.4, 96], [36, 86], [39, 78.6]])));
  S.push(D(P('hair', stroke([[41, 82], [39.6, 94], [38.6, 104]], [1, 2.2, 1])), 0.3), D(P('hair', stroke([[51, 82], [53, 94], [53.6, 104]], [1, 2.6, 1])), -0.22), D(P('hair', stroke([[46, 80], [46.4, 94], [46, 103]], [0.6, 1.4, 0.6])), -0.14));
  S.push(P('shoe', stroke([[37.4, 84], [46, 79], [54.6, 84]], 1.9, false)));                                                         // her hair band
  return {
    id: 'sb-alice', name: 'The Cheshire Cat', cap: 6, title: 'Alice and the Cheshire Cat, from Alice\'s Adventures in Wonderland', by: 'John Tenniel', year: '1865',
    colors: [
      ['sky', 'Soft sky', 'b1w5'], ['mist', 'Far wood', 'b1w3o1'], ['grass', 'Grass', 'y2b1w2g1'], ['path', 'Path', 'k1w3o2'], ['bark', 'Tree bark', 'r2y2b1'], ['bush', 'Dark leaves', 'y1b2k1'], ['leaf', 'Bright leaves', 'y2b1w1'],
      ['cat', 'Cat ginger', 'r1y2w1o2'], ['stripe', 'Cat stripes', 'r2y2k1w1'], ['eye', 'Cat eyes', 'w1o1g3'], ['pink', 'Pink', 'r1w5'], ['white', 'White', 'w1'], ['dress', 'Blue dress', 'b2w3'], ['hair', 'Golden hair', 'y1w1o3'], ['skin', 'Skin', 'w4o1'], ['shoe', 'Black', 'b1k3'],
    ],
    shapes: S, ink,
  };
}

export const STORYBOOK = {
  id: 'storybook', name: 'Storybook Classics', long: 'Storybook Classics: pictures from old children\'s books', when: '1865 to 1902', who: 'Alice, Peter Rabbit, Oz', noun: 'picture',
  cover: 'sb-humpty', keys: ['r', 'y', 'b', 'k', 'w', 'o', 'g'], after: null,
  card: {
    say: 'Five pictures from books that children have read for over a hundred years: Alice, Peter Rabbit and the Wizard of Oz, drawn afresh after their first editions. They were printed in a handful of inks, and a clear <b>emerald</b> green was one of them.',
    pots: { r: 'Red', y: 'Yellow', b: 'Blue', k: 'Black', w: 'White', o: 'Ochre', g: 'Emerald' },
    foot: 'Seven paints here. Emerald makes the greens that blue and yellow cannot.',
  },
  paintings: [humpty(), rabbit(), cheshire(), peter(), oz()],
};
