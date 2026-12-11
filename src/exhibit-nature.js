// Paint Mix: the Nature Prints room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { NT_FLAMINGO } from './real-nt-flamingo.js';
import { NT_ANEMONES } from './real-nt-anemones.js';

export const NATURE = {
  id: 'nature', name: "Nature Prints", long: "Nature prints", when: '1838 and 1904', who: "Audubon and Haeckel", noun: 'print',
  cover: 'nt-flamingo', keys: ["e", "r", "y", "p", "k", "g", "o"], after: null,
  card: {
    say: "Birds and sea life drawn from life, printed and coloured by hand.",
    pots: {"e": "Paper cream", "r": "Red", "y": "Yellow", "p": "Prussian blue", "k": "Black", "g": "Emerald", "o": "Ochre"},
    foot: "Nature is full of soft, dusty colours.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'nt-flamingo', name: "Flamingo", cap: 7, by: "John James Audubon", year: '1838', title: "American Flamingo", real: NT_FLAMINGO },
    { id: 'nt-anemones', name: "Sea Anemones", cap: 7, by: "Ernst Haeckel", year: '1904', title: "Actiniae", real: NT_ANEMONES },
  ],
};
