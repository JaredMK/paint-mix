// The calendar: this week in a row over the board, and "Your colors", where every day matched is a drop of paint in
// its color with the date on it (Jared, 2026-12-31: "something players will want to keep filling out"; 2027-01-01:
// "change calendar to drops", after a first go with a brush stroke a week).
// H, the history to draw: { today, log: { day: tries }, has: day => solved, col: day => its color }.
import { dayOf, dayAt, record } from './game.js?v=16';
import { inkOn } from './card.js?v=16';

const rgb = c => `rgb(${c.join(',')})`;
const NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// A month as weeks of seven: null, or { n: the day, d: its date, st: done | now | miss | fut | pre (before the first color) }.
export function month(y, m, H) {
  const first = dayAt(y, m, 1), len = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), off = new Date(Date.UTC(y, m, 1)).getUTCDay(), weeks = [];
  let got = 0, of = 0;
  for (let k = 0; k < len; k++) {
    const n = first + k, i = k + off, w = Math.floor(i / 7), done = H.has(n); if (!weeks[w]) weeks[w] = Array(7).fill(null);
    weeks[w][i % 7] = { n, d: k + 1, st: done ? 'done' : n === H.today ? 'now' : n < 0 ? 'pre' : n < H.today ? 'miss' : 'fut' };
    if (done) got++; if (n >= 0 && (n < H.today || done)) of++;
  }
  return { name: NAMES[m], year: y, got, of, weeks };
}

// This week, over the board: a drop for each day matched, in its color, an empty outline for today, and the streak.
// (Jared, 2026-12-31: first the tiny month of dots, then "the one week view of colors" instead.)
const blob = (n, r) => { const N = 30, ph = n * 1.7, P = []; for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2, q = r * (1 + .06 * Math.sin(2 * a + ph) + .045 * Math.sin(3 * a + ph * 2.3) + .02 * Math.sin(5 * a + ph)); P.push([50 + q * Math.cos(a), 50 + q * Math.sin(a)]); }
  let o = ''; P.forEach((a, k) => { const b = P[(k + 1) % N], m = `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`; o += k ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m}` : `M${m}`; }); return o + 'z'; };
export function week(H) {
  const t = dayOf(H.today), wk = month(t.getUTCFullYear(), t.getUTCMonth(), H).weeks.find(w => w.some(c => c && c.n === H.today)), n0 = H.today - t.getUTCDay(), st = record(H.log, H.today).streak;
  const mark = (n, s) => { const c = s === 'done' && H.col(n), pale = c && .3 * c[0] + .59 * c[1] + .11 * c[2] > 225;
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${s === 'done' ? `<path d="${blob(n, 45)}" fill="${rgb(c)}"${pale ? ' stroke="#c4c1b6" stroke-width="3"' : ''}/><path d="M27 41A26 26 0 0 1 46 25" fill="none" stroke="#fff" stroke-opacity="${pale ? .9 : .34}" stroke-width="7" stroke-linecap="round"/>` : s === 'now' ? `<path d="${blob(n, 42)}" fill="#fff" stroke="#121212" stroke-width="6" stroke-dasharray="11 9" stroke-linecap="round"/>` : `<circle cx="50" cy="50" r="${s === 'miss' ? 13 : 9}" fill="${s === 'miss' ? '#cfcec8' : '#e4e3dd'}"/>`}</svg>`; };
  // a week that runs into another month still shows all seven days
  const days = Array.from({ length: 7 }, (_, i) => { const n = n0 + i, c = wk[i], s = c ? c.st : H.has(n) ? 'done' : n < 0 ? 'pre' : n < H.today ? 'miss' : 'fut'; return `<span class="d ${s}${n === H.today ? ' td' : ''}">${'SMTWTFS'[i]}<i>${mark(n, s)}</i></span>`; }).join('');
  return `${days}<span class="st"><b>${st}</b><small>day streak</small></span>`;
}

// Every month there has been a color in, the newest first.
function months(H) {
  const t = dayOf(H.today), out = []; let y = t.getUTCFullYear(), m = t.getUTCMonth();
  while (dayAt(y, m + 1, 0) >= 0) { const mo = month(y, m, H); mo.weeks = mo.weeks.filter(w => w.some(c => c && c.st !== 'pre')); out.push(mo); if (--m < 0) { m = 11; y--; } }
  return out;
}
const drop = (c, H) => { if (c.st !== 'done' && c.st !== 'now') return ''; const col = c.st === 'done' && H.col(c.n), pale = col && .3 * col[0] + .59 * col[1] + .11 * col[2] > 225;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${col ? `<path d="${blob(c.n, 46)}" fill="${rgb(col)}"${pale ? ' stroke="#c4c1b6" stroke-width="3"' : ''}/>` : `<path d="${blob(c.n, 42)}" fill="#fff" stroke="#121212" stroke-width="5" stroke-dasharray="11 9" stroke-linecap="round"/>`}</svg>`; };
export function sheet(H) {
  const st = record(H.log, H.today), all = months(H), thisYear = dayOf(H.today).getUTCFullYear();
  const nums = [[st.streak, 'Day streak'], [st.played, st.played === 1 ? 'Color' : 'Colors'], [st.played ? st.avg.toFixed(1) : '–', 'Average tries']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('');
  return `<h2>Your colors</h2><div class="nums tot">${nums}</div>` + all.map((mo, i) => `<section class="mo"><h3>${mo.name}${mo.year === thisYear ? '' : ` ${mo.year}`}<small>${mo.got} of ${mo.of}</small></h3>
    <div class="wd" aria-hidden="true">${[...'SMTWTFS'].map(x => `<u>${x}</u>`).join('')}</div>
    <div class="mg" data-mo="${i}" role="img" aria-label="${mo.name}: ${mo.got} of ${mo.of} colors matched">${mo.weeks.flat().map(c => (!c ? '<i></i>' : `<i class="${c.st}"${c.st === 'done' ? ` style="color:${inkOn(H.col(c.n))}"` : ''}>${drop(c, H)}<b>${c.d}</b></i>`)).join('')}</div></section>`).join('');
}
