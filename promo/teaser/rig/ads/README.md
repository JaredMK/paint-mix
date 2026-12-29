# Two prelaunch Reels

Use the [rig dependencies](../README.md) plus a Chromium build with WebGL. The following commands use software rendering on Linux. Keep captures in a separate directory with several GB free.

```sh
cd promo/teaser/rig
export CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2
D=/tmp/pp-ads
mkdir -p "$D"
node blue/titles.mjs "$D/titles"
node ads/type.mjs "$D/titles"
node ads/colour.mjs "$D/colour"
node blue/paint.mjs reels "$D/wave/reels"
node wall/walk.mjs reels "$D/steps"
for pass in room move lobby; do node ads/room.mjs "$pass" "$D/$pass"; done
cd ads
for cut in mix museum; do
  python3 -B edit.py "$cut" "$D" proof
  bash export.sh "$D" "$cut"
done
```

The two previous Reels takes supply the Great Wave gameplay and ambient museum steps. Reuse their takes if available. All other gameplay comes from the new Endless and museum scripts. The home-screen artwork, type and staged player saves come from the game.

For Endless, use the game's paint order when placing red, blue and white. Mix replays them in that order. Cutting out the replay with a different order would make the colors jump. The footage runs at 60 fps with a close crop during each stir. Sound uses the captured game mix and the CC0 effect recordings documented in `tools/make-sfx.py`.

For the museum, the game renders each saved decorating state with the same camera relative to the back wall. The stills show real game options in time-lapse. The museum footage uses the 3D canvas alone. The visitor walk uses the game's path to the painting, sampled at 100 Hz and shown at 60 fps. The opening uses part of that same walk. The blue walls appear on a musical accent 9.6 seconds into the edit.

The export runs `qa2.py` and `check.py`. The latter compares decoded frames against the intended shots, including the last frame. Review all frames visually after export. Keep the raw frames, WAVs and proof sheets outside git.
