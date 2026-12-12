// Paint Mix: the exhibits. An exhibit is a room of paintings of one kind of art with its own pots of paint. The first
// paintings are open from the start; every other room is bought with paint drops, in any order (app.js keeps the ones
// bought in S.econ.open). `after` only says which rooms a save from before this earned free (neededFor).
// To add one: a file like src/exhibit-woodblock.js exporting { id, name, long, when, who, noun, cover, keys, card,
// paintings, after }, listed in RAW below (and in sw.js). Its pigments, if new, go in src/mix.js (PM_EXHIBIT). `after`
// is the id of the exhibit that has to be finished first; none: the first paintings (FIRST below).
import { PAINTINGS, buildPainting } from './paintings.js';
import { WOODBLOCK } from './exhibit-woodblock.js';
import { MASTERS } from './exhibit-masters.js';
import { IMPRESS } from './exhibit-impress.js';
import { POSTERS } from './exhibit-posters.js';
import { VANGOGH } from './exhibit-vangogh.js';
import { KLIMT } from './exhibit-klimt.js';
import { STORYBOOK } from './exhibit-storybook.js';
import { SPACE } from './exhibit-space.js';
import { INK } from './exhibit-ink.js';
import { NATURE } from './exhibit-nature.js';
import { OLDMASTERS } from './exhibit-oldmasters.js';
import { MODERN } from './exhibit-modern.js';
import { ABSTRACT } from './exhibit-abstract.js';
import { SILVER } from './exhibit-silver.js';
import { EGYPT } from './exhibit-egypt.js';
import { TEST90, TEST95 } from './exhibit-test90.js';
import { DBG } from './debug.js';
// Holidays (exhibit-holidays.js) waits to be redone from real pictures.

// The first paintings: the eight starters as a room of their own, open from the start.
export const FIRST_ID = 'first';
const FIRST = {
  id: FIRST_ID, first: true, name: 'First paintings', long: 'First paintings', when: 'Warm-up room', who: 'up to 20 colours', noun: 'painting',
  cover: PAINTINGS[0].id, keys: PAINTINGS[0].keys, after: null, paintings: PAINTINGS,
  card: {
    say: 'Every great artist started somewhere. This is where you start.',
    pots: {},
    foot: 'Then pick any room you like.',
  },
};
PAINTINGS.forEach(p => { p.ex = FIRST_ID; });
// The test room (exhibit-test90.js) is there only while debug mode is on, so players never see it.
const RAW = [WOODBLOCK, MASTERS, IMPRESS, POSTERS, VANGOGH, KLIMT, STORYBOOK, SPACE, INK, NATURE, OLDMASTERS, MODERN, ABSTRACT, SILVER, EGYPT].concat(DBG.on ? [TEST90, TEST95] : []);

export const EXHIBITS = [FIRST].concat(RAW.map(x => Object.assign({}, x, { after: x.after || FIRST_ID, paintings: x.paintings.map(p => { const b = buildPainting(p, { keys: x.keys, ex: x.id }); return p.post ? p.post(b) : b; }) })));
export const ALL_PAINTINGS = [].concat(...EXHIBITS.map(x => x.paintings));
export const findPainting = id => ALL_PAINTINGS.find(p => p.id === id) || null;
export const exhibitOf = id => EXHIBITS.find(x => x.id === id) || null;
// The room a painting hangs in: its exhibit's paintings.
export const roomOf = p => (p && exhibitOf(p.ex) ? exhibitOf(p.ex).paintings : PAINTINGS);
// The paintings that used to open an exhibit for free (none for the first paintings), and whether a save had them all
// (done: the finished ones, by id): the rooms a save from before buying earned stay open (app.js load, mig.buy).
export const neededFor = x => (x.first ? [] : (exhibitOf(x.after) || EXHIBITS[0]).paintings);
export const exhibitEarnedOld = (x, done) => neededFor(x).every(p => done[p.id]);
// Open without buying: the first paintings alone.
export const exhibitOpen = x => !!x.first || !!x.test;   // the debug test room is open while it is there
// The exhibits that finishing a room opens (room: an exhibit's id).
export const opensAfter = room => EXHIBITS.filter(x => !x.first && x.after === (room || FIRST_ID));
