// Today's Color: the page. One color a day; mix five paints until yours disappears into it. The score is the tries it took.
import { NAME, PAINTS, CAP, paint, dayNo, dayDate, dayRecipe, sum, counts, mixOf, match, triesWord, hintsDue, nextSplash, lockIn, record, shareText, saysOf } from './game.js?v=6';
import { stir } from './stir.js?v=6';
import { paintCard, cardFile, inkOn } from './card.js?v=6';
import { track, flush, isNew, BUILD, PREVIEW } from './log.js?v=6';

const $ = id => document.getElementById(id), rgb = c => `rgb(${c.join(',')})`, wait = ms => new Promise(ok => setTimeout(ok, ms));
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
let D, R, TC, busy = false;                        // today's play, its recipe, its color
function deal() {
  const n = dayNo();
  // a day back after flying west keeps the later one
  if (!PREVIEW && (!S.day || (S.day.n !== n && S.day.n !== n + 1))) S.day = blank(n);
  D = S.day; R = dayRecipe(D.n); TC = mixOf(R);
  const st = document.documentElement.style; st.setProperty('--day', rgb(TC)); st.setProperty('--on', inkOn(TC));
  $('date').textContent = PREVIEW ? 'Preview: not saved' : dayDate(D.n);
  save(); pour();
}

// ── The board ────────────────────────────────────────────────────────────────────────────────────────────────────────
const SPOTS = [[-10, -9], [11, -4], [-2, 13], [-21, 6], [18, 13], [4, -21], [-16, -22], [-17, 22]];
const at = i => ({ x: SPOTS[i % 8][0], y: SPOTS[i % 8][1], r: 11.5 });
// A squirt: not quite round, with a wet light on it.
const squirt = (k, i, nw) => { const { x, y, r } = at(i), c = paint(k)[2], a = i * 47; return `<g transform="translate(${x} ${y}) rotate(${a})"><g class="bl${nw ? ' new' : ''}"><path d="M${r} 0C${r + .6} ${r * .6} ${r * .5} ${r * 1.02} 0 ${r}S${-r * .98} ${r * .62} ${-r * 1.04} 0 ${-r * .6} ${-r} 0 ${-r * .97} ${r * .96} ${-r * .56} ${r} 0z" fill="${rgb(c)}"${k === 'w' ? ' stroke="#d5d2c8" stroke-width=".7"' : ''}/><path transform="rotate(${-a})" d="M${-r * .55} ${-r * .2}A${r * .62} ${r * .62} 0 0 1 ${-r * .05} ${-r * .6}" fill="none" stroke="#fff" stroke-opacity="${k === 'k' ? .3 : .55}" stroke-width="1.8" stroke-linecap="round"/></g></g>`; };
const same = (a, b) => a.length === b.length && [...a].sort().join('') === [...b].sort().join('');
const locked = () => D.hints.length;
const shut = () => locked() === sum(R);            // every splash of the answer locked in

