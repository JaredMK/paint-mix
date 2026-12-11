// Paint Mix: the Old Masters room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { OM_BABEL } from './real-om-babel.js';
import { OM_ADAM } from './real-om-adam.js';

export const OLDMASTERS = {
  id: 'oldmasters', name: "Old Masters", long: "The Old Masters", when: '1512 and 1563', who: "Michelangelo and Bruegel", noun: 'painting',
  cover: 'om-adam', keys: ["V", "L", "o", "R", "k", "w"], after: null,
  card: {
    say: "Before paint came in tubes. Blue ground from lapis, yellow from lead and tin, red from cinnabar. New on the shelf: <b>ultramarine</b>, <b>lead-tin yellow</b> and real <b>vermilion</b>.",
    pots: {"V": "Ultramarine", "L": "Lead-tin yellow", "o": "Ochre", "R": "Vermilion", "k": "Bone black", "w": "Lead white"},
    foot: "Ultramarine cost more than gold. Use it well.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'om-babel', name: "Tower of Babel", cap: 7, by: "Pieter Bruegel the Elder", year: '1563', title: "The Tower of Babel", real: OM_BABEL },
    { id: 'om-adam', name: "Creation of Adam", cap: 7, by: "Michelangelo", year: '1508–12', title: "The Creation of Adam", real: OM_ADAM },
  ],
};
