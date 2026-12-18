#!/usr/bin/env python3
"""Builds the game's sound effects: assets/sfx/sfx.mp3 (every sound in one file, a gap between each) and src/sfx-map.js
(where each one starts and how long it is, in seconds).

Every sound is a real recording, all CC0 (public domain):
  - plops, pops, bubbles, splash, paper, wood: OpenGameArt.org
      "100 CC0 SFX" and "40 CC0 water / splash / slime SFX" by rubberduck
      "3 Pop Sounds" by wubitog, "Bubble Sound Effects" by bmaczero
      "35 wooden cracks/hits/destructions" by Independent.nu (posted by qubodup)
  - harp, glockenspiel, marimba and soft upright piano notes: VSCO 2 Community Edition (Versilian Studios, github.com/sgossner/VSCO-2-CE)

Usage: python3 tools/make-sfx.py <folder holding the unpacked sources>   (needs numpy and ffmpeg)
The folder's layout is the one in CLIPS below; the sources are not kept in this repository.
"""
import subprocess, sys, os, json
import numpy as np

SR = 44100
GAP = 0.12            # silence between sounds, so one never bleeds into the next whatever the decoder does at the edges
# name: (source file, seconds kept from its first sound, fade-out seconds, peak)
# The game's own sounds (Jared's picks, 2026-12-18): the app and the offline cache carry this file.
CLIPS = {
    'scrape1': ('water/slime_03.ogg', 0.46, 0.1, 0.9),
    'scrape2': ('water/slime_05.ogg', 0.36, 0.1, 0.9),
    'scrape3': ('water/slime_06.ogg', 0.36, 0.1, 0.9),
    'scrape4': ('water/slime_10.ogg', 0.4, 0.1, 0.9),
    'scoop1': ('water/slime_04.ogg', 0.3, 0.08, 0.9),
    'splashC': ('water/splash_04.ogg', 0.7, 0.25, 0.9),
    'water': ('water/loop_water_02.ogg', 3.6, 0.5, 0.9),
    'woodLow': ('sfx100/wooden_01.ogg', 0.22, 0.1, 0.9),
    'crack': ('wood/wood_impact/crack01.mp3.flac', 0.42, 0.15, 0.9),
    'paperC': ('paper/WAV/Paper Sound - 2.wav', 0.5, 0.1, 0.9),
    'plop2': ('3pops/3pops/pop1.ogg', 0.2, 0.05, 0.9),
    'harpC3': ('inst/harp_C3.wav', 3.0, 0.7, 0.9),
    'harpG3': ('inst/harp_G3.wav', 2.8, 0.6, 0.9),
    'harpD4': ('inst/harp_D4.wav', 2.6, 0.6, 0.9),
    'harpA4': ('inst/harp_A4.wav', 2.4, 0.6, 0.9),
    'harpC5': ('inst/harp_C5.wav', 2.2, 0.5, 0.9),
    'harpE5': ('inst/harp_E5.wav', 2.2, 0.5, 0.9),
    'marB4': ('inst/mar_B4.wav', 1.2, 0.4, 0.9),
    'marF5': ('inst/mar_F5.wav', 1.0, 0.4, 0.9),
    'pnoCs4': ('inst/pno_020.wav', 3.0, 1.2, 0.9),
    'pnoA4': ('inst/pno_024.wav', 2.8, 1.2, 0.9),
    'pnoCs5': ('inst/pno_026.wav', 2.6, 1.0, 0.9),
    'pnoF5': ('inst/pno_028.wav', 2.4, 1.0, 0.9),
}

