'use strict';
// The iOS app's artwork in the Print Shop look (src/style.css: flat inks, no outlines, a hard navy offset under
// everything raised, pale paint splashes on warm white), drawn as SVG and rendered with Playwright's Chromium.
// Writes assets/app/:
//   icon-1024.png                 the App Store icon (the option in ICON_PICK; full-bleed, no transparency: Apple rounds it)
//   icons/icon.svg, icon-180/192/512.png   the web page's icons, the same picture
//   icon-options/<name>.png       every option at 1024 and as it shows on a home screen (180), for choosing
//   launch.png, launch@2x.png, launch@1x.png   the launch screen (1290x2796, 860x1864, 430x932): the wordmark on the splashes
//   node scripts/make-app-art.js       (npm run app-art)
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { execSync } = require('node:child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'assets', 'app');
const ICON_PICK = 'sunglow';

const INK = '#1c2a4a', BG = '#f0ede6', PANEL = '#fffaf0', GOLD = '#f6bf1c';
const RED = 'rgb(226,40,70)', YEL = 'rgb(252,214,28)', BLU = 'rgb(44,84,208)';
const SPLASH = { y: '#fbe3a0', r: '#f8cdc2', b: '#c9d8f3', g: '#cfe7d7' };
// A splash: a big blot, four smaller round it, a few flecks (the page's background is made the same way).
function splash(cx, cy, r, fill) {
  const c = [[0, 0, 1], [.9, -.3, .5], [-.8, .5, .55], [.5, .8, .5], [-.6, -.7, .45], [1.5, .3, .16], [-1.4, -.2, .13], [.2, 1.5, .12]];
  return `<g fill="${fill}">${c.map(([dx, dy, k]) => `<circle cx="${(cx + dx * r).toFixed(1)}" cy="${(cy + dy * r).toFixed(1)}" r="${(k * r).toFixed(1)}"/>`).join('')}</g>`;
}
// The game's tin (src/app.js tin()), at (x, y) scaled by s, with the hard navy offset under it.
function tin(x, y, s, c) {
  const body = `<path d="M6 20h44v28a9 9 0 0 1-9 9h-26a9 9 0 0 1-9-9z"/><ellipse cx="28" cy="20" rx="22" ry="10"/>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <g fill="${INK}" transform="translate(3.2,3.2)">${body}</g>
    <path d="M6 20h44v28a9 9 0 0 1-9 9h-26a9 9 0 0 1-9-9z" fill="${c}"/><rect x="6" y="31" width="44" height="14" fill="${INK}"/>
    <circle cx="28" cy="38" r="4" fill="${c}" stroke="${PANEL}" stroke-width="1.6"/>
    <ellipse cx="28" cy="20" rx="22" ry="10" fill="${c}"/><ellipse cx="28" cy="20" rx="22" ry="10" fill="${INK}" opacity=".16"/>
    <ellipse cx="28" cy="19" rx="17" ry="6.5" fill="${c}"/><path d="M17 17q5-3 12-3" fill="none" stroke="${PANEL}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>`;
}
const svg = (inner, w = 1024, h = 1024) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${BG}"/>${inner}</svg>`;
const bgSplashes = () => splash(150, 170, 190, SPLASH.y) + splash(900, 880, 200, SPLASH.b) + splash(930, 200, 90, SPLASH.r) + splash(110, 930, 80, SPLASH.g);

// A swirl of the three paints and what they mix to, as a disc of radius R at (cx, cy): the bowl mid-stir. a0 turns it.
const ORG = 'rgb(240,120,30)', PUR = 'rgb(120,50,140)', GRN = 'rgb(60,150,80)', COBALT = '#2a56c6', STEEL = '#cfd6e4';
function swirl(cx, cy, R, a0 = -170, tw = 250) {
  const pt = (a, r) => { const t = (a + tw * Math.pow(r / R, .85)) * Math.PI / 180; return `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`; };
  const arm = (s0, s1, f) => {
    let d = 'M' + pt(s0, 0);
    for (let r = 0; r <= R; r += 5) d += 'L' + pt(s0, r);
    for (let a = s0; a <= s1; a += 2) d += 'L' + pt(a, R);
    d += 'L' + pt(s1, R);
    for (let r = R; r >= 0; r -= 5) d += 'L' + pt(s1, r);
    return `<path d="${d}Z" fill="${f}"/>`;
  };
  let a = a0, s = '';
  for (const [f, w] of [[RED, 84], [ORG, 36], [YEL, 84], [GRN, 36], [BLU, 84], [PUR, 36]]) { s += arm(a, a + w + .7, f); a += w; }
  return s;
}
const star = (x, y, r, f = PANEL) => `<path d="M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z" fill="${f}"/>`;
function halftone(fill, op, step = 44, r = 9) {
  let s = '';
  for (let y = -10, j = 0; y <= 1040; y += step, j++) for (let x = -10 + (j % 2 ? step / 2 : 0); x <= 1040; x += step) s += `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  return `<g fill="${fill}" opacity="${op}">${s}</g>`;
}
// The Paint Pal: a smiling tin of paint, the swirl in it, two drips over its rim, on cobalt.
function pal() {
  const cx = 512, cy = 392, rx = 326, ry = 138, x0 = cx - rx, x1 = cx + rx;
  const body = `M${x0} ${cy}V800a70 70 0 0 0 70 70H${x1 - 70}a70 70 0 0 0 70-70V${cy}Z`, rim = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  const drip = (x, w, y1, f) => `<path d="M${x} ${cy}h${w}V${y1 - w / 2}a${w / 2} ${w / 2} 0 0 1-${w} 0Z" fill="${f}"/>`;
  return `<rect width="1024" height="1024" fill="${COBALT}"/>` + halftone('#fff', .08) + star(118, 250, 52) + star(912, 150, 40) + star(936, 640, 28, GOLD) + star(84, 700, 26, GOLD) +
    `<path d="M${x0 + 18} ${cy + 10}C${x0 + 18} -10 ${x1 - 18} -10 ${x1 - 18} ${cy + 10}" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
    <g fill="${INK}" transform="translate(30,30)"><path d="${body}"/>${rim}</g>
    <clipPath id="palb"><path d="${body}"/></clipPath><path d="${body}" fill="${RED}"/>
    <g clip-path="url(#palb)"><rect x="${x0}" y="590" width="${rx * 2}" height="214" fill="${PANEL}"/></g>
    <g fill="${STEEL}">${rim}</g>
    ${drip(224, 86, 668, BLU)}${drip(322, 58, 572, BLU)}${drip(668, 70, 610, YEL)}${drip(752, 52, 548, YEL)}
    <g transform="translate(${cx},${cy - 4}) scale(1,${(ry - 26) / (rx - 30)})">${swirl(0, 0, rx - 30, -40)}</g>
    <path d="M300 352q80-42 200-46" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".8"/>
    <g transform="translate(${cx},690) scale(1.12)"><circle cx="-82" cy="0" r="27" fill="${INK}"/><circle cx="82" cy="0" r="27" fill="${INK}"/><circle cx="-73" cy="-9" r="9" fill="#fff"/><circle cx="91" cy="-9" r="9" fill="#fff"/>
    <path d="M-52 46q52 52 104 0" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><circle cx="-142" cy="46" r="26" fill="${RED}" opacity=".3"/><circle cx="142" cy="46" r="26" fill="${RED}" opacity=".3"/></g>`;
}

// The Sun Glow (the pick): the mixing bowl seen from above, the mix swirling in it, glowing like a sun on purple, paint specks flying off.
function sunglow() {
  const ORG = 'rgb(240,120,30)', PUR = 'rgb(120,50,140)', GRN = 'rgb(60,150,80)', SKY = '#4f8dff', PINK = '#ff4f8b', HOT = '#ff7a1a', SUN = '#ffe45c';
  const C = 512;
  let rays = '';
  for (let i = 0; i < 14; i++) {
    const a0 = (-8 + i * 360 / 14) * Math.PI / 180, a1 = (-8 + (i + .5) * 360 / 14) * Math.PI / 180;
    rays += `<path d="M${C} ${C}L${(C + 1100 * Math.cos(a0)).toFixed(1)} ${(C + 1100 * Math.sin(a0)).toFixed(1)}L${(C + 1100 * Math.cos(a1)).toFixed(1)} ${(C + 1100 * Math.sin(a1)).toFixed(1)}Z"/>`;
  }
  let dots = '';
  for (let y = -20, j = 0; y <= 1044; y += 40, j++) for (let x = -20 + (j % 2 ? 20 : 0); x <= 1044; x += 40) {
    const d = Math.hypot(x - C, y - C);
    if (d >= 430 && d <= 800) dots += `<circle cx="${x}" cy="${y}" r="${(3 + 13 * (1 - (d - 430) / 370)).toFixed(1)}"/>`;
  }
  // Specks: [angle, distance from the middle, radius, paint].
  const specks = [[-47, 575, 40, YEL], [-28, 530, 17, RED], [-62, 520, 15, PANEL], [137, 585, 34, RED], [118, 525, 15, YEL], [155, 520, 18, GRN], [42, 590, 28, SKY], [60, 525, 14, ORG],
    [24, 520, 13, PANEL], [-135, 585, 26, GRN], [-152, 520, 14, ORG], [-112, 522, 16, SKY], [92, 500, 11, PANEL], [-88, 500, 11, YEL], [178, 505, 12, YEL], [2, 505, 12, RED]].map(([a, d, r, c]) => {
    const t = a * Math.PI / 180, x = C + d * Math.cos(t), y = C + d * Math.sin(t);
    return `<circle cx="${(x + r * .28).toFixed(1)}" cy="${(y + r * .28).toFixed(1)}" r="${r}" fill="${INK}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
  }).join('');
  const cx = 508, cy = 508, RO = 385, R = RO * .8, tw = 250;
  const pt = (a, r) => { const t = (a + tw * Math.pow(r / R, .85)) * Math.PI / 180; return `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`; };
  const arm = (a0, a1, f) => { let d = 'M' + pt(a0, 0); for (let r = 0; r <= R; r += 5) d += 'L' + pt(a0, r); for (let a = a0; a <= a1; a += 2) d += 'L' + pt(a, R); d += 'L' + pt(a1, R); for (let r = R; r >= 0; r -= 5) d += 'L' + pt(a1, r); return `<path d="${d}Z" fill="${f}"/>`; };
  const gl = (a, r0, r1) => { let d = ''; for (let r = r0; r <= r1; r += 5) d += (d ? 'L' : 'M') + pt(a, r); return `<path d="${d}" fill="none" stroke="#fff" stroke-width="${RO * .03}" stroke-linecap="round" opacity=".45"/>`; };
  let a = -170, arms = '', shine = '';
  for (const [f, w] of [[RED, 84], [ORG, 36], [YEL, 84], [GRN, 36], [BLU, 84], [PUR, 36]]) { arms += arm(a, a + w + .7, f); if (w > 50) shine += gl(a + w * .3, R * .5, R * .82); a += w; }
  return `<defs><radialGradient id="sg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="${SUN}"/><stop offset=".8" stop-color="${HOT}" stop-opacity=".8"/><stop offset=".92" stop-color="${PINK}" stop-opacity=".4"/><stop offset="1" stop-color="${PINK}" stop-opacity="0"/></radialGradient></defs>
    <rect width="1024" height="1024" fill="#6a2bb8"/><g fill="#fff" opacity=".13">${rays}</g><g fill="${PINK}" opacity=".55">${dots}</g><circle cx="${C}" cy="${C}" r="560" fill="url(#sg)"/>${specks}
    <circle cx="${cx + 34}" cy="${cy + 34}" r="${RO}" fill="${INK}"/><circle cx="${cx}" cy="${cy}" r="${RO}" fill="${PANEL}"/><circle cx="${cx}" cy="${cy}" r="${R + RO * .045}" fill="${INK}" opacity=".14"/>${arms}${shine}
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${INK}" stroke-width="${RO * .03}" opacity=".1"/>
    <path d="M${cx - RO * .83} ${cy - RO * .42}A${RO * .93} ${RO * .93} 0 0 1 ${cx - RO * .2} ${cy - RO * .91}" fill="none" stroke="#fff" stroke-width="${RO * .045}" stroke-linecap="round" opacity=".95"/>`;
}

