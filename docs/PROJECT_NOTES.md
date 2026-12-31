# Perfect Palette: project notes

The rules any coding assistant (Claude, ChatGPT/Codex or other) follows in this repo. Current state only. When Jared makes a new decision, add it here in the same PR as the change, and delete anything it replaces.

## The game in one paragraph

Perfect Palette (repo `paint-mix`, App Store name "The Perfect Palette") is a mix-to-match color game. Tap pots of paint into a bowl, mix, and score by how close the mix is to a target color. **Paintings** is the main mode: each painting is a set of colors mixed one by one, each painted onto the picture as it is mixed. Paintings live in **exhibits** (rooms), which hang in a 3D **museum** the player walks through and decorates. **Endless** is the practice mode. Plain static web app (PWA on GitHub Pages) wrapped for iOS with Capacitor. Works offline.

## Copy and tone (every player-facing word)

- Short and plain. No AI-sounding text, no over-explaining, no hints the screen already makes obvious. If a line can go, it goes.
- No grey helper text on mix screens. The only exception is Endless's first "Match the color on the card".
- **American spelling: "color", never "colour"**, in code, text and comments.
- Paint drops are the currency's shown name (code still says `coins`).
- Painting share text has no link until the iOS app is live; then add the App Store link (never the website). Museum visit links may carry the website link.

## Mixing and paint rules

