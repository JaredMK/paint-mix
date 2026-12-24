'use strict';
// The iOS project's own settings, applied to what `npx cap add ios` generated, the same every time (npm run ios:build
// runs it; safe to run again). Plain files only (no Xcode, no network):
//   - signing: the team, automatic signing, the version (package.json's appVersion) and a build number, iPhone only,
//   - Info.plist: arm64, portrait only, the light appearance always (the page is light), no export-compliance question
//     (the app uses no encryption at all), the full screen, and why it may add to Photos (the share sheet's Save Image),
//   - the privacy manifest: no tracking; the anonymous play log (src/remote.js: a random ID for the install, what was
//     tapped and played) and a shared museum's copy, none of it linked to a person (the same as privacy.html and the
//     App Store's privacy label must say),
//   - the app icon and the launch screen from `npm run app-art` (assets/app/),
//   - the audio session: ambient, so the game's sound mixes with an audiobook or music and the silent switch mutes it.
//   node scripts/ios-setup.js [--build N]
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..'), IOS = path.join(ROOT, 'ios', 'App'), APP = path.join(IOS, 'App');
const PBX = path.join(IOS, 'App.xcodeproj', 'project.pbxproj');
const PKG = require('../package.json');
const TEAM = '2F7M8F9NBG';                         // the Apple Developer team (individual), as Xcode lists it
const BEGIN = '<!-- pp-ios-setup:begin -->', END = '<!-- pp-ios-setup:end -->';
const rd = f => fs.readFileSync(f, 'utf8'), wr = (f, s) => fs.writeFileSync(f, s);
const log = m => console.log('  ' + m);
const die = m => { console.error('ios-setup: ' + m); process.exit(1); };

function infoPlist() {
  const p = path.join(APP, 'Info.plist');
  let s = rd(p);
  s = s.replace(new RegExp(`\\s*${BEGIN}[\\s\\S]*?${END}`), '');
  s = s.replace(/<string>armv7<\/string>/, '<string>arm64</string>');
  s = s.replace(/(<key>UISupportedInterfaceOrientations<\/key>\s*<array>)[\s\S]*?(<\/array>)/, '$1\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t$2');
  s = s.replace(/(<key>UISupportedInterfaceOrientations~ipad<\/key>\s*<array>)[\s\S]*?(<\/array>)/, '$1\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t$2');
  const block = `
	${BEGIN}
	<key>ITSAppUsesNonExemptEncryption</key>
	<false/>
	<key>UIUserInterfaceStyle</key>
	<string>Light</string>
	<key>UIRequiresFullScreen</key>
	<true/>
	<key>NSPhotoLibraryAddUsageDescription</key>
	<string>Save your finished paintings to your photos.</string>
	${END}`;
  s = s.replace(/\n<\/dict>\s*<\/plist>\s*$/, `${block}\n</dict>\n</plist>\n`);
  if (!s.includes(BEGIN)) die('could not write Info.plist');
  wr(p, s);
  log('Info.plist: arm64, portrait only, light appearance, no export-compliance question, full screen, the Save Image reason (the share sheet saves a painting to Photos)');
}

const PRIVACY = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>NSPrivacyTracking</key>
	<false/>
	<key>NSPrivacyTrackingDomains</key>
	<array/>
	<key>NSPrivacyCollectedDataTypes</key>
	<array>
		<dict>
			<key>NSPrivacyCollectedDataType</key>
			<string>NSPrivacyCollectedDataTypeDeviceID</string>
			<key>NSPrivacyCollectedDataTypeLinked</key>
			<false/>
			<key>NSPrivacyCollectedDataTypeTracking</key>
			<false/>
			<key>NSPrivacyCollectedDataTypePurposes</key>
			<array>
				<string>NSPrivacyCollectedDataTypePurposeAnalytics</string>
			</array>
		</dict>
		<dict>
			<key>NSPrivacyCollectedDataType</key>
			<string>NSPrivacyCollectedDataTypeProductInteraction</string>
			<key>NSPrivacyCollectedDataTypeLinked</key>
			<false/>
			<key>NSPrivacyCollectedDataTypeTracking</key>
			<false/>
			<key>NSPrivacyCollectedDataTypePurposes</key>
			<array>
				<string>NSPrivacyCollectedDataTypePurposeAnalytics</string>
			</array>
		</dict>
		<dict>
			<key>NSPrivacyCollectedDataType</key>
			<string>NSPrivacyCollectedDataTypeGameplayContent</string>
			<key>NSPrivacyCollectedDataTypeLinked</key>
			<false/>
			<key>NSPrivacyCollectedDataTypeTracking</key>
			<false/>
			<key>NSPrivacyCollectedDataTypePurposes</key>
			<array>
				<string>NSPrivacyCollectedDataTypePurposeAnalytics</string>
				<string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
			</array>
		</dict>
	</array>
	<key>NSPrivacyAccessedAPITypes</key>
	<array/>
