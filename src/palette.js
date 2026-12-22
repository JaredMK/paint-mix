// The palette the paints lie on while mixing (Jared, 2026-12-22): each paint a dab of thick paint, the mix a puddle on the same board.
const mixc = (c, t, a) => 'rgb(' + c.map((v, i) => Math.round(v + (t[i] - v) * a)).join(',') + ')';
// A dab of thick paint as a brush left it: a soft uneven round with a pulled tail, and the swoop of the bristles in two flat tones.
// Its lit edge is what keeps the browns and the black apart from the wood.
const P = (x, y) => x.toFixed(1) + ' ' + y.toFixed(1);
function body(i) {
  const n = 40, pts = [], ph = i * 1.9, tail = [-.5, .35, 2.6, -2.7, .1, 3.3, -.3][i % 7];
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; let d = a - tail; d = Math.atan2(Math.sin(d), Math.cos(d));
    const r = 20.5 + 1.5 * Math.sin(2 * a + ph) + 1.1 * Math.sin(3 * a + ph * 2) + .7 * Math.sin(5 * a + ph) + 6.5 * Math.exp(-d * d / .07); pts.push([29 + r * Math.cos(a) * 1.08, 30 + r * Math.sin(a) * .95]); }
  let o = ''; for (let k = 0; k < n; k++) { const a = pts[k], b = pts[(k + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; o += k ? `Q${P(...a)} ${P(...m)}` : `M${P(...m)}`; if (k === n - 1) o += `Q${P(...pts[0])} ${P((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2)}`; }
  return o + 'z';
}
function swoop(r0, r1, a0, a1, w) { // a tapering stroke from radius r0 to r1 round the dab
  const out = [], inn = [], n = 22;
  for (let k = 0; k <= n; k++) { const t = k / n, a = a0 + (a1 - a0) * t, r = r0 + (r1 - r0) * t, h = w * Math.sin(Math.PI * Math.min(1, t * .85 + .08)) ** .7 / 2; out.push(P(29 + (r + h) * Math.cos(a) * 1.08, 30 + (r + h) * Math.sin(a) * .95)); inn.unshift(P(29 + (r - h) * Math.cos(a) * 1.08, 30 + (r - h) * Math.sin(a) * .95)); }
  return 'M' + out.concat(inn).join('L') + 'z';
}
// A paint still to come: the dab's outline alone.
export const blankDab = i => `<svg class="pdab" viewBox="0 0 60 60" aria-hidden="true"><path class="pdblank" d="${body(i)}"/><text x="29" y="39" text-anchor="middle">?</text></svg>`;
export function dab(c, i) {
  const b = body(i), lum = .3 * c[0] + .59 * c[1] + .11 * c[2], q = [0, .5, -.6, .9, -.3, .3, -.8][i % 7], dk = mixc(c, [28, 42, 74], lum > 200 ? .17 : .28), lt = mixc(c, [255, 255, 255], lum > 225 ? .9 : lum < 60 ? .2 : .3);
  return `<svg class="pdab" viewBox="0 0 60 60" aria-hidden="true"><path class="pdsh" d="${b}" transform="translate(2.4 3)"/><path d="${b}" fill="rgb(${c})" stroke="${mixc(c, [255, 255, 255], .34)}" stroke-width="1.5"/><path d="${swoop(17.5, 15.5, -.35 + q * .4, 2.5 + q * .4, 4.6)}" fill="${dk}"/><path d="${swoop(16, 13, 2.9 + q * .4, 5.3 + q * .4, 4.2)}" fill="${lt}"/><path d="${swoop(9.5, 6.5, .1 + q, 2.7 + q, 3)}" fill="${dk}"/><path d="${swoop(8.5, 4, 3.3 + q, 5.6 + q, 2.6)}" fill="${lt}"/></svg>`;
}
// The board: walnut (Jared, 2026-12-22: pale paints were lost on a white one), the grain in two flat tones. Its outline is what says "palette":
// a round board with a thumb hole well inside the wood at the upper right and the notch for the fingers cut into the edge just under it.
// The hole is cut right through, the page showing in it. It stretches to the room it is given.
const HOLE = 'M318 58c8.6-3.4 18.4 3.2 21.8 14.6s-.8 23.4-9.4 26.8-18.4-3.2-21.8-14.6.8-23.4 9.4-26.8z';
const BOARD = `M5 150C0 92 2 34 42 15 92-4 196 0 250 6c62 6 104 38 106 88 1 21-6 34-20 39-13 4-26 5-29 16-3 12 9 20 23 23 19 4 28 20 26 45-4 48-36 72-88 79-62 9-150 9-202-1C34 289 4 240 5 150z${HOLE}`;
const GRAIN = [
  ['pgd', 5, 'M-10 34C60 22 128 40 196 30s110-14 180-4'], ['pgl', 3, 'M-10 52c70-12 142 8 206-2s112-12 176-2'], ['pgd', 2.5, 'M-10 76c52-8 96 6 142 4 62-2 120-16 240-6'],
  ['pgl', 5, 'M-10 104c64-10 120 10 190 4s120-12 190-4'], ['pgd', 3, 'M-10 128c80-10 130 12 206 6s112-10 176-4'], ['pgd', 6, 'M-10 158c60-10 118 8 186 6 70-2 122-14 200-6'],
  ['pgl', 3, 'M-10 182c66-10 120 6 180 8 66 2 128-14 200-8'], ['pgd', 2.5, 'M-10 204c60-8 84-4 110-10 26-7 58-7 84 1 30 9 100 0 190-3'], ['pgd', 2.5, 'M-10 232c60 0 86 4 112 9 26 6 56 6 82-1 32-9 100-8 190-6'],
  ['pgd', 2.5, 'M112 218c10-9 52-10 64 0-12 9-54 9-64 0z'], ['pgl', 5, 'M-10 256c80-6 140 12 206 6s112-12 176-6'], ['pgd', 4, 'M-10 278c80-6 140 8 206 4s112-8 176-4'],
].map(([c, w, d]) => `<path class="${c}" d="${d}" stroke-width="${w}"/>`).join('');
export const board = () => `<svg class="pboard" viewBox="0 0 360 296" preserveAspectRatio="none" aria-hidden="true"><path class="pbo" d="${BOARD}" transform="translate(4 5)"/><clipPath id="pbclip"><path clip-rule="evenodd" d="${BOARD}"/></clipPath><path class="pbf" d="${BOARD}"/><g class="pgr" clip-path="url(#pbclip)">${GRAIN}</g><path class="phole" d="${HOLE}"/></svg>`;
// Where dab i of n lies (its middle, % of the board): a shallow arc along the lower edge.
export function spot(i, n) {
  const t = n > 1 ? i / (n - 1) * 2 - 1 : 0, half = Math.min(38, n < 6 ? 8.3 * (n - 1) : 6.2 * (n - 1));
  return [50 + t * half, 80 - (n < 6 ? 11 : 8) * t * t * (half / 41) ** 2];
}
// Paint worked into a puddle: a loose round, never quite a circle (about the bowl's middle, 147,62).
export const PUD = 'M107 60c-1-9 5-13 10-19 4-6 6-13 15-16 8-3 14 1 22 0 10-1 18 3 24 10 5 6 4 12 8 19 4 8 3 17-2 24-4 6-10 7-15 13-6 7-15 9-24 8-8-1-12-6-19-9-8-3-15-8-17-16-1-5-2-9-2-14z';
// The hollow carved into the board for the mix (Jared, 2026-12-22: the same wood, not a pale patch). It is a shade laid over the board,
// so the board's own grain runs through it: the near wall in shadow at the upper left, the far lip catching the light. It stays put when the paint is lifted out.
const HOL = `transform="translate(147 62) scale(1.13) translate(-147 -62)"`, HOLs = `transform="translate(150 65.4) scale(1.13) translate(-147 -62)"`;
export const hollow = () => `<g class="phol"><mask id="pholm" maskUnits="userSpaceOnUse" x="90" y="5" width="120" height="120"><path d="${PUD}" ${HOL} fill="#fff"/><path d="${PUD}" ${HOLs} fill="#000"/></mask><path class="phlip" d="${PUD}" ${HOL}/><path class="ppud" d="${PUD}" ${HOL}/><rect class="phsh" x="90" y="5" width="120" height="120" mask="url(#pholm)"/></g>`;
