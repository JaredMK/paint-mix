// The admin site's numbers, counted from the play log's batches (src/remote.js sends them). Pure: no page, no network.
// A batch: { d device, c sent at (ms), v build, p platform, x test phone, e: JSON of [[name, at ms, facts?], ...] }.
// Every number on the page comes from here, so one definition each.

export const DAY = 864e5;
export const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const AREAS = ['endless', 'paintings', 'museum', 'other'];   // time on screen; home, settings, shop go to other

// Unpacks the batches into one list of events: { d, p, v, x, n name, t, f facts }, oldest first.
export function events(docs) {
  const out = [];
  for (const b of docs) {
    let list; try { list = JSON.parse(b.e || '[]'); } catch (e) { continue; }
    if (!Array.isArray(list)) continue;
    for (const ev of list) if (Array.isArray(ev) && typeof ev[0] === 'string' && typeof ev[1] === 'number') out.push({ d: b.d, p: b.p || 'web', v: b.v || '', x: !!b.x, n: ev[0], t: ev[1], f: ev[2] && typeof ev[2] === 'object' ? ev[2] : {} });
  }
  return out.sort((a, b) => a.t - b.t);
}

// The days of a range, oldest first (to: the end, inclusive; days: how many).
export function daysOf(to, days) { const out = []; const end = new Date(to); end.setHours(12, 0, 0, 0); for (let i = days - 1; i >= 0; i--) out.push(dayKey(end.getTime() - i * DAY)); return out; }

const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const avg = a => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

