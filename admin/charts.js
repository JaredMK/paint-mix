// Small SVG charts for the admin site: daily bars (one series or stacked), a hover tooltip on each day, a legend for
// two or more series and a table view under each. Colours: the categorical slots in a fixed order (admin.css).
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nice = m => { if (m <= 5) return 5; const p = 10 ** Math.floor(Math.log10(m)), f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };
const short = k => { const [, m, d] = k.split('-'); return `${+m}/${+d}`; };
let uid = 0;

// days: ['2026-12-01', ...]; series: [{ name, cls, values: [] }] (cls: s1..s4); opts: { unit, fmt }
export function bars(days, series, opts = {}) {
  const fmt = opts.fmt || (v => Math.round(v).toLocaleString());
  const W = 960, H = 240, L = 44, B = 22, T = 8, R = 6, iw = W - L - R, ih = H - T - B;
  const tot = days.map((_, i) => series.reduce((s, x) => s + (x.values[i] || 0), 0));
  const top = nice(Math.max(1, ...tot)), bw = iw / days.length, gap = Math.min(2, bw * 0.2), w = Math.max(1, bw - Math.max(gap, bw * 0.28));
  const y = v => T + ih - (v / top) * ih, id = `c${++uid}`;
  let g = '';
  const steps = top <= 5 ? top : 4;
  for (let j = 0; j <= steps; j++) { const v = (top / steps) * j, yy = y(v); g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}"/><text class="tick" x="${L - 6}" y="${yy + 4}" text-anchor="end">${fmt(v)}</text>`; }
  const every = Math.ceil(days.length / 8);
  days.forEach((k, i) => { if (i % every === 0 || (i === days.length - 1 && i % every >= every / 2)) g += `<text class="tick" x="${L + i * bw + bw / 2}" y="${H - 6}" text-anchor="middle">${short(k)}</text>`; });
  let marks = '';
  days.forEach((k, i) => {
    let base = 0; const x = L + i * bw + (bw - w) / 2, segs = series.map(s => ({ s, v: s.values[i] || 0 })).filter(o => o.v > 0);
    segs.forEach((o, j) => {
      const y0 = y(base), y1 = y(base + o.v), hgt = Math.max(0, y0 - y1 - (j < segs.length - 1 ? 2 : 0)); base += o.v;
      const topSeg = j === segs.length - 1, r = topSeg ? Math.min(4, w / 2, hgt) : 0;
      marks += topSeg && r > 0
        ? `<path class="${o.s.cls}" d="M${x},${y0}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + w - r}Q${x + w},${y1} ${x + w},${y1 + r}V${y0}Z"/>`
        : `<rect class="${o.s.cls}" x="${x}" y="${y0 - hgt}" width="${w}" height="${hgt}"/>`;
    });
    const tip = `<b>${esc(k)}</b>` + series.map(s => `<span><i class="${s.cls}"></i>${esc(s.name)} <b>${fmt(s.values[i] || 0)}</b></span>`).join('') + (series.length > 1 ? `<span>Total <b>${fmt(tot[i])}</b></span>` : '');
    marks += `<rect class="hit" x="${L + i * bw}" y="${T}" width="${bw}" height="${ih}" data-tip="${esc(tip)}"/>`;
  });
  const legend = series.length > 1 ? `<div class="legend">${series.map(s => `<span><i class="${s.cls}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
  const table = `<details class="tv"><summary>Show as table</summary><table><thead><tr><th>Day</th>${series.map(s => `<th>${esc(s.name)}</th>`).join('')}</tr></thead><tbody>${days.map((k, i) => `<tr><td>${k}</td>${series.map(s => `<td>${fmt(s.values[i] || 0)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
  return `${legend}<svg class="chart" id="${id}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || series.map(s => s.name).join(', '))} by day">${g}<line class="axis" x1="${L}" x2="${W - R}" y1="${T + ih}" y2="${T + ih}"/>${marks}</svg>${table}`;
}

// A horizontal share bar: parts [{ name, cls, v }] as a 100% bar with a legend of values.
export function share(parts, fmt = v => v) {
  const tot = parts.reduce((s, p) => s + p.v, 0) || 1;
  return `<div class="sbar">${parts.filter(p => p.v > 0).map(p => `<i class="${p.cls}" style="flex:${p.v}" data-tip="${esc(`<b>${p.name}</b><span>${fmt(p.v)} · ${Math.round((100 * p.v) / tot)}%</span>`)}"></i>`).join('')}</div>
    <div class="legend">${parts.map(p => `<span><i class="${p.cls}"></i>${esc(p.name)} <b>${fmt(p.v)}</b> (${Math.round((100 * p.v) / tot)}%)</span>`).join('')}</div>`;
}

// One tooltip for the page: anything with data-tip.
export function tips(tip) {
  const show = (el, x, y) => { tip.innerHTML = el.dataset.tip; tip.hidden = false; const r = tip.getBoundingClientRect(); tip.style.left = `${Math.min(window.innerWidth - r.width - 8, x + 14)}px`; tip.style.top = `${Math.max(8, y - r.height - 10)}px`; };
  document.addEventListener('pointermove', e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (el) show(el, e.clientX, e.clientY); else tip.hidden = true; });
  document.addEventListener('pointerleave', () => { tip.hidden = true; });
}
