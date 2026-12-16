// Paint Mix: the Renaissance room. Eight paintings from Florence, Bruges, Nuremberg, London and Antwerp, 1434 to 1565, each a
// public-domain photograph (National Gallery of Art, Washington, open access CC0; the National Gallery, London; Wikimedia
// Commons and the Web Gallery of Art) split into the colours to mix by tools/segment.py and tools/export.py.
// The shelf is the period's own: ultramarine, vermilion, lead-tin yellow, verdigris, bone black and lead white.
import { RN_GINEVRA } from './real-rn-ginevra.js';
import { RN_ERMINE } from './real-rn-ermine.js';
import { RN_ANNUNC } from './real-rn-annunc.js';
import { RN_AMBASSADORS } from './real-rn-ambassadors.js';
import { RN_SANROMANO } from './real-rn-sanromano.js';
import { RN_HARE } from './real-rn-hare.js';
import { RN_HUNTERS } from './real-rn-hunters.js';
import { RN_GIULIANO } from './real-rn-giuliano.js';

export const RENAISSANCE = {
  id: 'renaissance', name: 'Renaissance', long: 'The Renaissance', when: '1434 to 1565', who: 'Van Eyck to Bruegel', noun: 'painting',
  cover: 'rn-ermine', keys: ['V', 'R', 'L', 'g', 'k', 'w'], after: null,
  card: {
    say: 'Every colour ground by hand from stone, metal and earth. New on the shelf: <b>verdigris</b>, a green made from copper.',
    pots: { V: 'Ultramarine', R: 'Vermilion', L: 'Lead-tin yellow', g: 'Verdigris', k: 'Bone black', w: 'Lead white' },
    about: { g: "A blue-green scraped off copper left over vinegar." },
    foot: 'Six pots. Every one made by hand.',
  },
  // Fewest colours first.
  paintings: [
    { id: 'rn-ambassadors', name: 'Ambassadors', cap: 8, by: 'Hans Holbein the Younger', year: '1533', title: 'The Ambassadors', real: RN_AMBASSADORS },
    { id: 'rn-hare', name: 'Young Hare', cap: 8, by: 'Albrecht Dürer', year: '1502', title: 'Young Hare', real: RN_HARE },
    { id: 'rn-sanromano', name: 'San Romano', cap: 8, by: 'Paolo Uccello', year: 'c. 1438–40', title: 'The Battle of San Romano', real: RN_SANROMANO },
    { id: 'rn-giuliano', name: 'Giuliano', cap: 8, by: 'Sandro Botticelli', year: 'c. 1478–80', title: "Giuliano de' Medici", real: RN_GIULIANO },
    { id: 'rn-annunc', name: 'Annunciation', cap: 8, by: 'Jan van Eyck', year: 'c. 1434–36', title: 'The Annunciation', real: RN_ANNUNC },
    { id: 'rn-hunters', name: 'Hunters in Snow', cap: 8, by: 'Pieter Bruegel the Elder', year: '1565', title: 'Hunters in the Snow', real: RN_HUNTERS },
    { id: 'rn-ermine', name: 'Lady with Ermine', cap: 8, by: 'Leonardo da Vinci', year: 'c. 1489–91', title: 'Lady with an Ermine', real: RN_ERMINE },
    { id: 'rn-ginevra', name: 'Ginevra', cap: 8, by: 'Leonardo da Vinci', year: 'c. 1474–78', title: "Ginevra de' Benci", real: RN_GINEVRA },
  ],
};
