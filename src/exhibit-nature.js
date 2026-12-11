// Paint Mix: the Nature Prints room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { NT_FLAMINGO } from './real-nt-flamingo.js';
import { NT_ANEMONES } from './real-nt-anemones.js';

export const NATURE = {
  id: 'nature', name: "Nature Prints", long: "Nature prints", when: '1838 and 1904', who: "Audubon and Haeckel", noun: 'print',
  cover: 'nt-flamingo', keys: ["e", "M", "J", "T", "k"], after: null,
  card: {
    say: "Birds and sea life drawn from life, printed, then coloured by hand. New on the shelf: <b>Indian yellow</b> and <b>burnt sienna</b>.",
    pots: {"e": "Paper cream", "M": "Carmine", "J": "Indian yellow", "T": "Burnt sienna", "k": "Lamp black"},
    foot: "Nature is full of soft, dusty colours.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'nt-flamingo', name: "Flamingo", cap: 7, by: "John James Audubon", year: '1838', title: "American Flamingo", real: NT_FLAMINGO },
    { id: 'nt-anemones', name: "Sea Anemones", cap: 7, by: "Ernst Haeckel", year: '1904', title: "Actiniae", real: NT_ANEMONES },
  ],
};
