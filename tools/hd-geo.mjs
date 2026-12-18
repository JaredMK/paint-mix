// node tools/hd-geo.mjs <outdir>: each real painting's shapes as the app draws them (ideal color, path), for tools/hd.py.
import fs from 'fs';
import { loadArtwork } from '../src/paintings.js';
globalThis.self ??= globalThis; // remote.js reads self during import.
const { EXHIBITS } = await import('../src/exhibits.js');
const out = process.argv[2] || 'geo';
fs.mkdirSync(out, { recursive: true });
for (const e of EXHIBITS) for (const p of e.paintings) if (p.art) {
  await loadArtwork(p);
  const sh = p.shapes.map(([i, el]) => [p.colors[i].c, el.match(/ d="([^"]*)"/)[1]]);
  fs.writeFileSync(`${out}/${p.id}.json`, JSON.stringify({ w: p.w, h: p.h, sh }));
}
