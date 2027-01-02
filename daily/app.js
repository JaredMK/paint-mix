// Today's Color: the page. One color a day; mix five paints until yours disappears into it. The score is the tries it took.
import { coat } from './coat.js?v=22';
import { carryOut, carryIn, mergeSave, NAME, PAINTS, CAP, paint, dayNo, dayDate, dayRecipe, sum, counts, mixOf, match, triesWord, hintsDue, CLUES, nextSplash, lockIn, record, shareText, saysOf } from './game.js?v=22';
import { stir } from './stir.js?v=22';
import { paintCard, inkOn } from './card.js?v=22';
import { week, sheet } from './cal.js?v=22';
import { track, flush, isNew, become, BUILD, PREVIEW, LIVE } from './log.js?v=22';

const $ = id => document.getElementById(id), rgb = c => `rgb(${c.join(',')})`, wait = ms => new Promise(ok => setTimeout(ok, ms));
const VIA = (/\/s\/([^/]+)$/.exec(location.pathname) || [])[1];
if (VIA) history.replaceState(null, '', location.pathname.replace(/s\/[^/]*$/, '') + location.search + location.hash);   // came by a shared score's link (daily/s/12): the same page, at its own address
const HERE = location.origin + location.pathname.replace(/index\.html$/, ''), WHERE = (location.host + location.pathname).replace(/index\.html$/, '').replace(/^www\./, '').replace(/\/$/, '');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, STIR = calm ? 60 : 900;

