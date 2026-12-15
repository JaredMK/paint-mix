// Paint Mix: the Nature Prints room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { NT_FLAMINGO } from './real-nt-flamingo.js';
import { NT_ANEMONES } from './real-nt-anemones.js';
import { NT_FALCONS } from './real-nt-falcons.js';
import { NT_LILY } from './real-nt-lily.js';
import { NT_ROSE } from './real-nt-rose.js';
import { NT_POPPY } from './real-nt-poppy.js';
import { NT_WARBLER } from './real-nt-warbler.js';
import { NT_CAPERS } from './real-nt-capers.js';

export const NATURE = {
  id: 'nature', name: "Nature Prints", long: "Nature prints", when: '1693 to 1904', who: "Audubon, Redouté and others", noun: 'print',
  cover: 'nt-flamingo', keys: ["e", "M", "J", "p", "k"], after: null,
  card: {
    say: "Flowers, birds and sea life drawn from life, printed, then coloured by hand. New on the shelf: <b>Indian yellow</b> and <b>Prussian blue</b>.",
    pots: {"e": "Paper cream", "M": "Carmine", "J": "Indian yellow", "p": "Prussian blue", "k": "Lamp black"},
    foot: "Nature is full of soft, dusty colours.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'nt-capers', name: "Capers", cap: 8, by: "Maria Sibylla Merian", year: '1693', title: "Study of Capers, Gorse and a Beetle", real: NT_CAPERS },
    { id: 'nt-poppy', name: "Poppy", cap: 8, by: "Johanna Helena Herolt", year: 'c. 1700', title: "A Poppy in Three Stages", real: NT_POPPY },
    { id: 'nt-rose', name: "Cabbage Rose", cap: 8, by: "Pierre-Joseph Redouté", year: '1817–24', title: "Cabbage Rose", real: NT_ROSE },
    { id: 'nt-warbler', name: "Warbler", cap: 8, by: "John James Audubon", year: '1829', title: "Bay-breasted Warbler", real: NT_WARBLER },
    { id: 'nt-falcons', name: "Falcons", cap: 8, by: "John James Audubon", year: 'c. 1827', title: "Peregrine Falcons", real: NT_FALCONS },
    { id: 'nt-lily', name: "Tiger Lily", cap: 8, by: "Robert Havell", year: '1831–32', title: "Tiger Lily", real: NT_LILY },
    { id: 'nt-flamingo', name: "Flamingo", cap: 8, by: "John James Audubon", year: '1838', title: "American Flamingo", real: NT_FLAMINGO },
    { id: 'nt-anemones', name: "Sea Anemones", cap: 8, by: "Ernst Haeckel", year: '1904', title: "Actiniae", real: NT_ANEMONES },
  ],
};
