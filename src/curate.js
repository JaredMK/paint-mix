// Perfect Palette: arranging the museum. Where each finished painting hangs in its room, which spot of the round hall
// each room (wing) takes, and how each room is done up: its wall paint, benches and plants. Every change costs paint
// drops but moving paintings about within a room, which is free; every purchase is confirmed first (the app's ask card).
// A prettier room draws more visitors (src/hall.js wingPull).
// The prices are never shown as a formula, only as the cost on each button.
//
// Pure: the app hands in the save's hall (S.hall: wings, order, deco, hung) and the finished paintings; nothing here
// writes the save. The 3D hall reads the same order and decor (hall3d/src/plan.js seqOf, beautyOf: kept in step).
import { paintingSvg } from './paintings.js';

// The prices, in drops.
export const CUR = { move: 0, wing: 40, wall: 60, bench: 50, plant: 30, benchMax: 2, plantMax: 4, pull: 0.08 };
// Wall paints: the game's own inks (no muted museum green).
export const WALL_PAINTS = [['#b23a24', 'Vermilion'], ['#2a52b8', 'Cobalt'], ['#c9781c', 'Ochre'], ['#7a3f8c', 'Plum'], ['#26386a', 'Navy'], ['#3f8f5a', 'Leaf'], ['#a8455f', 'Rose'], ['#4d4a46', 'Slate']];

// How pretty a room is: a painted wall, each bench, each plant (hall3d/src/plan.js beautyOf, the same).
export const beautyOf = dc => (dc ? (dc.wall ? 1 : 0) + Math.min(CUR.benchMax, dc.bench | 0) + Math.min(CUR.plantMax, dc.plant | 0) : 0);
// What it does to the room's visitors: each point of beauty brings 8% more.
export const beautyPull = dc => 1 + CUR.pull * beautyOf(dc);

// The save's hall, its museum fields made sure of (an old save has none).
export function curFields(H) {
  if (!Array.isArray(H.wings)) H.wings = [];
  if (!H.order || typeof H.order !== 'object') H.order = {};
  if (!H.deco || typeof H.deco !== 'object') H.deco = {};
  if (!H.hung || typeof H.hung !== 'object') H.hung = {};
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

const DOT = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>`;
const ARROW = deg => `<svg class="cuarr" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="cuo"/><g transform="rotate(${-deg} 20 20)"><path d="M20 30V9M13 16l7-7 7 7" class="cua"/></g><rect x="15" y="34" width="10" height="5" rx="1.5" class="cud"/></svg>`;

// A painting on the room's plan: the painted one in small, one not painted yet as an empty frame. The frame keeps the
// painting's shape and never runs past its slot (width from the slot's height, capped at the slot's width).
function cell(p, done, on, hot, act) {
  const d = done[p.id], cls = `cucell${on ? ' on' : ''}${hot ? ' hot' : ''}${d ? '' : ' wait'}`, ar = ((p.w || 200) / (p.h || 150)).toFixed(3);
  const pic = d ? paintingSvg(p, d.cols, { cls: 'thumb', label: p.name }) : `<span class="cuempty" aria-hidden="true"></span>`;
  return `<button class="${cls}" data-act="${act}" data-v="${p.id}" style="--ar:${ar}" aria-label="${d ? p.name : `${p.name}: not painted yet`}">${pic}</button>`;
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
  return `<div class="cuplan${sel ? ' picking' : ''}" style="--rows:${rows};--wall:${(H.deco[x.id] && H.deco[x.id].wall) || 'var(--panel-2)'}"><span class="cutitle">${x.name} exhibit</span>${g}<span class="cudoor">Way in</span></div>`;
}

const price = (n, coins) => (n ? coins(n) : '<b class="free">Free</b>');
// What a tap on a cost does is ask first (the app's confirm card); the sheet only shows the price.
// The museum sheet for one room: its rooms to pick from, then what can be done to it, one tab at a time.
// o: { x (the room), wings ([exhibits] in spot order), tab, sel, done, coins (the wallet's drawing), have (drops),
//      music (the Music tab's body: the song store, drawn by app.js, which owns the songs) }
export function curateHtml(H, o) {
  const { x, wings, tab, sel, done, coins } = o, dc = H.deco[x.id] || {};
  const rooms = wings.length > 1 ? `<div class="curooms scroll">${wings.map(w => `<button class="cuchip${w === x ? ' on' : ''}" data-act="curroom" data-v="${w.id}">${w.name}</button>`).join('')}</div>` : '';
  const tabs = [['art', 'Paintings'], ['wall', 'Walls'], ['furn', 'Benches'], ['music', 'Music'], ['spot', 'Room spot']]
    .map(([k, t]) => `<button class="cutab${tab === k ? ' on' : ''}" data-act="curtab" data-v="${k}">${t}</button>`).join('');
  let body = '';
  if (tab === 'art') {
    body = `<p class="cusay">${sel ? 'Now tap where it goes, or drag it there.' : 'Drag a painting to a new spot, or tap two to swap.'}</p>${roomPlan(x, H, done, sel, null, 'curpic')}`;
  } else if (tab === 'wall') {
    const now = dc.wall || '';
    body = `<p class="cusay">Paint the walls. ${price(CUR.wall, coins)}</p><div class="cuwalls">${WALL_PAINTS.map(([c, n]) => `<button class="cuwall${now === c ? ' on' : ''}" data-act="curwall" data-v="${c}" style="--c:${c}"${now === c ? ' disabled' : ''}><i></i><span>${n}</span></button>`).join('')}
      <button class="cuwall orig${now ? '' : ' on'}" data-act="curwall" data-v=""${now ? '' : ' disabled'}><i></i><span>As built</span></button></div>`;
  } else if (tab === 'furn') {
    const row = (k, name, max, cost) => {
      const n = Math.min(max, dc[k] | 0);
      return `<div class="cufurn"><span class="cufn"><b>${name}</b><span class="cudots">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}">${DOT}</i>`).join('')}</span></span>
        <button class="cuminus" data-act="curfurn" data-k="${k}" data-v="-1"${n ? '' : ' disabled'} aria-label="One less">−</button>
        <button class="cuplus" data-act="curfurn" data-k="${k}" data-v="1"${n < max ? '' : ' disabled'}>Add ${coins(cost)}</button></div>`;
    };
    body = `<p class="cusay">A nicer room brings more visitors.</p>${row('bench', 'Benches', CUR.benchMax, CUR.bench)}${row('plant', 'Plants', CUR.plantMax, CUR.plant)}`;
  } else if (tab === 'music') {
    body = o.music || '';
  } else {
    const k = wings.indexOf(x);
    body = `<p class="cusay">Pick a spot for ${x.name}. The room there swaps with it. ${price(CUR.wing, coins)}</p><div class="cuspots">${wings.map((w, i) => {
      const s = spotOf(i, wings.length);
      return `<button class="cuspot${i === k ? ' on' : ''}" data-act="curspot" data-v="${i}"${i === k ? ' disabled' : ''}>${ARROW(s.yaw)}<span><b>${s.name}</b><small>${w.name}</small></span></button>`;
    }).join('')}</div>`;
  }
  return `<div class="unl cu" role="dialog" aria-label="Arrange your museum"><div class="unlcard">
    <button class="shopx" data-act="curclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <p class="cuh">Your museum</p>${rooms}<div class="cutabs">${tabs}</div><div class="cubody">${body}</div>
    <p class="cuhave">You have ${coins(o.have)}</p>
  </div></div>`;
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
