// Paint Mix: the Klimt room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { KL_KISS } from './real-kl-kiss.js';
import { KL_ADELE } from './real-kl-adele.js';
import { KL_MADA } from './real-kl-mada.js';
import { KL_KNIGHT } from './real-kl-knight.js';
import { KL_FRITZA } from './real-kl-fritza.js';
import { KL_SUNFLOWERS } from './real-kl-sunflowers.js';
import { KL_POPPY } from './real-kl-poppy.js';
import { KL_KAMMER } from './real-kl-kammer.js';

export const KLIMT = {
  id: 'klimt', name: "Klimt", long: "Gustav Klimt", when: '1903 to 1913', who: "Gustav Klimt", noun: 'painting',
  cover: 'kl-kiss', keys: ["D", "A", "w", "R", "Z", "k"], after: null,
  card: {
    say: "Vienna. Klimt laid real gold and silver leaf on his canvases. New on the shelf: <b>gold leaf</b> and <b>silver leaf</b>.",
    pots: {"D": "Gold leaf", "A": "Silver leaf", "w": "White", "R": "Vermilion", "Z": "Viridian", "k": "Black"},
    foot: "Gold dulled with a touch of black makes his darker golds.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'kl-mada', name: "Mäda", cap: 7, by: "Gustav Klimt", year: '1912–13', title: "Mäda Primavesi", real: KL_MADA },
    { id: 'kl-knight', name: "Golden Knight", cap: 7, by: "Gustav Klimt", year: '1903', title: "The Golden Knight", real: KL_KNIGHT },
    { id: 'kl-adele', name: "Adele", cap: 7, by: "Gustav Klimt", year: '1907', title: "Portrait of Adele Bloch-Bauer I", real: KL_ADELE },
    { id: 'kl-poppy', name: "Poppy Field", cap: 7, by: "Gustav Klimt", year: '1907', title: "Poppy Field", real: KL_POPPY },
    { id: 'kl-fritza', name: "Fritza", cap: 7, by: "Gustav Klimt", year: '1906', title: "Portrait of Fritza Riedler", real: KL_FRITZA },
    { id: 'kl-kiss', name: "The Kiss", cap: 7, by: "Gustav Klimt", year: '1907–08', title: "The Kiss", real: KL_KISS },
    { id: 'kl-sunflowers', name: "Sunflowers", cap: 7, by: "Gustav Klimt", year: '1906', title: "Country Garden with Sunflowers", real: KL_SUNFLOWERS },
    { id: 'kl-kammer', name: "Attersee", cap: 7, by: "Gustav Klimt", year: '1909', title: "Schloss Kammer on the Attersee II", real: KL_KAMMER },
  ],
};
