#!/usr/bin/env bash
# From rig/blue. The first argument is a work directory outside the repository.
set -eu
dir=$1
mode=$2
export PYTHONDONTWRITEBYTECODE=1
case "$mode" in
  reels) slug=reels-blue-coming-soon;;
  short) slug=reels-blue-short-coming-soon;;
  store) slug=app-preview-blue-886x1920;;
  *) exit 2;;
esac
python3 mix.py "$mode" "$dir"
python3 cut.py "$mode" "$dir" "$dir/$mode-v.mp4"
mux() {
  ffmpeg -v error -y -i "$dir/$mode-v.mp4" -i "$dir/$1.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart "../../perfect-palette-$2.mp4"
}
mux "$mode" "$slug"
if [ "$mode" = reels ]; then mux game-sounds "$slug-no-music"; fi
