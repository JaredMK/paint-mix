#!/usr/bin/env python3
"""The teaser's sound: the game's theme song (its last 27 s, muffled under the mixing, opening up on Perfect) and the
game's own sound effects as recorded while filming. usage: audio.py <A dir> <B dir> <out.wav> [--sfx-only out2.wav]"""
import sys, os, json, wave, subprocess, numpy as np
A, Bd, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))     # promo/teaser/rig/comp is four folders in
TL = json.load(open(os.path.join(HERE, 'timeline.json'))); SR = 48000; DUR = TL['dur']; N = int(DUR * SR)
def dec(path, ss=None, t=None, af=None):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(ss)] if ss is not None else []) + (['-t', str(t)] if t else []) + ['-i', path] + (['-af', af] if af else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).reshape(-1, 2).copy()
def fit(x, n=N):
    return x[:n] if len(x) >= n else np.vstack([x, np.zeros((n - len(x), 2), np.float32)])
db = lambda x: 20 * np.log10(max(1e-9, float(np.sqrt((x ** 2).mean()))))
t = np.arange(N) / SR
ramp = lambda a, b: np.clip((t - a) / (b - a), 0, 1)
smooth = lambda u: u * u * (3 - 2 * u)
M = TL['music']
MUSIC = os.path.join(REPO, M['file'])
full = fit(dec(MUSIC, ss=M['start'], t=DUR + 0.3))
low = fit(dec(MUSIC, ss=M['start'], t=DUR + 0.3, af='lowpass=f=850,lowpass=f=850,lowpass=f=1400'))
P = TL['act1']['perfect']
# under the mixing the song is far off (muffled and quiet); it opens as the right color comes together and is all there on "Perfect"
open_ = 0.15 * smooth(ramp(7.0, P - 0.2)) + 0.85 * smooth(ramp(P - 0.2, P + 0.015))
FAR = 10 ** (float(os.environ.get('FAR_DB', '-7')) / 20); FULL = 10 ** (float(os.environ.get('MUS_DB', '3')) / 20)
mus = low * ((1 - open_) ** 0.5 * FAR * FULL)[:, None] + full * (open_ ** 0.5 * FULL)[:, None]
mus *= (smooth(ramp(0, 0.05)) * (1 - smooth(ramp(DUR - 0.55, DUR - 0.02))))[:, None]
def wav(path):
    f = wave.open(path); assert f.getframerate() == SR and f.getnchannels() == 2
    return np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768
sfx = np.zeros((N, 2), np.float32)
def place(x, at, gain_db=0.0, fade_out=0.08, fade_in=0.004):
    x = x.copy() * 10 ** (gain_db / 20); n = len(x)
    fi = int(fade_in * SR); fo = int(fade_out * SR)
    if fi: x[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo: x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    i = int(round(at * SR)); j = min(N, i + n)
    if j > i: sfx[i:j] += x[:j - i]
a = wav(A + '/audio-0.wav'); e1 = TL['act1']['end']
place(a[:int((e1 + 1.2) * SR)], 0.0, float(os.environ.get('SFX_DB', '7')), fade_out=1.2)          # the mixing, as the game sounds
bm = json.load(open(Bd + '/meta.json')); b = wav(Bd + '/audio-0.wav'); d0 = TL['act2']['done'][0]
bs = bm['doneAt'] / 60 - 0.03; place(b[int(bs * SR):int((bs + 2.4) * SR)], d0 - 0.03, float(os.environ.get('TUNE_DB', '2')), fade_out=0.7)   # the finished painting's little tune, on the cut
# two touches from the game's own sounds: its button tap under each of the four quick pictures, and its "something opens" harp as the name lands
SPR = os.path.join(REPO, 'assets/sfx/sfx.mp3'); MAP = {'woodLow': (7.0268, 0.22), 'harpA4': (17.6068, 2.4), 'harpC5': (20.1268, 2.2), 'harpE5': (22.4468, 2.2)}
def clip(name, rate=1.0):
    st, ln = MAP[name]; x = dec(SPR, ss=st, t=ln)
    if rate != 1.0: i = np.arange(0, len(x) - 1, rate); x = np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], axis=1).astype(np.float32)
    return x
FX = 10 ** (float(os.environ.get('SFX_DB', '7')) / 20) * 0.55          # as loud as the game plays them (its effects bus), with the same lift as the rest
for i, v in enumerate(TL['act2']['flash'][:4]): place(clip('woodLow', 1.05 + 0.04 * i) * 0.12 * FX * 2.2, v, 0, fade_out=0.03)
st6 = lambda n: 2 ** ((n + 6) / 12)
for i, (nm, semi) in enumerate([('harpA4', -2), ('harpC5', 0), ('harpE5', 0)]): place(clip(nm, st6(semi)) * 0.22 * FX, TL['end']['at'] + 0.02 + i * 0.075, 0, fade_out=0.5)
mix = mus + sfx
print(f'sfx taps {db(sfx[int(1.0*SR):int(3.3*SR)]):.1f} dB (peak {np.abs(sfx[int(1.0*SR):int(3.3*SR)]).max():.2f}), music under them {db(mus[int(1.0*SR):int(6.0*SR)]):.1f} dB, music later {db(mus[int(11*SR):int(24*SR)]):.1f} dB (peak {np.abs(mus).max():.2f}), mix peak {np.abs(mix).max():.2f}')
def write(path, x):
    x = np.clip(x, -1, 1); raw = x.astype(np.float32).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', path], input=raw, check=True)
raw_mix = OUT.replace('.wav', '.raw.wav'); write(raw_mix, mix)
# a limiter for the few peaks where an effect lands on a drum, then the whole to streaming loudness (-14 LUFS), measured first so it is one fixed gain
lim = 'alimiter=limit=0.92:attack=3:release=60:level=disabled'
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw_mix, '-af', lim + ',loudnorm=I=-14:TP=-1.5:LRA=14:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(r[r.rindex('{'):r.rindex('}') + 1]); print('measured', j['input_i'], 'LUFS, true peak', j['input_tp'], 'LRA', j['input_lra'])
g = min(-14 - float(j['input_i']), -1.5 - float(j['input_tp']))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw_mix, '-af', f'{lim},volume={g:.2f}dB', '-ar', str(SR), '-c:a', 'pcm_s24le', OUT], check=True); print(f'gain {g:+.2f} dB ->', OUT)
if '--sfx-only' in sys.argv:
    p2 = sys.argv[sys.argv.index('--sfx-only') + 1]; write(p2.replace('.wav', '.raw.wav'), sfx)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p2.replace('.wav', '.raw.wav'), '-af', f'{lim},volume={g:.2f}dB', '-ar', str(SR), '-c:a', 'pcm_s24le', p2], check=True)
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', OUT, '-f', 'f32le', '-ac', '2', '-'], capture_output=True).stdout, dtype=np.float32).reshape(-1, 2)
for s_ in range(int(DUR) + 1):
    seg = x[s_ * SR:(s_ + 1) * SR]
    if len(seg): print(f'{s_:3d}s {"#" * max(0, int(db(seg) + 50))} {db(seg):.1f}  peak {np.abs(seg).max():.2f}')
