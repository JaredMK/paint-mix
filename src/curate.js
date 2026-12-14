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
import { DECOR, FINISHES, FLOORS, FONTS, SLOT_NAME, WALL_COST, delivery, normDeco, ownCount, ownsStyle, pieceOf, priceOf, slotKind, spareCount } from './decor.js';

// The prices, in drops (wall paints, pieces, finishes and floors: src/decor.js). pull: each point of a room's charm brings 8%
// more visitors (src/decor.js charmOf, src/hall.js wingPull).
export const CUR = { move: 0, wing: 40, pull: 0.08 };
// Wall paints: the game's own inks (no muted museum green). Each bought once, then free in any room.
export const WALL_PAINTS = [['#b23a24', 'Vermilion'], ['#2a52b8', 'Cobalt'], ['#c9781c', 'Ochre'], ['#7a3f8c', 'Plum'], ['#26386a', 'Navy'], ['#3f8f5a', 'Leaf'], ['#a8455f', 'Rose'], ['#4d4a46', 'Slate'],
  ['#2f7a86', 'Teal'], ['#e6d8b8', 'Parchment'], ['#23252b', 'Ink black'], ['#b5532a', 'Terracotta']];

// The save's hall, its museum fields made sure of (an old save has none).
export function curFields(H) {
  if (!Array.isArray(H.wings)) H.wings = [];
  if (!H.order || typeof H.order !== 'object') H.order = {};
  if (!H.deco || typeof H.deco !== 'object') H.deco = {};
  if (!H.hung || typeof H.hung !== 'object') H.hung = {};
  if (!H.own || typeof H.own !== 'object') H.own = {};
  if (typeof H.centre !== 'string') H.centre = '';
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
// (hall3d/src/plan.js slotYaw). Its name and the angle for its little arrow.
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
export function spotOf(k, n) {
  const N0 = Math.max(8, n + 2), N = N0 % 2 ? N0 + 1 : N0, step = 360 / N;
  const yaw = k === 0 ? 0 : (k % 2 ? -1 : 1) * step * Math.ceil(k / 2);
  const name = k === 0 ? 'Straight ahead' : `${ORD[Math.ceil(k / 2) - 1] || Math.ceil(k / 2) + 'th'} on the ${k % 2 ? 'right' : 'left'}`;
  return { yaw, name };
}

const ARROW = deg => `<svg class="cuarr" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="cuo"/><g transform="rotate(${-deg} 20 20)"><path d="M20 30V9M13 16l7-7 7 7" class="cua"/></g><rect x="15" y="34" width="10" height="5" rx="1.5" class="cud"/></svg>`;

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
  if (slot === 'centre') return pieceOf(H.centre);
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
    ${slot('c0', 'k0')}${slot('c1', 'k1')}${slot('wl', 'kl')}${slot('rug', 'kr')}${slot('wr', 'kw')}${slot('c2', 'k2')}${slot('c3', 'k3')}
    <span class="cudoor">Way in</span></div>`;
}

// What can go in the slot picked: the player's own spare pieces first (free), then the shop's, then the gifts still to earn.
// o.earned(room): that exhibit's gift is theirs; o.roomName(room). A piece of the shop's is tried in the room first
// (o.try: { id }): the app's buy bar buys it.
function tray(x, H, slot, o) {
  const kind = slotKind(slot), here = pieceAt(H, x.id, slot), day = o.day, cards = [], tr = o.try && o.try.k === 'piece' ? o.try.id : '';
  for (const p of DECOR) {
    if (p.kind !== kind) continue;
    const spare = spareCount(H, p.id, o.earned), own = ownCount(H, p.id, o.earned), cost = priceOf(p.id, day);
    const deal = delivery(day).find(d => d.id === p.id), trying = tr === p.id;
    if (here && here.id === p.id && spare <= 0 && cost == null) continue;
    let tag, rank, off = false;
    if (spare > 0 && !trying) { tag = '<b class="free">Yours</b>'; rank = 0; }
    else if (cost != null) { tag = `${deal && deal.was ? `<s>${deal.was}</s> ` : ''}${o.coins(cost)}`; rank = (deal ? 0.8 : 1) + cost / 1000; }
    else if (own > 0) { tag = '<b class="free">Move here</b>'; rank = 0.5; }
    else if (p.room) { tag = `<small>Paint half of ${o.roomName(p.room)}</small>`; rank = 3; off = true; }
    else continue;                                                       // a rare piece that did not come today
    cards.push([rank, `<button class="cupiece${off ? ' lock' : ''}${trying ? ' try' : here && here.id === p.id ? ' here' : ''}" data-act="curput" data-v="${p.id}"${off ? ' disabled' : ''}>${deal && rank >= 0.8 && rank < 3 ? `<em>${p.rare ? 'Rare' : 'Today'}</em>` : ''}${thumb(p)}<b>${p.name}</b><span>${tag}</span></button>`]);
  }
  cards.sort((a, b) => a[0] - b[0]);
  if (o.half) return `<div class="cupieces scroll" data-rk="${kind}">${cards.map(c => c[1]).join('')}</div>`;
  return `<div class="cutray"><p class="cutrh"><b>${SLOT_NAME[slot]}</b>${here && !tr ? `<button class="cutake" data-act="curtake">Take away</button>` : ''}</p>
    <div class="cupieces scroll">${cards.map(c => c[1]).join('')}</div></div>`;
}

// Today's delivery: three pieces, the same all day, one of them never sold in the shop. A tap tries one in the room.
function deliveryRow(o) {
  return `<div class="cudeliv"><p class="cush">Today's delivery</p><div class="cudrow">${delivery(o.day).map(d => {
    const p = pieceOf(d.id);
    return `<button class="cudeal${o.try && o.try.id === p.id ? ' try' : ''}" data-act="curdeliv" data-v="${p.id}" aria-label="${p.name}">${p.rare ? '<em>Rare</em>' : ''}${thumb(p)}<span>${o.coins(d.cost)}</span></button>`;
  }).join('')}</div></div>`;
}

// Walls, finish and floor: each bought once, then free in every room. One not owned yet is tried on the room first
// (o.try: { k, v }).
function styleTab(x, H, o) {
  const dc = normDeco(H.deco[x.id]), tr = o.try && o.try.k !== 'piece' ? o.try : null;
  const tag = (key, cost) => (!cost || ownsStyle(H, key) ? '<b class="free">Yours</b>' : o.coins(cost));
  const st = (k, v) => (tr && tr.k === k && tr.v === v ? ' try' : dc[k] === v ? ' on' : ''), dis = (k, v) => (dc[k] === v && !(tr && tr.k === k) ? ' disabled' : '');
  const walls = `<button class="cuwall orig${st('wall', '')}" data-act="curstyle" data-k="wall" data-v=""${dis('wall', '')}><i></i><span>As built</span><small><b class="free">Free</b></small></button>`
    + WALL_PAINTS.map(([c, n]) => `<button class="cuwall${st('wall', c)}" data-act="curstyle" data-k="wall" data-v="${c}" style="--c:${c}"${dis('wall', c)}><i></i><span>${n}</span><small>${tag('wall:' + c, WALL_COST)}</small></button>`).join('');
  const fins = FINISHES.map(([k, n, c]) => `<button class="cusw fin-${k || 'plain'}${st('fin', k)}" data-act="curstyle" data-k="fin" data-v="${k}" style="--c:${dc.wall || '#8a7a62'}"${dis('fin', k)}><i></i><span>${n}</span><small>${tag('fin:' + k, c)}</small></button>`).join('');
  const floors = FLOORS.map(([k, n, c, hex]) => `<button class="cusw flr-${k || 'oak'}${st('floor', k)}" data-act="curstyle" data-k="floor" data-v="${k}" style="--c:${hex}"${dis('floor', k)}><i></i><span>${n}</span><small>${tag('floor:' + k, c)}</small></button>`).join('');
  const fonts = FONTS.map(([k, n, c, fam]) => `<button class="cusw cufont${st('font', k)}" data-act="curstyle" data-k="font" data-v="${k}"${dis('font', k)}><i${fam ? ` style="font-family:'${fam}',var(--font-display)"` : ''}>Aa</i><span>${n}</span><small>${tag('font:' + k, c)}</small></button>`).join('');
  if (o.half) {                                                          // the dock: one row at a time
    const sk = STYLE_KINDS.some(k => k[0] === o.sk) ? o.sk : 'wall';
    const chips = STYLE_KINDS.map(([k, n]) => `<button class="cukind${sk === k ? ' on' : ''}" data-act="cursk" data-v="${k}">${n}</button>`).join('');
    const row = sk === 'wall' ? `<div class="cuwalls scroll" data-rk="wall">${walls}</div>` : `<div class="cuswatch scroll" data-rk="${sk}">${sk === 'fin' ? fins : sk === 'floor' ? floors : fonts}</div>`;
    return `<div class="cukinds scroll">${chips}</div>${row}`;
  }
  return `<p class="cush">Walls</p><div class="cuwalls scroll">${walls}</div><p class="cush">Wall finish</p><div class="cuswatch scroll">${fins}</div><p class="cush">Floor</p><div class="cuswatch scroll">${floors}</div><p class="cush">Lettering</p><div class="cuswatch scroll">${fonts}</div>`;
}
const STYLE_KINDS = [['wall', 'Walls'], ['fin', 'Finish'], ['floor', 'Floor'], ['font', 'Lettering']];
// The spots of a room by what goes in them (the dock's chips; the app steps through a kind's spots).
export const SPOT_KINDS = [['side', 'Walls', ['wl', 'wr']], ['corner', 'Corners', ['c0', 'c1', 'c2', 'c3']], ['rug', 'Rug', ['rug']], ['centre', 'Great hall', ['centre']]];
// Furnishing in the 3D room: the room itself shows the spots (a tap or a drag there), so the dock is only what kind of
// spot, and what can go in the one picked.
function furnDock(x, H, o) {
  const here = o.slot && pieceAt(H, x.id, o.slot), tr = o.try && o.try.k === 'piece', kind = o.slot ? slotKind(o.slot) : '', today = delivery(o.day).map(d => pieceOf(d.id).kind);
  const chips = SPOT_KINDS.map(([k, n, slots]) => `<button class="cukind${kind === k ? ' on' : ''}${today.includes(k) ? ' new' : ''}" data-act="curkind" data-v="${k}">${kind === k && slots.length > 1 ? SLOT_NAME[o.slot] : n}</button>`).join('');
  return `<div class="cukrow"><div class="cukinds scroll">${chips}</div>${here && !tr ? '<button class="cutake" data-act="curtake">Take away</button>' : ''}</div>${o.slot ? tray(x, H, o.slot, o) : ''}`;
}

// Trying something before buying it: what it is and its price, Buy or put it back. Nothing is spent until Buy.
const buyBar = (t, coins) => (t ? `<div class="cubuy"><span><b>${t.name}</b><small>${t.sub}</small></span><button class="cubno" data-act="curtryno" aria-label="Put it back"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button class="cubyes" data-act="curbuy">Buy · ${coins(t.cost)}</button></div>` : '');

// What a tap on a cost does is ask first (the app's confirm card); the sheet only shows the price.
// The museum sheet for one room: its rooms to pick from, then what can be done to it, one tab at a time.
// o: { x (the room), wings ([exhibits] in spot order), tab, sel, slot, done, coins (the wallet's drawing), have (drops),
//      day (today, src/decor.js dayKey), earned (room -> its gift is theirs), roomName (room -> its name),
//      music (the Music tab's body: the song store, drawn by app.js, which owns the songs),
//      try (what is being tried before buying: { k: 'piece' | 'wall' | 'fin' | 'floor', id or v, slot, name, sub, cost };
//      H then already has it in place), sk (the dock's Style row: 'wall' | 'fin' | 'floor' | 'font'), half (the sheet takes the foot of the screen, the 3D room shows above it) }
export function curateHtml(H, o) {
  const { x, wings, tab, sel, done, coins } = o;
  const rooms = wings.length > 1 ? `<div class="curooms scroll">${wings.map(w => `<button class="cuchip${w === x ? ' on' : ''}" data-act="curroom" data-v="${w.id}">${w.name}</button>`).join('')}</div>` : '';
  const tabs = [['art', 'Paintings'], ['furn', 'Furnish'], ['style', 'Style'], ['music', 'Music'], ['spot', 'Room spot']]
    .map(([k, t]) => `<button class="cutab${tab === k ? ' on' : ''}" data-act="curtab" data-v="${k}">${t}</button>`).join('');
  let body = '';
  if (tab === 'art') {
    body = `<p class="cusay">${sel ? 'Now tap where it goes, or drag it there.' : 'Drag a painting to a new spot, or tap two to swap.'}</p>${roomPlan(x, H, done, sel, null, 'curpic')}`;
  } else if (tab === 'furn' && o.half) {
    body = furnDock(x, H, o);
  } else if (tab === 'furn') {
    const c = pieceOf(H.centre), tr = o.try && o.try.k === 'piece' ? o.try : null;
    body = `<div class="cufurn"><div class="culeft">${floorPlan(x, H, o.slot, tr)}
      <button class="cuslot hallc${o.slot === 'centre' ? ' on' : ''}${c ? ' full' : ''}${tr && tr.slot === 'centre' ? ' try' : ''}" data-act="curslot" data-v="centre">${c ? thumb(c) : '<b>+</b>'}<span>Great hall</span></button></div>
      <div class="curight">${deliveryRow(o)}${o.slot ? tray(x, H, o.slot, o) : '<p class="cusay">Tap a spot to put something there.</p>'}</div></div>${buyBar(tr, coins)}`;
  } else if (tab === 'style') {
    body = styleTab(x, H, o) + (o.half ? '' : buyBar(o.try && o.try.k !== 'piece' ? o.try : null, coins));
  } else if (tab === 'music') {
    body = o.music || '';
  } else {
    const k = wings.indexOf(x);
    body = `<p class="cusay">Pick a spot for ${x.name}. The room there swaps with it. ${price(CUR.wing, coins)}</p><div class="cuspots">${wings.map((w, i) => {
      const s = spotOf(i, wings.length);
      return `<button class="cuspot${i === k ? ' on' : ''}" data-act="curspot" data-v="${i}"${i === k ? ' disabled' : ''}>${ARROW(s.yaw)}<span><b>${s.name}</b><small>${w.name}</small></span></button>`;
    }).join('')}</div>`;
  }
  return `<div class="unl cu${o.half ? ' half' : ''} t-${tab}" role="dialog" aria-label="Arrange your museum"><div class="unlcard">
    <button class="shopx" data-act="curclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="cuh">Your museum</p>${rooms}<div class="cutabs">${tabs}</div><div class="cubody">${body}</div>
    <p class="cuhave">You have ${coins(o.have)}</p>
  </div>${o.half ? buyBar(o.try, coins) : ''}</div>`;
}

// Hanging a painting just finished: its room's plan with it lit; a tap (or a drag) on a spot moves it there. Free.
export function hangHtml(H, o) {
  const { x, p, sel, done, coins } = o;
  return `<div class="unl cu hang" role="dialog" aria-label="Choose where to hang"><div class="unlcard">
    <button class="shopx" data-act="hangclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="cuh">Choose where to hang</p><p class="cusay">Drag it or tap a spot. ${price(0, coins)}</p>
    ${roomPlan(x, H, done, sel, p.id, 'hangpic')}
    <button class="big pmgo next" data-act="hanggo">Hang it ›</button>
  </div></div>`;
}
