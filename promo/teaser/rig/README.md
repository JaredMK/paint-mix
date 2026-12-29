# How the teaser was filmed and cut

Everything on screen is the game itself, run in headless Chromium on a paused clock and stepped one frame at a time, so nothing ever drops a frame. The page is laid out at the shape of the output (475x845 for 9:16, 390x845 for an iPhone) and the device pixel ratio sets the size. Never film with CSS zoom.

Needs Node with Playwright and its Chromium (`npm install` in the repository, or a global Playwright), Python 3 with numpy and Pillow, and ffmpeg. `CHROMIUM_EXECUTABLE_PATH` picks another Chromium.

1. Film the four scenes of a layout (A the Daily mix, B the Great Wave, C the finished-painting stills and the logo label, D the museum walk). The last four numbers say how many times larger than the output each scene is filmed:

   ```
   bash film.sh reels 2 1.5 2 1 /tmp/teaser      # into /tmp/teaser/reels/A, B, C, D
   bash film.sh store 1 1 1 1 /tmp/teaser
   ```

2. Captions and the end card, as transparent PNGs (`soon` or `now` picks the Reels ending; `store` has the logo alone):

   ```
   node comp/overlay.mjs reels soon 60 1 /tmp/teaser/ov-reels /tmp/teaser/reels/C/label.png
   node comp/overlay.mjs store x 30 1 /tmp/teaser/ov-store /tmp/teaser/reels/C/label.png
   ```

3. Sound: the song from 100.49 s, muffled under the mixing and opening on "Perfect", with the game's own sounds as recorded while filming:

   ```
   FAR_DB=-9 python3 comp/audio.py /tmp/teaser/reels/A /tmp/teaser/reels/B /tmp/teaser/reels.wav --sfx-only /tmp/teaser/reels-sfx.wav
   ```

4. Compose and encode, then add the sound:

   ```
   python3 comp/render.py reels 60 /tmp/teaser/reels-v.mp4 --A /tmp/teaser/reels/A --B /tmp/teaser/reels/B --C /tmp/teaser/reels/C --D /tmp/teaser/reels/D --ov /tmp/teaser/ov-reels --crf 16 --level 4.2 --refs 4 --preset slow
   python3 comp/render.py store 30 /tmp/teaser/store-v.mp4 --A /tmp/teaser/store/A --B /tmp/teaser/store/B --C /tmp/teaser/store/C --D /tmp/teaser/store/D --ov /tmp/teaser/ov-store --bitrate 11M --maxrate 12M --level 4.0 --refs 4 --preset slow
   ffmpeg -i /tmp/teaser/reels-v.mp4 -i /tmp/teaser/reels.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart reels.mp4
   ```

5. Check the result:

   ```
   python3 comp/qa.py reels.mp4 /tmp/teaser/sheet 0.25      # contact sheets to look at, cuts, stretches where nothing moves
   python3 comp/qa2.py reels.mp4 /tmp/teaser/reels.wav      # format, repeated frames, sound against its source
   ```

Where things are:

- `rig.mjs` serves the repository to the page, seeds `Math.random`, and swaps every `AudioContext` for an offline one rendered in step with the frames. `vt.mjs` is the frame loop (every CSS and Web animation set to the frame's time) and the touch ring. `common.mjs` holds the date, the layouts and the staged save (`saves/furnished.json`: a furnished museum, the Great Wave not painted yet).
- `comp/timeline.json` is the cut. The Reels camera moves are `CAM1` in `comp/render.py`. The captions are in `comp/overlay.html`.
- Two files are changed as they are served, never in the repository: `src/sound.js` plays the game's jingles 6 semitones up, in the song's key, and the museum's pixel cap in `src/hall3d.js` is lifted so the 3D picture is full size.
