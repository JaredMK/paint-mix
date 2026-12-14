// node tools/hd-geo.mjs <outdir>: each real painting's shapes as the app draws them (ideal colour, path), for tools/hd.py.
import { EXHIBITS } from '../src/exhibits.js';
import fs from 'fs';
const out = process.argv[2] || 'geo';
fs.mkdirSync(out, { recursive: true });
for (const e of EXHIBITS) for (const p of e.paintings) if (p.art) {
  const sh = p.shapes.map(([i, el]) => [p.colors[i].c, el.match(/ d="([^"]*)"/)[1]]);
  fs.writeFileSync(`${out}/${p.id}.json`, JSON.stringify({ w: p.w, h: p.h, sh }));
}
