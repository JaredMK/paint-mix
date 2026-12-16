// Perfect Palette: what a museum can be furnished with. Pure: no save, no page, no 3D (the 3D hall's plan and the
// Decorate sheet both read this list; hall3d/src/decor3d.js draws each piece, assets/decor.webp holds their pictures,
// in this list's order: hall3d/tools/thumbs.mjs).
//
// A piece is bought once and then belongs to the player: putting it in a room, moving it to another and taking it away
// are all free (S.hall.own[id]: how many are owned; S.hall.deco[room].at[slot]: what stands where).
//   kind: 'side' (against a wall, between two frames), 'corner' (in a corner), 'rug' (the middle of the floor),
//         'centre' (the middle of the great hall).
//   charm: how much prettier it makes its room (never shown: a prettier room draws more visitors).
//   room: a gift of that exhibit, the player's once half its paintings are painted (never sold).
//   rare: only ever sold in the day's delivery.
//   m, t: its model and that model's colours (decor3d.js). w: a side piece's length along the wall; out: its middle's
//   distance from the wall.
const P = (id, kind, name, cost, charm, m, o = {}) => ({ id, kind, name, cost, charm, m, ...o });
export const DECOR = [
  P('bench_oak', 'side', 'Oak bench', 50, 1, 'bench', { w: 1.4 }),
  P('bench_leather', 'side', 'Leather bench', 70, 1, 'bench', { w: 1.4, t: { wood: '#3a2a22', top: '#8a5a34', plain: 1 } }),
  P('bench_stone', 'side', 'Marble bench', 120, 2, 'slab', { w: 1.4 }),
  P('settee', 'side', 'Velvet settee', 140, 2, 'settee', { w: 1.5, out: 0.36 }),
  P('console', 'side', 'Console and vase', 160, 2, 'console', { w: 1.3, out: 0.25 }),
  P('plinths', 'side', 'Three plinths', 200, 3, 'plinths', { w: 1.3, out: 0.27 }),

  P('plant_bush', 'corner', 'Potted bush', 30, 1, 'bush'),
  P('fern', 'corner', 'Fern', 40, 1, 'fern'),
  P('palm', 'corner', 'Palm', 60, 1, 'palm'),
  P('flowers', 'corner', 'Flowers', 60, 1, 'flowers'),
  P('topiary', 'corner', 'Topiary', 70, 1, 'topiary'),
  P('orange', 'corner', 'Orange tree', 80, 2, 'tree'),
  P('lamp', 'corner', 'Floor lamp', 70, 1, 'lamp'),
  P('urn', 'corner', 'Stone urn', 100, 2, 'urn'),
  P('amphora', 'corner', 'Amphora', 110, 2, 'amphora'),
  P('stones', 'corner', 'Balanced stones', 120, 2, 'stones'),
  P('globe', 'corner', 'Globe', 130, 2, 'globe'),
  P('bust', 'corner', 'Marble bust', 160, 3, 'bust'),
  P('ring', 'corner', 'Bronze ring', 190, 3, 'ring'),

  P('rug_red', 'rug', 'Vermilion runner', 90, 1, 'runner', { t: { a: '#b23a24', b: '#e6d8b8', c: '#26386a' } }),
  P('rug_navy', 'rug', 'Navy runner', 90, 1, 'runner', { t: { a: '#26386a', b: '#e6d8b8', c: '#c9781c' } }),
  P('rug_kilim', 'rug', 'Kilim', 150, 2, 'kilim', { t: { a: '#b5532a', b: '#e6d8b8', c: '#26386a', d: '#c9781c', e: '#3f6b5a' } }),
  P('rug_persian', 'rug', 'Persian rug', 180, 3, 'persian', { t: { a: '#8a2a19', b: '#e6d8b8', c: '#1c2a4a', d: '#c9781c' } }),

  P('great_palm', 'centre', 'Great palm', 250, 1, 'bigpalm', { r: 0.62 }),
  P('armillary', 'centre', 'Armillary sphere', 350, 1, 'armillary', { r: 0.6 }),
  P('fountain', 'centre', 'Fountain', 400, 2, 'fountain', { r: 1.2 }),

  // each exhibit's own piece
  P('g_first', 'corner', 'Easel', 0, 2, 'easel', { room: 'first' }),
  P('g_ukiyoe', 'corner', 'Bonsai', 0, 2, 'bonsai', { room: 'ukiyoe' }),
  P('g_masters', 'corner', 'Broken column', 0, 2, 'column', { room: 'masters' }),
  P('g_impress', 'corner', 'Lily bowl', 0, 2, 'lilies', { room: 'impress' }),
  P('g_posters', 'corner', 'Poster column', 0, 2, 'postercol', { room: 'posters' }),
  P('g_vangogh', 'corner', 'Sunflowers', 0, 2, 'sunflowers', { room: 'vangogh' }),
  P('g_klimt', 'corner', 'Gold spheres', 0, 2, 'spheres', { room: 'klimt' }),
  P('g_storybook', 'corner', 'Stack of books', 0, 2, 'books', { room: 'storybook' }),
  P('g_space', 'corner', 'Ringed planet', 0, 2, 'planet', { room: 'space' }),
  P('g_ink', 'corner', 'Winter branch', 0, 2, 'branch', { room: 'ink' }),
  P('g_nature', 'corner', 'Monstera', 0, 2, 'monstera', { room: 'nature' }),
  P('g_oldmasters', 'corner', 'Candelabrum', 0, 2, 'candles', { room: 'oldmasters' }),
  P('g_modern', 'corner', 'Colour blocks', 0, 2, 'blocks', { room: 'modern' }),
  P('g_abstract', 'corner', 'Standing mobile', 0, 2, 'mobile', { room: 'abstract' }),
  P('g_silver', 'corner', 'Film camera', 0, 2, 'camera', { room: 'silver' }),
  P('g_egypt', 'corner', 'Obelisk', 0, 2, 'obelisk', { room: 'egypt' }),

  // only in the day's delivery
  P('r_settee', 'side', 'Emerald settee', 220, 3, 'settee', { w: 1.5, out: 0.36, rare: 1, t: { top: '#1f6b4f', leg: '#c9a24a' } }),
  P('r_urn', 'corner', 'Gilded urn', 180, 3, 'urn', { rare: 1, t: { gold: 1 } }),
  P('r_amphora', 'corner', 'Blue and white vase', 170, 3, 'amphora', { rare: 1, t: { body: '#e9ecf2', band: '#2a52b8', gloss: 1 } }),
  P('r_bust', 'corner', 'Black marble bust', 240, 3, 'bust', { rare: 1, t: { stone: '#2b2d33', base: '#d8d2c4' } }),
  P('r_lemon', 'corner', 'Lemon tree', 130, 3, 'tree', { rare: 1, t: { fruit: '#e8c832', pot: '#2a52b8' } }),
  P('r_rug', 'rug', 'Rose runner', 150, 2, 'runner', { rare: 1, t: { a: '#a8455f', b: '#e6d8b8', c: '#3f6b5a' } }),
  P('r_bench', 'side', 'Gilt bench', 190, 3, 'bench', { w: 1.4, rare: 1, t: { wood: '#c9a24a', top: '#7a2a2a', gloss: 1 } })
];
const BY = Object.fromEntries(DECOR.map((p, i) => { p.i = i; return [p.id, p]; }));
export const pieceOf = id => BY[id] || null;

