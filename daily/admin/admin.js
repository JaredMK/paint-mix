// Kroma Mix's admin page: reads the play log (Firestore `ev`, admins only), counts it with stats.js, draws it.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, getDocs, limit, orderBy, query, startAfter, where } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
import { mixOf, dayRecipe, paint } from '../game.js';
import { build, events, SENT, TOP, HINT_FROM } from './stats.js';
import { bars, esc, funnel, tips } from './charts.js';
import { cached, keep, forget } from './cache.js';

const main = document.getElementById('main'), who = document.getElementById('who'), DAY = 864e5, LAUNCH = Date.UTC(2026, 11, 30);
// Public identifiers, the same project as Perfect Palette's; firestore.rules is what protects the log.
const app = initializeApp({ apiKey: 'AIzaSyBTfNeh-Gbn3lnnL7bDioIvqQdpjdxhfmg', authDomain: 'the-perfect-palette.firebaseapp.com', projectId: 'the-perfect-palette' });
const auth = getAuth(app), db = getFirestore(app);
tips(document.getElementById('tip'));

const store = (() => { try { return window.localStorage; } catch (e) { return { getItem: () => null, setItem() {} }; } })();
const ui = { days: 30, mine: false, sort: 'k', up: false };
try { Object.assign(ui, JSON.parse(store.getItem('kroma.admin') || '{}')); } catch (e) { /* the defaults */ }
const saveUi = () => { try { store.setItem('kroma.admin', JSON.stringify(ui)); } catch (e) { /* fine */ } };
const MINE = 'paintmix.devx', isMine = () => store.getItem(MINE) === '1';   // daily/log.js reads it: this device is left out

let log = null, note = '', err = '', build_ = '', user = null, at = 0;
fetch('../sw.js', { cache: 'no-store' }).then(r => r.text()).then(t => { build_ = (/const V = (\d+)/.exec(t) || [])[1] || ''; if (log) draw(); }).catch(() => {});

const thisDevice = () => `<label class="chk"><input type="checkbox" data-mine${isMine() ? ' checked' : ''}> Leave this device out of the numbers</label>`;
onAuthStateChanged(auth, async u => {
  user = u;
  if (!u) { who.innerHTML = ''; log = null; main.innerHTML = `<section class="card center"><h2>Sign in</h2><p class="muted">Admins only.</p><p><button class="btn primary" data-a="signin">Sign in with Google</button></p>${thisDevice()}</section>`; return; }
  who.innerHTML = `<span>${esc(u.email || '')}</span><button class="btn small" data-a="signout">Sign out</button>`;
  let ok = false, why = '';
  try { ok = (await getDoc(doc(db, 'admins', u.uid))).exists(); } catch (e) { why = e.message; }
  if (!ok) { main.innerHTML = `<section class="card"><h2>${why ? 'Could not check this account' : 'This account isn’t an admin'}</h2><p class="muted">${esc(why || 'Sign out and use the Google account you use for Perfect Palette’s admin. To add this one, make a document in Firestore’s admins collection with this ID:')}</p>${why ? '' : `<p><code>${esc(u.uid)}</code></p>`}</section>`; return; }
  load();
});

// Batches never change once written, so those already read are kept in this browser and only newer ones are asked for
// (Firestore's free tier is 50,000 reads a day). Two days overlap, for phones whose clock is off.
async function load() {
  note = 'Loading…'; err = ''; draw();
  try {
    const have = await cached(), newest = have.reduce((a, b) => Math.max(a, Math.min(b.c, Date.now())), 0), from = Math.max(LAUNCH, newest - 2 * DAY), fresh = []; let after = null;
    for (;;) {
      const s = await getDocs(query(collection(db, 'ev'), where('c', '>=', from), orderBy('c'), ...(after ? [startAfter(after)] : []), limit(2000)));
      for (const d of s.docs) { const b = d.data(); if (/^daily-/.test(b.v || '')) fresh.push({ id: d.id, d: b.d, c: b.c, v: b.v, x: b.x, e: b.e }); }
      if (s.docs.length < 2000) break; after = s.docs[s.docs.length - 1];
    }
    await keep(fresh);
    const by = new Map(have.map(b => [b.id, b])); for (const b of fresh) by.set(b.id, b);
    log = events([...by.values()]); at = Date.now();
  } catch (e) { err = e.code === 'resource-exhausted' ? 'Firebase’s free daily limit is used up. It resets at midnight Pacific.' : e.message; }
  note = ''; draw();
}

