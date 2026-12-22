'use strict';
// Game Center's pictures in the Print Shop look (flat inks, no outlines, a hard navy offset): one 1024x1024 PNG per
// achievement in src/achieve.js and one for the leaderboard, uploaded by hand to App Store Connect (docs/game-center.md).
// Game Center shows an achievement as a circle, so everything that matters stays within R 430 of the middle.
//   node scripts/make-achievement-art.js       (npm run achievement-art) -> assets/app/game-center/<name>.png
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'assets', 'app', 'game-center');

const INK = '#1c2a4a', PANEL = '#fffaf0', GOLD = '#f6bf1c', DEEP = '#d9980c', WOOD = '#a8643a', STONE = '#e5dfd1';
const RED = 'rgb(226,40,70)', ORG = 'rgb(240,120,30)', YEL = 'rgb(252,214,28)', GRN = 'rgb(60,150,80)', BLU = 'rgb(44,84,208)', PUR = 'rgb(120,50,140)';
const SKY = '#4f8dff', TEAL = '#1f8f8a', PLUM = '#6a2bb8', CORAL = '#ef6a4c', NIGHT = '#2a56c6', ROSE = '#d8436f';
const OFF = 24;       // the offset under everything raised

// A raised shape: its silhouette in navy, moved down and right, then the shape itself.
const raise = (shape, top = shape, d = OFF) => `<g transform="translate(${d},${d})" fill="${INK}" stroke="none">${shape}</g>${top}`;
const dots = (() => { let s = ''; for (let y = -10, j = 0; y <= 1040; y += 44, j++) for (let x = -10 + (j % 2 ? 22 : 0); x <= 1040; x += 44) s += `<circle cx="${x}" cy="${y}" r="9"/>`; return `<g fill="#fff" opacity=".1">${s}</g>`; })();
const page = (bg, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><rect width="1024" height="1024" fill="${bg}"/>${dots}${inner}</svg>`;
const num = (t, x, y, size, fill = PANEL) => { const at = (dx, f) => `<text x="${x + dx}" y="${y + dx}" font-family="Titan One" font-size="${size}" text-anchor="middle" fill="${f}">${t}</text>`; return at(size * .05, INK) + at(0, fill); };
const starPath = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? r * .5 : r; d += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; } return `<path d="${d}Z" stroke-linejoin="round" stroke-width="${r * .16}"`; };
const star = (x, y, r, f = GOLD, d = OFF) => `${starPath(x + d, y + d, r)} fill="${INK}" stroke="${INK}"/>${starPath(x, y, r)} fill="${f}" stroke="${f}"/>`;

// The bowl from above with the mix swirling in it.
function bowl(cx, cy, RO) {
  const R = RO * .8, tw = 250, pt = (a, r) => { const t = (a + tw * Math.pow(r / R, .85)) * Math.PI / 180; return `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`; };
  let a = -170, arms = '';
  for (const [f, w] of [[RED, 84], [ORG, 36], [YEL, 84], [GRN, 36], [BLU, 84], [PUR, 36]]) {
    let d = 'M' + pt(a, 0); const b = a + w + .7;
    for (let r = 0; r <= R; r += 5) d += 'L' + pt(a, r);
    for (let q = a; q <= b; q += 2) d += 'L' + pt(q, R);
    for (let r = R; r >= 0; r -= 5) d += 'L' + pt(b, r);
    arms += `<path d="${d}Z" fill="${f}"/>`; a += w;
  }
  return raise(`<circle cx="${cx}" cy="${cy}" r="${RO}"/>`, `<circle cx="${cx}" cy="${cy}" r="${RO}" fill="${PANEL}"/>${arms}<path d="M${cx - RO * .83} ${cy - RO * .42}A${RO * .93} ${RO * .93} 0 0 1 ${cx - RO * .2} ${cy - RO * .91}" fill="none" stroke="#fff" stroke-width="${RO * .05}" stroke-linecap="round"/>`);
}
const flame = (body, heart) => {
  const out = 'M520 130C560 260 770 350 770 610C770 770 656 880 512 880C368 880 254 770 254 616C254 500 322 440 356 350C392 392 402 430 404 470C470 400 526 280 520 130Z';
  return raise(`<path d="${out}"/>`, `<path d="${out}" fill="${body}"/><path d="M526 400C556 490 676 540 676 670C676 772 604 838 512 838C420 838 348 772 348 676C348 610 384 574 404 540C424 566 436 584 440 606C490 560 522 490 526 400Z" fill="${heart}"/>`);
};
// A little sailing scene in a frame.
let clip = 0;
function framed(x, y, w, h, frame, scene = true, b = 44) {
  const id = 'f' + clip++, ix = x + b, iy = y + b, iw = w - 2 * b, ih = h - 2 * b, u = Math.min(iw, ih) / 100, cx = ix + iw / 2, sea = iy + ih * .64;
  return raise(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>`, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${frame}"/><rect x="${x + b * .55}" y="${y + b * .55}" width="${w - b * 1.1}" height="${h - b * 1.1}" fill="${INK}" opacity=".28"/>
    <clipPath id="${id}"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#${id})">` + (scene === true
    ? `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#ffd9a0"/><circle cx="${ix + iw * .76}" cy="${iy + ih * .28}" r="${u * 11}" fill="${CORAL}"/><rect x="${ix}" y="${sea}" width="${iw}" height="${ih}" fill="${TEAL}"/>
      <path d="M${cx - u * 4} ${sea - u * 48}V${sea - u * 4}H${cx - u * 32}Z" fill="${PANEL}"/><path d="M${cx + u * 1} ${sea - u * 40}V${sea - u * 4}H${cx + u * 24}Z" fill="${RED}"/><path d="M${cx - u * 36} ${sea}H${cx + u * 32}L${cx + u * 20} ${sea + u * 14}H${cx - u * 26}Z" fill="${INK}"/>
      <path d="M${ix} ${sea + u * 22}h${iw}" stroke="#8fd3c8" stroke-width="${u * 3}" stroke-dasharray="${u * 18} ${u * 12}"/>`
    : `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="${scene}"/>`) + '</g>');
}
// The museum's front: steps, columns and a pediment; w its width, foot its base.
function museum(cx, foot, w, columns, roof = RED) {
  const h = w * .46, top = foot - h, cw = w * .085, n = columns, gap = (w * .84 - cw) / (n - 1), x0 = cx - w * .42;
  const shape = `<path d="M${cx - w / 2} ${top}L${cx} ${top - w * .24}L${cx + w / 2} ${top}V${top + w * .07}H${cx - w / 2}Z"/><rect x="${cx - w * .45}" y="${top}" width="${w * .9}" height="${h}"/><rect x="${cx - w * .53}" y="${foot - w * .02}" width="${w * 1.06}" height="${w * .09}"/>`;
  let c = '';
  for (let i = 0; i < n; i++) c += `<rect x="${x0 + i * gap}" y="${top + w * .06}" width="${cw}" height="${h - w * .06}" fill="${PANEL}"/><rect x="${x0 + i * gap + cw * .62}" y="${top + w * .06}" width="${cw * .38}" height="${h - w * .06}" fill="${STONE}"/>`;
  return raise(shape, `<rect x="${cx - w * .45}" y="${top}" width="${w * .9}" height="${h}" fill="#33466f"/>${c}<path d="M${cx - w / 2} ${top}L${cx} ${top - w * .24}L${cx + w / 2} ${top}Z" fill="${roof}"/><rect x="${cx - w / 2}" y="${top}" width="${w}" height="${w * .07}" fill="${PANEL}"/><rect x="${cx - w * .48}" y="${foot - w * .02}" width="${w * .96}" height="${w * .05}" fill="${PANEL}"/><rect x="${cx - w * .53}" y="${foot + w * .025}" width="${w * 1.06}" height="${w * .045}" fill="${STONE}"/>`);
}
const palette = () => {
  const p = 'M500 230C700 214 850 340 846 510C842 640 740 668 660 654C590 642 560 690 590 740C622 796 570 822 498 818C320 808 180 690 180 520C180 356 310 244 500 230Z';
  const blot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  return raise(`<path d="${p}"/>`, `<path d="${p}" fill="#e2b077"/>` + blot(330, 420, 58, RED) + blot(470, 334, 56, YEL) + blot(622, 356, 54, GRN) + blot(730, 480, 52, BLU) + blot(292, 566, 54, PUR) + blot(400, 690, 52, PANEL)) +
    `<g transform="translate(560,560) rotate(42)">${raise('<rect x="-24" y="-170" width="48" height="470" rx="24"/><path d="M-36 -160C-44 -260 -14 -290 0 -340C14 -290 44 -260 36 -160Z"/>', `<rect x="-24" y="-60" width="48" height="360" rx="24" fill="${NIGHT}"/><rect x="-32" y="-170" width="64" height="130" rx="8" fill="${GOLD}"/><path d="M-36 -160C-44 -260 -14 -290 0 -340C14 -290 44 -260 36 -160Z" fill="${RED}"/>`, 16)}</g>`;
};

