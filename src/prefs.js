// The player's settings (the gear on the home screen): sound effects, music, vibration and the brush-refill alert.
// Kept on the phone apart from the game's save, so the debug tools' test copy and "Start Endless over" never touch them.
//   sfx    sound effects                           on by default
//   music  the background music                    on by default (Jared, 2026-12-10)
//   vib    vibration (the Taptic Engine in the app) on by default
//   notif  the "brushes are back" alert (the app only): null not asked yet, true, false
//   one    one-step mixing, debug tools only (Jared, 2026-12-15: two-step mixing is the game's mixing for everyone;
//          the old `two` key, a test switch off by default, is no longer read)                                      off by default
//   mixes  presses of Mix a color gets before its score, for testing (Jared, 2026-12-22): 2 is the game, 3 or 4 the test
//   lab    the "Test games" screen has its way in on home: on from a link with ?test, off with Stop testing
const KEY = 'paintmix.prefs';
const DEF = { sfx: true, music: true, vib: true, notif: null, one: false, mixes: 2, lab: false };
export const prefs = (() => {
  try { const p = JSON.parse(localStorage.getItem(KEY)); return Object.assign({}, DEF, p && typeof p === 'object' ? p : null); } catch (e) { return Object.assign({}, DEF); }
})();
export function setPref(k, v) {
  prefs[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* kept for this visit only */ }
}
