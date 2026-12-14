// Paint Mix: the colour maths. It began as a copy of the Paint Mix mini-game in Tic Tac Chaos (src/games/paintmix/rules.js):
// the same five paints (and more of this app's own, below), the same match and the same scoring bands. The mixing is this
// app's own since December 2026 (Jared: cadmium red with cadmium yellow looked far more red than yellow).
// A mix is a weighted geometric mean of its paints, channel by channel (the mean of the logs of their reflectance): each
// paint filters the light in turn, as paint does (yellow and blue make green, red and blue purple, all three brown; white
// tints, black shades), without the Kubelka-Munk sum it replaced, where a dark paint swamped a light one. Each paint's
// strength was then fitted over every pair of paints that share a shelf (173 pairs), so that equal squirts of two paints
// land halfway between them to the eye (the same distance from each in OKLab), and each further squirt shows.
export const PM_KEYS = ['r', 'y', 'b', 'k', 'w'];
// The paints Endless mode unlocks on top of those five (src/endless.js): they mix by the same sum. PM_ALL is every paint
// the mixer knows; a recipe may hold any of them.
export const PM_EXTRA = ['m', 'c'];
export const PM_ENDLESS = PM_KEYS.concat(PM_EXTRA);
// The pigments an exhibit brings with it (src/exhibits.js): they are only ever in that exhibit's pots.
export const PM_EXHIBIT = ['p', 'i', 'v', 'n', 'e', 'o', 'g', 'D', 'V', 'L', 'Q', 'S', 'U', 'C', 'R', 'H', 'M', 'E', 'Z', 'A', 'O', 'X', 'J', 'T', 'F', 'G', 'B', 'N', 'I', 'Y', 'P'];
export const PM_ALL = PM_ENDLESS.concat(PM_EXHIBIT);
// Each paint's own colour and its strength in a mix (fitted, see above; Red is 10).
export const PM_PAINT = {
  r: { name: 'Red', c: [226, 40, 70], s: 10 },
  y: { name: 'Yellow', c: [252, 214, 28], s: 17 },
  b: { name: 'Blue', c: [44, 84, 208], s: 9.2 },
  k: { name: 'Black', c: [46, 42, 44], s: 6.7 },
  w: { name: 'White', c: [250, 248, 242], s: 24 },
  m: { name: 'Magenta', c: [216, 46, 168], s: 16 },
  c: { name: 'Cyan', c: [20, 170, 214], s: 12 },
  // Japanese woodblock prints: Prussian blue (the deep, clean blue of the 1830s), indigo (older, darker, greyer, and the
  // prints' dark: there is no black pot), bengara (the iron-oxide red of Red Fuji; the key stays `v`, it was first called
  // vermilion, which the printers rarely used), beni (the safflower rose, their usual red and pink) and the cream of the
  // paper, which is the prints' white.
  p: { name: 'Prussian blue', c: [28, 66, 142], s: 6.9 },
  i: { name: 'Indigo', c: [46, 54, 80], s: 7.9 },
  v: { name: 'Bengara red', c: [222, 70, 42], s: 11 },
  n: { name: 'Beni rose', c: [214, 66, 112], s: 17 },
  e: { name: 'Cream', c: [240, 227, 196], s: 26 },
  // The old masters' earth: yellow ochre, the warm clay that makes skin, stone, straw and old gold.
  o: { name: 'Ochre', c: [206, 150, 66], s: 20 },
  // Storybook printers' green: emerald, brighter than any blue and yellow will mix.
  g: { name: 'Emerald', c: [24, 150, 98], s: 7.8 },
  // Klimt's gold: real gold leaf, laid on the canvas. Its warm metal is not a mix of any of the base five.
  D: { name: 'Gold leaf', c: [212, 170, 72], s: 18 },
  // The old masters' blue: ultramarine, ground from lapis lazuli and dearer than gold; deeper and purer than any mixed blue.
  V: { name: 'Ultramarine', c: [40, 52, 170], s: 6.9 },
  // Their bright yellow before the 1700s: lead-tin yellow, pale and warm, for light on cloth and sky.
  L: { name: 'Lead-tin yellow', c: [236, 208, 118], s: 18 },
  // Space: NASA gives each gas its own colour in a Hubble picture: oxygen glows teal, sulphur red, and the stars and dust
  // light up gold. Keys are capitals from here on: the small letters are nearly all taken.
  Q: { name: 'Oxygen teal', c: [34, 156, 170], s: 10 },
  S: { name: 'Sulphur red', c: [200, 74, 44], s: 12 },
  U: { name: 'Star gold', c: [226, 176, 84], s: 18 },
  // Modern Art: cobalt violet, the first true violet paint (1859), a favourite of the Fauves and Kandinsky.
  C: { name: 'Cobalt violet', c: [142, 62, 160], s: 13 },
  // Each room's own period paints (Dec 2026).
  R: { name: 'Vermilion', c: [240, 58, 28], s: 10 },       // mercury red: Old Masters, Impressionists, Klimt, posters
  H: { name: 'Chrome yellow', c: [252, 196, 20], s: 16 },  // the 1800s' new deep yellow: Monet's and Van Gogh's
  M: { name: 'Carmine', c: [190, 30, 70], s: 8.8 },         // the cochineal crimson lake of watercolourists and Renoir
  E: { name: 'Cerulean', c: [40, 130, 190], s: 10 },       // the Impressionists' sky blue (1860s)
  Z: { name: 'Viridian', c: [20, 110, 96], s: 6.6 },         // cool chromium green, 1860s on
  A: { name: 'Silver leaf', c: [196, 200, 206], s: 20 },   // Klimt's silver; on no shelf since Dec 2026 (white and black remade it)
  O: { name: 'Olive tint', c: [150, 150, 96], s: 15 },     // the grey-green tint ink of Paris posters
  X: { name: 'Gamboge', c: [240, 184, 24], s: 15 },        // the watercolour box's yellow resin
  J: { name: 'Indian yellow', c: [236, 162, 26], s: 17 },  // the hand-colourists' glowing yellow
  T: { name: 'Burnt sienna', c: [164, 74, 30], s: 12 },    // roasted earth; on no shelf since Dec 2026 (carmine, yellow and black remade it)
  // Abstract Art: the modern primaries. Cadmium red and cadmium yellow (sold widely from about 1910) and cobalt blue were
  // the clean, strong colours of Mondrian, Kandinsky and Malevich.
  F: { name: 'Cadmium red', c: [222, 16, 40], s: 6.8 },
  G: { name: 'Cadmium yellow', c: [255, 206, 0], s: 16 },
  B: { name: 'Cobalt blue', c: [0, 72, 176], s: 5.3 },
  N: { name: 'Midnight blue', c: [12, 16, 44], s: 5.2 },     // the 1920s film poster's deep night-blue ink; Van Gogh's and the Impressionists' dark too
  // Ancient Egypt: the painters' own shelf. Egyptian blue, the first man-made pigment (copper, sand and lime fired
  // together), malachite ground from copper ore, and red ochre, the iron earth of men's skin and of the borders.
  I: { name: 'Egyptian blue', c: [20, 140, 200], s: 11 },
  Y: { name: 'Malachite', c: [70, 176, 120], s: 11 },
  P: { name: 'Red ochre', c: [176, 70, 46], s: 11 },
};
// A channel as the mixer sees it: the log of its reflectance, no channel darker than 16 of 255 (a paint with none of a
// primary would otherwise black out every mix it is in).
const fOf = v => Math.log(Math.max(16, v) / 255);
const F = {}; for (const k of PM_ALL) F[k] = PM_PAINT[k].c.map(fOf);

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

// The colour a recipe mixes to: [r, g, b], whole numbers 0..255 (an empty bowl: its white enamel).
export function paintMix(m) {
  let tot = 0; const acc = [0, 0, 0];
  for (const k of PM_ALL) { const n = m[k] || 0; if (!n) continue; const w = n * PM_PAINT[k].s; tot += w; for (let i = 0; i < 3; i++) acc[i] += w * F[k][i]; }
  if (!tot) return [244, 241, 232];
  return acc.map(a => Math.max(0, Math.min(255, Math.round(255 * Math.exp(a / tot)))));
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
export function paintNudge(target, mix, tc) {
  const keys = [...new Set([...Object.keys(target), ...Object.keys(mix)])].filter(k => PM_PAINT[k] && (target[k] || mix[k]));
  if (!keys.length) return '';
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
  return list[Math.abs(seed) % list.length].replace('{p}', PM_PAINT[k].name);
}
