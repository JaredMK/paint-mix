# hd.py <geo dir> <id> <photo> [scale]: a real painting's brushwork again at up to 3 times the size (art/hd/<id>-p.webp, -m.webp),
# for the full-screen viewer (src/viewer.js). The app's own picture is rebuilt from its shapes and art/<id>-p.jpg, -m.jpg; the big
# photograph is lined up on it (SIFT, a similarity) and adds only the fine detail the 800-px picture lacks, so the colours and
# every clean-up stay exactly as they are. Geometry from `node tools/hd-geo.mjs <geo dir>`; photos listed in tools/hd-sources.json.
# Needs: pip install opencv-python-headless pillow numpy
import sys, os, json, numpy as np, cv2
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
geo, pid, photo = sys.argv[1:4]; SC = float(sys.argv[4]) if len(sys.argv) > 4 else 3

def polys(d):
    return [[tuple(map(float, q.split())) for q in s.strip().lstrip('M').split('L')] for s in d.split('Z') if s.strip()]
def shown(g, W, H, SS=4):
    """What the app draws under the brushwork (paper, then each shape in its ideal colour), as tools/export.py draws it."""
    sx, sy = W * SS / g['w'], H * SS / g['h']
    c = np.empty((H * SS, W * SS, 3), np.uint8); c[:] = (0xf6, 0xef, 0xdf)
    for rgb, d in g['sh']:
        m = np.zeros((H * SS, W * SS), np.uint8)
        cc = [np.round(np.array([(x * sx - .5, y * sy - .5) for x, y in p]) * 16).astype(np.int32) for p in polys(d)]
        cv2.fillPoly(m, cc, 1, lineType=cv2.LINE_8, shift=4)
        cv2.polylines(m, cc, True, 1, thickness=max(1, int(round(.3 * sx))), lineType=cv2.LINE_8, shift=4)
        c[m > 0] = [int(v) for v in rgb]
    return cv2.resize(c, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
def align(R, I):
    """The similarity taking I's pixels to R's, and how well they then agree (correlation, 0..1)."""
    sift = cv2.SIFT_create(4000)
    g1 = cv2.cvtColor(R.astype(np.uint8), cv2.COLOR_RGB2GRAY); g2 = cv2.cvtColor(I, cv2.COLOR_RGB2GRAY)
    k1, d1 = sift.detectAndCompute(g1, None); k2, d2 = sift.detectAndCompute(g2, None)
    if d1 is None or d2 is None: return None, 0
    good = [a for a, b in (p for p in cv2.BFMatcher().knnMatch(d2, d1, k=2) if len(p) == 2) if a.distance < .75 * b.distance]
    if len(good) < 12: return None, 0
    A, _ = cv2.estimateAffinePartial2D(np.float32([k2[a.queryIdx].pt for a in good]), np.float32([k1[a.trainIdx].pt for a in good]), method=cv2.RANSAC, ransacReprojThreshold=3)
    if A is None: return None, 0
    H, W = g1.shape
    a = cv2.GaussianBlur(g1.astype(np.float32), (0, 0), 1.5); b = cv2.GaussianBlur(cv2.warpAffine(g2, A, (W, H), flags=cv2.INTER_AREA).astype(np.float32), (0, 0), 1.5)
    a -= a.mean(); b -= b.mean()
    return A, float((a * b).sum() / np.sqrt((a * a).sum() * (b * b).sum() + 1e-6))

g = json.load(open(f'{geo}/{pid}.json'))
P = np.asarray(Image.open(f'{ROOT}/art/{pid}-p.jpg').convert('RGB'), np.float32); M = np.asarray(Image.open(f'{ROOT}/art/{pid}-m.jpg').convert('RGB'), np.float32)
H, W = P.shape[:2]; R = np.clip(shown(g, W, H) + P - M, 0, 255)           # the painting as the app shows it at 100%
B = np.asarray(Image.open(photo).convert('RGB'))
k = 1100 / max(B.shape[:2]); A, s = align(R, cv2.resize(B, None, fx=k, fy=k, interpolation=cv2.INTER_AREA))
if A is None or s < .9: sys.exit(f'{pid}: the photograph does not line up ({s:.3f})')
A[:, :2] *= k
res = 1 / np.sqrt(abs(np.linalg.det(A[:, :2])))                             # the photograph's pixels per app picture pixel
sc = min(SC, res)
if sc < 1.3: sys.exit(f'{pid}: the photograph is too small to add anything ({res:.2f}x)')
W2, H2 = round(W * sc), round(H * sc); A2 = A * sc
I = cv2.warpAffine(B, A2, (W2, H2), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
ok = cv2.warpAffine(np.ones(B.shape[:2], np.uint8), A2, (W2, H2), flags=cv2.INTER_NEAREST)
ok = cv2.GaussianBlur(cv2.erode(ok, np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 3)[..., None]
detail = I - cv2.resize(cv2.resize(I, (W, H), interpolation=cv2.INTER_AREA), (W2, H2), interpolation=cv2.INTER_CUBIC)
# the photograph's detail scaled to the app picture's own (prints were cleaned up, photographs differ in contrast)
Id = cv2.resize(I, (W, H), interpolation=cv2.INTER_AREA); hI = Id - cv2.GaussianBlur(Id, (0, 0), 2); hR = R - cv2.GaussianBlur(R, (0, 0), 2)
gain = np.clip((hR * hI).sum((0, 1)) / ((hI * hI).sum((0, 1)) + 1e-6), .5, 1.6)
O = cv2.resize(R, (W2, H2), interpolation=cv2.INTER_CUBIC) + detail * gain * ok
D = O - shown(g, W2, H2)
os.makedirs(f'{ROOT}/art/hd', exist_ok=True)
for side, X in (('p', D), ('m', -D)):
    Image.fromarray(np.clip(X, 0, 255).astype(np.uint8)).save(f'{ROOT}/art/hd/{pid}-{side}.webp', quality=70, method=6)
print(pid, f'{W2}x{H2}', f'match {s:.3f}', f'{res:.1f}x photo', 'gain', np.round(gain, 2))