// ── The save ────────────────────────────────────────────────────────────────────────────────────────────────────────
// S: { day: { n, seq, pre, tries: [{ c, pct, seq, h }], hints, done }, log: { day: tries } }. pre: how many of seq are already mixed.
const KEY = 'todayscolor.v1', OLD = 'paintmix.v1';
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const save = () => { if (PREVIEW) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private browsing: this visit only */ } };
const blank = n => ({ n, seq: [], pre: 0, tries: [], hints: [], done: false });
let S = PREVIEW ? { day: blank(dayNo() + 40 + Math.floor(Math.random() * 200)), log: {} } : read(KEY);
if (!S || !S.log) {
  S = { day: null, log: {} };
  // Someone who played the daily inside Perfect Palette on this phone brings their record along, once.
  const o = read(OLD), D = o && o.daily;
  if (o && o.dailyLog) for (const [d, t] of Object.entries(o.dailyLog)) if (+t > 0) S.log[d] = +t;
  if (D && D.r && Array.isArray(D.r.seq) && Array.isArray(D.tries) && D.tries.every(t => Array.isArray(t.c) && Array.isArray(t.seq))) S.day = { n: D.n, seq: D.r.seq, pre: D.r.pre || 0, tries: D.tries, hints: D.hints || [], done: !!D.r.res };
}
// The move to kromamix.art (Jared bought it 2027-01-01). A streak is kept under the address it was played at, so the
// old address sends everyone on with their record in the link, and the new one takes it in (game.js carryIn). MOVED
// stays false until the new address serves this same build.
const NEW = 'https://kromamix.art/', MOVED = true;
const from = /[#&]from=([\w-]+)/.exec(location.hash);
if (from && !PREVIEW) {
  const inc = carryIn(from[1]);
  if (inc) { mergeSave(S, inc); save(); if (inc.id && isNew) become(inc.id); if (inc.x) try { localStorage.setItem('paintmix.devx', '1'); } catch (e) { /* not kept */ } track('moved', { days: Object.keys(inc.log).length }); }
  history.replaceState(null, '', location.pathname + location.search);
}
if (MOVED && !PREVIEW && location.hostname === 'jaredmk.github.io') {   /* the old address alone: a test's made-up host stays put */ let id = null, x = false; try { id = isNew ? null : localStorage.getItem('todayscolor.id'); x = localStorage.getItem('paintmix.devx') === '1'; } catch (e) { /* none */ } location.replace(`${NEW}${VIA ? `s/${VIA}` : ''}#from=${carryOut(S, id, x)}`); }
let D, R, TC, busy = false;                        // today's play, its recipe, its color
function deal() {
  const n = dayNo();
  // a day back after flying west keeps the later one
  if (!PREVIEW && (!S.day || (S.day.n !== n && S.day.n !== n + 1))) S.day = blank(n);
  D = S.day; R = dayRecipe(D.n); TC = mixOf(R);
  if (D.info == null) D.info = D.hints.length ? CLUES : 0;   // a play from before the clues goes on locking
  const st = document.documentElement.style; st.setProperty('--day', rgb(TC)); st.setProperty('--on', inkOn(TC));
  $('date').textContent = dayDate(PREVIEW ? dayNo() : D.n);
  save(); pour(); cal();
}

// The calendar's history. ?preview shows a made-up one, every day so far but one, so there is something to look at.
const SAMPLE = PREVIEW ? Object.fromEntries(Array.from({ length: Math.max(0, dayNo()) }, (_, n) => [n, 2 + (n * 7) % 5]).filter(([n]) => n !== dayNo() - 6)) : null;
function hist() {
  const today = PREVIEW ? dayNo() : Math.max(dayNo(), D.n), log = PREVIEW ? { ...SAMPLE, ...(D.done ? { [today]: D.tries.length } : {}) } : S.log;
  return { today, log, has: n => n >= 0 && n <= today && log[n] > 0, col: n => (PREVIEW && n === today ? TC : mixOf(dayRecipe(n))) };
}
const cal = () => { $('bcal').innerHTML = week(hist()); };
// Today's place in the week gets its color: a drop of it flies up from the result and lands there.
function landDot() {
  const el = $('bcal').querySelector('.now i'), pop = () => { cal(); $('bcal').querySelector('.td i')?.classList.add('pop'); };
  if (!el || calm || !el.animate || !hist().has(hist().today)) { cal(); return; }
  const b = el.getBoundingClientRect(), d = document.createElement('span'), x0 = innerWidth / 2, y0 = Math.min(innerHeight * .4, 300), x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
  d.className = 'fly'; d.style.background = rgb(TC); document.body.append(d);
  d.animate([{ transform: `translate(${x0}px,${y0}px) scale(1.5)`, opacity: 0 }, { opacity: 1, offset: .2 }, { transform: `translate(${x1}px,${y1}px) scale(.8)`, opacity: 1 }], { duration: 640, easing: 'cubic-bezier(.5,0,.25,1)' }).onfinish = () => { d.remove(); pop(); buzz(8); };
}
function colors() { const H = hist(); openDlg(sheet(H)); track('cal'); }

// ── The board ────────────────────────────────────────────────────────────────────────────────────────────────────────
const SPOTS = [[-10, -9], [11, -4], [-2, 13], [-21, 6], [18, 13], [4, -21], [-16, -22], [-17, 22]];
const at = i => ({ x: SPOTS[i % 8][0], y: SPOTS[i % 8][1], r: 11.5 });
const mixc = (c, t, a) => rgb(c.map((v, j) => Math.round(v + (t[j] - v) * a)));
// A squirt of wet paint in the dish: not quite round, a soft light on it.
const squirt = (k, i, nw) => { const { x, y, r } = at(i), c = paint(k)[2], a = i * 47, w = k === 'w'; return `<g transform="translate(${x} ${y}) rotate(${a})"><g class="bl${nw ? ' new' : ''}"><path d="M${r} 0C${r + .6} ${r * .6} ${r * .5} ${r * 1.02} 0 ${r}S${-r * .98} ${r * .62} ${-r * 1.04} 0 ${-r * .6} ${-r} 0 ${-r * .97} ${r * .96} ${-r * .56} ${r} 0z" fill="${rgb(c)}"${w ? ' stroke="#d5d2c8" stroke-width=".7"' : ''}/><g transform="rotate(${-a})"><path d="M${-r * .56} ${-r * .3}C${-r * .46} ${-r * .52} ${-r * .28} ${-r * .64} ${-r * .04} ${-r * .66}" fill="none" stroke="#fff" stroke-opacity="${w ? .9 : .42}" stroke-width="${r * .13}" stroke-linecap="round"/><circle cx="${r * .22}" cy="${-r * .6}" r="${r * .07}" fill="#fff" fill-opacity="${w ? .9 : .5}"/></g></g></g>`; };
// The round you mix in, painted by hand: an uneven edge, a little rough where the brush left it. Three of each, a breath apart.
const round = (r0, ph, grow = 0) => { const n = 160, o = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, drag = Math.max(0, Math.cos(a - 2.2)) ** 8 + .7 * Math.max(0, Math.cos(a + .7)) ** 10, r = r0 * (1 + .006 * Math.sin(2 * a + ph) + .011 * Math.sin(3 * a + 1.7 * ph + 1) + .008 * Math.sin(5 * a + ph + 2) + .005 * Math.sin(8 * a + 2 * ph) + grow * .008 * Math.sin(4 * a + 3 * ph) + .009 * drag * Math.sin(19 * a) * Math.sin(31 * a + 1)); o.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`); } return `polygon(${o.join()})`; };
[0, .55, -.5].forEach((d, i) => { document.documentElement.style.setProperty(`--blob${i}`, round(48.3, .8 + d)); }); document.documentElement.style.setProperty('--rimc', round(48.2, .8, 1));
const same = (a, b) => a.length === b.length && [...a].sort().join('') === [...b].sort().join('');
const locked = () => D.hints.length, taken = () => D.info + locked(), plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const shut = () => locked() === sum(R);            // every splash of the answer locked in

// The day's color: one dry coat of it in thick strokes, perfectly flat round the dish where colors are compared.
function pour() {
  const cv = $('swatch'), box = cv.getBoundingClientRect(), W = box.width, H = box.height; if (W < 50 || H < 50) return;
  const u = Math.min(2, devicePixelRatio || 1), d = $('dish'); cv.width = Math.round(W * u); cv.height = Math.round(H * u);   // where the dish lies, whatever size it is shown at just now
  cv.getContext('2d').drawImage(coat(cv.width, cv.height, TC, { seed: D.n + 3, u, end: 11, calm: [(d.offsetLeft + d.offsetWidth / 2) * u, (d.offsetTop + d.offsetHeight / 2) * u, (d.offsetWidth / 2 + 8) * u] }), 0, 0);
}
new ResizeObserver(() => pour()).observe($('field'));
// A paint to pick from: a small puddle of wet paint, smooth, its edge running out in a lobe or two, with a soft wet light
// on its upper side. No brush ridges (Jared, 2026-12-31: "ridged potato chips") and no spirals.
let dabs = 0;
function dab(c, i) {
  const id = `d${++dabs}`, P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`, lum = .3 * c[0] + .59 * c[1] + .11 * c[2], pale = lum > 225, dark = lum < 60;
  const n = 56, ph = i * 1.9, lobes = [[.7 + i * 1.3, .42, 4.6], [3.3 + i * .9, .36, 3.6], [5 + i * 1.7, .5, 2.6]];
  const shape = (cx, cy, r0, k1) => { const pts = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; let r = r0 + k1 * (1 * Math.sin(2 * a + ph) + .8 * Math.sin(3 * a + ph * 2)); for (const [la, w, h] of lobes) { let d = Math.abs(a - la % (Math.PI * 2)); d = Math.min(d, Math.PI * 2 - d); r += k1 * h * Math.exp(-d * d / (w * w)); } pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a) * .95]); }
    let o = ''; pts.forEach((a, k) => { const b = pts[(k + 1) % n], m = P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); o += k ? `Q${P(...a)} ${m}` : `M${m}`; }); return o + `Q${P(...pts[0])} ${P((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2)}z`; };
  const o = shape(30, 30, 20.8, 1), hi = mixc(c, [255, 255, 255], pale ? 1 : dark ? .14 : .16), lo = mixc(c, [18, 22, 52], pale ? .2 : dark ? .5 : .32);
  return `<svg viewBox="3.5 3.5 53 53" aria-hidden="true"><defs><clipPath id="${id}"><path d="${o}"/></clipPath><linearGradient id="${id}g" x1=".25" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${rgb(c)}"/><stop offset="1" stop-color="${mixc(c, [18, 22, 52], pale ? .07 : .13)}"/></linearGradient><filter id="${id}s" x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="${id}t" x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation=".8"/></filter></defs>
    <path d="${o}" transform="translate(.4 1.8)" fill="#1a1c30" fill-opacity=".28" filter="url(#${id}s)"/><path d="${o}" fill="url(#${id}g)"/>
    <g clip-path="url(#${id})" fill="none" stroke-linecap="round"><path d="${o}" stroke="${lo}" stroke-opacity="${pale ? .8 : .6}" stroke-width="3" transform="translate(-.9 -1.4)" filter="url(#${id}s)"/>
      <path d="${shape(30, 30, 16.2, .8)}" stroke="#fff" stroke-opacity="${pale ? 1 : dark ? .4 : .55}" stroke-width="2.6" stroke-dasharray="17 200" stroke-dashoffset="-76" filter="url(#${id}t)"/>
      <ellipse cx="37.5" cy="16.8" rx="2.1" ry="1.3" transform="rotate(28 37.5 16.8)" fill="#fff" fill-opacity="${pale ? 1 : dark ? .5 : .7}" filter="url(#${id}t)"/></g>${pale ? `<path d="${o}" fill="none" stroke="#c4c1b6" stroke-width=".8"/>` : ''}</svg>`;
}
$('paints').innerHTML = PAINTS.map(([k, name, c], i) => `<button data-k="${k}" aria-label="${name}"><i>${dab(c, i)}</i>${name}</button>`).join('');

