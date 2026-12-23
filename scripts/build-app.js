'use strict';
// The iOS app's web files: the game's own static files copied into _app/ (capacitor.config.json's webDir), as they are.
// Left out: the service worker (the app's files are already on the phone: src/platform.js skips registering it), the
// tools, the scripts and the native project. Every file the page loads is local, so the app plays with no network.
//   node scripts/build-app.js        (npm run build:app; npm run ios:build runs it)
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, '_app');
const { KEEP, hashes } = require('./build-live.js');   // the same files a live update is made of
// The build id Settings shows (src/build.js) must be the service worker's VERSION, so a tester reads one id everywhere.
const swV = (fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').match(/const VERSION = '([^']+)'/) || [])[1];
const bV = (fs.readFileSync(path.join(ROOT, 'src/build.js'), 'utf8').match(/BUILD = '([^']+)'/) || [])[1];
if (!swV || swV !== bV) { console.error(`build-app: src/build.js BUILD (${bV}) must equal sw.js VERSION (${swV})`); process.exit(1); }
// Check the same committed metadata shipped by GitHub Pages before packaging the offline copy.
require('node:child_process').execFileSync(process.execPath, [path.join(ROOT, 'tools/catalog.mjs'), '--check'], { stdio: 'inherit' });
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of KEEP) fs.cpSync(path.join(ROOT, f), path.join(OUT, f), { recursive: true });
// Nothing may reach the network: no http(s) URL in what the page loads (the SVG namespace, the App Store link in the share message, spectral.js's @see links in its comments and src/remote.js's Firestore address, the admin site's switches and play log, and the website's address in src/museum.js, the text of a museum visit link, never loaded, and in src/liveupdate.js, where the app looks for a newer game, aside).
const bad = [];
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(html|js|css|webmanifest)$/.test(e.name)) { const hits = fs.readFileSync(p, 'utf8').replace(/@see \{@link https?:\/\/[^}]+\}/g, '').match(/https?:\/\/[^\s"'`)]+/g) || []; for (const h of hits) if (!h.startsWith('http://www.w3.org/') && !h.startsWith('https://apps.apple.com/') && !h.startsWith('https://firestore.googleapis.com/') && !(/src[\\/](museum|liveupdate)\.js$/.test(p) && h === 'https://jaredmk.github.io/paint-mix/')) bad.push(`${path.relative(OUT, p)}: ${h}`); } } };
walk(OUT);
if (bad.length) { console.error('build-app: the app would reach the network:\n  ' + bad.join('\n  ')); process.exit(1); }
// The app's own files by hash, for the updater plugin: a live update copies every unchanged file from the app without reading it through.
const own = {};
for (const [f, [sha256, size]] of Object.entries(hashes(OUT))) own[f] = { sha256, size };
fs.writeFileSync(path.join(OUT, 'ota-builtin-hashes.json'), JSON.stringify({ files: own }));
console.log(`build-app: ${KEEP.join(', ')} → _app/ (offline: no outside URL)`);
