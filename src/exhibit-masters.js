// Perfect Palette: the Masterpieces exhibit. Famous paintings, all long in the public domain, each made from
// a photograph of the original.
// Its pots: the five basics and midnight blue, the deep dark the basics cannot mix (ochre, then malachite before Dec 2026).
import { MS_SCREAM, MS_POKER, MS_PEARL, MS_MONA, MS_WANDERER, MS_WHISTLER, MS_ARNOLFINI, MS_TEMERAIRE } from './catalog.js';

export const MASTERS = {
  id: 'masters', name: 'Masterpieces', long: 'Masterpieces', when: '1434 to 1903', who: 'Van Eyck, Leonardo and others', noun: 'painting',
  cover: 'ms-mona', keys: ['r', 'y', 'b', 'k', 'w', 'N'], after: null,
  card: {
    say: 'You’ve seen these before. The brushstrokes are theirs, the colors are up to you. New on the shelf: <b>midnight blue</b>, a blue so dark it’s nearly black.',
    pots: { r: 'Red', y: 'Yellow', b: 'Blue', k: 'Black', w: 'White', N: 'Midnight blue' },
    foot: 'Midnight blue makes the deep old shadows.',
  },
  paintings: [
    { id: 'ms-wanderer', name: 'Sea of Fog', cap: 8, title: 'Wanderer above the Sea of Fog', by: 'Caspar David Friedrich', year: 'about 1818', real: MS_WANDERER },
    { id: 'ms-whistler', name: "Whistler's Mother", cap: 8, title: 'Arrangement in Grey and Black No. 1', by: 'James McNeill Whistler', year: '1871', real: MS_WHISTLER },
    { id: 'ms-scream', name: 'The Scream', cap: 8, title: 'The Scream', by: 'Edvard Munch', year: '1893', real: MS_SCREAM },
    { id: 'ms-pearl', name: 'Pearl Earring', cap: 8, title: 'Girl with a Pearl Earring', by: 'Johannes Vermeer', year: 'about 1665', real: MS_PEARL },
    { id: 'ms-mona', name: 'Mona Lisa', cap: 8, title: 'Mona Lisa', by: 'Leonardo da Vinci', year: 'about 1503', real: MS_MONA },
    { id: 'ms-arnolfini', name: 'Arnolfini', cap: 8, title: 'The Arnolfini Portrait', by: 'Jan van Eyck', year: '1434', real: MS_ARNOLFINI },
    { id: 'ms-poker', name: 'Poker Dogs', cap: 8, title: 'A Friend in Need', by: 'Cassius Marcellus Coolidge', year: '1903', real: MS_POKER },
    { id: 'ms-temeraire', name: 'Temeraire', cap: 8, title: 'The Fighting Temeraire', by: 'J. M. W. Turner', year: '1839', real: MS_TEMERAIRE },
  ],
};