function draw(o = {}) {
  const n = D.seq.length, pre = D.pre, c = counts(D.seq), fresh = n > pre;
  const base = pre ? mixOf(counts(D.seq.slice(0, pre))) : null;
  $('dish').classList.toggle('mixed', !!pre && !fresh);
  $('stir').style.visibility = 'hidden';
  $('paint').innerHTML = (base ? `<rect x="-40" y="-40" width="80" height="80" fill="${rgb(base)}"/>` : '') + D.seq.slice(pre).map((k, i) => squirt(k, i, pre + i === o.added)).join('');
  $('empty').hidden = n > 0 || D.tries.length > 0; $('tries').hidden = !D.tries.length;   // the one instruction, right over the paints it is about
  const pct = $('pct'), show = pre && !fresh;
  pct.className = show ? 'on' : ''; if (!o.landed && show) pct.style.animation = 'none'; else pct.style.animation = '';
  if (show) { pct.style.color = inkOn(base); const p = match(base, TC), say = saysOf(p); pct.innerHTML = `<b>${p}%</b><small>${say}</small>`; } else pct.textContent = '';
  const spots = sum(R), kinds = Object.keys(R).length;
  $('pips').innerHTML = Array.from({ length: CAP }, (_, i) => (D.seq[i] ? `<i class="on${i < locked() ? ' lk' : ''}" style="background:${rgb(paint(D.seq[i])[2])}"></i>` : `<i${D.info && i >= spots ? ' class="x"' : ''}></i>`)).join('');
  // what the first two hints told: it stays on the board
  const clued = !$('clue').hidden; $('clue').hidden = !D.info; $('clue').textContent = D.info ? `Uses ${plural(spots, 'spot')}${D.info > 1 ? ` · ${plural(kinds, 'paint')}` : ''}` : '';
  $('field').classList.toggle('clued', !!D.info); if (clued !== !$('clue').hidden) pour();
  const x = $('tries').scrollLeft, now = pre && !fresh ? D.tries.map(t => same(t.seq, D.seq)).lastIndexOf(true) : -1;
  $('tries').innerHTML = D.tries.length ? D.tries.map((t, i) => `<button data-i="${i}" class="${i === now ? 'at' : ''}${o.landed && i === D.tries.length - 1 ? ' nw' : ''}" style="background:${rgb(t.c)};color:${inkOn(t.c)}" aria-label="Try ${i + 1}, ${t.pct}%. Go on from it">${t.pct}</button>`).join('') : '';
  document.querySelectorAll('#paints button').forEach(b => { const q = c[b.dataset.k], i = b.firstElementChild; b.disabled = shut(); b.classList.toggle('full', n >= CAP); i.querySelector('b')?.remove(); if (q) i.insertAdjacentHTML('beforeend', `<b>${q}</b>`); b.setAttribute('aria-label', `${paint(b.dataset.k)[1]}${q ? `, ${q} in` : ''}`); });
  $('undo').disabled = n <= Math.max(pre, locked()); $('clear').disabled = n <= locked(); $('mix').disabled = !fresh;
  $('hint').disabled = false; $('hint').hidden = D.done || hintsDue(R, taken(), D.tries.length) < 1;
  $('tries').scrollLeft = o.keep ? x : 1e5;           // the latest try in view
  $('play').classList.toggle('nudge', !n && !D.tries.length && !Object.keys(S.log).length);
}
const buzz = v => { try { if (navigator.vibrate) navigator.vibrate(v); else $('hap').click(); } catch (e) { /* none here */ } };
let toastT; const toast = s => { $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 1700); };

