// The visitors' lines: everyone has something to say wherever they stand, nothing is left unfilled, a line fits where it is
// said (a gold frame never gets a "bad" line), and nobody repeats themselves until they have said everything.
//   node test/talk.mjs
import fs from 'node:fs';
import { makePlan } from '../src/plan.js';
import { KINDS, persona, situation, linesFor, nextLine } from '../src/talk.js';
const data = JSON.parse(fs.readFileSync(new URL('./exhibits.json', import.meta.url)));
const ex = data.exhibits || data;
let bad = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };
const mk = (ids, avgOf, frac = 1) => {
  const done = {};
  for (const x of ex) if (ids.includes(x.id)) x.paintings.forEach((p, i) => { if (i < Math.ceil(x.paintings.length * frac)) done[p.id] = { avg: avgOf(i), at: 1 }; });
  return { open: ids, done };
};
const ids = ex.map(x => x.id);
const cases = {
  gold: mk(ids, () => 99), wood: mk(ids, () => 72), mixed: mk(ids, i => [96, 88, 74, 93][i % 4]), half: mk(ids, () => 90, 0.5), few: mk(ids, () => 80, 0.12),
};
let total = 0, n = 0;
for (const k of Object.keys(KINDS)) for (const key in KINDS[k]) for (const l of KINDS[k][key]) {
  total++;
  if (l.length > 110) fail(`${k}.${key} too long: ${l}`);
  if (/—|–/.test(l)) fail(`${k}.${key} has a dash: ${l}`);
}
const seen = {};
for (const [name, save] of Object.entries(cases)) {
  const plan = makePlan(ex, save);
  for (const who of plan.people) {
    n++;
    const sit = situation(plan, who), lines = linesFor(plan, who);
    for (const s of sit) seen[s] = (seen[s] || 0) + 1;
    if (!lines.length) fail(`${name}: nobody to say anything`);
    for (const l of lines) if (/[{}]/.test(l.text) || / ,|^\s|\s$/.test(l.text)) fail(`${name}: unfilled "${l.text}"`);
    if (who.item && who.item.stars === 3 && sit.includes('bad')) fail('gold with a bad line');
    if (name === 'gold' && who.wing && !sit.includes('high')) fail('gold room not high');
    if (name === 'wood' && who.wing && !sit.includes('low')) fail('wood room not low');
    const said = new Set();
    for (let i = 0; i < lines.length; i++) said.add(nextLine(plan, who));
    const uniq = new Set(lines.map(l => l.text)).size;
    if (said.size !== uniq) fail(`${name}: repeated before all were said (${said.size}/${uniq})`);
    if (!persona(who).name) fail('no name');
  }
}
console.log(`${total} lines, ${n} visitors checked; situations seen:`, seen);
console.log(bad ? `problems: ${bad}` : 'problems: 0');
process.exit(bad ? 1 : 0);
