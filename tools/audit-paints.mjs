// Run node tools/audit-paints.mjs after a change to mixing, palettes or recipes.
// Check the full catalog, including paintings hidden by remote switches. "Alike" uses
// the game's rounded match for both target merging and palette redundancy.
import { readdirSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {} }; globalThis.window = globalThis;
globalThis.self ??= globalThis;
const { paintMix, paintMatch, paintDist, PM_PAINT, PM_ABOUT, PM_KEYS, PM_EXHIBIT, PM_ALL } = await import('../src/mix.js');
const { EXHIBITS_ALL } = await import('../src/exhibits.js');
const { MERGE_AT } = await import('../src/paintings.js');
const { FIRST_SPLIT } = await import('../src/first-split.js');
const CAP = 8;
const fails = [], standIns = [], baseWarnings = [];
if (MERGE_AT !== 93) fails.push(`Expected a 93% merge threshold, got ${MERGE_AT}%`);

// Inspect original recipe strings too. The game's compact decoder can skip
// bad tokens or overwrite a repeated key, and merging can hide entire colors.
const src = new URL('../src/', import.meta.url);
const originals = new Map();
for (const file of readdirSync(src).filter(f => /^exhibit-.*\.js$/.test(f)).sort()) {
  for (const room of Object.values(await import(new URL(file, src)))) {
    if (room?.paintings) originals.set(room.id, room.paintings);
  }
}
let rawCount = 0;
async function checkSource(x, p) {
  const raw = originals.get(x.id)?.find(q => q.id === p.id);
  const source = raw?.real?.load ? await raw.real.load() : raw?.real || raw;
  const colors = x.first ? FIRST_SPLIT[p.id]?.colors : source?.colors;
  if (!colors?.length) { fails.push(`${p.id}: missing original recipes`); return; }
  rawCount += colors.length;
  const recipes = colors.map(row => row.at(-1));
  recipes.forEach((s, i) => {
    const used = new Set();
    let n = 0;
    if (typeof s === 'string') for (let j = 0; j < s.length; j += 2) {
      if (!x.keys.includes(s[j]) || used.has(s[j]) || !/^[1-8]$/.test(s[j + 1])) { n = NaN; break; }
      used.add(s[j]); n += Number(s[j + 1]);
    }
    if (!(n >= 1 && n <= CAP)) fails.push(`${p.id} source color ${i + 1}: invalid recipe "${s}"`);
  });
}

// Enumerate every nonempty count vector once. No assumptions about the target
// recipes, their order or whether scaled versions mix to exactly the same RGB.
function mixes(keys) {
  const out = [];
  function visit(i, left, m) {
    if (i === keys.length) {
      if (left < CAP) out.push({ m, n: CAP - left, c: paintMix(m) });
      return;
    }
    for (let v = 0; v <= left; v++) visit(i + 1, left - v, v ? { ...m, [keys[i]]: v } : m);
  }
  visit(0, CAP, {});
  return out;
}
const recipe = m => Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + v).join('');
function best(list, c) {
  let d = Infinity, winner = null;
  for (const r of list) {
    const diff = paintDist(r.c, c);
    if (diff < d || (diff === d && r.n < winner.n)) { d = diff; winner = r; }
  }
  return winner ? { pct: paintMatch(winner.c, c), rec: recipe(winner.m) } : { pct: 0, rec: 'none' };
}
const describe = b => `${b.pct}% (${b.rec})`;
const rgb = c => Array.isArray(c) && c.length === 3 && c.every(v => Number.isInteger(v) && v >= 0 && v <= 255);

