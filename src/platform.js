// Where the game runs: the web page, or the iOS app (the same files in a Capacitor shell: README, "The iOS app").
// Everything that differs between the two goes through here: haptics, the share sheet, the clipboard, the service worker.
// The app's native plugins are reached through window.Capacitor (its native bridge puts it on the page), so the web
// page needs no bundler and no Capacitor files of its own: on the web every plugin here is simply absent.

import { prefs } from './prefs.js';

const cap = () => (typeof window !== 'undefined' && window.Capacitor) || null;
export const NATIVE = (() => { try { const c = cap(); return !!(c && c.isNativePlatform && c.isNativePlatform()); } catch (e) { return false; } })();
export const plugin = name => { const c = NATIVE && cap(); return (c && c.Plugins && c.Plugins[name]) || null; };

// The App Store page, once the app is live (its id from App Store Connect). The share message carries this link and
// never the website's; empty until then, so the message has no link at all.
export const APP_STORE_URL = '';

// Game Center: the app's own plugin (ios/App/App/GameCenter.swift), null on the web. Used by src/gamecenter.js.
export const gameCenterPlugin = () => plugin('GameCenter');

// ── Haptics ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// The app: the Taptic Engine's own styles (the Haptics plugin). A phone browser: the Vibration API where there is one;
// on iPhone Safari (no Vibration API), the tick iOS 18 gives a switch toggled by a tap (#hap in index.html).
//   tap      a jar, a button               light impact
//   mix      the Mix tap                   medium impact
//   good     a mix that scored             success
//   perfect  100%, a new paint, a finish   heavy impact, then success
//   exact    the exact recipe              heavy, success, then a last light tap
//   miss     a mix with no points, a locked door   warning
const NATIVE_HAPTIC = {
  tap: [['impact', 'LIGHT']], mix: [['impact', 'MEDIUM']], good: [['notification', 'SUCCESS']],
  perfect: [['impact', 'HEAVY'], ['notification', 'SUCCESS', 110]],
  exact: [['impact', 'HEAVY'], ['notification', 'SUCCESS', 110], ['impact', 'LIGHT', 330]],
  miss: [['notification', 'WARNING']],
};
const VIBE = { tap: 8, mix: 14, good: [18, 60, 18], perfect: [20, 50, 20, 50, 30], exact: [35, 45, 35, 45, 35, 45, 90], miss: 40 };
export function haptic(kind) {
  if (!prefs.vib) return;
  try {
    const h = plugin('Haptics');
    if (h) {
      for (const [how, v, after] of NATIVE_HAPTIC[kind] || NATIVE_HAPTIC.tap) {
        const go = () => { const p = how === 'notification' ? h.notification({ type: v }) : h.impact({ style: v }); if (p && p.catch) p.catch(() => {}); };
        if (after) setTimeout(go, after); else go();
      }
      return;
    }
    if (navigator.vibrate) { navigator.vibrate(VIBE[kind] || 8); return; }
    const l = document.getElementById('hap'); if (l) l.click();
  } catch (e) { /* no haptics here */ }
}

// The mix, felt: a light tick as each squirt drops back into the bowl, then the swirl as a run of ticks that speed up
// and grow (light, then medium), a heavy thump as the color blooms. The result's own haptic follows at the score.
// T is app.js's times(m) (ms from the Mix tap); n the squirts; drop the gap between them.
export function mixHaptic(n, T, drop) {
  if (!prefs.vib) return;
  try {
    const h = plugin('Haptics');
    const at = [];
    for (let i = 0; i < n; i++) at.push([i * drop, 'LIGHT']);
    // the swirl: gaps from 120 ms down to 45, light for the first half, medium after
    let t = T.mixAt, gap = 120;
    while (t < T.col - 30) { at.push([t, t - T.mixAt < (T.col - T.mixAt) / 2 ? 'LIGHT' : 'MEDIUM']); t += gap; gap = Math.max(45, gap * 0.86); }
    at.push([T.col, 'HEAVY']);
    if (h) {
      for (const [ms, style] of at) setTimeout(() => { const p = h.impact({ style }); if (p && p.catch) p.catch(() => {}); }, ms);
      return;
    }
    if (navigator.vibrate) {
      // the web: one pattern of buzzes and pauses (the strength is the buzz's length)
      const len = { LIGHT: 8, MEDIUM: 14, HEAVY: 40 }, pat = []; let now = 0;
      for (const [ms, style] of at) { if (pat.length) pat.push(Math.max(0, ms - now)); else if (ms > 0) pat.push(0, ms); pat.push(len[style]); now = ms + len[style]; }
      navigator.vibrate(pat); return;
    }
    haptic('mix');
  } catch (e) { /* no haptics here */ }
}

