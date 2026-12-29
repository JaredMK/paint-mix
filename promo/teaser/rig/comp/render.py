#!/usr/bin/env python3
"""Composes the teaser from the filmed frames. usage:
   render.py <reels|store> <fps> <out.mp4> --A dir --B dir --C dir --D dir --ov dir [--size WxH] [--from s --to s] [--stills dir --every s] [--crf n]
Every picture is a frame the game drew; this only cuts, speeds up, frames (Reels) and lays the captions over."""
import sys, os, json, math, subprocess, argparse
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ap = argparse.ArgumentParser(); ap.add_argument('cut'); ap.add_argument('fps', type=int); ap.add_argument('out')
for k in 'ABCD': ap.add_argument('--' + k, required=True)
ap.add_argument('--ov', required=True); ap.add_argument('--size'); ap.add_argument('--from', dest='t0', type=float, default=0); ap.add_argument('--to', dest='t1', type=float, default=None)
ap.add_argument('--stills'); ap.add_argument('--every', type=float, default=0.5); ap.add_argument('--crf', type=int, default=16); ap.add_argument('--preset', default='medium'); ap.add_argument('--bitrate', default=None); ap.add_argument('--level', default=None); ap.add_argument('--refs', default=None); ap.add_argument('--maxrate', default=None)
a = ap.parse_args()
TL = json.load(open(os.path.join(os.path.dirname(__file__), 'timeline.json')))
OW, OH = (886, 1920) if a.cut == 'store' else (1080, 1920)
if a.size: OW, OH = map(int, a.size.split('x'))
FPS = a.fps; DT = 1 / FPS; REELS = a.cut == 'reels'; SHUT = 1.0 if FPS >= 50 else 0.5

class Sess:
    def __init__(s, d):
        s.d = d; s.meta = json.load(open(d + '/meta.json')) if os.path.exists(d + '/meta.json') else {}
        s.have = sorted(int(f[1:6]) for f in os.listdir(d) if f.startswith('f') and f.endswith('.jpg')); s.set = set(s.have); s.cache = {}
        s.size = Image.open(f'{d}/f{s.have[0]:05d}.jpg').size if s.have else None
    def near(s, i):
        i = int(i)
        if i in s.set: return i
        import bisect
        k = bisect.bisect_left(s.have, i); k = min(max(k, 0), len(s.have) - 1)
        if k > 0 and abs(s.have[k - 1] - i) <= abs(s.have[k] - i): k -= 1
        return s.have[k]
    def img(s, i, half=False):
        i = s.near(i); key = (i, half)
        if key not in s.cache:
            if len(s.cache) > 6: s.cache.pop(next(iter(s.cache)))
            im = Image.open(f'{s.d}/f{i:05d}.jpg')
            if half: im.draft('RGB', (OW, OH))
            s.cache[key] = im.convert('RGB')
        return s.cache[key]
A, B, D = Sess(a.A), Sess(a.B), Sess(a.D)
OV = json.load(open(a.ov + '/frames.json')); assert OV['fps'] == FPS, 'overlay fps'
ease = lambda t: t * t * (3 - 2 * t)
def cubic(t): t = min(1, max(0, t)); return t * t * t * (t * (6 * t - 15) + 10)       # smootherstep
def interp(keys, v):
    if v <= keys[0][0]: return keys[0][1:]
    for (v0, *p0), (v1, *p1) in zip(keys, keys[1:]):
        if v < v1: t = cubic((v - v0) / (v1 - v0)); return [x + (y - x) * t for x, y in zip(p0, p1)]
    return keys[-1][1:]
