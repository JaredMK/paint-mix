// Perfect Palette: arranging the museum. Where each finished painting hangs in its room, which spot of the round hall
// each room (wing) takes, and how each room is done up: its walls, finish and floor (Style), and the pieces in its six
// spots and on its floor (Furnish; the catalogue is src/decor.js), plus one centrepiece for the round hall. Moving
// paintings and pieces you own is free; buying asks first (the app's ask card).
// A prettier room draws more visitors (src/hall.js wingPull).
// The prices are never shown as a formula, only as the cost on each button.
//
// Pure: the app hands in the save's hall (S.hall: wings, order, deco, hung) and the finished paintings; nothing here
// writes the save. The 3D hall reads the same order and decor (hall3d/src/plan.js seqOf, beautyOf: kept in step).
import { paintingSvg } from './paintings.js';
import { WINGS, HALL_MAX, hallBays, slotTurn, hallKey, centreOf, CEILINGS, DECOR, DOORS, FINISHES, FIXTURES, FLOORS, FONTS, HEIGHTS, MOODS, SLOTS, SLOT_NAME, WALL_COST, normDeco, ownCount, ownsStyle, pieceOf, priceOf, roomWall, slotKind, spareCount, stylePrice } from './decor.js';

// The prices, in drops (wall paints, pieces, finishes and floors: src/decor.js). pull: each point of a room's charm brings 8%
// more visitors (src/decor.js charmOf, src/hall.js wingPull).
export const CUR = { move: 0, wing: 40, hall: 300, pull: 0.08 };
// The halls of the museum: the great hall, and up to four wings off it, north, east, south and west (S.hall.areas:
// { north: [rooms], ... }, a wing is theirs once its list is there). A room is in the great hall unless one of those
// lists names it. No hall holds more than HALL_MAX rooms: a museum grows by adding a wing.
export const HALLS = [['main', 'Great hall'], ...WINGS];
export const hallOfRoom = (H, id) => { for (const [h] of WINGS) if (Array.isArray((H.areas || {})[h]) && H.areas[h].includes(id)) return h; return 'main'; };
// wings: the open rooms in spot order. -> the player's halls, each with its rooms in the order of their spots
export function hallsOf(H, wings) {
  const A = H.areas || {};
  return HALLS.filter(([h]) => h === 'main' || Array.isArray(A[h])).map(([h, name]) => ({ id: h, name,
    rooms: h === 'main' ? wings.filter(w => hallOfRoom(H, w.id) === 'main') : A[h].map(id => wings.find(w => w.id === id)).filter((w, i, l) => w && l.indexOf(w) === i && hallOfRoom(H, w.id) === h) }));
}
// No hall over its eight rooms (open: the ids of the open rooms in spot order). The rooms past the eighth go to the first
// wing with space; with none, the next wing opens for them (an old save, from before the limit, loses nothing).
// -> true if anything moved.
export function fitHalls(H, open) {
  const A = H.areas; let moved = false;
  if (Array.isArray(A.down)) { A.north = [...(Array.isArray(A.north) ? A.north : []), ...A.down]; moved = true; }   // the old downstairs is the north wing
  if ('down' in A) { delete A.down; moved = true; }
  const count = () => { const c = { main: 0 }; for (const [w] of WINGS) if (Array.isArray(A[w])) c[w] = 0; for (const id of open) c[hallOfRoom(H, id)]++; return c; };
  const c = count(); if (Object.values(c).every(n => n <= HALL_MAX)) return moved;
  const over = []; for (const h of Object.keys(c)) { const ids = open.filter(id => hallOfRoom(H, id) === h); if (ids.length > HALL_MAX) over.push(...ids.slice(HALL_MAX)); }
  for (const id of over) {
    const n = count(), to = WINGS.map(w => w[0]).find(w => n[w] < HALL_MAX) || WINGS.map(w => w[0]).find(w => !Array.isArray(A[w]));
    if (!to) break;
    for (const [w] of WINGS) if (Array.isArray(A[w])) A[w] = A[w].filter(r => r !== id);
    A[to] = [...(A[to] || []), id]; moved = true;
  }
  return moved;
}
// Room for one more room? (open: how many are open now)
export const hallsFull = (H, open) => open >= HALL_MAX * (1 + WINGS.filter(([w]) => Array.isArray((H.areas || {})[w])).length);
// Each hall as a room of the sheet (its centrepiece and its song): the great hall, then the wings that are theirs.
export const HALL_ROOM = { id: 'hall', name: 'Great hall', hall: true, area: 'main', paintings: [] };
export const hallRooms = H => [HALL_ROOM, ...WINGS.filter(([w]) => Array.isArray((H.areas || {})[w])).map(([w, name]) => ({ id: 'hall:' + w, name, hall: true, area: w, paintings: [] }))];
// Wall paints cost more for some colors, and each is bought for one exhibit.
const PREMIUM_WALL_COST = WALL_COST * 1.5;
export const WALL_PAINTS = [
  ['#b23a24', 'Vermilion'], ['#2a52b8', 'Cobalt'], ['#c9781c', 'Ochre'], ['#7a3f8c', 'Plum'],
  ['#26386a', 'Navy'], ['#3f8f5a', 'Leaf'], ['#a8455f', 'Rose'], ['#4d4a46', 'Slate'], ['#2f7a86', 'Teal'],
  ['#e6d8b8', 'Parchment', PREMIUM_WALL_COST], ['#23252b', 'Ink black', PREMIUM_WALL_COST],
  ['#b5532a', 'Terracotta', PREMIUM_WALL_COST], ['#155545', 'Malachite', WALL_COST * 3],
].map(([hex, name, cost = WALL_COST]) => [hex, name, cost]);

