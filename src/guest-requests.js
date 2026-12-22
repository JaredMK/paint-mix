import { GUESTS, tipGuest } from './guests.js';
import { exhibitOf, findPainting, ptReleased } from './exhibits.js';
import { ECON, earn } from './econ.js';
import { FLOORS, SLOT_NAME, SLOTS, normDeco, ownsStyle, pieceOf, placedAll, priceOf, slotKind, spareCount, stylePrice } from './decor.js';
import { WALL_PAINTS, pieceAt } from './curate.js';

// Old saves can have a framed result without an explicit hang. The first-time result
// still waiting for the player to pick a spot is the one exception.
export const onWall = (s, id) => !!s.pt.done[id] && (s.hall.hung[id] || s.pt.last?.id !== id || !s.pt.last.first);

export function requestFor(s, i, freeDue) {
  const g = GUESTS[i], { ex, target, kind } = g, h = s.hall;
  const r = { sub: g.room, button: 'Preview', met: false, cost: 0, disabled: !exhibitOf(ex) || (ex !== 'first' && !s.econ.open[ex]) };
  if (kind === 'hang') {
    r.label = findPainting(target).name;
    r.met = onWall(s, target);
    r.button = s.pt.done[target] ? 'Hang painting' : s.pt.cur[target] ? 'Keep painting' : 'Start painting';
    if (!ptReleased(target) && !r.met) r.disabled = true;
  } else if (kind === 'open') {
    r.label = 'Van Gogh';
    r.met = !!s.econ.open[target];
    r.button = 'Open exhibit';
    r.sub = 'New exhibit';
    if (!r.met) {
      r.cost = ECON.exhibit;
      if (!exhibitOf(target) || freeDue) r.disabled = true;
    }
  } else if (kind === 'piece') {
    r.label = pieceOf(target).name;
    r.button = 'Choose a spot';
    r.met = placedAll(h).some(([id, room]) => id === target && room === ex);
    r.cost = h.own[target] ? 0 : priceOf(target);
    r.sub = r.met ? g.room : 'Either side wall';
  } else {
    const row = (kind === 'wall' ? WALL_PAINTS : FLOORS).find(([id]) => id === target);
    r.label = row[1];
    r.met = normDeco(h.deco[ex])[kind] === target;
    if (!r.met && !ownsStyle(h, kind + ':' + target, ex)) r.cost = stylePrice(kind, row[2], false);
    const color = kind === 'wall' ? target : row[3];
    r.art = `<span class="sg-sample" style="background-color:${color}"></span>`;
  }
  if (r.met) r.button = 'Collect tip';
  if (r.disabled) r.button = kind === 'open' && freeDue ? 'Pick a free exhibit first' : 'Currently unavailable';
  return r;
}

export function collectTip(s, i) {
  const r = requestFor(s, i, false);
  return earn(s.econ, tipGuest(s.guests, i, !r.disabled && r.met), 'guest');
}

// Use the ordinary room camera and temporary decoration plan. No purchase, displacement
// or inventory change happens until the user commits the preview.
export function previewGuest(s, i, gift) {
  const g = GUESTS[i], x = exhibitOf(g.ex);
  if (!x || (g.ex !== 'first' && !s.econ.open[g.ex])) return null;
  const k = gift ? 'piece' : g.kind;
  const base = { x, guest: i, gift, tab: k, slot: null };
  if (k !== 'piece') return { ...base, try: { k, v: g.target } };
  const id = gift ? 'sg' + i : g.target;
  const { kind } = pieceOf(id);
  const slots = kind === 'rug' ? ['rug'] : SLOTS.filter(a => slotKind(a) === kind);
  const slot = slots.find(a => !pieceAt(s.hall, x.id, a)) || slots[0];
  const move = spareCount(s.hall, id) <= 0 && placedAll(s.hall).find(a => a[0] === id);
  return { ...base, tab: kind === 'rug' ? 'floor' : 'decor', fk: kind, slots, slot, move, try: { k, id, slot } };
}

export function previewHtml(s, c, half, coins) {
  const g = GUESTS[c.guest], r = requestFor(s, c.guest, false);
  const old = c.slot && pieceAt(s.hall, c.x.id, c.slot);
  const from = c.move && exhibitOf(c.move[1]);
  const notice = [c.move ? `Move from ${from?.name || 'another room'}.` : '', old ? `Put ${old.name} in storage.` : ''].filter(Boolean).join(' ');
  const choices = (c.slots || []).map(slot =>
    `<button data-act="gbslot" aria-pressed="${slot === c.slot}" data-v="${slot}">${SLOT_NAME[slot]}</button>`).join('');
  return `<div class="unl cu sg-preview${half ? ' half' : ''}" role="dialog" aria-label="Preview">
    <div class="unlcard">
      <h3>${c.gift ? g.gift : r.label} · ${g.room}</h3>
      ${choices ? `<div class="sg-slots">${choices}</div>` : ''}
      ${notice ? `<p>${notice}</p>` : ''}
      <div class="sg-options"><button data-act="gbcancel">Cancel</button>
      <button data-act="gbconfirm">${c.gift ? 'Place gift' : (c.slot ? 'Place' : 'Apply') + ' +' + coins(g.pay)}</button></div>
    </div></div>`;
}
