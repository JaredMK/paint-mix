// The hall's buttons and cards, in the game's own Print Shop look: parchment, navy ink, Titan One and Karla.
// They sit over the hall and never draw any of it. Everything they show is read from the plan and the visitor's place.
// Every class is prefixed h3- (C below) so the game's own stylesheet never reaches in.
import { K, TIERS, at } from './plan.js';
import { persona, nextLine } from './talk.js';

const NS = 'http://www.w3.org/2000/svg';
const STONE = '#e6dcc4';
const FRAME_INK = ['#2b2623', '#8a5a2c', '#c3c7cd', '#d9a520'];      // plain, wood, silver, gold: for the small marks only
const AH = K.archW / 2;
const C = s => String(s).split(/\s+/).filter(Boolean).map(t => 'h3-' + t).join(' ');

function el(tag, cls, ...kids) {
  const e = document.createElement(tag);
  if (cls) e.className = C(cls);
  for (const k of kids) if (k != null) e.append(k);
  return e;
}
function button(cls, label, ...kids) {
  const b = el('button', cls, ...kids);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  return b;
}
function svg(tag, attrs) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, k === 'class' ? C(attrs[k]) : attrs[k]);
  return e;
}
const IC = {
  back: ['M15 5l-7 7 7 7'], next: ['M9 5l7 7-7 7'], close: ['M6 6l12 12M18 6L6 18'], more: ['M7 14.5l5-5 5 5'],
  map: ['M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z', 'M9 4.5v13M15 6.5v13'],
  sndOn: ['M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z', 'M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8'],
  sndOff: ['M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z', 'M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8'],
  arch: ['M6.5 20V11a5.5 5.5 0 0111 0v9'],
  person: ['M12 4.5a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4z', 'M5.5 20v-1.5a6.5 6.5 0 0113 0V20'],
  book: ['M12 6Q6 3 2.5 5v14Q7 17 12 20Q17 17 21.5 19V5Q16 3 12 6v14'],
  zoom: ['M10.5 4a6.5 6.5 0 110 13 6.5 6.5 0 010-13z', 'M15.5 15.5L21 21M8 10.5h5M10.5 8v5']
};
function icon(name, cls) {
  const s = svg('svg', { viewBox: '0 0 24 24', class: 'ic' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' });
  for (const d of IC[name]) s.append(svg('path', { d }));
  return s;
}
const roomLine = x => (x.first ? x.when : x.who || x.when) || '';
const dateOf = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const calmUI = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const coarse = () => { try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return true; } };

export class UI {
  // app: { nav, sound, plan, thumb(item) -> canvas or null, leave(), paint(id), repaint(id), share(id), quick(id or null) }
  constructor(root, app) {
    this.root = root; this.app = app; this.plan = null; this.ctx = null;
    this.open = ''; this.quick = null; this.hintOn = false; this.tt = 0; this.ht = 0; this.capKey = '';
    this.make();
  }

  make() {
    const { nav } = this.app, tick = () => this.app.sound.tick();
    const on = (b, f, quiet) => { b.addEventListener('click', e => { e.stopPropagation(); if (!quiet) tick(); f(e); }); return b; };
    this.veil = el('div', 'veil');

    // the top: a small arrow out in the corner and, under it, Paint more (the game's own chip sits at the right)
    this.backTxt = el('b');
    this.backBtn = on(button('leave', 'Leave hall', icon('back'), this.backTxt), () => this.goBack());
    this.top = el('div', 'top', this.backBtn);
    // straight to the next unfinished painting (Jared, 2026-12-22); the game gives none on a visit, the first tour or with nothing left
    this.paintBtn = on(button('paint', '', el('b', '', 'Paint more')), () => this.app.paintMore && this.app.paintMore());
    this.paintBtn.hidden = true;
    // how many people are in the museum right now (the ones you can see walking it)
    this.visN = el('b', '', '0'); this.visT = el('span', '', 'visitors');
    this.vis = on(button('vis', '', icon('person'), this.visN, this.visT), () => this.visInfo());
    this.vis.setAttribute('aria-expanded', 'false');
    // tapped: a short card on what visitors do and what brings more of them (Jared: an overview, no rates or sums)
    this.visCard = el('div', 'visinfo'); this.visCard.setAttribute('role', 'status');
    this.top.append(this.vis, this.paintBtn, this.visCard);

    this.toastEl = el('div', 'toast'); this.toastEl.setAttribute('role', 'status');
    this.hint = el('div', 'hint', 'Drag to look around. ' + (coarse() ? 'Tap' : 'Click') + ' where you want to go.');

    // the foot: what is in front of you, and under it the gold row (Exhibits here, the game's Decorate at its right)
    this.capTitle = el('b');
    this.capMore = icon('more', 'more');
    this.capMid = on(button('mid', '', el('span', 'txt', this.capTitle), this.capMore), () => this.capTap());
    this.capGo = on(button('go', '', 'Go in'), () => { const b = this.ctx && this.ctx.bay; if (b && b.wing) nav.toRoom(b.wing.id); else if (b && b.kind === 'link') nav.toLink(b); });
    this.capPrev = on(button('arrow', 'Previous', icon('back')), () => this.capStep(-1));
    this.capNext = on(button('arrow', 'Next', icon('next')), () => this.capStep(1));
    this.cap = el('div', 'cap', this.capPrev, this.capMid, this.capGo, this.capNext);
    this.place = on(button('place', 'Exhibits', icon('map'), el('b', '', 'Exhibits')), () => this.show('rooms'));
    this.foot = el('div', 'foot', this.cap, el('div', 'low', this.place));

    // A guest has signed the book. Leave the picture and the guest in full view.
    this.guestName = el('b');
    const read = on(button('read', '', el('span', 'stamp', icon('book')),
      el('span', '', this.guestName, el('small', '', 'Read guest book')), icon('next')), () => this.readBook(this.focused.guest.index));
    this.link = el('div', 'guest', read, on(button('ib', 'Close guest link', icon('close')), () => this.closeGuest()));
    this.link.hidden = true;

    // a picture's card
    this.qBody = el('div', 'qbody');
    this.qv = el('div', 'quick', on(button('x', 'Close', icon('close')), () => this.closeQuick()), this.qBody);

    // the sheets
    this.scrim = el('div', 'scrim');
    this.scrim.addEventListener('click', () => { if (this.open) this.hide(); });
    const sheet = (cls, title) => {
      const body = el('div', 'body'), x = on(button('x', 'Close', icon('close')), () => this.hide());
      const s = el('div', 'sheet ' + cls, el('header', '', el('h2', '', title), x), body);
      s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', title);
      return { s, body, x };
    };
    this.rooms = sheet('rooms', 'Exhibits');
    this.rooms.body.classList.add('scroll'); // the game's touch handler allows scrolling here

    // what a visitor says when tapped: a bubble over their head
    this.bubName = el('b'); this.bubText = el('span');
    this.bub = el('div', 'bub', this.bubName, this.bubText);
    this.bub.setAttribute('role', 'status');
    this.talker = null;

    this.root.append(this.veil, this.top, this.toastEl, this.hint, this.bub, this.foot, this.link, this.qv, this.scrim, this.rooms.s);
  }

  // a friend's museum seen through a visit link: no painting, no sharing, no picking
  guest() { return this.app.visit || null; }
  hallName() { const g = this.guest(); return g ? g.hall : 'Your hall'; }

  // ---- small things ----
  setPlan(plan) {
    this.plan = plan; this.capKey = ''; this.hush(); if (this.quick) this.closeQuick(false);
  }
  syncGuest(who) {
    if (this.focused && this.focused !== who) this.closeGuest();
    const plan = this.plan;
    const n = plan.all.people.filter(q => !plan.deco || !q.wing || q.wing.id !== plan.deco).length;
    this.visN.textContent = n.toLocaleString('en-US'); this.visT.textContent = n === 1 ? 'visitor' : 'visitors';
    this.vis.setAttribute('aria-label', n + (n === 1 ? ' visitor' : ' visitors') + (this.guest() ? ' in this museum' : ' in your museum'));
  }
  // through to another hall: what is said of the place is said afresh
  area() { this.capKey = ''; this.hush(); this.closeGuest(); if (this.quick) this.closeQuick(false); }
  toast(text) {
    const t = this.toastEl;
    t.textContent = text; t.classList.add(C('on'));
    clearTimeout(this.tt); this.tt = setTimeout(() => t.classList.remove(C('on')), 2000);
  }
  // the visitors' card: shown under the count, put away by a second tap, a tap on the hall, or anything else opening
  visInfo(on = !this.visCard.classList.contains(C('on'))) {
    const c = this.visCard;
    if (on) {
      const v = this.app.visits || {}, n = v.perDrop || 10, h = v.capH || 24;
      c.replaceChildren(el('b', '', 'Visitors'));
      if (!this.guest()) c.append(el('p', '', 'Every ' + n + ' visitors leave you a paint drop.'), el('p', '', 'They keep coming while you\'re away, up to ' + h + ' hours\' worth.'));
      c.append(el('p', '', 'More paintings, better frames and nicer decorated rooms bring more people.'));
      this.hush(); if (this.quick) this.closeQuick(false); this.hintStop();
      clearTimeout(this.vt); this.vt = setTimeout(() => this.visInfo(false), 9000);
    } else clearTimeout(this.vt);
    c.classList.toggle(C('on'), on);
    this.vis.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  readBook(index) {
    this.visInfo(false); this.hush(); this.hintStop(); this.closeGuest();
    if (index == null) this.app.guestBook();
    else this.app.guestBook(index);
  }
  focusGuest(who) {
    this.app.sound.tick();
    this.hintStop(); this.hush(); this.visInfo(false);
    const { nav } = this.app, { x, z, yaw, cx, cz, height, guest } = who;
    if (calmUI()) nav.jump(cx, cz, yaw, Math.atan2(height / 2 - K.eye, Math.hypot(x - cx, z - cz)));
    else nav.goTo(cx, cz, { point: [x, height / 2, z], brisk: true });
    this.focused = who;
    this.guestName.textContent = guest.name;
    this.link.hidden = false;
    this.foot.classList.add(C('away'));
    document.body.classList.add('h3guest');
    this.busy();
  }
  closeGuest() {
    if (!this.focused) return;
    this.focused = null;
    this.link.hidden = true;
    this.foot.classList.remove(C('away'));
    document.body.classList.remove('h3guest');
    this.busy();
  }
  // a visitor's line, held over their head while they are in view
  chat(who) {
    const plan = this.plan;
    if (!plan || !who) return;
    if (who.guest) { this.focusGuest(who); return; }
    const line = nextLine(this.app.nav.plan || plan, who);
    if (!line) return;
    this.app.sound.tick();
    if (this.quick) this.closeQuick(false);
    this.hintStop();
    this.bubName.textContent = persona(who).name;
    this.bubText.textContent = line;
    this.talker = who;
    const b = this.bub;
    b.classList.remove(C('on')); void b.offsetWidth; b.classList.add(C('on'));
    this.placeBub();
    clearTimeout(this.bt); this.bt = setTimeout(() => this.hush(), 3200 + line.length * 45);
  }
  soon() { if (this.guest()) this.toast('More rooms coming'); else this.app.soon(); }
  hush() {
    clearTimeout(this.bt);
    this.talker = null;
    this.bub.classList.remove(C('on'));
  }
  // keep the bubble over the head it belongs to; out of sight, it goes
  placeBub() {
    const who = this.talker;
    if (!who) return;
    const q = this.app.project(who.x, (who.height || 1.8) + 0.15, who.z);
    if (!q) { this.hush(); return; }
    const b = this.bub, W = this.root.clientWidth || window.innerWidth, half = Math.min(b.offsetWidth / 2, W / 2 - 10);
    const x = Math.max(10 + half, Math.min(W - 10 - half, q.x));
    b.style.left = x + 'px'; b.style.top = Math.max(b.offsetHeight + 70, q.y) + 'px';
    b.style.setProperty('--tail', (q.x - x) + 'px');
  }
  fade(on) { this.veil.classList.toggle(C('on'), !!on); }
  // out through the doors: the daylight takes the screen
  day(on) { this.veil.classList.toggle(C('day'), !!on); this.veil.classList.toggle(C('on'), !!on); this.busy(); }
  // the game's Decorate sits over the hall's own controls: it steps aside while a card, a sheet or the way out has the screen
  busy() { document.body.classList.toggle('h3card', !!(this.focused || this.quick || this.open || this.veil.classList.contains(C('day')))); }
  used(what) { this.closeGuest(); if (what === 'walk' && this.hintOn) this.hintStop(); }
  hintStart() {
    this.hintOn = true; this.hint.classList.add(C('on'));
    clearTimeout(this.ht); this.ht = setTimeout(() => this.hintStop(), 12000);
  }
  hintStop() { this.hintOn = false; this.hint.classList.remove(C('on')); clearTimeout(this.ht); }
  // everything put away, as the hall is shown or hidden
  reset() {
    this.closeGuest();
    if (this.quick) this.closeQuick(false);
    if (this.open) { this[this.open].s.classList.remove(C('on')); this.scrim.classList.remove(C('on')); this.top.inert = this.foot.inert = false; this.open = ''; }
    this.hintStop(); this.day(false); this.hush(); this.visInfo(false);
    this.toastEl.classList.remove(C('on'));
    this.app.nav.locked = false; this.leaving = false;
  }
  // the way back always leaves the hall for the list of exhibits (a painting's card open: that is closed first)
  syncPaint() { this.paintBtn.hidden = !this.app.paintMore; }
  // The arrow in the corner: the visitor walks out to the doors, which swing open (Jared, 2026-12-16); a second press on the way leaves at once
  goBack() {
    if (this.visCard.classList.contains(C('on'))) { this.visInfo(false); return; }
    if (this.quick) { this.closeQuick(); return; }
    const nav = this.app.nav;
    if (this.leaving || nav.locked || calmUI()) { this.leaving = false; this.app.leave(); return; }
    this.leaving = true; this.hintStop();
    nav.toDoor({ brisk: true });
  }
  // how much of the screen the bars cover, so a picture is framed in what is left
  layout() {
    const low = this.quick ? this.qv : this.foot, cs = getComputedStyle(low);
    const top = this.top.offsetTop + this.top.offsetHeight + 8;
    const bottom = low.offsetHeight + (parseFloat(cs.bottom) || 0) + 8;
    this.app.nav.inset = { top, bottom };
  }

  // ---- where the visitor is ----
  setCtx(c) {
    this.ctx = c;
    { const t = this.guest() ? 'Leave museum' : 'Leave hall'; this.backBtn.setAttribute('aria-label', t); this.backTxt.textContent = this.guest() ? t : ''; }
    this.caption(c);
    if (this.quick && !c.walking && c.item !== this.quick) this.closeQuick(false);
  }
  caption(c) {
    let mode = 'hall', title = (this.app.nav.plan || {}).sub ? this.app.nav.plan.name : this.hallName();
    if (c.item) { mode = 'pic'; title = c.item.d ? c.item.p.name : 'Empty frame'; }
    else if (c.wing) { mode = 'room'; title = c.wing.x.name; }
    else if (c.walking) { this.cap.classList.add(C('moving')); return; }
    else if (c.bay && c.bay.kind === 'wing') { mode = 'arch'; title = c.bay.wing.x.name; }
    else if (c.bay && c.bay.kind === 'rope') { mode = 'note'; title = 'Coming soon'; }
    else if (c.bay && c.bay.kind === 'link') { mode = 'arch'; title = c.bay.link.name; }
    else if (c.bay && c.bay.kind === 'entry') { mode = 'note'; title = 'Way out'; }
    this.cap.classList.remove(C('moving'));
    const key = mode + '|' + title;
    if (key === this.capKey) return;
    this.capKey = key;
    this.cap.dataset.mode = mode;
    this.capTitle.textContent = title;
    const pics = mode === 'pic' || mode === 'room';
    this.capPrev.setAttribute('aria-label', pics ? 'The picture before' : 'Turn to the arch on the left');
    this.capNext.setAttribute('aria-label', pics ? 'The next picture' : 'Turn to the arch on the right');
    this.capMid.setAttribute('aria-label', mode === 'pic' ? 'About ' + title : mode === 'arch' ? 'Go in to ' + title : title);
  }
  capTap() {
    const c = this.ctx;
    if (!c) return;
    if (c.item) this.openQuick(c.item);
    else if (c.wing || !c.bay) return;
    else if (c.bay.wing) this.app.nav.toRoom(c.bay.wing.id);
    else if (c.bay.kind === 'link') this.app.nav.toLink(c.bay);
    else if (c.bay.kind === 'rope') this.soon();
    else if (c.bay.kind === 'entry') this.app.nav.toDoor();
  }
  capStep(dir) {
    const c = this.ctx, nav = this.app.nav;
    if (c && (c.wing || c.item || (nav.walk && nav.walk.item))) nav.tourStep(dir);
    else nav.faceBay(-dir);
  }

  // ---- a picture's card ----
  openQuick(it) {
    if (!it) return;
    this.visInfo(false);
    if (!it.d) { if (this.guest()) this.toast('Not painted yet'); else if (this.app.pick) this.app.pick(it.x.id); return; }   // an empty frame: the room's paintings, to pick one
    const p = it.p, b = this.qBody, tiers = el('div', 'tiers');
    b.replaceChildren(el('h2', '', p.name));
    if (it.d) {
      if (p.by) b.append(el('p', '', 'Inspired by ' + p.by + (p.year ? ', ' + String(p.year).replace(/^c\.\s*/, '') : '')));
      const g = this.guest();
      b.append(el('p', 'you', 'Painted by ' + (g ? g.by : 'you') + ' · ' + dateOf(it.d.at)));
      TIERS.forEach(([, score, name], i) => {
        const dot = el('i'); dot.style.background = FRAME_INK[i + 1];
        tiers.append(el('span', 'tier' + (it.stars === i + 1 ? ' on' : ''), dot, name + ' ' + score + '%'));
      });
      const again = button('btn', '', 'Repaint'), share = button('btn gold', '', 'Share');
      const look = button('btn look', 'See it full screen', icon('zoom'), el('span', '', 'Look closer'));
      look.addEventListener('click', e => { e.stopPropagation(); if (this.app.view) this.app.view(it.src); });
      again.addEventListener('click', e => { e.stopPropagation(); this.app.repaint(it.src); });
      share.addEventListener('click', e => { e.stopPropagation(); this.app.share(it.src); });   // in the tap itself: the share sheet needs it
      if (g) b.append(tiers, ...(this.app.canView ? [look] : []));
      else b.append(tiers, look, el('div', 'row', again, share));
    } else {
      const paint = button('btn gold', '', 'Paint it');
      paint.addEventListener('click', e => { e.stopPropagation(); this.app.paint(it.src); });
      b.append(el('p', '', 'Not painted yet'), el('div', 'row', paint));
    }
    this.quick = it;
    this.app.quick(it.src);
    this.qv.classList.add(C('on')); this.foot.classList.add(C('away'));
    this.busy();
    this.hintStop();
    this.layout();
    this.app.nav.toItem(it);
  }
  closeQuick(aim = true) {
    const it = this.quick;
    if (!it) return;
    this.quick = null;
    this.app.quick(null);
    this.qv.classList.remove(C('on')); this.foot.classList.remove(C('away'));
    this.busy();
    this.layout();
    const nav = this.app.nav;
    if (aim && !nav.walk && nav.ctx.item === it) nav.toItem(it);
  }
  // a tap on the hall itself: with a card up, it only puts the card away
  tapped() {
    this.leaving = false;                 // a tap on the hall on the way out: walking somewhere else instead
    this.closeGuest();
    if (this.visCard.classList.contains(C('on'))) { this.visInfo(false); return true; }
    if (this.talker) this.hush();
    if (this.quick) { this.closeQuick(); return true; }
    return false;
  }

  // ---- sheets ----
  show(name) {
    this.closeGuest();
    this.visInfo(false);
    if (this.quick) this.closeQuick(false);
    if (this.open) this[this.open].s.classList.remove(C('on'));
    this.fillRooms();
    this.open = name;
    this.scrim.classList.add(C('on')); this[name].s.classList.add(C('on'));
    this[name].body.scrollTop = 0;
    this.top.inert = this.foot.inert = true;
    this.busy();
    this.app.nav.locked = true;
    this.hintStop();
    try { this[name].x.focus({ preventScroll: true }); } catch (e) { /* no matter */ }
  }
  hide() {
    if (!this.open) return;
    const was = this[this.open];
    was.s.classList.remove(C('on')); this.scrim.classList.remove(C('on'));
    this.top.inert = this.foot.inert = false;
    this.open = '';
    this.busy();
    this.app.nav.locked = false; this.leaving = false;
  }
  key(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return false;
    if (e.key === 'Escape' && this.focused) { this.closeGuest(); return true; }
    if (e.key === 'Escape') { if (this.open) { this.hide(); return true; } if (this.quick) { this.closeQuick(); return true; } this.goBack(); return true; }
    if (e.key === 'm' || e.key === 'M') { if (this.open === 'rooms') this.hide(); else if (!this.open) this.show('rooms'); return true; }
    return false;
  }

  // the rooms: a plan of the hall drawn from its layout, and a list
  fillRooms() {
    const root = this.plan, nav = this.app.nav, p = nav.plan || root, c = this.ctx || {}, here = c.wing ? c.wing.id : 'hall';
    const go = f => () => { this.app.sound.tick(); this.hide(); f(); };
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    const pts = (psi, list) => list.map(([lx, d]) => {
      const q = at(psi, lx, 0, d);
      x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[2]); z1 = Math.max(z1, q[2]);
      return q[0].toFixed(2) + ',' + q[2].toFixed(2);
    }).join(' ');
    const map = svg('svg', { class: 'map', role: 'img', 'aria-label': this.guest() ? 'A plan of the hall' : 'A plan of your hall' });
    const add = (points, cls, fill, f, label) => {
      const g = svg('polygon', { points, class: cls });
      if (fill) g.style.fill = fill;
      if (f) { g.addEventListener('click', f); g.setAttribute('role', 'button'); g.setAttribute('aria-label', label); }
      map.append(g);
      return g;
    };
    const stub = deep => [[-AH, p.R - 0.3], [-AH, deep], [AH, deep], [AH, p.R - 0.3]];
    if (p.rope) add(pts(p.rope.psi, stub(p.R + 3.4)), 'soon', '', go(() => this.soon()), 'Coming soon');
    if (!p.sub) add(pts(p.entry.psi, stub(p.R + K.vest)), 'stone', STONE);
    const names = [], crowded = p.wings.length > 8;
    // Follow the long wall, keeping each name right-side up and inside its room.
    const along = (psi, from, to, name, cls) => {
      const [x, , z] = at(psi, 0, 0, (from + to) / 2);
      const angle = 90 - psi * 180 / Math.PI, turn = angle > 90 ? angle - 180 : angle;
      const label = svg('text', { class: 'map-name' + cls, x, y: z, 'font-size': Math.min(2.15, (to - from - 1) / (name.length * 0.65)),
        transform: `rotate(${turn} ${x} ${z})`, 'aria-hidden': 'true' });
      label.textContent = name;
      map.append(label);
    };
    // the other halls joined to this one: a plain block with its name (what hangs in it is in the list)
    for (const b of p.bays) if (b.kind === 'link') {
      const hw = K.galW / 2, end = p.r0 + 11, open = go(() => nav.toLink(b)), name = b.link.area.sub ? b.link.name : this.hallName();
      add(pts(b.psi, [[-AH, p.R - 0.3], [-AH, p.r0], [-hw, p.r0], [-hw, end], [hw, end], [hw, p.r0], [AH, p.r0], [AH, p.R - 0.3]]), 'stone', STONE, open, name);
      if (crowded) { const [x, , z] = at(b.psi, 0, 0, end); names.push({ name, x, z, open }); }
      else along(b.psi, p.r0, end, name, ' map-hall');
    }
    for (const w of p.wings) {
      const shape = [[-AH, p.R - 0.3], [-AH, w.r0], [-w.hw, w.r0], [-w.hw, w.r1], [w.hw, w.r1], [w.hw, w.r0], [AH, w.r0], [AH, p.R - 0.3]];
      add(pts(w.psi, shape), 'room' + (here === w.id ? ' here' : ''), w.color, go(() => nav.toRoom(w.id)), w.x.name);
      if (crowded) {
        const [tx, , tz] = at(w.psi, 0, 0, w.r1);
        names.push({ name: w.x.name, x: tx, z: tz, open: go(() => nav.toRoom(w.id)) });
      } else along(w.psi, w.r0, w.r1, w.x.name, '');
    }
    const ring = [];
    for (let k = 0; k < p.N; k++) { const a = (k + 0.5) * p.step; ring.push([-Math.sin(a) * p.Rc, Math.cos(a) * p.Rc]); }
    add(pts(0, ring), 'stone' + (here === 'hall' ? ' here' : ''), STONE, go(() => nav.toView()), p.sub ? p.name : this.hallName());
    // the visitor: a dot, and the way they are looking
    const span = Math.max(x1 - x0, z1 - z0), r = Math.max(0.5, span * 0.019), reach = Math.max(2.2, span * 0.085), a = nav.yaw;
    const ray = t => (nav.x - Math.sin(a + t) * reach).toFixed(2) + ',' + (nav.z - Math.cos(a + t) * reach).toFixed(2);
    map.append(svg('polygon', { points: nav.x.toFixed(2) + ',' + nav.z.toFixed(2) + ' ' + ray(0.42) + ' ' + ray(-0.42), class: 'cone' }));
    map.append(svg('circle', { cx: nav.x.toFixed(2), cy: nav.z.toFixed(2), r: r.toFixed(2), class: 'me' }));
    const m = span * 0.045 + 0.6;
    if (crowded) this.mapCallouts(map, names, [x0 - m, z0 - m, x1 - x0 + 2 * m, z1 - z0 + 2 * m]);
    else map.setAttribute('viewBox', [x0 - m, z0 - m, x1 - x0 + 2 * m, z1 - z0 + 2 * m].map(v => v.toFixed(2)).join(' '));

    const row = (cls, tile, name, line, f, mark) => {
      const b = button('rrow ' + cls, '', tile, el('span', 't', el('b', '', name), line ? el('small', '', line) : null), mark ? el('span', 'pill', 'You are here') : null);
      if (f) b.addEventListener('click', f); else b.setAttribute('aria-disabled', 'true');
      return b;
    };
    const list = el('div', 'rlist');
    // the halls first, so a wing is never lost under a long list, then the rooms off each
    for (const A of root.areas) {
      const mine = A === p, at0 = mine && here === 'hall';
      const hallTile = el('span', 'tile', icon('arch')); hallTile.style.background = STONE;
      list.append(row(at0 ? 'here' : '', hallTile, A.sub ? A.name : this.hallName(), '', go(() => { if (mine) nav.toView(); else nav.cross(A, () => { const m = nav.midSpot(); nav.goTo(m.x, m.z, { yaw: m.yaw }); }); }), at0));
    }
    for (const A of root.areas) {
      const mine = A === p;
      if (root.areas.length > 1 && A.wings.length) list.append(el('h3', 'rgroup', A.sub ? A.name : this.hallName()));
      for (const w of A.wings) {
        const tile = el('span', 'tile'), h = w.hero, on = mine && here === w.id;
        tile.style.background = w.color;
        const shot = h && h.d ? this.app.thumb(h) : null;
        if (shot) { shot.className = C('cover'); shot.style.outlineColor = FRAME_INK[Math.max(0, h.stars)]; tile.append(shot); }
        else tile.append(el('i', 'cover'));
        list.append(row(on ? 'here' : '', tile, w.x.name, roomLine(w.x), go(() => nav.toRoom(w.id)), on));
      }
    }
    list.append(row('soon', el('span', 'tile blank'), 'Coming soon', '', go(() => this.soon()), false));
    const body = this.rooms.body;
    body.replaceChildren(map, list);
    if (!this.guest() && this.app.arrange) {
      const actions = el('div', 'manage');
      const action = (cls, text, run) => {
        const b = button('btn ' + cls, '', text);
        b.addEventListener('click', go(run)); actions.append(b);
      };
      if (this.app.canAdd) action('gold add', 'Add exhibit', () => this.soon());
      action('arrange', 'Arrange exhibits', this.app.arrange);
      body.prepend(actions);
    }
  }

  // A crowded map needs room for full names along both sides. Order labels by angle around the hall.
  mapCallouts(map, rooms, [x, z, width, height]) {
    const sides = [rooms.filter(r => r.x < 0), rooms.filter(r => r.x >= 0)];
    const h = Math.max(216, 25 * Math.max(...sides.map(side => side.length)));
    const scale = Math.min(138 / width, (h - 16) / height);
    const left = 160 - (x + width / 2) * scale, top = h / 2 - (z + height / 2) * scale;
    const plan = svg('g', { transform: `translate(${left} ${top}) scale(${scale})` });
    plan.append(...map.children);
    map.append(plan);
    map.classList.add(C('map-crowded'));
    map.setAttribute('viewBox', `0 0 320 ${h}`);
    sides.forEach((side, column) => {
      const angle = room => Math.atan2(room.z, Math.abs(room.x));
      side.sort((a, b) => angle(a) - angle(b));
      const center = column ? 274 : 46, edge = column ? 230 : 90;
      side.forEach((room, i) => {
        const y = h * (i + 0.5) / side.length;
        const line = svg('line', { class: 'map-leader', x1: left + room.x * scale, y1: top + room.z * scale, x2: edge, y2: y });
        const callout = svg('g', { class: 'map-callout', role: 'button', 'aria-label': room.name });
        callout.addEventListener('click', room.open);
        const hit = svg('rect', { x: center - 44, y: y - 12, width: 88, height: 24, fill: 'transparent' });
        const text = svg('text', { class: 'map-name', x: center, y, 'aria-hidden': 'true' });
        const space = room.name.indexOf(' ');
        if (room.name.length > 14 && space > 0) {
          const first = svg('tspan', { x: center, y: y - 5.5 }), last = svg('tspan', { x: center, y: y + 5.5 });
          first.textContent = room.name.slice(0, space + 1);
          last.textContent = room.name.slice(space + 1);
          text.append(first, last);
        } else text.textContent = room.name;
        callout.append(hit, text);
        map.append(line, callout);
      });
    });
  }
}
