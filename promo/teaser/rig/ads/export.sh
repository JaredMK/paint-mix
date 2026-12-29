#!/usr/bin/env bash
# From rig/ads, e.g. bash export.sh /tmp/ads mix
set -eu
dir=$1
mode=$2
case "$mode" in
  mix) stem=just-one-more ;;
  museum) stem=more-walls ;;
  *) exit 2 ;;
esac
dest=../../perfect-palette-reels-$stem
if [ "${3:-}" != sound ]; then
  python3 -B edit.py "$mode" "$dir" "$dest"
fi
python3 -B sound.py "$mode" "$dir"
ffmpeg -v error -y -i "$dir/$mode-video.mp4" -i "$dir/$mode.wav" -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -ar 48000 -ac 2 -b:a 256k -movflags +faststart "$dest.mp4"
python3 ../comp/qa2.py "$dest.mp4" "$dir/$mode.wav"
python3 -B check.py "$mode" "$dir" "$dest.mp4"
