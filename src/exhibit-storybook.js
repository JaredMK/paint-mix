// Paint Mix: the Storybook room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { SB_OZ } from './real-sb-oz.js';
import { SB_PETER } from './real-sb-peter.js';

export const STORYBOOK = {
  id: 'storybook', name: "Storybook", long: "Storybook pictures", when: '1900 to 1902', who: "Denslow and Beatrix Potter", noun: 'picture',
  cover: 'sb-peter', keys: ["e", "X", "M", "p", "k"], after: null,
  card: {
    say: "Pen lines filled with a small box of watercolours. New on the shelf: <b>gamboge</b>, a yellow made from tree resin.",
    pots: {"e": "Paper", "X": "Gamboge", "M": "Carmine", "p": "Prussian blue", "k": "Black ink"},
    foot: "Watercolour is thin. Lots of paper, a little paint.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'sb-oz', name: "The Cowardly Lion", cap: 7, by: "W. W. Denslow", year: '1900', title: "The Wonderful Wizard of Oz", real: SB_OZ },
    { id: 'sb-peter', name: "Peter Rabbit", cap: 7, by: "Beatrix Potter", year: '1902', title: "The Tale of Peter Rabbit", real: SB_PETER },
  ],
};