let total = 0, exact = 0, fullBowl = 0, enumerated = 0, pots = 0, needed = 0, paintings = 0;
for (const x of EXHIBITS_ALL) {
  const keys = x.keys;
  if (!keys.length || new Set(keys).size !== keys.length) { fails.push(`${x.id}: empty or duplicate pots`); continue; }
  for (const k of keys) {
    if (!PM_ALL.includes(k) || !rgb(PM_PAINT[k]?.c) || !PM_ABOUT[k]) fails.push(`${x.id}: invalid pot or missing description for ${k}`);
  }
  const shelf = mixes(keys);
  const shortest = new Map();
  for (const r of shelf) {
    if (!rgb(r.c)) fails.push(`${x.id}: invalid RGB for ${recipe(r.m)}`);
    const key = r.c.join();
    shortest.set(key, Math.min(shortest.get(key) ?? Infinity, r.n));
  }
  enumerated += shelf.length;
  pots += keys.length;
  paintings += x.paintings.length;
  const targets = [];
  let closest = 0;
  for (const p of x.paintings) {
    await checkSource(x, p);
    if (p.cap !== CAP) fails.push(`${p.id}: expected an ${CAP}-squirt bowl, got ${p.cap}`);
    if (p.keys.join() !== keys.join()) fails.push(`${p.id}: pots differ from the room's shelf`);
    if (!p.colors.length) fails.push(`${p.id}: missing targets`);
    p.colors.forEach((c, i) => {
      const label = `${p.id} #${i + 1} "${c.name}"`;
      targets.push({ label, ...c });
      const entries = Object.entries(c.m);
      const n = entries.reduce((sum, [, v]) => sum + v, 0);
      if (entries.some(([k, v]) => !Number.isInteger(v) || v < 0 || (v && !keys.includes(k))) ||
          n !== c.n || n < 1 || n > CAP || paintMix(c.m).join() !== c.c.join()) {
        fails.push(`rule 1  ${label}: invalid target recipe ${recipe(c.m)}`);
      }
      const min = shortest.get(c.c.join());
      if (!min) fails.push(`rule 1  ${label}: no exact RGB match, best ${describe(best(shelf, c.c))}`);
      else { exact++; if (min === CAP) fullBowl++; }
      for (let j = i + 1; j < p.colors.length; j++) {
        const match = paintMatch(c.c, p.colors[j].c);
        closest = Math.max(closest, match);
        if (match >= MERGE_AT) fails.push(`rule 2  ${label} and "${p.colors[j].name}" are ${match}% alike`);
      }
    });
  }
  total += targets.length;
  console.log(`${x.id}: ${x.paintings.length} paintings, ${targets.length} colors, pots ${keys.join(' ')}, closest pair ${closest}%`);

  // If even one target falls short without a pot, no smaller subset that
  // excludes that pot can cover the room. Keep the strongest example.
  const expanded = [...new Set([...keys, 'w', 'k', 'e'])];
  const extras = expanded.length === keys.length ? shelf : mixes(expanded);
  for (const k of keys) {
    const name = x.card?.pots?.[k] || PM_PAINT[k].name;
    const rest = shelf.filter(r => !r.m[k]);
    let uses = 0, lost = 0, witness = null;
    for (const c of targets) {
      if (!c.m[k]) continue; // its existing exact recipe already omits k
      uses++;
      const alt = best(rest, c.c);
      if (alt.pct < MERGE_AT) lost++;
      if (!witness || alt.pct < witness.pct) witness = { ...alt, label: c.label };
    }
    if (lost) needed++;
    else fails.push(`rule 3  ${x.id}: ${name} is unnecessary, every target reaches ${MERGE_AT}%+ without it`);
    const pot = PM_PAINT[k].c;
    const remake = best(rest, pot);
    const twin = best(rest.filter(r => r.n === 1), pot);
    if (remake.pct >= MERGE_AT) fails.push(`rule 4  ${x.id}: ${name} can be mixed ${describe(remake)} from the other pots`);
    if (twin.pct >= MERGE_AT) fails.push(`rule 4  ${x.id}: ${name} has a similar pot ${describe(twin)}`);
    if (extras !== shelf && remake.pct < MERGE_AT) {
      const stand = best(extras.filter(r => !r.m[k]), pot);
      if (stand.pct >= MERGE_AT) standIns.push(`  ${x.id}: ${name} ${describe(stand)}`);
    }
    console.log(`  ${k} ${name}: used ${uses}, needed ${lost} | remake ${describe(remake)}, nearest pot ${describe(twin)}` +
      (witness ? ` | without it ${witness.label} best ${describe(witness)}` : ''));
  }
}

// This is a design rule for NEW pigments, separate from what can be mixed in
// a room. These four pre-existing pigments still have to pass every room test.
const legacy = new Set(['i', 'o', 'D', 'O']);
const basic = mixes(PM_KEYS);
for (const k of PM_EXHIBIT) {
  const b = best(basic, PM_PAINT[k].c);
  if (b.pct < MERGE_AT) continue;
  const detail = `${PM_PAINT[k].name} ${describe(b)}`;
  if (legacy.has(k)) baseWarnings.push(`  ${detail}`);
  else fails.push(`New pigment reproducible with the five starter paints: ${detail}`);
}
console.log(`\n${EXHIBITS_ALL.length} rooms, ${paintings} paintings, ${rawCount} source recipes, ${enumerated} shelf mixes`);
console.log(`${exact}/${total} targets reachable exactly, ${fullBowl} require all ${CAP} squirts, ${needed}/${pots} pots needed at ${MERGE_AT}%`);
if (standIns.length) console.log('\nAdvisory: adding off-shelf white, black or cream\n' + standIns.join('\n'));
if (baseWarnings.length) console.log('\nAdvisory: existing pigments approximated by the five starter paints\n' + baseWarnings.join('\n'));
console.log(fails.length ? `\n${fails.length} FAILED\n` + fails.join('\n') : '\nAll four shelf rules and the new pigment check pass.');
process.exitCode = fails.length ? 1 : 0;