// Where things stand in a room: its four corners (the far two, then the two by the door), a place on each long wall.
export const SLOTS = ['c0', 'c1', 'c2', 'c3', 'wl', 'wr'];
export const slotKind = s => (s === 'rug' ? 'rug' : s === 'centre' ? 'centre' : s[0] === 'c' ? 'corner' : 'side');
export const SLOT_NAME = { c0: 'Far left corner', c1: 'Far right corner', c2: 'Left of the door', c3: 'Right of the door', wl: 'Left wall', wr: 'Right wall', rug: 'Floor', centre: 'Great hall' };

// The room's own finishes: each bought for one room, and that room's to keep (S.hall.own['fin:panel@<room>'],
// ['floor:walnut@<room>'], ['wall:#hex@<room>']). A bare key ('wall:#hex') is one bought before that rule and not yet
// used anywhere: it pays for the first room it goes into (app.js styleMend, curstyle).
export const FINISHES = [['', 'Plain', 0], ['panel', 'Panelled', 120], ['stripe', 'Striped', 140]];
export const FLOORS = [['', 'Oak', 0, '#a5763f'], ['walnut', 'Walnut', 150, '#5a3a22'], ['bleach', 'Pale oak', 150, '#d9c39a'], ['stone', 'Stone', 180, '#b9b2a4'], ['check', 'Chequered', 220, '#b9b2a4']];
export const WALL_COST = 60;
// The lettering over a room's door and on its cards: [key, name, cost, the font's family ('' = the game's own)].
// Bought per room, like the finishes (S.hall.own['font:<key>@<room>']). The faces are in src/fonts.css.
export const FONTS = [['', 'Poster', 0, ''], ['abril', 'Gallery', 100, 'Abril Fatface'], ['marker', 'Marker', 100, 'Permanent Marker'], ['bungee', 'Marquee', 100, 'Bungee'], ['lobster', 'Script', 100, 'Lobster'], ['elite', 'Typewriter', 100, 'Special Elite']];
export const fontFamily = k => (FONTS.find(f => f[0] === k) || [])[3] || '';

