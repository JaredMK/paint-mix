// node tools/test-daily-admin.mjs — Kroma Mix's stats page (daily/admin/): the counts on a small log worked out by hand,
// the events the game really sends, and the page drawn with Firebase stood in for. SHOTS=dir keeps pictures.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
process.env.TZ = 'America/New_York';
const { build, events } = await import('../daily/admin/stats.js'), G = await import('../daily/game.js');
const at = (d, h = 12, m = 0) => new Date(2027, 0, d, h, m).getTime(), N = d => G.dayNo(new Date(2027, 0, d, 12));
const B = (d, list, x = false, v = 'daily-21') => ({ d, c: list[list.length - 1][1], v, p: 'web', x, n: list.length, e: JSON.stringify(list) });

// Jan 1: a and b are new. a matches in 4 with no hint, shares, closes a second sheet. b makes 10 tries, one hint, gives up.
// Jan 2: a is back, first try. c comes by a's score, matches in 12 with 3 hints, copies. Jan 3 (today): c is part way.
const log = [
  B('a', [['open', at(1), { nw: 1, n: N(1) }], ['start', at(1, 12, 1), { n: N(1) }], ['left', at(1, 12, 2), { n: N(1), tries: 2, best: 80, hints: 0 }], ['done', at(1, 12, 5), { n: N(1), tries: 4, hints: 0 }], ['share', at(1, 12, 6), { n: N(1), r: 'shared' }], ['share', at(1, 12, 7), { n: N(1), r: 'cancelled' }]]),
  B('b', [['open', at(1), { nw: 1, from: 'reddit.com' }], ['start', at(1, 13), {}], ['hint', at(1, 14), { tries: 8, h: 1 }], ['left', at(1, 15), { tries: 10, best: 90, hints: 1 }]]),
  B('a', [['open', at(2), { nw: 0 }], ['done', at(2, 12, 1), { tries: 1, hints: 0 }]]),
  B('c', [['open', at(2), { nw: 1, via: 'score' }], ['start', at(2, 12, 1), {}], ['hint', at(2, 12, 2), { tries: 9 }], ['hint', at(2, 12, 3), { tries: 10 }], ['hint', at(2, 12, 4), { tries: 11 }], ['done', at(2, 12, 11), { tries: 12, hints: 3 }], ['share', at(2, 12, 12), { r: 'copy' }]]),
  B('c', [['open', at(3), { nw: 0 }], ['start', at(3, 12, 1), {}]]),
  B('me', [['open', at(2), { nw: 1 }], ['done', at(2), { tries: 1 }]]), B('me', [['open', at(3), { nw: 0 }]], true),
  B('pp', [['open', at(2), { nw: 1 }]], false, 'pm-v278'), { d: 'bad', v: 'daily-21', e: '{' },
];
const now = at(3, 18), M = build(events(log), { to: now, days: 7 });
const is = (k, v) => assert.deepEqual(M[k], v, `${k}: ${JSON.stringify(M[k])}`);
is('days', ['2027-01-01', '2027-01-02', '2027-01-03']); is('players', 3); is('fresh', 3); is('perDay', 2); is('newPerDay', 1.5);
is('plays', 5); is('mixed', 5); is('won', 3); is('stuck', 1); is('avgTries', 17 / 3); is('medTries', 4); is('firstTry', 1); is('avgPlain', 2.5); is('avgHelped', 12); is('medTime', 7 * 6e4);
is('hinted', 2); is('offered', 2); is('hintedWon', 1); is('avgHints', 2); is('medHintAt', 8.5); is('medQuit', 10);
is('shares', 2); is('sharePlays', 2); is('sharers', 2); is('links', 1); is('fromLink', 1); is('how', { shared: 1, cancelled: 1, copy: 1 });
is('d1', { of: 2, n: 1 }); is('d7', { of: 0, n: 0 }); is('daysPlayed', [1, 2, 0]); is('sources', { 'Typed in, a text, or unknown': 1, 'reddit.com': 1, 'A shared score': 1 });
assert.deepEqual(M.quit.map((v, i) => v && i + 1).filter(Boolean), [10]); assert.equal(M.byColor[0].rate, .5); assert.equal(M.byColor[0].n, N(1)); assert.equal(M.byColor[1].players, 2);
assert.equal(M.devices.length, 3); assert.equal(build(events(log), { to: now, days: 7, mine: true }).players, 4, 'devices left out can be counted');
assert.equal(build(events(log), { to: now, days: 1 }).players, 1); assert.equal(build(events(log), { to: now, days: 1 }).prev.players, 2);

