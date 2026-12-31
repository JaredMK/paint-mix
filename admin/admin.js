// Perfect Palette's admin site (admin.html). Google sign-in; the account must be listed in Firestore's admins collection
// (firestore.rules checks it on every read of the play log and every change to the switches, not only this page).
// Tabs: the beta's numbers (counted by admin/stats.js from the play log src/remote.js sends) and the game's switches.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, setDoc, where } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
import { FIREBASE } from '../src/firebase-config.js';
import { EXHIBITS_ALL } from '../src/exhibits.js';
import { DEFAULTS } from '../src/remote.js';
import { DAY, build, dayKey, events } from './stats.js';
import { bars, share, tips } from './charts.js';

const main = document.getElementById('main'), who = document.getElementById('who');
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = v => Math.round(v).toLocaleString();
const mins = s => (s >= 3600 ? `${(s / 3600).toFixed(1)} h` : `${Math.round(s / 60)} min`);
const when = t => (t ? new Date(t).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '–');
const PT_NAME = {}, EX_NAME = {};
for (const x of EXHIBITS_ALL) { EX_NAME[x.id] = x.name; for (const p of x.paintings) PT_NAME[p.id] = p.name; }
tips(document.getElementById('tip'));

const TABS = [['overview', 'Overview'], ['play', 'Play'], ['paintings', 'Paintings'], ['museum', 'Museum'], ['sharing', 'Sharing'], ['players', 'Players'], ['switches', 'Switches']];
const ui = Object.assign({ tab: 'overview', days: 30, platform: 'all', mine: false }, (() => { try { return JSON.parse(localStorage.getItem('pp.admin') || '{}'); } catch (e) { return {}; } })());
const keepUi = () => { try { localStorage.setItem('pp.admin', JSON.stringify({ tab: ui.tab, days: ui.days, platform: ui.platform, mine: ui.mine })); } catch (e) { /* fine */ } };
if (location.hash.slice(1) && TABS.some(t => t[0] === location.hash.slice(1))) ui.tab = location.hash.slice(1);

if (!FIREBASE.projectId || !FIREBASE.apiKey) {
  main.innerHTML = `<section class="card"><h2>Not connected yet</h2><p>Fill in <code>src/firebase-config.js</code> with the Firebase project's web config, then reload. The steps are in <code>docs/admin.md</code>.</p></section>`;
  throw new Error('no firebase config');
}
const app = initializeApp({ apiKey: FIREBASE.apiKey, authDomain: FIREBASE.authDomain || `${FIREBASE.projectId}.firebaseapp.com`, projectId: FIREBASE.projectId });
const auth = getAuth(app), db = getFirestore(app);

let log = null, logFrom = 0, cfg = null, cfgSaved = null, busy = '';

onAuthStateChanged(auth, async user => {
  if (!user) {
    who.innerHTML = '';
    main.innerHTML = `<section class="card center"><h2>Sign in</h2><p class="muted">Admins only.</p><button class="btn primary" data-a="signin">Sign in with Google</button></section>`;
    return;
  }
  who.innerHTML = `<span>${esc(user.email || '')}</span><button class="btn small" data-a="signout">Sign out</button>`;
  let ok = false;
  try { ok = (await getDoc(doc(db, 'admins', user.uid))).exists(); } catch (e) { ok = false; }
  if (!ok) {
    main.innerHTML = `<section class="card"><h2>This account isn’t an admin</h2><p>To make it one, in the Firebase console open Firestore, create a collection <code>admins</code> and add a document whose ID is:</p><p><code class="big">${esc(user.uid)}</code></p><p class="muted">Any field will do (for example <code>name: "Jared"</code>). Then reload this page.</p></section>`;
    return;
  }
  draw();
});

