// Paint Mix: the first exhibit, Japanese woodblock prints. Six famous prints by Hokusai and Hiroshige (1830s to 1850s,
// long in the public domain), each the print itself: a museum's photograph of an impression (the Art Institute of
// Chicago's, released as public domain, CC0) split into the colours to mix by tools/segment.py and tools/export.py, as
// the Masterpieces are (src/exhibit-masters.js). The wide prints are 200 by 132, the tall ones 150 by 222: no print is cropped.
// The exhibit has its own six pots: the printers' colours (src/mix.js). Every colour is a recipe of those six, no
// bigger than its print's bowl, so each can be mixed exactly, and a print mixed exactly is the print as it hangs.
import { UK_WAVE } from './real-uk-wave.js';
import { UK_SNOW } from './real-uk-snow.js';
import { UK_RAIN } from './real-uk-rain.js';
import { UK_PLUM } from './real-uk-plum.js';
import { UK_FIRE } from './real-uk-fire.js';
import { UK_FUJI } from './real-uk-fuji.js';

// Fewest colours first.
const PRINTS = [
  { id: 'uk-wave', name: 'Great Wave', cap: 6, by: 'Hokusai', year: 'c. 1831', title: 'Under the Wave off Kanagawa', real: UK_WAVE },
  { id: 'uk-snow', name: 'Night Snow', cap: 6, by: 'Hiroshige', year: 'c. 1833', title: 'Evening Snow at Kanbara', real: UK_SNOW },
  { id: 'uk-rain', name: 'Sudden Shower', cap: 6, by: 'Hiroshige', year: '1857', title: 'Sudden Shower over Shin-Ohashi Bridge', real: UK_RAIN },
  { id: 'uk-plum', name: 'Plum Garden', cap: 6, by: 'Hiroshige', year: '1857', title: 'Plum Garden at Kameido', real: UK_PLUM },
  { id: 'uk-fire', name: 'Fireworks', cap: 7, by: 'Hiroshige', year: '1858', title: 'Fireworks at Ryogoku', real: UK_FIRE },
  { id: 'uk-fuji', name: 'Red Fuji', cap: 6, by: 'Hokusai', year: 'c. 1831', title: 'Fine Wind, Clear Morning', real: UK_FUJI },
];

export const WOODBLOCK = {
  id: 'ukiyoe', name: 'Woodblock prints', long: 'Japanese woodblock prints', when: 'Japan, 1830s to 1850s', who: 'Hokusai and Hiroshige',
  noun: 'print', cover: 'uk-wave',
  // The pots, in their order: the two reds (bengara, then the beni rose), yellow, the two blues, and cream where white
  // would be. There is no black pot: indigo is the dark here, as it was for the printers (it would only repeat it).
  keys: ['v', 'n', 'y', 'p', 'i', 'e'],
  // The card that opens the exhibit: what to say, and a word under each pot.
  card: {
    say: 'Every colour in these prints had its own carved block. In the 1830s a new blue arrived from Europe, <b>Prussian blue</b>, and Hokusai’s Great Wave made it famous. The reds are older: <b>bengara</b>, an iron red, and <b>beni</b>, pressed from safflowers.',
    pots: { v: 'Bengara red', n: 'Beni rose', y: 'Yellow', p: 'Prussian blue', i: 'Indigo', e: 'Cream paper' },
    foot: 'No white or black here. The paper is your white and indigo is your dark.',
  },
  paintings: PRINTS,
};