// A room's decoration as kept (any older shape mended: { wall, bench: n, plant: n } from before the pieces).
export function normDeco(dc) {
  const out = { wall: '', fin: '', floor: '', font: '', rug: '', at: {} };
  if (!dc || typeof dc !== 'object') return out;
  if (typeof dc.wall === 'string') out.wall = dc.wall;
  if (FINISHES.some(f => f[0] === dc.fin)) out.fin = dc.fin;
  if (FLOORS.some(f => f[0] === dc.floor)) out.floor = dc.floor;
  if (FONTS.some(f => f[0] === dc.font)) out.font = dc.font;
  if (BY[dc.rug] && BY[dc.rug].kind === 'rug') out.rug = dc.rug;
  if (dc.at && typeof dc.at === 'object') for (const s of SLOTS) { const p = BY[dc.at[s]]; if (p && p.kind === slotKind(s)) out.at[s] = p.id; }
  const nb = Math.min(2, dc.bench | 0), np = Math.min(4, dc.plant | 0);
  if (nb >= 1 && !out.at.wl) out.at.wl = 'bench_oak';
  if (nb >= 2 && !out.at.wr) out.at.wr = 'bench_oak';
  for (let j = 0; j < np; j++) if (!out.at['c' + j]) out.at['c' + j] = 'plant_bush';
  return out;
}
// The museum's halls: the great hall, and the four wings a player can add off it, each through its own passage on that
// side of the great hall (the way in is at the south, so the south wing's passage is the arch beside it). A hall holds
// HALL_MAX exhibits at most.
export const WINGS = [['north', 'North wing'], ['east', 'East wing'], ['south', 'South wing'], ['west', 'West wing']];
export const HALL_MAX = 8;
// The arches round a hall, in the order they fill: straight ahead of the way in, then right, left, right, left. The angle
// of arch i of N, in turns of step to the left (so times 2 pi / N).
export const slotTurn = i => (i === 0 ? 0 : (i % 2 ? -1 : 1) * Math.ceil(i / 2));
// Which arch is which, for a hall of n rooms. The great hall keeps an arch for each wing at its own side whether or not
// the wing is there yet (so nothing moves when one is added), its last arch is the way in, and the first arch after its
// rooms is roped off. A wing's last arch is its way back, and the two beside that stay bare.
// -> { N, rooms: [arch of room k], rope, wings: { north, east, south, west } }
export function hallBays(n, sub) {
  if (sub) { let N = Math.max(6, n + 3); if (N % 2) N++; return { N, rooms: Array.from({ length: n }, (_, k) => k), rope: -1, wings: {} }; }
  const N = Math.max(8, 4 * Math.ceil((n + 6) / 4)), m = N / 4;
  const wings = { north: 0, east: 2 * m - 1, west: 2 * m, south: N - 2 }, kept = new Set(Object.values(wings));
  const free = []; for (let i = 0; i < N - 1; i++) if (!kept.has(i)) free.push(i);
  return { N, rooms: free.slice(0, n), rope: free[n], wings };
}
// a hall's row in the Decorate sheet is the room 'hall' (the great hall) or 'hall:<wing>': -> 'main', the wing, or null
export const hallKey = room => (room === 'hall' ? 'main' : typeof room === 'string' && room.startsWith('hall:') ? room.slice(5) : null);
// what stands in the middle of a hall (H.centre: the great hall's; H.centres: { wing: piece })
export const centreOf = (H, area) => (!H ? '' : area === 'main' ? H.centre : (H.centres || {})[area]) || '';

