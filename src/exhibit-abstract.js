// Paint Mix: the Abstract Art room. Eight of the best-known abstract paintings, each the painting itself (a
// public-domain photograph of it) split into the colours to mix by tools/segment.py and tools/export.py, as the woodblock
// prints are (src/exhibit-woodblock.js). Only work that is public domain worldwide: painters who died before 1955,
// pictures published before 1931. Seven pots, the modern primaries of the time: cadmium red, cadmium yellow, cobalt blue,
// cobalt violet, burnt sienna, black and white (src/mix.js).
import { AB_SQUARE } from './real-ab-square.js';
import { AB_MONDRIAN } from './real-ab-mondrian.js';
import { AB_AIRPLANE } from './real-ab-airplane.js';
import { AB_CIRCLES } from './real-ab-circles.js';
import { AB_POPOVA } from './real-ab-popova.js';
import { AB_SUNMOON } from './real-ab-sunmoon.js';
import { AB_CASTLE } from './real-ab-castle.js';
import { AB_COMP7 } from './real-ab-comp7.js';

export const ABSTRACT = {
  id: 'abstract', name: 'Abstract Art', long: 'Abstract Art', when: '1913 to 1930', who: 'Kandinsky, Mondrian, Malevich', noun: 'painting',
  cover: 'ab-mondrian', keys: ['F', 'H', 'B', 'C', 'T', 'k', 'w'], after: null,
  card: {
    say: 'No people, no places. Just shape and colour. New on the shelf: <b>cadmium red</b>, <b>cadmium yellow</b> and <b>cobalt blue</b>.',
    pots: { F: 'Cadmium red', H: 'Cadmium yellow', B: 'Cobalt blue', C: 'Cobalt violet', T: 'Burnt sienna', k: 'Black', w: 'White' },
    about: { H: "A strong, pure yellow from the 1910s." },
    foot: 'Flat, bright and straight from the tube.',
  },
  // Fewest colours first.
  paintings: [
    { id: 'ab-square', name: 'Black Square', cap: 8, by: 'Kazimir Malevich', year: '1915', title: 'Black Square', real: AB_SQUARE },
    { id: 'ab-mondrian', name: 'Composition II', cap: 8, by: 'Piet Mondrian', year: '1930', title: 'Composition II in Red, Blue and Yellow', real: AB_MONDRIAN },
    { id: 'ab-airplane', name: 'Airplane Flying', cap: 8, by: 'Kazimir Malevich', year: '1915', title: 'Suprematist Composition: Airplane Flying', real: AB_AIRPLANE },
    { id: 'ab-circles', name: 'Several Circles', cap: 8, by: 'Wassily Kandinsky', year: '1926', title: 'Several Circles', real: AB_CIRCLES },
    { id: 'ab-popova', name: 'Architectonic', cap: 8, by: 'Lyubov Popova', year: '1918', title: 'Painterly Architectonic', real: AB_POPOVA },
    { id: 'ab-sunmoon', name: 'Sun and Moon', cap: 8, by: 'Robert Delaunay', year: '1913', title: 'Simultaneous Contrasts: Sun and Moon', real: AB_SUNMOON },
    { id: 'ab-castle', name: 'Castle and Sun', cap: 8, by: 'Paul Klee', year: '1928', title: 'Castle and Sun', real: AB_CASTLE },
    { id: 'ab-comp7', name: 'Composition VII', cap: 8, by: 'Wassily Kandinsky', year: '1913', title: 'Composition VII', real: AB_COMP7 },
  ],
};
