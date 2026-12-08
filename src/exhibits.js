// Paint Mix: the exhibits. An exhibit is a room of paintings of one kind of art with its own pots of paint. It opens
// once the room before it is all painted (the eight starter paintings, where it names none).
// To add one: a file like src/exhibit-woodblock.js exporting { id, name, long, when, who, noun, cover, keys, card,
// paintings, after }, listed in RAW below (and in sw.js). Its pigments, if new, go in src/mix.js (PM_EXHIBIT). `after`
// is the id of the exhibit that has to be finished first; none: the first paintings (FIRST below).
import { PAINTINGS, buildPainting } from './paintings.js';
import { WOODBLOCK } from './exhibit-woodblock.js';
import { MASTERS } from './exhibit-masters.js';
// Storybook Classics and Holidays (exhibit-storybook.js, exhibit-holidays.js) wait to be redone from real pictures.

// The first paintings: the eight starters as a room of their own, open from the start. The exhibits that name no room
// to finish first (after: null) open after it.
export const FIRST_ID = 'first';
const FIRST = {
  id: FIRST_ID, first: true, name: 'First paintings', long: 'First paintings: start here', when: 'Start here', who: 'easy to hard', noun: 'painting',
  cover: PAINTINGS[0].id, keys: PAINTINGS[0].keys, after: null, paintings: PAINTINGS,
  card: {
    say: 'Eight simple pictures to learn on. Each one gives you its colours one at a time: mix a match and it is brushed into the picture. They start with a few colours and work up to twenty.',
    pots: {},
    foot: 'Finish all eight to open the next exhibits.',
  },
};
PAINTINGS.forEach(p => { p.ex = FIRST_ID; });
const RAW = [WOODBLOCK, MASTERS];

export const EXHIBITS = [FIRST].concat(RAW.map(x => Object.assign({}, x, { after: x.after || FIRST_ID, paintings: x.paintings.map(p => buildPainting(p, { keys: x.keys, ex: x.id })) })));
export const ALL_PAINTINGS = [].concat(...EXHIBITS.map(x => x.paintings));
export const findPainting = id => ALL_PAINTINGS.find(p => p.id === id) || null;
export const exhibitOf = id => EXHIBITS.find(x => x.id === id) || null;
// The room a painting hangs in: its exhibit's paintings.
export const roomOf = p => (p && exhibitOf(p.ex) ? exhibitOf(p.ex).paintings : PAINTINGS);
// The paintings that have to be finished before an exhibit opens (none for the first paintings), and whether they are
// (done: the finished ones, by id).
export const neededFor = x => (x.first ? [] : (exhibitOf(x.after) || EXHIBITS[0]).paintings);
export const exhibitOpen = (x, done) => neededFor(x).every(p => done[p.id]);
// The exhibits that finishing a room opens (room: an exhibit's id).
export const opensAfter = room => EXHIBITS.filter(x => !x.first && x.after === (room || FIRST_ID));
