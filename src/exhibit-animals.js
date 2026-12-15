// Paint Mix: the Animals room. Eight cats, dogs and horses, 1781 to 1911 (public domain; photographs from the Metropolitan
// Museum of Art's open access, the National Gallery of Art, WikiArt and Wikimedia Commons), split into colours by
// tools/segment.py and tools/export.py.
import { AN_GIRLCAT } from './real-an-girlcat.js';
import { AN_REDBOY } from './real-an-redboy.js';
import { AN_CHATNOIR } from './real-an-chatnoir.js';
import { AN_STUBBS } from './real-an-stubbs.js';
import { AN_HORSEFAIR } from './real-an-horsefair.js';
import { AN_KITTENS } from './real-an-kittens.js';
import { AN_MARCDOG } from './real-an-marcdog.js';
import { AN_CASSATT } from './real-an-cassatt.js';

export const ANIMALS = {
  id: 'animals', name: "Animals", long: "Animals we love", when: '1781 to 1911', who: "Stubbs to Franz Marc", noun: 'painting',
  cover: 'an-chatnoir', keys: ["w", "k", "o", "T", "B", "M"], after: null,
  card: {
    say: "Cats, dogs and horses, painted by people who loved them.",
    pots: {"w": "White", "k": "Black", "o": "Yellow ochre", "T": "Burnt sienna", "B": "Cobalt blue", "M": "Carmine"},
    foot: "Fur is mostly brown, black and white. Look closer.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'an-girlcat', name: "Girl with Cat", cap: 8, by: "Théophile-Alexandre Steinlen", year: '1889', title: "Little Girl with Cat", real: AN_GIRLCAT },
    { id: 'an-redboy', name: "Red Boy", cap: 8, by: "Francisco Goya", year: '1787–88', title: "Manuel Osorio Manrique de Zuñiga", real: AN_REDBOY },
    { id: 'an-chatnoir', name: "Chat Noir", cap: 8, by: "Théophile-Alexandre Steinlen", year: '1896', title: "Tournée du Chat Noir", real: AN_CHATNOIR },
    { id: 'an-stubbs', name: "White Dog", cap: 8, by: "George Stubbs", year: '1781', title: "Viscount Gormanston's White Dog", real: AN_STUBBS },
    { id: 'an-horsefair', name: "Horse Fair", cap: 8, by: "Rosa Bonheur", year: '1852–55', title: "The Horse Fair", real: AN_HORSEFAIR },
    { id: 'an-kittens', name: "Kittens", cap: 8, by: "Henriëtte Ronner-Knip", year: 'late 1800s', title: "Kittens at Play", real: AN_KITTENS },
    { id: 'an-marcdog', name: "Dog in Snow", cap: 8, by: "Franz Marc", year: '1911', title: "Dog Lying in the Snow", real: AN_MARCDOG },
    { id: 'an-cassatt', name: "Blue Armchair", cap: 8, by: "Mary Cassatt", year: '1878', title: "Little Girl in a Blue Armchair", real: AN_CASSATT },
  ],
};