// The save's hall, its museum fields made sure of (an old save has none).
export function curFields(H) {
  if (!Array.isArray(H.wings)) H.wings = [];
  if (!H.order || typeof H.order !== 'object') H.order = {};
  if (!H.deco || typeof H.deco !== 'object') H.deco = {};
  if (!H.hung || typeof H.hung !== 'object') H.hung = {};
  if (!H.own || typeof H.own !== 'object') H.own = {};
  if (typeof H.centre !== 'string') H.centre = '';
  if (!DOORS.some(row => row[0] === H.door)) H.door = '';
  if (!H.centres || typeof H.centres !== 'object' || Array.isArray(H.centres)) H.centres = {};
  if (!H.areas || typeof H.areas !== 'object' || Array.isArray(H.areas)) H.areas = {};
  return H;
}
// The open rooms in the order of their spots: the player's order, a newly opened room after the rest.
export function wingOrder(H, open) {
  const out = (H.wings || []).filter(id => open.includes(id));
  for (const id of open) if (!out.includes(id)) out.push(id);
  return out;
}
// A room's paintings in the round's order: the left wall walking in, the end wall, the right wall walking out
// (hall3d/src/plan.js seqOf, the same).
export function roomSeq(x, order) {
  const hero = x.paintings.find(p => p.id === x.cover) || x.paintings[0];
  const rest = x.paintings.filter(p => p !== hero), nl = Math.ceil(rest.length / 2);
  const def = [...rest.slice(0, nl), hero, ...rest.slice(nl)];
  if (!Array.isArray(order) || !order.length) return def;
  const out = [], seen = new Set();
  for (const id of order) { const p = def.find(q => q.id === id); if (p && !seen.has(id)) { seen.add(id); out.push(p); } }
  def.forEach((p, i) => { if (!seen.has(p.id)) out.splice(Math.min(i, out.length), 0, p); });
  return out;
}
// Two paintings of a room trade places: the new order.
export function swapIn(x, order, a, b) {
  const ids = roomSeq(x, order).map(p => p.id), i = ids.indexOf(a), j = ids.indexOf(b);
  if (i < 0 || j < 0 || i === j) return null;
  [ids[i], ids[j]] = [ids[j], ids[i]]; return ids;
}

// The way a spot of the hall lies from the way in: straight ahead, then right, left, right, left round the hall
// (src/decor.js hallBays, the 3D hall's own layout). Its name and the angle for its little arrow.
// k: the room's place among its hall's rooms; n: how many rooms the hall has; sub: a wing (the great hall keeps an arch
// for each wing, so its rooms skip those).
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
export function spotOf(k, n, sub) {
  const lay = hallBays(n, sub), t = slotTurn(lay.rooms[k]), yaw = t * 360 / lay.N;
  const name = t === 0 ? 'Straight ahead' : `${ORD[Math.abs(t) - 1] || Math.abs(t) + 'th'} on the ${t < 0 ? 'right' : 'left'}`;
  return { yaw, name };
}

