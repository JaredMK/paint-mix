// node tools/daily-site-og-today.mjs — points the daily's page at the link picture of today's color (daily/og/N.png, drawn by
// tools/daily-site-og.mjs), so a link texted today shows the color there is to match. The "Daily link picture" workflow
// runs it every night at midnight in New York (TZ says where "today" is). Changes nothing when it is already right.
import fs from 'node:fs';
import { dayNo, DAY_COUNT } from '../daily/game.js';
const file = new URL('../daily/index.html', import.meta.url), s = fs.readFileSync(file, 'utf8'), at = /(<meta property="og:image" content="[^"]*\/daily\/)og(?:\/\d+)?\.png(">)/;
const n = ((dayNo() % DAY_COUNT) + DAY_COUNT) % DAY_COUNT;
if (!at.test(s)) { console.error('daily/index.html has no og:image line to set'); process.exit(1); }
if (!fs.existsSync(new URL(`../daily/og/${n}.png`, import.meta.url))) { console.error(`daily/og/${n}.png is missing: run tools/daily-site-og.mjs`); process.exit(1); }
const t = s.replace(at, `$1og/${n}.png$2`);
if (t !== s) fs.writeFileSync(file, t);
console.log(`daily link picture: og/${n}.png${t === s ? ' (already set)' : ''}`);
