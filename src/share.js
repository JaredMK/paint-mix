// Sharing a finished painting: a picture card (yours beside the original, the stars, the match and the wordmark) drawn
// on a canvas, then handed to the phone's share sheet as a PNG (navigator.share with a file). Where a page cannot
// share files (a desktop browser) the picture is downloaded instead.
//
// The card is made as the finished screen is drawn (prepShare), not on the tap: iPhone Safari only opens the share
// sheet straight from a tap, and the wait for the pictures to load could use that up. So a tap shares the PNG made
// beforehand; only if it is not ready yet does the tap wait for it (and if the sheet then refuses, the next tap works).

import { loadArtwork, paintingSvg } from './paintings.js';
import { APP_STORE_URL, nativeShareFile } from './platform.js';

const W = 1600, H = 900;                               // the card, in pixels (16:9: two 4:3 paintings side by side)
const PAD = 56, GAP = 60;                              // the margin round the card and the gap between the frames
const F = 38;                                          // a gilt frame's width
const PW = (W - PAD * 2 - GAP - F * 4) / 2, PH = PW * 3 / 4;   // each painting's picture
const PY = 236 + F;                                    // the pictures' top

const WM = { '--pa': '#e5432a', '--pb': '#f7c21a', '--m1': '#ea6325', '--m2': '#f1851f', '--m3': '#f5a51c' };   // the wordmark's colors as home first shows them
let made = null;                                       // { key, file: Promise<File|null> } for the screen on show

// The page's colors and the painting rules from the stylesheet, so the card always matches the screen.
export const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const resolveVars = s => s.replace(/var\((--[\w-]+)(?:,\s*([^)]+))?\)/g, (m, n, d) => cssVar(n) || (d || '').trim());
function paintingCss() {
  const keep = /\.pt(shapes|ink|on|new|bare)\b|\.dot\b/, skip = /\.(tiny|thumb|lg|xcard|split|dpair|ptcur|ptbr)\b|:/;
  let out = '';
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch (e) { continue; }
    for (const r of rules) if (r.selectorText && keep.test(r.selectorText) && !skip.test(r.selectorText)) out += resolveVars(r.cssText);
  }
  return out;
}

const blobToData = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); });
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('image')); i.src = src; });
const svgImg = svg => loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));

// The wordmark as a picture, in the colors home first shows it in.
export const wordmarkImg = svg => svgImg(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/var\((--[\w-]+)\)/g, (m, n) => WM[n] || cssVar('--ink')));

