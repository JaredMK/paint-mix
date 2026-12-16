// Paint Mix: the Storybook room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { SB_OZ } from './real-sb-oz.js';
import { SB_PETER } from './real-sb-peter.js';
import { SB_BENJAMIN } from './real-sb-benjamin.js';
import { SB_NUTKIN } from './real-sb-nutkin.js';
import { SB_JEMIMA } from './real-sb-jemima.js';
import { SB_SCARECROW } from './real-sb-scarecrow.js';
import { SB_LANDS } from './real-sb-lands.js';
import { SB_READER } from './real-sb-reader.js';

export const STORYBOOK = {
  id: 'storybook', name: "Storybook", long: "Storybook pictures", when: '1900 to 1908', who: "Potter, Denslow and Smith", noun: 'picture',
  cover: 'sb-peter', keys: ["e", "H", "M", "p", "k"], after: null,
  card: {
    say: "Pen lines filled with a small box of watercolours. New on the shelf: <b>gamboge</b>, a yellow made from tree resin.",
    pots: {"e": "Paper", "H": "Gamboge", "M": "Carmine", "p": "Prussian blue", "k": "Black ink"},
    about: { H: "A bright yellow resin from a tree." },
    foot: "Watercolour is thin. Lots of paper, a little paint.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'sb-nutkin', name: "Nutkin", cap: 8, by: "Beatrix Potter", year: '1903', title: "The Tale of Squirrel Nutkin", real: SB_NUTKIN },
    { id: 'sb-reader', name: "Picture-Books", cap: 8, by: "Jessie Willcox Smith", year: '1905', title: "A Child's Garden of Verses", real: SB_READER },
    { id: 'sb-benjamin', name: "Benjamin Bunny", cap: 8, by: "Beatrix Potter", year: '1904', title: "The Tale of Benjamin Bunny", real: SB_BENJAMIN },
    { id: 'sb-scarecrow', name: "The Scarecrow", cap: 8, by: "W. W. Denslow", year: '1900', title: "The Wonderful Wizard of Oz", real: SB_SCARECROW },
    { id: 'sb-oz', name: "The Cowardly Lion", cap: 8, by: "W. W. Denslow", year: '1900', title: "The Wonderful Wizard of Oz", real: SB_OZ },
    { id: 'sb-jemima', name: "Jemima", cap: 8, by: "Beatrix Potter", year: '1908', title: "The Tale of Jemima Puddle-Duck", real: SB_JEMIMA },
    { id: 'sb-peter', name: "Peter Rabbit", cap: 8, by: "Beatrix Potter", year: '1902', title: "The Tale of Peter Rabbit", real: SB_PETER },
    { id: 'sb-lands', name: "Foreign Lands", cap: 8, by: "Jessie Willcox Smith", year: '1905', title: "A Child's Garden of Verses", real: SB_LANDS },
  ],
};
