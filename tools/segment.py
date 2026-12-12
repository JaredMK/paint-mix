# segment.py <picture> <pots> <bowl> <clusters> <name> [width height [paper-percentile]]: a picture split into colours the pots can mix
# (recipes-<pots>-<bowl>.json from recipes.mjs). Writes <name>.npz and <name>-rec.json for export.py, and sheets to look at.
# The woodblock prints: `segment.py crop-wave.png vnypie 6 16 wave 800 528 93` (tall ones 600 888).
import sys, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont
import os; THR = float(os.environ.get("THR", 84))
src, keys, cap, K0, name = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5]
W, H = (int(sys.argv[6]), int(sys.argv[7])) if len(sys.argv) > 7 else (800, 600)
im = Image.open(src).convert('RGB'); w, h = im.size
r = W / H
if w / h > r: nw = int(h * r); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
else: nh = int(w / r); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
im = im.resize((W, H), Image.LANCZOS); O = np.asarray(im).astype(np.float32)
if len(sys.argv) > 8:      # a print on paper gone brown with age: its lightest part (above this percentile) is brought back to cream, as printed
    bl = np.asarray(im.filter(ImageFilter.GaussianBlur(4))).astype(np.float32).reshape(-1, 3); lum = bl @ np.array([.3, .59, .11]); top = bl[lum >= np.percentile(lum, float(sys.argv[8]))].mean(0)
    gain = np.clip(np.array([240, 227, 196]) / top, 1, 1.25); print('paper', top.round(), 'gain', gain.round(3)); O = np.clip(O * gain, 0, 255); im = Image.fromarray(O.astype(np.uint8))
sm = np.asarray(im.filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)
def lab(rgb):
    c = rgb / 255.0; c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]]); x = c @ M.T / np.array([0.9505, 1, 1.089])
    f = np.where(x > 0.008856, np.cbrt(x), 7.787 * x + 16 / 116); return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
L = lab(sm).reshape(-1, 3); rng = np.random.default_rng(7); S = L[rng.choice(len(L), 40000, replace=False)]
C = [S[0]]
for _ in range(K0 - 1): d = np.min([((S - c) ** 2).sum(1) for c in C], 0); C.append(S[rng.choice(len(S), p=d / d.sum())])
C = np.array(C)
for _ in range(30):
    a = ((S[:, None] - C[None]) ** 2).sum(2).argmin(1); C = np.array([S[a == k].mean(0) if (a == k).any() else C[k] for k in range(K0)])
lab_px = np.concatenate([((L[i:i + 60000, None] - C[None]) ** 2).sum(2).argmin(1) for i in range(0, len(L), 60000)])
R = json.load(open(f'recipes-{keys}-{cap}.json')); RC = np.array([r['c'] for r in R], np.float32); RL = lab(RC); RN = np.array([r['n'] for r in R], np.float32)
def pdist(a, b): rm = (a[..., 0] + b[..., 0]) / 2; d = a - b; return np.sqrt((2 + rm / 256) * d[..., 0] ** 2 + 4 * d[..., 1] ** 2 + (2 + (255 - rm) / 256) * d[..., 2] ** 2)
flatO = O.reshape(-1, 3); order = np.argsort(-np.bincount(lab_px, minlength=K0)); chosen = []; remap = {}
for k in order:
    if not (lab_px == k).any(): continue
    mean = flatO[lab_px == k].mean(0); dd = np.sqrt(((RL - lab(mean[None])) ** 2).sum(1)); dd = dd + 0.35 * RN * (dd - dd.min() < 6); cand = np.argsort(dd)[:40]; hit = None
    for j, (rc, _) in enumerate(chosen):
        if 100 - pdist(RC[cand[0]], rc) / 3 >= THR: hit = j; break
    if hit is None: chosen.append((RC[cand[0]], R[cand[0]])); remap[k] = len(chosen) - 1
    else: remap[k] = hit
lbl = np.vectorize(remap.get)(lab_px).reshape(H, W).astype(np.uint8)
li = Image.fromarray(lbl)
for _ in range(2): li = li.filter(ImageFilter.ModeFilter(11))
lbl = np.asarray(li); n = len(chosen)
means = np.array([O[lbl == i].mean(0) if (lbl == i).any() else chosen[i][0] for i in range(n)]); rec = np.array([c for c, _ in chosen])
np.savez(f'{name}.npz', O=O, lbl=lbl, rec=rec); json.dump([r for _, r in chosen], open(f'{name}-rec.json','w'))
D = O - rec[lbl]
paper = np.array([246, 239, 223], np.float32)
def show(painted):
    lum = (D @ np.array([0.3, 0.59, 0.11]))[..., None]; out = paper + lum * 0.55
    edge = np.zeros((H, W), bool); edge[:, 1:] |= lbl[:, 1:] != lbl[:, :-1]; edge[1:] |= lbl[1:] != lbl[:-1]
    out[edge] = out[edge] * 0.55 + np.array([27, 42, 78]) * 0.45
    for i in painted: m = lbl == i; out[m] = rec[i] + D[m]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
flat = Image.fromarray(rec[lbl].astype(np.uint8)); full = show(range(n)); bare = show([]); half = show(range(0, n, 2))
for nm, img in [('orig', im), ('full', full), ('flat', flat), ('bare', bare), ('half', half)]: img.save(f'{name}-{nm}.png')
err = np.abs(np.asarray(full).astype(np.float32) - O).mean()
print(name, n, 'colours; mean abs diff from original', round(float(err), 1)); 
for i, (c, r) in enumerate(chosen): print(' ', r['r'], [int(v) for v in c], 'orig mean', [int(v) for v in means[i]], f"{(lbl == i).mean() * 100:.1f}%")
# comparison sheet
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
except Exception: F = ImageFont.load_default()
sheet = Image.new('RGB', (W * 2 + 60, H * 2 + 190 + 70), (240, 237, 230)); d = ImageDraw.Draw(sheet)
for (nm, img, t), (x, y) in zip([('orig', im, 'The original'), ('full', full, f'In the game, finished ({n} mixed colours)'), ('bare', bare, 'Before painting'), ('half', half, 'Half painted')], [(20, 50), (W + 40, 50), (20, H + 110), (W + 40, H + 110)]):
    d.text((x, y - 38), t, fill=(27, 42, 78), font=F); sheet.paste(img, (x, y))
sw = (W * 2 + 20) // n
for i, (c, r) in enumerate(chosen): d.rectangle([20 + i * sw, H * 2 + 150, 20 + (i + 1) * sw - 8, H * 2 + 220], fill=tuple(int(v) for v in c), outline=(27, 42, 78), width=3)
d.text((20, H * 2 + 114), 'The colours to mix', fill=(27, 42, 78), font=F)
sheet.save(f'{name}-sheet.png')