function add(k) {
  if (busy || D.done || shut()) return;
  endIntro();
  if (D.seq.length >= CAP) {                       // full: say so, and what to do about it
    const fresh = D.seq.length > D.pre; toast(fresh ? 'The bowl is full. Mix it, or undo some.' : 'The bowl is full. Clear it to go again.'); buzz(8);
    $('play').classList.remove('ask', 'askmix'); void $('play').offsetWidth; $('play').classList.add(fresh ? 'askmix' : 'ask'); return;
  }
  D.seq.push(k); buzz(8); fly(k, D.seq.length - 1 - D.pre); save(); draw({ added: D.seq.length - 1, keep: true });
}
// The squirt's flight from its paint to the dish.
function fly(k, i) {
  if (calm || !document.body.animate) return;
  const a = document.querySelector(`#paints [data-k="${k}"] i`).getBoundingClientRect(), b = $('dish').getBoundingClientRect(), p = at(i), s = b.width / 78, d = document.createElement('span');
  const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2 + p.x * s, y1 = b.top + b.height / 2 + p.y * s;
  d.className = 'fly'; d.style.background = rgb(paint(k)[2]); document.body.append(d);
  d.animate([{ transform: `translate(${x0}px,${y0}px) scale(.8)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) + Math.abs(y1 - y0) * .22}px) scale(1.15,.95)` }, { transform: `translate(${x1}px,${y1}px) scale(.9)` }], { duration: 190, easing: 'cubic-bezier(.3,0,.7,1)' }).onfinish = () => d.remove();
}
function undo() { if (busy || D.done || D.seq.length <= Math.max(D.pre, locked())) return; D.seq.pop(); buzz(8); save(); draw({ keep: true }); }
function clear() { if (busy || D.done || D.seq.length <= locked()) return; D.seq = D.hints.slice(); D.pre = 0; buzz(8); save(); draw({ keep: true }); }
function back(i) {                                 // an earlier try's paints, to go on from: no try is spent
  const t = D.tries[i]; if (busy || D.done || shut() || !t) return;
  const q = lockIn(t.seq, D.hints); D.seq = q.seq; D.pre = q.whole ? q.seq.length : 0; buzz(8); save(); draw({ keep: true });
}
async function hint() {
  if (busy || D.done || hintsDue(R, taken(), D.tries.length) < 1) return;
  if (D.info < CLUES) {                            // first how many spots, then how many paints
    D.info++; buzz([18, 60, 18]); track('hint', { n: D.n, tries: D.tries.length, h: taken() }); save(); draw({ keep: true });
    toast(D.info === 1 ? `It uses ${plural(sum(R), 'spot')}` : `It uses ${plural(Object.keys(R).length, 'paint')}`); return;
  }
  const best = D.tries.reduce((a, t) => (t.pct > a.pct ? t : a)), k = nextSplash(R, D.hints, best.seq);
  D.hints.push(k); D.seq = lockIn(D.seq, D.hints).seq; D.pre = 0; if (shut()) D.seq = D.hints.slice();
  buzz([18, 60, 18]); track('hint', { n: D.n, tries: D.tries.length, h: taken() }); save(); draw({ added: locked() - 1 }); toast(`${paint(k)[1]} locked in`);
  if (shut()) { busy = true; await wait(1300); busy = false; mix(); }   // that was the last of the answer
}
async function mix() {
  if (busy || D.done || D.seq.length <= D.pre) return;
  busy = true;
  const pre = D.pre, m = counts(D.seq), c = mixOf(m), pct = match(c, TC), h = taken() - D.tries.reduce((a, t) => a + (t.h || 0), 0);
  const sc = { blobs: D.seq.slice(pre).map((k, i) => ({ ...at(i), c: paint(k)[2] })), base: pre ? mixOf(counts(D.seq.slice(0, pre))) : null, pre, final: c, under: [255, 255, 255] };
  D.tries.push({ c, pct, seq: D.seq.slice(), ...(h > 0 ? { h } : {}) }); D.pre = D.seq.length;
  if (pct === 100) { D.done = true; S.log[D.n] = D.tries.length; track('done', { n: D.n, tries: D.tries.length, hints: taken() }); }
  else if (D.tries.length === 1) track('start', { n: D.n });
  save();                                          // before the show, so a closed tab loses nothing
  document.querySelectorAll('#desk button').forEach(b => { b.disabled = true; });
  buzz(14); $('stir').style.visibility = 'visible';
  setTimeout(() => $('dish').classList.add('mixed'), STIR * .7);
  await stir($('stir'), sc, STIR);
  buzz(pct === 100 ? [35, 45, 35, 45, 90] : pct >= 80 ? [18, 60, 18] : 8);
  draw({ landed: true });
  if (pct < 100) { busy = false; return; }
  document.querySelectorAll('#desk button').forEach(b => { b.disabled = true; });
  $('dish').insertAdjacentHTML('beforeend', '<span class="ring"></span><span class="ring"></span>');
  await wait(calm ? 700 : 1000); $('pct').classList.add('gone'); await wait(calm ? 200 : 450);   // the number goes: nothing left but the color
  const b = $('dish').getBoundingClientRect(), f = $('flood'); f.style.setProperty('--fx', `${b.left + b.width / 2}px`); f.style.setProperty('--fy', `${b.top + b.height / 2}px`);
  void f.offsetWidth; f.classList.add('go2'); await wait(calm ? 0 : 720);
  showDone(true); f.classList.add('out'); await wait(calm ? 0 : 360); f.className = ''; busy = false; landDot();
}