// A hall from above: round, with the way in at the foot and each of its rooms at its own arch (north at the top).
// A room shows its wall color and a painting of yours from it (its first letter until there is one). The great hall
// also shows its four wings' doors, each where it is in the hall: one that is theirs opens its map (or takes the room
// picked up); one that is not can be added. A wing shows the door back to the great hall the same way.
// sel: the room picked up (its name in the middle of the hall); here: the room the sheet is on.
// o: { id (the hall), name, halls (hallsOf), coins }
export function hallMap(wings, H, done, sel, here, o = {}) {
  const sub = o.id && o.id !== 'main', n = wings.length, lay = hallBays(n, sub), N = lay.N, R = 41;
  const size = Math.min(19, 2 * R * Math.sin(Math.PI / N) * 0.8), hall = R - size / 2 - 3.5, picked = wings.find(w => w.id === sel);
  const xy = t => { const a = t * 2 * Math.PI / N; return [50 - R * Math.sin(a), 50 - R * Math.cos(a), a]; };
  const rooms = wings.map((w, i) => {
    const [cx, cy, a] = xy(slotTurn(lay.rooms[i]));
    const p = roomSeq(w, H.order[w.id]).find(q => done[q.id]) , d = p && done[p.id];
    const pic = d ? paintingSvg(p, d.cols, { cls: 'thumb', label: '' }) : `<b aria-hidden="true">${w.name[0]}</b>`;
    return `<button class="cumaproom${w.id === sel ? ' on' : ''}${here && w.id === here.id ? ' here' : ''}" data-act="curspot" data-v="${w.id}" aria-label="${w.name}, ${spotOf(i, n, sub).name.toLowerCase()}" style="left:${cx.toFixed(2)}%;top:${cy.toFixed(2)}%;width:${size.toFixed(2)}%;--wall:${normDeco(H.deco[w.id]).wall || roomWall(w, i)};--tilt:${(-a).toFixed(3)}rad">${pic}</button>`;
  }).join('');
  const halls = o.halls || [], full = h => { const q = halls.find(v => v.id === h); return !!q && q.rooms.length >= HALL_MAX; };
  const doors = sub ? '' : WINGS.map(([w, name]) => {
    const [cx, cy] = xy(slotTurn(lay.wings[w])), mine = halls.some(h => h.id === w);
    return mine ? `<button class="cumapwing ${w}${full(w) ? ' full' : ''}" data-act="curhall" data-v="${w}" style="left:${cx.toFixed(2)}%;top:${cy.toFixed(2)}%">${name}</button>`
      : `<button class="cumapwing add ${w}" data-act="curaddhall" data-v="${w}" style="left:${cx.toFixed(2)}%;top:${cy.toFixed(2)}%">Add ${name}</button>`;
  }).join('');
  const mid = picked ? `<b>${picked.name}</b>${halls.length > 1 ? '' : '<small>Tap the room it swaps with</small>'}` : !n && o.name ? `<b>${o.name}</b><small>No exhibits here yet</small>` : here && !here.hall && wings.includes(here) ? `<b>${here.name}</b><small>You are here</small>` : `<b>${o.name || 'Great hall'}</b>`;
  const door = sub ? `<button class="cumapdoor back${full('main') ? ' full' : ''}" data-act="curhall" data-v="main">Great hall</button>` : `<span class="cumapdoor">Way in</span>`;
  return `<div class="cumap${sel ? ' picking' : ''}${sub ? ' sub' : ''}"><span class="cumaphall" style="width:${(hall * 2).toFixed(2)}%">${mid}</span>${door}${doors}${rooms}</div>`;
}

// A painting on the room's plan: the painted one in small, one not painted yet as an empty frame. The frame keeps the
// painting's shape and never runs past its slot (width from the slot's height, capped at the slot's width).
function cell(p, done, on, hot, act) {
  const d = done[p.id], cls = `cucell${on ? ' on' : ''}${hot ? ' hot' : ''}${d ? '' : ' wait'}`, ar = ((p.w || 200) / (p.h || 150)).toFixed(3);
  const pic = d ? paintingSvg(p, d.cols, { cls: 'thumb', label: p.name }) : `<span class="cuempty" aria-hidden="true"></span>`;
  return `<button class="${cls}" data-act="${act}" data-v="${p.id}" style="--ar:${ar}" aria-label="${d ? p.name : 'Empty frame'}">${pic}</button>`;
}
// A room seen from above: the end wall at the top, the left wall up the left, the right wall down the right, the way
// in at the foot. `sel` the painting picked to move, `hot` the one being hung.
export function roomPlan(x, H, done, sel, hot, act) {
  const seq = roomSeq(x, H.order[x.id]), n = seq.length, nl = Math.ceil((n - 1) / 2);
  const left = seq.slice(0, nl), hero = seq[nl], right = seq.slice(nl + 1), rows = Math.max(left.length, right.length);
  let g = `<span class="cuend">${cell(hero, done, sel === hero.id, hot === hero.id, act)}</span>`;
  for (let r = 0; r < rows; r++) {
    const l = left[left.length - 1 - r], rr = right[r];                         // the left wall walks in from the foot; the right walks out from the top
    g += `<span class="cul">${l ? cell(l, done, sel === l.id, hot === l.id, act) : ''}</span><span class="cumid"></span><span class="cur">${rr ? cell(rr, done, sel === rr.id, hot === rr.id, act) : ''}</span>`;
  }
  return `<div class="cuplan${sel ? ' picking' : ''}" style="--rows:${rows};--wall:${normDeco(H.deco[x.id]).wall || 'var(--panel-2)'}"><span class="cutitle">${x.name} exhibit</span>${g}<span class="cudoor">Way in</span></div>`;
}

