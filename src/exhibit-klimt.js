// Paint Mix: the Klimt room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { KL_KISS } from './real-kl-kiss.js';
import { KL_ADELE } from './real-kl-adele.js';

export const KLIMT = {
  id: 'klimt', name: "Klimt", long: "Gustav Klimt", when: '1907 to 1908', who: "Gustav Klimt", noun: 'painting',
  cover: 'kl-kiss', keys: ["D", "k", "w", "r", "g", "V"], after: null,
  card: {
    say: "Vienna, 1907. Klimt laid real gold leaf on his canvases. New on the shelf: <b>gold leaf</b>.",
    pots: {"D": "Gold leaf", "k": "Black", "w": "White", "r": "Red", "g": "Emerald", "V": "Ultramarine"},
    foot: "Gold dulled with a touch of black makes his darker golds.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'kl-kiss', name: "The Kiss", cap: 7, by: "Gustav Klimt", year: '1907–08', title: "The Kiss", real: KL_KISS },
    { id: 'kl-adele', name: "Adele", cap: 7, by: "Gustav Klimt", year: '1907', title: "Portrait of Adele Bloch-Bauer I", real: KL_ADELE },
  ],
};
