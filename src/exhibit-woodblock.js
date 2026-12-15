// Paint Mix: the first exhibit, Japanese woodblock prints. Twelve famous prints by Hokusai and Hiroshige (1830s to 1850s,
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
import { UK_KAJI } from './real-uk-kaji.js';
import { UK_EJIRI } from './real-uk-ejiri.js';
import { UK_AMIDA } from './real-uk-amida.js';
import { UK_MAPLE } from './real-uk-maple.js';
import { UK_CAT } from './real-uk-cat.js';
import { UK_STORM } from './real-uk-storm.js';
import { UK_GLORIES } from './real-uk-glories.js';

// The first six, fewest colours first, then the six added after them, the same way (a room already painted keeps its order).
const PRINTS = [
  { id: 'uk-wave', name: 'Great Wave', cap: 8, by: 'Hokusai', year: 'c. 1831', title: 'Under the Wave off Kanagawa', real: UK_WAVE },
  { id: 'uk-snow', name: 'Night Snow', cap: 8, by: 'Hiroshige', year: 'c. 1833', title: 'Evening Snow at Kanbara', real: UK_SNOW },
  { id: 'uk-rain', name: 'Sudden Shower', cap: 8, by: 'Hiroshige', year: '1857', title: 'Sudden Shower over Shin-Ohashi Bridge', real: UK_RAIN },
  { id: 'uk-plum', name: 'Plum Garden', cap: 8, by: 'Hiroshige', year: '1857', title: 'Plum Garden at Kameido', real: UK_PLUM },
  { id: 'uk-fire', name: 'Fireworks', cap: 8, by: 'Hiroshige', year: '1858', title: 'Fireworks at Ryogoku', real: UK_FIRE },
  { id: 'uk-fuji', name: 'Red Fuji', cap: 8, by: 'Hokusai', year: 'c. 1831', title: 'Fine Wind, Clear Morning', real: UK_FUJI },
  { id: 'uk-kaji', name: 'The Fisherman', cap: 8, by: 'Hokusai', year: 'c. 1831', title: 'Kajikazawa in Kai Province', real: UK_KAJI },
  { id: 'uk-ejiri', name: 'Gust of Wind', cap: 8, by: 'Hokusai', year: 'c. 1831', title: 'Ejiri in Suruga Province', real: UK_EJIRI },
  { id: 'uk-amida', name: 'Amida Falls', cap: 8, by: 'Hokusai', year: 'c. 1833', title: 'Amida Falls in the Far Reaches of the Kisokaido', real: UK_AMIDA },
  { id: 'uk-maple', name: 'Maple Leaves', cap: 8, by: 'Hiroshige', year: '1857', title: 'Maple Trees at Mama', real: UK_MAPLE },
  { id: 'uk-cat', name: 'Window Cat', cap: 8, by: 'Hiroshige', year: '1857', title: 'Asakusa Rice Fields and Torinomachi Festival', real: UK_CAT },
  { id: 'uk-storm', name: 'Stormy Fuji', cap: 8, by: 'Hokusai', year: 'c. 1831', title: 'Shower Below the Summit', real: UK_STORM },
  { id: 'uk-glories', name: 'Morning Glory', cap: 8, by: 'Katsushika Ōi', year: 'c. 1820', title: 'Woman with Morning Glories', real: UK_GLORIES },
];

export const WOODBLOCK = {
  id: 'ukiyoe', name: 'Woodblock prints', long: 'Japanese woodblock prints', when: 'Japan, 1820 to 1850s', who: 'Hokusai, Hiroshige, Ōi',
  noun: 'print', cover: 'uk-wave',
  // The pots, in their order: the two reds (bengara, then the beni rose), yellow, the two blues, and cream where white
  // would be. There is no black pot: indigo is the dark here, as it was for the printers (it would only repeat it).
  keys: ['v', 'n', 'y', 'p', 'i', 'e'],
  // The card that opens the exhibit: what to say, and a word under each pot.
  card: {
    say: 'Every colour in these prints had its own carved block. In the 1830s a new blue arrived from Europe, <b>Prussian blue</b>, and Hokusai’s Great Wave made it famous. The reds are older: <b>bengara</b>, an iron red, and <b>beni</b>, pressed from safflowers.',
    pots: { v: 'Bengara red', n: 'Beni rose', y: "Orpiment", p: 'Prussian blue', i: 'Indigo', e: 'Cream paper' },
    about: { y: "A yellow mineral the printers called sekiō." },
    foot: 'No white or black here. The paper is your white and indigo is your dark.',
  },
  paintings: PRINTS,
};
