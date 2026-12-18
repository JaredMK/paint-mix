#!/usr/bin/env python3
"""Builds the game's sound effects: assets/sfx/sfx.mp3 (every sound in one file, a gap between each) and src/sfx-map.js
(where each one starts and how long it is, in seconds).

Every sound is a real recording, all CC0 (public domain):
  - paint scrapes, slosh, water, wood, pop: OpenGameArt.org
      "100 CC0 SFX" and "40 CC0 water / splash / slime SFX" by rubberduck
      "3 Pop Sounds" by wubitog
      "35 wooden cracks/hits/destructions" by Independent.nu (posted by qubodup)
      "Various paper sound effects"
  - harp, marimba and soft upright piano notes: VSCO 2 Community Edition (Versilian Studios, github.com/sgossner/VSCO-2-CE)

Usage: python3 tools/make-sfx.py <folder holding the unpacked sources>   (needs numpy and ffmpeg)
The folder's layout is the one in CLIPS below; the sources are not kept in this repository.
"""
import subprocess, sys, os, json
import numpy as np

SR = 44100
GAP = 0.12            # silence between sounds, so one never bleeds into the next whatever the decoder does at the edges
# name: (source file, seconds kept from its first sound, fade-out seconds, peak)
CLIPS = {
    # paint going into the bowl (only the first moment of each is played, slowed)
    'scrape1': ('water/slime_03.ogg', 0.46, 0.1, 0.9), 'scrape2': ('water/slime_05.ogg', 0.36, 0.1, 0.9),
    'scrape3': ('water/slime_06.ogg', 0.36, 0.1, 0.9), 'scrape4': ('water/slime_10.ogg', 0.40, 0.1, 0.9),
    'scoop': ('water/slime_04.ogg', 0.30, 0.08, 0.9),                 # undo a squirt
    'slosh': ('water/splash_04.ogg', 0.7, 0.25, 0.9),                 # empty the bowl
    'water': ('water/loop_water_02.ogg', 3.6, 0.5, 0.9),              # the mixing swirl
    'woodLow': ('sfx100/wooden_01.ogg', 0.22, 0.1, 0.9),              # button tap, a miss
    'crack': ('wood/wood_impact/crack01.mp3.flac', 0.42, 0.15, 0.9),  # a brush breaks
    'paper': ('paper/WAV/Paper Sound - 2.wav', 0.5, 0.1, 0.9),        # the brush painting the picture
    'pop': ('3pops/3pops/pop1.ogg', 0.20, 0.05, 0.9),                 # buying in the shop
    # harp: the score, something opening
    'harpC3': ('inst/harp_C3.wav', 3.0, 0.7, 0.9),
    'harpG3': ('inst/harp_G3.wav', 2.8, 0.6, 0.9),
    'harpD4': ('inst/harp_D4.wav', 2.6, 0.6, 0.9),
    'harpA4': ('inst/harp_A4.wav', 2.4, 0.6, 0.9),
    'harpC5': ('inst/harp_C5.wav', 2.2, 0.5, 0.9),
    'harpE5': ('inst/harp_E5.wav', 2.2, 0.5, 0.9),
    # marimba: paint drops earned
    'marB4': ('inst/mar_B4.wav', 1.2, 0.4, 0.9), 'marF5': ('inst/mar_F5.wav', 1.0, 0.4, 0.9),
    # the upright piano played softly (C#4, A4, C#5, F5): level up, a painting finished
    'pnoCs4': ('inst/pno_020.wav', 3.0, 1.2, 0.9), 'pnoA4': ('inst/pno_024.wav', 2.8, 1.2, 0.9),
    'pnoCs5': ('inst/pno_026.wav', 2.6, 1.0, 0.9), 'pnoF5': ('inst/pno_028.wav', 2.4, 1.0, 0.9),
}

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)

def cut(x, keep, fade, peak, soft_in=False):
    x = x - x.mean()
    hot = np.where(np.abs(x) > np.abs(x).max() * 0.02)[0]
    a = max(0, hot[0] - int(0.003 * SR))                       # 3 ms before the first sound
    y = x[a:a + int(keep * SR)].copy()
    fi = int((0.25 if soft_in else 0.002) * SR); y[:fi] *= np.linspace(0, 1, fi)
    fo = min(len(y), int(fade * SR)); y[-fo:] *= np.linspace(1, 0, fo) ** 2
    return y * (peak / np.abs(y).max())

def build(src, root, clips, mp3, js, names):
    parts, table, t = [np.zeros(int(GAP * SR))], {}, GAP
    for name, (f, keep, fade, peak) in clips.items():
        y = cut(load(os.path.join(src, f)), keep, fade, peak, soft_in=(name == 'water'))
        table[name] = [round(t, 4), round(len(y) / SR, 4)]
        parts += [y, np.zeros(int(GAP * SR))]; t += len(y) / SR + GAP
    pcm = (np.clip(np.concatenate(parts), -1, 1) * 32767).astype('<i2').tobytes()
    out = os.path.join(root, mp3); os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', out], input=pcm, check=True)
    with open(os.path.join(root, js), 'w') as fh:
        fh.write(f"// Where each sound sits in {mp3}: [start, length] in seconds. Written by tools/make-sfx.py.\n")
        fh.write(f"export const {names[0]} = '{mp3}';\n")
        fh.write(f"export const {names[1]} = " + json.dumps(table).replace('], ', '],\n  ').replace('{', '{\n  ').replace('}', '\n}') + ";\n")
    print(f"{mp3}: {len(table)} sounds, {t:.1f} s, {os.path.getsize(out) // 1024} KB")

def main(src, root):
    build(src, root, CLIPS, 'assets/sfx/sfx.mp3', 'src/sfx-map.js', ('SFX_FILE', 'SFX_MAP'))

if __name__ == '__main__':
    main(sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
