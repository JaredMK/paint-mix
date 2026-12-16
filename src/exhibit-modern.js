// Paint Mix: the Modern Art room. Two paintings from the years modern art began, each the painting itself (a
// public-domain photograph of it) split into the colours to mix by tools/segment.py and tools/export.py, as the woodblock
// prints are (src/exhibit-woodblock.js). Only work that is public domain worldwide: painters who died before 1955,
// pictures published before 1931. Seven pots: cadmium red, cadmium yellow, black, white, ultramarine, emerald and cobalt violet (src/mix.js).
import { MD_HORSES } from './real-md-horses.js';
import { MD_COMP8 } from './real-md-comp8.js';
import { MD_CANNONS } from './real-md-cannons.js';
import { MD_GREEN } from './real-md-green.js';
import { MD_MURNAU } from './real-md-murnau.js';
import { MD_POPLARS } from './real-md-poplars.js';
import { MD_TROIKA } from './real-md-troika.js';
import { MD_MILL } from './real-md-mill.js';

export const MODERN = {
  id: 'modern', name: 'Modern Art', long: 'Modern Art', when: '1909 to 1923', who: "Kandinsky and Franz Marc", noun: 'painting',
  cover: 'md-horses', keys: ['F', 'H', 'V', 'C', 'g', 'k', 'w'], after: null,
  card: {
    say: 'Colour stopped having to match the world. Blue horses, floating circles. New on the shelf: <b>cobalt violet</b>.',
    pots: { F: 'Cadmium red', H: 'Cadmium yellow', V: 'Ultramarine', C: 'Cobalt violet', g: 'Emerald', k: 'Black', w: 'White' },
    about: { H: "A strong, pure yellow from the 1910s." },
    foot: 'Pure colour, used loud.',
  },
  // Fewest colours first.
  paintings: [
    { id: 'md-comp8', name: 'Composition VIII', cap: 8, by: 'Wassily Kandinsky', year: '1923', title: 'Composition VIII', real: MD_COMP8 },
    { id: 'md-cannons', name: "Cannons", cap: 8, by: "Wassily Kandinsky", year: '1913', title: "Improvisation No. 30 (Cannons)", real: MD_CANNONS },
    { id: 'md-green', name: "Green Center", cap: 8, by: "Wassily Kandinsky", year: '1913', title: "Painting with Green Center", real: MD_GREEN },
    { id: 'md-troika', name: "Troika", cap: 8, by: "Wassily Kandinsky", year: '1911', title: "Painting with Troika", real: MD_TROIKA },
    { id: 'md-poplars', name: "Two Poplars", cap: 8, by: "Wassily Kandinsky", year: '1912', title: "Landscape with Two Poplars", real: MD_POPLARS },
    { id: 'md-horses', name: 'Blue Horses', cap: 8, by: 'Franz Marc', year: '1911', title: 'The Large Blue Horses', real: MD_HORSES },
    { id: 'md-mill', name: "Bewitched Mill", cap: 8, by: "Franz Marc", year: '1913', title: "The Bewitched Mill", real: MD_MILL },
    { id: 'md-murnau', name: "Murnau", cap: 8, by: "Wassily Kandinsky", year: '1909', title: "Houses at Murnau", real: MD_MURNAU },
  ],
};