# The options on the sound picker page (sounds.html): assets/sfx-opt/options.mp3 and src/sfx-opt-map.js. Not part of the
# app or the offline cache; loaded only on the picker page, or in the game on a device where a pick was made there.
# Also CC0: "8 wet squish / slurp impacts" (Independent.nu), "Pop sounds" and "Various paper sound effects"
# (OpenGameArt.org), marimba and upright piano from VSCO 2 Community Edition.
OPTIONS = {
    'plop1': ('sfx100/plop_02.ogg', 0.22, 0.05, 0.9),
    'plop3': ('3pops/3pops/pop3.ogg', 0.2, 0.05, 0.9),
    'plop4': ('bubbles-single1.wav', 0.28, 0.06, 0.9),
    'blup': ('water/bubble_02.ogg', 0.24, 0.06, 0.9),
    'tap': ('sfx100/wooden_03.ogg', 0.13, 0.07, 0.9),
    'splash': ('sfx100/splash_01.ogg', 0.62, 0.2, 0.9),
    'paper': ('sfx100/paper_03.ogg', 0.52, 0.1, 0.9),
    'harpG5': ('inst/harp_G5.wav', 2.0, 0.5, 0.9),
    'harpD6': ('inst/harp_D6.wav', 1.6, 0.4, 0.9),
    'harpA6': ('inst/harp_A6.wav', 1.4, 0.4, 0.9),
    'glockC6': ('inst/glock_C5.wav', 1.8, 0.5, 0.9),
    'glockG6': ('inst/glock_G5.wav', 1.6, 0.5, 0.9),
    'glockC7': ('inst/glock_C6.wav', 1.2, 0.4, 0.9),
    'scoop2': ('water/slime_09.ogg', 0.45, 0.1, 0.9),
    'scoop3': ('water/slime_15.ogg', 0.42, 0.1, 0.9),
    'scoop4': ('water/slime_16.ogg', 0.34, 0.08, 0.9),
    'squish1': ('squish/impsplat/impactsplat03.mp3.flac', 0.6, 0.2, 0.9),
    'squish2': ('squish/impsplat/impactsplat04.mp3.flac', 0.6, 0.2, 0.9),
    'squish3': ('squish/impsplat/impactsplat07.mp3.flac', 0.4, 0.12, 0.9),
    'pop1': ('pop1.ogg', 0.16, 0.04, 0.9),
    'pop2': ('pop5.ogg', 0.12, 0.04, 0.9),
    'pop3': ('pop6.ogg', 0.1, 0.04, 0.9),
    'pop4': ('pop7.ogg', 0.1, 0.04, 0.9),
    'bub1': ('water/bubble_01.ogg', 0.5, 0.12, 0.9),
    'bub2': ('water/bubble_03.ogg', 0.44, 0.12, 0.9),
    'bub3': ('bubbles-single2.wav', 0.28, 0.06, 0.9),
    'splashB': ('water/splash_02.ogg', 0.5, 0.2, 0.9),
    'splashD': ('water/splash_12.ogg', 0.5, 0.2, 0.9),
    'paperB': ('paper/WAV/Paper Sound - 1.wav', 0.47, 0.1, 0.9),
    'paperD': ('sfx100/paper_02.ogg', 0.5, 0.1, 0.9),
    'crumple': ('paper/WAV/Paper Crushed - 2.wav', 0.66, 0.15, 0.9),
    'woodMid': ('sfx100/wooden_02.ogg', 0.22, 0.1, 0.9),
    'crackB': ('wood/wood_impact/crack02.mp3.flac', 0.42, 0.15, 0.9),
    'crackC': ('wood/wood_impact/crack03.mp3.flac', 0.42, 0.15, 0.9),
    'knock': ('wood/wood_impact/impactwood01.mp3.flac', 0.4, 0.15, 0.9),
    'marF3': ('inst/mar_F3.wav', 2.0, 0.6, 0.9),
    'marC4': ('inst/mar_C4.wav', 1.6, 0.5, 0.9),
    'marG4': ('inst/mar_G4.wav', 1.4, 0.5, 0.9),
    'marC6': ('inst/mar_C6.wav', 0.8, 0.3, 0.9),
    'pnoA2': ('inst/pno_012.wav', 3.2, 1.2, 0.9),
    'pnoCs3': ('inst/pno_014.wav', 3.2, 1.2, 0.9),
    'pnoF3': ('inst/pno_016.wav', 3.0, 1.2, 0.9),
    'pnoA3': ('inst/pno_018.wav', 3.0, 1.2, 0.9),
    'pnoF4': ('inst/pno_022.wav', 3.0, 1.2, 0.9),
}

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)

def cut(x, keep, fade, peak, soft_in=False, onset=0.02):
    x = x - x.mean()
    hot = np.where(np.abs(x) > np.abs(x).max() * onset)[0]
    a = max(0, hot[0] - int(0.003 * SR))                       # 3 ms before the first sound
    y = x[a:a + int(keep * SR)].copy()
    fi = int((0.25 if soft_in else 0.002) * SR); y[:fi] *= np.linspace(0, 1, fi)
    fo = min(len(y), int(fade * SR)); y[-fo:] *= np.linspace(1, 0, fo) ** 2
    return y * (peak / np.abs(y).max())

def build(src, root, clips, mp3, js, names):
    parts, table, t = [np.zeros(int(GAP * SR))], {}, GAP
    for name, (f, keep, fade, peak) in clips.items():
        # a scrape or scoop is played as its first moment only (a quick squirt of paint), so it starts where it is already
        # loud: cut from the quiet lead-in, that moment could not be heard (Jared, 2026-12-17)
        y = cut(load(os.path.join(src, f)), keep, fade, peak, soft_in=(name == 'water'), onset=0.35 if name.startswith(('scrape', 'scoop')) else 0.02)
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
    build(src, root, OPTIONS, 'assets/sfx-opt/options.mp3', 'src/sfx-opt-map.js', ('OPT_FILE', 'OPT_MAP'))

if __name__ == '__main__':
    main(sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
