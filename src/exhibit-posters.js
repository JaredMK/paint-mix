// Paint Mix: the Poster Art room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { PS_ZODIAC } from './real-ps-zodiac.js';
import { PS_GOULUE } from './real-ps-goulue.js';
import { PS_BODIN } from './real-ps-bodin.js';
import { PS_BRUANT } from './real-ps-bruant.js';
import { PS_DIVAN } from './real-ps-divan.js';
import { PS_AVRIL } from './real-ps-avril.js';
import { PS_GLACE } from './real-ps-glace.js';
import { PS_SAXO } from './real-ps-saxo.js';

export const POSTERS = {
  id: 'posters', name: "Poster Art", long: "Paris posters", when: '1891 to 1896', who: "Lautrec, Chéret and Mucha", noun: 'poster',
  cover: 'ps-goulue', keys: ["e", "k", "R", "H", "E"], after: null,
  card: {
    say: "Printed from stone in a few flat inks on cream paper, then pasted all over Paris. New on the shelf: <b>cerulean</b>, a soft sky blue.",
    pots: {"e": "Paper cream", "k": "Litho black", "R": "Vermilion", "H": "Chrome yellow", "E": "Cerulean"},
    foot: "Flat colour, bold shapes. Few mixes, done well.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'ps-bruant', name: "Aristide Bruant", cap: 7, by: "Henri de Toulouse-Lautrec", year: '1892', title: "Ambassadeurs: Aristide Bruant", real: PS_BRUANT },
    { id: 'ps-glace', name: "Palais de Glace", cap: 7, by: "Jules Chéret", year: '1891', title: "Palais de Glace", real: PS_GLACE },
    { id: 'ps-bodin', name: "Two Cats", cap: 7, by: "Théophile-Alexandre Steinlen", year: '1894', title: "À la Bodinière", real: PS_BODIN },
    { id: 'ps-avril', name: "Jane Avril", cap: 7, by: "Henri de Toulouse-Lautrec", year: '1893', title: "Jane Avril", real: PS_AVRIL },
    { id: 'ps-divan', name: "Divan Japonais", cap: 7, by: "Henri de Toulouse-Lautrec", year: '1892–93', title: "Divan Japonais", real: PS_DIVAN },
    { id: 'ps-saxo', name: "Saxoléine", cap: 7, by: "Jules Chéret", year: '1893', title: "Saxoléine", real: PS_SAXO },
    { id: 'ps-goulue', name: "La Goulue", cap: 7, by: "Henri de Toulouse-Lautrec", year: '1891', title: "Moulin Rouge: La Goulue", real: PS_GOULUE },
    { id: 'ps-zodiac', name: "Zodiac", cap: 7, by: "Alphonse Mucha", year: '1896', title: "Zodiac (La Plume)", real: PS_ZODIAC },
  ],
};
