#!/usr/bin/env python3
"""Checks a finished video: its format, where the picture stands still or jumps, and a contact sheet to look at.
usage: qa.py <video.mp4> <sheet prefix> [tile every s]"""
import sys, subprocess, json, numpy as np
from PIL import Image, ImageDraw
v, pre = sys.argv[1], sys.argv[2]; every = float(sys.argv[3]) if len(sys.argv) > 3 else 0.25
info = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v], capture_output=True, text=True).stdout)
vs = next(s for s in info['streams'] if s['codec_type'] == 'video'); au = [s for s in info['streams'] if s['codec_type'] == 'audio']
num, den = map(int, vs['r_frame_rate'].split('/')); fps = num / den
print(f"video {vs['codec_name']} {vs.get('profile')} L{vs.get('level')} {vs['width']}x{vs['height']} {fps:g} fps {vs.get('pix_fmt')} {int(vs.get('bit_rate', 0))/1e6:.1f} Mbps, {vs.get('nb_frames')} frames, color {vs.get('color_space')}/{vs.get('color_range')}")
for s in au: print(f"audio {s['codec_name']} {s.get('profile')} {s['sample_rate']} Hz {s['channels']} ch {int(s.get('bit_rate', 0))/1e3:.0f} kbps")
print(f"duration {float(info['format']['duration']):.3f} s, size {int(info['format']['size'])/1e6:.1f} MB")
W, H = 180, 320 if vs['height'] / vs['width'] < 2 else 390
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H}', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16); n = len(fr)
d = np.abs(fr[1:] - fr[:-1]).mean(axis=(1, 2))
# still runs (the picture not changing at all) and jumps (cuts)
runs = []; i = 0
while i < len(d):
    if d[i] < 0.02:
        j = i
        while j < len(d) and d[j] < 0.02: j += 1
        if (j - i) / fps >= 0.25: runs.append((i / fps, j / fps))
        i = j
    else: i += 1
print('still for 0.25 s or more:', ', '.join(f'{a:.2f}-{b:.2f}' for a, b in runs) or 'never')
cuts = [(i + 1) / fps for i in range(len(d)) if d[i] > 18 and (i == 0 or d[i - 1] < 18)]
print('jumps (cuts) at:', ', '.join(f'{c:.2f}' for c in cuts))
print('longest gap of repeated frames inside motion:', max((sum(1 for _ in g) for k, g in __import__('itertools').groupby(d < 0.0005) if k), default=0), 'frames')
step = max(1, round(every * fps)); idx = list(range(0, n, step)); cols = 16; tw = 180; th = H
for part in range(0, len(idx), cols * 4):
    chunk = idx[part:part + cols * 4]; rows = (len(chunk) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * tw, rows * (th + 14)), (16, 16, 16)); dr = ImageDraw.Draw(sheet)
    cmd = ['ffmpeg', '-v', 'error', '-i', v, '-vf', f"select='" + '+'.join(f'eq(n\\,{k})' for k in chunk) + f"',scale={tw}:{th}", '-vsync', '0', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-']
    px = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.uint8).reshape(-1, th, tw, 3)
    for k, (f, im) in enumerate(zip(chunk, px)): x, y = (k % cols) * tw, (k // cols) * (th + 14); sheet.paste(Image.fromarray(im), (x, y + 14)); dr.text((x + 3, y + 1), f'{f / fps:.2f}', fill=(255, 255, 0))
    out = f'{pre}-{part // (cols * 4)}.jpg'; sheet.save(out, quality=86); print('sheet', out, sheet.size)
