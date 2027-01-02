// Kroma Mix's numbers, counted from the play log (daily/log.js sends it). Pure: no page, no network, so tests run it.
// A batch: { d device, c sent at, v build, x left out, e: JSON of [[name, at, facts], ...] }. Events: open, start (first mix
// was not a match), hint, left (put away unfinished), done, share, help, cal, pp (Perfect Palette link).
// A "play" is one device on one day's color. Every number on the page is worked out here, once.
import { dayNo, sum, dayRecipe } from '../game.js';

export const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n, 12)); };
const noOf = k => { const [y, m, d] = k.split('-').map(Number); return dayNo(new Date(y, m - 1, d, 12)); };
const mean = a => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
const median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
export const SENT = r => !['cancelled', 'failed'].includes(r);   // a share that went through, as far as the phone says
export const TOP = 15, HINT_FROM = 8;                            // the tries chart's last bar; the try hints open at

export function events(docs) {
  const out = [];
  for (const b of docs) {
    if (!/^daily-/.test(b.v || '')) continue;                   // the main game's own log lives in the same place
    let list; try { list = JSON.parse(b.e); } catch (e) { continue; }
    if (Array.isArray(list)) for (const ev of list) if (Array.isArray(ev) && typeof ev[0] === 'string' && typeof ev[1] === 'number') out.push({ d: b.d, x: !!b.x, v: b.v, n: ev[0], t: ev[1], f: ev[2] && typeof ev[2] === 'object' ? ev[2] : {} });
  }
  return out.sort((a, b) => a.t - b.t);
}

// Each device, and each of its plays, over everything loaded.
function gather(all) {
  const devs = new Map();
  for (const e of all) {
    let u = devs.get(e.d); if (!u) devs.set(e.d, u = { id: e.d, x: false, v: '', first: e.t, last: e.t, isNew: false, via: '', from: '', days: new Map() });
    const k = dayKey(e.t); u.x = e.x; u.v = e.v; u.last = e.t;      // the latest says whether this device is left out
    let p = u.days.get(k); if (!p) u.days.set(k, p = { d: e.d, k, n: null, opens: 0, scoreLink: 0, tries: 0, best: 0, hints: 0, hintAt: [], started: false, done: false, shares: 0, how: {}, help: 0, cal: 0, pp: 0, t0: 0, t1: 0, doneTries: 0 });
    if (typeof e.f.n === 'number') p.n = e.f.n;
    if (typeof e.f.tries === 'number') p.tries = Math.max(p.tries, e.f.tries);
    switch (e.n) {
      case 'open':
        p.opens++; if (e.f.via === 'score') p.scoreLink++;
        if (e.f.nw && !u.isNew) { u.isNew = true; u.first = e.t; u.via = e.f.via || ''; u.from = e.f.from || ''; }
        break;
      case 'start': p.started = true; p.t0 = e.t; p.tries = Math.max(p.tries, 1); break;
      case 'hint': p.hints = Math.max(p.hints + (e.f.h ? 0 : 1), e.f.h || 0); p.hintAt.push(e.f.tries || 0); break;
      case 'left': p.best = Math.max(p.best, e.f.best || 0); p.hints = Math.max(p.hints, e.f.hints || 0); break;
      case 'done': p.started = p.done = true; p.t1 = e.t; p.doneTries = e.f.tries || 1; p.hints = Math.max(p.hints, e.f.hints || 0); break;
      case 'share': { const r = e.f.r || 'shared'; p.how[r] = (p.how[r] || 0) + 1; if (SENT(r)) p.shares++; break; }
      case 'help': p.help++; break;
      case 'cal': p.cal++; break;
      case 'pp': p.pp++; break;
      default: break;
    }
  }
  return [...devs.values()];
}

// opts: { to (ms now), days (a number, or 0 for all), mine (count devices left out too) }
export function build(all, opts) {
  const today = dayKey(opts.to), devs = gather(all).filter(u => opts.mine || !u.x);
  const begun = devs.reduce((a, u) => { const k = dayKey(u.first); return a && a < k ? a : k; }, '') || today;
  const from0 = opts.days ? addDays(today, 1 - opts.days) : begun, from = from0 < begun ? begun : from0;
  const days = []; for (let k = from; k <= today; k = addDays(k, 1)) days.push(k);
  const M = period(devs, days, today);
  // the same number of days just before, to compare with: only when all of them have data
  if (opts.days) { const a = addDays(from, -opts.days); if (from0 >= begun && a >= begun) { const prev = []; for (let k = a; k < from; k = addDays(k, 1)) prev.push(k); M.prev = period(devs, prev, today); } }
  return M;
}

