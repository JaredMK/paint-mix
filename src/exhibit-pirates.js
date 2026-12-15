// Paint Mix: the Pirates room. Eight book and magazine paintings by Howard Pyle and his student N. C. Wyeth, 1900 to 1911
// (public domain; photographs from WikiArt and Wikimedia Commons), split into colours by tools/segment.py and tools/export.py.
import { PR_MAROONED } from './real-pr-marooned.js';
import { PR_SILVER } from './real-pr-silver.js';
import { PR_BONES } from './real-pr-bones.js';
import { PR_TREASURE } from './real-pr-treasure.js';
import { PR_GALLEON } from './real-pr-galleon.js';
import { PR_BUCCANEER } from './real-pr-buccaneer.js';
import { PR_PEW } from './real-pr-pew.js';
import { PR_DUTCHMAN } from './real-pr-dutchman.js';

export const PIRATES = {
  id: 'pirates', name: "Pirates", long: "Pirates and adventure", when: '1900 to 1911', who: "Howard Pyle and N. C. Wyeth", noun: 'painting',
  cover: 'pr-silver', keys: ["w", "k", "R", "o", "V", "Z"], after: null,
  card: {
    say: "Howard Pyle taught N. C. Wyeth, and between them they gave pirates the look they still have: sashes, cutlasses and gold.",
    pots: {"w": "White", "k": "Black", "R": "Vermilion", "o": "Yellow ochre", "V": "Ultramarine", "Z": "Viridian"},
    foot: "Painted for books and magazines.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'pr-marooned', name: "Marooned", cap: 8, by: "Howard Pyle", year: '1909', title: "Marooned", real: PR_MAROONED },
    { id: 'pr-silver', name: "Long John", cap: 8, by: "N. C. Wyeth", year: '1911', title: "Long John Silver", real: PR_SILVER },
    { id: 'pr-bones', name: "Billy Bones", cap: 8, by: "N. C. Wyeth", year: '1911', title: "Billy Bones", real: PR_BONES },
    { id: 'pr-treasure', name: "Treasure", cap: 8, by: "Howard Pyle", year: '1905', title: "So the Treasure Was Divided", real: PR_TREASURE },
    { id: 'pr-galleon', name: "Galleon", cap: 8, by: "Howard Pyle", year: '1905', title: "An Attack on a Galleon", real: PR_GALLEON },
    { id: 'pr-buccaneer', name: "Buccaneer", cap: 8, by: "Howard Pyle", year: '1905', title: "The Buccaneer Was a Picturesque Fellow", real: PR_BUCCANEER },
    { id: 'pr-pew', name: "Blind Pew", cap: 8, by: "N. C. Wyeth", year: '1911', title: "Blind Pew", real: PR_PEW },
    { id: 'pr-dutchman', name: "Dutchman", cap: 8, by: "Howard Pyle", year: '1900', title: "The Flying Dutchman", real: PR_DUTCHMAN },
  ],
};