async function loadLog(force) {
  const from = Date.now() - (ui.days + 1) * DAY - 3 * DAY;   // events can arrive up to a few days late (sent once online)
  if (log && !force && from >= logFrom) return;
  busy = 'Loading the play log…'; draw();
  const snap = await getDocs(query(collection(db, 'ev'), where('c', '>=', from), orderBy('c')));
  log = events(snap.docs.map(d => d.data())); logFrom = from; busy = '';
}
async function loadCfg() {
  const s = await getDoc(doc(db, 'config', 'live'));
  const c = Object.assign({}, DEFAULTS, s.exists() ? s.data() : {});
  cfg = { twoStep: c.twoStep !== false, debugRow: c.debugRow !== false, live: c.live !== false, offEx: new Set(c.offEx || []), offPt: new Set(c.offPt || []), at: c.at && c.at.toDate ? c.at.toDate().getTime() : 0 };
  const first = EXHIBITS_ALL.find(x => x.first);
  cfg.offEx.delete(first.id);
  first.paintings.forEach(p => cfg.offPt.delete(p.id));
  cfgSaved = JSON.stringify(cfgOut());
}
// `live` is written only when off (on is the game's default), so the other switches save under rules from before it too.
const cfgOut = () => Object.assign({ twoStep: cfg.twoStep, debugRow: cfg.debugRow, offEx: [...cfg.offEx].sort(), offPt: [...cfg.offPt].sort() }, cfg.live ? {} : { live: false });