// The opening: the whole field is the target color and says so, then the round to mix in grows out of it.
let introT = 0;
function intro() { if (calm || D.done || D.seq.length || D.tries.length) return; $('field').classList.add('intro'); clearTimeout(introT); introT = setTimeout(endIntro, 1500); }
function endIntro() { clearTimeout(introT); $('field').classList.remove('intro'); }

// ── The result ───────────────────────────────────────────────────────────────────────────────────────────────────────
const WORDS = ['First try!', 'Sharp eye', 'Great eye', 'Great eye', 'Nicely mixed', 'Nicely mixed', 'Got it', 'Got it', 'Got it'];
const cardData = () => ({ n: D.n, target: TC, tries: D.tries, where: WHERE, word: taken() ? 'Got it' : WORDS[D.tries.length - 1] || 'You stuck with it' });
function statsHtml() {
  const st = record(S.log, dayNo()), most = Math.max(1, ...st.bars), on = D.done ? Math.min(D.tries.length, 10) - 1 : -1;
  const nums = [[st.played, 'Played'], [st.played ? st.avg.toFixed(1) : '–', 'Average'], [st.streak, 'Streak'], [st.best, 'Best streak']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('');
  return `<div class="nums">${nums}</div><div class="bars" role="list" aria-label="Tries">${st.bars.map((v, i) => `<div role="listitem" class="${i === on ? 'on' : ''}" aria-label="${i === 9 ? '10 or more tries' : triesWord(i + 1)}: ${v}"><b>${i === 9 ? '10+' : i + 1}</b><span><i style="width:${100 * v / most}%">${v}</i></span></div>`).join('')}</div>`;
}
const PP = `<a class="pp" href="../"><img src="../icons/icon-192.png" alt="" width="56" height="56" loading="lazy"><span><b>Perfect Palette</b>Endless colors, and famous paintings to fill in.</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>`;
const BUILD_LINE = `Build ${BUILD}`;
function showDone(reveal) {
  $('play').hidden = true; const el = $('done'); el.hidden = false; scrollTo(0, 0);
  el.innerHTML = `<canvas id="card" role="img" aria-label="Matched in ${triesWord(D.tries.length)}"></canvas>
    <div class="sharebar"><button class="pill go" id="share">Share</button><button class="pill" id="copy">Copy text</button></div>
    <div class="pad"><div class="next" id="next"></div><h2>Your stats</h2>${statsHtml()}${PP}<p class="small"><a href="../privacy.html">Privacy</a> · ${BUILD_LINE}</p></div>`;
  const d = cardData(), cv = $('card'), t0 = performance.now(), ms = calm || !reveal ? 0 : 900 + Math.min(D.tries.length, 8) * 130;
  const tick = () => { const t = ms ? Math.min(1, (performance.now() - t0) / ms) : 1; if (!cv.isConnected) return; paintCard(cv, d, { screen: true, t }); if (t < 1) requestAnimationFrame(tick); };
  const faces = document.fonts.load('800 100px "Schibsted Grotesk"').catch(() => {});
  if (ms) tick(); else faces.then(tick);
  clock();
}
function clock() {
  const el = $('next'); if (!el) return;
  if (PREVIEW) { if (!el.innerHTML) el.innerHTML = '<span>Preview</span><button class="pill go" onclick="location.reload()">Another color</button>'; return; }
  if (dayNo() > D.n) { if (!el.querySelector('button')) { el.innerHTML = '<span>A new color is here</span><button class="pill go" id="again">Play</button>'; } return; }
  const now = new Date(), s = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now) / 1000)), p = v => String(v).padStart(2, '0');
  el.innerHTML = `<span>Next color</span><b>${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}</b>`;
}
setInterval(() => { if (!$('done').hidden && document.visibilityState !== 'hidden') clock(); }, 1000);
// Share sends a link, not a picture: it shows as a preview with the score for its title and today's color, and a tap
// on it opens the game (Jared, 2027-01-01). The pages it links to: tools/daily-site-share.mjs.
const put = async s => { try { await navigator.clipboard.writeText(s); return true; } catch (e) { const t = document.createElement('textarea'); t.value = s; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } };
let sharing = false;
async function share() {
  if (sharing) return; sharing = true; buzz(8);
  const url = `${HERE}s/${D.tries.length > 30 ? 'more' : D.tries.length}`; let r;
  if (navigator.share) { try { await navigator.share({ url }); r = 'shared'; } catch (e) { r = e.name === 'AbortError' ? 'cancelled' : 'failed'; if (r === 'failed') toast('Tap Share again'); } }
  else if (await put(url)) { r = 'link'; toast('Link copied'); } else { r = 'failed'; toast('Couldn’t copy'); }
  track('share', { n: D.n, r }); sharing = false;
}
async function copy() {
  buzz(8); if (!await put(shareText(D.n, D.tries, HERE))) { toast('Couldn’t copy'); return; }
  toast('Copied'); track('share', { n: D.n, r: 'copy' });
}

