#!/usr/bin/env python3
"""Second check of a finished video: frames that repeat in the middle of movement (stutter), and whether the
sound in the file lines up with the sound that went in. usage: qa2.py <video.mp4> <source.wav>"""
import sys, subprocess, json, numpy as np, wave
v, wav = sys.argv[1], sys.argv[2]
info = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v], capture_output=True, text=True).stdout)
vs = next(s for s in info['streams'] if s['codec_type'] == 'video'); au = next(s for s in info['streams'] if s['codec_type'] == 'audio')
num, den = map(int, vs['r_frame_rate'].split('/')); fps = num / den
print(f"video {vs['codec_name']} {vs.get('profile')} level {vs.get('level')} refs {vs.get('refs')} {vs['width']}x{vs['height']} {fps:g} fps {vs.get('pix_fmt')} {vs.get('field_order')} {int(vs.get('bit_rate', 0))/1e6:.2f} Mbps {vs.get('nb_frames')} frames sar {vs.get('sample_aspect_ratio')} start {vs.get('start_time')} dur {vs.get('duration')}")
print(f"audio {au['codec_name']} {au.get('profile')} {au['sample_rate']} Hz {au['channels']} ch {au.get('channel_layout')} {int(au.get('bit_rate', 0))/1e3:.0f} kbps start {au.get('start_time')} dur {au.get('duration')}")
print(f"file {float(info['format']['duration']):.3f} s {int(info['format']['size'])/1e6:.2f} MB brands {info['format']['tags'].get('major_brand')} {info['format']['tags'].get('compatible_brands')}")
# peak bitrate over any one second
pk = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'packet=pts_time,size,flags', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout.strip().split('\n')
pts = np.array([float(l.split(',')[0]) for l in pk]); sz = np.array([int(l.split(',')[1]) for l in pk]); key = [float(l.split(',')[0]) for l in pk if 'K' in l.split(',')[2]]
sec = [sz[(pts >= t) & (pts < t + 1)].sum() * 8 / 1e6 for t in np.arange(0, pts.max(), 0.25)]
print(f"busiest second {max(sec):.1f} Mbps, quietest {min(sec):.2f} Mbps, keyframes {len(key)} (longest gap {max(np.diff(sorted(key)), default=0):.2f} s)")
# stutter: a frame the same as the one before it while the frames around it move
W, H = 270, 480
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H}:flags=area', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16); n = len(fr)
d = np.abs(fr[1:] - fr[:-1]).mean(axis=(1, 2))
print('frames decoded', n, 'expected', round(float(info['format']['duration']) * fps))
st = [i for i in range(2, len(d) - 2) if d[i] < 0.03 and min(d[i - 1], d[i + 1]) > 0.5 and min(d[i - 2], d[i + 2]) > 0.3]
print('single repeated frames in the middle of movement:', ', '.join(f'{(i + 1) / fps:.3f}' for i in st) or 'none')
# uneven movement: a frame-to-frame change far below both neighbors (a half-stutter)
dip = [i for i in range(2, len(d) - 2) if d[i] > 0.03 and d[i] < 0.25 * min(d[i - 1], d[i + 1]) and min(d[i - 1], d[i + 1]) > 1.5]
print('sudden slow frames inside fast movement:', ', '.join(f'{(i + 1) / fps:.3f}' for i in dip) or 'none')
# how much of the film moves: seconds with no change at all
still = (d < 0.02); runs = []; i = 0
while i < len(d):
    if still[i]:
        j = i
        while j < len(d) and still[j]: j += 1
        if (j - i) / fps >= 0.2: runs.append((i / fps, j / fps))
        i = j
    else: i += 1
print('picture fully still:', ', '.join(f'{a:.2f}-{b:.2f}' for a, b in runs) or 'never', f'({sum(b - a for a, b in runs):.2f} s in all)')
# the sound in the file against the sound that went in: lag by cross-correlation of the first 12 s (mono)
dec = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vn', '-ac', '1', '-ar', '48000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
src = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '48000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
print(f'sound: file {len(dec) / 48000:.3f} s, source {len(src) / 48000:.3f} s')
m = min(len(dec), len(src), 48000 * 12); a = dec[:m] - dec[:m].mean(); b = src[:m] - src[:m].mean()
F = np.fft.rfft(a, 2 * m) * np.conj(np.fft.rfft(b, 2 * m)); cc = np.fft.irfft(F); lag = int(np.argmax(cc)); lag = lag - 2 * m if lag > m else lag
print(f'sound lag against the source: {lag} samples ({lag / 48:.2f} ms), match {cc.max() / (np.linalg.norm(a) * np.linalg.norm(b)):.4f}')
pkd = np.abs(dec).max() / 32768; print(f'sound peak in the file {20 * np.log10(pkd):.2f} dBFS')