const ICONS = {
  sunglow: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${sunglow()}</svg>`,
  // The Paint Pal: a happy tin with the mix swirling in it.
  pal: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${pal()}</svg>`,
  // Three tins, red and blue below, yellow on top: the game's own jars.
  tins: () => svg(bgSplashes() + tin(212, 430, 5.4, RED) + tin(512, 430, 5.4, BLU) + tin(362, 132, 5.4, YEL)),
  // The bowl, seen from above, three squirts of paint about to be mixed, on a cream card with the navy offset.
  bowl: () => {
    const cx = 500, cy = 500;
    return svg(bgSplashes() +
      `<circle cx="${cx + 22}" cy="${cy + 22}" r="330" fill="${INK}"/><circle cx="${cx}" cy="${cy}" r="330" fill="${PANEL}"/><circle cx="${cx}" cy="${cy}" r="262" fill="#e5dfd1"/>` +
      `<circle cx="${cx - 88}" cy="${cy - 58}" r="112" fill="${RED}"/><circle cx="${cx + 98}" cy="${cy - 40}" r="104" fill="${YEL}"/><circle cx="${cx + 4}" cy="${cy + 112}" r="108" fill="${BLU}"/>` +
      `<circle cx="${cx + 30}" cy="${cy + 2}" r="40" fill="rgb(234,99,37)"/>` +
      `<path d="M${cx - 160} ${cy - 150}q60-40 140-46" fill="none" stroke="${PANEL}" stroke-width="22" stroke-linecap="round" opacity=".75"/>`);
  },
  // Red, yellow and blue as three overlapping blots, each overlap the colour they mix to (the old icon, redrawn flat).
  blots: () => {
    const r = 230, a = [362, 400], b = [662, 400], c = [512, 660];
    const clip = (id, [x, y]) => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>`;
    return svg(bgSplashes() + `<defs>${clip('a', a)}${clip('b', b)}${clip('c', c)}</defs>` +
      [a, b, c].map(([x, y]) => `<circle cx="${x + 22}" cy="${y + 22}" r="${r}" fill="${INK}"/>`).join('') +
      `<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${RED}"/><circle cx="${b[0]}" cy="${b[1]}" r="${r}" fill="${YEL}"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${BLU}"/>` +
      `<g clip-path="url(#a)"><circle cx="${b[0]}" cy="${b[1]}" r="${r}" fill="rgb(240,120,30)"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="rgb(120,50,140)"/></g>` +
      `<g clip-path="url(#b)"><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="rgb(60,150,80)"/></g>` +
      `<g clip-path="url(#a)"><g clip-path="url(#b)"><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="rgb(92,70,52)"/></g></g>`);
  },
};

// The launch screen: the page's splashes, the wordmark on its cream card with the gold tape, as the home screen shows it.
function launch() {
  const W = 430, H = 932;
  const wm = fs.readFileSync(path.join(ROOT, 'src', 'wordmark.js'), 'utf8').match(/`(<svg[\s\S]*?<\/svg>)`/)[1]
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(/var\((--[\w-]+)\)/g, (m, n) => ({ '--pa': '#e5432a', '--pb': '#f7c21a', '--m1': '#ea6325', '--m2': '#f1851f', '--m3': '#f5a51c' }[n] || INK));
  const cw = 340, ch = 230, cx = (W - cw) / 2, cy = 300;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${BG}"/>
    ${splash(40, 70, 95, SPLASH.y)}${splash(390, 260, 80, SPLASH.r)}${splash(20, 520, 86, SPLASH.b)}${splash(380, 720, 98, SPLASH.y)}${splash(130, 900, 72, SPLASH.g)}
    <rect x="${cx + 8}" y="${cy + 8}" width="${cw}" height="${ch}" rx="14" fill="${INK}"/><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="${PANEL}"/>
    <rect x="${W / 2 - 28}" y="${cy - 12}" width="56" height="22" fill="${GOLD}" opacity=".9"/>
    <svg x="${cx + 20}" y="${cy + 14}" width="${cw - 40}" height="${ch - 28}" viewBox="0 0 1000 571">${wm.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg></svg>`;
}

async function render(page, markup, w, h, file) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<!doctype html><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}svg{display:block;width:${w}px;height:${h}px}</style>${markup}`);
  await page.screenshot({ path: file, omitBackground: false });
}

(async () => {
  fs.mkdirSync(path.join(OUT, 'icon-options'), { recursive: true });
  const b = await chromium.launch(), page = await b.newPage();
  for (const [name, f] of Object.entries(ICONS)) {
    fs.writeFileSync(path.join(OUT, 'icon-options', `${name}.svg`), f());
    await render(page, f(), 1024, 1024, path.join(OUT, 'icon-options', `${name}.png`));
    await render(page, f(), 180, 180, path.join(OUT, 'icon-options', `${name}-180.png`));
  }
  // (App Store Connect refuses an icon with an alpha channel, even an opaque one: drawn as a JPEG, then made a PNG by sips)
  const jpg = path.join(OUT, 'icon-1024.jpg');
  await page.setViewportSize({ width: 1024, height: 1024 });
  await page.setContent(`<!doctype html><style>html,body{margin:0;width:1024px;height:1024px;overflow:hidden}svg{display:block}</style>${ICONS[ICON_PICK]()}`);
  await page.screenshot({ path: jpg, type: 'jpeg', quality: 100 });
  // (sips on a Mac; anywhere else Pillow does the same)
  const png = path.join(OUT, 'icon-1024.png');
  try { execSync(`sips -s format png "${jpg}" --out "${png}"`, { stdio: 'ignore' }); }
  catch (e) { execSync(`python3 -c "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2])" "${jpg}" "${png}"`); }
  fs.rmSync(jpg);
  // The web page's icons: the same picture.
  const WEB = path.join(ROOT, 'icons');
  fs.writeFileSync(path.join(WEB, 'icon.svg'), ICONS[ICON_PICK]().replace(' width="1024" height="1024"', '') + '\n');
  for (const n of [180, 192, 512]) await render(page, ICONS[ICON_PICK](), n, n, path.join(WEB, `icon-${n}.png`));
  const l = launch();
  for (const [file, k] of [['launch.png', 3], ['launch@2x.png', 2], ['launch@1x.png', 1]]) {
    const p2 = await b.newPage({ deviceScaleFactor: k });
    await render(p2, l, 430, 932, path.join(OUT, file)); await p2.close();
  }
  await b.close();
  console.log(`app-art: icon-1024.png (${ICON_PICK}), ${Object.keys(ICONS).length} icon options, launch at 1x/2x/3x → assets/app/`);
})().catch(e => { console.error(e); process.exit(1); });