async function draw() {
  const tabs = `<nav class="tabs">${TABS.map(([k, n]) => `<button class="${ui.tab === k ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</nav>`;
  if (ui.tab === 'switches') {
    if (!cfg) { main.innerHTML = tabs + '<p class="muted">Loading the switches…</p>'; try { await loadCfg(); } catch (e) { main.innerHTML = tabs + `<p class="err">Could not read the switches: ${esc(e.message)}</p>`; return; } }
    main.innerHTML = tabs + switchesHtml(); return;
  }
  const filters = `<div class="filters">
    <label>Range <select data-f="days">${[7, 14, 30, 90].map(d => `<option value="${d}"${ui.days === d ? ' selected' : ''}>Last ${d} days</option>`).join('')}</select></label>
    <label>Platform <select data-f="platform">${[['all', 'All'], ['web', 'Web'], ['ios', 'iPhone app'], ['daily', 'Today’s Color']].map(([v, n]) => `<option value="${v}"${ui.platform === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="chk"><input type="checkbox" data-f="mine"${ui.mine ? ' checked' : ''}> Include my test phones</label>
    <button class="btn small" data-a="reload">Refresh</button></div>`;
  if (busy || !log) { main.innerHTML = tabs + filters + `<p class="muted">${esc(busy || 'Loading…')}</p>`; if (!log && !busy) { try { await loadLog(); } catch (e) { busy = ''; main.innerHTML = tabs + filters + `<p class="err">Could not read the play log: ${esc(e.message)}</p>`; return; } draw(); } return; }
  const M = build(log, { to: Date.now(), days: ui.days, mine: ui.mine, platform: ui.platform });
  const body = { overview: ui.platform === 'daily' ? dailySite : overview, play, paintings, museum, sharing, players }[ui.tab](M);
  main.innerHTML = tabs + filters + (M.players ? body : `<section class="card"><p class="muted">No play in this range yet${ui.mine ? '' : ' (test phones left out)'}.</p></section>`);
}

const tile = (label, value, sub = '', tip = '') => `<div class="tile"${tip ? ` title="${esc(tip)}"` : ''}><span>${esc(label)}</span><b>${value}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
const card = (title, inner, note = '') => `<section class="card"><h2>${esc(title)}</h2>${note ? `<p class="note">${note}</p>` : ''}${inner}</section>`;
const col = (M, f) => M.days.map(k => f(M.day[k]));
const AREA = [['endless', 'Endless', 's1'], ['paintings', 'Paintings', 's2'], ['museum', 'Museum', 's3'], ['other', 'Home & other', 's4']];
const MIX = [['e', 'Endless', 's1'], ['p', 'Paintings', 's2'], ['w', 'Warm-ups', 's3']];
const pctOf = ([a, b]) => (b ? `${Math.round((100 * a) / b)}%` : '–');

function overview(M) {
  return `<div class="tiles">
      ${tile('Players', num(M.players), `${num(M.fresh)} new`, 'Devices that opened the game in the range')}
      ${tile('Sessions', num(M.sessions), `${(M.sessions / M.players).toFixed(1)} per player`, 'An open, or a return after 10+ minutes away')}
      ${tile('Time per player a day', `${M.minsPerPlayerDay.toFixed(1)} min`, `${mins(M.secs)} in all`, 'Minutes on screen, averaged over the days each player played')}
      ${tile('Mixes', num(M.mixes), `${(M.mixes / M.players).toFixed(0)} per player`)}
      ${tile('Came back next day', pctOf(M.ret.d1), `${M.ret.d1[1]} new players counted`, 'Of players first seen in the range (whose next day has come), seen again the next day')}
      ${tile('Came back within a week', pctOf(M.ret.d7), `${M.ret.d7[1]} counted`, 'Of players first seen at least 7 days ago in the range')}
      ${tile('Shared', `${M.sharerPct}%`, `${num(M.shares)} share taps`, 'Players who tapped Share at least once')}
      ${tile('Visited the museum', `${M.hallPct}%`, `${num(M.hallVisits)} visits`)}
    </div>
    ${card('Players a day', bars(M.days, [{ name: 'Returning', cls: 's1', values: col(M, d => d.players.size - d.fresh) }, { name: 'New', cls: 's2', values: col(M, d => Math.min(d.fresh, d.players.size)) }], { label: 'Players' }))}
    ${card('Where the time goes', share(AREA.map(([k, n, c]) => ({ name: n, cls: c, v: M.areaTot[k] })), mins))}`;
}
// Today’s Color (daily/), the daily's own site.
function dailySite(M) {
  const keys = new Set(M.days), ev = log.filter(e => /^daily-/.test(e.v) && (ui.mine || !e.x) && keys.has(dayKey(e.t)));
  const who = n => new Set(ev.filter(e => e.n === n).map(e => e.d)).size, done = ev.filter(e => e.n === 'done'), shares = ev.filter(e => e.n === 'share' && !['cancelled', 'failed'].includes(e.f.r));
  const sharers = new Set(shares.map(e => e.d)).size, tries = done.length ? (done.reduce((a, e) => a + (e.f.tries || 0), 0) / done.length).toFixed(1) : '–', per = n => pctOf([who(n), M.players]);
  return `<div class="tiles">
      ${tile('Players', num(M.players), `${num(M.fresh)} new`, 'Devices that opened Today’s Color in the range')}
      ${tile('Mixed at least once', per('start'), `${num(who('start'))} players`)}
      ${tile('Matched a color', per('done'), `${num(done.length)} colors matched`)}
      ${tile('Average tries', tries)}
      ${tile('Shared', pctOf([sharers, who('done')]), `${num(shares.length)} shares`, 'Of players who matched a color')}
      ${tile('Came back next day', pctOf(M.ret.d1), `${M.ret.d1[1]} new players counted`)}
    </div>
    ${card('Players a day', bars(M.days, [{ name: 'Returning', cls: 's1', values: col(M, d => d.players.size - d.fresh) }, { name: 'New', cls: 's2', values: col(M, d => Math.min(d.fresh, d.players.size)) }], { label: 'Players' }))}`;
}
function play(M) {
  const lv = Object.keys(M.levels).map(Number).sort((a, b) => a - b);
  return `${card('Minutes on screen a day', bars(M.days, AREA.map(([k, n, c]) => ({ name: n, cls: c, values: col(M, d => d.secs[k] / 60) })), { fmt: v => (v < 10 ? v.toFixed(1).replace(/\.0$/, '') : num(v)) }))}
    ${card('Mixes a day', bars(M.days, MIX.map(([k, n, c]) => ({ name: n, cls: c, values: col(M, d => d.mix[k]) }))))}
    <div class="tiles">
      ${tile('Endless mixes', num(M.mixE), `avg match ${Math.round(M.mixAvg.e)}%`)}
      ${tile('Painting mixes', num(M.mixP), `avg match ${Math.round(M.mixAvg.p)}%`)}
      ${tile('Warm-up mixes', num(M.mixW), M.mixW ? `avg match ${Math.round(M.mixAvg.w)}%` : '')}
      ${tile('Mixed in two steps', `${M.twoShare}%`, 'of mixes')}
    </div>
    ${card('Players by level', lv.length ? `<table class="list"><thead><tr><th>Level</th><th>Players</th><th></th></tr></thead><tbody>${lv.map(l => `<tr><td>${l}</td><td>${M.levels[l]}</td><td class="barcell"><i class="s1" style="width:${(100 * M.levels[l]) / Math.max(...Object.values(M.levels))}%"></i></td></tr>`).join('')}</tbody></table>` : '<p class="muted">No levels yet.</p>', 'Each player’s highest level seen in the range.')}
    ${card('Builds', `<table class="list"><thead><tr><th>Platform · build</th><th>Players</th></tr></thead><tbody>${Object.entries(M.builds).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('')}</tbody></table>`)}`;
}
function paintings(M) {
  const by = {}; for (const q of M.paintings) (by[q.ex] || (by[q.ex] = [])).push(q);
  const rows = EXHIBITS_ALL.map(x => {
    const qs = (by[x.id] || []).sort((a, b) => b.opened - a.opened), bought = M.exBuys[x.id] || 0;
    const sum = k => qs.reduce((s, q) => s + q[k], 0);
    const head = `<tr class="exrow"><td>${esc(x.name)}${x.first ? '' : ` <small>${bought} bought</small>`}</td><td>${qs.length ? Math.max(...qs.map(q => q.opened)) : 0}</td><td>${sum('finishes')}</td><td></td><td>${sum('mixes')}</td><td>${sum('shares')}</td></tr>`;
    return head + qs.map(q => `<tr><td class="ind">${esc(PT_NAME[q.id] || q.id)}</td><td>${q.opened}</td><td>${q.finishes}${q.finished !== q.finishes ? ` <small>by ${q.finished}</small>` : ''}</td><td>${q.score == null ? '–' : q.score + '%'}</td><td>${q.mixes}</td><td>${q.shares}</td></tr>`).join('');
  }).join('');
  return card('Paintings', `<table class="list"><thead><tr><th>Exhibit · painting</th><th>Players</th><th>Finished</th><th>Avg score</th><th>Mixes</th><th>Shares</th></tr></thead><tbody>${rows}</tbody></table>`,
    'Players: who started it (an exhibit’s row: its busiest painting). Finished: times finished, and by how many players. Avg score: the finished paintings’ average match.');
}
function museum(M) {
  return `<div class="tiles">
      ${tile('Visited the museum', `${M.hallPct}%`, `${M.hallers} of ${M.players} players`)}
      ${tile('Museum visits', num(M.hallVisits), M.hallers ? `${(M.hallVisits / M.hallers).toFixed(1)} per visitor` : '')}
      ${tile('Time in the museum', mins(M.areaTot.museum), M.secs ? `${Math.round((100 * M.areaTot.museum) / M.secs)}% of all time` : '')}
      ${tile('Decorations bought', num(M.deco.n), `${M.decoBy} players · ${num(M.deco.drops)} drops`)}
    </div>
    ${card('Museum visitors a day', bars(M.days, [{ name: 'Players in the museum', cls: 's3', values: col(M, d => d.hall.size) }]))}
    ${card('Minutes in the museum a day', bars(M.days, [{ name: 'Museum', cls: 's3', values: col(M, d => d.secs.museum / 60) }], { fmt: v => (v < 10 ? v.toFixed(1).replace(/\.0$/, '') : num(v)) }))}`;
}
function sharing(M) {
  const top = M.paintings.filter(q => q.shares).sort((a, b) => b.shares - a.shares).slice(0, 15);
  const FROM = { done: 'Finished painting', hall: 'Museum', museum: 'Museum visit link', '?': 'Other' }, RES = { ok: 'Shared', shared: 'Shared', copy: 'Copied the link', cancelled: 'Cancelled', saved: 'Saved the picture', again: 'Asked to tap again', failed: 'Failed' };
  return `<div class="tiles">
      ${tile('Share taps', num(M.shares))}
      ${tile('Players who shared', `${M.sharerPct}%`, `${M.sharers} of ${M.players}`)}
    </div>
    ${card('Share taps a day', bars(M.days, [{ name: 'Share taps', cls: 's2', values: col(M, d => d.shares) }]), 'A tap on Share. Whether the picture was then sent is up to the phone’s share sheet, which doesn’t say. Installs from a share need a real share link (after the App Store release).')}
    ${card('Where from', `<table class="list"><tbody>${Object.entries(M.shareFrom).map(([k, n]) => `<tr><td>${esc(FROM[k] || k)}</td><td>${n}</td></tr>`).join('') || '<tr><td class="muted">None yet</td></tr>'}</tbody></table>
      <table class="list"><thead><tr><th>What happened</th><th></th></tr></thead><tbody>${Object.entries(M.shareRes).map(([k, n]) => `<tr><td>${esc(RES[k] || k)}</td><td>${n}</td></tr>`).join('')}</tbody></table>`)}
    ${card('Most shared paintings', top.length ? `<table class="list"><tbody>${top.map(q => `<tr><td>${esc(PT_NAME[q.id] || q.id)} <small>${esc(EX_NAME[q.ex] || '')}</small></td><td>${q.shares}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">None yet.</p>')}`;
}
function players(M) {
  return card('Players', `<div class="scrollx"><table class="list small"><thead><tr><th>Phone</th><th>Platform</th><th>First seen</th><th>Last seen</th><th>Days</th><th>Sessions</th><th>Time</th><th>Level</th><th>Endless mixes</th><th>Painting mixes</th><th>Finished</th><th>Museum</th><th>Shares</th><th>Drops</th></tr></thead><tbody>
    ${M.devices.map(u => `<tr><td><code>${esc(u.id.slice(0, 8))}</code>${u.x ? ' <small>test</small>' : ''}</td><td>${esc(u.p)} <small>${esc(u.v)}</small></td><td>${when(u.first)}</td><td>${when(u.last)}</td><td>${u.days}</td><td>${u.sessions}</td><td>${u.mins} min</td><td>${u.lv || '–'}</td><td>${u.mixE}</td><td>${u.mixP}</td><td>${u.done}</td><td>${u.hall}</td><td>${u.shares}</td><td>${u.drops}</td></tr>`).join('')}
    </tbody></table></div>`, 'Each row is a phone (an anonymous random ID; the game has no names or accounts). A phone’s ID shows in its Debug tools, where it can also be marked as a test phone.');
}

// ── Switches ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const sw = (on, attrs, label, sub = '') => `<button class="sw${on ? ' on' : ''}" role="switch" aria-checked="${on}" ${attrs}><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span><i>${on ? 'On' : 'Off'}</i></button>`;
function switchesHtml() {
  const dirty = JSON.stringify(cfgOut()) !== cfgSaved;
  const ex = EXHIBITS_ALL.map(x => {
    const on = x.first || !cfg.offEx.has(x.id), offN = x.paintings.filter(p => cfg.offPt.has(p.id)).length;
    return `<details class="ex${on ? '' : ' off'}"><summary>${x.first ? `<span class="exname"><b>${esc(x.name)}</b><small>Always released</small></span>` : sw(on, `data-ex="${x.id}"`, esc(x.name), `${x.paintings.length - offN} of ${x.paintings.length} paintings released`)}</summary>
      <div class="pts">${x.paintings.map(p => x.first ? `<span class="exname">${esc(p.name)}</span>` : sw(!cfg.offPt.has(p.id), `data-pt="${p.id}"`, esc(p.name), esc([p.by, p.year].filter(Boolean).join(', ')))).join('')}</div></details>`;
  }).join('');
  return `<div class="savebar${dirty ? ' dirty' : ''}"><span>${dirty ? 'Unsaved changes' : cfg.at ? `Saved ${when(cfg.at)}` : 'Not saved yet: the game uses its built-in defaults'}</span><button class="btn small" data-a="cfgundo"${dirty ? '' : ' disabled'}>Undo</button><button class="btn primary small" data-a="cfgsave"${dirty ? '' : ' disabled'}>Save</button></div>
    ${card('Game', sw(cfg.twoStep, 'data-k="twoStep"', 'Two-step mix', 'Off: one Mix scores at once, for everyone') + sw(cfg.debugRow, 'data-k="debugRow"', 'Debug tools row in Settings', 'Off: hidden from Settings. The hidden gestures still open it on your phone'))}
    ${card('iPhone app', sw(cfg.live, 'data-k="live"', 'Live updates', 'On: the app takes the website’s newest game by itself. Off: apps stay on the game they have now'))}
    ${card('Exhibits and paintings', ex, 'Turn off an exhibit or a painting to hide it from players. Their progress is kept and comes back when it’s turned on again. Tap an exhibit’s arrow to see its paintings.')}
    <p class="note">Players get the change the next time they open the game with a connection. The two switches above apply at once then; exhibits and paintings from the launch after that.</p>`;
}

document.addEventListener('click', async e => {
  const t = e.target.closest('[data-tab],[data-a],[data-k],[data-ex],[data-pt]'); if (!t) return;
  if (t.dataset.tab) { ui.tab = t.dataset.tab; history.replaceState(null, '', '#' + ui.tab); keepUi(); draw(); return; }
  if (t.dataset.ex || t.dataset.pt || t.dataset.k) e.preventDefault();   // a switch in a summary: don't open/close the exhibit
  const a = t.dataset.a;
  if (a === 'signin') { try { await signInWithPopup(auth, new GoogleAuthProvider()); } catch (err) { alertErr(err); } return; }
  if (a === 'signout') { signOut(auth); log = cfg = null; return; }
  if (a === 'reload') { try { await loadLog(true); } catch (err) { busy = ''; alertErr(err); } draw(); return; }
  if (t.dataset.k) { cfg[t.dataset.k] = !cfg[t.dataset.k]; draw(); return; }
  if (t.dataset.ex) { const s = cfg.offEx; s.has(t.dataset.ex) ? s.delete(t.dataset.ex) : s.add(t.dataset.ex); draw(); return; }
  if (t.dataset.pt) { const s = cfg.offPt; s.has(t.dataset.pt) ? s.delete(t.dataset.pt) : s.add(t.dataset.pt); draw(); return; }
  if (a === 'cfgundo') { cfg = null; draw(); return; }
  if (a === 'cfgsave') {
    try { await setDoc(doc(db, 'config', 'live'), Object.assign(cfgOut(), { at: serverTimestamp() })); cfg = null; await loadCfg(); draw(); }
    catch (err) { alertErr(err); }
  }
});
document.addEventListener('change', e => {
  const f = e.target.dataset && e.target.dataset.f; if (!f) return;
  ui[f] = f === 'days' ? +e.target.value : f === 'mine' ? e.target.checked : e.target.value; keepUi(); draw();
});
function alertErr(err) { const p = document.createElement('p'); p.className = 'err toastish'; p.textContent = `Something went wrong: ${err && err.message ? err.message : err}`; document.body.appendChild(p); setTimeout(() => p.remove(), 6000); }
