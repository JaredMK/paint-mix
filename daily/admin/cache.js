// The play log's batches kept in this browser (IndexedDB), so a visit reads only what is new. Without it (private
// browsing) every visit reads the whole log. Signing out clears it.
const open = () => new Promise((ok, no) => { const r = indexedDB.open('kroma-admin', 1); r.onupgradeneeded = () => r.result.createObjectStore('ev', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const run = async (mode, f) => { const db = await open(); try { return await new Promise((ok, no) => { const t = db.transaction('ev', mode), r = f(t.objectStore('ev')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); } finally { db.close(); } };
export const cached = () => run('readonly', s => s.getAll()).catch(() => []);
export const keep = list => run('readwrite', s => { for (const b of list) s.put(b); }).catch(() => {});
export const forget = () => run('readwrite', s => s.clear()).catch(() => {});
