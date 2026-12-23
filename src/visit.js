// A friend's museum, opened from a visit link (?visit=CODE, src/boot.js): the 3D hall, read only.
// No game here: nothing is saved, nothing painted, no drops. The snapshot is the museum as it was when it was shared.
import { EXHIBITS_ALL } from './exhibits.js';
import { hallPicture } from './hallpics.js';
import { prefs } from './prefs.js';
import { APP_STORE_URL } from './platform.js';
import { fetchMuseum } from './museum.js';

const app = document.getElementById('app');
const GAME = './';                                                // the game itself, until the App Store link exists
const getUrl = () => APP_STORE_URL || GAME;
const GET = `<a class="big yel vgo" href="${getUrl()}">Get Perfect Palette</a>`;

function card(title, line, more = '') {
  document.body.classList.remove('h3on');
  app.innerHTML = `<div class="scr visit"><div class="vcard"><h2>${title}</h2>${line ? `<p>${line}</p>` : ''}${more}</div></div>`;
}
function glOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

export async function start(code) {
  document.title = 'A friend’s museum · Perfect Palette';
  card('Opening the museum…', '');
  const r = await fetchMuseum(code);
  if (r.err) {
    const why = r.err === 'net' ? 'Could not reach the museum. Check your connection and try again.' : 'This museum link doesn’t work any more.';
    const again = r.err === 'net' ? `<button class="big ink" type="button" data-v="again">Try again</button>` : '';
    card(r.err === 'net' ? 'No connection' : 'Museum not found', why, `<div class="vrow">${again}${GET}</div>`);
    const b = app.querySelector('[data-v="again"]'); if (b) b.addEventListener('click', () => start(code));
    return;
  }
  if (!glOk()) { card('Can’t show the museum', 'This browser can’t draw the 3D museum.', `<div class="vrow">${GET}</div>`); return; }
  const s = r.snap, have = new Set(EXHIBITS_ALL.map(x => x.id));
  const open = s.open.filter(id => have.has(id));
  if (!open.length) { card('Museum not found', 'This museum link doesn’t work any more.', `<div class="vrow">${GET}</div>`); return; }
  let h3;
  try { h3 = await import('./hall3d.js'); } catch (e) { card('No connection', 'Could not load the museum. Try again.', `<div class="vrow">${GET}</div>`); return; }
  app.innerHTML = `<div class="scr hall h3 visit3"><div class="h3chip">${GET}</div></div>`;
  document.body.classList.add('h3on');
  try {
    h3.openHall({
      exhibits: EXHIBITS_ALL, open, done: s.done, draw: (p, d, px) => hallPicture(p, d, px, false), sound: !!prefs.sfx, hint: true,
      order: s.order, deco: s.deco, centre: s.centre, door: s.door, centres: s.centres, areas: s.areas, spots: s.spots, focus: null, enter: true, decoRoom: null, trySlot: null,
      visit: { hall: 'A friend’s museum', by: 'your friend' },
      leave: () => { location.href = GAME; },
      quick: () => {}
    });
  } catch (e) {
    try { h3.closeHall(); } catch (e2) { /* no matter */ }
    card('Can’t show the museum', 'Something went wrong drawing it.', `<div class="vrow">${GET}</div>`);
  }
}
