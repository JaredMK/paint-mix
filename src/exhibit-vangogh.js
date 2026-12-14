// Paint Mix: the Van Gogh room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { VG_SUNFLOWERS } from './real-vg-sunflowers.js';
import { VG_CAFE } from './real-vg-cafe.js';
import { VG_CYPRESS } from './real-vg-cypress.js';
import { VG_IRISES } from './real-vg-irises.js';
import { VG_STRAW } from './real-vg-straw.js';
import { VG_ROSES } from './real-vg-roses.js';
import { VG_PLANE } from './real-vg-plane.js';
import { VG_POPLARS } from './real-vg-poplars.js';

export const VANGOGH = {
  id: 'vangogh', name: "Van Gogh", long: "Vincent van Gogh", when: '1887 to 1890', who: "Vincent van Gogh", noun: 'painting',
  cover: 'vg-sunflowers', keys: ["H", "N", "M", "g", "T", "B", "w"], after: null,
  card: {
    say: "Paris, Arles and Saint-Rémy. Fresh tubes of chrome yellow, and no black at all. New on the shelf: <b>midnight blue</b>, for his night skies.",
    pots: {"H": "Chrome yellow", "N": "Midnight blue", "M": "Carmine", "g": "Emerald", "T": "Burnt sienna", "B": "Cobalt blue", "w": "Zinc white"},
    foot: "His darks are deep blues, never black.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'vg-sunflowers', name: "Sunflowers", cap: 7, by: "Vincent van Gogh", year: '1888', title: "Sunflowers", real: VG_SUNFLOWERS },
    { id: 'vg-roses', name: "Roses", cap: 7, by: "Vincent van Gogh", year: '1890', title: "Roses", real: VG_ROSES },
    { id: 'vg-irises', name: "Irises", cap: 7, by: "Vincent van Gogh", year: '1890', title: "Irises", real: VG_IRISES },
    { id: 'vg-straw', name: "Straw Hat", cap: 7, by: "Vincent van Gogh", year: '1887', title: "Self-Portrait with a Straw Hat", real: VG_STRAW },
    { id: 'vg-plane', name: "Plane Trees", cap: 7, by: "Vincent van Gogh", year: '1889', title: "The Large Plane Trees", real: VG_PLANE },
    { id: 'vg-cypress', name: "Cypresses", cap: 7, by: "Vincent van Gogh", year: '1889', title: "Wheat Field with Cypresses", real: VG_CYPRESS },
    { id: 'vg-cafe', name: "Café Terrace", cap: 7, by: "Vincent van Gogh", year: '1888', title: "Café Terrace at Night", real: VG_CAFE },
    { id: 'vg-poplars', name: "Two Poplars", cap: 7, by: "Vincent van Gogh", year: '1889', title: "Two Poplars in the Alpilles", real: VG_POPLARS },
  ],
};
