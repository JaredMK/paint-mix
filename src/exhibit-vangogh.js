// Paint Mix: the Van Gogh room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { VG_SUNFLOWERS } from './real-vg-sunflowers.js';
import { VG_CAFE } from './real-vg-cafe.js';

export const VANGOGH = {
  id: 'vangogh', name: "Van Gogh", long: "Vincent van Gogh", when: '1888', who: "Vincent van Gogh", noun: 'painting',
  cover: 'vg-sunflowers', keys: ["y", "o", "r", "g", "b", "p", "w"], after: null,
  card: {
    say: "Arles, 1888. Fresh tubes of bright paint and no black at all.",
    pots: {"y": "Chrome yellow", "o": "Ochre", "r": "Red", "g": "Emerald", "b": "Cobalt blue", "p": "Prussian blue", "w": "Lead white"},
    foot: "His darks are deep blues, never black.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'vg-sunflowers', name: "Sunflowers", cap: 7, by: "Vincent van Gogh", year: '1888', title: "Sunflowers", real: VG_SUNFLOWERS },
    { id: 'vg-cafe', name: "Café Terrace", cap: 7, by: "Vincent van Gogh", year: '1888', title: "Café Terrace at Night", real: VG_CAFE },
  ],
};
