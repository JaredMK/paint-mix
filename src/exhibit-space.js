// Paint Mix: the Space room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { SP_EARTH } from './real-sp-earth.js';
import { SP_PILLARS } from './real-sp-pillars.js';

export const SPACE = {
  id: 'space', name: "Space", long: "Space photographs", when: '1968 and 2014', who: "NASA", noun: 'photograph',
  cover: 'sp-pillars', keys: ["k", "w", "b", "Q", "S", "U"], after: null,
  card: {
    say: "Photos from space. In Hubble pictures each glowing gas gets its own colour. New on the shelf: <b>oxygen teal</b>, <b>sulphur red</b> and <b>star gold</b>.",
    pots: {"k": "Black", "w": "White", "b": "Blue", "Q": "Oxygen teal", "S": "Sulphur red", "U": "Star gold"},
    foot: "Space is never quite black.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'sp-earth', name: "Earthrise", cap: 7, by: "William Anders, Apollo 8", year: '1968', title: "Earthrise", real: SP_EARTH },
    { id: 'sp-pillars', name: "Pillars of Creation", cap: 7, by: "NASA, ESA and Hubble", year: '2014', title: "Pillars of Creation", real: SP_PILLARS },
  ],
};
