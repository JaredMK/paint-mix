// Paint Mix: the Dinosaurs room. Eight paintings by Charles R. Knight for the American Museum of Natural History and others,
// 1897 to 1919 (public domain; photographs from the Internet Archive and Wikimedia Commons), split into colours by
// tools/segment.py and tools/export.py. The shelf is a natural-history painter's: earths, Prussian blue and viridian.
import { DN_DIPLO } from './real-dn-diplo.js';
import { DN_TREX } from './real-dn-trex.js';
import { DN_STEGO } from './real-dn-stego.js';
import { DN_AGATH } from './real-dn-agath.js';
import { DN_SMILODON } from './real-dn-smilodon.js';
import { DN_ELASMO } from './real-dn-elasmo.js';
import { DN_BRONTO } from './real-dn-bronto.js';
import { DN_LAELAPS } from './real-dn-laelaps.js';

export const DINOS = {
  id: 'dinos', name: "Dinosaurs", long: "Dinosaurs", when: '1897 to 1919', who: "Charles R. Knight", noun: 'painting',
  cover: 'dn-trex', keys: ["w", "k", "o", "p", "T", "Z"], after: null,
  card: {
    say: "Painted with the scientists who dug up the bones. Knight worked out how each animal stood, then painted it alive.",
    pots: {"w": "White", "k": "Black", "o": "Yellow ochre", "p": "Prussian blue", "T": "Red ochre", "Z": "Viridian"},
    about: { T: "Red earth, the colour of iron in the ground." },
    foot: "Six pots. Mostly earth.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'dn-diplo', name: "Diplodocus", cap: 8, by: "Charles R. Knight", year: '1907', title: "Diplodocus", real: DN_DIPLO },
    { id: 'dn-trex', name: "T. rex", cap: 8, by: "Charles R. Knight", year: '1919', title: "Tyrannosaurus", real: DN_TREX },
    { id: 'dn-stego', name: "Stegosaurus", cap: 8, by: "Charles R. Knight", year: '1901', title: "Stegosaurus", real: DN_STEGO },
    { id: 'dn-agath', name: "Agathaumas", cap: 8, by: "Charles R. Knight", year: '1897', title: "Agathaumas", real: DN_AGATH },
    { id: 'dn-smilodon', name: "Smilodon", cap: 8, by: "Charles R. Knight", year: '1903', title: "Smilodon", real: DN_SMILODON },
    { id: 'dn-elasmo', name: "Elasmosaurus", cap: 8, by: "Charles R. Knight", year: '1897', title: "Elasmosaurus", real: DN_ELASMO },
    { id: 'dn-bronto', name: "Brontosaurus", cap: 8, by: "Charles R. Knight", year: '1897', title: "Brontosaurus", real: DN_BRONTO },
    { id: 'dn-laelaps', name: "Laelaps", cap: 8, by: "Charles R. Knight", year: '1897', title: "Leaping Laelaps", real: DN_LAELAPS },
  ],
};
