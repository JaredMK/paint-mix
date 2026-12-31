// node tools/daily-site-bump.mjs — raises the daily site's build by one, everywhere it is written. Run before merging any change in daily/.
import fs from 'node:fs';
const D = new URL('../daily/', import.meta.url), v = +/const V = (\d+)/.exec(fs.readFileSync(new URL('sw.js', D), 'utf8'))[1], n = v + 1;
const T = new URL('test-daily-site.mjs', import.meta.url); fs.writeFileSync(T, fs.readFileSync(T, 'utf8').replace(`?v=${v}'`, `?v=${n}'`));
for (const f of fs.readdirSync(D).filter(x => /\.(js|html)$/.test(x))) {
  const p = new URL(f, D), s = fs.readFileSync(p, 'utf8'), t = s.replaceAll(`?v=${v}`, `?v=${n}`).replace(`const V = ${v},`, `const V = ${n},`).replace(`'daily-${v}'`, `'daily-${n}'`);
  if (t !== s) fs.writeFileSync(p, t);
}
console.log(`daily site: ${v} -> ${n}`);
