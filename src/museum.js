// Visiting a friend's museum by link (Jared 2026-12-16: share it by text, a friend opens it and walks through).
// At share time the museum is frozen into a snapshot: the rooms open, the order and decor, and the colors of every
// painting finished. It goes to Firestore's `visits` collection under a short random code (create only: see
// firestore.rules) and the link carries the code alone. src/visit.js opens it read-only, with no game and no save.
import { FIREBASE } from './firebase-config.js';

export const ON = !!(FIREBASE.projectId && FIREBASE.apiKey);
const DOCS = ON ? `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents` : '';
// The website, wherever the share comes from (the iOS app's own address is capacitor://localhost, no use to a friend).
export const SITE = 'https://jaredmk.github.io/paint-mix/';
export const CODE_RE = /^[a-z2-9]{8}$/;
const ABC = 'abcdefghijkmnpqrstuvwxyz23456789';                   // no l, o, 0 or 1: easy to read back
export const MAX_SNAP = 300000;                                    // characters; a full museum is about 40 000

export function newCode() {
  const b = new Uint8Array(8);
  (globalThis.crypto || self.crypto).getRandomValues(b);
  return Array.from(b, v => ABC[v % ABC.length]).join('');
}
export const visitUrl = code => `${SITE}?visit=${code}`;

const hex2 = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
const colHex = c => (Array.isArray(c) ? hex2(c[0]) + hex2(c[1]) + hex2(c[2]) : '------');
// A museum as it stands, as a plain object (hall: S.hall, done: S.pt.done, open: the exhibit ids open, in wing order).
export function packMuseum(hall, done, open, build) {
  const d = {};
  for (const [id, v] of Object.entries(done || {})) {
    if (!v || !Array.isArray(v.cols)) continue;
    d[id] = { c: v.cols.map(colHex).join(''), a: Math.round(v.avg || 0), t: v.at || 0 };
  }
  return { v: 1, at: Date.now(), b: build || '', open: open.slice(), order: hall.order || {}, deco: hall.deco || {}, centre: hall.centre || '', door: hall.door || '', centres: hall.centres || {}, areas: hall.areas || {}, spots: hall.spots || {}, done: d };
}
// the wings and the rooms off each: lists of exhibit ids, nothing else (a link from before: its downstairs is the north wing)
const WINGS4 = ['north', 'east', 'south', 'west'];
const areasOf = a => { const o = {}; if (a && typeof a === 'object' && !Array.isArray(a)) for (const k of [...WINGS4, 'down']) if (Array.isArray(a[k])) { const to = k === 'down' ? 'north' : k; o[to] = [...(o[to] || []), ...a[k].filter(x => typeof x === 'string')]; } return o; };
// a piece or an exhibit for each side: { side: id }
const sidesOf = c => { const o = {}; if (c && typeof c === 'object' && !Array.isArray(c)) for (const k of WINGS4) if (typeof c[k] === 'string' && c[k]) o[k] = c[k]; return o; };
// ...and back: done entries as the hall draws them ({ cols, avg, at }).
export function unpackMuseum(s) {
  if (!s || s.v !== 1 || !Array.isArray(s.open) || !s.done || typeof s.done !== 'object') return null;
  const done = {};
  for (const [id, v] of Object.entries(s.done)) {
    if (!v || typeof v.c !== 'string' || v.c.length % 6) continue;
    const cols = [];
    for (let i = 0; i < v.c.length; i += 6) {
      const h = v.c.slice(i, i + 6);
      cols.push(h === '------' ? null : [0, 2, 4].map(k => parseInt(h.slice(k, k + 2), 16) || 0));
    }
    done[id] = { cols, avg: +v.a || 0, at: +v.t || 0 };
  }
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  return { open: s.open.filter(x => typeof x === 'string'), order: obj(s.order), deco: obj(s.deco), centre: typeof s.centre === 'string' ? s.centre : '', door: typeof s.door === 'string' ? s.door : '', centres: sidesOf(s.centres), areas: areasOf(s.areas), spots: sidesOf(s.spots), done, at: +s.at || 0 };
}

// Up to Firestore; the code back, or null (no connection, not set up, refused).
export async function uploadMuseum(snap, tries = 3) {
  if (!ON) return null;
  const s = JSON.stringify(snap);
  if (s.length > MAX_SNAP) return null;
  for (let i = 0; i < tries; i++) {
    const code = newCode();
    try {
      const res = await fetch(`${DOCS}/visits?documentId=${code}&key=${FIREBASE.apiKey}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { s: { stringValue: s }, c: { integerValue: String(Date.now()) }, v: { stringValue: String(snap.b || '') } } })
      });
      if (res.ok) return code;
      if (res.status !== 409) return null;                          // 409: the code is taken, draw another
    } catch (e) { return null; }
  }
  return null;
}
// Down from Firestore: { snap } or { err: 'gone' | 'net' | 'off' }.
export async function fetchMuseum(code) {
  if (!ON) return { err: 'off' };
  if (!CODE_RE.test(code)) return { err: 'gone' };
  try {
    const res = await fetch(`${DOCS}/visits/${code}?key=${FIREBASE.apiKey}`, { cache: 'no-store' });
    if (res.status === 404 || res.status === 403) return { err: 'gone' };
    if (!res.ok) return { err: 'net' };
    const doc = await res.json(), s = doc.fields && doc.fields.s && doc.fields.s.stringValue;
    const snap = unpackMuseum(s ? JSON.parse(s) : null);
    return snap ? { snap } : { err: 'gone' };
  } catch (e) { return { err: 'net' }; }
}