const price = (n, coins) => (n ? coins(n) : '<b class="free">Free</b>');

// A piece's picture: one cell of assets/decor.webp (8 across, in DECOR's order: hall3d/tools/thumbs.mjs).
const ROWS = Math.ceil(DECOR.length / 8);
export const thumb = p => `<i class="dthumb" style="background-size:800% ${ROWS * 100}%;background-position:${((p.i % 8) * 100 / 7).toFixed(2)}% ${(Math.floor(p.i / 8) * 100 / Math.max(1, ROWS - 1)).toFixed(2)}%" aria-hidden="true"></i>`;
// What stands in a slot of a room ('centre': the middle of the great hall).
export const pieceAt = (H, room, slot) => {
  if (slot === 'centre') return pieceOf(centreOf(H, hallKey(room) || 'main'));
  const dc = normDeco(H.deco[room]); return pieceOf(slot === 'rug' ? dc.rug : dc.at[slot]);
};
const FLOOR_HEX = Object.fromEntries(FLOORS.map(f => [f[0], f[3]]));

// The room seen from above for furnishing: a corner in each corner, a place on each long wall, the floor between.
// tr: what is being tried there before buying ({ slot }): that spot is marked.
function floorPlan(x, H, sel, tr) {
  const dc = normDeco(H.deco[x.id]);
  const slot = (s, cls) => {
    const p = pieceAt(H, x.id, s);
    return `<button class="cuslot ${cls}${sel === s ? ' on' : ''}${p ? ' full' : ''}${tr && tr.slot === s ? ' try' : ''}" data-act="curslot" data-v="${s}" aria-label="${SLOT_NAME[s]}${p ? `: ${p.name}` : ''}">${p ? thumb(p) : '<b>+</b>'}</button>`;
  };
  return `<div class="cufloor fl-${dc.floor || 'oak'}" style="--wall:${dc.wall || 'var(--panel-2)'};--floor:${FLOOR_HEX[dc.floor] || FLOOR_HEX['']}">
    ${slot('c0', 'k0')}${slot('c1', 'k1')}${slot('wl', 'kl')}${slot('wr', 'kw')}${slot('c2', 'k2')}${slot('c3', 'k3')}
    <span class="cudoor">Way in</span></div>`;
}

// The tray orders the saved room's pieces first, followed by the catalog.
// Previewing a piece marks its card without changing its position or availability.
function tray(x, H, slot, o, kinds) {
  const dc = normDeco(H.deco[x.id]), ks = kinds || [slotKind(slot)], here = slot ? pieceAt(H, x.id, slot) : null, cards = [], tr = o.try && o.try.k === 'piece' ? o.try.id : '';
  for (const p of DECOR) {
    if (!ks.includes(p.kind)) continue;
    const spare = spareCount(H, p.id, o.earned), own = ownCount(H, p.id, o.earned), cost = priceOf(p.id);
    const trying = tr === p.id;
    const inRoom = x.hall ? pieceAt(H, x.id, 'centre') === p : dc.rug === p.id || Object.values(dc.at).includes(p.id);
    const move = own > 0 && p.room;
    let tag;
    if (spare > 0) tag = '<b class="free">Yours</b>';
    else if (move) tag = '<b class="free">Move here</b>';
    else if (cost != null) tag = o.coins(cost);
    else continue;
    const rank = inRoom ? -1 : 1 + cost / 1000;
    cards.push([rank, `<button class="cupiece${trying ? ' try' : here && here.id === p.id ? ' here' : ''}" data-act="curput" data-v="${p.id}" data-kind="${p.kind}">${thumb(p)}<b>${p.name}</b><span>${tag}</span></button>`]);
  }
  cards.sort((a, b) => a[0] - b[0]);
  if (o.half) return `<div class="cupieces scroll" data-rk="${ks.join('')}">${cards.map(c => c[1]).join('')}</div>`;
  return `<div class="cutray"><p class="cutrh"><b>${slot === 'rug' ? 'Rugs' : SLOT_NAME[slot]}</b>${here && !tr ? `<button class="cutake" data-act="curtake">Take away</button>` : ''}</p>
    <div class="cupieces scroll">${cards.map(c => c[1]).join('')}</div></div>`;
}

