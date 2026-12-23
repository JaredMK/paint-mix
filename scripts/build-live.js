'use strict';
// Live updates for the iOS app: the list an installed app reads to take the website's newer game by itself, with no
// App Store build (src/liveupdate.js). The app's web files are the website's own files (scripts/build-app.js copies
// them as they are), so an update is the changed files fetched straight from the site; this writes what they are:
//   app/latest.json   { v: the build id, seq: its number, native: the oldest app version these files run in,
//                       files: { path: [sha256, bytes] } }
// The app downloads only the files whose hash differs from its own and checks every one against this list; the rest it
// copies from what it already has. Nothing is published anywhere else, and no key is needed.
//   node scripts/build-live.js           write app/latest.json (npm run live)
//   node scripts/build-live.js --check   fail if it is not current
// The "Live update list" workflow runs it after every push to main, so nobody has to remember.
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'app', 'latest.json');

// What the app is made of (build-app.js copies exactly these).
const KEEP = ['index.html', 'manifest.webmanifest', 'src', 'art', 'icons', 'assets/music', 'assets/sfx', 'assets/fonts', 'assets/guests', 'assets/decor.webp'];
// The oldest app version (package.json's appVersion, the App Store's) these web files run in. Raise it to the coming
// appVersion when the game starts to need something native an older app lacks (a new plugin, a changed Swift file):
// older apps then wait for the App Store instead of taking files they cannot run.
const NATIVE_MIN = '1.0.0';

function files(root = ROOT) {
  const out = [];
  const walk = rel => {
    const p = path.join(root, rel), st = fs.statSync(p);
    if (st.isDirectory()) { for (const e of fs.readdirSync(p).sort()) if (!e.startsWith('.')) walk(rel + '/' + e); }
    else out.push(rel);
  };
  for (const k of KEEP) walk(k);
  return out;
}
function hashes(root = ROOT) {
  const o = {};
  for (const f of files(root)) { const b = fs.readFileSync(path.join(root, f)); o[f] = [crypto.createHash('sha256').update(b).digest('hex'), b.length]; }
  return o;
}
function note(root = ROOT) {
  const v = (fs.readFileSync(path.join(root, 'src/build.js'), 'utf8').match(/BUILD = '(pm-v(\d+))'/) || []);
  if (!v[1]) throw new Error('src/build.js has no BUILD like pm-v123');
  return { v: v[1], seq: Number(v[2]), native: NATIVE_MIN, files: hashes(root) };
}
const text = n => JSON.stringify(n).replace('"files":{', '"files":{\n').replace(/\],"/g, '],\n"').replace(/\]\}\}$/, ']\n}}') + '\n';

if (require.main === module) {
  const now = text(note());
  if (process.argv.includes('--check')) {
    const was = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (was !== now) { console.error('build-live: app/latest.json is not current (run: npm run live)'); process.exit(1); }
    console.log('build-live: app/latest.json is current');
  } else {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, now);
    const n = JSON.parse(now);
    console.log(`build-live: app/latest.json (${n.v}, ${Object.keys(n.files).length} files)`);
  }
}
module.exports = { KEEP, NATIVE_MIN, files, hashes, note, text };