// Everything the page shows for one range. opts: { to (ms), days, mine (include test phones), platform ('all'|'web'|'ios'|'daily') }.
// Today's Color (daily/) logs here too, as builds 'daily-N': only the 'daily' platform shows it, and nothing else counts it.
export function build(all, opts) {
  const days = daysOf(opts.to, opts.days), first = days[0], last = days[days.length - 1];
  const own = e => /^daily-/.test(e.v);
  const keep = all.filter(e => own(e) === (opts.platform === 'daily') && (opts.mine || !e.x) && (!opts.platform || opts.platform === 'all' || opts.platform === 'daily' || e.p === opts.platform));
  // A device's first sight is over everything we have (not just the range), so "new" means new.
  const firstSeen = {};
  for (const e of keep) { if (!(e.d in firstSeen) || e.t < firstSeen[e.d]) firstSeen[e.d] = e.t; if (e.n === 'open' && e.f.nw) firstSeen[e.d] = Math.min(firstSeen[e.d], e.t); }
  const ev = keep.filter(e => { const k = dayKey(e.t); return k >= first && k <= last; });

  const day = {}; for (const k of days) day[k] = { players: new Set(), fresh: 0, sessions: 0, secs: { endless: 0, paintings: 0, museum: 0, other: 0 }, mix: { e: 0, p: 0, w: 0 }, shares: 0, hall: new Set(), done: 0 };
  const dev = {};   // per device in range
  const D = id => dev[id] || (dev[id] = { id, p: '', v: '', first: firstSeen[id], last: 0, days: new Set(), sessions: 0, secs: 0, area: { endless: 0, paintings: 0, museum: 0, other: 0 }, mixes: 0, mixE: 0, mixP: 0, done: 0, shares: 0, hall: 0, deco: 0, buys: 0, lv: 0, drops: 0, x: false });
  const pt = {}, P = id => pt[id] || (pt[id] = { id, ex: '', opened: new Set(), finished: new Set(), finishes: 0, scores: [], mixes: 0, mixPct: [], shares: 0 });
  const exBuys = {}, shareFrom = {}, shareRes = {}, decoBy = new Set(), decoN = { n: 0, drops: 0 }, levels = {};
  let mixes = 0, twoMixes = 0, mixPct = { e: [], p: [], w: [] };
  for (const e of ev) {
    const k = dayKey(e.t), dd = day[k], u = D(e.d);
    u.p = e.p; u.v = e.v; u.x = u.x || e.x; u.last = Math.max(u.last, e.t); u.days.add(k);
    dd.players.add(e.d);
    switch (e.n) {
      case 'open':
        dd.sessions++; u.sessions++;
        if (e.f.nw) dd.fresh++;
        if (typeof e.f.lv === 'number') u.lv = Math.max(u.lv, e.f.lv);
        if (typeof e.f.drops === 'number') u.drops = e.f.drops;
        break;
      case 't':
        for (const [a, s] of Object.entries(e.f)) { if (typeof s !== 'number') continue; const area = AREAS.includes(a) ? a : 'other'; dd.secs[area] += s; u.secs += s; u.area[area] += s; }
        break;
      case 'mix': {
        const m = e.f.m === 'p' ? 'p' : e.f.m === 'w' ? 'w' : 'e';
        dd.mix[m]++; mixes++; u.mixes++; if (m === 'e') u.mixE++; if (m === 'p') u.mixP++;
        if (e.f.two) twoMixes++;
        if (typeof e.f.pct === 'number') mixPct[m].push(e.f.pct);
        if (m === 'p' && e.f.id) { const q = P(e.f.id); q.ex = e.f.ex || q.ex; q.mixes++; if (typeof e.f.pct === 'number') q.mixPct.push(e.f.pct); q.opened.add(e.d); }
        break;
      }
      case 'popen': if (e.f.id) { const q = P(e.f.id); q.ex = e.f.ex || q.ex; q.opened.add(e.d); } break;
      case 'pdone': if (e.f.id) { const q = P(e.f.id); q.ex = e.f.ex || q.ex; q.finished.add(e.d); q.finishes++; if (typeof e.f.avg === 'number') q.scores.push(e.f.avg); dd.done++; u.done++; } break;
      case 'lvl': if (typeof e.f.lv === 'number') u.lv = Math.max(u.lv, e.f.lv); break;
      case 'buy': if (e.f.id) inc(exBuys, e.f.id); u.buys++; break;
      case 'deco': decoBy.add(e.d); decoN.n++; decoN.drops += typeof e.f.cost === 'number' ? e.f.cost : 0; u.deco++; break;
      case 'go': if (e.f.s === 'hall') { dd.hall.add(e.d); u.hall++; } break;
      case 'share': dd.shares++; u.shares++; inc(shareFrom, e.f.from || '?'); inc(shareRes, e.f.r || 'ok'); if (e.f.id) P(e.f.id).shares++; break;
      default: break;
    }
  }
  const devs = Object.values(dev);
  for (const u of devs) if (u.lv) inc(levels, u.lv);
  const players = devs.length, fresh = devs.filter(u => u.first >= new Date(first + 'T00:00:00').getTime()).length;
  const secs = devs.reduce((s, u) => s + u.secs, 0), playerDays = devs.reduce((s, u) => s + u.days.size, 0);
  const areaTot = { endless: 0, paintings: 0, museum: 0, other: 0 }; for (const u of devs) for (const a of AREAS) areaTot[a] += u.area[a];

  // Coming back: of the devices first seen on a day of the range (with its next day / week also in the data so far),
  // the share seen again on the next day (D1) and within 7 days (D7).
  const seenDays = {}; for (const e of keep) (seenDays[e.d] || (seenDays[e.d] = new Set())).add(dayKey(e.t));
  const today = dayKey(opts.to), ret = { d1: [0, 0], d7: [0, 0] };
  for (const [id, t0] of Object.entries(firstSeen)) {
    const k0 = dayKey(t0); if (k0 < first || k0 > last) continue;
    const s = seenDays[id] || new Set(), at = i => dayKey(t0 + i * DAY);
    if (at(1) <= today) { ret.d1[1]++; if (s.has(at(1))) ret.d1[0]++; }
    if (at(7) <= today) { ret.d7[1]++; let back = false; for (let i = 1; i <= 7; i++) if (s.has(at(i))) back = true; if (back) ret.d7[0]++; }
  }

  const sharers = devs.filter(u => u.shares).length, hallers = devs.filter(u => u.hall).length;
  const builds = {}; for (const u of devs) { const key = `${u.p} · ${u.v || '?'}`; inc(builds, key); }
  return {
    days, day, players, fresh, sessions: devs.reduce((s, u) => s + u.sessions, 0), secs,
    minsPerPlayerDay: playerDays ? secs / 60 / playerDays : 0,
    mixes, mixE: devs.reduce((s, u) => s + u.mixE, 0), mixP: devs.reduce((s, u) => s + u.mixP, 0), mixW: Object.values(day).reduce((s, d) => s + d.mix.w, 0),
    twoShare: pct(twoMixes, mixes), mixAvg: { e: avg(mixPct.e), p: avg(mixPct.p), w: avg(mixPct.w) },
    areaTot, ret, levels,
    shares: devs.reduce((s, u) => s + u.shares, 0), sharers, sharerPct: pct(sharers, players), shareFrom, shareRes,
    hallers, hallPct: pct(hallers, players), hallVisits: devs.reduce((s, u) => s + u.hall, 0), deco: decoN, decoBy: decoBy.size,
    paintings: Object.values(pt).map(q => ({ id: q.id, ex: q.ex, opened: q.opened.size, finished: q.finished.size, finishes: q.finishes, score: q.scores.length ? Math.round(avg(q.scores)) : null, mixes: q.mixes, mixPct: q.mixPct.length ? Math.round(avg(q.mixPct)) : null, shares: q.shares })),
    exBuys, builds,
    devices: devs.map(u => ({ id: u.id, p: u.p, v: u.v, x: u.x, first: u.first, last: u.last, days: u.days.size, sessions: u.sessions, mins: Math.round(u.secs / 60), mixes: u.mixes, mixE: u.mixE, mixP: u.mixP, done: u.done, shares: u.shares, hall: u.hall, deco: u.deco, buys: u.buys, lv: u.lv, drops: u.drops })).sort((a, b) => b.last - a.last),
  };
}
