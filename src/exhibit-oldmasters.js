// Paint Mix: the Old Masters room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { OM_BABEL } from './real-om-babel.js';
import { OM_ADAM } from './real-om-adam.js';
import { OM_HARVEST } from './real-om-harvest.js';
import { OM_TOLEDO } from './real-om-toledo.js';
import { OM_PITCHER } from './real-om-pitcher.js';
import { OM_ARISTOTLE } from './real-om-aristotle.js';
import { OM_MILKMAID } from './real-om-milkmaid.js';
import { OM_NIGHTWATCH } from './real-om-nightwatch.js';

export const OLDMASTERS = {
  id: 'oldmasters', name: "Old Masters", long: "The Old Masters", when: '1512 to 1662', who: "Michelangelo to Vermeer", noun: 'painting',
  cover: 'om-adam', keys: ["V", "L", "o", "R", "k", "w"], after: null,
  card: {
    say: "Before paint came in tubes. Blue ground from lapis, yellow from lead and tin, red from cinnabar. New on the shelf: <b>ultramarine</b>, <b>lead-tin yellow</b> and real <b>vermilion</b>.",
    pots: {"V": "Ultramarine", "L": "Lead-tin yellow", "o": "Ochre", "R": "Vermilion", "k": "Bone black", "w": "Lead white"},
    foot: "Ultramarine cost more than gold. Use it well.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'om-aristotle', name: "Aristotle", cap: 7, by: "Rembrandt", year: '1653', title: "Aristotle with a Bust of Homer", real: OM_ARISTOTLE },
    { id: 'om-nightwatch', name: "Night Watch", cap: 7, by: "Rembrandt", year: '1642', title: "The Night Watch", real: OM_NIGHTWATCH },
    { id: 'om-toledo', name: "Toledo", cap: 7, by: "El Greco", year: 'c. 1600', title: "View of Toledo", real: OM_TOLEDO },
    { id: 'om-harvest', name: "Harvesters", cap: 7, by: "Pieter Bruegel the Elder", year: '1565', title: "The Harvesters", real: OM_HARVEST },
    { id: 'om-milkmaid', name: "The Milkmaid", cap: 7, by: "Johannes Vermeer", year: 'c. 1660', title: "The Milkmaid", real: OM_MILKMAID },
    { id: 'om-adam', name: "Creation of Adam", cap: 7, by: "Michelangelo", year: '1508–12', title: "The Creation of Adam", real: OM_ADAM },
    { id: 'om-babel', name: "Tower of Babel", cap: 7, by: "Pieter Bruegel the Elder", year: '1563', title: "The Tower of Babel", real: OM_BABEL },
    { id: 'om-pitcher', name: "Water Pitcher", cap: 7, by: "Johannes Vermeer", year: 'c. 1662', title: "Young Woman with a Water Pitcher", real: OM_PITCHER },
  ],
};
