// node tools/daily-site-mixes.mjs — writes daily/mixes.js: the color of every mix the daily site's bowl can hold (the five
// paints, 1 to 8 squirts), worked out by the game's own mixing. The site ships the answers, not the mixing, so it opens fast.
import fs from 'node:fs';
import { paintMix } from '../src/mix.js';
const out = [], K = 'rybkw';
for (let r = 0; r <= 8; r++) for (let y = 0; r + y <= 8; y++) for (let b = 0; r + y + b <= 8; b++) for (let k = 0; r + y + b + k <= 8; k++) for (let w = 0; r + y + b + k + w <= 8; w++) {
  const n = [r, y, b, k, w]; out.push(...(n.some(Boolean) ? paintMix(Object.fromEntries([...K].map((x, i) => [x, n[i]]))) : [255, 255, 255]));
}
fs.writeFileSync(new URL('../daily/mixes.js', import.meta.url), `// Made by tools/daily-site-mixes.mjs: never edited by hand.\nexport default '${Buffer.from(out).toString('base64')}';\n`);