// every piece standing somewhere: [id, room or 'hall' or 'hall:<wing>', slot]
export function placedAll(H) {
  const out = [];
  for (const room of Object.keys((H && H.deco) || {})) {
    const dc = normDeco(H.deco[room]);
    for (const s of SLOTS) if (dc.at[s]) out.push([dc.at[s], room, s]);
    if (dc.rug) out.push([dc.rug, room, 'rug']);
  }
  if (H && BY[H.centre] && BY[H.centre].kind === 'centre') out.push([H.centre, 'hall', 'centre']);
  for (const [w] of WINGS) { const c = H && H.centres && H.centres[w]; if (BY[c] && BY[c].kind === 'centre') out.push([c, 'hall:' + w, 'centre']); }
  return out;
}
export const placedCount = (H, id) => placedAll(H).filter(a => a[0] === id).length;
// how many of a piece the player has: bought, and an exhibit's gift once earned (earned: id -> bool)
export const ownCount = (H, id, earned) => { const p = BY[id]; return p ? ((H && H.own && H.own[id]) | 0) + (p.room && earned && earned(p.room) ? 1 : 0) : 0; };
export const spareCount = (H, id, earned) => ownCount(H, id, earned) - placedCount(H, id);
export const ownsStyle = (H, key, room) => !!(H && H.own && (H.own[key + '@' + room] || H.own[key]));

// How pretty a room is (never shown): its wall, finish and floor, what stands in it (a gift in its own room counts one
// more). Each room's charm is its own: it draws people to that room alone, so the same piece does more in a room with
// more and better paintings. The great hall's centrepiece is for show: it stands in no exhibit.
export const CHARM_MAX = 12;
export function charmOf(dc, room) {
  dc = normDeco(dc);
  let n = (dc.wall ? 1 : 0) + (dc.fin ? 1 : 0) + (dc.floor ? 1 : 0);
  for (const id of [...SLOTS.map(s => dc.at[s]), dc.rug]) { const p = BY[id]; if (p) n += p.charm + (p.room && p.room === room ? 1 : 0); }
  return Math.min(CHARM_MAX, n);
}

// The day's delivery: three pieces, the same all day (the player's own date): one rare, two from the shop a quarter off.
const mulberry = a => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function delivery(day = dayKey()) {
  let h = 2166136261; for (const ch of day) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const R = mulberry(h >>> 0), pick = list => list.splice(Math.floor(R() * list.length), 1)[0];
  const rare = DECOR.filter(p => p.rare), shop = DECOR.filter(p => !p.rare && !p.room && p.kind !== 'centre' && p.cost >= 60);
  const a = pick(rare), b = pick(shop), c = pick(shop);
  return [{ id: a.id, cost: a.cost }, { id: b.id, cost: Math.round(b.cost * 0.75 / 5) * 5, was: b.cost }, { id: c.id, cost: Math.round(c.cost * 0.75 / 5) * 5, was: c.cost }];
}
// what a piece costs today (null: not for sale: a gift, or a rare piece that did not come today)
export function priceOf(id, day) {
  const p = BY[id]; if (!p || p.room) return null;
  const d = delivery(day).find(x => x.id === id);
  return d ? d.cost : p.rare ? null : p.cost;
}

// Each room's wall as built is one of the game's own paints. An exhibit may name its own (`wall`); one not listed takes
// a spare by its spot. (The 3D hall's plan and the museum map both draw from here.)
export const ROOM_WALLS = {
  first: '#2a52b8', ukiyoe: '#b23a24', masters: '#26386a', impress: '#3f8f5a', posters: '#b03a5b', vangogh: '#c9781c',
  klimt: '#7a3f8c', storybook: '#5f8a2f', space: '#1a1f4d', ink: '#33363f', nature: '#2f6b3a', oldmasters: '#7a2233', modern: '#d99a12'
};
const ROOM_SPARE = ['#2f7a86', '#b5532a', '#4a4f9c', '#8a6a1f', '#9c3a6a', '#3d6b4f'];
export const roomWall = (x, i = 0) => x.wall || ROOM_WALLS[x.id] || ROOM_SPARE[i % ROOM_SPARE.length];
