// Paint Mix: the Silver Screen room. Eight American silent-film posters from 1920 to 1926, all public domain (published
// in the US before 1931 by studio art departments or printers), split into colours by tools/segment.py and
// tools/export.py as the other real rooms are. Studio logos were painted out of the photographs; credit lines stay.
import { SV_JEKYLL } from './real-sv-jekyll.js';
import { SV_THIEF } from './real-sv-thief.js';
import { SV_PHANTOM } from './real-sv-phantom.js';
import { SV_SHEIK } from './real-sv-sheik.js';
import { SV_LOSTWORLD } from './real-sv-lostworld.js';
import { SV_PARADE } from './real-sv-parade.js';
import { SV_PIRATE } from './real-sv-pirate.js';
import { SV_HUNCHBACK } from './real-sv-hunchback.js';

export const SILVER = {
  id: 'silver', name: "Silver Screen", long: "Silent film posters", when: '1920 to 1926', who: "Hollywood studios", noun: 'poster',
  cover: 'sv-phantom', keys: ["e", "T", "N", "p", "H", "R"], after: null,
  card: {
    say: "Printed in a few bold inks to sell the silent pictures. New on the shelf: <b>midnight blue</b>, the posters' black.",
    pots: {"e": "Paper cream", "T": "Burnt sienna", "N": "Midnight blue", "p": "Milori blue", "H": "Chrome yellow", "R": "Vermilion"},
    about: { p: "Prussian blue as the printers sold it. Near black thick, blue thin." },
    foot: "Dark nights, bright faces, big type.",
  },
  // Fewest colours first.
  paintings: [
    { id: 'sv-jekyll', name: "Jekyll & Hyde", cap: 8, by: "Pioneer Film Corp.", year: '1920', title: "Dr. Jekyll and Mr. Hyde", real: SV_JEKYLL },
    { id: 'sv-thief', name: "Bagdad Thief", cap: 8, by: "H. C. Miner Litho Co.", year: '1924', title: "The Thief of Bagdad", real: SV_THIEF },
    { id: 'sv-phantom', name: "The Phantom", cap: 8, by: "Universal Pictures", year: '1925', title: "The Phantom of the Opera", real: SV_PHANTOM },
    { id: 'sv-sheik', name: "The Sheik", cap: 8, by: "United Artists", year: '1926', title: "The Son of the Sheik", real: SV_SHEIK },
    { id: 'sv-lostworld', name: "Lost World", cap: 8, by: "First National Pictures", year: '1925', title: "The Lost World", real: SV_LOSTWORLD },
    { id: 'sv-parade', name: "Big Parade", cap: 8, by: "Metro-Goldwyn-Mayer", year: '1925', title: "The Big Parade", real: SV_PARADE },
    { id: 'sv-pirate', name: "Black Pirate", cap: 8, by: "United Artists", year: '1926', title: "The Black Pirate", real: SV_PIRATE },
    { id: 'sv-hunchback', name: "The Hunchback", cap: 8, by: "Universal Pictures", year: '1923', title: "The Hunchback of Notre Dame", real: SV_HUNCHBACK },
  ],
};
