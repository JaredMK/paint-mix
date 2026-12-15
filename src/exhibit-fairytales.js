// Paint Mix: the Fairy tales room. Edmund Dulac's plates for Hans Andersen's stories (London, 1911) and Ivan Bilibin's for
// Russian folk tales (St Petersburg, 1899 to 1902), public domain (photographs from the Internet Archive and WikiArt),
// split into colours by tools/segment.py and tools/export.py.
import { FT_SNOWQ } from './real-ft-snowq.js';
import { FT_PEA } from './real-ft-pea.js';
import { FT_OLDWOMAN } from './real-ft-oldwoman.js';
import { FT_GERDA } from './real-ft-gerda.js';
import { FT_NIGHTINGALE } from './real-ft-nightingale.js';
import { FT_FIREBIRD } from './real-ft-firebird.js';
import { FT_FROG } from './real-ft-frog.js';
import { FT_REDRIDER } from './real-ft-redrider.js';

export const FAIRYTALES = {
  id: 'fairytales', name: "Fairy tales", long: "Fairy tales", when: '1899 to 1911', who: "Edmund Dulac and Ivan Bilibin", noun: 'picture',
  cover: 'ft-firebird', keys: ["w", "k", "D", "T", "V", "C"], after: null,
  card: {
    say: "Painted for fairy-tale books in London and St Petersburg. Gold for the crowns, violet for the magic.",
    pots: {"w": "Chinese white", "k": "Indian ink", "D": "Shell gold", "T": "Burnt sienna", "V": "Ultramarine", "C": "Cobalt violet"},
    about: { w: "A watercolour white, made from zinc.", k: "Black ink for the pen lines.", D: "Real gold ground fine, painted on like watercolour." },
    foot: "Six pots. One of them is gold.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'ft-snowq', name: "Snow Queen", cap: 8, by: "Edmund Dulac", year: '1911', title: "The Snow Queen", real: FT_SNOWQ },
    { id: 'ft-pea', name: "Princess & Pea", cap: 8, by: "Edmund Dulac", year: '1911', title: "The Princess and the Pea", real: FT_PEA },
    { id: 'ft-oldwoman', name: "Old Woman", cap: 8, by: "Edmund Dulac", year: '1911', title: "Gerda and the Old Woman", real: FT_OLDWOMAN },
    { id: 'ft-gerda', name: "Gerda", cap: 8, by: "Edmund Dulac", year: '1911', title: "Gerda and the Reindeer", real: FT_GERDA },
    { id: 'ft-nightingale', name: "Nightingale", cap: 8, by: "Edmund Dulac", year: '1911', title: "The Nightingale", real: FT_NIGHTINGALE },
    { id: 'ft-firebird', name: "Firebird", cap: 8, by: "Ivan Bilibin", year: '1899', title: "Prince Ivan and the Firebird", real: FT_FIREBIRD },
    { id: 'ft-frog', name: "Frog Princess", cap: 8, by: "Ivan Bilibin", year: '1899', title: "The Frog Princess", real: FT_FROG },
    { id: 'ft-redrider', name: "Red Rider", cap: 8, by: "Ivan Bilibin", year: '1899', title: "The Red Rider", real: FT_REDRIDER },
  ],
};
