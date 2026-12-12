# export.py <name> <id> <outdir> [width height]: a segmented painting (proto.py's <name>.npz) as the app's files:
# <outdir>/src/real-<id>.js (traced regions, one path a colour) and <outdir>/art/<id>-p.jpg, -m.jpg (the brushwork, lighter and darker).
import os, sys, json, numpy as np, cv2
from PIL import Image
name, pid, out = sys.argv[1:4]; UW, UH = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (200, 150)   # the painting's size in the app's units
z = np.load(f'{name}.npz'); O, lbl, rec = z['O'], z['lbl'].copy(), z['rec']; R = json.load(open(f'{name}-rec.json')); H, W = lbl.shape; n = len(R)
MIN = 90                                   # a patch smaller than this (px of 800x600) joins what is round it
small = np.zeros((H, W), bool)
for i in range(n):
    k, cc, st, _ = cv2.connectedComponentsWithStats((lbl == i).astype(np.uint8), connectivity=4)
    for j in range(1, k):
        if st[j, cv2.CC_STAT_AREA] < MIN: small |= cc == j
_, near = cv2.distanceTransformWithLabels(small.astype(np.uint8), cv2.DIST_L2, 3, labelType=cv2.DIST_LABEL_PIXEL)
ys, xs = np.nonzero(~small); look = np.zeros(near.max() + 1, np.uint8); look[near[ys, xs]] = lbl[ys, xs]; lbl[small] = look[near[small]]
keep = [i for i in range(n) if (lbl == i).mean() > float(os.environ.get("KEEP", .004))]      # a colour left with almost nothing goes too
if len(keep) < n:
    gone = ~np.isin(lbl, keep); _, near = cv2.distanceTransformWithLabels(gone.astype(np.uint8), cv2.DIST_L2, 3, labelType=cv2.DIST_LABEL_PIXEL)
    ys, xs = np.nonzero(~gone); look = np.zeros(near.max() + 1, np.uint8); look[near[ys, xs]] = lbl[ys, xs]; lbl[gone] = look[near[gone]]
order = sorted(keep, key=lambda i: -(lbl == i).sum())
f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
shapes, polys = [], []
for i in order:
    m = cv2.dilate((lbl == i).astype(np.uint8), np.ones((3, 3), np.uint8)); cs, _ = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); d = ''; ps = []
    for c in cs:
        c = cv2.approxPolyDP(c, 0.9, True)[:, 0, :]
        if len(c) < 3: continue
        pts = [(float(f(x * UW / W)), float(f(y * UH / H))) for x, y in c]; ps.append(pts)
        d += 'M' + 'L'.join(f(x) + ' ' + f(y) for x, y in pts) + 'Z'
    shapes.append(d); polys.append(ps)
# The brushwork is the painting less exactly what the app draws under it (paper, then each path filled and stroked .3 in its
# colour, in order, antialiased), so a perfect mix gives the painting back with no seams where the paths meet.
SS = 4; sx, sy = W * SS / UW, H * SS / UH
canvas = np.empty((H * SS, W * SS, 3), np.float32); canvas[:] = (0xf6, 0xef, 0xdf)
for i, ps in zip(order, polys):
    mk = np.zeros((H * SS, W * SS), np.uint8)
    cc = [np.round(np.array([(x * sx - .5, y * sy - .5) for x, y in p]) * 16).astype(np.int32) for p in ps]
    cv2.fillPoly(mk, cc, 1, lineType=cv2.LINE_8, shift=4)
    cv2.polylines(mk, cc, True, 1, thickness=max(1, int(round(.3 * sx))), lineType=cv2.LINE_8, shift=4)
    canvas[mk > 0] = rec[i]
shown = cv2.resize(canvas, (W, H), interpolation=cv2.INTER_AREA)
D = O - shown
Image.fromarray(np.clip(D, 0, 255).astype(np.uint8)).save(f'{out}/art/{pid}-p.jpg', quality=80, optimize=True)
Image.fromarray(np.clip(-D, 0, 255).astype(np.uint8)).save(f'{out}/art/{pid}-m.jpg', quality=80, optimize=True)
names = json.load(open(f'{name}-names.json')) if os.path.exists(f'{name}-names.json') else None
cols = [[f'c{k}', (names or {}).get(R[i]['r'], R[i]['r']), R[i]['r']] for k, i in enumerate(order)]
js = f"// Made by tools/export.py from the painting itself: each colour's regions traced, the brushwork in art/{pid}-p.jpg and -m.jpg.\nexport const {pid.replace('-', '_').upper()} = {{\n  colors: {json.dumps(cols)},\n  size: {json.dumps([UW, UH])},\n  paths: {json.dumps(shapes)},\n}};\n"
open(f'{out}/src/real-{pid}.js', 'w').write(js)
print(pid, len(order), 'colours', os.path.getsize(f'{out}/src/real-{pid}.js') // 1024, 'KB js', [os.path.getsize(f'{out}/art/{pid}-{s}.jpg') // 1024 for s in 'pm'], 'KB jpg')
for c in cols: print(' ', c[2], [int(v) for v in rec[order[cols.index(c)]]])
