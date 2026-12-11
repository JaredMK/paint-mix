// Paint Mix: the Modern Art room. Two paintings from the years modern art began, each the painting itself (a
// public-domain photograph of it) split into the colours to mix by tools/segment.py and tools/export.py, as the woodblock
// prints are (src/exhibit-woodblock.js). Only work that is public domain worldwide: painters who died before 1955,
// pictures published before 1931. Seven pots: red, yellow, black, white, ultramarine, emerald and cobalt violet (src/mix.js).
import { MD_HORSES } from './real-md-horses.js';
import { MD_COMP8 } from './real-md-comp8.js';

export const MODERN = {
  id: 'modern', name: 'Modern Art', long: 'Modern Art', when: '1911 to 1923', who: 'Franz Marc and Kandinsky', noun: 'painting',
  cover: 'md-horses', keys: ['r', 'y', 'V', 'C', 'g', 'k', 'w'], after: null,
  card: {
    say: 'Colour stopped having to match the world. Blue horses, floating circles. New on the shelf: <b>cobalt violet</b>.',
    pots: { r: 'Red', y: 'Yellow', V: 'Ultramarine', C: 'Cobalt violet', g: 'Emerald', k: 'Black', w: 'White' },
    foot: 'Pure colour, used loud.',
  },
  // Fewest colours first.
  paintings: [
    { id: 'md-horses', name: 'Blue Horses', cap: 7, by: 'Franz Marc', year: '1911', title: 'The Large Blue Horses', real: MD_HORSES },
    { id: 'md-comp8', name: 'Composition VIII', cap: 7, by: 'Wassily Kandinsky', year: '1923', title: 'Composition VIII', real: MD_COMP8 },
  ],
};
