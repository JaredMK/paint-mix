// Remote switches and the play log (the admin site, admin.html, sets the one and reads the other).
// Switches: config/live in Firestore. The game ships DEFAULTS below, so a first launch with no signal plays as ever; the
// last switches downloaded are kept on the phone and used from the next launch (exhibits and paintings are worked out
// once, as the game loads; the two-step mix and the Debug tools row follow a download at once).
// Play log: anonymous. A random device id (no account, no name, no advertising id), a queue of small events kept on the
// phone and sent in batches to Firestore's `ev` collection when there is a connection. Nothing here may throw into the game.
import { FIREBASE } from './firebase-config.js';
import { BUILD } from './build.js';

const CFG_KEY = 'paintmix.remote', DEV_KEY = 'paintmix.dev', Q_KEY = 'paintmix.evq', X_KEY = 'paintmix.devx';
export const DEFAULTS = { twoStep: true, debugRow: true, live: true, offEx: [], offPt: [] };
const ON = !!(FIREBASE.projectId && FIREBASE.apiKey);
const DOCS = ON ? `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents` : '';
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* full or blocked: nothing kept */ } },
};
const parse = s => { try { return JSON.parse(s); } catch (e) { return null; } };

function clean(c) {
  const o = Object.assign({}, DEFAULTS);
  if (c && typeof c === 'object') {
    if (typeof c.twoStep === 'boolean') o.twoStep = c.twoStep;
    if (typeof c.debugRow === 'boolean') o.debugRow = c.debugRow;
    if (typeof c.live === 'boolean') o.live = c.live;      // live updates of the iOS app (src/liveupdate.js)
    if (Array.isArray(c.offEx)) o.offEx = c.offEx.filter(s => typeof s === 'string' && s !== 'first');
    if (Array.isArray(c.offPt)) o.offPt = c.offPt.filter(s => typeof s === 'string');
  }
  return o;
}
// The switches in force now (as the game loaded, plus a download's two-step and Debug row).
export const remote = clean(parse(ls.get(CFG_KEY)));
// Exhibits and paintings switched off, fixed for this launch (exhibits.js reads them while loading).
export const OFF_EX = new Set(remote.offEx), OFF_PT = new Set(remote.offPt);

