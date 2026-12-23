// Perfect Palette: what a museum can be furnished with. Pure: no save, no page, no 3D (the 3D hall's plan and the
// Decorate sheet both read this list; hall3d/src/decor3d.js draws each piece, assets/decor.webp holds their pictures,
// in this list's order: hall3d/tools/thumbs.mjs).
//
// A piece is bought once and then belongs to the player: putting it in a room, moving it to another and taking it away
// are all free (S.hall.own[id]: how many are owned; S.hall.deco[room].at[slot]: what stands where).
//   kind: 'side' (against a wall, between two frames), 'corner' (in a corner), 'rug' (the middle of the floor),
//         'centre' (the middle of the great hall).
//   charm: how much prettier it makes its room (never shown: a prettier room draws more visitors).
//   room: this piece is also a gift for painting half of that exhibit.
//   m, t: its model and that model's colors (decor3d.js). w: a side piece's length along the wall; out: its middle's
//   distance from the wall.
const P = (id, kind, name, cost, charm, m, o = {}) => ({ id, kind, name, cost, charm, m, ...o });
const EXHIBIT_DECOR_COST = 120;
export const DECOR = [
  P('bench_oak', 'side', 'Oak bench', 50, 1, 'bench', { w: 1.4 }),
  P('bench_leather', 'side', 'Leather bench', 70, 1, 'bench', { w: 1.4, t: { wood: '#3a2a22', top: '#8a5a34', plain: 1 } }),
  P('bench_stone', 'side', 'Marble bench', 120, 2, 'slab', { w: 1.4 }),
  P('settee', 'side', 'Velvet settee', 210, 2, 'settee', { w: 1.5, out: 0.36 }),
  P('console', 'side', 'Console and vase', 160, 2, 'console', { w: 1.3, out: 0.25 }),
  P('plinths', 'side', 'Three plinths', 400, 3, 'plinths', { w: 1.3, out: 0.27 }),

  P('plant_bush', 'corner', 'Potted bush', 30, 1, 'bush'),
  P('fern', 'corner', 'Fern', 40, 1, 'fern'),
  P('palm', 'corner', 'Palm', 60, 1, 'palm'),
  P('flowers', 'corner', 'Flowers', 60, 1, 'flowers'),
  P('topiary', 'corner', 'Topiary', 70, 1, 'topiary'),
  P('orange', 'corner', 'Orange tree', 80, 2, 'tree'),
  P('lamp', 'corner', 'Floor lamp', 70, 1, 'lamp'),
  P('urn', 'corner', 'Stone urn', 150, 2, 'urn'),
  P('amphora', 'corner', 'Amphora', 110, 2, 'amphora'),
  P('stones', 'corner', 'Balanced stones', 120, 2, 'stones'),
  P('globe', 'corner', 'Globe', 195, 2, 'globe'),
  P('bust', 'corner', 'Marble bust', 320, 3, 'bust'),
  P('ring', 'corner', 'Bronze ring', 190, 3, 'ring'),

  P('rug_red', 'rug', 'Vermilion runner', 90, 1, 'runner', { t: { a: '#b23a24', b: '#e6d8b8', c: '#26386a' } }),
  P('rug_navy', 'rug', 'Navy runner', 90, 1, 'runner', { t: { a: '#26386a', b: '#e6d8b8', c: '#c9781c' } }),
  P('rug_kilim', 'rug', 'Kilim', 150, 2, 'kilim', { t: { a: '#b5532a', b: '#e6d8b8', c: '#26386a', d: '#c9781c', e: '#3f6b5a' } }),
  P('rug_persian', 'rug', 'Persian rug', 360, 3, 'persian', { t: { a: '#8a2a19', b: '#e6d8b8', c: '#1c2a4a', d: '#c9781c' } }),

  P('great_palm', 'centre', 'Great palm', 250, 1, 'bigpalm', { r: 0.62 }),
  P('armillary', 'centre', 'Armillary sphere', 350, 1, 'armillary', { r: 0.6 }),
  P('fountain', 'centre', 'Fountain', 400, 2, 'fountain', { r: 1.2 }),

  // each exhibit's own piece
  P('g_first', 'corner', 'Easel', EXHIBIT_DECOR_COST, 2, 'easel', { room: 'first' }),
  P('g_ukiyoe', 'corner', 'Bonsai', EXHIBIT_DECOR_COST, 2, 'bonsai', { room: 'ukiyoe' }),
  P('g_masters', 'corner', 'Broken column', EXHIBIT_DECOR_COST, 2, 'column', { room: 'masters' }),
  P('g_impress', 'corner', 'Lily bowl', EXHIBIT_DECOR_COST, 2, 'lilies', { room: 'impress' }),
  P('g_posters', 'corner', 'Poster column', EXHIBIT_DECOR_COST, 2, 'postercol', { room: 'posters' }),
  P('g_vangogh', 'corner', 'Sunflowers', EXHIBIT_DECOR_COST, 2, 'sunflowers', { room: 'vangogh' }),
  P('g_klimt', 'corner', 'Gold spheres', EXHIBIT_DECOR_COST, 2, 'spheres', { room: 'klimt' }),
  P('g_storybook', 'corner', 'Stack of books', EXHIBIT_DECOR_COST, 2, 'books', { room: 'storybook' }),
  P('g_space', 'corner', 'Ringed planet', EXHIBIT_DECOR_COST, 2, 'planet', { room: 'space' }),
  P('g_ink', 'corner', 'Winter branch', EXHIBIT_DECOR_COST, 2, 'branch', { room: 'ink' }),
  P('g_nature', 'corner', 'Monstera', EXHIBIT_DECOR_COST, 2, 'monstera', { room: 'nature' }),
  P('g_oldmasters', 'corner', 'Candelabrum', EXHIBIT_DECOR_COST, 2, 'candles', { room: 'oldmasters' }),
  P('g_modern', 'corner', 'Color blocks', EXHIBIT_DECOR_COST, 2, 'blocks', { room: 'modern' }),
  P('g_abstract', 'corner', 'Standing mobile', EXHIBIT_DECOR_COST, 2, 'mobile', { room: 'abstract' }),
  P('g_silver', 'corner', 'Film camera', EXHIBIT_DECOR_COST, 2, 'camera', { room: 'silver' }),
  P('g_egypt', 'corner', 'Obelisk', EXHIBIT_DECOR_COST, 2, 'obelisk', { room: 'egypt' }),

  P('r_settee', 'side', 'Emerald settee', 220, 3, 'settee', { w: 1.5, out: 0.36, t: { top: '#1f6b4f', leg: '#c9a24a' } }),
  P('r_urn', 'corner', 'Gilded urn', 180, 3, 'urn', { t: { gold: 1 } }),
  P('r_amphora', 'corner', 'Blue and white vase', 170, 3, 'amphora', { t: { body: '#e9ecf2', band: '#2a52b8', gloss: 1 } }),
  P('r_bust', 'corner', 'Black marble bust', 240, 3, 'bust', { t: { stone: '#2b2d33', base: '#d8d2c4' } }),
  P('r_lemon', 'corner', 'Lemon tree', 130, 3, 'tree', { t: { fruit: '#e8c832', pot: '#2a52b8' } }),
  P('r_rug', 'rug', 'Rose runner', 150, 2, 'runner', { t: { a: '#a8455f', b: '#e6d8b8', c: '#3f6b5a' } }),
  P('r_bench', 'side', 'Gilt bench', 190, 3, 'bench', { w: 1.4, t: { wood: '#c9a24a', top: '#7a2a2a', gloss: 1 } }),

  P('gilded_sun', 'corner', 'Golden sun', 600, 4, 'goldensun'),
  P('crystal_diamond', 'corner', 'Crystal diamond', 750, 4, 'diamond'),

  P('marble_urn', 'centre', 'Marble urn', 225, 1, 'marbleurn', { r: 0.65 }),
  P('gilded_orrery', 'centre', 'Gilded orrery', 475, 2, 'orrery', { r: 0.96 }),
  P('crystal_obelisk', 'centre', 'Crystal obelisk', 725, 3, 'crystalobelisk', { r: 0.82 })
];
// Special guests bring one copy each, never for sale. Keep these out of the store, its thumbnail sheet and
// the debug furnishing pool. The number is the permanent guest book index, also used in saves and visit links.
const gift = (guest, kind, name, o) => P('sg' + guest, kind, name, null, 2, 'guest', { guest, ...o });
export const GUEST_GIFTS = [
  gift(0, 'corner', 'Vera’s folding stool'),
  gift(1, 'side', 'Box office', { w: 0.97, out: 0.35, scale: 0.94 }),
  gift(2, 'corner', 'Paint box No. 14', { out: 0.51, scale: 0.8 }),
  gift(3, 'side', 'Dennis’s windowsill', { w: 0.96, out: 0.25 }),
  gift(4, 'corner', 'Nils’s tide clock', { out: 0.49, scale: 0.93 }),
  gift(5, 'side', 'Lane six', { w: 1.6, out: 0.34 }),
  gift(6, 'side', 'Reserved', { w: 0.8, out: 0.39, scale: 0.86 }),
  gift(7, 'side', 'Night desk', { w: 1.1, out: 0.36 }),
  gift(8, 'corner', 'Class camera', { out: 0.44, scale: 0.73 }),
  gift(9, 'corner', 'Basil’s dress form', { out: 0.48 }),
  gift(10, 'rug', 'Finish line'),
  gift(11, 'corner', 'Table nine', { out: 0.46, scale: 0.8 })
];
const BY = Object.fromEntries([...DECOR, ...GUEST_GIFTS].map((p, i) => { p.i = i; return [p.id, p]; }));
export const pieceOf = id => BY[id] || null;

