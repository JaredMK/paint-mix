"""Hold each real painting's special part for last.

    python3 tools/focal.py [src/real-<id>.js ...]     (none: every src/real-*.js)

A painting is played colour by colour in the order of its `colors`. export.py lists them biggest first, so the picture
looks finished after a few colours. This keeps that order for most of it, then moves the colours of its special part
(the wave's crest, a face, the summit: tools/focal.json marks where it is, as boxes, or "rare" for the colours least
like the rest) to the end, the most special last. A colour keeps its id ("c12" stays "c12" wherever it moves), so the
app can carry saved progress over (app.js PT_ORDER). Running it again gives the same order.
Needs: pip install opencv-python-headless; node (to mix the recipes)."""
import json, math, os, re, subprocess, sys, glob
import numpy as np, cv2

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRAC, AMAX, EACH, INBOX, LIFT = 0.22, 0.20, 0.06, 0.3, 1.6   # share of colours held back, their area at most, one at most;
# a held colour has at least INBOX of itself inside the boxes, and LIFT times what an even spread would put there
S = 2

def mixed(recipes):
    js = ("import { paintMix, emptyRecipe, PM_ALL } from '%s/src/mix.js';" % ROOT +
          "const R=new RegExp(`([${PM_ALL.join('')}])(\\\\d)`,'g');" +
          "const out=JSON.parse(process.argv[1]).map(s=>{const m=emptyRecipe();s.replace(R,(_,k,n)=>{m[k]=+n;});return paintMix(m);});" +
          "console.log(JSON.stringify(out));")
    return json.loads(subprocess.check_output(['node', '--no-warnings', '--input-type=module', '-e', js, json.dumps(recipes)]))

def labels(size, paths):
    W, H = size[0] * S, size[1] * S
    L = np.full((H, W), -1, np.int32)
    for i, d in enumerate(paths):
        m = np.zeros((H, W), np.uint8)
        for sub in d.split('M')[1:]:
            pts = np.array([[float(v) for v in q.split()] for q in sub.rstrip('Z').split('L')]) * S
            t = np.zeros((H, W), np.uint8); cv2.fillPoly(t, [np.round(pts).astype(np.int32)], 1); m ^= t
        L[m > 0] = i
    return L

def order(pid, cols, size, paths, spec):
    n = len(cols)
    L = labels(size, paths); H, W = L.shape; tot = float((L >= 0).sum())
    a = np.bincount(L[L >= 0], minlength=n) / tot
    rgb = np.array(mixed([c[2] for c in cols]), np.uint8).reshape(1, n, 3)
    lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).reshape(n, 3).astype(float) * [100 / 255, 1, 1] - [0, 128, 128]
    dist = np.linalg.norm(lab - (a[:, None] * lab).sum(0), axis=1)
    if spec == 'rare':
        yy, xx = np.mgrid[0:H, 0:W]
        cen = np.exp(-(((xx - W / 2) / (W * .42)) ** 2 + ((yy - H * .45) / (H * .42)) ** 2))
        g = np.bincount(L[L >= 0], weights=cen[L >= 0], minlength=n) / np.maximum(1, np.bincount(L[L >= 0], minlength=n))
        score, ok = dist * g, a > 0
    else:
        box = np.zeros((H, W), bool)
        for x0, y0, x1, y1 in spec: box[int(y0 * H):int(math.ceil(y1 * H)), int(x0 * W):int(math.ceil(x1 * W))] = True
        g = np.bincount(L[box & (L >= 0)], minlength=n) / np.maximum(1, np.bincount(L[L >= 0], minlength=n))
        share = box.mean()                                   # a colour spread evenly has this much of itself inside
        score, ok = g * (1 + dist / 120), g >= max(INBOX, LIFT * share)
    cand = sorted([i for i in range(n) if ok[i] and 0 < a[i] < EACH], key=lambda i: -score[i])
    if len(cand) < 2: cand += sorted([i for i in range(n) if i not in cand and 0 < a[i] < EACH], key=lambda i: -score[i])[:2 - len(cand)]
    k, held, area = max(2, math.ceil(FRAC * n)), [], 0.0
    for i in cand:
        if len(held) >= k: break
        if area + a[i] > AMAX: continue
        held.append(i); area += a[i]
    rest = sorted([i for i in range(n) if i not in held], key=lambda i: (-a[i], i))
    return rest + sorted(held, key=lambda i: score[i]), held, area

def run(path, focal):
    pid = os.path.basename(path)[5:-3]
    t = open(path).read()
    grab = lambda k: re.search(r'\n  %s: (\[.*?\]),\n' % k, t, re.S)
    cols, size, paths = (json.loads(grab(k).group(1)) for k in ('colors', 'size', 'paths'))
    back = sorted(range(len(cols)), key=lambda j: int(cols[j][0][1:]))       # the order export.py wrote
    cols, paths = [cols[j] for j in back], [paths[j] for j in back]
    if pid not in focal: print(f'{pid}: not in tools/focal.json, left as it is'); return
    new, held, area = order(pid, cols, size, paths, focal[pid])
    put = lambda k, v: t.replace(grab(k).group(0), '\n  %s: %s,\n' % (k, json.dumps(v, ensure_ascii=False)))
    t = put('colors', [cols[i] for i in new]); t = put('paths', [paths[i] for i in new])
    open(path, 'w').write(t)
    print(f'{pid}: {len(cols)} colours, the last {len(held)} held back ({area:.0%} of the picture)')

if __name__ == '__main__':
    focal = json.load(open(os.path.join(ROOT, 'tools/focal.json')))
    for p in sys.argv[1:] or sorted(glob.glob(os.path.join(ROOT, 'src/real-*.js'))): run(p, focal)
