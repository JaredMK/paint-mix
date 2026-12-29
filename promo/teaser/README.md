# Perfect Palette teaser

One 27-second teaser in four cuts, made 2026-12-28 from Build pm-v269. Every picture in it is the game itself.

| File | For | Format |
| --- | --- | --- |
| `perfect-palette-reels-coming-soon.mp4` | Reels, TikTok, Shorts before launch | 1080x1920, 60 fps, ends "Coming soon to the App Store" |
| `perfect-palette-reels-after-launch.mp4` | the same, once the app is live | ends "Download on the App Store" |
| `perfect-palette-reels-coming-soon-no-music.mp4` | the same picture with the game's sounds only, for adding a sound in the app | |
| `perfect-palette-app-preview-886x1920.mp4` | App Store app preview | 886x1920, 30 fps, H.264 High 4.0, stereo AAC 256k; no camera moves, logo-only ending |

This folder is not part of the game: it is outside `sw.js`'s `FILES` and the app's `KEEP` list (`scripts/build-live.js`), so it never reaches a phone.

## What Jared wants (2026-12-29)

Really smooth, nice and interesting, so people get excited to play. It must not feel AI generated at all: it has to feel human made.
Whoever works on it has full creative authority: change these cuts or make new videos. New gameplay footage is recorded from the game (a simulator or the web build), never drawn or generated.

Earlier scripted clips were turned down as "terrible", "no mixing", "janky and not smooth". The cause was a page filmed with CSS zoom, which moved the stir away from the bowl, and dropped frames. Never film with zoom, and look at every part of a clip before sending it.

## The cut

Every cut sits on a hit of the game's song "The Ancient Legend" (`assets/music/legend.mp3`, CC0), used from 100.49 s to its end; a hit comes every 1.362 s.

| Time (s) | Picture | Words on screen |
| --- | --- | --- |
| 0.0 to 10.9 | The Daily color of 2027-01-14. Blue x4 and white x2, Mix: 79%. One red, Mix: "Perfect! 100%" on the 9.52 s hit, where the song opens up from muffled to full. | "Can you mix this color?", then "Not quite…" |
| 10.9 to 12.3 | The Great Wave's first color, mixed fast. | |
| 12.3 to 16.3 | The Great Wave painted color by color, as a time-lapse of all 17 colors (six mixed a little off, as a player's are). | "Now paint a masterpiece" |
| 16.3 to 17.7 | Its finished screen: gold frame, stars, 98% match. | |
| 17.7 to 19.1 | Four quick finished paintings: Starry Night, Mona Lisa, Girl with a Pearl Earring, The Scream. | |
| 19.1 to 24.5 | The game's own walk from the lobby to the Great Wave hanging in its room, sped up 1.1 to 2.4 times. | "Hang them in your own museum" |
| 24.5 to 27.1 | The last picture dims and the logo label drops in. | Reels only: "Coming soon to the App Store" |

The Reels cuts add camera moves over the mixing (a push in on the bowl, a punch on Perfect). The App Store cut shows the screen exactly as it is.
The captions are Claude's wording, not Jared's.

## How it was made

`rig/` holds the scripts (see `rig/README.md`). In short: the game runs in headless Chromium on a paused clock and is stepped one frame at a time, so no frame is ever dropped; the game's own sounds are recorded in step with the frames; a compositor cuts the scenes to `rig/comp/timeline.json`, lays the captions over and encodes.

## Rules that still hold

- App Store preview: footage of the app only; 886x1920 for the large iPhones, 15 to 30 s, 30 fps at most, H.264 High up to Level 4.0, stereo AAC (256 kbps, 44.1 or 48 kHz). Words over the picture are fine.
- Reels and TikTok: 1080x1920; keep words out of the top 270 px, the bottom 670 px and 65 px at each side, where the apps draw their own buttons.
- The game is not on the App Store yet, so an ending says "Coming soon to the App Store" until it is.
- Music must be free to use commercially. The game's own songs (`assets/music`) are CC0.
- Words follow `docs/PROJECT_NOTES.md`: American spelling, short and plain; the places are Paintings, Your museum and the Lobby.

## Not checked, and known soft spots

- Nobody has listened to the sound mix (it was balanced by measurement: -15.5 LUFS, true peak -1.5 dB), watched the cuts on a phone, or uploaded them to App Store Connect or Instagram.
- The four files carry a Content Credentials (C2PA) box, added by the tool that delivered them, saying an AI assistant provided the file. Instagram reads such tags and may show an AI label.
- The Daily screen shows its date ("Daily color, January 14").
- After the second Mix the game itself waits about a second before it stirs.
- Touches are drawn as a ring; no hand is shown.
- The museum walk is sped up by blending neighboring frames, which reads as motion blur at speed but as a double image on a single paused frame.
- Under a painting the game writes "92% match · Perfect!" for anything from 90% up; it flashes by in the time-lapse.
- On Reels the game's bottom buttons sit under the app's caption area.
