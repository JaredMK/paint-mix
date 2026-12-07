// Paint Mix: the exhibits. An exhibit is a room of paintings of one kind of art with its own pots of paint. It opens
// once the room before it is all painted (the eight starter paintings, where it names none).
// To add one: a file like src/exhibit-woodblock.js exporting { id, name, long, when, who, noun, cover, keys, card,
// paintings, after }, listed in RAW below (and in sw.js). Its pigments, if new, go in src/mix.js (PM_EXHIBIT). `after`
// is the id of the exhibit that has to be finished first; none: the starter paintings.
import { PAINTINGS, buildPainting } from './paintings.js';
import { WOODBLOCK } from './exhibit-woodblock.js';
import { MASTERS } from './exhibit-masters.js';
import { STORYBOOK } from './exhibit-storybook.js';
import { HOLIDAYS } from './exhibit-holidays.js';

const RAW = [WOODBLOCK, MASTERS, STORYBOOK, HOLIDAYS];

export const EXHIBITS = RAW.map(x => Object.assign({}, x, { after: x.after || null, paintings: x.paintings.map(p => buildPainting(p, { keys: x.keys, ex: x.id })) }));
export const ALL_PAINTINGS = PAINTINGS.concat(...EXHIBITS.map(x => x.paintings));
export const findPainting = id => ALL_PAINTINGS.find(p => p.id === id) || null;
export const exhibitOf = id => EXHIBITS.find(x => x.id === id) || null;
// The room a painting hangs in: its exhibit's paintings, or the starter eight.
export const roomOf = p => (p && p.ex && exhibitOf(p.ex) ? exhibitOf(p.ex).paintings : PAINTINGS);
// The paintings that have to be finished before an exhibit opens, and whether they are (done: the finished ones, by id).
export const neededFor = x => (x.after && exhibitOf(x.after) ? exhibitOf(x.after).paintings : PAINTINGS);
export const exhibitOpen = (x, done) => neededFor(x).every(p => done[p.id]);
// The exhibits that finishing a room opens (room: an exhibit's id, or null for the starter paintings).
export const opensAfter = room => EXHIBITS.filter(x => x.after === (room || null));