// The day's color as a pour of wet paint: soft uneven edges, a few drips, light along the top. Flat where colors are compared.
const DROOP = 24;                                  // the room under the pour for its drips
function pour() {
  const box = $('swatch').getBoundingClientRect(), W = box.width, H = box.height - DROOP; if (W < 50 || H < 50) return;
  const f = v => v.toFixed(1), e = (t, a) => a * (Math.sin(t * 2.1 + 1) + .6 * Math.sin(t * 4.7 + 2)), R = 30, P = [];
  const side = (n, at) => { for (let i = 0; i <= n; i++) P.push(at(i / n)); };
  side(7, t => [R + (W - 2 * R) * t, 4 + e(t * 3, 1.8)]);
  side(5, t => [W - 4 + e(t * 3 + 2, 2), R + (H - 2 * R) * t]);
  // the lower edge, right to left, letting go of a drip here and there: [where, how long, how wide]
  const drips = [[.86, .95, 7], [.205, .62, 6], [.13, 1.12, 8]].map(([x, l, w]) => [W * x, l * DROOP * .85, w]);
  let low = `L${f(W - R)} ${f(H)}`;
  for (const [x, l, w] of drips) low += `L${f(x + w * 2.4)} ${f(H)}C${f(x + w * 1.1)} ${f(H)} ${f(x + w)} ${f(H + 3)} ${f(x + w)} ${f(H + l - w)}A${w} ${w} 0 0 1 ${f(x - w)} ${f(H + l - w)}C${f(x - w)} ${f(H + 3)} ${f(x - w * 1.1)} ${f(H)} ${f(x - w * 2.4)} ${f(H)}`;
  const Q = []; for (let i = 0; i <= 5; i++) Q.push([4 + e(i / 5 * 3 + 4, 2), H - R - (H - 2 * R) * i / 5]);
  const run = a => a.slice(1).map((p, i) => { const q = a[i + 2] || p, m = a[i + 2] ? [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] : p; return `Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`; }).join('');
  const top = P.slice(0, 8), right = P.slice(8), [a, z] = [right[0], right[5]], b = Q[5];
  const d = `M${f(top[0][0])} ${f(top[0][1])}${run(top)}Q${f(W - 3)} 3 ${f(a[0])} ${f(a[1])}${run(right)}Q${f(W - 3)} ${f(H)} ${f(W - R)} ${f(H)}${low}L${f(R * .5)} ${f(H)}Q3 ${f(H)} ${f(Q[0][0])} ${f(Q[0][1])}${run(Q)}Q3 3 ${f(top[0][0])} ${f(top[0][1])}z`;
  const lum = .3 * TC[0] + .59 * TC[1] + .11 * TC[2], hi = lum > 200 ? .75 : .42;
  const shine = `M13 ${f(R + 26)}Q11 14 ${f(R + 16)} 12.500M${f(R + 28)} 12h9` + drips.filter(p => p[1] > 14).map(([x, l, w]) => `M${f(x - w * .35)} ${f(H + l - w * 1.5)}v${f(w * .7)}`).join('');
  $('swatch').setAttribute('viewBox', `0 0 ${f(W)} ${f(box.height)}`);
  $('swatch').innerHTML = `<clipPath id="pc"><path d="${d}"/></clipPath><path class="f" d="${d}"/><g clip-path="url(#pc)" fill="none"><path d="${d}" stroke="#000" stroke-opacity=".07" stroke-width="5" transform="translate(-1 -1.500)"/><path d="${d}" stroke="${rgb(TC)}" stroke-width="5" transform="translate(2 2.500)"/></g><path d="${shine}" fill="none" stroke="#fff" stroke-opacity="${hi}" stroke-width="3.500" stroke-linecap="round"/>`;
}
new ResizeObserver(() => pour()).observe($('field'));
// A dab of thick paint: an uneven round, the brush's swoops in it (as in Perfect Palette).
function dab(c, i) {
  const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`, mx = (t, a) => rgb(c.map((v, j) => Math.round(v + (t[j] - v) * a))), lum = .3 * c[0] + .59 * c[1] + .11 * c[2];
  const n = 40, ph = i * 1.9, tail = [-.5, .35, 2.6, -2.7, .1][i], pts = [];
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, d = Math.atan2(Math.sin(a - tail), Math.cos(a - tail)), q = 24.5 + 1.5 * Math.sin(2 * a + ph) + 1.1 * Math.sin(3 * a + ph * 2) + .7 * Math.sin(5 * a + ph) + 4 * Math.exp(-d * d / .07); pts.push([30 + q * Math.cos(a), 30 + q * Math.sin(a) * .97]); }
  let o = ''; pts.forEach((a, k) => { const b = pts[(k + 1) % n], m = P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); o += k ? `Q${P(...a)} ${m}` : `M${m}`; }); o += `Q${P(...pts[0])} ${P((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2)}z`;
  const swoop = (r0, r1, a0, a1, w) => { const out = [], inn = []; for (let k = 0; k <= 22; k++) { const t = k / 22, a = a0 + (a1 - a0) * t, q = r0 + (r1 - r0) * t, h = w * Math.sin(Math.PI * Math.min(1, t * .85 + .08)) ** .7 / 2; out.push(P(30 + (q + h) * Math.cos(a), 30 + (q + h) * Math.sin(a) * .97)); inn.unshift(P(30 + (q - h) * Math.cos(a), 30 + (q - h) * Math.sin(a) * .97)); } return `M${out.concat(inn).join('L')}z`; };
  const q = [0, .5, -.6, .9, -.3][i], dk = mx([28, 42, 74], lum > 200 ? .13 : .24), lt = mx([255, 255, 255], lum > 225 ? .9 : lum < 60 ? .2 : .3);
  return `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="${o}" fill="${rgb(c)}"${lum > 225 ? ' stroke="#cfccc2"' : ''}/><path d="${swoop(20.5, 18, -.35 + q * .4, 2.5 + q * .4, 4.6)}" fill="${dk}"/><path d="${swoop(19, 15.5, 2.9 + q * .4, 5.3 + q * .4, 4.2)}" fill="${lt}"/><path d="${swoop(11, 7.5, .1 + q, 2.7 + q, 3)}" fill="${dk}"/><path d="${swoop(10, 5, 3.3 + q, 5.6 + q, 2.6)}" fill="${lt}"/></svg>`;
}
$('paints').innerHTML = PAINTS.map(([k, name, c], i) => `<button data-k="${k}" aria-label="${name}"><i>${dab(c, i)}</i>${name}</button>`).join('');

function draw(o = {}) {
  const n = D.seq.length, pre = D.pre, c = counts(D.seq), fresh = n > pre;
  const base = pre ? mixOf(counts(D.seq.slice(0, pre))) : null;
  $('dish').classList.toggle('mixed', !!pre && !fresh);
  $('stir').style.visibility = 'hidden';
  $('paint').innerHTML = (base ? `<rect x="-40" y="-40" width="80" height="80" fill="${rgb(base)}"/>` : '') + D.seq.slice(pre).map((k, i) => squirt(k, i, pre + i === o.added)).join('');
  $('empty').hidden = n > 0; $('empty').innerHTML = D.tries.length ? 'Go again' : 'Tap a paint<br>to start';
  const pct = $('pct'), show = pre && !fresh;
  pct.className = show ? 'on' : ''; if (!o.landed && show) pct.style.animation = 'none'; else pct.style.animation = '';
  if (show) { pct.style.color = inkOn(base); const p = match(base, TC), say = saysOf(p); pct.innerHTML = `<b>${p}%</b><small>${say}</small>`; } else pct.textContent = '';
  $('pips').innerHTML = Array.from({ length: CAP }, (_, i) => (D.seq[i] ? `<i class="on${i < locked() ? ' lk' : ''}" style="background:${rgb(paint(D.seq[i])[2])}"></i>` : '<i></i>')).join('');
  const x = $('tries').scrollLeft, now = pre && !fresh ? D.tries.map(t => same(t.seq, D.seq)).lastIndexOf(true) : -1;
  $('tries').innerHTML = D.tries.length ? D.tries.map((t, i) => `<button data-i="${i}" class="${i === now ? 'at' : ''}${o.landed && i === D.tries.length - 1 ? ' nw' : ''}" style="background:${rgb(t.c)};color:${inkOn(t.c)}" aria-label="Try ${i + 1}, ${t.pct}%. Go on from it">${t.pct}</button>`).join('') : '';
  document.querySelectorAll('#paints button').forEach(b => { const q = c[b.dataset.k], i = b.firstElementChild; b.disabled = n >= CAP || shut(); i.querySelector('b')?.remove(); if (q) i.insertAdjacentHTML('beforeend', `<b>${q}</b>`); b.setAttribute('aria-label', `${paint(b.dataset.k)[1]}${q ? `, ${q} in` : ''}`); });
  $('undo').disabled = n <= Math.max(pre, locked()); $('clear').disabled = n <= locked(); $('mix').disabled = !fresh;
  $('hint').disabled = false; $('hint').hidden = D.done || hintsDue(R, D.hints, D.tries.length) < 1;
  $('tries').scrollLeft = o.keep ? x : 1e5;           // the latest try in view
  $('play').classList.toggle('nudge', !n && !D.tries.length && !Object.keys(S.log).length);
}
const buzz = v => { try { if (navigator.vibrate) navigator.vibrate(v); else $('hap').click(); } catch (e) { /* none here */ } };
let toastT; const toast = s => { $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 1700); };

function add(k) {
  if (busy || D.done || shut()) return;
  if (D.seq.length >= CAP) { $('play').classList.remove('ask'); void $('play').offsetWidth; $('play').classList.add('ask'); return; }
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
  if (busy || D.done || hintsDue(R, D.hints, D.tries.length) < 1) return;
  const best = D.tries.reduce((a, t) => (t.pct > a.pct ? t : a)), k = nextSplash(R, D.hints, best.seq);
  D.hints.push(k); D.seq = lockIn(D.seq, D.hints).seq; D.pre = 0; if (shut()) D.seq = D.hints.slice();
  buzz([18, 60, 18]); track('hint', { n: D.n, tries: D.tries.length }); save(); draw({ added: locked() - 1 }); toast(`${paint(k)[1]} locked in`);
  if (shut()) { busy = true; await wait(1300); busy = false; mix(); }   // that was the last of the answer
}
async function mix() {
  if (busy || D.done || D.seq.length <= D.pre) return;
  busy = true;
  const pre = D.pre, m = counts(D.seq), c = mixOf(m), pct = match(c, TC), h = locked() - D.tries.reduce((a, t) => a + (t.h || 0), 0);
  const sc = { blobs: D.seq.slice(pre).map((k, i) => ({ ...at(i), c: paint(k)[2] })), base: pre ? mixOf(counts(D.seq.slice(0, pre))) : null, pre, final: c, under: [255, 255, 255] };
  D.tries.push({ c, pct, seq: D.seq.slice(), ...(h > 0 ? { h } : {}) }); D.pre = D.seq.length;
  if (pct === 100) { D.done = true; S.log[D.n] = D.tries.length; track('done', { n: D.n, tries: D.tries.length, hints: locked() }); }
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
  showDone(true); f.classList.add('out'); await wait(calm ? 0 : 360); f.className = ''; busy = false;
}

// ── The result ───────────────────────────────────────────────────────────────────────────────────────────────────────
const WORDS = ['First try!', 'Sharp eye', 'Great eye', 'Great eye', 'Nicely mixed', 'Nicely mixed', 'Got it', 'Got it', 'Got it'];
const cardData = () => ({ n: D.n, target: TC, tries: D.tries, where: WHERE, word: locked() ? 'Got it' : WORDS[D.tries.length - 1] || 'You stuck with it' });
function statsHtml() {
  const st = record(S.log, dayNo()), most = Math.max(1, ...st.bars), on = D.done ? Math.min(D.tries.length, 10) - 1 : -1;
  const nums = [[st.played, 'Played'], [st.played ? st.avg.toFixed(1) : '–', 'Average'], [st.streak, 'Streak'], [st.best, 'Best streak']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('');
  return `<div class="nums">${nums}</div><div class="bars" role="list" aria-label="Tries">${st.bars.map((v, i) => `<div role="listitem" class="${i === on ? 'on' : ''}" aria-label="${i === 9 ? '10 or more tries' : triesWord(i + 1)}: ${v}"><b>${i === 9 ? '10+' : i + 1}</b><span><i style="width:${100 * v / most}%">${v}</i></span></div>`).join('')}</div>`;
}
const PP = `<a class="pp" href="../"><img src="../icons/icon-192.png" alt="" width="56" height="56" loading="lazy"><span><b>Perfect Palette</b>Endless colors, and famous paintings to fill in.</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>`;
const BUILD_LINE = `Build ${BUILD}`;
let file = null; const bgImg = new Image(); bgImg.src = 'bg.webp';                // the share picture has the same splotches behind it
function showDone(reveal) {
  $('play').hidden = true; const el = $('done'); el.hidden = false; scrollTo(0, 0);
  el.innerHTML = `<canvas id="card" role="img" aria-label="Matched in ${triesWord(D.tries.length)}"></canvas>
    <div class="sharebar"><button class="pill go" id="share">Share</button><button class="pill" id="copy">Copy text</button></div>
    <div class="pad"><div class="next" id="next"></div><h2>Your stats</h2>${statsHtml()}${PP}<p class="small"><a href="../privacy.html">Privacy</a> · ${BUILD_LINE}</p></div>`;
  const d = cardData(), cv = $('card'), t0 = performance.now(), ms = calm || !reveal ? 0 : 900 + Math.min(D.tries.length, 8) * 130;
  const tick = () => { const t = ms ? Math.min(1, (performance.now() - t0) / ms) : 1; if (!cv.isConnected) return; paintCard(cv, d, { screen: true, t }); if (t < 1) requestAnimationFrame(tick); };
  const faces = document.fonts.load('800 100px "Schibsted Grotesk"').catch(() => {});
  if (ms) tick(); else faces.then(tick);
  file = null; Promise.all([faces, bgImg.decode().catch(() => {})]).then(() => cardFile(d, bgImg)).then(f => { file = f; }).catch(() => {});   // ready before the tap: Safari shares only straight from one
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
let sharing = false;
async function share() {
  if (sharing) return; sharing = true; buzz(8);
  try {
    const f = file || await cardFile(cardData(), bgImg); let r = 'saved';
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); r = 'shared'; } catch (e) { r = e.name === 'AbortError' ? 'cancelled' : 'failed'; if (r === 'failed') toast('Tap Share again'); } }
    else { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Picture saved'); }
    track('share', { r });
  } catch (e) { toast('That didn’t work. Try Copy text.'); }
  sharing = false;
}
async function copy() {
  buzz(8); const s = shareText(D.n, D.tries, HERE);
  try { await navigator.clipboard.writeText(s); } catch (e) { const t = document.createElement('textarea'); t.value = s; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); if (!ok) { toast('Couldn’t copy'); return; } }
  toast('Copied'); track('share', { r: 'copy' });
}

// ── Help and stats ───────────────────────────────────────────────────────────────────────────────────────────────────
function openDlg(html) { $('dlgin').innerHTML = html; if (!$('dlg').open) $('dlg').showModal(); }
function help() {
  openDlg(`<h2>How to play</h2><p class="step" aria-hidden="true"></p>
    <div class="demo" aria-hidden="true"><div class="dsw"><div class="ddish"><svg viewBox="-39 -39 78 78"></svg><canvas></canvas><b></b></div></div>
      <div class="dpaints">${PAINTS.map(([k, , c], i) => `<i data-p="${k}">${dab(c, i)}</i>`).join('')}</div><span class="dmix">Mix</span><span class="tap"></span></div>
    <ol class="vh">${STEPS.map(t => `<li>${t}</li>`).join('')}</ol>
    <p>Tap an old try to go back to it. You can get a hint after 8 tries.</p><p>New color every day.</p><button class="pill go" data-close>Play</button><p class="small">${BUILD_LINE}</p>`);
  demo();
}
// The steps, played on a small board of their own, round and round until the sheet closes.
const STEPS = ['Tap paints to add them.', 'Tap Mix to see how close you are.', 'Add more paint and mix again.', 'Match it in as few tries as you can.'];
let demoRun = 0;
async function demo() {
  const id = ++demoRun, box = $('dlg').querySelector('.demo'), $$ = q => box.querySelector(q), svg = $$('svg'), cv = $$('canvas'), pct = $$('b'), tap = $$('.tap'), dish = $$('.ddish');
  const goal = mixOf({ y: 3, b: 1 }), on = () => demoRun === id && box.isConnected && $('dlg').open;
  box.style.setProperty('--t', rgb(goal));
  const pause = async ms => { await wait(ms); if (!on()) throw 0; };
  const step = i => { $('dlg').querySelector('.step').innerHTML = `<b>${i + 1}</b>${STEPS[i]}`; };
  let seq = [], pre = 0;
  const show = nw => { cv.style.visibility = 'hidden'; svg.innerHTML = (pre ? `<rect x="-40" y="-40" width="80" height="80" fill="${rgb(mixOf(counts(seq.slice(0, pre))))}"/>` : '') + seq.slice(pre).map((k, i) => squirt(k, i, nw && pre + i === seq.length - 1)).join(''); };
  const touch = async el => {
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    tap.style.transform = `translate(${a.left - b.left + a.width / 2}px, ${a.top - b.top + a.height / 2 + 4}px)`; tap.classList.add('on'); await pause(520);
    tap.classList.add('dn'); el.classList.add('dn'); await pause(150); tap.classList.remove('dn'); el.classList.remove('dn');
  };
  const add = async k => { await touch($$(`[data-p="${k}"]`)); pct.textContent = ''; dish.classList.remove('mixed'); seq.push(k); show(true); await pause(420); };
  const blend = async () => {
    await touch($$('.dmix')); const c = mixOf(counts(seq)); tap.classList.remove('on');
    cv.style.visibility = 'visible'; setTimeout(() => dish.classList.add('mixed'), STIR * .7);
    await stir(cv, { blobs: seq.slice(pre).map((k, i) => ({ ...at(i), c: paint(k)[2] })), base: pre ? mixOf(counts(seq.slice(0, pre))) : null, pre, final: c, under: [255, 255, 255] }, STIR); await pause(0);
    pre = seq.length; show(); pct.style.color = inkOn(c); pct.textContent = `${match(c, goal)}%`;
  };
  try {
    for (;;) {
      seq = []; pre = 0; show(); pct.textContent = ''; dish.classList.remove('mixed'); step(0); await pause(700);
      await add('y'); await add('b'); await pause(250); step(1); await blend(); await pause(1500);
      step(2); await add('y'); await add('y'); await pause(200); await blend(); step(3); await pause(2800);
    }
  } catch (e) { if (e) throw e; }                  // the sheet closed
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === $('dlg')) $('dlg').close(); return; }
  if (e.detail) b.blur();                          // a clicked button lets go, so Enter is Mix
  if (b.dataset.k) add(b.dataset.k); else if (b.dataset.i) back(+b.dataset.i);
  else if (b.closest('dialog')) $('dlg').close();
  else ({ undo, clear, mix, hint, share, copy, bhelp: help, bstats: () => openDlg(`<h2>Your stats</h2>${statsHtml()}`), again: () => { deal(); $('done').hidden = true; $('play').hidden = false; document.querySelectorAll('.ring').forEach(x => x.remove()); draw(); scrollTo(0, 0); } }[b.id] || (() => {}))();
});
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || $('dlg').open || $('play').hidden) return;
  const k = e.key.toLowerCase();
  if ('rybkw'.includes(k) && k.length === 1) add(k); else if (k === 'backspace') undo(); else if (k === 'escape') clear(); else if (k === 'enter' && !(e.target.closest && e.target.closest('button, a'))) mix();
});
$('dlg').addEventListener('close', () => setTimeout(() => document.activeElement?.blur()));
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { flush(); return; }
  if (!busy && dayNo() > D.n) { if (D.done) clock(); else if (!D.tries.length) { deal(); draw(); } }
});
addEventListener('pagehide', flush);

deal();
if (D.done) showDone(false); else { draw(); if (shut()) { busy = true; wait(1300).then(() => { busy = false; D.seq = D.hints.slice(); D.pre = 0; mix(); }); } }
track('open', { nw: isNew ? 1 : 0 });
if ('serviceWorker' in navigator && !/\.test$/.test(location.hostname)) {
  // A new build takes over a page already open: the play is saved, so it loads again as soon as nothing is moving.
  const sw = navigator.serviceWorker, had = !!sw.controller; let stale = false, reg = null;
  const swap = () => { if (stale && !busy && !PREVIEW) { stale = false; location.reload(); } };
  sw.addEventListener('controllerchange', () => { if (had) { stale = true; swap(); } }); setInterval(swap, 1000);
  addEventListener('load', () => sw.register('sw.js').then(r => { reg = r; }).catch(() => {}));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && reg) reg.update().catch(() => {}); });
}
