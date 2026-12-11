// Paint Mix: a test room, only in debug mode (src/debug.js): five paintings split again into every colour the game's own
// rule allows (no two colours in a painting 85% or more alike), against the room's usual colours, to try how more
// colours plays. Made by tools/segment.py (merging at 85%, 64 clusters) and tools/export.py (keeping colours down to
// 0.15% of the picture) from the paintings as they are in the app. Each painting keeps its own room's pots and bowl.
import { TX_MAPLE } from './real-tx-maple.js';
import { TX_HORSES } from './real-tx-horses.js';
import { TX_CAFE } from './real-tx-cafe.js';
import { TX_STARRY } from './real-tx-starry.js';
import { TX_OZ } from './real-tx-oz.js';

export const TEST = {
  id: 'test', name: 'Test: more colours', long: 'Test: more colours', when: 'Debug only', who: 'every colour the 85% rule allows', noun: 'painting',
  cover: 'tx-maple', keys: [], after: null, test: true,
  card: {
    say: 'The same paintings, split into many more colours. Debug only: it never shows for players.',
    pots: {},
    foot: 'Each painting uses its own room\'s pots.',
  },
  paintings: [
    { id: 'tx-maple', name: 'Maple Leaves', cap: 6, keys: ["v","n","y","p","i","e"], by: 'Hiroshige', year: '1857', title: 'Maple Trees at Mama', real: TX_MAPLE,
      names: ["Pale yellow","Grey 1","Orange 1","Deep green","Grey 2","Dark blue 1","Deep blue","Orange 2","Dark green","Orange 3","Pale grey","Dark blue 2","Grey 3","Dark brown","Grey 4","Soft teal","Grey 5","Soft blue","Pale orange","Soft yellow"] },
    { id: 'tx-horses', name: 'Blue Horses', cap: 7, keys: ["r","y","V","C","g","k","w"], by: 'Franz Marc', year: '1911', title: 'The Large Blue Horses', real: TX_HORSES,
      names: ["Dark blue 1","Blue 1","Charcoal","Dark green 1","Blue 2","Red 1","Dark red 1","Deep green","Deep blue","Pale yellow","Dark brown","Yellow 1","Dark red 2","Pale grey","Dark teal","Dark green 2","Olive","Orange 1","Red 2","Dark blue 2","Blue 3","Rose","Orange 2","Orange 3","Blue 4","Soft yellow","Soft blue","Yellow 2","Teal","Olive green","Orange 4","Soft orange"] },
    { id: 'tx-cafe', name: 'Café Terrace', cap: 7, keys: ["H","o","M","g","p","w"], by: 'Vincent van Gogh', year: '1888', title: 'Café Terrace at Night', real: TX_CAFE,
      names: ["Charcoal 1","Grey 1","Blue 1","Orange 1","Soft green","Dark blue 1","Yellow 1","Orange 2","Dark blue 2","Soft blue","Dark olive 1","Dark brown","Orange 3","Pale yellow","Blue 2","Dark olive 2","Charcoal 2","Dark blue 3","Grey 2","Blue 3","Dark blue 4","Yellow 2","Soft teal"] },
    { id: 'tx-starry', name: 'Starry Night', cap: 7, keys: ["r","y","b","k","w","o"], by: 'Vincent van Gogh', year: '1889', title: 'The Starry Night', real: TX_STARRY,
      names: ["Charcoal 1","Dark blue 1","Blue","Soft blue 1","Dark blue 2","Soft green","Soft yellow 1","Soft blue 2","Grey 1","Soft yellow 2","Charcoal 2","Soft olive green","Yellow","Grey 2","Grey 3"] },
    { id: 'tx-oz', name: 'The Cowardly Lion', cap: 7, keys: ["e","X","M","p","k"], by: 'W. W. Denslow', year: '1900', title: 'The Wonderful Wizard of Oz', real: TX_OZ,
      names: ["Yellow 1","Pale yellow","Dark blue 1","Soft blue 1","Dark olive 1","Soft teal","Yellow 2","Deep blue","Dark olive 2","Yellow 3","Warm grey","Soft blue 2","Dark blue 2","Deep olive","Pale grey","Soft yellow 1","Soft yellow 2"] },
  ],
};