const ART = {
  perfect1: page(PLUM, bowl(496, 520, 330) + star(720, 300, 130)),
  perfect50: page(ROSE, bowl(500, 500, 370) + num('50', 500, 625, 340)),
  streak10: page(NIGHT, flame(ORG, YEL) + num('10', 512, 780, 230)),
  streak25: page(TEAL, flame(RED, ORG) + num('25', 512, 780, 220)),
  streak50: page('#3a2470', flame(ROSE, GOLD) + num('50', 512, 780, 220)),
  mix1000: page('#24855a', bowl(500, 500, 370) + num('1000', 500, 575, 205)),
  painting1: page(CORAL, framed(182, 252, 640, 500, WOOD)),
  painting10: page(SKY, framed(332, 210, 480, 390, '#7d8aa8') + framed(192, 370, 520, 420, WOOD) + num('10', 700, 830, 260, YEL)),
  painting50: page(PLUM, framed(362, 190, 450, 370, WOOD) + framed(272, 280, 480, 390, '#aeb8c8') + framed(172, 380, 520, 420, GOLD) + num('50', 700, 830, 260, YEL)),
  stars3: page(NIGHT, star(282, 600, 150) + star(742, 600, 150) + star(512, 430, 230)),
  master1: page('#24855a', palette()),
  exhibit1: page(ROSE, framed(172, 330, 300, 360, WOOD, SKY, 36) + framed(552, 330, 300, 360, WOOD, GRN, 36) + framed(342, 262, 340, 470, GOLD, true, 38)),
  exhibit5: page(SKY, museum(500, 700, 640, 5) + num('5', 760, 860, 300, YEL)),
  goldroom: page('#8c1f45', framed(202, 262, 620, 500, GOLD, '#fff0c2', 60) + star(512, 520, 140, DEEP, 12) + star(262, 250, 70, PANEL, 14) + star(762, 250, 70, PANEL, 14)),
  wing1: page(TEAL, museum(715, 690, 380, 3, YEL) + museum(410, 690, 530, 4)),
  leaderboard: page(NIGHT, `<g transform="translate(174,0) scale(.66)">${flame(ORG, YEL)}</g><g transform="translate(61,30) scale(.88)">` + raise('<path d="M382 650H642V880H382Z"/><path d="M142 740H382V880H142Z"/><path d="M642 780H882V880H642Z"/>', `<path d="M142 740H382V880H142Z" fill="${STONE}"/><path d="M642 780H882V880H642Z" fill="${STONE}"/><path d="M382 650H642V880H382Z" fill="${PANEL}"/>`) + num('1', 512, 830, 170, RED) + '</g>'),
};

(async () => {
  const { ACHIEVEMENTS } = await import('../src/achieve.js');
  const miss = ACHIEVEMENTS.filter(a => !ART[a.k]).map(a => a.k);
  if (miss.length) throw new Error('no picture for ' + miss.join(', '));
  const face = fs.readFileSync(path.join(ROOT, 'src', 'fonts.css'), 'utf8');
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {}), pg = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  for (const [k, art] of Object.entries(ART)) {
    await pg.setContent(`<style>${face}body{margin:0}svg{display:block}</style>${art}`);
    await pg.evaluate(() => document.fonts.load('20px "Titan One"'));
    await pg.screenshot({ path: path.join(OUT, k + '.png') });
  }
  await browser.close();
  console.log(`${Object.keys(ART).length} pictures in assets/app/game-center/`);
})();
