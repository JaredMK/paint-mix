// Paint Mix: the Space room. Eight pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { SP_EARTH } from './real-sp-earth.js';
import { SP_PILLARS } from './real-sp-pillars.js';
import { SP_CRAB } from './real-sp-crab.js';
import { SP_MYSTIC } from './real-sp-mystic.js';
import { SP_TWINJET } from './real-sp-twinjet.js';
import { SP_HELIX } from './real-sp-helix.js';
import { SP_SATURN } from './real-sp-saturn.js';
import { SP_MARBLE } from './real-sp-marble.js';

export const SPACE = {
  id: 'space', name: "Space", long: "Space photographs", when: '1968 to 2015', who: "NASA", noun: 'photograph',
  cover: 'sp-pillars', keys: ["k", "w", "I", "R", "D", "C"], after: null,
  card: {
    say: "Photos from space. In Hubble pictures each glowing gas gets its own colour. New on the shelf: <b>oxygen teal</b>, <b>sulphur red</b> and <b>star gold</b>.",
    pots: {"k": "Deep space", "w": "Starlight", "I": "Oxygen blue", "R": "Sulphur red", "D": "Star gold", "C": "Ultraviolet"},
    about: { I: "How Hubble pictures show glowing oxygen.", R: "How Hubble pictures show glowing sulphur.", D: "The glow of stars and dust.", k: "The dark between the stars.", w: "The brightest stars, burning white.", C: "Light our eyes can’t see, shown as violet." },
    foot: "Space is never quite black.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'sp-earth', name: "Earthrise", cap: 8, by: "William Anders, Apollo 8", year: '1968', title: "Earthrise", real: SP_EARTH },
    { id: 'sp-marble', name: "Blue Marble", cap: 8, by: "Apollo 17 crew", year: '1972', title: "The Blue Marble", real: SP_MARBLE },
    { id: 'sp-saturn', name: "Saturn", cap: 8, by: "NASA, JPL and Cassini", year: '2012', title: "Saturn and Titan", real: SP_SATURN },
    { id: 'sp-twinjet', name: "Twin Jet", cap: 8, by: "NASA, ESA and Hubble", year: '2015', title: "The Twin Jet Nebula", real: SP_TWINJET },
    { id: 'sp-helix', name: "Helix Nebula", cap: 8, by: "NASA, JPL and Spitzer", year: '2006', title: "The Helix Nebula", real: SP_HELIX },
    { id: 'sp-crab', name: "Crab Nebula", cap: 8, by: "NASA, ESA and Hubble", year: '2005', title: "The Crab Nebula", real: SP_CRAB },
    { id: 'sp-pillars', name: "Pillars of Creation", cap: 8, by: "NASA, ESA and Hubble", year: '2014', title: "Pillars of Creation", real: SP_PILLARS },
    { id: 'sp-mystic', name: "Mystic Mountain", cap: 8, by: "NASA, ESA and Hubble", year: '2010', title: "Mystic Mountain", real: SP_MYSTIC },
  ],
};
