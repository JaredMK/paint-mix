// Paint Mix: the Ancient Egypt room. Eight pieces, each a different craft (a tomb wall, a papyrus, a coffin, a mask,
// faience, jewellery, a painted wooden model and a mummy portrait), each a public-domain photograph from the Metropolitan
// Museum of Art's open access collection (CC0), split into the colours to mix by tools/segment.py and tools/export.py.
// The shelf is the Egyptian painters' own: Egyptian blue, red and yellow ochre, carbon black, gypsum white.
import { EG_PECTORAL } from './real-eg-pectoral.js';
import { EG_NAUNY } from './real-eg-nauny.js';
import { EG_MENNA } from './real-eg-menna.js';
import { EG_BEARERS } from './real-eg-bearers.js';
import { EG_FAYUM } from './real-eg-fayum.js';
import { EG_HENETTAWY } from './real-eg-henettawy.js';
import { EG_HIPPO } from './real-eg-hippo.js';
import { EG_KHONSU } from './real-eg-khonsu.js';

export const EGYPT = {
  id: 'egypt', name: 'Ancient Egypt', long: 'Ancient Egypt', when: '1981 BC to 120 AD', who: 'Painters of the pharaohs', noun: 'piece',
  cover: 'eg-hippo', keys: ['I', 'T', 'o', 'k', 'w'], after: null,
  card: {
    say: 'Thousands of years old and the colour is still there. New on the shelf: <b>Egyptian blue</b> and <b>red ochre</b>.',
    pots: { I: 'Egyptian blue', T: 'Red ochre', o: 'Yellow ochre', k: 'Carbon black', w: 'Gypsum white' },
    about: { T: "Red earth. Egypt’s painters used it for skin." },
    foot: 'Five colours. That was the whole palette.',
  },
  // Fewest colours first.
  paintings: [
    { id: 'eg-pectoral', name: 'Pectoral', cap: 8, by: 'a royal goldsmith', year: 'c. 1887 BC', title: 'Pectoral of Sithathoryunet', real: EG_PECTORAL },
    { id: 'eg-nauny', name: 'Book of Dead', cap: 8, by: 'a Theban scribe', year: 'c. 1050 BC', title: 'Book of the Dead of Nauny', real: EG_NAUNY },
    { id: 'eg-menna', name: "Menna's Hunt", cap: 8, by: 'Nina de Garis Davies', year: '1924', title: 'Tomb of Menna, Hunting in the Marshes (copy)', real: EG_MENNA },
    { id: 'eg-bearers', name: 'Procession', cap: 8, by: 'a Theban carver', year: 'c. 1980 BC', title: 'Offering Bearers, Tomb of Meketre', real: EG_BEARERS },
    { id: 'eg-fayum', name: 'Woman in Red', cap: 8, by: 'a Fayum painter', year: 'c. 100 AD', title: 'Portrait of a Young Woman in Red', real: EG_FAYUM },
    { id: 'eg-henettawy', name: 'Henettawy', cap: 8, by: 'a Theban painter', year: 'c. 1000 BC', title: 'Inner Coffin of Henettawy', real: EG_HENETTAWY },
    { id: 'eg-hippo', name: 'Blue Hippo', cap: 8, by: 'a faience maker', year: 'c. 1950 BC', title: 'Hippopotamus ("William")', real: EG_HIPPO },
    { id: 'eg-khonsu', name: "Khonsu's Mask", cap: 8, by: 'a Theban painter', year: 'c. 1250 BC', title: 'Mummy Mask of Khonsu', real: EG_KHONSU },
  ],
};