def pchip(pts, x):                      # monotone cubic through (x, y) points: the walk's time map, no jumps in speed
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; n = len(xs)
    if x <= xs[0]: return ys[0]
    if x >= xs[-1]: return ys[-1] + (x - xs[-1]) * (ys[-1] - ys[-2]) / (xs[-1] - xs[-2])
    h = [xs[i + 1] - xs[i] for i in range(n - 1)]; d = [(ys[i + 1] - ys[i]) / h[i] for i in range(n - 1)]
    m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]) for i in range(1, n - 1)] + [d[-1]]
    i = max(j for j in range(n - 1) if xs[j] <= x); t = (x - xs[i]) / h[i]
    return (2 * t ** 3 - 3 * t ** 2 + 1) * ys[i] + (t ** 3 - 2 * t ** 2 + t) * h[i] * m[i] + (-2 * t ** 3 + 3 * t ** 2) * ys[i + 1] + (t ** 3 - t ** 2) * h[i] * m[i + 1]

def view(im, z=1.0, cx=0.5, cy=0.5):
    """the picture seen through the camera: z times closer, looking at (cx, cy) of it; always the whole output frame"""
    W, H = im.size; w, h = W / z, H / z
    x0 = min(max(cx * W - w / 2, 0), W - w); y0 = min(max(cy * H - h / 2, 0), H - h)
    if z == 1.0 and im.size == (OW, OH): return im
    return im.resize((OW, OH), Image.LANCZOS, box=(x0, y0, x0 + w, y0 + h), reducing_gap=2.0)
def blend(sess, f0, f1, cam, lo=None, hi=None):
    """the average of the frames between f0 and f1 (a sped-up stretch), each seen through the camera"""
    f1 = f0 + (f1 - f0) * SHUT
    if lo is not None: f0 = max(lo, f0); f1 = max(f0 + 1e-6, f1)
    if hi is not None: f1 = min(hi, f1); f0 = min(f0, f1 - 1e-6)
    i0, i1 = math.floor(f0), math.ceil(f1) - 1
    if i1 <= i0 or f1 - f0 <= 1.0: return view(sess.img(round(f0), cam[0] == 1.0), *cam)
    acc = np.zeros((OH, OW, 3), np.float32); tot = 0.0; seen = {}
    for i in range(i0, i1 + 1):
        w = min(i + 1, f1) - max(i, f0)
        if w <= 0: continue
        j = sess.near(i); seen[j] = seen.get(j, 0) + w
    for j, w in seen.items(): acc += np.asarray(view(sess.img(j, cam[0] == 1.0), *cam), np.float32) * w; tot += w
    return Image.fromarray(np.clip(acc / tot + 0.5, 0, 255).astype(np.uint8))

# ── the shots ────────────────────────────────────────────────────────────────────────────────────────────────────────
T2 = TL['act2']; segs = B.meta['segs']; doneAt = B.meta['doneAt']
SEG_LEN = 56
dur = [0.42, 0.30] + [0.185] * (len(segs) - 4) + [0.32, 0.62]; ksum = (T2['lapse'][1] - T2['lapse'][0]) / sum(dur); dur = [x * ksum for x in dur]
starts = [T2['lapse'][0] + sum(dur[:i]) for i in range(len(dur))]
museumF = next(e['f'] for e in D.meta['events'] if e.get('ev') == 'museum')
walkmap = [(v, t) for v, t in TL['act3']['map']]
stills = {}
def still(id):
    if id not in stills: stills[id] = Image.open(f'{a.C}/done-{id}.png').convert('RGB')
    return stills[id]
