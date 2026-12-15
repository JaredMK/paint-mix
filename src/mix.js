// Paint Mix: the colour maths. It began as a copy of the Paint Mix mini-game in Tic Tac Chaos (src/games/paintmix/rules.js):
// the same five paints (and more of this app's own, below), the same match and the same scoring bands. The mixing is
// spectral.js (src/spectral.js, MIT) since December 2026: see paintMix below.
import { Color, mix as spMix } from './spectral.js';
export const PM_KEYS = ['r', 'y', 'b', 'k', 'w'];
// The paints Endless mode unlocks on top of those five (src/endless.js): they mix by the same sum. PM_ALL is every paint
// the mixer knows; a recipe may hold any of them.
export const PM_EXTRA = ['m', 'c'];
export const PM_ENDLESS = PM_KEYS.concat(PM_EXTRA);
// The pigments an exhibit brings with it (src/exhibits.js): they are only ever in that exhibit's pots.
export const PM_EXHIBIT = ['p', 'i', 'v', 'n', 'e', 'o', 'g', 'D', 'V', 'L', 'Q', 'S', 'U', 'C', 'R', 'H', 'M', 'E', 'Z', 'A', 'O', 'X', 'J', 'T', 'F', 'G', 'B', 'N', 'I', 'Y', 'P', 'q'];
export const PM_ALL = PM_ENDLESS.concat(PM_EXHIBIT);
// Each paint's own colour. Its strength in a mix is in SPEC, below.
export const PM_PAINT = {
  r: { name: 'Red', c: [226, 40, 70] },
  y: { name: 'Yellow', c: [252, 214, 28] },
  b: { name: 'Blue', c: [44, 84, 208] },
  k: { name: 'Black', c: [46, 42, 44] },
  w: { name: 'White', c: [250, 248, 242] },
  m: { name: 'Magenta', c: [216, 46, 168] },
  c: { name: 'Cyan', c: [20, 170, 214] },
  // Japanese woodblock prints: Prussian blue (the deep, clean blue of the 1830s), indigo (older, darker, greyer, and the
  // prints' dark: there is no black pot), bengara (the iron-oxide red of Red Fuji; the key stays `v`, it was first called
  // vermilion, which the printers rarely used), beni (the safflower rose, their usual red and pink) and the cream of the
  // paper, which is the prints' white.
  p: { name: 'Prussian blue', c: [28, 66, 142] },
  i: { name: 'Indigo', c: [46, 54, 80] },
  v: { name: 'Bengara red', c: [222, 70, 42] },
  n: { name: 'Beni rose', c: [214, 66, 112] },
  e: { name: 'Cream', c: [240, 227, 196] },
  // The old masters' earth: yellow ochre, the warm clay that makes skin, stone, straw and old gold.
  o: { name: 'Ochre', c: [206, 150, 66] },
  // Storybook printers' green: emerald, brighter than any blue and yellow will mix.
  g: { name: 'Emerald', c: [24, 150, 98] },
  // Klimt's gold: real gold leaf, laid on the canvas. Its warm metal is not a mix of any of the base five.
  D: { name: 'Gold leaf', c: [212, 170, 72] },
  // The old masters' blue: ultramarine, ground from lapis lazuli and dearer than gold; deeper and purer than any mixed blue.
  V: { name: 'Ultramarine', c: [40, 52, 170] },
  // Their bright yellow before the 1700s: lead-tin yellow, pale and warm, for light on cloth and sky.
  L: { name: 'Lead-tin yellow', c: [236, 208, 118] },
  // Space: NASA gives each gas its own colour in a Hubble picture: oxygen glows teal, sulphur red, and the stars and dust
  // light up gold. Keys are capitals from here on: the small letters are nearly all taken.
  Q: { name: 'Oxygen teal', c: [34, 156, 170] },
  S: { name: 'Sulphur red', c: [200, 74, 44] },
  U: { name: 'Star gold', c: [226, 176, 84] },
  // Modern Art: cobalt violet, the first true violet paint (1859), a favourite of the Fauves and Kandinsky.
  C: { name: 'Cobalt violet', c: [142, 62, 160] },
  // Each room's own period paints (Dec 2026).
  R: { name: 'Vermilion', c: [240, 58, 28] },       // mercury red: Old Masters, Impressionists, Klimt, posters
  H: { name: 'Chrome yellow', c: [252, 196, 20] },  // the 1800s' new deep yellow: Monet's and Van Gogh's
  M: { name: 'Carmine', c: [190, 30, 70] },         // the cochineal crimson lake of watercolourists and Renoir
  E: { name: 'Cerulean', c: [40, 130, 190] },       // the Impressionists' sky blue (1860s)
  Z: { name: 'Viridian', c: [20, 110, 96] },         // cool chromium green, 1860s on
  A: { name: 'Silver leaf', c: [196, 200, 206] },   // Klimt's silver; on no shelf since Dec 2026 (white and black remade it)
  O: { name: 'Olive tint', c: [150, 150, 96] },     // the grey-green tint ink of Paris posters
  X: { name: 'Gamboge', c: [240, 184, 24] },        // the watercolour box's yellow resin
  J: { name: 'Indian yellow', c: [236, 162, 26] },  // the hand-colourists' glowing yellow
  T: { name: 'Burnt sienna', c: [164, 74, 30] },    // roasted earth; on no shelf since Dec 2026 (carmine, yellow and black remade it)
  // Abstract Art: the modern primaries. Cadmium red and cadmium yellow (sold widely from about 1910) and cobalt blue were
  // the clean, strong colours of Mondrian, Kandinsky and Malevich.
  F: { name: 'Cadmium red', c: [222, 16, 40] },
  G: { name: 'Cadmium yellow', c: [255, 206, 0] },
  B: { name: 'Cobalt blue', c: [0, 72, 176] },
  N: { name: 'Midnight blue', c: [12, 16, 44] },     // the 1920s film poster's deep night-blue ink; Van Gogh's and the Impressionists' dark too
  // Ancient Egypt: the painters' own shelf. Egyptian blue, the first man-made pigment (copper, sand and lime fired
  // together), malachite ground from copper ore, and red ochre, the iron earth of men's skin and of the borders.
  I: { name: 'Egyptian blue', c: [20, 140, 200] },
  Y: { name: 'Malachite', c: [70, 176, 120] },
  P: { name: 'Red ochre', c: [176, 70, 46] },
  // The Renaissance: verdigris, the copper green scraped off copper plates left over vinegar, glazed for cloth, leaves and
  // the Ambassadors' and Giuliano's green drapes. Bluer and deeper than yellow and blue mix.
  q: { name: 'Verdigris', c: [44, 132, 110] },
};
// A line about each paint for the paint guide on the mixing screens (the "i" in a painting's top bar): what it is, plainly.
export const PM_ABOUT = {
  r: 'A clean, warm red. Orange with yellow, purple with blue.',
  y: 'A sunny yellow. Green with blue, orange with red.',
  b: 'A true blue. Green with yellow, purple with red.',
  k: 'Darkens and dulls any colour.',
  w: 'Lightens any colour into a softer tint.',
  m: 'A pink-purple. Rich pinks and violets.',
  c: 'A bright sky blue. Fresh, clean greens.',
  p: 'A deep, inky blue from 1700s Berlin. The Great Wave is full of it.',
  i: 'A dark, dusky blue from a plant. The printers’ dark.',
  v: 'An iron-rust red. The red of Red Fuji.',
  n: 'A rose pink pressed from safflower petals.',
  e: 'The warm colour of old paper. Your white here.',
  o: 'Yellow clay from the ground. Skin, straw and stone.',
  g: 'A bright green, greener than yellow and blue can mix.',
  D: 'Real gold, beaten thin and laid on the canvas.',
  V: 'A deep blue ground from lapis stone. Once dearer than gold.',
  L: 'A pale, warm yellow for light on cloth and sky.',
  Q: 'How Hubble pictures show glowing oxygen.',
  S: 'How Hubble pictures show glowing sulphur.',
  U: 'The glow of stars and dust.',
  C: 'The first true violet paint, from 1859.',
  R: 'A hot orange-red, made from mercury.',
  H: 'A deep, bold yellow. Van Gogh’s sunflowers.',
  M: 'A deep crimson made from tiny insects.',
  E: 'A soft sky blue.',
  Z: 'A cool, deep green.',
  A: 'Real silver, beaten thin.',
  O: 'A grey-green ink from Paris posters.',
  X: 'A bright yellow resin from a tree.',
  J: 'A glowing golden yellow.',
  T: 'Earth roasted to a warm brown.',
  F: 'A strong, pure red from the 1910s.',
  G: 'A strong, pure yellow from the 1910s.',
  B: 'A clean, steady blue.',
  N: 'An almost-black blue. A night sky.',
  I: 'The first paint people ever made, about 5,000 years ago.',
  Y: 'A green ground from copper stone.',
  P: 'Red earth. Egypt’s painters used it for skin.',
  q: 'A blue-green scraped off copper left over vinegar.',
};
// ms: a squirt going in (each), the pause before the swirl, the swirl, the bowl's slide to the target, the match counting up.
export const PMT = { drop: 95, pre: 160, swirl: 760, slide: 380, count: 520 };
const PER = 3;                                   // distance units a point of match

