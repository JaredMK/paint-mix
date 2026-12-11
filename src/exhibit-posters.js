// Paint Mix: the Poster Art room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { PS_ZODIAC } from './real-ps-zodiac.js';
import { PS_GOULUE } from './real-ps-goulue.js';

export const POSTERS = {
  id: 'posters', name: "Poster Art", long: "Paris posters", when: '1891 to 1897', who: "Toulouse-Lautrec and Mucha", noun: 'poster',
  cover: 'ps-goulue', keys: ["e", "k", "r", "y", "o", "b"], after: null,
  card: {
    say: "Printed in a few flat inks on cream paper, then pasted all over Paris.",
    pots: {"e": "Paper cream", "k": "Black", "r": "Red", "y": "Yellow", "o": "Ochre", "b": "Blue"},
    foot: "Flat colour, bold shapes. Few mixes, done well.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'ps-zodiac', name: "Zodiac", cap: 7, by: "Alphonse Mucha", year: '1896', title: "Zodiac (La Plume)", real: PS_ZODIAC },
    { id: 'ps-goulue', name: "La Goulue", cap: 7, by: "Henri de Toulouse-Lautrec", year: '1891', title: "Moulin Rouge: La Goulue", real: PS_GOULUE },
  ],
};
