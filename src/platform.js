// Where the game runs: the web page, or the iOS app (the same files in a Capacitor shell: README, "The iOS app").
// Everything that differs between the two goes through here: haptics, the share sheet, the clipboard, the service worker.
// The app's native plugins are reached through window.Capacitor (its native bridge puts it on the page), so the web
// page needs no bundler and no Capacitor files of its own: on the web every plugin here is simply absent.

const cap = () => (typeof window !== 'undefined' && window.Capacitor) || null;
export const NATIVE = (() => { try { const c = cap(); return !!(c && c.isNativePlatform && c.isNativePlatform()); } catch (e) { return false; } })();
const plugin = name => { const c = NATIVE && cap(); return (c && c.Plugins && c.Plugins[name]) || null; };

// The App Store page, once the app is live (its id from App Store Connect). The share message carries this link and
// never the website's; empty until then, so the message has no link at all.
export const APP_STORE_URL = '';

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
    await sh.share({ text, files: [w.uri] });
    return 'shared';
  } catch (e) {
    return /cancel/i.test(String((e && (e.message || e.code)) || '')) ? 'cancelled' : 'failed';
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
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
