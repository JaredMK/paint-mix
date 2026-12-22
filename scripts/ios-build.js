'use strict';
// Every step from the web files to an Xcode project ready to run or archive, the same each time:
//   1. npm run build:app: the game's files into _app/,
//   2. npx cap add ios, the first time only,
//   3. scripts/ios-setup.js: signing, Info.plist, the privacy manifest, the icon and the launch screen,
//   4. npx cap sync ios: the web files and the plugins into the project.
//   npm run ios:build [-- --build N] [--open]
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const ROOT = path.join(__dirname, '..'), args = process.argv.slice(2);
const run = cmd => { console.log(`\n$ ${cmd}`); execSync(cmd, { cwd: ROOT, stdio: 'inherit' }); };
const i = args.indexOf('--build'), build = i >= 0 ? ` --build ${args[i + 1]}` : '';
// The packages this checkout asks for, at the versions it asks for (a pull can bring a new plugin).
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const lock = read('package-lock.json').packages;
const current = Object.keys(read('package.json').devDependencies).every(n => {
  try { return read(`node_modules/${n}/package.json`).version === lock[`node_modules/${n}`].version; } catch (e) { return false; }
});
if (!current) run('npm ci');
run('node scripts/build-app.js');
if (!fs.existsSync(path.join(ROOT, 'ios', 'App', 'App.xcodeproj'))) run('npx cap add ios');
run(`node scripts/ios-setup.js${build}`);
run('npx cap sync ios');
console.log('\nThe app is ready in ios/App (open it with: npm run ios:open).');
if (args.includes('--open')) run('npx cap open ios');
