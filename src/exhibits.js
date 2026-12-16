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
import { RENAISSANCE } from './exhibit-renaissance.js';
import { DINOS } from './exhibit-dinos.js';
import { PIRATES } from './exhibit-pirates.js';
import { ANIMALS } from './exhibit-animals.js';
import { FAIRYTALES } from './exhibit-fairytales.js';
import { WINTER } from './exhibit-winter.js';
import { OFF_EX, OFF_PT } from './remote.js';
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
const RAW = [WOODBLOCK, MASTERS, IMPRESS, POSTERS, VANGOGH, KLIMT, STORYBOOK, SPACE, INK, NATURE, OLDMASTERS, MODERN, ABSTRACT, SILVER, EGYPT, RENAISSANCE, DINOS, PIRATES, ANIMALS, FAIRYTALES, WINTER];

// Every exhibit and painting there is (the admin site lists these; lookups use them, so a painting finished before it
// was switched off still shows in the hall and its done screen).
export const EXHIBITS_ALL = [FIRST].concat(RAW.map(x => Object.assign({}, x, { after: x.after || FIRST_ID, paintings: x.paintings.map(p => buildPainting(p, { keys: x.keys, ex: x.id })) })));
export const ALL_PAINTINGS = [].concat(...EXHIBITS_ALL.map(x => x.paintings));
// The ones released (the admin site's switches, src/remote.js; worked out once as the game loads). The first paintings
// are always there; an exhibit left with no painting is off; its cover moves to its first painting still on.
export const ptReleased = id => !OFF_PT.has(id) && !OFF_EX.has((ALL_PAINTINGS.find(p => p.id === id) || {}).ex);
export const EXHIBITS = EXHIBITS_ALL.filter(x => x.first || !OFF_EX.has(x.id)).map(x => {
  const ps = x.paintings.filter(p => !OFF_PT.has(p.id) || (x.first && x.paintings.every(q => OFF_PT.has(q.id))));
  if (ps.length === x.paintings.length) return x;
  return Object.assign({}, x, { paintings: ps, cover: ps.some(p => p.id === x.cover) ? x.cover : (ps[0] || {}).id });
}).filter(x => x.first || x.paintings.length);
export const findPainting = id => ALL_PAINTINGS.find(p => p.id === id) || null;
export const exhibitOf = id => EXHIBITS.find(x => x.id === id) || null;
// The room a painting hangs in: its exhibit's paintings.
export const roomOf = p => (p && exhibitOf(p.ex) ? exhibitOf(p.ex).paintings : PAINTINGS);
// The paintings that used to open an exhibit for free (none for the first paintings), and whether a save had them all
// (done: the finished ones, by id): the rooms a save from before buying earned stay open (app.js load, mig.buy).
export const neededFor = x => (x.first ? [] : (exhibitOf(x.after) || EXHIBITS[0]).paintings);
export const exhibitEarnedOld = (x, done) => neededFor(x).every(p => done[p.id]);
// Open without buying: the first paintings alone.
export const exhibitOpen = x => !!x.first;
// The exhibits that finishing a room opens (room: an exhibit's id).
export const opensAfter = room => EXHIBITS.filter(x => !x.first && x.after === (room || FIRST_ID));

// Difficulty (Jared, 2026-12-16): every painting and room is Apprentice, Artisan or Master (score under 60, under 70, 70 and up), worked out from its
// recipes; the gallery lists rooms and paintings easiest first. Rooms still open in any order: this is display only, the
// data order (hall layouts, wall colours, saves by id) is left alone.
// A colour's mix: distinct paints (1 to 5+) count two thirds, squirts (1 to 8) one third. A painting: two thirds its
// colours' average mix, one third its length (3 colours 0, 80 colours 100, on a log scale). A room: its paintings' average.
// The cut-offs give 50 / 61 / 73 of the 184 paintings and 4 / 13 / 5 of the 22 rooms (2026-12-16).
export const LEVEL_CUT = [60, 70];
export const LEVELS = ['Apprentice', 'Artisan', 'Master'];
const colourMix = c => { const used = Object.keys(c.m).filter(k => c.m[k]).length;
  return 100 * ((Math.min(Math.max(c.n, 1), 8) - 1) / 7 / 3 + 2 * (Math.min(Math.max(used, 1), 5) - 1) / 4 / 3); };
const ptScoreOf = p => { const cs = p.colors; if (!cs.length) return 0;
  const mix = cs.reduce((t, c) => t + colourMix(c), 0) / cs.length;
  const len = Math.max(0, Math.min(100, 100 * Math.log(cs.length / 3) / Math.log(80 / 3)));
  return (2 * mix + len) / 3; };
const SCORE = new Map(ALL_PAINTINGS.map(p => [p.id, ptScoreOf(p)]));
const XSCORE = new Map(EXHIBITS_ALL.map(x => [x.id, x.paintings.reduce((t, p) => t + SCORE.get(p.id), 0) / Math.max(1, x.paintings.length)]));
const levelAt = s => (s < LEVEL_CUT[0] ? 0 : s < LEVEL_CUT[1] ? 1 : 2);
export const ptScore = p => SCORE.get(p.id) ?? ptScoreOf(p);
export const exScore = x => XSCORE.get(x.id) ?? 0;
export const ptLevel = p => levelAt(Math.round(ptScore(p)));        // 0 Apprentice, 1 Artisan, 2 Master
export const exLevel = x => levelAt(Math.round(exScore(x)));
// easiest first (ties keep their order)
export const paintingsByLevel = x => x.paintings.slice().sort((a, b) => ptScore(a) - ptScore(b));
export const exhibitsByLevel = list => list.slice().sort((a, b) => exScore(a) - exScore(b));
