'use strict';
// The iOS app's web files: the game's own static files copied into _app/ (capacitor.config.json's webDir), as they are.
// Left out: the service worker (the app's files are already on the phone: src/platform.js skips registering it), the
// tools, the scripts and the native project. Every file the page loads is local, so the app plays with no network.
//   node scripts/build-app.js        (npm run build:app; npm run ios:build runs it)
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, '_app');
const KEEP = ['index.html', 'manifest.webmanifest', 'src', 'art', 'icons', 'assets/music', 'assets/decor.webp'];
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of KEEP) fs.cpSync(path.join(ROOT, f), path.join(OUT, f), { recursive: true });
// Nothing may reach the network: no http(s) URL in what the page loads (the SVG namespace and the App Store link in the share message aside).
const bad = [];
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(html|js|css|webmanifest)$/.test(e.name)) { const hits = fs.readFileSync(p, 'utf8').match(/https?:\/\/[^\s"'`)]+/g) || []; for (const h of hits) if (!h.startsWith('http://www.w3.org/') && !h.startsWith('https://apps.apple.com/')) bad.push(`${path.relative(OUT, p)}: ${h}`); } } };
walk(OUT);
if (bad.length) { console.error('build-app: the app would reach the network:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`build-app: ${KEEP.join(', ')} → _app/ (offline: no outside URL)`);
