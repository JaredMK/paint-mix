// The anonymous play log: a random device ID and a few small events, sent to the same place as the main game's and kept
// apart there by the build name ('daily-21'). Nothing here may throw into the game.
const URL_ = 'https://firestore.googleapis.com/v1/projects/the-perfect-palette/databases/(default)/documents/ev?key=AIzaSyBTfNeh-Gbn3lnnL7bDioIvqQdpjdxhfmg';
export const BUILD = 'daily-21', LIVE = !/^(localhost|127\.|.*\.test$)/.test(location.hostname);
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
let id = get('todayscolor.id'), queue = [], timer = 0;
export let isNew = !id;
if (!id) { id = Array.from(crypto.getRandomValues(new Uint8Array(8)), x => x.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('todayscolor.id', id); } catch (e) { /* not kept */ } }
// A record carried over from the old address: the same player as before, not a new one.
export function become(was) { id = was; isNew = false; try { localStorage.setItem('todayscolor.id', id); } catch (e) { /* this visit only */ } }
// ?preview: another color to try things on. Nothing is saved or counted.
export const PREVIEW = new URLSearchParams(location.search).has('preview');
export function track(name, facts) { if (PREVIEW) return; queue.push([name, Date.now(), facts || {}]); clearTimeout(timer); timer = setTimeout(flush, 15000); }   // together, so a play is a few writes; leaving sends what waits
export function flush() {
  clearTimeout(timer); if (!queue.length || !LIVE) return;
  const e = queue; queue = [];
  const s = v => ({ stringValue: v }), n = v => ({ integerValue: String(v) });
  fetch(URL_, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { d: s(id), c: n(Date.now()), v: s(BUILD), p: s('web'), x: { booleanValue: get('paintmix.devx') === '1' }, n: n(e.length), e: s(JSON.stringify(e)) } }) }).catch(() => {});
}
