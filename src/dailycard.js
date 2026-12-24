// The daily color's share picture: a brush stroke a try, longer the nearer it came, the last one running off into the
// day's color. It never shows the recipe.
import { cssVar, rrect, wordmarkImg } from './share.js';
import { HINT_KEY, hintStars, triesWord } from './daily.js';

const W = 1080, H = 1350, TOP = 220, FLOOD = 1010;   // the strokes stand between TOP and FLOOD
const rgb = c => `rgb(${c.join(',')})`;
const toward = (c, t, a) => c.map((v, i) => Math.round(v + (t[i] - v) * a));
const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };

// One stroke of a loaded brush, left to right: a ragged start, a more ragged end, the bristles' lines in it.
function stroke(g, x, y, w, h, c, seed) {
  const r = seeded(seed), n = Math.max(7, Math.round(h / 9)), rag = Math.min(h, 130), L = [], R = [];
  for (let i = 0; i <= n; i++) { const e = (Math.abs(i / n - .5) * 2) ** 2; L.push(x + e * rag * .35 + r() * rag * .22); R.push(x + w - e * rag * .3 - r() * rag * .75); }
  g.save(); g.beginPath(); g.moveTo(L[0], y);
  for (let i = 0; i <= n; i++) { const yy = y + h * i / n; g.lineTo(R[i], yy); if (i < n) g.lineTo(Math.min(R[i], R[i + 1]) - r() * 20, yy + h / n / 2); }
  for (let i = n; i >= 0; i--) g.lineTo(L[i], y + h * i / n);
  g.closePath(); g.fillStyle = rgb(c); g.fill(); g.clip();
  for (let i = 0; i < n * 1.6; i++) {
    const yy = y + r() * h; g.globalAlpha = .16 + r() * .26;
    g.strokeStyle = rgb(r() < .5 ? toward(c, [255, 255, 255], .35) : toward(c, [20, 25, 50], .35)); g.lineWidth = 1.5 + r() * rag * .05;
    g.beginPath(); g.moveTo(x + r() * w * .25, yy);
    g.bezierCurveTo(x + w * .35, yy + (r() - .5) * rag * .16, x + w * .65, yy + (r() - .5) * rag * .16, x + w * (.72 + r() * .3), yy + (r() - .5) * rag * .1); g.stroke();
  }
  g.restore();
}

// d: { target: [r, g, b], tries: [{ c, pct }], wordmark }. Resolves a PNG Blob.
export async function drawDaily(d) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), ink = cssVar('--ink'), paper = cssVar('--panel'), display = cssVar('--font-display');
  await document.fonts.load(`84px ${display}`).catch(() => {});
  const wm = await wordmarkImg(d.wordmark), n = d.tries.length;
  const on = c => (.3 * c[0] + .59 * c[1] + .11 * c[2] > 125 ? ink : '#fff8e8');
  const say = (s, x, y, font, c) => { g.font = font; g.fillStyle = c; g.fillText(s, x, y); };

  g.fillStyle = cssVar('--bg'); g.fillRect(0, 0, W, H);
  say('Match today’s color', 60, 142, `84px ${display}`, ink);
  if (hintStars(d.tries)) { g.textAlign = 'right'; say(HINT_KEY, W - 60, 208, `36px ${display}`, ink); g.textAlign = 'left'; }

  const gap = Math.min(14, 60 / n), h = Math.min(n === 1 ? 320 : 210, (FLOOD - TOP - gap * (n - 1)) / n), y0 = FLOOD - h * n - gap * (n - 1);
  const r = seeded(5), edge = FLOOD - Math.min(h * .55, 90);
  g.beginPath(); g.moveTo(0, edge);
  for (let i = 0; i <= 24; i++) g.lineTo(W * i / 24, edge + Math.sin(i * 1.3) * 8 + r() * 10);
  g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fillStyle = rgb(d.target); g.fill();
  d.tries.forEach((t, i) => {
    const y = y0 + i * (h + gap), fs = Math.min(66, h * .66);
    stroke(g, 30, y, i === n - 1 ? W + 80 : (W - 60) * (.32 + .64 * t.pct / 100), h, t.c, i * 77 + 9);
    const st = hintStars([t]), x = 74 + Math.min(h, 120) * .3;
    if (fs >= 20) say(`${t.pct}%${st}`, x, y + h / 2 + fs * .36, `${fs}px ${display}`, on(t.c));   // too many tries to letter: the strokes and the hints' stars alone
    else if (st) say(st, x, y + h / 2 + 15, `30px ${display}`, on(t.c));
  });

  const c = on(d.target);
  g.font = `150px ${display}`;
  say(triesWord(n), 64, 1180, `${Math.min(150, 150 * 590 / g.measureText(triesWord(n)).width)}px ${display}`, c);   // clear of the logo
  say(n === 1 ? 'Can you match that?' : 'Can you do better?', 68, 1262, `52px ${display}`, c);
  g.translate(W - 218, 1178); g.rotate(.03);
  g.fillStyle = ink; rrect(g, -160, -104, 344, 232, 22); g.fill();
  g.fillStyle = paper; rrect(g, -172, -116, 344, 232, 22); g.fill();
  g.drawImage(wm, -152, -87, 304, 174);
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
