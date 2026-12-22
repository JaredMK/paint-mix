// The caller supplies the visible visits in reading order.
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
const forward = icon('M9 5l7 7-7 7'), back = icon('M15 5l-7 7 7 7'), close = icon('M6 6l12 12M18 6L6 18');
const gift = icon('M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8c-8 1-9-6-4-5q2 0 4 5c8 1 9-6 4-5q-2 0-4 5');
const roller = icon('M4 3h14v6H4zM18 6h2v5h-8v3M10.5 14h3v7h-3z');
const date = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' });
const count = n => n === 1 ? '1 visit' : `${n} visits`;
const shortName = g => g.name.includes('&') ? g.name : g.name.split(' ')[0];
const portrait = (i, bg) => `<span class="gbface${bg ? '' : ' gbhidden'}" style="background:${bg || '#e9e3d7'}"><img alt="" src="assets/guests/pose${i}.webp"></span>`;
const handwriting = text => `<div class="gbpen">${text.replace(/\n(Sal · .*)/, '<span class="gbsal">$1</span>')}</div>`;

function directory({ guests, records, page, remaining }) {
  const start = page * 6, pages = Math.ceil(guests.length / 6);
  const met = records.filter(r => r.dates.length).length;
  const returning = records.some((r, i) => r.dates.length && r.dates.length < guests[i].entries.length && !r.unread);
  const progress = returning && !records.some(r => r.unread)
    ? `<small>Next visit in ${remaining} painting${remaining === 1 ? '' : 's'}</small>` : '';
  const lines = guests.slice(start, start + 6).map((g, offset) => {
    const i = start + offset, r = records[i], n = r.dates.length;
    if (!n) return `<div class="gbline">${portrait(i)}<span>${g.hint}</span></div>`;
    const badge = r.unread ? `<span class="gbnew" aria-label="${r.unread} unread">${r.unread}</span>` : '';
    return `<button class="gbline" data-act="gbguest" data-v="${i}">${portrait(i, g.bg)}
      <span><b>${g.name}</b><small>${count(n)}${r.paid ? '' : ' · Request'}</small></span>${badge}${forward}</button>`;
  }).join('');
  const arrow = (p, label, svg) => `<button class="gbbtn gbyellow" data-act="gbpage" data-v="${p}" aria-label="${label} page"${p < 0 || p >= pages ? ' disabled' : ''}>${svg}</button>`;
  return `<div class="gbheading"><h2>Special guests</h2><small>${met} of ${guests.length} met</small></div>
    <div class="gbpaper gblist">${lines}</div>
    <div class="gbnav">${arrow(page - 1, 'Previous', back)}<span>${page + 1} of ${pages}${progress}</span>${arrow(page + 1, 'Next', forward)}</div>`;
}

function detail({ index, next }, g, r) {
  const entries = r.dates.map((ms, n) => `<div class="gbnote">
    <div class="gbdate"><span>${['First','Second','Third','Fourth'][n]} visit</span>${date.format(ms)}</div>
    ${handwriting(g.entries[n])}</div>`).join('');
  return `<div class="gbwho">${portrait(index, g.bg)}<div><h2>${g.name}</h2><small>${g.room}</small>
    <span class="gbtag">${count(r.dates.length)}</span></div>
    <button class="gbx" data-act="gbexit" aria-label="Close guest book">${close}</button></div>
    <div class="gbpaper gblog">${entries}</div>
    <div class="gbactions"><button class="gbbtn" data-act="gbgift">${gift} Gift</button>
    <button class="gbbtn${r.paid ? '' : ' gbyellow'}" data-act="gbrequest">Request ${r.paid ? icon('M5 12l4 4L19 6') : forward}</button></div>
    ${next == null ? '' : `<button class="gbnext" data-act="gbnext">${next === index ? 'Next visit' : 'Next guest'} ${forward}</button>`}`;
}

function giftCard({ index, placed }, g) {
  const button = { Corner: 'Place in a corner', 'Side wall': 'Place by a wall', Floor: 'Place on the floor' }[g.slot];
  return `<h2 id="gbtitle">A gift from ${shortName(g)}</h2><div class="gbsub">First visit · ${g.room}</div>
    <div class="gbpresent"><img src="assets/guests/gift${index}.webp" alt=""></div>
    <h3>${g.gift}</h3>
    ${index === 0 ? handwriting('I’ve put my initials underneath.\nIn case it goes to the college.') : `<p>${g.item}</p>`}
    ${placed ? '' : `<button class="gbbtn gbyellow" data-act="gbplace">${button}</button>`}
    <button class="gblater" data-act="gbclose">${placed ? 'Done' : 'Keep for later'}</button>`;
}

function requestCard({ index, request, drops }, g, r) {
  const who = shortName(g), { label, sub, cost, button, disabled, met, art } = request;
  const image = index === 0 ? '<img alt="" src="assets/guests/bench.webp">' : art;
  const covers = { piece: 'bench', wall: 'paint', floor: 'floor', open: 'exhibit' }[g.kind];
  const pay = cost ? `${who} ${who.includes('&') ? 'cover' : 'covers'} the ${covers}` :
    met ? 'Request met' : g.kind === 'hang' ? 'Hanging is free' : index === 0 ? 'Bench owned' : 'Already yours';
  return `<div class="gbwho">${portrait(index, g.bg)}<div><h2 id="gbtitle">${who}’s request</h2><div class="gbsub">${g.room}</div></div></div>
    ${handwriting(g.ask)}
    <div class="gborder">${image ? `<div class="gbitem">${image}</div>` : ''}<div><h3>${label}</h3><div class="gbsub">${sub}</div></div></div>
    ${r.paid ? '' : `<div class="gbpayment">${pay}${cost ? `<b>${drops}${cost}</b>` : ''}</div>`}
    <div class="gbpayment gbtip">${r.paid ? 'You earned' : 'You earn'}<b>${drops}+${g.pay}</b></div>
    ${r.paid ? '' : `<button class="gbbtn gbyellow" data-act="gbaccept"${disabled ? ' disabled' : ''}>${index === 0 && !met ? roller : ''}${button}</button>`}
    <button class="gblater" data-act="gbclose">${r.paid ? 'Done' : 'Maybe later'}</button>`;
}

export function guestBookHtml(options) {
  const { top, index, guests, records, modal } = options;
  const g = guests[index], r = records[index];
  const size = [18, 20, 18, 20, 23, 20, 16, 20, 18, 19, 18, 24][index];
  const pen = g ? ` style="--gbfont:'${g.font}';--gbink:${g.ink};--gbsize:${size}px"` : '';
  const popup = !modal ? '' : `<div class="unl gbmodal"><div class="gbcard" role="dialog" aria-modal="true" aria-labelledby="gbtitle">
    <button class="gbx" data-act="gbclose" aria-label="Close">${close}</button>
    ${modal === 'gift' ? giftCard(options, g) : requestCard(options, g, r)}</div></div>`;
  return `<div class="scr guestbook"${pen}><div class="gbpage"${popup ? ' inert' : ''}>${top}
    ${g ? detail(options, g, r) : directory(options)}</div>${popup}</div>`;
}
