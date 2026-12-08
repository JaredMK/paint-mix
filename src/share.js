// Sharing a finished painting: a picture card (yours beside the original, the stars, the match and the wordmark) drawn
// on a canvas, then handed to the phone's share sheet as a PNG (navigator.share with a file). Where a page cannot
// share files (a desktop browser) the picture is downloaded instead.
//
// The card is made as the finished screen is drawn (prepShare), not on the tap: iPhone Safari only opens the share
// sheet straight from a tap, and the wait for the pictures to load could use that up. So a tap shares the PNG made
// beforehand; only if it is not ready yet does the tap wait for it (and if the sheet then refuses, the next tap works).

const W = 1600, H = 900;                               // the card, in pixels (16:9: two 4:3 paintings side by side)
const PAD = 56, GAP = 60;                              // the margin round the card and the gap between the frames
const F = 38;                                          // a gilt frame's width
const PW = (W - PAD * 2 - GAP - F * 4) / 2, PH = PW * 3 / 4;   // each painting's picture
const PY = 236 + F;                                    // the pictures' top
const OFFSET = 10;                                     // the navy offset under the frames (as on screen)

const WM = { '--pa': '#e5432a', '--pb': '#f7c21a', '--m1': '#ea6325', '--m2': '#f1851f', '--m3': '#f5a51c' };   // the wordmark's colours as home first shows them
let made = null;                                       // { key, file: Promise<File|null> } for the screen on show

// The page's colours and the painting rules from the stylesheet, so the card always matches the screen.
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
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
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
// Text cut short with "…" to fit a width.
function fit(g, text, max) { if (g.measureText(text).width <= max) return text; while (text.length > 1 && g.measureText(text + '…').width > max) text = text.slice(0, -1); return text.trimEnd() + '…'; }

// A gilt frame round the picture at x, y, w, h: four mitred sides lit from the top left, a bead along the middle, dark
// lines at its edges and round the picture.
function giltFrame(g, x, y, w, h, f) {
  const X0 = x - f, Y0 = y - f, X1 = x + w + f, Y1 = y + h + f;
  const side = (pts, light) => {
    const gr = g.createLinearGradient(X0, Y0, X1, Y1);
    gr.addColorStop(0, light ? '#fbe7a4' : '#b98a28'); gr.addColorStop(.45, light ? '#d9aa3c' : '#8f6519'); gr.addColorStop(1, light ? '#f3d377' : '#a57a22');
    g.beginPath(); pts.forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); g.fillStyle = gr; g.fill();
  };
  side([[X0, Y0], [X1, Y0], [x + w, y], [x, y]], true);            // top
  side([[X0, Y0], [x, y], [x, y + h], [X0, Y1]], true);            // left
  side([[X1, Y0], [X1, Y1], [x + w, y + h], [x + w, y]], false);   // right
  side([[X0, Y1], [x, y + h], [x + w, y + h], [X1, Y1]], false);   // bottom
  g.strokeStyle = '#5a3d0e'; g.lineWidth = 3;                      // the mitres
  g.beginPath(); [[X0, Y0, x, y], [X1, Y0, x + w, y], [X1, Y1, x + w, y + h], [X0, Y1, x, y + h]].forEach(([a, b, c, d]) => { g.moveTo(a, b); g.lineTo(c, d); }); g.stroke();
  const ring = (k, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.strokeRect(X0 + k, Y0 + k, X1 - X0 - 2 * k, Y1 - Y0 - 2 * k); };
  ring(1.5, '#5a3d0e', 3); ring(6, '#fff1bf', 2); ring(f * .42, '#7d5715', 2.5); ring(f * .42 + 3, '#fbe7a4', 1.5); ring(f - 4, '#fff1bf', 1.5); ring(f - 1.5, '#4a320b', 3);
  // the bead: small gold balls along the middle of the frame
  const m = f * .7, step = 14; g.fillStyle = '#fff3c4';
  const bead = (cx, cy) => { g.beginPath(); g.arc(cx, cy, 3.2, 0, Math.PI * 2); g.fill(); };
  for (let t = X0 + m; t <= X1 - m; t += step) { bead(t, Y0 + m); bead(t, Y1 - m); }
  for (let t = Y0 + m + step; t <= Y1 - m - step; t += step) { bead(X0 + m, t); bead(X1 - m, t); }
}
// A brass plaque centred at cx on y (its middle), with the text engraved on it.
function plaque(g, cx, y, label, font, ink) {
  g.font = font; const tw = g.measureText(label).width + 52, h = 46, x = cx - tw / 2, top = y - h / 2;
  g.fillStyle = ink; rrect(g, x + 4, top + 4, tw, h, 6); g.fill();
  const gr = g.createLinearGradient(0, top, 0, top + h); gr.addColorStop(0, '#f9e6a6'); gr.addColorStop(1, '#cf9f3a');
  g.fillStyle = gr; rrect(g, x, top, tw, h, 6); g.fill(); g.strokeStyle = '#7d5715'; g.lineWidth = 2; g.stroke();
  g.fillStyle = '#3d2a08'; g.textAlign = 'center'; g.fillText(label, cx, top + 32); g.textAlign = 'left';
}