// The scoring bands (as Tic Tac Chaos's defaults): a match of at least band% scores pts.
export const BANDS = [
  { at: 95, pts: 3, word: 'Perfect!' },
  { at: 85, pts: 2, word: 'Great!' },
  { at: 70, pts: 1, word: 'Close' },
];
export const GOOD = 85;                          // a match this good keeps the streak going

export const paintSum = m => PM_ALL.reduce((s, k) => s + (m[k] || 0), 0);
export const emptyRecipe = () => ({ r: 0, y: 0, b: 0, k: 0, w: 0 });

// The mixing (Dec 2026, Jared: adopted after a trial beside the game's own geometric mean): spectral.js, Kubelka-Munk over
// a reflectance curve built from each paint's colour, so paints mix as paint does (yellow and blue make a true green,
// white tints without greying). spectral.js weighs a paint by its factor squared, so a squirt count goes in as its square
// root. SPEC is each paint's tinting strength (Red is 1), fitted over every pair of paints that share a shelf (177 pairs)
// so that equal squirts of two paints land about halfway between them to the eye (the same distance from each in
// OKLab). No one strength a paint satisfies every pair, so a red with a yellow counts ten times in the fit: red and
// yellow must read orange, not red (Jared's first complaint about the old mixing). A new paint needs its strength
// fitted the same way, not guessed.
const SPEC = { r: 1, y: 1.49, b: 1.6, k: 1.63, w: 2.05, m: 1.78, c: 1.37, p: 1.4, i: 1.39, v: 1.14, n: 1.45, e: 1.81, o: 1.72, g: 1.2, D: 1.73, V: 1.61, L: 1.82, Q: 1.26, S: 1.37, U: 1.56, C: 1.97, R: 1.07, H: 1.51, M: 1.08, E: 1.41, Z: 1.15, A: 1.74, O: 1.42, X: 1.46, J: 1.44, T: 1.31, F: 0.87, G: 1.72, B: 1.42, N: 1.87, I: 1.55, Y: 1.22, P: 1.57, q: 1.28 };
let SP = null; const spMemo = new Map();
// The colour a recipe mixes to: [r, g, b], whole numbers 0..255 (an empty bowl: its white enamel).
export function paintMix(m) {
  if (!SP) { SP = {}; for (const k of PM_ALL) { const c = new Color(PM_PAINT[k].c); c.tintingStrength = SPEC[k] || 1; SP[k] = c; } }
  const parts = [], key = PM_ALL.map(k => m[k] || 0).join('');
  if (spMemo.has(key)) return spMemo.get(key).slice();
  for (const k of PM_ALL) if (m[k]) parts.push([SP[k], Math.sqrt(m[k])]);
  if (!parts.length) return [244, 241, 232];
  const hex = (parts.length === 1 ? parts[0][0] : spMix(...parts)).toString();
  const out = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  if (spMemo.size > 20000) spMemo.clear();
  spMemo.set(key, out); return out.slice();
}
// How far apart two colours look (red, green and blue weighted as the eye weighs them), and that as a match, 0..100.
export function paintDist(a, b) { const rm = (a[0] + b[0]) / 2, dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2]; return Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db); }
export function paintMatch(a, b) { return Math.max(0, 100 - Math.round(paintDist(a, b) / PER)); }
// What a mix scores against its target: { pct, pts, band (0 the best, -1 none) }.
export function paintScore(mix, target) {
  const pct = paintMatch(mix, target), band = BANDS.findIndex(x => pct >= x.at);
  return { pct, pts: band < 0 ? 0 : BANDS[band].pts, band };
}

