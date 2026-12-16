#!/usr/bin/env python3
"""Builds the game's sound effects: assets/sfx/sfx.mp3 (every sound in one file, a gap between each) and src/sfx-map.js
(where each one starts and how long it is, in seconds).

Every sound is a real recording, all CC0 (public domain):
  - plops, pops, bubbles, splash, paper, wood: OpenGameArt.org
      "100 CC0 SFX" and "40 CC0 water / splash / slime SFX" by rubberduck
      "3 Pop Sounds" by wubitog, "Bubble Sound Effects" by bmaczero
      "35 wooden cracks/hits/destructions" by Independent.nu (posted by qubodup)
  - harp and glockenspiel notes: VSCO 2 Community Edition (Versilian Studios, github.com/sgossner/VSCO-2-CE)

Usage: python3 tools/make-sfx.py <folder holding the unpacked sources>   (needs numpy and ffmpeg)
The folder's layout is the one in CLIPS below; the sources are not kept in this repository.
"""
import subprocess, sys, os, json
import numpy as np

SR = 44100
GAP = 0.12            # silence between sounds, so one never bleeds into the next whatever the decoder does at the edges
# name: (source file, seconds kept from its first sound, fade-out seconds, peak)
CLIPS = {
    'plop1': ('sfx100/plop_02.ogg', 0.22, 0.05, 0.9),
    'plop2': ('3pops/3pops/pop1.ogg', 0.20, 0.05, 0.9),
    'plop3': ('3pops/3pops/pop3.ogg', 0.20, 0.05, 0.9),
    'plop4': ('bubbles-single1.wav', 0.28, 0.06, 0.9),
    'blup': ('water/bubble_02.ogg', 0.24, 0.06, 0.9),
    'tap': ('sfx100/wooden_03.ogg', 0.13, 0.07, 0.9),
    'splash': ('sfx100/splash_01.ogg', 0.62, 0.2, 0.9),
    'paper': ('sfx100/paper_03.ogg', 0.52, 0.1, 0.9),
    'crack': ('wood/wood_impact/crack01.mp3.flac', 0.42, 0.15, 0.9),
    'water': ('water/loop_water_02.ogg', 3.6, 0.5, 0.9),
    'harpG3': ('inst/harp_G3.wav', 2.8, 0.6, 0.9),
    'harpD4': ('inst/harp_D4.wav', 2.6, 0.6, 0.9),
    'harpA4': ('inst/harp_A4.wav', 2.4, 0.6, 0.9),
    'harpC5': ('inst/harp_C5.wav', 2.2, 0.5, 0.9),
    'harpE5': ('inst/harp_E5.wav', 2.2, 0.5, 0.9),
    'harpG5': ('inst/harp_G5.wav', 2.0, 0.5, 0.9),
    'harpD6': ('inst/harp_D6.wav', 1.6, 0.4, 0.9),
    'harpA6': ('inst/harp_A6.wav', 1.4, 0.4, 0.9),
    # the glockenspiel sounds an octave above its written note: these ring at C6, G6 and C7
    'glockC6': ('inst/glock_C5.wav', 1.8, 0.5, 0.9),
    'glockG6': ('inst/glock_G5.wav', 1.6, 0.5, 0.9),
    'glockC7': ('inst/glock_C6.wav', 1.2, 0.4, 0.9),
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

def main(src, root):
    parts, table, t = [np.zeros(int(GAP * SR))], {}, GAP
    for name, (f, keep, fade, peak) in CLIPS.items():
        y = cut(load(os.path.join(src, f)), keep, fade, peak, soft_in=(name == 'water'))
        table[name] = [round(t, 4), round(len(y) / SR, 4)]
        parts += [y, np.zeros(int(GAP * SR))]; t += len(y) / SR + GAP
    pcm = (np.clip(np.concatenate(parts), -1, 1) * 32767).astype('<i2').tobytes()
    out = os.path.join(root, 'assets/sfx/sfx.mp3'); os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', out], input=pcm, check=True)
    with open(os.path.join(root, 'src/sfx-map.js'), 'w') as fh:
        fh.write("// Where each sound effect sits in assets/sfx/sfx.mp3: [start, length] in seconds. Written by tools/make-sfx.py.\n")
        fh.write("export const SFX_FILE = 'assets/sfx/sfx.mp3';\n")
        fh.write("export const SFX_MAP = " + json.dumps(table).replace('], ', '],\n  ').replace('{', '{\n  ').replace('}', '\n}') + ";\n")
    print(f"{len(table)} sounds, {t:.1f} s, {os.path.getsize(out) // 1024} KB")

if __name__ == '__main__':
    main(sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
