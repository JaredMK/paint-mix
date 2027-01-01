// The day's result as a picture: a brush stroke a try, longer the nearer it came, the last one running off into the day's
// color. The result screen draws the same thing stroke by stroke; Share sends it whole. It never shows the recipe.
import { coat } from './coat.js?v=16';
import { NAME, stars, triesWord } from './game.js?v=16';

const FACE = '"Schibsted Grotesk", system-ui, sans-serif';
const rgb = c => `rgb(${c.join(',')})`, sat = v => Math.max(0, Math.min(1, v));
const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
export const inkOn = c => (.3 * c[0] + .59 * c[1] + .11 * c[2] > 125 ? '#121212' : '#ffffff');

const stroke = (g, x, y, w, h, c, seed) => g.drawImage(coat(w, h, c, { seed, u: 2.7, end: 15, dir: 1 }), x, y);

// d: { n, target, tries: [{ c, pct, h }], where: the address to print }. o.screen: the result screen's cut, with no title
// or foot of its own. o.t: how far along the reveal is, 0 to 1.
export function paintCard(cv, d, o = {}) {
  const W = 1080, H = o.screen ? 1010 : 1350, TOP = o.screen ? 40 : 230, FLOOD = o.screen ? 720 : 1000, t = o.t == null ? 1 : o.t;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), n = d.tries.length, ink = '#121212';
  const say = (s, x, y, size, wt, c) => { g.font = `${wt} ${size}px ${FACE}`; g.fillStyle = c; g.fillText(s, x, y); };
  g.clearRect(0, 0, W, H);                         // on the screen the page's own splotches show through
  if (!o.screen) { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, W, H); if (o.bg && o.bg.naturalWidth) g.drawImage(o.bg, 0, 0, o.bg.naturalWidth, o.bg.naturalWidth * 1.05, 0, 0, W, W * 1.05); }
  if (!o.screen) { g.letterSpacing = '-2px'; say(NAME, 60, 146, 100, 800, ink); g.letterSpacing = '0px'; g.textAlign = 'right'; say(`#${d.n + 1}`, W - 60, 146, 56, 500, '#6a6a6a'); if (stars(d.tries)) say('* hint', W - 60, 212, 34, 500, '#6a6a6a'); g.textAlign = 'left'; }
  else if (stars(d.tries)) { g.textAlign = 'right'; say('* hint', W - 48, 34, 32, 500, '#6a6a6a'); g.textAlign = 'left'; }

  // Wide stripes, each lying a little over the one above (Jared, 2026-12-31), every one with its score on it however many there are.
  const h = Math.min(n === 1 ? 320 : 235, (FLOOD - TOP) / n), y0 = FLOOD - h * n, tall = h * 1.2 + 16;
  const r = seeded(5), edge = FLOOD - Math.min(h * .55, 90), rise = sat((t - .78) / .22), up = (1 - (1 - rise) ** 3);
  g.save(); g.translate(0, (H - edge + 20) * (1 - up));
  g.beginPath(); g.moveTo(0, edge); for (let i = 0; i <= 90; i++) g.lineTo(W * i / 90, edge + Math.sin(i * .21) * 4 + Math.sin(i * .9) * 1.5 + r() * 1.5);
  g.lineTo(W, H + 2); g.lineTo(0, H + 2); g.closePath(); g.fillStyle = rgb(d.target); g.fill(); g.restore();
  for (const text of [false, true]) d.tries.forEach((x, i) => {
    const y = y0 + i * h, fs = Math.max(13, Math.min(62, h * .74)), w = i === n - 1 ? W + 80 : (W - 60) * (.32 + .64 * x.pct / 100);
    const k = sat((t / .8 * (n + 1) - i) / 2), ease = 1 - (1 - k) ** 3; if (!k) return;
    g.save(); g.beginPath(); g.rect(0, y - tall, (w + 40) * ease, tall * 2 + h); g.clip();
    if (!text) stroke(g, 30, y - (tall - h) / 2, w, tall, x.c, i * 77 + 9);
    else say(`${x.pct}%${stars([x])}`, 74 + Math.min(h, 120) * .3, y + h / 2 + fs * .36, fs, 700, inkOn(x.c));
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
