// Paint Mix: the Christmas and winter room. Skating, snow and Christmas at home, c. 1608 to 1896 (public domain; photographs
// from the Metropolitan Museum of Art's open access, the Rijksmuseum, WikiArt and Wikimedia Commons), split into colours by
// tools/segment.py and tools/export.py.
import { WN_JOHANSEN } from './real-wn-johansen.js';
import { WN_MORNING } from './real-wn-morning.js';
import { WN_CENTRAL } from './real-wn-central.js';
import { WN_AVERCAMP } from './real-wn-avercamp.js';
import { WN_MAGPIE } from './real-wn-magpie.js';
import { WN_LARSSON } from './real-wn-larsson.js';
import { WN_HOMESTEAD } from './real-wn-homestead.js';
import { WN_LARSSON2 } from './real-wn-larsson2.js';

export const WINTER = {
  id: 'winter', name: "Winter", long: "Christmas and winter", when: 'c. 1608 to 1896', who: "Avercamp to Carl Larsson", noun: 'painting',
  cover: 'wn-central', keys: ["w", "k", "p", "R", "M", "o"], after: null,
  card: {
    say: "Snow, skates and Christmas at home. Red and green for the holidays, and lots of white.",
    pots: {"w": "White", "k": "Black", "p": "Prussian blue", "R": "Vermilion", "M": "Carmine", "Z": "Viridian", "o": "Yellow ochre"},
    foot: "Seven pots. Save your white.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'wn-johansen', name: "Christmas", cap: 8, by: "Viggo Johansen", year: '1891', title: "Merry Christmas", real: WN_JOHANSEN },
    { id: 'wn-morning', name: "Winter Morning", cap: 8, by: "Currier & Ives", year: '1873', title: "Winter Morning in the Country", real: WN_MORNING },
    { id: 'wn-central', name: "Central Park", cap: 8, by: "Currier & Ives", year: '1868–94', title: "Central Park in Winter", real: WN_CENTRAL },
    { id: 'wn-avercamp', name: "Ice Skaters", cap: 8, by: "Hendrick Avercamp", year: 'c. 1608', title: "Winter Landscape with Ice Skaters", real: WN_AVERCAMP },
    { id: 'wn-magpie', name: "The Magpie", cap: 8, by: "Claude Monet", year: '1868–69', title: "The Magpie", real: WN_MAGPIE },
    { id: 'wn-larsson', name: "Christmas Eve", cap: 8, by: "Carl Larsson", year: '1892', title: "The Day Before Christmas", real: WN_LARSSON },
    { id: 'wn-homestead', name: "Homestead", cap: 8, by: "Currier & Ives", year: '1868', title: "American Homestead Winter", real: WN_HOMESTEAD },
    { id: 'wn-larsson2', name: "New Year", cap: 8, by: "Carl Larsson", year: '1896', title: "Between Christmas and New Year", real: WN_LARSSON2 },
  ],
};