- Mixing is **spectral.js** (`src/spectral.js`, `src/mix.js`). Every pigment has a fitted `SPEC` strength and a one-line `PM_ABOUT` description. A new pigment needs both.
- The bowl holds **8 squirts everywhere** (every Endless level, every painting `cap: 8`).
- **Two-step mix is the default**: the first press is "Mix" (shows the color, no score, those squirts lock), the second is "Finish" (scores). Finish skips the second mix when all the paint is already mixed. A try that is already 100% scores at once. The one-step switch lives only in Debug tools.
- The swirl is a stir drawn on a canvas over the mix (`src/swirl.js`, started from `render()` whenever a mix with new paint plays): the squirts fold into streaks, soften, and end on the exact computed color, in the same 760 ms as before so sound and scoring timing are unchanged. It starts from the pre-mixed color when paint is added after the first Mix. No new paint means no swirl. With reduced motion or no canvas the older SVG arms play instead. Not yet checked on an iPhone.
- The paints lie on a palette (`src/palette.js`, `.pal`; decided 2026-12-22): match card, mix (a puddle, no bowl), result line and the paints as dabs on one board, large enough to meet the painting above it. The board is walnut so pale paints show; the mix lies in a hollow carved in that same wood (`hollow()`, a shade over the board's own grain), which stays put when the paint slides to the match card. MATCH and the recipe run along the top of the target, and Endless's scoring key sits under the palette. The outline has a thumb hole well inside the wood at the upper right (cut through, the page shows in it) and a deep notch in the edge under it: that pair is what makes it read as a palette. The result line keeps left of the notch, its cream words being lost off the wood. The match card, shadow included, stays on the wood at every size. After a mix in Endless a copy of the color travels up from the hollow onto the target (`flyDab` in `src/app.js`) and hangs over its lower edge there and in the daily, so a close match can still be told apart (2026-12-29), as the paint slides to the card in paintings. The paints, card and hollow are sized to fill the board; after changing any of them, check names and text at 320x568 to 430x932 with 3 to 7 paints. Also, the result line has a band of its own between the mix and the paints (`--band`, `--say` in `.pal`): text never touches a paint, a name never leaves the board. In Endless the target fills the space a painting would take (`.tgt`), and the mix takes the match card's room. Endless, paintings and Meet the paints share it. Duet uses it too; so does home; tins stay on unlock cards and the paint guide.
- Jared's paint rules. Check after ANY mixing, pot or recipe change with `node tools/audit-paints.mjs` (exits 1 on failure):
  1. Every painting color can be made from its room's pots within the bowl.
  2. No two colors in one painting are more than 92.5% alike.
  3. Every pot in a room is needed by its paintings.
  4. No pots overlap: no two similar shades, and no pot the room's other pots can mix.
  5. A color that is plainly green, blue, red, yellow or violet uses the room's pot of that color when a mix with it is 95%+ of the old color and merges don't change.
- A new pot must not be mixable from red, yellow, blue, black and white. Existing Indigo, Ochre, Gold leaf and Olive tint may be approximated from those five off-shelf paints but are indispensable on their actual shelves. The audit distinguishes off-shelf advisories from within-palette failures, checks original recipes and enumerates exact RGB witnesses for every target. Run `node tools/test-paint-mixing.mjs` and `node tools/test-paint-display.mjs` for mix hue, ratio progression, pot colors, two-step swirl and practice names. Practice uses the exhibit’s own pigment names; disabled pots retain their actual paint color.
- Each room's pots are its period's real pigments, with room-specific names (`card.pots[k]`, `card.about[k]`). Don't borrow pots from other rooms just to make a palette work.

## Scoring

- Endless: 100% = 5 points with a "Perfect!" splash, 90–99% = 3, 80% = 2, 70% = 1 (Jared, 2026-12-22; 95 and 85 before); 80% keeps the streak, under 70% = a miss ("Miss", including 0%).
- Gallery paintings show **only the match %**. No recipe, no reveal. Below 90% one gentle hint names a specific addition, removal, or swap if it fits in the bowl and improves the score. Never "so close".
- Endless shows the recipe after each mix. A painting below 100% waits for Next; 100% advances by itself.
- Stars per painting at 70/80/90%. Frames by stars: 1 wood, 2 silver, 3 gold. The original shows in a plain dark frame.
- Painting mixes earn level XP (same scale as Endless). Streaks are Endless only.
- Level 1 costs 10 points, +2 per level, capped at 60. Level-up pop-ups stay.

## Endless

- Starts red/yellow/blue; white at level 3, black at level 5. No magenta or cyan. After an unlock, 5 small lesson mixes use the new paint.
- A new player's first two targets are orange, then green.
- Mixed difficulty: every level from 2 keeps at least 25% easy targets (`TIERS`, `LEVELS[].w` in `src/endless.js`).
- A "Paints" picker practices any open exhibit's palette; its targets start easy and climb with good mixes, capped at player level. The picker uses an in-game card with palette swatches and marks the current choice.

## Today's Color (the daily's own site, `daily/`)

- Jared, 2026-12-31: the daily as a standalone website, totally separate from Perfect Palette but for a link at the bottom, polished like a NYT puzzle, quick to start, made to spread. He then asked for "a little more character" and the name Smidge; the name waits on him, because the check that night found a US trademark and other daily games called Smidge. The save's key and the cache keep the `todayscolor` name whatever it is called, so no record is lost.
- The day's color is one dry, matte coat (Jared, 2026-12-31: "dry single layer paint"): no shine, drips or bevel (read as too wet) and no torn or zigzag edges (read as crumpled paper). `daily/coat.js` lays it on in a few thick strokes of a wide brush, each put down at one end and run dry at the other, with broad bristle marks (Jared, same day: the hair-thin strokes were wrong, "thicker strokes"), perfectly flat round the mixing round, where colors are compared; the result's strokes are the same, one a try. The round you mix in is painted by hand too: an uneven edge, never a true circle (`round` in `daily/app.js`, `--blob0`, `--rimc`; Jared, same day). The paints to pick from are the one wet thing, since that is the paint you draw from: smooth puddles of paint with a soft wet light, no brush ridges (Jared: daily-8's ridged dabs looked like "ridged potato chips") and no spirals (`dab`); a squirt in the round keeps a small wet light. Behind everything, Perfect Palette's flat pale splotches on warm white (`bg.webp`, `bg-wide.webp`, drawn by `tools/daily-site-bg.mjs`). The paints stay big beside the massive color field.
- The share picture (`daily/card.js`): one wide stripe a try, each lying a little over the one above, and every stripe carries its % however many tries there are (Jared, 2026-12-31: thin separate lines with no scores were wrong; he liked the game's overlapping stripes).
- No instructions on the board beyond "Tap a paint to start": the rest is in How to play (Jared, same day).
- No face: eyes on the mix were tried for one build and taken out (Jared, 2026-12-31: by "character" he meant personality in the look, not a character). It says a word or two after each mix (`saysOf`); "Just a smidge off" is for 95 to 99% only.
- How to play: a small looping demo in five captioned steps (`demo`), the goal first ("Mix paints to match the target color."), with back and forward buttons, then two short plain lines (all Jared, 2026-12-31; the first text read as if AI wrote it; he cut "Every mix is a try."). A step reached with the buttons repeats until they are tapped again (Claude's pick). No cleverness, no explaining why.
- `daily/` holds everything and imports nothing from `src/`, so it can move to its own domain as it is (it links to `../` for the game, its icon and the privacy page: change those then, and the addresses in `index.html`'s meta tags). Records live per address: moving it loses streaks unless they are carried over.
- Same days, mixing, scores, tries and hints as the game's daily; `tools/test-daily-site.mjs` holds them equal. `daily/mixes.js` is every possible mix, worked out ahead (`tools/daily-site-mixes.mjs`), so no mixing code ships. After any change to the paints, the mixing or the days: remake both.
- The look: white page, black type (Schibsted Grotesk), the day's color as a field, the mix in a dish on it whose rim fades, so a close match disappears. At 100% the color floods the page and the tries paint themselves in.
- The calendar (Jared, 2026-12-31, picked from mock-ups: "tiny month" and "brush strokes"; it has to be "something players will want to keep filling out"). Beside the title, a tiny month: a dot a day, in that day's color once matched, gray if missed, a ring for today; it takes no height from the color. A tap opens Your colors: streak, colors, average tries, then every month, each week one brush stroke (`coat` with a `tint`) that runs from day to day; a missed day breaks the stroke, today is a dashed ring. When a color is matched a drop of it flies up and lands on today's dot. All in `daily/cal.js`, counted from the saved record (`S.log`), nothing new saved. `?preview` shows a made-up history. Not built (Claude's picks, Jared can ask): tapping a day to see its color, the streak beside the tiny month.
- It opens on the board, never on a menu or a rules pop-up. A first visit on a phone that has Perfect Palette's web save brings the daily record along once.
- The build is at the foot of How to play and of the result. `daily/?preview` plays another day's color with nothing saved or counted: the way to see a change once today's is solved. An open page loads a new build by itself.
- Before merging a change in `daily/`: `node tools/daily-site-bump.mjs`, then the test. Its service worker is its own; the game's leaves `daily/` alone.
- The admin page shows it under Platform > Today's Color; its plays never count in the game's numbers.

## Daily color

- One color a day, the same for everyone, new at local midnight, offline (decided 2026-12-22). `src/daily.js` holds the baked list of days: **never reorder it**, only `tools/daily-list.mjs` writes it. Day 0 is December 22, 2026.
- Every Mix is a try and shows its match; then add paint or Clear the bowl, with no limit, until 100%. A tap on an earlier try puts its paints back on the palette to go on from, spending no try. The score is the number of tries. One play a day.
- The first paintings' five paints for everyone, whatever is unlocked. No brushes, points or streak at stake.
- Hints (Jared, 2026-12-23): a Hint button after the 8th try and one more hint every 2 tries until the color is matched. Pressing it (never by itself) puts one right splash of the recipe on the palette and locks it: Undo, Clear and going back to an earlier try leave it there. `D.hints` holds the splashes. With every splash of the answer locked in, it mixes by itself and the puzzle ends there (Jared, 2026-12-24); that mix is a try. Taking a hint spends no try. Each hint is a * after the % of the next mix, in the share text and the picture, with a small "* hint" key. Not in the endless daily test.
- A hint keeps the paints already on the palette and adds the locked splash to them (a full bowl gives up its last unlocked splash); everything lies unmixed again, ready to mix. A new player whose first screen is the Daily gets Endless's pointing hand on a pot. Both Claude's picks, 2026-12-24, pm-v267; Jared can reverse them.
- The screen's title is "Today’s Color • Dec 29", on the play screen and the result (Jared, 2026-12-29: a real title, not gray text beside the tries).
- When matched: the share picture, then the player's record as Wordle keeps it: played, average, streak, best streak, a bar for 1 to 9 and 10+ tries, today's in green (`S.dailyLog`, `dailyStats`).
- Share sends the picture, on the result and on home's done row (Jared, 2026-12-28; the text before). The second button, Text, copies the result as Wordle does: `Perfect Palette #N`, the tries, a row of the nearest emoji square a try, one square per full 20% (`dailyText`); past 12 tries, the first 5 and last 6. Only the text carries the link.
- The share picture (`src/dailycard.js`): a brush stroke a try, longer the nearer it came, the day's color flooding the foot. No recipe, no small print under its title, no link on it.
- Home: the logo label lies on the big walnut palette, the five paints under it (Jared, 2026-12-22; no jars or shelf). A tap on a paint recolors PER, the next FECT. The logo is only `src/wordmark.js`, so a new one drops in there. The palette keeps its upright shape; on phones up to 780px tall the day card and the museum's banner give it height, so the name reads (Jared, 2026-12-28, picked over a palette on its side).
- One name for each place (Jared asked for simpler names, 2026-12-23; the words are Claude's pick). Players see: **Paintings** (the list where you pick what to paint), **Your museum** (the 3D place), **Lobby** (its middle hall), **North/South/East/West wing**, **exhibits** (the rooms). Never "gallery", "great hall" or "your hall" on screen. Older notes here and the code still say Gallery (= Paintings) and great hall (= Lobby).
- Home (Jared, 2026-12-23, "Daily on top"): today's color is the big card on top for everyone, then the museum's banner, then Paintings and Endless. Before level 6: Endless, then the locked Paintings button. Once matched, the daily moves to the very bottom as a flat done row ("Solved in N tries", Share) and what was under it moves up; the card is back at local midnight. Test: `node tools/test-home.mjs`, `node tools/test-daily.mjs`.
- No "While you were away" pop-up (Jared, 2026-12-23): the visitors' drops wait in a jar on the museum's banner, on home and in the Gallery, up to 24 hours of them; a tap collects. Never show how many visitors make a drop there.
- The Daily's copied text ends with the website link `?daily`, which opens today's color at once (Jared, 2026-12-23). Painting shares still carry only the App Store link.

## Test games (a test, 2026-12-22)
- Jared asked for two experiments to try with friends: the daily puzzle played endlessly, and three mixes per color. Neither is part of the normal game.
- A link ending in `?test` (or Debug tools > Test games) opens the choice: 2 mixes, 3 mixes, Endless daily. Home then has a "Test games" button until "Stop testing", which puts two mixes back.
- 2 and 3 mixes are the real Endless and save (`prefs.mixes`; the Gallery follows it). Debug tools > "Mixes per color" goes up to 4. A mix before the last shows its color only, never a %.
- Endless daily (`S.dend`) uses the daily's recipe list, never today's color or the next month's. It costs no brushes and gives no points, and never touches the real daily result or streak.
- Test: `node tools/test-lab.mjs`.

## Paintings and exhibits

- Paintings unlocks at Endless level 6.
- **First paintings**: 8 starter paintings, always open. Every shade has its own color (generated by `node tools/split-first.mjs` from `RAW` in `src/paintings.js`; rerun it after any starter edit).
- The first finished starter painting gives the player a museum preview. No paintings can be hung and no exhibits are shown or bought until two distinct starters are done. Then the player hangs both, walks into the hall, and picks one free Apprentice exhibit with five paints (so not Woodblock prints or Abstract Art). The exhibit opens in the same arch marked “Coming soon.” The rope and sign clear, then the exhibit’s painting list opens with its info card.
- After the museum introduction, the results screen offers “Hang it in your museum” and “Choose next painting.” Choosing the next painting hangs the finished work in its exhibit frame and opens the exhibit’s painting list. When that exhibit is complete, it opens the Gallery.
- After that, every exhibit is bought with paint drops (flat price for now, `ECON.exhibit`). Exhibits have no order; buy and paint any of them in any order.
- Every exhibit has at least 8 paintings.
- **Real artwork only**, never hand-drawn or cartoony art for exhibits. Public domain only (US: published before 1931). Avoid copyrighted modern work (Matisse cut-outs, Warhol, Hilma af Klint, Kupka, Sonia Delaunay). Credit title, artist and year.
- Real paintings keep the original's proportions and are built with `tools/segment.py` then `tools/export.py`. Colors are merged at 92.5% similarity. Every new real painting goes in `tools/focal.json` and through `tools/focal.py` (its special part is painted last).
- Run `node tools/catalog.mjs` after changing traced artwork or mixing rules that affect its colors. `src/catalog.js` gives the app its recipes and save indices at startup. Drawing loads the traced paths as needed. The app build checks that the catalog is current.
- A visibly separate object never shares a color id with a background region.
- Difficulty: Apprentice (<60), Artisan (<70), Master (70+), computed from recipes in `src/exhibits.js`. Gallery and rooms are sorted easiest first (display only; data order stays). Level tags show only where a room's levels differ.
- No progress counts on Gallery tiles ("3 of 8", color counts). Home's Paintings button shows "N completed".
- Exhibit cards: name, the say line, the paints. No badges, no date/artist line.
- **Inserting a color mid-list or replacing a painting's colors shifts saves**: add a save migration (see `PT_ADDED`/`ptMend` and `PT_REAL` in `src/app.js`).

## Economy

- New players have free brushes for six wall-clock hours from first opening the game, including offline time. The Shop shows the remaining time; neither scored mode breaks a brush or charges for a refill during this window. Older saves do not get a new welcome period. No completion drop bonus.
- `src/econ.js` `ECON`: after the welcome period, 7 brushes (10 until pm-v228), one returns every 20 minutes. Only a miss (under 70%) breaks a brush, in Gallery and Endless. No brush back for a perfect mix.
- Brush Refills restore all 7 brushes and have their own inventory. Earn one at each new multiple of five levels and for every exhibit opened, including the free Apprentice exhibit. Existing saves start with zero refills and earn them from new progress. The shop shows the balance. Out of brushes (Jared, 2026-12-29): the player stays on the mixing screen, never sent home. The paints and buttons are locked, and an empty can keeps shaking in the top bar with "Refill in N min" (the next brush), in the level's and wallet's place. A tap on the can opens the card with "All brushes restored in H:MM" and one tap to use a refill. The screen unlocks by itself when a brush is back. Test: `node tools/test-out-of-brushes.mjs`.
- Nothing priced in drops is ever greyed out; tapping something unaffordable opens the drop shop.
- Drop packs: 200 / $0.99, 1300 / $4.99, 8100 / $19.99. Refill packs: 1 / $0.99, 7 / $4.99 (30% bonus), 40 / $19.99 (100% bonus). No unlimited brushes. Sold in the iOS app only (`src/store.js`, `tools/test-purchases.mjs`); product ids are in `SHOP` (`src/econ.js`) and must match App Store Connect. Packs are consumables: once used or once the app is deleted they can't be restored.
- The Shop keeps to four colors (ink, parchment, sand, green), the two game fonts and three type sizes (24, 18, 14). Only the symbols bring other colors: a brush, a refill (brushes in a green cup) and a paint drop.
- Museum decor, wall paint, finishes, floors, ceilings and lettering are bought per exhibit. Charm (nicer rooms) earns more from visitors, room by room. Shared wall paint, wall finish, floor and ceiling upgrades in the great hall and wings cost three times the exhibit price. Hall-exclusive doors and centerpieces and music keep their existing prices.
- Standard wall paint costs 60 drops. Parchment, Ink black and Terracotta cost 90 each. Malachite costs 180. Limewash costs 160 and Glazed tile costs 200. Glazed tile covers the lower wall and raises paintings like Panelled. Premium wall finishes are Walnut boiserie (400), Venetian plaster (450), Silk damask (550), and Marble (700).
- Poster lettering is free. Standard fonts cost 40 drops, Cormorant costs 60, and Bodoni and Cinzel cost 80 each. Lettering applies to the exhibit title and its artist and date lines.
- Pale oak and Walnut cost 50 drops each. Parquet costs 150, Stone 350, Terrazzo 450, and Checkered tile 500.
- The Ceiling category offers As built for free, Warm plaster for 90 drops, Midnight blue for 150, and Gilt coffers for 300. Each exhibit, the great hall, and each wing can choose its own ceiling. The preview frames the ceiling.
- Each exhibit has a Lighting tab with separate, independently purchased moods and fixtures. Moods: Daylight free, Warm 100, Dramatic 200, Evening 300. Fixtures: As built free, Brass sconces 150, Picture spotlights 250, Crystal chandelier 600. Both are previewed in the room, bought per exhibit, and can be combined.
- The great hall and each wing can have their own wall color, wall finish and floor. A wing’s floor continues through the passage from the great hall. Hall finishes use the exhibit catalog at three times the price, scaled to the larger architecture.
- Decor uses a permanent catalog at regular prices: no daily deliveries, rotating offers, or Rare/Today tags. All pieces are available at their listed prices.
- Exhibit gifts can be bought for 120 drops from any room, even before their exhibit opens. Players still earn a free copy for painting half of that exhibit. Premium decor includes the Velvet settee, Stone urn and Globe. Higher-priced pieces include Three plinths, Marble bust and Persian rug. Golden sun costs 600 and Crystal diamond costs 750. Great Hall centerpieces include Marble urn (225), Gilded orrery (475), and Crystal obelisk (725).
- The Music tab offers a room-specific song or the same song as its hall. A wing can use its own song or inherit from the great hall. Rooms and halls show the same music catalog in the same order, with the equipped song first. Songs can be previewed and bought in any room or hall, and each purchase is available throughout the museum. Song rows use the same typography as the other Decorate tabs and say "Use" or "✓ In use". Everyone owns the default song.

## Museum (3D hall)

- three.js source in `hall3d/src`. Build with `cd hall3d && npm run build`, which writes `src/hall3d.js`. Check the build output: tests can pass against a stale bundle.
- The museum is built again whenever its plan changes, including opening and closing Decorate (`World.build` in `hall3d/src/build.js`), but a room that is as it was keeps its shapes: only the halls and the changed room are made again. `roomKey` is everything a room's look comes from, so **a new thing that changes how a room is drawn must be in the plan's room (`w`) or in that key**. `node hall3d/test/rebuild.mjs` checks a rebuild against one from nothing. Visitors are meshes of their own. Lettering is redrawn only where the words changed, or once a font arrives (`reletter`).
- The small copies of finished paintings on the museum's walls are kept on the phone (`src/hallpics.js`, IndexedDB `paintmix.pics`), named by build, painting and colors, so they appear at once instead of being drawn again each visit. They are only a copy: losing them loses nothing.
- Only what can be seen through the arches is drawn (`World.cull` in `hall3d/src/build.js`). Each half of a passage between halls is its own zone (`pass:<wing>` and `pass:<wing>:in`), drawn as soon as its near arch is in view; the hall beyond needs the far arch in view too. To check a change, compare pixels with `world.cullOn` on and off (with it off the garden pokes through the South passage: that is expected).
- The great hall plus up to four paid compass wings. Halls can hold any number of exhibits and may be empty. New exhibits open in the great hall. Players can buy wings to arrange exhibits across halls and decorate each hall separately. Unused bays are solid walls. A wing that has not been bought has no sign in the museum: its side of the great hall is a plain blind arch, an empty spot. The player can put an exhibit there for free (saved as `hall.spots`, one per side; other exhibits never fill it by themselves) or buy the wing. Buying a wing moves an exhibit standing there to a regular spot. The wing's sign appears when it is bought. The Coming soon arch is used for the first free exhibit. The Exhibits button offers Add exhibit and Arrange exhibits. In Arrange exhibits, each open side says Empty spot; a tap offers an exhibit or a wing. Moving exhibits and swapping two of them is free and never asks first (Jared, 2026-12-22). With an exhibit picked up, the halls it can go to are only on the map and in the row of halls, never repeated as extra buttons.
- The Exhibits sheet names every hall joined to the one you stand in on its map, and lists all the halls first, then each hall's rooms under its name (Jared, 2026-12-22).
- Each wing has Height options: Level free, Raised 300 drops, Lowered 300 drops. A short staircase of six steps raises or lowers the wing by 0.9 m; each option is per wing and previewed from the connecting hallway.
- A fresh 3D museum visit starts outdoors, approaches the front door, and walks inside after the doors open.
- Lobby > Doors offers As built for free, Carved oak for 450 drops, Bronze doors for 950, Gilded doors for 1800, and Opal and gold for 2600, Roman triumphal arch for 3500, Gothic cathedral portal for 4500, and Imperial gates for 6000. The three monumental upgrades change the entrance shape and scale. The chosen front doors show in shared museum visits. The outdoors is a museum plaza with refined stone paving and landscaping.
- Decorating happens in the room (try before you buy). Pick a decor location in the dock, without on-screen placement arrows or glowing markers. The Paintings dock says "Tap a painting below to move it." Walls > Paint shows the room's default wall color on the "As built" swatch. Empty frames have no title; a tap picks a painting. Previewing decor, finishes, flooring, ceilings, lettering, paint, or music keeps the catalog order and scroll position. An equipped choice can lead the list.
- The dock location picker uses Far left, Far right, Back left, and Back right corner, Left wall and Right wall.
- Visitors retain their cartoony design with seven distinct personalities and 299 witty contextual lines. Everyone in view breathes, looks about, shifts their weight and has small habits (leaning in, pointing, nodding), and several at a time wander from picture to picture, also while the player walks (Jared, 2026-12-22: they looked frozen). They turn to the player when tapped, and sometimes draw a nearby visitor into the conversation. Reduced motion is respected. Visitors leave paint drops for up to 24 hours while the game is closed.
- Walking into a room never restarts its song.
- "Paint more" (gold, under the corner arrow) opens the next unfinished painting: one already begun, else one in the room you stand in, else the easiest open room; all painted, it opens the Gallery. The small arrow in the corner leaves: the player walks to the doors. No "Way out" heading above the front door.
- The Exhibits button shows each room’s name directly on the map for the current hall.

### Special guests

- After the first museum walk, a hanging painting can bring one of 12 guests. Existing saves and automatic hanging count. Four are in First paintings. Each signs the Guest book and leaves a unique, movable gift that is never sold. The book opens only in the hall, from its stand or from a guest's own link; never from the list of exhibits or a button in the bar (Jared, 2026-12-22). The book is one scrolling list, no pages. A guest not met yet is only a silhouette, with no text (Jared, 2026-12-22).
- Each guest has four dated entries on one page. After one to three completed Gallery paintings (the number is drawn again after each visit), including full repaints, comes the guest who has waited longest with an unfinished story. A visit is queued even if the player keeps painting. One guest at a time in the room, no deadlines or interruption. Endless, individual mixes, merely opening results, and debug completion shortcuts never advance returns.
- A guest also drops in when a painting close to the one they came for is hung: the same artist or the same subject, listed with their line under `near` in `src/guests.js`. They stand beside it and leave a note about it, outside the usual gap and the four entries. One drop-in at a time, only for a painting hung after that guest was met, once per painting.
- Anything meant to scroll by finger needs the class `scroll`: `app.js` stops touch drags everywhere else. A mouse wheel does not show the difference.
- The guest book shows no totals or countdown. Trying a gift in a spot brings the camera close to it.
- The guest book also stands on a lectern just inside the great hall, on the right as you come in (`hall3d/src/guestBook.js`, `plan.book`). Tapping it walks up, turns to look down at it, and only then opens (`faced` in `nav.js`). Without 3D the flat hall has a Guest book button instead. It is there once the first tour is over, never on a visit link.
- Special guests keep their signature pose but move in it: each has a habit of their own (`WAYS` in `hall3d/src/guestMotion.js`), and those who can stroll a few steps and back. The joints are marked in the guest models (`guestRig.js`) and bent on the graphics chip. They stop for a player who comes close or taps. Tap one for a link below the artwork. Visit links carry placed gifts but no private guest book, pending visits or rewards.
- Requests are optional. Guests cover the requested purchase directly through their request, even with an empty wallet. Confirm changes before applying them. Pay the tip once even if the player already met the request. Kit’s Van Gogh invitation waits for the free Apprentice choice. The sponsored exhibit grants its usual Brush Refill.
- Guest indices in `src/guests.js` are permanent. Each also identifies a pose, a handwriting style, and a gift (`sg0` through `sg11`). The guest models and gift geometry live in `hall3d/src`. Run `node tools/test-guests.mjs`, `node hall3d/test/gifts.mjs` and `node hall3d/test/guest-book.mjs`. Museum browser tests seed saves on the incoming page because the outgoing page saves on hide.

## Sound, music, haptics

- Sound effects are recorded CC0 clips in one sprite (`assets/sfx/sfx.mp3`, `src/sfx-map.js`, made by `tools/make-sfx.py`). **Never synthesized tones.** Jared's taste: quick, low, soft, relaxing.
- Calm CC0 tracks shuffle outside the museum; epic songs play only in the hall.
- Separate switches for sound, music, vibration, notifications. Refill alert is a local notification.
- The sound picker page (`sounds.html`) stays until Jared says he's done. When he picks, move his picks first in `SLOTS` and their clips into `CLIPS`.

## Game Center (iOS app only)

- 15 achievements and one leaderboard, the longest Endless streak. No multiplayer. The list is `src/achieve.js`; `src/gamecenter.js` sends, `ios/App/App/GameCenter.swift` talks to Apple. The website has no trace of it.
- Achievements are read from the save, so past play counts and anything missed offline goes later. Streaks touched by debug tools don't count, and nothing is sent while debug mode is on.
- Quiet: nothing while mixing or painting, Apple's banner only for a single new achievement on a menu screen, and Apple's sign-in shows only from Settings > Game Center.
- **An achievement's ID never changes, and its points can't change once live.** After editing the list: `npm run achievement-art`, `node tools/game-center.mjs` (writes `docs/game-center.md`, what to enter in App Store Connect), `node tools/test-game-center.mjs`.

## UI rules

- Every screen uses `topBar(...)` in `src/app.js`.
- Tap outside a popup closes it: a new popup needs a line in `OFF_CARD`.
- Class names `.big` (buttons) and `.top` (header) are taken; don't reuse them.
- Settings shows no credits: they are behind the small About button at its foot (Jared, 2026-12-22). New music or art that needs crediting goes there.
- Test at 390×844 and 360×640.
- TikTok Duet mode uses the home screen’s paint-splash background for both recording frames. Top/bottom is 9:8 and side by side is 9:16. Both mix on the palette (2026-12-22): top/bottom has the match card on the wood, side by side has the large target above it as Endless does. The score only shows after Finish, where the paints were.

## Promo videos

- The launch teaser is in `promo/teaser/` (its `README.md` has the cut, the formats and what is not checked; `rig/` the scripts that filmed it). The folder is not part of the game: it is outside `sw.js`'s `FILES` and the app's `KEEP` list.
- Jared (2026-12-29): promo videos are really smooth, nice and interesting, and get people excited to play. They must not feel AI generated at all; they have to feel human made. Whoever works on them has full creative authority to change them or make new ones.
- Every shot is the real game, recorded from a simulator or the web build. Never film with CSS zoom (it moves the stir off the bowl), and look at every part of a clip before sending it.
- An App Store preview is 886x1920 (the large iPhones), 15 to 30 s, 30 fps at most, H.264 High up to Level 4.0 with stereo AAC, and shows the app only. Until the app is live an ending says "Coming soon to the App Store".

## Build, test, deploy

- **Every change bumps `VERSION` in `sw.js` and `BUILD` in `src/build.js` to the same value** (`pm-vNNN`, one past main's). The service worker is cache-first, so two merges on the same VERSION leave phones on old files. If another PR merged first, bump past it before merging. `scripts/build-app.js` fails if they differ.
- A phone's update downloads about 650 files (42 MB), so a deploy during it can leave files from two builds (merges a minute apart make this likely). GitHub's edge also ignores `no-cache` and query strings; on 2026-12-22 it dropped the old files as the deploy finished. A mix of two builds can't start ("Perfect Palette couldn't open"). So the worker installs a build only if it is whole (`whole()` in `sw.js`: `src/build.js` matches `VERSION` and every file's `Last-Modified` is within 30 s), else the last build stays. `src/boot.js` `repair()` downloads the files again once when the game can't start; it never touches the save. The failure screen shows the build and the error. Test: `node tools/test-mixed-builds.mjs` (pass a git ref to run it against that ref's `sw.js` and `src/boot.js`).
- A new file the game loads goes in `sw.js` `FILES` (except big optional assets such as music and HD art).
- **Tell Jared the build id** ("Build pm-vNNN", shown at the foot of Settings) whenever he is asked to test.
- Website: GitHub Pages from `main`, root. Every push to main redeploys: https://jaredmk.github.io/paint-mix/. A merge is not live until the "pages build and deployment" run succeeds: `gh api 'repos/jaredmk/paint-mix/actions/runs?per_page=3'`. Never commit symlinks into `node_modules` (they break the Pages build).
- iOS: Jared runs `npm run ios:build` on his Mac after pulling, then opens `ios/App/App.xcodeproj`. Needed for a new App Store build and for anything native (a plugin, Swift, Info.plist, icon, launch screen). Everything else reaches installed apps by live update.
- **Live updates** (Jared, 2026-12-23: depend on App Store review as little as possible): an installed iOS app takes the website's newer game by itself. `app/latest.json` lists every file of the game with its hash (`npm run live`, `scripts/build-live.js`; the "Live update list" workflow rewrites it after every push to main). The app (`src/liveupdate.js`, the `@capgo/capacitor-updater` plugin in manual mode, nothing sent to its maker) reads the list 5 s after opening and when it returns to the front (at most every 15 min), downloads only the changed files, checks each hash, and changes over the next time it opens or once it is put away from the home screen. Only a later build id is taken, so undoing a change is a new build. The installed app, the save and purchases are never touched; an update that won't open goes back to the installed app (`liveFailed` in `src/boot.js`'s failure path, plus the plugin's 30 s timer). Off switch: admin site > Switches > iPhone app > Live updates (`live` in `config/live`). **A change that needs new native code**: bump `appVersion` in `package.json` and set `NATIVE_MIN` in `scripts/build-live.js` to it, so older apps wait for the App Store. Live updates are for fixes, tuning, text, art and content in keeping with the reviewed app (Apple's guideline 2.5.2); a whole new kind of feature should also go through review. Test: `node tools/test-live.mjs`. Not yet checked on a real iPhone.
- Tests: `node tools/audit-paints.mjs`; hall tests `node hall3d/test/<name>.mjs [--size 360x640]` (plan, game, museum, talk, tour, viewer, wings). Playwright with Chromium; serve files with `page.route`. Only Chromium is available in cloud sessions, so say when something hasn't been checked on an iPhone.
- Debug mode: `#debug` on the address, or Settings > Debug tools. It edits the real save (backup first). Gallery > Finish all paintings backs up the save and fills every unfinished painting in the released catalog with a perfect match. Existing results and the wallet stay as they are. All exhibits are visible while the debug unlock is on. New locks are wrapped with `!unlockAll() && ...`.
- **Debug tools and the Test stats screen are not in the App Store app** (2026-12-24, release review): `debugAllowed()` in `src/debug.js`. Web: as before. App: only in a build run from Xcode (`window.Capacitor.DEBUG`) or on a phone already switched to "Leave this phone out of the stats" (set that once from an Xcode run; it survives installing the App Store build over it). A debug state left on is ignored when not allowed. `node tools/test-debug-gate.mjs`.
- Privacy: `ios/App/App/PrivacyInfo.xcprivacy` is written by `scripts/ios-setup.js` (`PRIVACY`) on every iOS build: device ID, product interaction and gameplay content, not linked, no tracking. It, `privacy.html` and the App Store privacy label must say the same thing; change all three together. Settings > About links the privacy and support pages (Apple wants the policy inside the app).
- Debug tools > Set up furnished museum backs up the save, opens and furnishes every released exhibit and all four wings, hangs the paintings, and starts a walk from the entrance. The setup keeps existing painting results and costs no paint drops. Use the save restore button to return to the previous museum.
- Turning Unlimited brushes off in Debug tools ends any remaining welcome period on that save so regular brush limits apply immediately. Turning Debug mode off clears its unlimited brushes override.
- Admin site `admin.html` (Firebase): remote switches to release or hide exhibits and paintings, plus anonymous play stats. A new event: `track()` in `src/app.js` and count it in `admin/stats.js`. Setup: `docs/admin.md`.

## Workflow

- Work on a branch, open a PR with a clear description (what changed and why, the build id), and **merge to main once it's ready and tested**. No need to wait for Jared's OK.
- Keep changes scoped to what was asked. If something is ambiguous, pick the most likely reading, build it, and say which reading you chose.
- When Jared makes a new product or design decision, add it to this file in the same PR (and remove anything it replaces).
- Report back briefly: what changed, the build id to test, anything not verified (e.g. not checked on iPhone).
