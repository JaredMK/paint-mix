// Small SVG bar charts, drawn at the width they are shown at so their text stays readable on a phone: one series or
// stacked, a tooltip on each bar, a legend for two or more, and the same numbers as a table under each.
export const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nice = m => { if (m <= 5) return 5; const p = 10 ** Math.floor(Math.log10(m)), f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 4 ? 4 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * p; };

// labels: [{ t: under the bar, long: in the tooltip }]; series: [{ name, cls, values }]; o: { label, head, every }
export function bars(labels, series, W, o = {}) {
  const fmt = v => Math.round(v * 10) / 10 + '', H = 210, L = 34, B = 24, T = 18, R = 12, iw = W - L - R, ih = H - T - B, N = labels.length;
  const tot = labels.map((_, i) => series.reduce((s, x) => s + (x.values[i] || 0), 0)), top = nice(Math.max(1, ...tot)), steps = top <= 5 ? 5 : 4;
  const bw = iw / N, w = Math.min(44, Math.max(1, bw * .72)), y = v => T + ih - v / top * ih, num = bw >= 20;
  let g = '', m = '';
  for (let j = 0; j <= steps; j++) { const v = top / steps * j; g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`; }
  const every = Math.max(1, Math.ceil(N / Math.floor(iw / (o.room || 44))));
  labels.forEach((l, i) => {
    const cx = L + i * bw + bw / 2, x = cx - w / 2, segs = series.map(s => ({ s, v: s.values[i] || 0 })).filter(q => q.v > 0); let base = 0;
    if ((N - 1 - i) % every === 0) g += `<text class="tick" x="${cx}" y="${H - 7}" text-anchor="middle">${esc(l.t)}</text>`;
    segs.forEach((q, j) => {
      const last = j === segs.length - 1, y0 = y(base), y1 = y(base + q.v) + (last ? 0 : 2), h = Math.max(1, y0 - y1), r = last ? Math.min(4, w / 2, h) : 0; base += q.v;
      m += `<path class="${q.s.cls}" d="M${x},${y0}V${y0 - h + r}Q${x},${y0 - h} ${x + r},${y0 - h}H${x + w - r}Q${x + w},${y0 - h} ${x + w},${y0 - h + r}V${y0}Z"/>`;
    });
    if (num && tot[i]) m += `<text class="val" x="${cx}" y="${y(tot[i]) - 5}" text-anchor="middle">${fmt(tot[i])}</text>`;
    const tip = `<b>${esc(l.long || l.t)}</b>` + series.map(s => `<span><i class="${s.cls}"></i>${esc(s.name)} <b>${fmt(s.values[i] || 0)}</b></span>`).join('') + (series.length > 1 ? `<span>Total <b>${fmt(tot[i])}</b></span>` : '');
    m += `<rect class="hit" x="${L + i * bw}" y="${T}" width="${bw}" height="${ih}" data-tip="${esc(tip)}"/>`;
  });
  const legend = series.length > 1 ? `<div class="legend">${series.map(s => `<span><i class="${s.cls}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
  return `${legend}<svg class="chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || series.map(s => s.name).join(', '))}">${g}<line class="axis" x1="${L}" x2="${W - R}" y1="${T + ih}" y2="${T + ih}"/>${m}</svg>
    <details class="tv"><summary>Show as table</summary><table><thead><tr><th>${esc(o.head || 'Day')}</th>${series.map(s => `<th>${esc(s.name)}</th>`).join('')}</tr></thead><tbody>${labels.map((l, i) => `<tr><td>${esc(l.long || l.t)}</td>${series.map(s => `<td>${fmt(s.values[i] || 0)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
}
// Steps of a funnel: [{ name, v, sub }], each against the first.
export const funnel = steps => `<div class="funnel">${steps.map(s => `<div><span>${esc(s.name)}</span><div class="track"><i class="s1" style="width:${steps[0].v ? 100 * s.v / steps[0].v : 0}%"></i></div><b>${s.v.toLocaleString()}</b><small>${s.sub || ''}</small></div>`).join('')}</div>`;

export function tips(tip) {
  const show = e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (!el) { tip.hidden = true; return; } tip.innerHTML = el.dataset.tip; tip.hidden = false; const r = tip.getBoundingClientRect(); tip.style.left = `${Math.max(8, Math.min(innerWidth - r.width - 8, e.clientX + 14))}px`; tip.style.top = `${Math.max(8, e.clientY - r.height - 12)}px`; };
  document.addEventListener('pointermove', show); document.addEventListener('pointerdown', show); document.addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });
}
