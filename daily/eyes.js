// The paint's eyes, the whole of its face. Moods: flat (not impressed), ok, wide (so close), happy (matched).
const XS = [19, 45], Y = 16;
export function eyes(mood, ink) {
  const one = x => (mood === 'happy' ? `<path d="M${x - 8} ${Y + 4}A8.500 8.500 0 0 1 ${x + 8} ${Y + 4}" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`
    : mood === 'flat' ? `<path d="M${x - 11} ${Y - 1}H${x + 11}A11 11 0 0 1 ${x - 11} ${Y - 1}z" fill="#fff"/><circle cx="${x + 2}" cy="${Y + 4.5}" r="4.600" fill="#121212"/><path d="M${x - 12} ${Y - 2}H${x + 12}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="${Y}" r="${mood === 'wide' ? 12 : 10.5}" fill="#fff"/><circle cx="${x}" cy="${Y + 1}" r="${mood === 'wide' ? 7.5 : 5.5}" fill="#121212"/><circle cx="${x + 2.4}" cy="${Y - 2}" r="${mood === 'wide' ? 2.4 : 1.7}" fill="#fff"/>`);
  return `<svg viewBox="0 0 64 32" aria-hidden="true"><g${mood === 'happy' ? '' : ' class="lid"'}>${XS.map(one).join('')}</g></svg>`;
}
// The same on a canvas, its middle at x, y, s px a unit: wide open, or happy.
export function drawEyes(g, x, y, s, mood, ink) {
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-32, -Y);
  for (const cx of XS) {
    if (mood === 'happy') { g.beginPath(); g.arc(cx, Y + 6, 8.5, Math.PI * 1.06, Math.PI * 1.94); g.strokeStyle = ink; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); continue; }
    for (const [dx, dy, r, c] of [[0, 0, 12, '#fff'], [0, 1, 7.5, '#121212'], [2.4, -2, 2.4, '#fff']]) { g.beginPath(); g.arc(cx + dx, Y + dy, r, 0, 7); g.fillStyle = c; g.fill(); }
  }
  g.restore();
}