// ── Brush refill alert ───────────────────────────────────────────────────────────────────────────────────────────────
// The app only: a local notification (no server) at the moment every brush is back, scheduled on the phone itself and
// moved whenever the brushes change. One at a time (id 1). The web has none.
export const canNotify = () => !!plugin('LocalNotifications');
const REFILL_ID = 1;
// Asks iOS once. Returns true when allowed.
export async function askNotify() {
  const n = plugin('LocalNotifications'); if (!n) return false;
  try { const r = await n.requestPermissions(); return r && r.display === 'granted'; } catch (e) { return false; }
}
export async function notifyAllowed() {
  const n = plugin('LocalNotifications'); if (!n) return false;
  try { const r = await n.checkPermissions(); return r && r.display === 'granted'; } catch (e) { return false; }
}
// ms: when the brushes are all back from now, or null for none to come (full, or unlimited).
export async function scheduleRefill(ms) {
  const n = plugin('LocalNotifications'); if (!n) return;
  try {
    await n.cancel({ notifications: [{ id: REFILL_ID }] });
    if (ms == null || ms <= 0 || !prefs.notif) return;
    await n.schedule({ notifications: [{ id: REFILL_ID, title: 'Your brushes are back', body: 'Every brush is ready to paint again.', schedule: { at: new Date(Date.now() + ms), allowWhileIdle: true } }] });
  } catch (e) { /* no alert this time */ }
}

// ── Sharing a picture ────────────────────────────────────────────────────────────────────────────────────────────────
// The app: the file written to the app's cache (Filesystem plugin), then the system share sheet with it (Share plugin,
// which shares a file by its url). Returns 'shared', 'cancelled' or 'failed'; null where there is no native sheet (the
// web: the caller uses the browser's).
export async function nativeShareFile(file, text) {
  const sh = plugin('Share'), fsys = plugin('Filesystem');
  if (!sh || !fsys) return null;
  try {
    const w = await fsys.writeFile({ path: file.name, data: await blobBase64(file), directory: 'CACHE' });
    if (!w || !w.uri) return 'failed';
    await sh.share(text ? { text, files: [w.uri] } : { files: [w.uri] });
    return 'shared';
  } catch (e) {
    return /cancel/i.test(String((e && (e.message || e.code)) || '')) ? 'cancelled' : 'failed';
  }
}
// Words and a link to the share sheet (the museum's visit link): the app's Share plugin, else the browser's.
// Returns 'shared', 'cancelled', 'failed' or null (no share sheet here: the caller copies instead).
export async function shareLink(text, url) {
  const sh = plugin('Share');
  try {
    if (sh) { await sh.share({ text, url }); return 'shared'; }
    if (typeof navigator === 'undefined' || !navigator.share) return null;
    await navigator.share({ text, url });
    return 'shared';
  } catch (e) {
    const m = String((e && (e.name + ' ' + (e.message || e.code))) || '');
    return /cancel|abort/i.test(m) ? 'cancelled' : /NotAllowed/i.test(m) ? 'again' : 'failed';
  }
}
const blobBase64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });

// ── The clipboard: the app's plugin, else the browser's (throws where neither works: the caller has its fallback) ────
export async function copyText(text) {
  const cb = plugin('Clipboard');
  if (cb) { await cb.write({ string: text }); return; }
  await navigator.clipboard.writeText(text);
}

// The service worker is for the web page only: the app's files are already on the phone.
export function registerServiceWorker() {
  if (NATIVE || !('serviceWorker' in navigator) || location.protocol === 'file:') return;
  return navigator.serviceWorker.register('sw.js').catch(() => {});
}
