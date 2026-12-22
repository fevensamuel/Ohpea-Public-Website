"""
Traces public/ohpea-mark.png into the layered vector paths in src/components/home/markPaths.ts
(used as the crisp watermark). Needs: pillow, numpy, opencv-python, scikit-image.
Usage: python scripts/trace-logo-mark.py
"""
import json
import cv2
import numpy as np
from PIL import Image
from skimage import measure

S = 3  # supersample so contours are smooth
im = Image.open('public/ohpea-mark.png').convert('RGBA')
W, H = im.size
big = np.array(im.resize((W * S, H * S), Image.LANCZOS)).astype(np.float32)
rgb, alpha = big[..., :3], big[..., 3] / 255.0
centers = {'dark': (7, 81, 48), 'hill': (76, 116, 86), 'sage': (146, 162, 131), 'sun': (250, 168, 71),
           'peach': (249, 205, 146), 'mint': (185, 213, 195), 'sky': (247, 238, 218)}
names = list(centers)
lab = cv2.cvtColor((rgb / 255.0).astype(np.float32), cv2.COLOR_RGB2LAB).reshape(-1, 3)
cl = cv2.cvtColor((np.array([centers[n] for n in names], np.float32) / 255.0).reshape(1, -1, 3), cv2.COLOR_RGB2LAB).reshape(-1, 3)
cls = ((lab[:, None, :] - cl[None, :, :]) ** 2).sum(-1).argmin(1).reshape(rgb.shape[:2])
solid = alpha > 0.5
spec = {'arch': (['dark'], 1.6, 0.9), 'hills': (['hill'], 2.4, 1.1), 'haze': (['sage'], 3.0, 1.2), 'sun': (['sun', 'peach'], 3.2, 1.2)}
out = {}
for key, (members, sigma, tol) in spec.items():
    m = np.zeros(cls.shape, np.float32)
    for n in members:
        m += (cls == names.index(n)) & solid
    if key == 'sun':  # the sun is a disc: keep its largest blob
        _, lbl, st, _ = cv2.connectedComponentsWithStats((m > 0).astype(np.uint8))
        m = (lbl == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.float32)
    m = cv2.GaussianBlur(m, (0, 0), sigma)
    parts = []
    for c in measure.find_contours(m, 0.5):
        if len(c) < 12:
            continue
        c = measure.approximate_polygon(c, tolerance=tol)
        if len(c) < 4:
            continue
        parts.append('M' + ' L'.join('%.1f %.1f' % (x / S, y / S) for y, x in c) + 'Z')
    out[key] = ' '.join(parts)
print(json.dumps({'viewBox': f'0 0 {W} {H}', **{k: len(v) for k, v in out.items()}}))
# paste the printed paths into markPaths.ts (see that file's header for the layout)
json.dump(out, open('mark_paths.json', 'w'))
