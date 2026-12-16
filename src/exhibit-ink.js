// Paint Mix: the Ink & Silver room. Ten pictures, each the picture itself (a public-domain photograph of it) split into the
// colours to mix by tools/segment.py and tools/export.py, as the woodblock prints are (src/exhibit-woodblock.js).
import { IN_RHINO } from './real-in-rhino.js';
import { IN_TETONS } from './real-in-tetons.js';
import { IN_TREES } from './real-in-trees.js';
import { IN_MELEN } from './real-in-melen.js';
import { IN_KNIGHT } from './real-in-knight.js';
import { IN_WAVE } from './real-in-wave.js';
import { IN_CHELLY } from './real-in-chelly.js';
import { IN_CAPITAN } from './real-in-capitan.js';
import { IN_VITRUV } from './real-in-vitruv.js';
import { IN_RECLUSION } from './real-in-reclusion.js';

export const INK = {
  id: 'ink', name: "Ink & Silver", long: "Ink and silver", when: 'about 1370 to 1942', who: "Leonardo, Dürer and others", noun: 'picture',
  cover: 'in-tetons', keys: ["k", "e", "v", "O", "w"], after: null,
  card: {
    say: "Old prints, drawings and early photographs. Black ink on paper, with a little red, green and silver.",
    pots: {"k": "Black ink", "e": "Paper", "v": "Red ink", "O": "Olive tint", "w": "White"},
    about: { v: "A little red, for a stamp, a title or a sunset.", O: "A grey-green tint, for a hint of colour.", w: "For silver greys and the shine of an old photograph." },
    foot: "Every grey here is ink and paper in a different mix.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'in-reclusion', name: "Reclusion", cap: 8, by: "Wang Meng", year: 'about 1370', title: "Fishing in Reclusion at Cha-hsi", real: IN_RECLUSION },
    { id: 'in-capitan', name: "El Capitan", cap: 8, by: "Carleton Watkins", year: '1865–66', title: "El Capitan, Yosemite", real: IN_CAPITAN },
    { id: 'in-chelly', name: "Canyon", cap: 8, by: "Timothy O'Sullivan", year: '1873', title: "Head of Cañon de Chelle", real: IN_CHELLY },
    { id: 'in-trees', name: "Three Trees", cap: 8, by: "Rembrandt", year: '1643', title: "The Three Trees", real: IN_TREES },
    { id: 'in-melen', name: "Melencolia", cap: 8, by: "Albrecht Dürer", year: '1514', title: "Melencolia I", real: IN_MELEN },
    { id: 'in-vitruv', name: "Vitruvian Man", cap: 8, by: "Leonardo da Vinci", year: 'about 1490', title: "Vitruvian Man", real: IN_VITRUV },
    { id: 'in-knight', name: "The Knight", cap: 8, by: "Albrecht Dürer", year: '1513', title: "Knight, Death and the Devil", real: IN_KNIGHT },
    { id: 'in-wave', name: "Great Wave", cap: 8, by: "Gustave Le Gray", year: '1857', title: "The Great Wave, Sète", real: IN_WAVE },
    { id: 'in-tetons', name: "The Tetons", cap: 8, by: "Ansel Adams", year: '1942', title: "The Tetons and the Snake River", real: IN_TETONS },
    { id: 'in-rhino', name: "Rhinoceros", cap: 8, by: "Albrecht Dürer", year: '1515', title: "Rhinoceros", real: IN_RHINO },
  ],
};
