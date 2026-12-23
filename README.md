# Perfect Palette


Formerly "Paint Mix" (the repository keeps that name).
Match the color by squirting red, yellow, blue, black and white into the bowl, then Mix. A spin-off of the Paint Mix
mini-game in Tic Tac Chaos (its color maths, scoring bands and table are copied from there, `src/mix.js`).

- **Endless**: a new color after every mix, no timer, no game over. A streak counts mixes of 80% or better; anything
  under resets it. The points fill the level's bar (100% = 5 with a "Perfect!" splash, 90%+ = 3, 80%+ = 2, 70%+ = 1; Endless only: Paintings shows no points, only each color's match and the stars at the end), and each level costs more than the last: 6 points to leave level 1, 2 more for every level after, 60 at most; the levels never end (`src/endless.js`). You start with red, yellow and blue;
  white comes at level 3 and black at 5 (the First paintings' five; no magenta or cyan since December 2026), each with its own moment, and the first color after
  it always needs the new paint. Between unlocks the targets get more involved (more paints, uneven amounts) and from
  level 8 the bowl holds 7, then 8 squirts. A target is always a recipe of the paints you have, so it can be mixed
  exactly. A player from before the unlocks keeps black and white.
- **Paintings** (called Gallery until pm-v261; opens at Endless level 6): eight coloring-book pictures, from 8 colors to 20 (`src/paintings.js`: flat SVG shapes drawn by
  hand, each color a recipe the bowl can make). One color at a time: match it, and the paint you actually mixed is
  brushed into its part of the picture. Finished, your version sits beside the original with its average match and
  stars (70 / 80 / 90%). The gallery keeps your best version of each; a painting left part way waits where it was.
- **Exhibits**: rooms of real art in the gallery, opened by finishing the eight paintings. The first is Japanese
  woodblock prints (`src/exhibit-woodblock.js`): twelve public-domain prints by Hokusai and
  Hiroshige, each a museum photograph of the print split into colors to mix (`tools/segment.py`, `tools/export.py`). An exhibit brings its own six pots, the pigments of
  the prints (bengara red, beni rose, yellow, Prussian blue, indigo and the cream of the paper; the new ones are in
  `src/mix.js`, `PM_EXHIBIT`), and opens with a card about them. To add an exhibit: a file like the woodblock one
  (`id`, names, `keys` for its pots, a `card`, its `paintings`, and `after`, the exhibit that must be finished
  first, none for the starters), listed in `src/exhibits.js` and in `sw.js`.
- A new paint in Endless brings a short lesson (`LESSON` in `src/endless.js`): the next five targets are small mixes
  (2 or 3 squirts) that each hold it, with a different partner each time, before the level's own recipes return.
- Works offline once loaded (service worker), installs to the home screen. Progress, the round in progress and the
  test-week stats live in localStorage. Long-press the title on the home screen for the stats, "Copy as text" and
  "Start Endless over" (two taps; the paintings and the sessions' log stay).
- Debug mode (`src/debug.js`), for testing: on the stats screen, tap the "Test stats" heading five times, or open
  the page with `#debug`. Switched on, the game plays on a test copy of the save (a striped strip at the top says
  so; tap it for the panel) and the real save is left alone: jump to any Endless level, see each color's recipe
  while mixing and tap it to fill the bowl, see the bowl's match as it fills, open every exhibit, skip a painting or
  a whole room to its last color, start the copy over as a new player. Only "Replace the real save with this test
  copy" (two taps) writes the real save, and it keeps a backup that "Put back the real save" restores.

- Brushes and coins (`src/econ.js`, the numbers in `ECON`): 10 brushes, in Paintings and in Endless. A miss
  (under 70%) breaks one, a 100% gives one back, and a broken one comes back every 20 minutes. With none left the
  game waits, or a full set costs 40 coins. Coins come from Endless levels (10 each) and from a painting's stars
  (10 a star, the first time). They also open an exhibit early (150). An exhibit with paints of its own starts with
  "Meet the paints": four small practice mixes with them, free the first time and 20 coins after that; they
  break no brushes and score nothing. The iOS app sells drop and refill packs
  (`src/store.js`). From Endless level 6 Paintings is the big home button and Endless a smaller
  Practice button.

Plain static files: open `index.html` through any web server. Deployed by GitHub Pages from `main`.
When you change a file, bump `VERSION` in `sw.js` so installed copies pick it up.

Fonts: Luckiest Guy and Comic Neue (SIL Open Font License 1.1), embedded in `src/fonts.css`.

## The iOS app

The same files in a native shell ([Capacitor](https://capacitorjs.com), as Tic Tac Chaos), bundle ID
`com.jarheadlabs.perfectpalette`. Everything that differs from the web page goes through `src/platform.js`: haptics
(the Taptic Engine's own styles), the share sheet (the picture written to the app's cache, then the system sheet),
the clipboard, and no service worker. The web page never loads Capacitor; in the app its native bridge provides
`window.Capacitor`. The app's files load nothing from outside (`scripts/build-app.js` refuses a build with an outside URL). Packs are bought
through the App Store (`src/store.js`, the `@capgo/native-purchases` plugin).

- `npm ci`, then `npm run ios:build` (Node 22+, Xcode 26): the web files into `_app/`, the iOS project's settings
  (`scripts/ios-setup.js`: team, version from `package.json` `appVersion`, a build number, Info.plist, the privacy
  manifest, icon and launch screen) and `npx cap sync ios`. `npm run ios:open` opens Xcode (scheme **App**).
- Live updates: an installed app takes the website's newer game by itself, without an App Store build
  (`src/liveupdate.js`, `scripts/build-live.js`, `app/latest.json`; see `docs/PROJECT_NOTES.md`). Only native changes
  need a new build.
- `npm run app-art` redraws the icon and the launch screen (`assets/app/`, `scripts/make-app-art.js`, Playwright).
- When the App Store page exists, put its URL in `APP_STORE_URL` (`src/platform.js`): the share message then carries it.
- `privacy.html` and `support.html` are the App Store's privacy policy and support pages (served by GitHub Pages).

## Sound, music and haptics
- Sound effects are real recordings, all CC0, packed into one file (`assets/sfx/sfx.mp3`, offsets in `src/sfx-map.js`, played by `src/sound.js`): paint scrapes, water, paper and wood from OpenGameArt.org (rubberduck, wubitog, Independent.nu), harp, marimba and soft piano from VSCO 2 Community Edition. Which recording plays where was picked by ear (Jared, 2026-12-17). `python3 tools/make-sfx.py <folder of the unpacked sources>` rebuilds the file and the offsets; the sources are not in the repository. `sounds.html` lets you choose sounds by ear. The first recording for each sound in `SLOTS` is the default. The game imports `src/sfx-opt-map.js` on every launch, so both the app and offline cache include it. Only the picker or a game with a saved pick downloads `assets/sfx-opt/options.mp3`. The same script builds both files. A pick is kept on that device (`paintmix.sfxpick`) and the web game plays it. The audio session is ambient, so the game mixes with an audiobook and the silent switch mutes it (`scripts/ios-setup.js` sets the same in the app's AppDelegate).
- Outside the museum, the calm tracks shuffle (`CALM` in `src/music.js`). In the museum, the Decorate sheet's Music tab lists the full catalog in every room and hall. Every player owns The Ancient Legend. Players can preview the other tracks for 15 seconds and buy them once with paint drops (`S.econ.songs`) for use in any hall, wing, or room. Rooms and wings can also inherit the parent hall's song (`S.tunes`).
- OpenGameArt music is CC0. The Ancient Legend, Eclipse Legion, Chasing Memories and Adventurer's Path are by vitalezzz. Ending Scene and New Sunrise are by nene. Determined to Fly is by OwlishMedia. Fantasy Grasslands is by Doge. Catmint and Forget-me-not are by Kistol. Sleepy Clouds is by Fupi. First Snow and Snow Drift are by Holizna.
- Five Armies, Inspired, and the recordings below are by Kevin MacLeod (incompetech.com) under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). The recordings below were re-encoded and level-adjusted. Gallery previews are excerpts with fades for the new tracks.
  - [Ishikari Lore](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100192)
  - [Senbazuru](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100821)
  - [Ripples](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100691)
  - [Suonatore di Liuto](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400023)
  - [Court of the Queen](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100728)
  - [Gaslamp Funworks](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100826)
  - [Gymnopedie No. 1](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100787)
  - [Achaidh Cheide](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100340)
  - [Enchanted Valley](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200093)
  - [Mystery Bazaar](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700005)
  - [Frozen Star](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100356)
  - [Frost Waltz](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100516)
  - Fairytale Waltz has shortened silence at the beginning and end. [Fairytale Waltz](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100232)
  - [Return of the Mummy](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700046)
- Settings (the gear on home, `src/prefs.js`): Sound, Music, Vibration, and in the app Brush alerts: a local notification when all brushes are back (`@capacitor/local-notifications`, no server).
