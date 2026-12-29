#!/bin/bash
# Films the four scenes of one layout, one after the other (scene B hands the save with the Wave painted to C and D).
# usage: bash film.sh <reels|store> <kA> <kB> <kC> <kD> [outdir]     k: how many times larger than the output a scene is filmed
#   the finished cuts used:  bash film.sh reels 2 1.5 2 1   and   bash film.sh store 1 1 1 1
set -u
n=$1; here="$(cd "$(dirname "$0")" && pwd)"; F="${6:-${TMPDIR:-/tmp}/teaser/final}/$n"; mkdir -p "$F"; cd "$here"
node scene-a-daily.mjs "$n" "$2" "$F/A" 6.95 > "$F/A.log" 2>&1 && echo "A ok $(date +%T)" >> "$F/status"
node scene-b-wave.mjs "$n" "$3" "$F/B" > "$F/B.log" 2>&1 && echo "B ok $(date +%T)" >> "$F/status"
node scene-c-stills.mjs "$n" "$4" "$F/C" > "$F/C.log" 2>&1 && echo "C ok $(date +%T)" >> "$F/status"
node scene-d-museum.mjs "$n" "$5" "$F/D" > "$F/D.log" 2>&1 && echo "D ok $(date +%T)" >> "$F/status"
echo "ALL $(date +%T)" >> "$F/status"