</dict>
</plist>
`;
// Game Center needs its entitlement; automatic signing turns the capability on for the App ID from it.
const ENTITLEMENTS = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>com.apple.developer.game-center</key>
	<true/>
</dict>
</plist>
`;
const ID = {
  privRef: '5A0F1A00C0DE0000000F0004', privBuild: '5A0F1A00C0DE0000000F0005',
  gcRef: '5A0F1A00C0DE0000000F0006', gcBuild: '5A0F1A00C0DE0000000F0007', entRef: '5A0F1A00C0DE0000000F0008',
};
function projectText(s, build) {
  const add = (marker, line) => { const head = line.slice(0, line.indexOf(' = {')).trim() + ' = {'; if (s.includes(head)) return; const at = s.indexOf(marker); if (at < 0) die(`project.pbxproj: no ${marker}`); s = s.slice(0, at + marker.length) + '\n' + line + s.slice(at + marker.length); };
  add('/* Begin PBXBuildFile section */', `\t\t${ID.privBuild} /* PrivacyInfo.xcprivacy in Resources */ = {isa = PBXBuildFile; fileRef = ${ID.privRef} /* PrivacyInfo.xcprivacy */; };`);
  add('/* Begin PBXFileReference section */', `\t\t${ID.privRef} /* PrivacyInfo.xcprivacy */ = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };`);
  const grp = s.match(/(\/\* App \*\/ = \{\s*isa = PBXGroup;\s*children = \(\n)/);
  if (!grp) die('project.pbxproj: the App group was not found');
  if (!s.includes(`${ID.privRef} /* PrivacyInfo.xcprivacy */,`)) s = s.replace(grp[1], `${grp[1]}\t\t\t\t${ID.privRef} /* PrivacyInfo.xcprivacy */,\n`);
  const res = s.match(/(\/\* Resources \*\/ = \{\s*isa = PBXResourcesBuildPhase;[\s\S]*?files = \(\n)/);
  if (!res) die('project.pbxproj: the Resources build phase was not found');
  if (!s.includes(`${ID.privBuild} /* PrivacyInfo.xcprivacy in Resources */,`)) s = s.replace(res[1], `${res[1]}\t\t\t\t${ID.privBuild} /* PrivacyInfo.xcprivacy in Resources */,\n`);
  // Game Center: the plugin's Swift file (GameCenter.swift, compiled) and the entitlements file.
  add('/* Begin PBXBuildFile section */', `\t\t${ID.gcBuild} /* GameCenter.swift in Sources */ = {isa = PBXBuildFile; fileRef = ${ID.gcRef} /* GameCenter.swift */; };`);
  add('/* Begin PBXFileReference section */', `\t\t${ID.gcRef} /* GameCenter.swift */ = {isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = GameCenter.swift; sourceTree = "<group>"; };`);
  add('/* Begin PBXFileReference section */', `\t\t${ID.entRef} /* App.entitlements */ = {isa = PBXFileReference; lastKnownFileType = text.plist.entitlements; path = App.entitlements; sourceTree = "<group>"; };`);
  for (const [ref, name] of [[ID.gcRef, 'GameCenter.swift'], [ID.entRef, 'App.entitlements']]) if (!s.includes(`${ref} /* ${name} */,`)) s = s.replace(grp[1], `${grp[1]}\t\t\t\t${ref} /* ${name} */,\n`);
  const src = s.match(/(\/\* Sources \*\/ = \{\s*isa = PBXSourcesBuildPhase;[\s\S]*?files = \(\n)/);
  if (!src) die('project.pbxproj: the Sources build phase was not found');
  if (!s.includes(`${ID.gcBuild} /* GameCenter.swift in Sources */,`)) s = s.replace(src[1], `${src[1]}\t\t\t\t${ID.gcBuild} /* GameCenter.swift in Sources */,\n`);
  const settings = { CODE_SIGN_ENTITLEMENTS: 'App/App.entitlements', DEVELOPMENT_TEAM: TEAM, CODE_SIGN_STYLE: 'Automatic', MARKETING_VERSION: PKG.appVersion, CURRENT_PROJECT_VERSION: String(build), TARGETED_DEVICE_FAMILY: '1' };
  let n = 0;
  s = s.replace(/(buildSettings = \{\n)((?:(?!\n\t\t\t\};)[\s\S])*?PRODUCT_BUNDLE_IDENTIFIER[\s\S]*?\n)(\t\t\t\};)/g, (m, a, body, z) => {
    n++;
    for (const [k, v] of Object.entries(settings)) {
      const line = `\t\t\t\t${k} = ${/[^\w./-]/.test(v) ? `"${v}"` : v};\n`, re = new RegExp(`\\t\\t\\t\\t${k} = [^\\n]*;\\n`);
      body = re.test(body) ? body.replace(re, line) : body + line;
    }
    return a + body + z;
  });
  if (n !== 2) die(`project.pbxproj: expected the app target's 2 build configurations, found ${n}`);
  return s;
}
function project(build) {
  wr(path.join(APP, 'PrivacyInfo.xcprivacy'), PRIVACY);
  wr(path.join(APP, 'App.entitlements'), ENTITLEMENTS);
  wr(PBX, projectText(rd(PBX), build));
  log(`project: team ${TEAM}, automatic signing, version ${PKG.appVersion} (${build}), iPhone only, PrivacyInfo.xcprivacy (anonymous play stats, not linked, no tracking)`);
}

// The launch screen: the launch picture (phone-tall, aspect fill) over the page's warm white, a fixed color (no Dark Mode change).
const LAUNCH_SLOTS = [['splash-2732x2732.png', 'launch.png'], ['splash-2732x2732-1.png', 'launch@2x.png'], ['splash-2732x2732-2.png', 'launch@1x.png']];
const LAUNCH_BG = '<color key="backgroundColor" red="0.94117647058823528" green="0.92941176470588238" blue="0.90196078431372551" alpha="1" colorSpace="custom" customColorSpace="sRGB"/>';
function art() {
  const icon = path.join(ROOT, 'assets', 'app', 'icon-1024.png'), launch = LAUNCH_SLOTS.map(([, a]) => path.join(ROOT, 'assets', 'app', a));
  for (const f of [icon, ...launch]) if (!fs.existsSync(f)) die(`${f} is missing: run npm run app-art`);
  fs.copyFileSync(icon, path.join(APP, 'Assets.xcassets', 'AppIcon.appiconset', 'AppIcon-512@2x.png'));
  LAUNCH_SLOTS.forEach(([slot], i) => fs.copyFileSync(launch[i], path.join(APP, 'Assets.xcassets', 'Splash.imageset', slot)));
  const sb = path.join(APP, 'Base.lproj', 'LaunchScreen.storyboard');
  let s = rd(sb);
  s = s.replace('contentMode="scaleAspectFit"', 'contentMode="scaleAspectFill"');
  s = s.replace(/<color key="backgroundColor" (systemColor="systemBackgroundColor"|red="[^"]*" green="[^"]*" blue="[^"]*")[^/]*\/>/, LAUNCH_BG);
  s = s.replace(/<image name="Splash" width="\d+" height="\d+"\/>/, '<image name="Splash" width="430" height="932"/>');
  wr(sb, s);
  log('icon (1024, single size) and launch screen from assets/app/');
}

// AppDelegate.swift: the audio session made ambient as the app starts (iOS's default for a web view is playback,
// which would stop the player's audiobook and ignore the silent switch), and made active again each time the app comes
// back to the front (iOS lets it go in the background, and the game's music came back silent).
const WAKE = '        NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { _ in\n            try? AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default, options: [.mixWithOthers])\n            try? AVAudioSession.sharedInstance().setActive(true)\n        }\n';
const AUDIO = '        try? AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default, options: [.mixWithOthers])\n        try? AVAudioSession.sharedInstance().setActive(true)\n' + WAKE;
function audio() {
  const f = path.join(APP, 'AppDelegate.swift'); let s = rd(f);
  if (!s.includes('import AVFoundation')) s = s.replace('import UIKit\n', 'import UIKit\nimport AVFoundation\n');
  if (!s.includes('setCategory(.ambient')) s = s.replace(/(didFinishLaunchingWithOptions[^{]*\{\n)/, `$1${AUDIO}`);
  if (!s.includes('didBecomeActiveNotification')) s = s.replace(/(setActive\(true\)\n)/, `$1${WAKE}`);
  if (!s.includes('setCategory(.ambient') || !s.includes('didBecomeActiveNotification')) die('AppDelegate.swift: could not add the audio session');
  wr(f, s); log('audio session: ambient (mixes with other audio, obeys the silent switch)');
}

function main() {
  const args = process.argv.slice(2), i = args.indexOf('--build');
  if (!fs.existsSync(PBX)) die('no ios/ project: run `npx cap add ios` first (npm run ios:build does)');
  if (!PKG.appVersion) die('package.json has no appVersion');
  const build = Number(i >= 0 ? args[i + 1] : process.env.IOS_BUILD || new Date().toISOString().replace(/\D/g, '').slice(2, 12));   // (YYMMDDHHMM: rises with every build)
  if (!Number.isInteger(build) || build < 1) die('--build must be a whole number');
  console.log('ios-setup:');
  infoPlist(); project(build); art(); audio();
}
if (require.main === module) main();
module.exports = { projectText };
