// Game Center, in the iOS app only (ios/App/App/GameCenter.swift); on the web gcOn() is false and nothing here runs.
// app.js hands over what the save says (src/achieve.js facts()) at quiet moments; this sends what has not been sent.
//   - Signing in never interrupts: a player already signed in on the phone is picked up silently, and Apple's sign-in
//     sheet shows only when they tap Game Center in Settings.
//   - What was sent is kept on the phone, per Game Center player, so each achievement goes once. One that fails (no
//     signal) stays unsent and goes another time.
//   - A single new achievement shows Apple's small banner; several at once (a save from before the update) show none.
import { gameCenterPlugin } from './platform.js';
import { LEADERBOARD, earned } from './achieve.js';

const KEY = 'paintmix.gc', RETRY_MS = 60000;
export const gcOn = () => !!gameCenterPlugin();

const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.ids)) return s; } catch (e) { /* none yet */ } return { who: '', ids: [], streak: 0 }; };
const write = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* sent again another time */ } };
let who = null, busy = false, waitTill = 0;       // who: the signed-in player's id; null, not signed in (yet)

async function signIn(gc) {
  const r = await gc.signIn();
  who = (r && r.signedIn && r.player) || null;
  return !!who;
}

// f: facts(); banner: Apple's banner may show for a single new one.
export async function gcCheck(f, banner) {
  const gc = gameCenterPlugin(); if (!gc || busy || Date.now() < waitTill) return;
  const all = earned(f);
  let sent = read();
  if (who && sent.who === who && all.every(id => sent.ids.includes(id)) && f.streak <= sent.streak) return;
  busy = true;
  try {
    if (!(await signIn(gc))) { waitTill = Date.now() + RETRY_MS; return; }
    if (sent.who !== who) sent = { who, ids: [], streak: 0 };
    const ids = all.filter(id => !sent.ids.includes(id));
    if (ids.length) { await gc.achieve({ ids, banner: !!banner && ids.length === 1 }); sent.ids = sent.ids.concat(ids); write(sent); }
    if (f.streak > sent.streak) { await gc.score({ id: LEADERBOARD.id, value: f.streak }); sent.streak = f.streak; write(sent); }
    write(sent);
  } catch (e) { who = null; waitTill = Date.now() + RETRY_MS; }
  finally { busy = false; }
}

// Settings' Game Center: Apple's own screen, or its sign-in first. False: this phone has to sign in from its Settings.
export async function gcOpen() {
  const gc = gameCenterPlugin(); if (!gc) return false;
  try { const r = await gc.open(); waitTill = 0; return !!(r && r.shown); } catch (e) { return false; }
}