# Reels only: the camera in act 1 (z, cx, cy): in on the mixing, back out for the card, a push on Perfect
tg = A.meta['rects']; Lw = {'reels': 475, 'store': 390}[a.cut]; pal = tg['pal']
wx, wy = (pal['x'] + pal['w'] * 0.445) / Lw, (pal['y'] + pal['h'] * 0.27) / 845          # the mixing well
mid = ((tg['tgt']['y'] + pal['y'] + pal['h']) / 2) / 845
pcy = (pal['y'] + pal['h'] * 0.42) / 845
CAM1 = [(0.0, 1.0, .5, .5), (0.9, 1.0, .5, .5), (3.2, 1.10, .5, .62), (3.38, 1.10, .5, .62), (3.74, 1.42, wx, wy), (4.42, 1.42, wx, wy), (4.95, 1.0, .5, .5), (6.95, 1.10, .5, .58), (7.92, 1.5, wx, wy), (8.6, 1.5, wx, wy), (9.1, 1.08, .5, mid), (9.44, 1.08, .5, mid), (9.56, 1.17, .5, pcy), (9.95, 1.12, .5, pcy), (10.88, 1.15, .5, pcy)]
def compose(v):
    if v < TL['act1']['end']:
        cam = interp(CAM1, v) if REELS else [1.0, .5, .5]
        return view(A.img(round(v * 60), cam[0] == 1.0), *cam)
    if v < T2['mix'][1]:                                             # the Wave's first color, mixed fast
        a0, a1 = 6, segs[0]['a']; f = lambda x: a0 + (x - T2['mix'][0]) / (T2['mix'][1] - T2['mix'][0]) * (a1 - a0)
        return blend(B, f(v), f(v + DT), [1.0, .5, .5], hi=a1)
    if v < T2['lapse'][1]:                                           # the picture painted, color by color
        i = max(k for k in range(len(starts)) if starts[k] <= v + 1e-9); s = segs[i]; n = SEG_LEN if i < len(segs) - 1 else 62
        f = lambda x: s['a'] + (x - starts[i]) / dur[i] * n
        z = 1.0 + 0.2 * cubic((v - T2['lapse'][0]) / 0.5) if REELS else 1.0
        return blend(B, f(v), f(v + DT), [z, .5, 0.455], lo=s['a'], hi=s['a'] + n)
    if v < T2['done'][1]:
        return view(B.img(doneAt + 30 + round((v - T2['done'][0]) * 60)), 1.0, .5, .5)   # whole screen: its buttons sit on the bottom edge
    if v < T2['flash'][-1]:
        i = max(k for k in range(4) if T2['flash'][k] <= v + 1e-9); u = v - T2['flash'][i]
        z = 1.0 + (0.07 * (1 - min(1.0, u / 0.24)) ** 3 if REELS else 0)             # lands with the cut, then settles
        return view(still(T2['flashIds'][i]), z, .5, .42)
    f = lambda x: museumF + pchip(walkmap, x) * 60
    return blend(D, f(v), f(v + DT), [1.0, .5, .5], hi=D.have[-1])

def frame(n):
    v = n * DT; im = compose(v)
    if im.size != (OW, OH): im = im.resize((OW, OH), Image.LANCZOS)
    o = OV['map'][n] if n < len(OV['map']) else None
    if o:
        ov = Image.open(a.ov + '/' + o).convert('RGBA')
        if ov.size != (OW, OH): ov = ov.resize((OW, OH), Image.LANCZOS)
        im = im.convert('RGBA'); im.alpha_composite(ov); im = im.convert('RGB')
    return im

N = round(TL['dur'] * FPS); n0 = round(a.t0 * FPS); n1 = N if a.t1 is None else min(N, round(a.t1 * FPS))
if a.stills:
    os.makedirs(a.stills, exist_ok=True); step = max(1, round(a.every * FPS))
    for n in range(n0, n1, step): frame(n).save(f'{a.stills}/s{n:05d}.jpg', quality=90)
    print('stills', len(range(n0, n1, step))); sys.exit(0)
enc = ['-c:v', 'libx264', '-preset', a.preset, '-pix_fmt', 'yuv420p', '-profile:v', 'high']
enc += (['-b:v', a.bitrate, '-maxrate', a.maxrate or a.bitrate, '-bufsize', str(int(a.bitrate[:-1]) * 2) + a.bitrate[-1]] if a.bitrate else ['-crf', str(a.crf)])
if a.level: enc += ['-level:v', a.level]
if a.refs: enc += ['-refs', a.refs]
cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', *enc, '-movflags', '+faststart', a.out]
p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
import time; t0 = time.time()
for n in range(n0, n1):
    p.stdin.write(frame(n).tobytes())
    if n % 120 == 0: print(f'  {n}/{n1}  {time.time() - t0:.0f}s', flush=True)
p.stdin.close(); p.wait(); print('wrote', a.out, n1 - n0, 'frames')