// Where things stand in a room: its four corners (the far two, then the two by the door), a place on each long wall.
export const SLOTS = ['c0', 'c1', 'c2', 'c3', 'wl', 'wr'];
export const slotKind = s => (s === 'rug' ? 'rug' : s === 'centre' ? 'centre' : s[0] === 'c' ? 'corner' : 'side');
export const SLOT_NAME = { c0: 'Far left corner', c1: 'Far right corner', c2: 'Back left corner', c3: 'Back right corner', wl: 'Left wall', wr: 'Right wall', rug: 'Floor', centre: 'Centerpiece' };

// The room's own finishes: each bought for one room, and that room's to keep (S.hall.own['fin:panel@<room>'],
// ['floor:walnut@<room>'], ['wall:#hex@<room>']). A bare key ('wall:#hex') is one bought before that rule and not yet
// used anywhere: it pays for the first room it goes into (app.js styleMend, curstyle).
export const FINISHES = [
  ['', 'Plain', 0], ['panel', 'Panelled', 120], ['stripe', 'Striped', 140],
  ['limewash', 'Limewash', 160], ['tile', 'Glazed tile', 200],
  ['walnut', 'Walnut boiserie', 400], ['venetian', 'Venetian plaster', 450],
  ['damask', 'Silk damask', 550], ['marble', 'Marble', 700]
];
// Entrance styles belong to the Great hall.
export const DOORS = [
  ['', 'As built', 0, '#203354', '#182740'],
  ['oak', 'Carved oak', 450, '#60402b', '#a77440'],
  ['bronze', 'Bronze doors', 950, '#587168', '#bb8d54'],
  ['gilded', 'Gilded doors', 1800, '#432a3b', '#dbad4f'],
  ['opal', 'Opal and gold', 2600, '#3f6878', '#f2d176'],
  ['roman', 'Roman triumphal arch', 3500, '#dfd0b1', '#a68b64'],
  ['gothic', 'Gothic cathedral portal', 4500, '#4a4a4e', '#99908b'],
  ['imperial', 'Imperial gates', 6000, '#282e38', '#c7a450']
];
export const CEILINGS = [
  ['', 'As built', 0, '#e6d4ae'],
  ['plaster', 'Warm plaster', 90, '#e8d8b8'],
  ['night', 'Midnight blue', 150, '#273653'],
  ['gilt', 'Gilt coffers', 300, '#b8872a']
];
// Independently equipped per exhibit: the light in the room, and the visible fittings.
export const MOODS = [
  ['', 'Daylight', 0], ['warm', 'Warm', 100], ['dramatic', 'Dramatic', 200], ['evening', 'Evening', 300]
];
export const FIXTURES = [
  ['', 'As built', 0], ['sconces', 'Brass sconces', 150], ['spots', 'Picture spotlights', 250], ['chandelier', 'Crystal chandelier', 600]
];
// Height is independent for each compass wing. Its connection to the great hall follows this choice.
export const HEIGHTS = [
  ['', 'Level', 0], ['raised', 'Raised', 300], ['lowered', 'Lowered', 300]
];
export const FLOORS = [
  ['', 'Oak', 0, '#a5763f'],
  ['bleach', 'Pale oak', 50, '#d9c39a'],
  ['walnut', 'Walnut', 50, '#5a3a22'],
  ['parquet', 'Parquet', 150, '#8d5e3c'],
  ['stone', 'Stone', 350, '#b9b2a4'],
  ['terrazzo', 'Terrazzo', 450, '#d7c9b4'],
  ['check', 'Checkered tile', 500, '#b9b2a4']
];
export const WALL_COST = 60;
// Shared hall surfaces are much larger than an exhibit. Wall paint, finishes, floors and ceilings cost more there.
export const stylePrice = (kind, basePrice, isHall) => basePrice * (isHall && ['wall', 'fin', 'floor', 'ceiling'].includes(kind) ? 3 : 1);
// The lettering over a room's door and on its cards: [key, name, cost, the font's family ('' = the game's own)].
// Bought per room, like the finishes (S.hall.own['font:<key>@<room>']). The faces are in src/fonts.css.
export const FONTS = [
  ['', 'Poster', 0, ''],
  ['abril', 'Classic', 40, 'Abril Fatface'],
  ['marker', 'Marker', 40, 'Permanent Marker'],
  ['bungee', 'Marquee', 40, 'Bungee'],
  ['lobster', 'Script', 40, 'Lobster'],
  ['elite', 'Typewriter', 40, 'Special Elite'],
  ['cormorant', 'Cormorant', 60, 'Cormorant Garamond'],
  ['bodoni', 'Bodoni', 80, 'Bodoni Moda'],
  ['cinzel', 'Cinzel', 80, 'Cinzel']
];
export const fontFamily = k => (FONTS.find(f => f[0] === k) || [])[3] || '';

