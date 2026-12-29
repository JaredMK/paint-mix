// Virtual-time filming: the page's clock, timers, rAF and every CSS/Web animation are stepped exactly one frame at a time,
// so nothing drops however long a screenshot takes. With audio on (rig.mjs) the game's sound is rendered in the same steps.
import fs from 'node:fs';
import { writeWav } from './rig.mjs';
export async function arm(page, { hotspot = true } = {}) {
  await page.evaluate(hotspot => {
    window.__born = new WeakMap(); window.__vt = 0;
    window.__sync = vt => {
      window.__vt = vt;
      for (const a of document.getAnimations()) {
        if (!__born.has(a)) __born.set(a, vt);
        try {
          const t = vt - __born.get(a), end = a.effect && a.effect.getComputedTiming().endTime;
          if (end !== undefined && isFinite(end) && t >= end) { if (a.playState !== 'finished') a.finish(); }
          else { a.pause(); a.currentTime = t; }
        } catch (e) {}
      }
    };
    // touch hotspot (filming only)
    const st = document.createElement('style');
    st.textContent = `.__tap{position:fixed;z-index:99999;left:0;top:0;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;pointer-events:none;background:rgba(255,255,255,.38);box-shadow:0 0 0 2.5px rgba(28,42,74,.5), 0 0 0 5.5px rgba(255,255,255,.6);}`;
    document.head.appendChild(st);
    window.__hot = hotspot; window.__tapDown = (x, y) => { if (!window.__hot) return; const d = document.createElement('div'); d.className = '__tap'; d.style.translate = `${x}px ${y}px`; document.body.appendChild(d); d.animate([{ opacity: 0, scale: 1.45 }, { opacity: 1, scale: 1 }], { duration: 80, easing: 'ease-out', fill: 'forwards' }); window.__tapEl = d; };
    window.__tapUp = () => { const d = window.__tapEl; if (!d) return; window.__tapEl = null; const a = d.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 1.75 }], { duration: 280, easing: 'ease-out', fill: 'forwards' }); a.onfinish = () => d.remove(); };
  }, hotspot);
}
export const audioNow = page => page.evaluate(() => (window.__audioNow ? __audioNow() : []));
// Let virtual time pass without filming (keeps animations and sound in step).
export async function idle(page, ms, { step = 1000 / 60 } = {}) {
  for (let t = 0; t < ms; t += step) { await page.evaluate(() => window.__sync && __sync(performance.now())); await page.clock.runFor(step); await page.evaluate(s => window.__audioAdvance && __audioAdvance(s), step); }
}
// film(page, {out, fps, ms, plan, clip}) — plan: [[tMs, async (page, vt) => {...}], ...]
export async function film(page, { out, fps = 60, ms, plan = [], clip = null, quality = 96, every = 1, log = true, type = 'jpeg', audio = true, onFrame = null, keep = null }) {
  fs.mkdirSync(out, { recursive: true });
  const step = 1000 / fps, N = Math.round(ms / step); let k = 0, n = 0; const t0 = Date.now();
  plan = plan.slice().sort((a, b) => a[0] - b[0]);
  const a0 = await audioNow(page), meta = { fps, frames: 0, ms, a0, events: [] };
  const base = await page.evaluate(() => performance.now());
  for (let f = 0; f < N; f++) {
    const vt = f * step;
    while (k < plan.length && plan[k][0] <= vt) { await page.evaluate(vt => __sync(vt), base + vt); const r = await plan[k][1](page, vt); if (r) meta.events.push({ t: vt, ...r }); k++; }
    await page.evaluate(vt => __sync(vt), base + vt);
    let info = null;
    if (onFrame) { info = await onFrame(page, f, vt); if (info && info.log) meta.events.push({ t: vt, f, ...info.log }); if (info && info.stop) { meta.stopped = f; break; } }
    if (f % every === 0 && (!keep || keep(vt)) && !(info && info.keep === false)) { await page.screenshot({ path: `${out}/f${String(f).padStart(5, '0')}.${type === 'png' ? 'png' : 'jpg'}`, type, ...(type === 'jpeg' ? { quality } : {}), ...(clip ? { clip } : {}) }); n++; }
    await page.clock.runFor(step);
    if (audio) await page.evaluate(s => window.__audioAdvance && __audioAdvance(s), step);
    if (log && f % 120 === 0) console.log(`  frame ${f}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  meta.frames = meta.stopped != null ? meta.stopped : N; meta.kept = n; meta.a1 = await audioNow(page);
  fs.writeFileSync(`${out}/meta.json`, JSON.stringify(meta, null, 1));
  return meta;
}
// After filming: write each audio context's sound for the filmed span to out/audio-<i>.wav (silence-padded so t=0 is frame 0).
export async function dumpAudio(page, out, meta) {
  const files = [];
  for (let i = 0; i < meta.a1.length; i++) {
    const from = meta.a0[i] ? meta.a0[i].t : 0, to = meta.a1[i].t;
    const d = await page.evaluate(([i, a, b]) => __audioDump(i, a, b), [i, from, to]);
    if (!d || !d.n) continue;
    // a context made during the film starts late: pad its front
    const lead = meta.a0[i] ? 0 : Math.max(0, meta.ms / 1000 - to);
    if (lead > 0) d.parts.unshift(Buffer.alloc(Math.round(lead * d.sr) * 4).toString('base64'));
    const file = `${out}/audio-${i}.wav`; writeWav(file, d); files.push(file);
  }
  return files;
}
export async function centerOf(page, sel, nth = 0) {
  const b = await page.locator(sel).nth(nth).boundingBox(); if (!b) throw new Error('no ' + sel);
  return [b.x + b.width / 2, b.y + b.height / 2];
}
// plan entries for a finger press and its release, with the hotspot. jitter: px off the middle, as a thumb lands.
export function tap(t, sel, { hold = 95, dx = 0, dy = 0, nth = 0, note = null } = {}) {
  return [
    [t, async page => { const [x, y] = typeof sel === 'string' ? await centerOf(page, sel, nth) : sel; const xy = [x + dx, y + dy]; page.__tapXY = xy; await page.evaluate(([x, y]) => __tapDown(x, y), xy); await page.mouse.move(...xy); await page.mouse.down(); return { tap: note || (typeof sel === 'string' ? sel : 'xy'), x: xy[0], y: xy[1] }; }],
    [t + hold, async page => { await page.mouse.up(); await page.evaluate(() => __tapUp()); }],
  ];
}
export const rectOf = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }, sel);
