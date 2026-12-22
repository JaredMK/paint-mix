// Perfect Palette: the hall. Beside the Gallery's list of exhibits, a museum room for each exhibit (a "wing") where the
// best version of every finished painting hangs in a frame: wood, silver or gold by how well it was matched. People
// come to look, more of them the more and the better the paintings, and leave paint drops that are collected with a
// note when the game is next opened. The numbers behind the visitors are never shown to the player (Jared's call).
//
// Pure: nothing here reads the save. The app hands in `done` (S.pt.done: each finished painting's best version) and
// the wallet's own drawing of an amount of drops.
import { paintingSvg } from './paintings.js';
import { EXHIBITS } from './exhibits.js';
import { CUR, roomSeq } from './curate.js';
import { CEILINGS, charmOf, fontFamily, normDeco } from './decor.js';

// Visitors an hour: `per` for each painting hung, `gold` more for each in a gold frame, `wing` more for each exhibit
// all painted. `perDrop` visitors leave one drop. The till holds `capMs` of visitors; the note shows after `awayMs`.
export const HALL = { per: 1, gold: 2, wing: 5, perDrop: 10, capMs: 24 * 3600e3, awayMs: 30 * 60e3 };
// The frames go with the stars (Jared: gold only for three stars): a painting's average match for each, the same as
// its stars' (app.js STAR_AT), so one star is wood, two silver, three gold, and none a plain dark frame.
export const TIERS = [['wood', 70, 'Wood'], ['silver', 80, 'Silver'], ['gold', 92, 'Gold']];
export const FRAMES = ['plain', 'wood', 'silver', 'gold'];          // by the number of stars
export const tierOf = avg => FRAMES[TIERS.filter(([, at]) => avg >= at).length];

const hung = (x, done) => x.paintings.filter(p => done[p.id]);
// A room done up (H: S.hall, its own deco: src/decor.js charmOf) draws more of them, to that room alone.
export const wingPull = (x, done, H) => { const h = hung(x, done); return (h.length * HALL.per + h.filter(p => tierOf(done[p.id].avg) === 'gold').length * HALL.gold + (h.length && h.length === x.paintings.length ? HALL.wing : 0)) * (1 + CUR.pull * charmOf(H && H.deco && H.deco[x.id], x.id)); };
export const hallRate = (done, H) => EXHIBITS.reduce((t, x) => t + wingPull(x, done, H), 0);
export const hallAny = done => EXHIBITS.some(x => hung(x, done).length);
// What has come in since H.at: the people, the drops they left, and how long it has been.
export function hallDue(H, done, now) {
  if (!(H.at > 0) || H.at > now) H.at = now;
  const people = Math.floor(hallRate(done, H) * Math.min(now - H.at, HALL.capMs) / 3600e3);
  return { people, drops: Math.floor(people / HALL.perDrop), ms: now - H.at };
}

// Each wing's wall is one of the game's own paints (Jared: the game's look, not a muted museum green).
const WALLS = { first: ['#2a52b8', '#1f3f93'], ukiyoe: ['#b23a24', '#8a2a19'], masters: ['#26386a', '#18233f'], impress: ['#3f8f5a', '#2c6b42'] };
const SPARE = [['#c9781c', '#9c5a10'], ['#7a3f8c', '#572a66'], ['#2a52b8', '#1f3f93'], ['#b23a24', '#8a2a19']];
export const wallOf = x => WALLS[x.id] || SPARE[Math.max(0, EXHIBITS.indexOf(x)) % SPARE.length];
const wallCss = (x, c) => { const [a, b] = wallOf(x); return c ? `--w1:${c};--w2:color-mix(in srgb, ${c} 72%, #000)` : `--w1:${a};--w2:${b}`; };
// The line under a wing's name on its wall.
const wingSub = x => (x.first ? 'Every great artist started somewhere' : [x.who, x.when].filter(Boolean).join(' · '));

