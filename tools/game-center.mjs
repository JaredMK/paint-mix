// node tools/game-center.mjs [--check]: docs/game-center.md, what to type into App Store Connect, from src/achieve.js.
import fs from 'node:fs';
import { ACHIEVEMENTS, LEADERBOARD } from '../src/achieve.js';

const file = new URL('../docs/game-center.md', import.meta.url);
const total = ACHIEVEMENTS.reduce((n, a) => n + a.pts, 0);
const text = `# Game Center: App Store Connect setup

Written by \`node tools/game-center.mjs\` from \`src/achieve.js\`; change that, not this. Pictures: \`assets/app/game-center/\`
(\`npm run achievement-art\`).

**An ID can never be changed, and points can't change once an achievement is live.** Copy the IDs exactly.

## 1. Leaderboard

Apps > The Perfect Palette > Game Center (sidebar) > Add Leaderboard.

| Field | Enter |
| --- | --- |
| Reference Name | ${LEADERBOARD.name} |
| Leaderboard ID | \`${LEADERBOARD.id}\` |
| Type | Classic Leaderboard |
| Score Format | Integer |
| Score Submission Type | Best Score |
| Sort Order | High to Low |
| Score Range | leave empty |

Then Add Localization, English (U.S.):

| Field | Enter |
| --- | --- |
| Display Name | ${LEADERBOARD.name} |
| Leaderboard Description | ${LEADERBOARD.about} |
| Score Format Suffix | leave empty |
| Image | \`leaderboard.png\` |

## 2. Achievements

Game Center > Achievements > add (+). For all ${ACHIEVEMENTS.length}: Reference Name is the name below, Hidden is **No**, Achievable More Than
Once is **No**. Then Add Localization, English (U.S.). ${total} of the 1,000 points are used, so there is room for more later.

${ACHIEVEMENTS.map((a, i) => `### ${i + 1}. ${a.name}

| Field | Enter |
| --- | --- |
| Achievement ID | \`${a.id}\` |
| Point Value | ${a.pts} |
| Display Name | ${a.name} |
| Pre-earned Description | ${a.before} |
| Earned Description | ${a.after} |
| Image | \`${a.k}.png\` |
`).join('\n')}
## 3. Turn it on for the version

1. Apps > The Perfect Palette > the app version in the sidebar. Scroll down and select the checkbox next to Game Center.
2. For the leaderboard and each achievement: Add for Review. The first ones have to go in the same submission as the app version.
3. Once a version is approved with Game Center on, it can't be turned off for that version.

## Privacy labels

Nothing to add. Scores and achievements go to Apple only; we don't receive them.
`;
if (process.argv.includes('--check')) {
  if (fs.readFileSync(file, 'utf8') !== text) { console.error('docs/game-center.md is out of date: node tools/game-center.mjs'); process.exit(1); }
} else fs.writeFileSync(file, text);
console.log(`${ACHIEVEMENTS.length} achievements, ${total} points`);