// Wall paint, finish, lettering, flooring and ceiling: each bought for the room it goes in. One not owned yet is tried on
// the room first (o.try: { k, v }).
function swatches(x, H, o) {
  const dc = normDeco(H.deco[x.id]), tr = o.try && o.try.k !== 'piece' ? o.try : null;
  const tag = (key, cost) => (!cost || ownsStyle(H, key, x.id) ? '<b class="free">Yours</b>' : o.coins(stylePrice(key.split(':')[0], cost, x.hall)));
  const st = (k, v) => (tr && tr.k === k && tr.v === v ? ' try' : dc[k] === v ? ' on' : ''), dis = (k, v) => (dc[k] === v && !(tr && tr.k === k) ? ' disabled' : '');
  // Only the equipped style leads. The rest stay in catalog order even while trying styles.
  const lead = (list, k) => list.slice().sort((a, b) => Number(b[0] === dc[k]) - Number(a[0] === dc[k]));
  const wall = lead([['', 'As built', 0], ...WALL_PAINTS], 'wall').map(([c, n, cost]) =>
    `<button class="cuwall${c ? '' : ' orig'}${st('wall', c)}" data-act="curstyle" data-k="wall" data-v="${c}" style="--c:${c || o.asBuiltWall}"${dis('wall', c)}><i></i><span>${n}</span><small>${c ? tag('wall:' + c, cost) : '<b class="free">Free</b>'}</small></button>`).join('');
  const fin = lead(FINISHES, 'fin').map(([k, n, c]) => `<button class="cusw fin-${k || 'plain'}${st('fin', k)}" data-act="curstyle" data-k="fin" data-v="${k}" style="--c:${dc.wall || o.asBuiltWall}"${dis('fin', k)}><i></i><span>${n}</span><small>${tag('fin:' + k, c)}</small></button>`).join('');
  const floors = x.hall ? [['', 'As built', 0, '#eadfc8'], ...FLOORS.slice(1)] : FLOORS;
  const floor = lead(floors, 'floor').map(([k, n, c, hex]) => `<button class="cusw flr-${k || 'oak'}${st('floor', k)}" data-act="curstyle" data-k="floor" data-v="${k}" style="--c:${hex}"${dis('floor', k)}><i></i><span>${n}</span><small>${tag('floor:' + k, c)}</small></button>`).join('');
  const font = lead(FONTS, 'font').map(([k, n, c, fam]) => `<button class="cusw cufont${st('font', k)}" data-act="curstyle" data-k="font" data-v="${k}"${dis('font', k)}><i${fam ? ` style="font-family:'${fam}',var(--font-display)"` : ''}>Aa</i><span>${n}</span><small>${tag('font:' + k, c)}</small></button>`).join('');
  const ceiling = lead(CEILINGS, 'ceiling').map(([k, n, c, hex]) => `<button class="cusw ceil-${k || 'built'}${st('ceiling', k)}" data-act="curstyle" data-k="ceiling" data-v="${k}" style="--c:${hex}"${dis('ceiling', k)}><i></i><span>${n}</span><small>${c ? tag('ceiling:' + k, c) : '<b class="free">Free</b>'}</small></button>`).join('');
  const lights = (list, kind, fallback) => lead(list, kind).map(([k, n, c]) => `<button class="cusw culight ${kind}-${k || fallback}${st(kind, k)}" data-act="curstyle" data-k="${kind}" data-v="${k}"${dis(kind, k)}><i aria-hidden="true"></i><span>${n}</span><small>${c ? tag(kind + ':' + k, c) : '<b class="free">Free</b>'}</small></button>`).join('');
  const height = lead(HEIGHTS, 'height').map(([k, n, c]) => `<button class="cusw height-${k || 'level'}${st('height', k)}" data-act="curstyle" data-k="height" data-v="${k}"${dis('height', k)}><i aria-hidden="true"></i><span>${n}</span><small>${c ? tag('height:' + k, c) : '<b class="free">Free</b>'}</small></button>`).join('');
  const rows = { wall, fin, floor, font, ceiling, height, mood: lights(MOODS, 'mood', 'daylight'), fixture: lights(FIXTURES, 'fixture', 'built') };
  const row = k => `<div class="${k === 'wall' ? 'cuwalls' : 'cuswatch'} scroll" data-rk="${k}">${rows[k]}</div>`;
  return { row, tr };
}
const chipRow = (kinds, on, act) => `<div class="cukinds scroll">${kinds.map(([k, n]) => `<button class="cukind${on === k ? ' on' : ''}" data-act="${act}" data-v="${k}">${n}</button>`).join('')}</div>`;
export const WALL_KINDS = [['wall', 'Paint'], ['fin', 'Finish'], ['font', 'Lettering']], FLOOR_KINDS = [['floor', 'Flooring'], ['rug', 'Rugs']], LIGHT_KINDS = [['mood', 'Mood'], ['fixture', 'Fixtures']];
// Walls: the room's paint, its finish and the lettering of its name.
function wallTab(x, H, o) {
  const { row, tr } = swatches(x, H, o);
  const kinds = x.hall ? WALL_KINDS.slice(0,2) : WALL_KINDS;
  if (o.half) { const sk = kinds.some(k => k[0] === o.sk) ? o.sk : 'wall'; return chipRow(kinds, sk, 'cursk') + row(sk); }
  if (x.hall) return `<p class="cush">Paint</p>${row('wall')}<p class="cush">Finish</p>${row('fin')}${buyBar(tr, o.coins)}`;
  return `<p class="cush">Paint</p>${row('wall')}<p class="cush">Finish</p>${row('fin')}<p class="cush">Lettering</p>${row('font')}${buyBar(tr, o.coins)}`;
}
function lightingTab(x, H, o) {
  const { row, tr } = swatches(x, H, o);
  if (o.half) {
    const lk = o.lk === 'fixture' ? 'fixture' : 'mood';
    return chipRow(LIGHT_KINDS, lk, 'curlk') + row(lk);
  }
  return `<p class="cush">Mood</p>${row('mood')}<p class="cush">Fixtures</p>${row('fixture')}${buyBar(tr, o.coins)}`;
}
function doorsTab(H, o) {
  const tr = o.try?.k === 'door' ? o.try : null;
  const current = H.door || '';
  const doors = DOORS.slice().sort((a, b) => Number(b[0] === current) - Number(a[0] === current));
  const row = doors.map(([id, name, cost, base, trim]) => {
    const active = id === current, trying = tr?.v === id;
    const price = !cost ? '<b class="free">Free</b>' : ownsStyle(H, 'door:' + id, HALL_ROOM.id) ? '<b class="free">Yours</b>' : o.coins(cost);
    return `<button class="cusw door-${id || 'built'}${active ? ' on' : ''}${trying ? ' try' : ''}" data-act="curstyle" data-k="door" data-v="${id}" style="--c:${base};--door-trim:${trim}"${active && !tr ? ' disabled' : ''}><i></i><span>${name}</span><small>${price}</small></button>`;
  }).join('');
  return `<div class="cuswatch scroll" data-rk="door">${row}</div>${o.half ? '' : buyBar(tr, o.coins)}`;
}
// Floor: the flooring, and the rug on it.
function floorTab(x, H, o) {
  const { row, tr } = swatches(x, H, o);
  if (x.hall) return row('floor') + (o.half ? '' : buyBar(tr, o.coins));
  const rug = pieceAt(H, x.id, 'rug'), tp = o.try && o.try.k === 'piece';
  const take = rug && !tp ? '<button class="cutake" data-act="curtake">Take away</button>' : '';
  if (o.half) { const fk = o.fk === 'rug' ? 'rug' : 'floor'; return `<div class="cukrow">${chipRow(FLOOR_KINDS, fk, 'curfk')}${fk === 'rug' ? take : ''}</div>${fk === 'rug' ? tray(x, H, 'rug', o) : row('floor')}`; }
  return `<p class="cush">Flooring</p>${row('floor')}${tray(x, H, 'rug', o)}${buyBar(o.try, o.coins)}`;
}
// Decor: the pieces that stand in a room (along its walls and in its corners), or the great hall's centrepiece.
// In the 3D room the dock chooses a location, leaving the scene clear.
export const decorKinds = x => (x.hall ? ['centre'] : ['side', 'corner']);
function decorTab(x, H, o) {
  const here = o.slot && pieceAt(H, x.id, o.slot), tr = o.try && o.try.k === 'piece' ? o.try : null;
  if (o.half) {
    const take = here && !tr && !o.moveSlot ? '<button class="cutake" data-act="curtake">Take away</button>' : '';
    if (x.hall) return `<div class="cukrow"><p class="cunow">${here ? `<b>${here.name}</b>` : tr ? 'See how it looks, then buy it.' : `Something for the middle of your ${x.area === 'main' ? 'hall' : x.name.toLowerCase()}.`}</p>${take}</div>${tray(x, H, o.slot, o, decorKinds(x))}`;
    // Wall slots first, then the corners as seen from the door. During preview, only offer places the piece fits.
    const source = tr?.slot || o.moveSlot;
    const slots = ['wl', 'wr', ...SLOTS.filter(s => s !== 'wl' && s !== 'wr')].filter(s => !source || slotKind(s) === slotKind(source));
    const spots = slots.map(s => `<button class="cukind cuspotpick${s === o.slot ? ' on' : ''}" data-act="curdockspot" data-v="${s}" aria-pressed="${s === o.slot}">${SLOT_NAME[s]}</button>`).join('');
    const move = o.moveSlot ? '<button class="cutake" data-act="curdockmove">Cancel</button>' : here && !tr ? '<button class="cutake" data-act="curdockmove">Move</button>' : '';
    return `<div class="cukrow cuspotbar">${o.moveSlot ? '<span class="cuspotprompt">Choose a new spot</span>' : ''}<div class="cukinds cuspotrow scroll" role="group" aria-label="Decor locations">${spots}</div>${move}${take}</div>${tray(x, H, o.slot, o, decorKinds(x))}`;
  }
  const c = x.hall ? pieceAt(o.preview, x.id, 'centre') : null, slot = o.slot || (x.hall ? 'centre' : '');
  const left = x.hall ? `<button class="cuslot hallc${slot === 'centre' ? ' on' : ''}${c ? ' full' : ''}${tr ? ' try' : ''}" data-act="curslot" data-v="centre">${c ? thumb(c) : '<b>+</b>'}<span>${x.name}</span></button>` : floorPlan(x, o.preview, slot, tr);
  return `<div class="cufurn"><div class="culeft">${left}</div>
    <div class="curight">${slot ? tray(x, H, slot, o) : '<p class="cusay">Tap a spot to put something there.</p>'}</div></div>${buyBar(tr, o.coins)}`;
}
// A room's paintings in a row, in the order they hang (the dock of the 3D room, which shows the walls themselves).
function artStrip(x, H, done, sel) {
  const seq = roomSeq(x, H.order[x.id]), nl = Math.ceil((seq.length - 1) / 2);
  const part = (name, list) => (list.length ? `<span class="cuwallname">${name}</span>${list.map(p => cell(p, done, sel === p.id, false, 'curpic')).join('')}` : '');
  return `<div class="custrip scroll${sel ? ' picking' : ''}" data-rk="art">${part('Left wall', seq.slice(0, nl))}${part('End wall', [seq[nl]])}${part('Right wall', seq.slice(nl + 1))}</div>`;
}

