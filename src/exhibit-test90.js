// Paint Mix: a test room, only in debug mode (src/debug.js). One or two paintings from every room, each with its colours
// merged at 90%: going through the painting's colours in play order, a colour that matches (paintMatch) one already kept
// at 90% or better is dropped and its shapes take the kept colour. The paintings, their shapes and their brushwork are
// the rooms' own (nothing new is stored); the real rooms are unchanged. Jared's test of how fewer colours feel.
import { paintMatch } from './mix.js';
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

export const MERGE_AT = 90;
const ROOMS = [WOODBLOCK, MASTERS, IMPRESS, POSTERS, VANGOGH, KLIMT, STORYBOOK, SPACE, INK, NATURE, OLDMASTERS, MODERN, ABSTRACT, SILVER, EGYPT];
const PICKS = ['uk-wave', 'ms-scream', 'ms-starry', 'im-lilies', 'ps-avril', 'vg-cafe', 'kl-kiss', 'sb-oz', 'sp-pillars', 'in-wave',
  'nt-flamingo', 'om-milkmaid', 'md-horses', 'ab-comp7', 'sv-phantom', 'eg-hippo'];

// A built painting (paintings.js buildPainting) with its colours merged at MERGE_AT. Its brushwork stays its own (art).
export function merge90(b, art) {
  const kept = [], to = b.colors.map((c, i) => { const j = kept.findIndex(k => paintMatch(b.colors[k].c, c.c) >= MERGE_AT); if (j >= 0) return j; kept.push(i); return kept.length - 1; });
  return Object.assign(b, {
    colors: kept.map(i => b.colors[i]),
    shapes: b.shapes.map(([i, ...rest]) => [to[i], ...rest]),
    orig: b.orig ? kept.map(i => b.orig[i]) : null,
    art,
  });
}

const raw = id => { for (const x of ROOMS) { const p = x.paintings.find(q => q.id === id); if (p) return { p, x }; } return null; };

export const TEST90 = {
  id: 'test90', name: 'Test: 90% merge', long: 'Test: colours merged at 90%', when: 'Debug only', who: 'one or two from every room', noun: 'painting',
  cover: 't9-ms-scream', keys: [], after: null, test: true,
  card: {
    say: 'Each painting here is a real room\'s, with colours closer than 90% merged into one. Debug only: it never shows for players.',
    pots: {},
  },
  paintings: PICKS.map(raw).filter(Boolean).map(({ p, x }) => ({ ...p, id: 't9-' + p.id, keys: p.keys || x.keys, post: b => merge90(b, p.id) })),
};