// d: { name, credit, yours, original (both SVG strings), stars, avg, line, wordmark (SVG string) }. Resolves a PNG Blob.
async function drawCard(d) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), ink = cssVar('--ink'), panel = cssVar('--panel'), muted = cssVar('--muted');
  const display = cssVar('--font-display') || 'sans-serif', text = cssVar('--font-text') || 'sans-serif';
  await Promise.all([`76px ${display}`, `700 34px ${text}`, `800 30px ${text}`].map(f => document.fonts.load(f).catch(() => {})));
  const [mine, orig, wm, bg] = await Promise.all([
    paintingImage(d.yours, PW, PH), paintingImage(d.original, PW, PH),
    svgImg(d.wordmark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/var\((--[\w-]+)\)/g, (m, n) => WM[n] || cssVar('--ink'))),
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

  // the two paintings in gilt frames, each with its plaque
  [[mine, 'YOURS'], [orig, 'ORIGINAL']].forEach(([img, label], i) => {
    const x = PAD + F + i * (PW + F * 2 + GAP), y = PY;
    g.fillStyle = ink; g.fillRect(x - F + OFFSET, y - F + OFFSET, PW + F * 2, PH + F * 2);
    g.drawImage(img, x, y, PW, PH);
    giltFrame(g, x, y, PW, PH, F);
    g.strokeStyle = '#4a320b'; g.lineWidth = 3; g.strokeRect(x - 1.5, y - 1.5, PW + 3, PH + 3);
    plaque(g, x + PW / 2, y + PH + F, label, `800 26px ${text}`, ink);
  });

  return new Promise(ok => c.toBlob(ok, 'image/png'));
}

const fileName = name => `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'painting'}-perfect-palette.png`;

// Start making the card for what is on screen. key: anything that tells one finished painting (and version) from another.
export function prepShare(key, data) {
  if (made && made.key === key) return;
  const file = drawCard(data).then(b => (b ? new File([b], fileName(data.name), { type: 'image/png' }) : null)).catch(() => null);
  made = { key, file, data };
}

// The Share tap. Returns what happened, for the app to say: 'shared', 'cancelled', 'saved', 'again' (the sheet refused
// because the card took too long: the next tap works), or 'failed'.
export async function shareNow() {
  if (!made) return 'failed';
  const { data } = made, file = await made.file;
  if (!file) return 'failed';
  const text = `I painted ${data.name} in Perfect Palette: ${data.avg}% match, ${data.stars} of 3 stars`;
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: data.name, text }); return 'shared'; }
    catch (e) { return e && e.name === 'AbortError' ? 'cancelled' : e && e.name === 'NotAllowedError' ? 'again' : 'failed'; }
  }
  // no file sharing here: download the picture
  const a = document.createElement('a'), u = URL.createObjectURL(file);
  a.href = u; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4000);
  return 'saved';
}
