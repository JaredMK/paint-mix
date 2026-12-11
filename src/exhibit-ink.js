// Paint Mix: the Ink & Silver room. Two pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { IN_RHINO } from './real-in-rhino.js';
import { IN_TETONS } from './real-in-tetons.js';

export const INK = {
  id: 'ink', name: "Ink & Silver", long: "Ink and silver", when: '1515 and 1942', who: "Dürer and Ansel Adams", noun: 'picture',
  cover: 'in-tetons', keys: ["k", "w", "e"], after: null,
  card: {
    say: "A woodcut and a photograph. Black, white and the paper between.",
    pots: {"k": "Black ink", "w": "White", "e": "Paper"},
    foot: "Every grey here is black and white in a different mix.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'in-rhino', name: "Rhinoceros", cap: 7, by: "Albrecht Dürer", year: '1515', title: "Rhinoceros", real: IN_RHINO },
    { id: 'in-tetons', name: "The Tetons", cap: 7, by: "Ansel Adams", year: '1942', title: "The Tetons and the Snake River", real: IN_TETONS },
  ],
};