// A painting's SVG made fit to draw on its own: the namespace, a size, the rules it is drawn by, and any photo of a real
// painting it uses (art/*.jpg) put inside it, since an SVG drawn as a picture loads nothing from outside.
async function paintingImage(svg, w, h) {
  const hrefs = [...new Set([...svg.matchAll(/href="(art\/[^"]+)"/g)].map(m => m[1]))];
  for (const u of hrefs) {
    const data = await blobToData(await (await fetch(u)).blob());
    svg = svg.split(`href="${u}"`).join(`href="${data}"`);
  }
  svg = svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `)
    .replace(/(<svg[^>]*>)/, `$1<style>${paintingCss()}</style>`);
  return svgImg(svg);
}

// A five-pointed star, filled or empty, with the navy offset the stars have on screen.
function star(g, cx, cy, r, on) {
  const path = () => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .48 : r; g.lineTo(cx + k * Math.cos(a), cy + k * Math.sin(a)); } g.closePath(); };
  const ink = cssVar('--ink');
  g.lineJoin = 'round';
  if (on) { g.save(); g.translate(4, 4); path(); g.fillStyle = ink; g.fill(); g.restore(); path(); g.fillStyle = cssVar('--gold'); g.fill(); }
  else { path(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); g.lineWidth = 4; g.strokeStyle = cssVar('--muted'); g.stroke(); }
}
export function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
// Text cut short with "…" to fit a width.
function fit(g, text, max) { if (g.measureText(text).width <= max) return text; while (text.length > 1 && g.measureText(text + '…').width > max) text = text.slice(0, -1); return text.trimEnd() + '…'; }

// A gilt frame round the picture at x, y, w, h, f wide, drawn as a real moulding: each side filled across its width with
// the profile's bands (an outer round, a cove, a flat, a bead and the sight edge), the light from the top left (the right
// and bottom sides in shade), a grain of gold leaf over it, faint mitre joints.
const PROFILE = [[0, '#2e1f05'], [.04, '#7d5a1c'], [.1, '#f1d991'], [.17, '#c59a3d'], [.27, '#6f4d16'], [.35, '#a17a2d'], [.46, '#e2c271'],
  [.58, '#b98e36'], [.65, '#6a4914'], [.71, '#d2ae58'], [.8, '#f5e3a2'], [.88, '#9c7329'], [.95, '#4a330b'], [1, '#231703']];
// The other frames (src/hall.js FRAMES: by the stars, gold only for three) are the same moulding in their own metal or
// wood: each band of the gold profile keeps its lightness, taken along the frame's own ramp from shade to highlight.
const RAMPS = { silver: ['#1d2026', '#6d7480', '#b9bfc9', '#f4f5f7'], wood: ['#1e1108', '#4c2c16', '#7a4d2a', '#b07c4c'], plain: ['#0b0b0d', '#1f1f23', '#3b3b40', '#6a6a72'] };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const lum = c => { const [r, g, b] = hex(c); return (.3 * r + .59 * g + .11 * b) / 255; };
function rampAt(ramp, t) {
  const k = Math.min(ramp.length - 1.001, Math.max(0, t * (ramp.length - 1))), i = Math.floor(k), f = k - i, a = hex(ramp[i]), b = hex(ramp[i + 1]);
  return '#' + a.map((v, j) => Math.round(v + (b[j] - v) * f).toString(16).padStart(2, '0')).join('');
}
const LMAX = Math.max(...PROFILE.map(([, c]) => lum(c))), LMIN = Math.min(...PROFILE.map(([, c]) => lum(c)));
const PROFILES = { gold: PROFILE };
for (const [k, ramp] of Object.entries(RAMPS)) PROFILES[k] = PROFILE.map(([t, c]) => [t, rampAt(ramp, (lum(c) - LMIN) / (LMAX - LMIN))]);
let grain = null;
function grainPattern(g) {
  if (!grain) {
    grain = document.createElement('canvas'); grain.width = grain.height = 96;
    const q = grain.getContext('2d'), im = q.createImageData(96, 96);
    for (let i = 0; i < im.data.length; i += 4) { const v = 110 + Math.random() * 60; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    q.putImageData(im, 0, 0);
  }
  return g.createPattern(grain, 'repeat');
}
function giltFrame(g, x, y, w, h, f, tier = 'gold') {
  const prof = PROFILES[tier] || PROFILE;
  const X0 = x - f, Y0 = y - f, X1 = x + w + f, Y1 = y + h + f;
  const sides = [
    { pts: [[X0, Y0], [X1, Y0], [x + w, y], [x, y]], from: [0, Y0], to: [0, y], shade: -.06 },          // top
    { pts: [[X0, Y0], [x, y], [x, y + h], [X0, Y1]], from: [X0, 0], to: [x, 0], shade: 0 },             // left
    { pts: [[X1, Y0], [X1, Y1], [x + w, y + h], [x + w, y]], from: [X1, 0], to: [x + w, 0], shade: .22 }, // right
    { pts: [[X0, Y1], [x, y + h], [x + w, y + h], [X1, Y1]], from: [0, Y1], to: [0, y + h], shade: .3 },  // bottom
  ];
  for (const sd of sides) {
    g.save(); g.beginPath(); sd.pts.forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); g.clip();
    const gr = g.createLinearGradient(sd.from[0], sd.from[1], sd.to[0], sd.to[1]); prof.forEach(([t, c]) => gr.addColorStop(t, c));
    g.fillStyle = gr; g.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22; g.fillStyle = grainPattern(g); g.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = Math.abs(sd.shade); g.fillStyle = sd.shade > 0 ? '#000' : '#fff'; g.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    g.restore();
  }
  g.save(); g.strokeStyle = 'rgba(40,26,4,.45)'; g.lineWidth = Math.max(1, f / 40);
  g.beginPath(); [[X0, Y0, x, y], [X1, Y0, x + w, y], [X1, Y1, x + w, y + h], [X0, Y1, x, y + h]].forEach(([a, b, c, d]) => { g.moveTo(a, b); g.lineTo(c, d); }); g.stroke(); g.restore();
}
// The frame's shadow on the picture inside it: the light from the top left, so along the top and left edges.
function sightShadow(g, x, y, w, h, k) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = k * 1.6; g.shadowOffsetX = k * .5; g.shadowOffsetY = k * .7;
  g.lineWidth = k * 2; g.strokeStyle = '#000'; g.strokeRect(x - k, y - k, w + k * 2, h + k * 2); g.restore();
}
// A frame alone, for the screen's CSS border-image: a square of 4 * f with the picture's place left clear.
export function frameUrl(f = 80, tier = 'gold') {
  const c = document.createElement('canvas'); c.width = c.height = f * 4;
  giltFrame(c.getContext('2d'), f, f, f * 2, f * 2, f, tier); return c.toDataURL('image/png');
}
// d: { name, credit, painting, cols, stars, frame (yours: plain, wood, silver or gold), avg, line, wordmark (SVG string) }. Resolves a PNG Blob.
async function drawCard(d) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), ink = cssVar('--ink'), panel = cssVar('--panel'), muted = cssVar('--muted');
  const display = cssVar('--font-display') || 'sans-serif', text = cssVar('--font-text') || 'sans-serif';
  await Promise.all([`76px ${display}`, `700 34px ${text}`, `800 30px ${text}`].map(f => document.fonts.load(f).catch(() => {})));
  // a painting of another shape than 4 by 3 is as big as fits the same place
  const ar = d.ar || 4 / 3, pw = Math.round(ar > PW / PH ? PW : PH * ar), ph = Math.round(ar > PW / PH ? PW / ar : PH);
  // A share card may be requested before a restored painting has appeared on screen.
  const p = d.painting;
  await loadArtwork(p);
  const [mine, orig, wm, bg] = await Promise.all([
    paintingImage(paintingSvg(p, d.cols, { cls: 'lg' }), pw, ph),
    paintingImage(paintingSvg(p, p.colors.map(c => c.c), { cls: 'lg' }), pw, ph),
    wordmarkImg(d.wordmark),
    (async () => { const m = /url\("?(data:image\/svg[^")]+)"?\)/.exec(getComputedStyle(document.body).backgroundImage || ''); return m ? loadImg(m[1]).catch(() => null) : null; })(),
  ]);

  // the page: off-white with the pale paint splashes the app has behind every screen
  g.fillStyle = cssVar('--bg'); g.fillRect(0, 0, W, H);
  if (bg) { const k = Math.max(W / bg.width, H / bg.height); g.drawImage(bg, (W - bg.width * k) / 2, (H - bg.height * k) / 2, bg.width * k, bg.height * k); }

  // the top: the wordmark at the left, the painting's name (and after whom) beside it, the stars and the match at the right
  const ww = 290, wh = ww * wm.height / wm.width; g.drawImage(wm, PAD - 6, 26, ww, wh);
  const tx = PAD + ww + 28, tw = W - PAD - 420 - tx;
  g.fillStyle = ink; g.textBaseline = 'alphabetic';
  g.font = `64px ${display}`; g.fillText(fit(g, d.name, tw), tx, d.credit ? 118 : 142);
  if (d.credit) { g.font = `700 28px ${text}`; g.fillStyle = muted; g.fillText(fit(g, d.credit, tw), tx, 166); }
  for (let i = 0; i < 3; i++) star(g, W - PAD - 34 - (2 - i) * 84, 82, 36, i < d.stars);
  g.textAlign = 'right'; g.fillStyle = ink; g.font = `56px ${display}`; g.fillText(`${d.avg}% match`, W - PAD, 180); g.textAlign = 'left';

  // the two paintings in gilt frames, each with its label
  [[mine, 'Yours', d.frame || 'gold'], [orig, 'Original', 'plain']].forEach(([img, label, tier], i) => {
    const x = PAD + F + i * (PW + F * 2 + GAP) + (PW - pw) / 2, y = PY + (PH - ph) / 2, lx = PAD + F + i * (PW + F * 2 + GAP) + PW / 2;
    g.save(); g.shadowColor = 'rgba(20,14,4,.45)'; g.shadowBlur = 26; g.shadowOffsetX = 6; g.shadowOffsetY = 12;
    g.fillStyle = '#2a1d08'; g.fillRect(x - F, y - F, pw + F * 2, ph + F * 2); g.restore();
    g.drawImage(img, x, y, pw, ph);
    sightShadow(g, x, y, pw, ph, 8);
    giltFrame(g, x, y, pw, ph, F, tier);
    g.font = `44px ${display}`; g.fillStyle = ink; g.textAlign = 'center'; g.fillText(label, lx, PY + PH + F + 62); g.textAlign = 'left';
  });

  return new Promise(ok => c.toBlob(ok, 'image/png'));
}

const fileName = name => `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'painting'}-perfect-palette.png`;

// data.draw: a picture of its own instead of the painting's card, handed over as the one file, with no words beside it (the daily color:
// its words are Share's, and some share sheets made two items of a picture and its text).
// Start making the card for what is on screen. key: anything that tells one finished painting (and version) from another.
export function prepShare(key, data) {
  if (made && made.key === key) return;
  const file = (data.draw || drawCard)(data).then(b => (b ? new File([b], fileName(data.name), { type: 'image/png' }) : null)).catch(() => null);
  made = { key, file, data };
}
// The picture being shared, to show on screen.
export const shareFile = () => (made ? made.file : Promise.resolve(null));

// The Share tap. Returns what happened, for the app to say: 'shared', 'cancelled', 'saved', 'again' (the sheet refused
// because the card took too long: the next tap works), or 'failed'.
export async function shareNow() {
  if (!made) return 'failed';
  const card = made, { data } = card;
  let file = await card.file;
  // A transient artwork download failure must not cache an empty card for every future tap.
  if (!file && made === card) {
    made = null;
    prepShare(card.key, data);
    file = await made.file;
  }
  if (!file) return 'failed';
  const text = data.draw ? '' : `I painted ${data.name} in Perfect Palette: ${data.avg}% match, ${data.stars} of 3 stars` + (APP_STORE_URL ? ` ${APP_STORE_URL}` : '');
  const native = await nativeShareFile(file, text);           // the app: the system share sheet (src/platform.js)
  if (native) return native;
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share(text ? { files: [file], title: data.name, text } : { files: [file] }); return 'shared'; }
    catch (e) { return e && e.name === 'AbortError' ? 'cancelled' : e && e.name === 'NotAllowedError' ? 'again' : 'failed'; }
  }
  // no file sharing here: download the picture
  const a = document.createElement('a'), u = URL.createObjectURL(file);
  a.href = u; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4000);
  return 'saved';
}
