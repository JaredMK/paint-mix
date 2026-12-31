// The day's result as a picture: a brush stroke a try, longer the nearer it came, the last one running off into the day's
// color. The result screen draws the same thing stroke by stroke; Share sends it whole. It never shows the recipe.
import { NAME, stars, triesWord } from './game.js?v=5';

const FACE = '"Schibsted Grotesk", system-ui, sans-serif';
const rgb = c => `rgb(${c.join(',')})`, sat = v => Math.max(0, Math.min(1, v));
const toward = (c, t, a) => c.map((v, i) => Math.round(v + (t[i] - v) * a));
const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
export const inkOn = c => (.3 * c[0] + .59 * c[1] + .11 * c[2] > 125 ? '#121212' : '#ffffff');

function stroke(g, x, y, w, h, c, seed) {
  const r = seeded(seed), n = Math.max(7, Math.round(h / 9)), rag = Math.min(h, 130), L = [], R = [];
  for (let i = 0; i <= n; i++) { const e = (Math.abs(i / n - .5) * 2) ** 2; L.push(x + e * rag * .35 + r() * rag * .22); R.push(x + w - e * rag * .3 - r() * rag * .75); }
  g.save(); g.beginPath(); g.moveTo(L[0], y);
  for (let i = 0; i <= n; i++) { const yy = y + h * i / n; g.lineTo(R[i], yy); if (i < n) g.lineTo(Math.min(R[i], R[i + 1]) - r() * 20, yy + h / n / 2); }
  for (let i = n; i >= 0; i--) g.lineTo(L[i], y + h * i / n);
  g.closePath(); g.fillStyle = rgb(c); g.fill(); g.clip();
  for (let i = 0; i < n * 1.6; i++) {
    const yy = y + r() * h; g.globalAlpha = .14 + r() * .22;
    g.strokeStyle = rgb(r() < .5 ? toward(c, [255, 255, 255], .35) : toward(c, [20, 20, 30], .3)); g.lineWidth = 1.5 + r() * rag * .05;
    g.beginPath(); g.moveTo(x + r() * w * .25, yy);
    g.bezierCurveTo(x + w * .35, yy + (r() - .5) * rag * .16, x + w * .65, yy + (r() - .5) * rag * .16, x + w * (.72 + r() * .3), yy + (r() - .5) * rag * .1); g.stroke();
  }
  g.restore();
}

// d: { n, target, tries: [{ c, pct, h }], where: the address to print }. o.screen: the result screen's cut, with no title
// or foot of its own. o.t: how far along the reveal is, 0 to 1.
export function paintCard(cv, d, o = {}) {
  const W = 1080, H = o.screen ? 1010 : 1350, TOP = o.screen ? 40 : 230, FLOOD = o.screen ? 720 : 1000, t = o.t == null ? 1 : o.t;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), n = d.tries.length, ink = '#121212';
  const say = (s, x, y, size, wt, c) => { g.font = `${wt} ${size}px ${FACE}`; g.fillStyle = c; g.fillText(s, x, y); };
  g.clearRect(0, 0, W, H);                         // on the screen the page's own splotches show through
  if (!o.screen) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); if (o.bg && o.bg.naturalWidth) g.drawImage(o.bg, 0, 0, o.bg.naturalWidth, o.bg.naturalWidth * 1.05, 0, 0, W, W * 1.05); }
  if (!o.screen) { g.letterSpacing = '-2px'; say(NAME, 60, 146, 100, 800, ink); g.letterSpacing = '0px'; g.textAlign = 'right'; say(`#${d.n + 1}`, W - 60, 146, 56, 500, '#6a6a6a'); if (stars(d.tries)) say('* hint', W - 60, 212, 34, 500, '#6a6a6a'); g.textAlign = 'left'; }
  else if (stars(d.tries)) { g.textAlign = 'right'; say('* hint', W - 48, 34, 32, 500, '#6a6a6a'); g.textAlign = 'left'; }

  const gap = Math.min(14, 60 / n), h = Math.min(n === 1 ? 320 : 235, (FLOOD - TOP - gap * (n - 1)) / n), y0 = FLOOD - h * n - gap * (n - 1);
  const r = seeded(5), edge = FLOOD - Math.min(h * .55, 90), rise = sat((t - .78) / .22), up = (1 - (1 - rise) ** 3);
  g.save(); g.translate(0, (H - edge + 20) * (1 - up));
  g.beginPath(); g.moveTo(0, edge); for (let i = 0; i <= 24; i++) g.lineTo(W * i / 24, edge + Math.sin(i * 1.3) * 8 + r() * 10);
  g.lineTo(W, H + 2); g.lineTo(0, H + 2); g.closePath(); g.fillStyle = rgb(d.target); g.fill(); g.restore();
  d.tries.forEach((x, i) => {
    const y = y0 + i * (h + gap), fs = Math.min(62, h * .6), w = i === n - 1 ? W + 80 : (W - 60) * (.32 + .64 * x.pct / 100);
    const k = sat((t / .8 * (n + 1) - i) / 2), ease = 1 - (1 - k) ** 3; if (!k) return;
    g.save(); g.beginPath(); g.rect(0, y - 2, (w + 40) * ease, h + 4); g.clip();
    stroke(g, 30, y, w, h, x.c, i * 77 + 9);
    const st = stars([x]), tx = 74 + Math.min(h, 120) * .3;
    if (fs >= 20) say(`${x.pct}%${st}`, tx, y + h / 2 + fs * .36, fs, 700, inkOn(x.c)); else if (st) say(st, tx, y + h / 2 + 15, 30, 700, inkOn(x.c));
    g.restore();
  });
  if (rise > .5) {
    const c = inkOn(d.target); g.globalAlpha = (rise - .5) * 2; g.letterSpacing = '-5px';
    say(triesWord(n), 60, FLOOD + 178, 170, 800, c); g.letterSpacing = '0px';
    if (!o.screen) { say(n === 1 ? 'Can you match that?' : 'Can you do better?', 66, FLOOD + 258, 52, 600, c); if (d.where) { g.globalAlpha *= .8; say(d.where, 66, FLOOD + 314, 34, 500, c); } }
    else say(d.word, 66, FLOOD + 246, 48, 600, c);
    g.globalAlpha = 1;
  }
}
export async function cardFile(d, bg) {
  const cv = document.createElement('canvas'); paintCard(cv, d, { bg });
  const b = await new Promise(ok => cv.toBlob(ok, 'image/png'));
  return b && new File([b], `daily-color-${d.n + 1}.png`, { type: 'image/png' });
}