// ── In a browser ─────────────────────────────────────────────────────────────────────────────────────────────────────
const ROOT = fileURLToPath(new URL('..', import.meta.url)), shots = process.env.SHOTS, browser = await chromium.launch();
const local = (r, u) => r.fulfill({ path: ROOT + (u.pathname.endsWith('/') ? u.pathname + 'index.html' : /\.\w+$/.test(u.pathname) ? u.pathname : u.pathname + '.html') });
try {
  // The game: what it sends is what stats.js counts. (Any host but .test sends.)
  const ctx = await browser.newContext({ viewport: { width: 390, height: 664 }, hasTouch: true, timezoneId: 'America/New_York', serviceWorkers: 'block', reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] }), sent = [], errors = [];
  const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errors.push(e.message));
  await p.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'firestore.googleapis.com') { const f = JSON.parse(r.request().postData()).fields; sent.push({ d: f.d.stringValue, c: +f.c.integerValue, v: f.v.stringValue, x: f.x.booleanValue, e: f.e.stringValue, n: +f.n.integerValue }); return r.fulfill({ json: {} }); } return local(r, u); });
  await p.goto('https://kroma.example/daily/s/5', { referer: 'https://www.reddit.com/' }); await p.waitForSelector('#paints button');
  const put = async m => { for (const [k, q] of Object.entries(m)) for (let i = 0; i < q; i++) await p.click(`[data-k="${k}"]`); }, mixed = n => p.waitForFunction(n => document.querySelectorAll('#tries button').length === n && !document.querySelector('#clear').disabled, n);
  await p.click('#bhelp'); await p.click('[data-close]');
  await put({ k: 1 }); await p.click('#mix'); await mixed(1);
  for (let i = 2; i <= 8; i++) { await p.click('#clear'); await put({ k: 1, r: i % 2 ? 1 : 2 }); await p.click('#mix'); await mixed(i); }
  await p.click('#hint'); assert.equal(sent.length, 0, 'events wait to go together');
  const hide = () => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); delete document.visibilityState; });
  await hide(); await hide(); await p.waitForTimeout(100); assert.equal(sent.length, 1, 'put away: one batch, told once');
  await p.click('#clear'); await put(G.dayRecipe(G.dayNo())); await p.click('#mix'); await p.waitForSelector('#share'); await p.waitForTimeout(1500); await p.click('#copy'); await p.waitForTimeout(100); await hide(); await p.waitForTimeout(100);
  const names = sent.flatMap(b => JSON.parse(b.e).map(e => e[0])); assert.deepEqual(names, ['open', 'help', 'start', 'hint', 'left', 'done', 'share']);
  for (const b of sent) { assert.match(b.d, /^[0-9a-f]{16}$/); assert.equal(b.n, JSON.parse(b.e).length); }
  const R = build(events(sent), { to: Date.now(), days: 7 }); assert.equal(R.avgTries, 9); assert.equal(R.hinted, 1); assert.equal(R.medHintAt, 8); assert.equal(R.fromLink, 1); assert.equal(R.shares, 1); assert.equal(R.helpPlays, 1); assert.deepEqual(errors, []);
  assert.equal(JSON.parse(sent[0].e)[0][2].from, 'reddit.com');
  // A record brought from the old address is the same player, from the first visit on.
  sent.length = 0; await p.evaluate(() => localStorage.clear()); await p.goto('about:blank'); await p.goto(`https://kroma.example/daily/s/4#from=${G.carryOut({ day: null, log: { 1: 4 } }, 'abcdefabcdef0123', false)}`); await p.waitForSelector('#paints button'); await hide(); await p.waitForTimeout(100);
  assert.equal(sent[0].d, 'abcdefabcdef0123'); const first = JSON.parse(sent[0].e).find(e => e[0] === 'open')[2]; assert.equal(first.nw, 0); assert.equal(first.via, 'score'); assert.equal(await p.evaluate(() => location.pathname + location.hash), '/daily/'); await ctx.close();

  // The page, on a made-up month.
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, docs = [], T = at(28, 18);
  for (let i = 0; i < 260; i++) { const id = i.toString(16).padStart(16, '0'), born = Math.floor(rnd() * 24 * rnd()); for (let b = born; b >= 0; b--) { if (b !== born && rnd() > .5) continue; const t = T - b * 864e5 - 36e5 * .1, L = [['open', t, { nw: b === born ? 1 : 0, ...(b === born && rnd() < .3 ? { via: 'score' } : rnd() < .1 ? { from: 'reddit.com' } : {}) }]]; if (rnd() < .85) { const n = 1 + Math.floor(rnd() * rnd() * 20), h = n > 8 && rnd() < .7 ? 1 + Math.floor(rnd() * 4) : 0; L.push(['start', t + 1e4, {}]); if (h) L.push(['hint', t + 2e4, { tries: 8, h }]); if (rnd() < .8) { L.push(['done', t + 3e4 * n, { tries: n, hints: h }]); if (rnd() < .3) L.push(['share', t + 3e4 * n + 9e3, { r: ['shared', 'copy', 'cancelled'][Math.floor(rnd() * 3)] }]); } else L.push(['left', t + 3e5, { tries: n, best: 70, hints: h }]); } docs.push(B(id, L)); } }
  const stub = { app: 'export const initializeApp = () => ({});', auth: 'export const getAuth = () => ({}); export class GoogleAuthProvider {} export const signInWithPopup = async () => {}; export const signOut = () => {}; export const onAuthStateChanged = (a, f) => f(window.OUT ? null : { uid: "u", email: "admin@example.com" });',
    firestore: 'const q = (...a) => a; export { q as collection, q as doc, q as limit, q as orderBy, q as startAfter }; export const getFirestore = () => ({}), where = (k, o, v) => ({ v }), query = (...a) => a, getDoc = async () => ({ exists: () => !window.NOT }); export const getDocs = async a => { const from = a.find(x => x && x.v).v; (window.ASKED ||= []).push(from); return { docs: (await (await fetch("/docs.json")).json()).map((d, i) => ({ id: "x" + i, data: () => d })).filter(d => d.data().c >= from) }; };' };
  for (const [w, h] of [[390, 844], [1280, 900]]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: shots ? 2 : 1, hasTouch: w < 600, serviceWorkers: 'block', timezoneId: 'America/New_York' }), g = await c.newPage(), bad = []; g.setDefaultTimeout(8000); g.on('pageerror', e => bad.push(e.message));
    await g.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'www.gstatic.com') return r.fulfill({ contentType: 'text/javascript', body: stub[/firebase-(\w+)\.js/.exec(u.pathname)[1]] }); return u.pathname === '/docs.json' ? r.fulfill({ json: docs }) : local(r, u); });
    await g.clock.setFixedTime(T); await g.goto('https://kroma.example/daily/admin/'); await g.waitForSelector('.tiles');
    const X = build(events(docs), { to: T, days: 30 }); assert.equal(await g.locator('.tile b').first().innerText(), (Math.round(X.perDay * 10) / 10).toLocaleString());
    assert(await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}`); assert(!/NaN|undefined|null/.test(await g.locator('main').innerText()));
    assert.match(await g.locator('.foot').innerText(), /Site build daily-\d+/);
    if (shots) await g.screenshot({ path: `${shots}/admin-${w}.png`, fullPage: true });
    await g.click('[data-sort="avg"]'); const avg = (await g.locator('th button[data-sort="avg"]').locator('xpath=ancestor::table').locator('tbody tr td:nth-child(4)').allInnerTexts()).map(Number); assert.deepEqual(avg, [...avg].sort((a, b) => b - a));
    await g.selectOption('[data-f="days"]', '7'); assert.match(await g.locator('.tile small').first().innerText(), /was/);
    await g.check('[data-mine]'); assert.equal(await g.evaluate(() => localStorage.getItem('paintmix.devx')), '1');
    await g.click('[data-a="reload"]'); await g.waitForFunction(() => ASKED.length === 2); assert(await g.evaluate(() => ASKED[1] > ASKED[0] && ASKED[1] > Date.now() - 4 * 864e5), 'a refresh asks only for what is new');
    await g.addInitScript(() => { window.NOT = 1; }); await g.reload(); assert.match(await g.locator('main h2').innerText(), /isn’t an admin/); assert.deepEqual(bad, []); await c.close();
  }
} finally { await browser.close(); }
console.log('Kroma Mix admin: ok');
