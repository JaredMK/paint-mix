import * as M from '/home/user/paint-mix/src/mix.js';
import fs from 'fs';
const [, , keys, cap] = process.argv; const ks = keys.split(''), out = [];
const rec = (i, left, m) => { if (i === ks.length) { const n = Object.values(m).reduce((a, b) => a + b, 0); if (n) { const g = Object.values(m).filter(Boolean).reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; }); if (g === 1) out.push({ r: ks.filter(k => m[k]).map(k => k + m[k]).join(''), c: M.paintMix(m), n }); } return; } for (let v = 0; v <= left; v++) rec(i + 1, left - v, { ...m, [ks[i]]: v }); };
rec(0, +cap, {}); fs.writeFileSync(`recipes-${keys}-${cap}.json`, JSON.stringify(out)); console.log(out.length, out[5]);
