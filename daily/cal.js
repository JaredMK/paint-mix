// The calendar: a tiny month of dots beside the title, and "Your colors", where every week is one brush stroke that runs
// from each solved day's color into the next. A missed day breaks the stroke (Jared, 2026-12-31: "something players will
// want to keep filling out"; he picked the tiny month and the brush strokes from mock-ups).
// H, the history to draw: { today, log: { day: tries }, has: day => solved, col: day => its color }.
import { dayOf, dayAt, record } from './game.js?v=11';
import { coat } from './coat.js?v=11';
import { inkOn } from './card.js?v=11';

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

// The tiny month: this month, a dot a day.
export function mini(H) {
  const t = dayOf(H.today);
  return month(t.getUTCFullYear(), t.getUTCMonth(), H).weeks.flat().map(c => (!c ? '<i></i>' : `<i class="${c.st}${c.n === H.today ? ' td' : ''}"${c.st === 'done' ? ` style="background:${rgb(H.col(c.n))}"` : ''}></i>`)).join('');
}

// Every month there has been a color in, the newest first.
function months(H) {
  const t = dayOf(H.today), out = []; let y = t.getUTCFullYear(), m = t.getUTCMonth();
  while (dayAt(y, m + 1, 0) >= 0) { const mo = month(y, m, H); mo.weeks = mo.weeks.filter(w => w.some(c => c && c.st !== 'pre')); out.push(mo); if (--m < 0) { m = 11; y--; } }
  return out;
}
export function sheet(H) {
  const st = record(H.log, H.today), all = months(H), thisYear = dayOf(H.today).getUTCFullYear();
  const nums = [[st.streak, 'Day streak'], [st.played, st.played === 1 ? 'Color' : 'Colors'], [st.played ? st.avg.toFixed(1) : '–', 'Average tries']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('');
  return `<h2>Your colors</h2><div class="nums tot">${nums}</div>` + all.map((mo, i) => `<section class="mo"><h3>${mo.name}${mo.year === thisYear ? '' : ` ${mo.year}`}<small>${mo.got} of ${mo.of}</small></h3>
    <div class="wd" aria-hidden="true">${[...'SMTWTFS'].map(x => `<u>${x}</u>`).join('')}</div>
    <div class="mg" data-mo="${i}" role="img" aria-label="${mo.name}: ${mo.got} of ${mo.of} colors matched"><canvas aria-hidden="true"></canvas>${mo.weeks.flat().map(c => (!c ? '<i></i>' : `<i class="${c.st}"${c.st === 'done' ? ` style="color:${inkOn(H.col(c.n))}"` : ''}>${c.d}</i>`)).join('')}</div></section>`).join('');
}

// The strokes, painted behind the numbers once the sheet is open and has a size. A month a frame, so it opens at once.
const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, unlin = v => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
let run = 0;
export function paint(root, H) {
  const id = ++run, all = months(H), boxes = [...root.querySelectorAll('.mg')], u = Math.min(2, devicePixelRatio || 1);
  const one = i => {
    const el = boxes[i], mo = all[i]; if (id !== run || !el || !mo || !el.isConnected) return;
    const cv = el.firstElementChild, W = el.clientWidth, cw = W / 7, ch = el.clientHeight / mo.weeks.length; if (W < 50) return;
    cv.width = Math.round(W * u); cv.height = Math.round(el.clientHeight * u); const g = cv.getContext('2d');
    mo.weeks.forEach((wk, r) => {
      for (let a = 0; a < 7; a++) {
        if (!wk[a] || wk[a].st !== 'done') continue;
        let b = a; while (b < 6 && wk[b + 1] && wk[b + 1].st === 'done') b++;
        const cols = wk.slice(a, b + 1).map(c => H.col(c.n).map(lin)), x0 = Math.max(0, a * cw - 1), x1 = Math.min(W, (b + 1) * cw + 4), w = Math.round((x1 - x0) * u), tint = new Uint8ClampedArray(w * 3);
        for (let i2 = 0; i2 < w; i2++) {            // flat on each day, running into the next between them
          const p = Math.max(0, Math.min(b - a, (x0 + i2 / u) / cw - a - .5)), k = Math.min(b - a, Math.floor(p)), f = p - k, t = Math.max(0, Math.min(1, (f - .26) / .48)), s = t * t * (3 - 2 * t), c0 = cols[k], c1 = cols[Math.min(b - a, k + 1)];
          for (let j = 0; j < 3; j++) tint[i2 * 3 + j] = unlin(c0[j] + (c1[j] - c0[j]) * s);
        }
        g.drawImage(coat(w, Math.round((ch + 3) * u), H.col(wk[a].n), { seed: wk[a].n * 7 + 3, u, end: 4, dir: 1, tint }), Math.round(x0 * u), Math.round((r * ch - 1.5) * u));
        a = b;
      }
    });
    requestAnimationFrame(() => one(i + 1));
  };
  one(0);
}