const n0 = v => Math.round(v).toLocaleString(), n1 = v => (v == null ? '–' : (Math.round(v * 10) / 10).toLocaleString()), pc = (a, b) => (b ? `${Math.round(100 * a / b)}%` : '–'), pr = v => (v == null ? '–' : `${Math.round(100 * v)}%`);
const time = ms => (ms == null ? '–' : ms < 6e4 ? `${Math.round(ms / 1e3)} sec` : ms < 36e5 ? `${Math.round(ms / 6e4)} min` : `${(ms / 36e5).toFixed(1)} h`);
const when = t => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const dateOf = (k, o = { month: 'short', day: 'numeric' }) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString('en-US', o); };
const tile = (label, v, sub, tip) => `<div class="tile"${tip ? ` data-tip="${esc(`<b>${label}</b><span>${tip}</span>`)}"` : ''}><span>${label}</span><b>${v}</b><small>${sub || ''}</small></div>`;
const card = (title, body, say) => `<section class="card"><h2>${title}</h2>${say ? `<p class="note">${say}</p>` : ''}${body}</section>`;
const s_ = (n, w) => `${n0(n)} ${w}${Math.round(n) === 1 ? '' : 's'}`;

function draw() {
  const filters = `<div class="filters"><label>Show <select data-f="days">${[[7, 'last 7 days'], [30, 'last 30 days'], [90, 'last 90 days'], [0, 'all time']].map(([v, n]) => `<option value="${v}"${ui.days === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <button class="btn small" data-a="reload"${note ? ' disabled' : ''}>Refresh</button><label class="chk"><input type="checkbox" data-f="mine"${ui.mine ? ' checked' : ''}> Show left-out devices too</label>${thisDevice()}</div>`;
  const foot = `<p class="foot">${at ? `Read ${when(at)} · ` : ''}${build_ ? `Site build daily-${esc(build_)}` : ''}</p>`, bad = err ? `<p class="err">Could not read the play log: ${esc(err)}</p>` : '';
  if (!log) { main.innerHTML = filters + bad + (note ? `<p class="muted">${note}</p>` : ''); return; }
  const M = build(log, { to: Date.now(), days: ui.days, mine: ui.mine });
  main.innerHTML = filters + bad + (M.players ? page(M) : '<section class="card"><p class="muted">Nobody has played in this range yet.</p></section>') + foot;
}

function page(M) {
  const W = Math.max(280, main.clientWidth - parseFloat(getComputedStyle(main).paddingLeft) * 2 - 34), P = M.prev, was = (f, fmt) => (P ? ` · was ${fmt(f(P))}` : '');
  const dl = M.days.map(k => ({ t: dateOf(k, { month: 'numeric', day: 'numeric' }), long: dateOf(k, { weekday: 'short', month: 'short', day: 'numeric' }) })), col = f => M.days.map(k => f(M.day[k]));
  const tl = n => Array.from({ length: n }, (_, i) => ({ t: `${i + 1}${i === n - 1 ? '+' : ''}`, long: `${i + 1}${i === n - 1 ? ' or more' : ''} ${i ? 'tries' : 'try'}` }));
  const rate = (o, name) => `${o.of ? `${o.n} of ${s_(o.of, 'new player')}` : 'not enough days yet'}`;
  const HOW = { shared: 'Sent from the share sheet', link: 'Copied the link', copy: 'Copied as text', cancelled: 'Opened the share sheet, then closed it', failed: 'Didn’t work' };
  const avgNote = M.wholeDays ? 'Different devices each day, averaged over the days in the range. Today is left out until it’s over.' : 'Only today so far.';
  return `<div class="tiles">
    ${tile('Players a day', n1(M.perDay), `${s_(M.players, 'player')} in all${was(x => x.perDay, n1)}`, avgNote)}
    ${tile('New players a day', n1(M.newPerDay), `${n0(M.fresh)} in all${was(x => x.newPerDay, n1)}`, 'First time on this device. Today is left out of the average.')}
    ${tile('Came back the next day', pc(M.d1.n, M.d1.of), rate(M.d1), 'Of new players whose next day is over, those who opened it again that day.')}
    ${tile('Came back within a week', pc(M.d7.n, M.d7.of), rate(M.d7), 'Of players who were new at least a week ago, those who opened it again in the 7 days after.')}
    ${tile('Matched the color', pc(M.won, M.mixed), `of ${s_(M.mixed, 'play')} with a mix${was(x => x.mixed ? x.won / x.mixed : null, pr)}`, 'A play is one person on one day’s color.')}
    ${tile('Tries to match', n1(M.avgTries), `middle player: ${n1(M.medTries)}${was(x => x.avgTries, n1)}`, 'The average over every play that ended in a match.')}
    ${tile('Used a hint', pc(M.hinted, M.mixed), `of ${s_(M.mixed, 'play')} with a mix${was(x => x.mixed ? x.hinted / x.mixed : null, pr)}`)}
    ${tile('Shared after matching', pc(M.sharePlays, M.won), `${s_(M.shares, 'share')}, ${n1(M.sharesPerDay)} a day${was(x => x.won ? x.sharePlays / x.won : null, pr)}`, 'Of plays that ended in a match, those shared or copied. Sheets opened and closed again don’t count.')}
  </div>
  ${card('Players each day', bars(dl, [{ name: 'Returning', cls: 's1', values: col(d => d.players - d.fresh) }, { name: 'New', cls: 's2', values: col(d => d.fresh) }], W, { label: 'Players each day' }))}
  ${card('How far people get', funnel([{ name: 'Opened it', v: M.plays }, { name: 'Made a mix', v: M.mixed, sub: pc(M.mixed, M.plays) + ' of opens' }, { name: 'Matched it', v: M.won, sub: pc(M.won, M.mixed) + ' of mixers' }, { name: 'Shared', v: M.sharePlays, sub: pc(M.sharePlays, M.won) + ' of matches' }]), 'Each person counts once for each day they play.')}
  ${card('Tries it takes to match', bars(tl(TOP), [{ name: 'No hints', cls: 's1', values: M.plain }, { name: 'With hints', cls: 's2', values: M.helped }], W, { head: 'Tries', label: 'Plays by tries to match', room: 26 }), `${s_(M.firstTry, 'first-try match').replace('matchs', 'matches')}. Without hints it takes ${n1(M.avgPlain)} tries on average, with them ${n1(M.avgHelped)}. Middle time from first mix to match: ${time(M.medTime)}.`)}
  ${card('When people give up', M.stuck ? bars(tl(TOP), [{ name: 'Plays not finished', cls: 's1', values: M.quit }], W, { head: 'Tries made', label: 'Unfinished plays by tries made', room: 26 }) : '<p class="muted">No unfinished plays yet.</p>', `Tries made on a color that was never matched${M.stuck ? `: ${s_(M.stuck, 'play')}, stopping after ${n1(M.medQuit)} for the middle player` : ''}. Today’s are left out, since they may still finish. Before January 2 only the first mix and hints were recorded, so older ones read low.`)}
  <section class="card"><h2>Hints</h2><p class="note">They open at try ${HINT_FROM}, then one more every 2 tries.</p><div class="tiles in">
    ${tile('Took one when offered', pc(M.hinted, M.offered), `${n0(M.hinted)} of ${s_(M.offered, 'play')} that got that far`)}
    ${tile('First hint taken at', M.medHintAt == null ? '–' : `try ${n1(M.medHintAt)}`, 'middle player')}
    ${tile('Hints per play', n1(M.avgHints), 'when any are used')}
    ${tile('Matched after a hint', pc(M.hintedWon, M.hinted), `without one: ${pc(M.offeredNoWon, M.offeredNo)}`, 'Both only count plays long enough to be offered a hint.')}
    </div>${M.hinted ? `<h3>How many hints they used</h3>${bars(tl(6).map((l, i) => ({ t: l.t, long: `${l.t} ${i ? 'hints' : 'hint'}` })), [{ name: 'Plays', cls: 's1', values: M.hintN }], W, { head: 'Hints' })}
    <h3>The try they took the first one on</h3>${bars(tl(TOP), [{ name: 'Plays', cls: 's1', values: M.hintAt }], W, { head: 'First hint after', room: 26 })}` : ''}</section>
  <section class="card"><h2>Sharing</h2><div class="tiles in">
    ${tile('Shares', n0(M.shares), `by ${s_(M.sharers, 'player')}`)}
    ${tile('Shared links opened', n0(M.links), M.shares ? `${n1(M.links / M.shares)} per share` : '', 'Visits that came through a shared score’s link. Recorded since January 2. Links in copied text can’t be told apart.')}
    ${tile('New players from shares', n0(M.fromLink), `${pc(M.fromLink, M.fresh)} of new players`, 'First visits that came through a shared score’s link, since January 2.')}
    </div>${bars(dl, [{ name: 'Shares', cls: 's1', values: col(d => d.shares) }], W, { label: 'Shares each day' })}
    <h3>What they did</h3>${table(['', 'Times'], Object.entries(M.how).sort((a, b) => SENT(b[0]) - SENT(a[0]) || b[1] - a[1]).map(([k, v]) => [esc(HOW[k] || k), v]))}</section>
  ${card('Where new players came from', table(['', 'New players', ''], Object.entries(M.sources).sort((a, b) => b[1] - a[1]).map(([k, v]) => [esc(k), v, pc(v, M.fresh)])), 'Recorded since January 2. Texts and most apps don’t say where a tap came from.')}
  ${card('Each day’s color', colors(M), 'Tap a heading to sort, for instance by tries to find the hardest colors.')}
  ${card('Days played in this range', bars(M.daysPlayed.map((_, i, a) => ({ t: `${i + 1}${i === 6 ? '+' : ''}`, long: `${i + 1}${i === 6 ? ' or more days' : i ? ' days' : ' day'}` })), [{ name: 'Players', cls: 's1', values: M.daysPlayed }], W, { head: 'Days' }))}
  ${card('Also tapped', table(['', 'Plays', ''], [['How to play', M.helpPlays, pc(M.helpPlays, M.plays)], ['Your colors calendar', M.calPlays, pc(M.calPlays, M.plays)], ['Perfect Palette link', M.ppPlays, pc(M.ppPlays, M.plays)]]), 'How to play and Perfect Palette are recorded since January 2.')}
  ${card('Players', `<div class="scrollx tall">${table(['Device', 'Last played', 'First played', 'Days', 'Matched', 'Avg tries', 'Hints', 'Shares', 'Came from'], M.devices.slice(0, 200).map(u => [`<code>${esc(u.id.slice(0, 6))}</code>${u.x ? ' <small>left out</small>' : ''}`, when(u.last), when(u.first), u.days, u.won, n1(u.avg), u.hints, u.shares, esc(u.came)]), 'wide')}</div>`, `Anonymous: each row is a phone or browser, not a name.${M.devices.length > 200 ? ' The latest 200.' : ''}`)}`;
}
const table = (head, rows, cls = '') => (rows.length ? `<table class="list ${cls}">${head.some(Boolean) ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '<p class="muted">None yet.</p>');
function colors(M) {
  const C = [['k', 'Color'], ['players', 'Players'], ['rate', 'Matched'], ['avg', 'Avg tries'], ['med', 'Middle'], ['hints', 'Used hints'], ['share', 'Shared'], ['spots', 'Recipe']];
  const v = r => (r[ui.sort] == null ? -1 : r[ui.sort]), rows = [...M.byColor].sort((a, b) => (v(a) < v(b) ? -1 : v(a) > v(b) ? 1 : 0) * (ui.up ? 1 : -1));
  const made = n => Object.entries(dayRecipe(n)).map(([k, q]) => `${q} ${paint(k)[1].toLowerCase()}`).join(', ');
  return `<div class="scrollx"><table class="list wide"><thead><tr>${C.map(([k, n]) => `<th aria-sort="${ui.sort === k ? (ui.up ? 'ascending' : 'descending') : 'none'}"><button data-sort="${k}">${n}${ui.sort === k ? (ui.up ? ' ↑' : ' ↓') : ''}</button></th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><td><i class="sw" style="background:rgb(${mixOf(dayRecipe(r.n)).join()})"></i>${dateOf(r.k)}${r.k === M.today ? ' <small>today</small>' : ''}</td><td>${r.players}</td><td>${pr(r.rate)}</td><td>${n1(r.avg)}</td><td>${n1(r.med)}</td><td>${pr(r.hints)}</td><td>${pr(r.share)}</td><td>${made(r.n)}</td></tr>`).join('')}</tbody></table></div>`;
}

document.addEventListener('click', async e => {
  const t = e.target.closest('[data-a],[data-sort]'); if (!t) return;
  if (t.dataset.sort) { if (ui.sort === t.dataset.sort) ui.up = !ui.up; else { ui.sort = t.dataset.sort; ui.up = false; } saveUi(); draw(); return; }
  if (t.dataset.a === 'signin') { try { await signInWithPopup(auth, new GoogleAuthProvider()); } catch (x) { if (!/popup-closed|cancelled-popup/.test(x.code || '')) main.insertAdjacentHTML('beforeend', `<p class="err">${x.code === 'auth/unauthorized-domain' ? `Firebase doesn’t know ${esc(location.hostname)} yet: add it under Authentication, Settings, Authorized domains.` : esc(x.message)}</p>`); } }
  else if (t.dataset.a === 'signout') { await forget(); signOut(auth); }
  else if (t.dataset.a === 'reload') load();
});
document.addEventListener('change', e => {
  const f = e.target.dataset.f;
  if ('mine' in e.target.dataset) { try { store.setItem(MINE, e.target.checked ? '1' : '0'); } catch (x) { /* blocked */ } return; }
  if (!f) return; ui[f] = f === 'days' ? +e.target.value : e.target.checked; saveUi(); draw();
});
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; if (log && user) draw(); } });