function period(devs, days, today) {
  const has = new Set(days), day = {}; for (const k of days) day[k] = { k, players: 0, fresh: 0, started: 0, done: 0, shares: 0, sharers: 0, hinted: 0, links: 0, fromLink: 0, tries: [] };
  const here = devs.map(u => ({ u, plays: [...u.days.values()].filter(p => has.has(p.k)) })).filter(x => x.plays.length), plays = here.flatMap(x => x.plays);
  for (const p of plays) {
    const d = day[p.k]; d.players++; d.links += p.scoreLink; d.shares += p.shares;
    if (p.started || p.tries) d.started++; if (p.done) { d.done++; d.tries.push(p.doneTries); } if (p.shares) d.sharers++; if (p.hints) d.hinted++;
  }
  const isFresh = u => u.isNew && has.has(dayKey(u.first)), fresh = here.filter(x => isFresh(x.u)).map(x => x.u);
  for (const u of fresh) { const d = day[dayKey(u.first)]; d.fresh++; if (u.via === 'score') d.fromLink++; }
  // Averages a day leave today out: it isn't over.
  const full = days.filter(k => k !== today), use = full.length ? full : days, perDay = f => mean(use.map(k => f(day[k])));

  const mixed = plays.filter(p => p.started || p.tries), won = plays.filter(p => p.done), stuck = mixed.filter(p => !p.done);
  const settled = stuck.filter(p => p.k !== today);                // today's may still be finished
  const hinted = mixed.filter(p => p.hints), offered = mixed.filter(p => p.hints || (p.done ? p.doneTries > HINT_FROM : p.tries >= HINT_FROM)), sharedPlays = won.filter(p => p.shares);
  const bins = n => Array(n).fill(0), bin = (a, v) => { a[Math.min(v, a.length) - 1]++; };
  const plain = bins(TOP), helped = bins(TOP), quit = bins(TOP), hintN = bins(6), hintAt = bins(TOP), how = {};
  for (const p of won) bin(p.hints ? helped : plain, p.doneTries);
  for (const p of settled) bin(quit, Math.max(1, p.tries));
  for (const p of hinted) { bin(hintN, p.hints); if (p.hintAt.length && p.hintAt[0]) bin(hintAt, p.hintAt[0]); }
  for (const p of plays) for (const [r, n] of Object.entries(p.how)) how[r] = (how[r] || 0) + n;

  // Coming back: of the new players whose next day (or 7 days) is over, those who opened it again then.
  const back = (n, hit) => { const pool = fresh.filter(u => addDays(dayKey(u.first), n) < today); return { of: pool.length, n: pool.filter(u => hit(u, dayKey(u.first))).length }; };
  const d1 = back(1, (u, k) => u.days.has(addDays(k, 1))), d7 = back(7, (u, k) => [1, 2, 3, 4, 5, 6, 7].some(i => u.days.has(addDays(k, i))));
  const daysPlayed = bins(Math.min(7, Math.max(1, days.length))); for (const x of here) bin(daysPlayed, x.plays.length);
  const sources = {}; for (const u of fresh) { const s = u.via === 'score' ? 'A shared score' : u.from || 'Typed in, a text, or unknown'; sources[s] = (sources[s] || 0) + 1; }

  const byColor = days.map(k => {
    const d = day[k], g = plays.filter(p => p.k === k), n = noOf(k), st = g.filter(p => (p.started || p.tries)).length, over = g.filter(p => p.done), r = dayRecipe(n);
    return { k, n, spots: sum(r), paints: Object.keys(r).length, players: d.players, mixed: st, done: over.length, rate: st ? over.length / st : null, avg: mean(over.map(p => p.doneTries)), med: median(over.map(p => p.doneTries)), hints: st ? d.hinted / st : null, share: over.length ? d.sharers / over.length : null };
  }).filter(c => c.players);
  const shares = sharedPlays.length ? plays.reduce((a, p) => a + p.shares, 0) : 0, times = won.filter(p => p.t0 && p.t1 > p.t0).map(p => p.t1 - p.t0);
  return {
    days, day, today, players: here.length, fresh: fresh.length, perDay: perDay(d => d.players), newPerDay: perDay(d => d.fresh), sharesPerDay: perDay(d => d.shares), wholeDays: full.length,
    plays: plays.length, mixed: mixed.length, won: won.length, stuck: settled.length,
    avgTries: mean(won.map(p => p.doneTries)), medTries: median(won.map(p => p.doneTries)), firstTry: won.filter(p => p.doneTries === 1).length, medTime: median(times),
    avgPlain: mean(won.filter(p => !p.hints).map(p => p.doneTries)), avgHelped: mean(won.filter(p => p.hints).map(p => p.doneTries)),
    hinted: hinted.length, offered: offered.length, hintedWon: hinted.filter(p => p.done).length, avgHints: mean(hinted.map(p => p.hints)), medHintAt: median(hinted.filter(p => p.hintAt[0]).map(p => p.hintAt[0])),
    offeredNo: offered.length - hinted.length, offeredNoWon: offered.filter(p => !p.hints && p.done).length,
    shares, sharePlays: sharedPlays.length, sharers: new Set(plays.filter(p => p.shares).map(p => p.d)).size, how, links: plays.reduce((a, p) => a + p.scoreLink, 0), fromLink: fresh.filter(u => u.via === 'score').length,
    helpPlays: plays.filter(p => p.help).length, calPlays: plays.filter(p => p.cal).length, ppPlays: plays.filter(p => p.pp).length,
    medQuit: median(settled.map(p => Math.max(1, p.tries))), d1, d7, daysPlayed, sources, plain, helped, quit, hintN, hintAt, byColor,
    devices: here.map(({ u, plays: g }) => { const w = g.filter(p => p.done); return { id: u.id, x: u.x, v: u.v, first: u.first, last: u.last, days: g.length, mixed: g.filter(p => p.started || p.tries).length, won: w.length, avg: mean(w.map(p => p.doneTries)), hints: g.reduce((a, p) => a + p.hints, 0), shares: g.reduce((a, p) => a + p.shares, 0), came: u.isNew ? (u.via === 'score' ? 'shared score' : u.from) : '' }; }).sort((a, b) => b.last - a.last),
  };
}