// Firestore's REST answer -> plain values (booleans, strings, numbers, lists, maps).
function val(v) {
  if (!v) return null;
  if ('booleanValue' in v) return v.booleanValue;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(val);
  if ('mapValue' in v) { const o = {}; for (const [k, x] of Object.entries(v.mapValue.fields || {})) o[k] = val(x); return o; }
  return null;
}
export async function fetchSwitches() {
  if (!ON) return null;
  try {
    const res = await fetch(`${DOCS}/config/live?key=${FIREBASE.apiKey}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const doc = await res.json(), c = {};
    for (const [k, v] of Object.entries(doc.fields || {})) c[k] = val(v);
    const next = clean(c);
    ls.set(CFG_KEY, JSON.stringify(next));
    remote.twoStep = next.twoStep; remote.debugRow = next.debugRow; remote.live = next.live;
    return next;
  } catch (e) { return null; }
}

// ── The device and the queue ───────────────────────────────────────────────────────────────────────────────────────
let fresh = false;
const devId = (() => {
  let d = ls.get(DEV_KEY);
  if (!d || !/^[0-9a-f]{16}$/.test(d)) {
    const b = new Uint8Array(8); (self.crypto || {}).getRandomValues ? crypto.getRandomValues(b) : b.forEach((_, i) => { b[i] = Math.random() * 256; });
    d = Array.from(b, x => x.toString(16).padStart(2, '0')).join(''); ls.set(DEV_KEY, d); fresh = true;
  }
  return d;
})();
export const deviceId = () => devId;
export const isNewDevice = () => fresh;
// "Leave this device out of the numbers" (Debug tools): its events are still sent, marked, and the admin site hides them.
export const excluded = () => ls.get(X_KEY) === '1';
export const setExcluded = on => ls.set(X_KEY, on ? '1' : '0');
const PLATFORM = (() => { try { const c = self.Capacitor; return c && c.isNativePlatform && c.isNativePlatform() ? 'ios' : 'web'; } catch (e) { return 'web'; } })();

const Q_MAX = 3000, BATCH = 400;
let queue = parse(ls.get(Q_KEY)); if (!Array.isArray(queue)) queue = [];
const keep = () => { if (queue.length > Q_MAX) queue = queue.slice(queue.length - Q_MAX); ls.set(Q_KEY, JSON.stringify(queue)); };
// One event: a short name, the time, a small object of facts.
export function track(name, data) {
  try { queue.push(data ? [name, Date.now(), data] : [name, Date.now()]); keep(); } catch (e) { /* never into the game */ }
}

// ── Time on screen, by area ───────────────────────────────────────────────────────────────────────────────────────
let area = '', since = 0, spent = {};
const visible = () => typeof document === 'undefined' || document.visibilityState !== 'hidden';
function bank() {
  if (area && since) { const ms = Math.min(Date.now() - since, 30 * 60 * 1000); if (ms > 0) spent[area] = (spent[area] || 0) + ms; }
  since = visible() ? Date.now() : 0;
}
// The area on screen now (app.js after every render): endless, paintings, museum, shop, home, settings, other.
export const areaNow = () => area;
export function setArea(a) { if (a === area) return; bank(); area = a; since = visible() ? Date.now() : 0; }
function spendOut() {
  bank();
  const t = {}; let any = false;
  for (const [k, ms] of Object.entries(spent)) if (ms >= 1000) { t[k] = Math.round(ms / 1000); any = true; }
  spent = {};
  if (any) track('t', t);
}

// ── Sending ───────────────────────────────────────────────────────────────────────────────────────────────────────────
let sending = false;
function body(batch) {
  return JSON.stringify({ fields: {
    d: { stringValue: devId }, c: { integerValue: String(Date.now()) }, v: { stringValue: BUILD }, p: { stringValue: PLATFORM },
    x: { booleanValue: excluded() }, n: { integerValue: String(batch.length) }, e: { stringValue: JSON.stringify(batch) },
  } });
}
export async function flush(leaving) {
  if (!ON || sending || !queue.length) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  sending = true;
  try {
    while (queue.length) {
      const batch = queue.slice(0, BATCH);
      let text = body(batch);
      while (text.length > 60000 && batch.length > 1) { batch.length = batch.length >> 1; text = body(batch); }
      const res = await fetch(`${DOCS}/ev?key=${FIREBASE.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: text, keepalive: !!leaving });
      if (!res.ok) { if (res.status === 400 || res.status === 403) { queue.splice(0, batch.length); keep(); } break; }   // refused: drop it, never loop on it
      queue.splice(0, batch.length); keep();
      if (leaving) break;
    }
  } catch (e) { /* offline: kept for later */ }
  sending = false;
}

// ── Start: once, as the app opens ────────────────────────────────────────────────────────────────────────────────────
const SESSION_GAP = 10 * 60 * 1000;
let hiddenAt = 0, started = false;
export function startRemote(info) {   // info(): facts about the player now (level, drops…), added to each open
  if (started) return; started = true;
  const facts = () => { try { return (info && info()) || {}; } catch (e) { return {}; } };
  track('open', Object.assign({ nw: fresh ? 1 : 0 }, facts()));
  fetchSwitches(); flush();
  setInterval(() => { spendOut(); flush(); }, 5 * 60 * 1000);
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { spendOut(); hiddenAt = Date.now(); since = 0; flush(true); }
    else {
      since = Date.now();
      if (hiddenAt && Date.now() - hiddenAt > SESSION_GAP) { track('open', Object.assign({ nw: 0, back: 1 }, facts())); fetchSwitches(); }
      hiddenAt = 0; flush();
    }
  });
  if (typeof window !== 'undefined') { window.addEventListener('online', () => flush()); window.addEventListener('pagehide', () => { spendOut(); flush(true); }); }
}