// ── Help and stats ───────────────────────────────────────────────────────────────────────────────────────────────────
function openDlg(html) { $('dlgin').innerHTML = html; if (!$('dlg').open) $('dlg').showModal(); }
function help() {
  openDlg(`<h2>How to play</h2><p class="step" aria-hidden="true"></p>
    <div class="demo" aria-hidden="true"><div class="dsw"><div class="ddish"><svg viewBox="-39 -39 78 78"></svg><canvas></canvas><b></b></div><span class="dpips">${'<i></i>'.repeat(CAP)}</span><em>Target color</em></div>
      <div class="dpaints">${PAINTS.map(([k, , c], i) => `<i data-p="${k}">${dab(c, i)}</i>`).join('')}</div><span class="dmix">Mix</span><span class="tap"></span></div>
    <div class="dnav"><button data-step="-1" aria-label="Back">${ARROW('M15 5l-7 7 7 7')}</button><span aria-hidden="true">${STEPS.map(() => '<i></i>').join('')}</span><button data-step="1" aria-label="Next">${ARROW('M9 5l7 7-7 7')}</button></div>
    <ol class="vh">${STEPS.map(t => `<li>${t}</li>`).join('')}</ol>
    <button class="pill go" data-close>Play</button><p class="small">${BUILD_LINE}</p>`);
  demo();
}
// The steps, played on a small board of their own, round and round until the sheet closes. Back and Next go to a step,
// which then repeats until they are tapped again.
const STEPS = ['Mix paints to match the target color.', 'Tap paints to add them.', `Use up to ${CAP} spots. The color may need fewer.`, 'Tap Mix to see how close you are.', 'Add more paint and mix again.', 'Match it in as few tries as you can.'];
const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
let demoRun = 0, demoAt = 0;
async function demo(from = 0, stay = false) {
  const id = ++demoRun, box = $('dlg').querySelector('.demo'), $$ = q => box.querySelector(q), svg = $$('svg'), pct = $$('b'), tap = $$('.tap'), dish = $$('.ddish');
  const old = $$('canvas'), cv = old.cloneNode(); old.replaceWith(cv);          // a stir still running ends on the old one
  box.querySelectorAll('.dn').forEach(e => e.classList.remove('dn')); tap.classList.remove('on');
  const goal = mixOf({ y: 3, b: 1 }), on = () => demoRun === id && box.isConnected && $('dlg').open;
  box.style.setProperty('--t', rgb(goal)); box.style.setProperty('--ton', inkOn(goal));
  const pause = async ms => { await wait(ms); if (!on()) throw 0; };
  let seq = [], pre = 0;
  const pips = [...box.querySelectorAll('.dpips i')];
  const show = nw => { pips.forEach((e, i) => { e.style.background = seq[i] ? rgb(paint(seq[i])[2]) : ''; e.classList.toggle('on', !!seq[i]); }); cv.style.visibility = 'hidden'; svg.innerHTML = (pre ? `<rect x="-40" y="-40" width="80" height="80" fill="${rgb(mixOf(counts(seq.slice(0, pre))))}"/>` : '') + seq.slice(pre).map((k, i) => squirt(k, i, nw && pre + i === seq.length - 1)).join(''); };
  const result = () => { const c = mixOf(counts(seq)); pct.style.color = inkOn(c); pct.textContent = `${match(c, goal)}%`; };
  const touch = async el => {
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    tap.style.translate = `${a.left - b.left + a.width / 2}px ${a.top - b.top + a.height / 2 + 4}px`; tap.classList.add('on'); await pause(520);
    tap.classList.add('dn'); el.classList.add('dn'); await pause(150); tap.classList.remove('dn'); el.classList.remove('dn');
  };
  const add = async k => { await touch($$(`[data-p="${k}"]`)); pct.textContent = ''; dish.classList.remove('mixed'); seq.push(k); show(true); await pause(420); };
  const blend = async () => {
    await touch($$('.dmix')); const c = mixOf(counts(seq)); tap.classList.remove('on');
    cv.style.visibility = 'visible'; setTimeout(() => { if (on()) dish.classList.add('mixed'); }, STIR * .7);
    await stir(cv, { blobs: seq.slice(pre).map((k, i) => ({ ...at(i), c: paint(k)[2] })), base: pre ? mixOf(counts(seq.slice(0, pre))) : null, pre, final: c, under: [255, 255, 255] }, STIR); await pause(0);
    pre = seq.length; show(); result();
  };
  // each step: what is in the dish as it starts (splashes, how many are mixed), then what happens
  const play = [['', 0, () => pause(2600)], ['', 0, async () => { await pause(500); await add('y'); await add('b'); await pause(500); }], ['yb', 0, async () => { await pause(350); box.classList.add('spots'); await pause(2700); }], ['yb', 0, async () => { await pause(300); await blend(); await pause(1700); }],
    ['yb', 2, async () => { await pause(500); await add('y'); await add('y'); await pause(200); await blend(); await pause(700); }], ['ybyy', 4, () => pause(2800)]];
  try {
    for (let i = from; ; i = stay ? i : (i + 1) % STEPS.length) {
      const [start, mixed, act] = play[i]; demoAt = i; seq = [...start]; pre = mixed; show(); pct.textContent = ''; if (pre) result();
      dish.classList.toggle('mixed', !!pre); box.classList.toggle('goal', i === 0); box.classList.remove('spots'); if (i !== 3) tap.classList.remove('on');
      $('dlg').querySelector('.step').innerHTML = `<b>${i + 1}</b>${STEPS[i]}`; $('dlg').querySelectorAll('.dnav i').forEach((e, k) => e.classList.toggle('on', k === i));
      $('dlg').querySelector('[data-step="-1"]').disabled = i === 0; $('dlg').querySelector('[data-step="1"]').disabled = i === STEPS.length - 1;
      await act();
    }
  } catch (e) { if (e) throw e; }                  // the sheet closed, or another step was asked for
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (e.target.closest('.pp')) track('pp'); if (!b) { if (e.target === $('dlg')) $('dlg').close(); return; }
  if (e.detail) b.blur();                          // a clicked button lets go, so Enter is Mix
  if (b.dataset.k) add(b.dataset.k); else if (b.dataset.i) back(+b.dataset.i);
  else if (b.dataset.step) demo(Math.max(0, Math.min(STEPS.length - 1, demoAt + +b.dataset.step)), true);
  else if (b.closest('dialog')) $('dlg').close();
  else ({ undo, clear, mix, hint, share, copy, bhelp: () => { help(); track('help', { n: D.n }); }, bcal: colors, bstats: () => openDlg(`<h2>Your stats</h2>${statsHtml()}`), again: () => { deal(); $('done').hidden = true; $('play').hidden = false; document.querySelectorAll('.ring').forEach(x => x.remove()); draw(); intro(); scrollTo(0, 0); } }[b.id] || (() => {}))();
});
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || $('dlg').open || $('play').hidden) return;
  const k = e.key.toLowerCase();
  if ('rybkw'.includes(k) && k.length === 1) add(k); else if (k === 'backspace') undo(); else if (k === 'escape') clear(); else if (k === 'enter' && !(e.target.closest && e.target.closest('button, a'))) mix();
});
$('dlg').addEventListener('close', () => setTimeout(() => document.activeElement?.blur()));
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { leave(); return; }
  if (!busy && dayNo() > D.n) { if (D.done) clock(); else if (!D.tries.length) { deal(); draw(); } }
});
addEventListener('pagehide', leave);
// Put away part way: how far this play has come, once for every new try, for the admin page's "gave up after".
let told = '';
function leave() {
  const k = `${D.n}:${D.tries.length}:${taken()}`;
  if (!D.done && D.tries.length && k !== told) { told = k; track('left', { n: D.n, tries: D.tries.length, best: Math.max(...D.tries.map(t => t.pct)), hints: taken() }); }
  flush();
}