const r = Math.round;
const dims = (p, tier) => {
  const ar = (p.w || 200) / (p.h || 150), tall = ar < 1, pw = tall ? r(190 * ar) : 200, ph = r(pw / ar);
  const b = tier === 'plain' ? 7 : tall ? 12 : 14, m = tall ? 8 : 0, pad = 2 * (b + 3 + m);
  return { pw, ph, b, m, ow: pw + pad, oh: ph + pad };
};
// A framed painting: the moulding, its bevel, a mat for an upright picture, the picture, and the shade the frame throws on it.
function frame(p, cols, tier, D = dims(p, tier)) {
  return `<span class="hfr ${tier}" style="--b:${D.b}px;--m:${D.m}px;--pw:${D.pw}px"><span class="hbev"><span class="hmat"><span class="hpic">${paintingSvg(p, cols, { cls: 'lg' })}<i></i></span></span></span></span>`;
}
const lamp = (cx, y, w, on) => `${on ? `<i class="hpool" style="left:${r(cx - w * 1.1)}px;top:${y - 60}px;width:${r(w * 2.2)}px;height:${r(w * 1.9 + 120)}px"></i>` : ''}<i class="hstem" style="left:${cx - 2}px;top:${y - 26}px"></i><i class="hlamp${on ? ' on' : ''}" style="left:${r(cx - w * .22)}px;top:${y - 30}px;width:${r(w * .44)}px"></i>`;
const label = (x, y, w, t, s) => `<span class="hlab" style="left:${x}px;top:${y}px;min-width:${w}px"><b>${t}</b><small>${s}</small></span>`;

