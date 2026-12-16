// Paint Mix: the Impressionists room. Eight paintings from the 1870s to 1906, each the painting itself: the Art Institute
// of Chicago's photograph (released as public domain, CC0) split into the colours to mix by tools/segment.py and
// tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js). Each keeps its own shape: none is cropped
// (the Grande Jatte loses only its painted border). Seven pots of their own: no black, no ochre; midnight blue is the dark (src/mix.js).
import { IM_WHEAT } from './real-im-wheat.js';
import { IM_LILIES } from './real-im-lilies.js';
import { IM_PARIS } from './real-im-paris.js';
import { IM_JATTE } from './real-im-jatte.js';
import { IM_BEDROOM } from './real-im-bedroom.js';
import { IM_SISTERS } from './real-im-sisters.js';
import { IM_SUNRISE } from './real-im-sunrise.js';
import { IM_DANCE } from './real-im-dance.js';

export const IMPRESS = {
  id: 'impress', name: 'Impressionists', long: 'The Impressionists', when: '1872 to 1906', who: 'Monet, Degas, Renoir and others', noun: 'painting',
  cover: 'im-lilies', keys: ['w', 'H', 'R', 'N', 'C', 'I', 'Z'], after: null,
  card: {
    say: 'They painted outdoors, fast, in clean bright colour. Shadows are blue here, never brown. New on the shelf: <b>chrome yellow</b>, <b>cerulean</b> and <b>viridian</b>.',
    pots: { w: 'Lead white', H: 'Chrome yellow', R: 'Vermilion', N: "Blue black", C: 'Cobalt violet', I: 'Cerulean', Z: 'Viridian' },
    about: { I: "A soft sky blue.", N: "A black with blue in it, from burnt vine twigs. The darkest they kept." },
    foot: 'Their greys are never just black and white.',
  },
  // Fewest colours first.
  paintings: [
    { id: 'im-wheat', name: 'Stacks of Wheat', cap: 8, by: 'Claude Monet', year: '1890–91', title: 'Stacks of Wheat (End of Day, Autumn)', real: IM_WHEAT },
    { id: 'im-lilies', name: 'Water Lilies', cap: 8, by: 'Claude Monet', year: '1906', title: 'Water Lilies', real: IM_LILIES },
    { id: 'im-paris', name: 'Rainy Day', cap: 8, by: 'Gustave Caillebotte', year: '1877', title: 'Paris Street; Rainy Day', real: IM_PARIS },
    { id: 'im-sunrise', name: 'Sunrise', cap: 8, by: 'Claude Monet', year: '1872', title: 'Impression, Sunrise', real: IM_SUNRISE },
    { id: 'im-jatte', name: 'La Grande Jatte', cap: 8, by: 'Georges Seurat', year: '1884–86', title: 'A Sunday on La Grande Jatte', real: IM_JATTE },
    { id: 'im-bedroom', name: 'The Bedroom', cap: 8, by: 'Vincent van Gogh', year: '1889', title: 'The Bedroom', real: IM_BEDROOM },
    { id: 'im-dance', name: 'The Dance Class', cap: 8, by: 'Edgar Degas', year: '1874', title: 'The Dance Class', real: IM_DANCE },
    { id: 'im-sisters', name: 'Two Sisters', cap: 8, by: 'Pierre-Auguste Renoir', year: '1881', title: 'Two Sisters (On the Terrace)', real: IM_SISTERS },
  ],
};