deal();
if (D.done) showDone(false); else { draw(); intro(); if (shut()) { busy = true; wait(1300).then(() => { busy = false; D.seq = D.hints.slice(); D.pre = 0; mix(); }); } }
// How they came: a shared score's link, or the site that linked here (its name alone).
const FROM = (() => { try { const h = new URL(document.referrer).hostname.replace(/^www\./, ''); return h === location.hostname.replace(/^www\./, '') ? '' : h.slice(0, 60); } catch (e) { return ''; } })();
track('open', { nw: isNew ? 1 : 0, n: D.n, ...(VIA ? { via: 'score' } : {}), ...(FROM ? { from: FROM } : {}) });
if ('serviceWorker' in navigator && !/\.test$/.test(location.hostname)) {
  // A new build takes over a page already open: the play is saved, so it loads again as soon as nothing is moving.
  const sw = navigator.serviceWorker, had = !!sw.controller; let stale = false, reg = null;
  const swap = () => { if (stale && !busy && !PREVIEW) { stale = false; location.reload(); } };
  sw.addEventListener('controllerchange', () => { if (had) { stale = true; swap(); } }); setInterval(swap, 1000);
  addEventListener('load', () => sw.register('sw.js').then(r => { reg = r; }).catch(() => {}));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && reg) reg.update().catch(() => {}); });
}