// A visitor, seen from behind: muted clothes, no face (Jared: realistic, not cartoon people).
const COATS = ['#3b3f48', '#5a3a34', '#4a5340', '#8a7a62', '#2f3f55', '#6b5a6e'], HAIR = ['#2a211b', '#3a2a1c', '#6b6258', '#15110e', '#7a5a34'];
function visitor(x, y, s, coat, hair, bag) {
  const H = 108 * s, W = 34 * s, p = n => r(n * s);
  return `<span class="hvis" style="left:${r(x - W / 2)}px;top:${r(y - H)}px;width:${r(W)}px;height:${r(H)}px">
<i style="left:${p(-6)}px;top:${p(100)}px;width:${p(46)}px;height:${p(12)}px;border-radius:50%;background:rgba(0,0,0,.45);filter:blur(${p(4)}px)"></i>
<i style="left:${p(8)}px;top:${p(62)}px;width:${p(8)}px;height:${p(44)}px;border-radius:${p(3)}px;background:linear-gradient(90deg,#23262d,#15171c)"></i>
<i style="left:${p(18)}px;top:${p(62)}px;width:${p(8)}px;height:${p(44)}px;border-radius:${p(3)}px;background:linear-gradient(90deg,#1d2026,#111317)"></i>
<i style="left:${p(3)}px;top:${p(17)}px;width:${p(28)}px;height:${p(54)}px;border-radius:${p(12)}px ${p(12)}px ${p(5)}px ${p(5)}px;background:linear-gradient(100deg,${coat},${coat} 45%,rgba(0,0,0,.35) 130%),${coat};box-shadow:inset ${p(3)}px 0 ${p(5)}px rgba(255,235,200,.16),inset ${p(-4)}px 0 ${p(6)}px rgba(0,0,0,.35)"></i>
<i style="left:${p(14.5)}px;top:${p(13)}px;width:${p(5)}px;height:${p(6)}px;background:#b98d6c"></i>
<i style="left:${p(10.5)}px;top:0;width:${p(13)}px;height:${p(15)}px;border-radius:48% 48% 46% 46%;background:radial-gradient(circle at 35% 30%,${hair},${hair} 55%,rgba(0,0,0,.6) 140%),${hair}"></i>
${bag ? `<i style="left:${p(24)}px;top:${p(44)}px;width:${p(11)}px;height:${p(13)}px;border-radius:${p(2)}px;background:#6a4a2c;box-shadow:inset 0 0 ${p(3)}px rgba(0,0,0,.4)"></i>` : ''}</span>`;
}
// The same people in the same places each time a wing is drawn (a seed from the wing and what hangs in it).
function rng(seed) { let a = 2166136261; for (const ch of seed) a = Math.imul(a ^ ch.charCodeAt(0), 16777619); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// The room is drawn 660 units tall (the wall WH, the floor FH) and scaled to the room it is given (fitHall below).
export const HALL_H = 660;
const WH = 470, FH = 190, MID = 282;
// A wing: its wall with every painting of the exhibit in its place (the finished ones framed and lit, the others a
// faint mark under an unlit lamp), the floor, and the people looking. A tap on a frame is `hallpick`, on a mark `open`.
export function wingHtml(x, done, H) {
  const dc = normDeco(H && H.deco && H.deco[x.id]);
  const font = fontFamily(dc.font), ceiling = CEILINGS.some(row => row[0] === dc.ceiling) ? dc.ceiling : '';
  let cx = 30, wall = '', floor = '';
  const spots = [];
  for (const p of roomSeq(x, H && H.order && H.order[x.id])) {
    const d = done[p.id], tier = d ? tierOf(d.avg) : 'wood', D = dims(p, tier), y = r(MID - D.oh / 2), mid = cx + r(D.ow / 2);
    wall += lamp(mid, y, D.ow, !!d);
    if (d) {
      wall += `<button class="hspot" data-act="hallpick" data-v="${p.id}" style="left:${cx}px;top:${y}px" aria-label="${p.name}: yours">${frame(p, d.cols, tier, D)}</button>`;
      wall += label(cx, y + D.oh + 14, Math.min(D.ow, 118), p.name, p.by ? `Inspired by ${p.by}` : 'Painted by you');
      floor += `<i class="hsheen" style="left:${r(mid - D.ow * .75)}px;top:${WH}px;width:${r(D.ow * 1.5)}px"></i>`;
      spots.push(mid);
    } else {
      wall += `<button class="hspot wait" data-act="hallroom" data-v="${x.id}" style="left:${cx}px;top:${y}px;width:${D.ow}px;height:${D.oh}px" aria-label="Empty frame"></button>`;
    }
    cx += Math.max(D.ow, 118) + 56;
  }
  const W = Math.max(cx - 26, 560);
  // the people: as many as the wing draws, each before a painting that hangs, the nearer ones larger and drawn last
  const pull = wingPull(x, done, H), n = spots.length ? Math.max(1, Math.min(spots.length * 2, 14, r(pull / 4))) : 0, R = rng(x.id + spots.length + ':' + pull);
  const ppl = [];
  for (let i = 0; i < n; i++) { const dy = 36 + r(R() * 110); ppl.push([spots[(i * 5 + r(R() * 2)) % spots.length] + r((R() - .5) * 150), dy, .95 + dy / 380, COATS[r(R() * 5)], HAIR[r(R() * 4)], R() < .3]); }
  ppl.sort((a, b) => a[1] - b[1]);
  const crowd = ppl.map(([px, dy, s, c, h, b]) => visitor(Math.max(24, Math.min(W - 24, px)), WH + dy, s, c, h, b)).join('');
  return `<div class="hroom" style="width:${W}px;height:${HALL_H}px;${wallCss(x, dc.wall)}" data-w="${W}" data-mood="${dc.mood}" data-fixture="${dc.fixture}">
<i class="hwall"></i><i class="hshade"></i><i class="hcorn"></i><i class="hrail"></i><i class="hfloor"></i><i class="hfshade"></i>${floor}<i class="hskirt"></i><i class="hceiling" data-v="${ceiling}"></i>
<div class="hname"${font ? ` style="--hall-lettering:'${font}'"` : ''}><b>${x.name}</b><small>${wingSub(x)}</small></div>${wall}${crowd}</div>`;
}

const fmtDate = at => { try { return new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } };
// One painting up close: its frame under its lamp, the card beside it, and the three frames with the one it has earned.
const ZOOM = '<span class="zbadge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#1c2a4a" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5"/></svg></span>';
export function closeHtml(p, d, x) {
  const tier = tierOf(d.avg), ar = (p.w || 200) / (p.h || 150), tall = ar < 1;
  const D = { b: tier === 'plain' ? 9 : 16, m: tall ? 10 : 0 };
  const pic = `<span class="hfr ${tier} zoomable" data-act="view" data-v="yours" data-id="${p.id}" role="button" aria-label="See it full screen" style="--b:${D.b}px;--m:${D.m}px;--pw:min(${tall ? 54 : 74}vw, ${tall ? 230 : 320}px, ${(tall ? 34 : 30) * ar}vh)"><span class="hbev"><span class="hmat"><span class="hpic">${paintingSvg(p, d.cols, { cls: 'lg', label: `${p.name}: yours` })}<i></i></span></span></span>${ZOOM}</span>`;
  const sub = p.by ? `<small>Inspired by ${p.by}${p.year ? `, ${String(p.year).replace(/^c\. /, '')}` : ''}</small>` : '';
  const when = d.at ? ` · ${fmtDate(d.at)}` : '';
  const chips = TIERS.map(([k, at, name]) => `<span class="htier ${k}${k === tier ? ' on' : ''}"><i></i><b>${name}</b><small>${at}%</small></span>`).join('');
  return `<div class="hclose" style="${wallCss(x)}"><div class="hcwall"><i class="hcorn"></i><i class="hcpool"></i><i class="hclampstem"></i><i class="hclamp"></i>${pic}
<div class="hcard"><b>${p.name}</b>${sub}<em>Painted by you${when}</em></div></div>
<div class="hcfloor"></div>
<div class="htiers" aria-label="Frames: ${TIERS.map(([, at, n]) => `${n.toLowerCase()} at ${at}%`).join(', ')}. Yours matched ${d.avg}%.">${chips}</div>
<div class="pmbtns two hbtns"><button class="big" data-act="hallagain">Repaint</button><button class="big hshare" data-act="share">Share</button></div></div>`;
}

// The Gallery's banner: a glimpse of the hall (the best three paintings on the first wing that has any) and the way in.
export function bannerHtml(done, preview = false) {
  const x = EXHIBITS.slice().sort((a, b) => wingPull(b, done) - wingPull(a, done))[0];
  const best = hung(x, done).slice().sort((a, b) => done[b.id].avg - done[a.id].avg).slice(0, 3);
  let cx = 18, s = '';
  for (const p of preview ? x.paintings.slice(0, 2) : best) {
    const t = preview ? 'wood' : tierOf(done[p.id].avg), D = dims(p, t), y = r(182 - D.oh / 2);
    const spot = `left:${cx}px;top:${y}px;width:${D.ow}px;height:${D.oh}px`;
    s += lamp(cx + r(D.ow / 2), y, D.ow, !preview);
    s += preview ? `<span class="hspot wait" style="${spot}"></span>` : `<span class="hspot" style="left:${cx}px;top:${y}px">${frame(p, done[p.id].cols, t, D)}</span>`;
    cx += D.ow + 44;
  }
  const scene = `<span class="hbroom" aria-hidden="true"><i class="hwall"></i><i class="hshade"></i><i class="hcorn"></i>${s}<i class="hbfloor"></i><i class="hbskirt"></i></span>`;
  if (preview) return `<div class="hbanner preview" style="${wallCss(x)}">${scene}<span class="hbfoot"><b>Your museum</b><em>One painting to go</em></span></div>`;
  return `<button class="hbanner" data-act="hall" style="${wallCss(x)}" aria-label="Your hall: visit">${scene}<span class="hbfoot"><b>Your hall</b><em>Visit ›</em></span></button>`;
}

// Back in the game: the people who came while it was shut, and what they left.
export function noteHtml(people, dropsHtml, done) {
  const x = EXHIBITS.slice().sort((a, b) => wingPull(b, done) - wingPull(a, done))[0];
  const p = hung(x, done).slice().sort((a, b) => done[b.id].avg - done[a.id].avg)[0];
  let room = '';
  if (p) {
    const t = tierOf(done[p.id].avg), D = dims(p, t), ox = r(342 - D.ow / 2), y = r(186 - D.oh / 2), R = rng('note' + people);
    const ppl = [[110, 40], [236, 72], [352, 30], [470, 66], [590, 44]].map(([px, dy]) => visitor(px + r(R() * 24), 340 + dy, 1.1 + dy / 240, COATS[r(R() * 5)], HAIR[r(R() * 4)], R() < .3)).join('');
    room = `<span class="hnroom" style="${wallCss(x)}"><i class="hwall"></i><i class="hshade"></i><i class="hcorn"></i>${lamp(342, y, D.ow, true)}<span class="hspot" style="left:${ox}px;top:${y}px">${frame(p, done[p.id].cols, t, D)}</span><i class="hbfloor"></i><i class="hbskirt"></i>${ppl}</span>`;
  }
  return `<div class="unl hnote" role="dialog" aria-label="While you were away"><div class="unlcard">${room}
<p class="unlh">While you were away</p>
<p class="unlsay">${people === 1 ? '1 person' : `${people.toLocaleString('en-US')} people`} came to see your paintings.</p>
<p class="hngot">+${dropsHtml}</p>
<button class="big pmgo next" data-act="hallcollect">Collect</button></div></div>`;
}

// The drawn room, scaled to the height it has (after each render and when the window changes).
export function fitHall(root = document) {
  for (const el of root.querySelectorAll('.hbroom, .hnroom')) { const k = el.parentElement.clientWidth / 684; el.style.transform = `scale(${k})`; el.parentElement.style.setProperty('--rk', k); if (el.classList.contains('hbroom')) el.parentElement.style.height = Math.round(370 * k) + 'px'; }
  const strip = root.querySelector('.hstrip'), room = strip && strip.querySelector('.hroom'); if (!room) return;
  const s = strip.clientHeight / HALL_H, w = +room.dataset.w;
  room.style.transform = `scale(${s})`;
  strip.querySelector('.hpad').style.cssText = `width:${Math.max(Math.ceil(w * s), strip.clientWidth)}px;height:100%`;
}