// A room's decoration as kept (any older shape mended: { wall, bench: n, plant: n } from before the pieces).
export function normDeco(dc) {
  const out = { wall: '', fin: '', floor: '', ceiling: '', height: '', mood: '', fixture: '', font: '', rug: '', at: {} };
  if (!dc || typeof dc !== 'object') return out;
  if (typeof dc.wall === 'string') out.wall = dc.wall;
  if (FINISHES.some(f => f[0] === dc.fin)) out.fin = dc.fin;
  if (FLOORS.some(f => f[0] === dc.floor)) out.floor = dc.floor;
  if (CEILINGS.some(f => f[0] === dc.ceiling)) out.ceiling = dc.ceiling;
  if (HEIGHTS.some(f => f[0] === dc.height)) out.height = dc.height;
  if (MOODS.some(f => f[0] === dc.mood)) out.mood = dc.mood;
  if (FIXTURES.some(f => f[0] === dc.fixture)) out.fixture = dc.fixture;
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
// side of the great hall (the way in is at the south, so the south wing's passage is the arch beside it).
export const WINGS = [['north', 'North wing'], ['east', 'East wing'], ['south', 'South wing'], ['west', 'West wing']];
// The arches round a hall, in the order they fill: straight ahead of the way in, then right, left, right, left. The angle
// of arch i of N, in turns of step to the left (so times 2 pi / N).
export const slotTurn = i => (i === 0 ? 0 : (i % 2 ? -1 : 1) * Math.ceil(i / 2));
// Which arch is which, for a hall of n rooms. The great hall keeps an arch for each wing at its own side whether or not
// the wing is there yet (so nothing moves when one is added), and its last arch is the way in. The first tour reserves
// one more arch for the free pick, so the layout stays put as it opens. Wings keep two walls clear beside the way back.
// held: { side: k }, the rooms the player put in the arch of a wing that is not there (heldSpots).
// -> { N, rooms: [arch of room k], rope, wings: { north, east, south, west } }
export function hallBays(n, sub, firstPick = false, held = {}) {
  if (sub) { let N = Math.max(6, n + 3); if (N % 2) N++; return { N, rooms: Array.from({ length: n }, (_, k) => k), rope: -1, wings: {} }; }
  const side = new Map(Object.entries(held).map(([w, k]) => [k, w])), rest = n - side.size;
  const N = Math.max(8, 4 * Math.ceil((rest + 5 + (firstPick ? 1 : 0)) / 4)), m = N / 4;
  const wings = { north: 0, east: 2 * m - 1, west: 2 * m, south: N - 2 }, kept = new Set(Object.values(wings));
  const free = []; for (let i = 0; i < N - 1; i++) if (!kept.has(i)) free.push(i);
  let next = 0;
  const rooms = Array.from({ length: n }, (_, k) => (side.has(k) ? wings[side.get(k)] : free[next++]));
  return { N, rooms, rope: firstPick ? free[rest] : -1, wings };
}
// The exhibits standing where a wing could go (H.spots: { side: exhibit id }). rooms: the great hall's exhibit ids, in
// order. A spot counts only while its wing is not there and its exhibit is in the great hall. -> { side: k in rooms }
export function heldSpots(H, rooms) {
  const out = {}, spots = (H && H.spots) || {}, areas = (H && H.areas) || {};
  for (const [w] of WINGS) {
    const k = Array.isArray(areas[w]) ? -1 : rooms.indexOf(spots[w]);
    if (k >= 0 && !Object.values(out).includes(k)) out[w] = k;
  }
  return out;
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
export const ownCount = (H, id, earned) => {
  const p = BY[id], n = H?.own?.[id] | 0;
  if (!p) return 0;
  if (p.m === 'guest') return n > 0 ? 1 : 0;
  return n + (p.room && earned && earned(p.room) ? 1 : 0);
};
export const spareCount = (H, id, earned) => ownCount(H, id, earned) - placedCount(H, id);
export const ownsStyle = (H, key, room) => !!(H && H.own && (H.own[key + '@' + room] || H.own[key]));

// How pretty a room is (never shown): its wall, finish and floor, what stands in it (a gift in its own room counts one
// more). Each room's charm is its own: it draws people to that room alone, so the same piece does more in a room with
// more and better paintings. The great hall's centrepiece is for show: it stands in no exhibit.
export const CHARM_MAX = 12;
export function charmOf(dc, room) {
  dc = normDeco(dc);
  let n = (dc.wall ? 1 : 0) + (dc.fin ? 1 : 0) + (dc.floor ? 1 : 0) + (dc.ceiling ? 1 : 0) + (dc.mood ? 1 : 0) + (dc.fixture ? 1 : 0);
  for (const id of [...SLOTS.map(s => dc.at[s]), dc.rug]) { const p = BY[id]; if (p) n += p.charm + (p.room && p.room === room ? 1 : 0); }
  return Math.min(CHARM_MAX, n);
}

// null means the piece cannot be bought.
export const priceOf = id => BY[id]?.cost ?? null;

// Each room's wall as built is one of the game's own paints. An exhibit may name its own (`wall`); one not listed takes
// a spare by its spot. (The 3D hall's plan and the museum map both draw from here.)
export const ROOM_WALLS = {
  first: '#2a52b8', ukiyoe: '#b23a24', masters: '#26386a', impress: '#3f8f5a', posters: '#b03a5b', vangogh: '#c9781c',
  klimt: '#7a3f8c', storybook: '#5f8a2f', space: '#1a1f4d', ink: '#33363f', nature: '#2f6b3a', oldmasters: '#7a2233', modern: '#d99a12'
};
const ROOM_SPARE = ['#2f7a86', '#b5532a', '#4a4f9c', '#8a6a1f', '#9c3a6a', '#3d6b4f'];
export const roomWall = (x, i = 0) => x.wall || ROOM_WALLS[x.id] || ROOM_SPARE[i % ROOM_SPARE.length];
