# Perfect Palette teaser

## Instagram Reels · Build pm-v272

| Audience | Reel | Cover | Duration |
| --- | --- | --- | --- |
| Casual color matching | [Just one more mix](perfect-palette-reels-just-one-more.mp4) | [JPG](perfect-palette-reels-just-one-more-cover.jpg) | 11.52 s |
| Museum builders | [More walls](perfect-palette-reels-more-walls.mp4) | [JPG](perfect-palette-reels-more-walls-cover.jpg) | 21.60 s |

[Posting copy and placement notes](instagram-copy.txt) · [Capture and verification](rig/ads/README.md)

Both MP4s are 1080×1920, progressive 60 fps, H.264 High, Rec. 709, with stereo AAC at 48 kHz. Both end with “Coming soon to the App Store.”

**Just one more mix** opens on a yellow and blue swirl. Two more rounds of Endless let the viewer guess the orange and lavender recipes. The sound is the taps, splashes, swirls and rewards from the game. There is no music or voice-over.

**More walls** starts in a finished gallery. The same gold frame disappears, Great Wave comes together color by color, and an empty room fills up around it. The last walk leads back to the painting, then the Lobby opens up. The soundtrack uses the game's CC0 recording of Fantasy Grasslands by Doge.

Reviewed the decoded frames in sequence and checked the cuts, title bounds, timing and audio levels. No listening test, physical iPhone playback, Instagram upload, ad review or live placement check.

## Launch cuts · Build pm-v271

Start with [This blue needs pink](perfect-palette-reels-blue-coming-soon.mp4). The player adds Beni rose to Prussian blue, matches the third color in Great Wave and fills in the other fourteen. The camera follows the game's own walk through the blue arch to that same picture.

| File | Length | Use |
| --- | ---: | --- |
| [Reels](perfect-palette-reels-blue-coming-soon.mp4) | 19.50 s | Full story with music and game sounds |
| [Reels, game sounds](perfect-palette-reels-blue-coming-soon-no-music.mp4) | 19.50 s | Same picture for adding music in the social app |
| [Short](perfect-palette-reels-blue-short-coming-soon.mp4) | 10.77 s | Opens right on the swirl, skips the results screen and joins the walk inside the exhibit |
| [App preview](perfect-palette-app-preview-blue-886x1920.mp4) | 17.77 s | 886×1920, 30 fps, H.264 High 4.0, stereo AAC at 48 kHz. Full app screen through the last frame |

All three Reels exports are 1080×1920 at 60 fps and end with “Coming soon to the App Store” on the game's home palette. The App Store preview ends on the painting. The videos stay outside the app download.

### Filming and editing

The source is the web game from pm-v270 in phone-sized Chromium, with staged saves and scripted taps. The two opening takes meet on the same dabs of paint to skip the replay of the drops on Mix. The middle is a time-lapse. We see a full brush stroke, each successive color in the same position, then the last stroke in real time. The framed result cuts to a furnished museum with Woodblock prints straight ahead. The walk runs at game speed with one camera position per exposure and no blending between frames.

The rig steps the game at 60 Hz, lifts the museum pixel ratio cap and uses its existing sound adjustment for the game jingles. The soundtrack uses the game's CC0 recording of The Ancient Legend, brush sounds, completion chime and museum footsteps. The Reels titles use the game's fonts, background and palette. There are no generated pictures, clips or voices.

With the dependencies in [rig/README.md](rig/README.md) and a WebGL-capable Chromium, run from the repository root. These settings use software rendering on Linux.

```sh
cd promo/teaser/rig
export CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2
D=/tmp/palette-blue
mkdir -p "$D"
node blue/titles.mjs "$D/titles"
for m in reels store; do
  node blue/paint.mjs "$m" "$D/$m"
  node blue/paint.mjs "$m" "$D/$m-pickup" intro
  node wall/walk.mjs "$m" "$D/wall/$m"
done
cd blue
for m in reels store short; do bash export.sh "$D" "$m"; done
```

The export writes the four MP4s here and keeps intermediate frames, takes and sound in `$D`. Check each export with `python3 ../comp/qa2.py ../../<file>.mp4 "$D/<mix>.wav"` from `rig/blue`. Mix names are `reels`, `game-sounds`, `short` and `store`. Check every frame visually too, especially the join going into Mix and the transition through the arch.

### Release checks

Reviewed every frame of each distinct edit in sequence, including closer views of the pink drops going into the stir and the entrance to Woodblock prints. The two full-length Reels files have identical video streams. The four exports decoded with evenly spaced timestamps, no isolated repeats during motion and no measured sound shift against their source mixes. The music versions measured −14.7 to −14.4 LUFS and the game sounds version measured −20 LUFS. Listening by ear, real-time playback on iPhone, social app overlays and App Store Connect acceptance are unverified.

## Original 27-second cuts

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
