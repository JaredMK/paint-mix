// Checks the four rules for paints and paintings, from the game's own data. Run after any change to mix.js, a room's
// pots or a painting's recipes:  node tools/audit-paints.mjs   (exit code 1 if a rule fails)
//   1. every painting colour is a mix of its room's pots that fits the painting's bowl
//   2. no two colours in one painting are 93%+ alike (92.5%, rounded as the game's merge rounds it)
//   3. every pot on a room's shelf is needed: some painting colour cannot be made 93%+ without it
//   4. no pot can be mixed 93%+ from the room's other pots, and no two pots on a shelf are 93%+ alike; nor from those
//      pots plus white, black or cream off the shelf (Dec 2026: Ink's Silver leaf was white 2 + black 1, which the
//      shelf-only test could not see, so the room carried a paint the game's common stand-ins already make)
//      (listed as "to look at", not failed: each one is a swap for Jared to decide)
globalThis.localStorage = { getItem: () => null, setItem() {} }; globalThis.window = globalThis;
globalThis.self ??= globalThis;              // src/remote.js reads self (a page or worker) as it loads
const { paintMix, paintMatch, PM_PAINT, PM_ABOUT } = await import('../src/mix.js');
const { EXHIBITS } = await import('../src/exhibits.js');
const ALIKE = 93;
const fails = [];
const fail = s => { fails.push(s); };
const warns = [];   // stand-in findings: listed for a decision, not a failure, until each is settled

// every mix of `keys` of up to `cap` squirts
function mixes(keys, cap) {
  const out = [];
  const rec = (i, left, m, n) => {
    if (i === keys.length) { if (n) out.push(paintMix(m)); return; }
    for (let v = 0; v <= left; v++) rec(i + 1, left - v, v ? { ...m, [keys[i]]: v } : m, n + v);
  };
  rec(0, cap, {}, 0);
  return out;
}
const best = (list, c) => list.reduce((b, x) => Math.max(b, paintMatch(x, c)), 0);

for (const x of EXHIBITS) {
  const keys = x.keys || x.paintings[0].keys;
  const cap = Math.max(...x.paintings.map(p => p.cap));
  let colours = 0, closest = 0;
  for (const k of keys) if (!PM_PAINT[k] || !PM_ABOUT[k]) fail(`${x.id}: pot ${k} has no paint or no "about" line`);
  for (const p of x.paintings) {
    colours += p.colors.length;
    p.colors.forEach((c, i) => {
      const used = Object.keys(c.m).filter(k => c.m[k]);
      const off = used.filter(k => !keys.includes(k));
      if (off.length) fail(`rule 1  ${p.id} "${c.name}" uses ${off.join('')}, not on the shelf`);
      if (c.n > p.cap || c.n < 1) fail(`rule 1  ${p.id} "${c.name}" takes ${c.n} squirts, the bowl holds ${p.cap}`);
      for (let j = i + 1; j < p.colors.length; j++) {
        const m = paintMatch(c.c, p.colors[j].c); closest = Math.max(closest, m);
        if (m >= ALIKE) fail(`rule 2  ${p.id} "${c.name}" and "${p.colors[j].name}" are ${m}% alike`);
      }
    });
  }
  const rows = keys.map(k => {
    const rest = keys.filter(q => q !== k);
    let uses = 0, lost = 0;
    for (const p of x.paintings) {
      const without = mixes(rest, p.cap);
      for (const c of p.colors) if (c.m[k]) { uses++; if (best(without, c.c) < ALIKE) lost++; }
    }
    const remake = best(mixes(rest, cap), PM_PAINT[k].c);
    const plain = rest.concat(['w', 'k', 'e'].filter(q => q !== k && !rest.includes(q)));
    const stand = plain.length > rest.length ? best(mixes(plain, cap), PM_PAINT[k].c) : remake;
    const twin = rest.reduce((b, q) => Math.max(b, paintMatch(PM_PAINT[q].c, PM_PAINT[k].c)), 0);
    if (!lost) fail(`rule 3  ${x.id}: ${PM_PAINT[k].name} is not needed (every colour can be made 93%+ without it)`);
    if (remake >= ALIKE) fail(`rule 4  ${x.id}: ${PM_PAINT[k].name} can be mixed ${remake}% from the other pots`);
    if (stand >= ALIKE && remake < ALIKE) warns.push(`rule 4  ${x.id}: ${PM_PAINT[k].name} can be mixed ${stand}% with white, black or cream from off the shelf`);
    if (twin >= ALIKE) fail(`rule 4  ${x.id}: ${PM_PAINT[k].name} is ${twin}% like another pot`);
    return `    ${PM_PAINT[k].name.padEnd(16)} in ${String(Math.round(100 * uses / colours)).padStart(3)}% of colours, ${String(lost).padStart(4)} need it | best remake ${remake}% (${stand}% with w/k/e) | nearest pot ${twin}%`;
  });
  console.log(`${x.id}: ${x.paintings.length} paintings, ${colours} colours, pots ${keys.join(' ')}, closest two colours in a painting ${closest}%`);
  console.log(rows.join('\n'));
}
if (warns.length) console.log(`\n${warns.length} to look at (a common paint off the shelf could stand in)\n` + warns.join('\n'));
console.log(fails.length ? `\n${fails.length} FAILED\n` + fails.join('\n') : '\nAll four rules hold.');
process.exit(fails.length ? 1 : 0);