// A painting's nudge after a mix short of 100% (Jared, 2026-12-11): one gentle, casual hint that helps without giving
// the recipe, never a plain "so close". target, mix: paint counts ({ r: 2, w: 1 }); tc: the target's colour. It names the
// one squirt added or taken away that brings the colour nearest (the target's own paints and the mix's). Each kind has a
// few wordings, picked from the mix itself, so the same mix always reads the same.
const NUDGE = {
  add: ['Maybe a little {p}?', 'A touch of {p} might help', 'Try a dab of {p}', '{p} could be nice in there'],
  skip: ['Maybe leave out the {p}', 'Could do without the {p}', 'Try it without the {p}', 'This one might not need {p}'],
  less: ['Maybe a little less {p}', 'Go easy on the {p}', 'A bit less {p}, perhaps', 'Try holding back the {p}'],
  more: ['Maybe a little more {p}', 'A bit more {p} might help', 'Try another dab of {p}', 'More {p} could bring it in'],
};
export const paintNudge = (target, mix, tc) => nudgeOf(target, mix, tc).text;
// The same, with the paint it names (k), so its pot can be pointed out.
export function nudgeOf(target, mix, tc, name = k => PM_PAINT[k].name) {
  const keys = [...new Set([...Object.keys(target), ...Object.keys(mix)])].filter(k => PM_PAINT[k] && (target[k] || mix[k]));
  if (!keys.length) return { text: '', k: null };
  // Try one squirt more or less of each paint in play and name the change that brings the colour nearest.
  const dist = m => paintDist(paintMix(m), tc);
  let best = null;
  for (const k of keys) for (const d of [1, -1]) {
    const n = (mix[k] || 0) + d; if (n < 0) continue;
    const m = { ...mix, [k]: n }; if (!Object.values(m).some(Boolean)) continue;
    const v = dist(m); if (!best || v < best.v) best = { k, d, v };
  }
  const k = best.k, kind = best.d > 0 ? (mix[k] ? 'more' : 'add') : ((mix[k] || 0) <= 1 && !target[k] ? 'skip' : 'less');
  const list = NUDGE[kind], seed = keys.reduce((h, x) => h * 31 + x.charCodeAt(0) * 7 + (mix[x] || 0) * 13 + (target[x] || 0), 7);
  return { text: list[Math.abs(seed) % list.length].replace('{p}', name(k)), k };
}