export const curTabs = x => (x.hall
  ? [['decor', 'Decor'], ['wall', 'Walls'], ...(x.area === 'main' ? [['door', 'Doors']] : [['floor', 'Floor'], ['height', 'Height']]), ['ceiling', 'Ceiling'], ['music', 'Music']]
  : [['art', 'Paintings'], ['wall', 'Walls'], ['decor', 'Decor'], ['floor', 'Floor'], ['ceiling', 'Ceiling'], ['lighting', 'Lighting'], ['music', 'Music']]);

// Trying something before buying it: what it is and its price, Buy or put it back. Nothing is spent until Buy.
const buyBar = (t, coins) => (t ? `<div class="cubuy"><span><b>${t.name}</b><small>${t.sub}</small></span><button class="cubno" data-act="curtryno" aria-label="Put it back"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button class="cubyes" data-act="curbuy">Buy · ${coins(t.cost)}</button></div>` : '');

// What a tap on a cost does is ask first (the app's confirm card); the sheet only shows the price.
// The museum sheet for one room: its rooms to pick from, then what can be done to it, one tab at a time.
// o: { x (the room), wings ([exhibits] in spot order), tab, sel, slot, done, coins (the wallet's drawing), have (drops),
//      earned (room -> its gift is theirs),
//      music (the Music tab's body: the song store, drawn by app.js, which owns the songs),
//      asBuiltWall (the base wall color for this exhibit in the active hall view),
//      try (what is being tried before buying: { k: 'piece' | 'wall' | 'fin' | 'floor' | 'ceiling' | 'font', id or v, slot, name, sub, cost };
//      preview draws it in the floor plan), sk (the dock's Style row: 'wall' | 'fin' | 'floor' | 'font'), half (the sheet takes the foot of the screen, the 3D room shows above it) }
export function curateHtml(H, o) {
  const { x, wings, sel, done, coins } = o;
  const arranging = o.tab === 'spot', tabsOf = arranging ? [] : curTabs(x);
  const tab = arranging || tabsOf.some(t => t[0] === o.tab) ? o.tab : tabsOf[0][0];
  const rooms = arranging ? '' : `<div class="curooms scroll">${[...hallRooms(H), ...wings].map(w => `<button class="cuchip${w.id === x.id ? ' on' : ''}${w.hall ? ' hall' : ''}" data-act="curroom" data-v="${w.id}">${w.name}</button>`).join('')}</div>`;
  const tabs = tabsOf.map(([k, t]) => `<button class="cutab${tab === k ? ' on' : ''}" data-act="curtab" data-v="${k}">${t}</button>`).join('');
  let body = '';
  if (tab === 'art') {
    body = `<p class="cusay">${sel ? 'Now tap the one it trades places with.' : o.half ? 'Tap a painting below to move it.' : 'Drag a painting to a new spot, or tap two to swap.'}</p>${o.half ? artStrip(x, H, done, sel) : roomPlan(x, H, done, sel, null, 'curpic')}`;
  } else if (tab === 'wall') body = wallTab(x, H, o);
  else if (tab === 'lighting') body = lightingTab(x, H, o);
  else if (tab === 'decor') body = decorTab(x, H, o);
  else if (tab === 'floor') body = floorTab(x, H, o);
  else if (tab === 'door') body = doorsTab(H, o);
  else if (tab === 'ceiling' || tab === 'height') {
    const { row, tr } = swatches(x, H, o);
    body = row(tab) + (o.half ? '' : buyBar(tr, coins));
  } else if (tab === 'music') body = o.music || '';
  else if (arranging) {
    const halls = hallsOf(H, wings), hv = halls.find(h => h.id === o.hallv) || halls.find(h => (x.hall ? h.id === x.area : h.rooms.includes(x))) || halls[0];
    const picked = o.spot && wings.find(w => w.id === o.spot), from = picked && hallOfRoom(H, picked.id);
    // the halls that are theirs: a tap shows that hall's map; with a room picked up, a tap (or a drop) moves it there
    const chips = halls.length > 1 ? `<div class="cuhalls${picked ? ' picking' : ''}">${halls.map(h => `<button class="cuhall${h === hv ? ' on' : ''}${h.rooms.length >= HALL_MAX ? ' full' : ''}" data-act="curhall" data-v="${h.id}">${h.name}</button>`).join('')}</div>` : '';
    const say = picked ? (halls.length > 1 ? `Move <b>${picked.name}</b> to:` : 'Now tap the room it swaps with.') : halls.length > 1 ? 'Tap an exhibit, then where it goes. Or drag it there.' : `Drag an exhibit to a new spot, or tap two to swap. ${price(CUR.wing, coins)}`;
    const to = picked && halls.length > 1 ? `<div class="cumove">${halls.filter(h => h.id !== from).map(h => (h.rooms.length >= HALL_MAX ? `<button class="cumoveto" disabled>${h.name} <small>full</small></button>` : `<button class="cumoveto" data-act="curmove" data-v="${h.id}">${h.name} ${price(0, coins)}</button>`)).join('')}</div>` : '';
    const foot = picked ? '' : `<p class="cunote">${halls.length < HALLS.length ? `Each hall holds ${HALL_MAX} exhibits. A new wing is ${coins(CUR.hall)}.` : `Each hall holds ${HALL_MAX} exhibits.`}</p>`;
    body = `${chips}<p class="cusay">${say}</p>${to}${hallMap(hv.rooms, H, done, o.spot, x, { id: hv.id, name: hv.name, halls, coins })}${foot}`;
  }
  return `<div class="unl cu${o.half ? ' half' : ''} t-${tab} n${tabsOf.length}" role="dialog" aria-label="${arranging ? 'Arrange exhibits' : 'Decorate'}"><div class="unlcard">
    <button class="shopx" data-act="curclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="cuh">${arranging ? 'Arrange exhibits' : 'Decorate'}</p>${rooms}${tabs ? `<div class="cutabs">${tabs}</div>` : ''}
    <div class="cubody${tab === 'music' ? ' scroll' : ''}">${body}</div>
    <p class="cuhave">You have ${coins(o.have)}</p>
  </div>${o.half ? buyBar(o.try, coins) : ''}</div>`;
}

// Hanging a painting just finished: its room's plan with it lit; a tap (or a drag) on a spot moves it there. Free.
export function hangHtml(H, o) {
  const { x, p, sel, done, coins, three } = o;
  return `<div class="unl cu hang${three ? ' three' : ''}" role="dialog" aria-label="Choose where to hang"><div class="unlcard">
    ${three ? '' : '<button class="shopx" data-act="hangclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'}
    <p class="cuh">${three ? 'Hang your first three' : 'Choose where to hang'}</p><p class="cusay">${three ? 'Drag to rearrange' : `Drag it or tap a spot. ${price(0, coins)}`}</p>
    ${three ? roomPlan(x, H, done, sel, p.id, 'hangpic').replace('>Way in<', '><') : roomPlan(x, H, done, sel, p.id, 'hangpic')}
    <button class="big pmgo next" data-act="hanggo">${three ? 'Done' : 'Hang it ›'}</button>
  </div></div>`;
}
