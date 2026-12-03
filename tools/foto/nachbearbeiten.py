"""Kamera-Look fuer gerenderte Produktbilder: leichte Vignette, Korn, Farbsaum (wie ein echtes Objektiv).

    python3 tools/foto/nachbearbeiten.py eingang.png ausgang.png
"""
import sys
import numpy as np
from PIL import Image

im = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(np.float32) / 255
h, w = im.shape[:2]
yy, xx = np.mgrid[0:h, 0:w]
rr = np.hypot((xx - w / 2) / (w / 2), (yy - h / 2) / (h / 2))
im *= (1 - 0.16 * np.clip(rr - 0.35, 0, None) ** 1.6)[..., None]
sh = max(1, w // 1400)
im[..., 0] = np.roll(im[..., 0], sh, 1); im[..., 2] = np.roll(im[..., 2], -sh, 1)
rng = np.random.default_rng(3)
im += rng.normal(0, 0.012, im.shape[:2])[..., None] * (0.6 + 0.4 * (1 - im))
Image.fromarray((np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8)).save(sys.argv[2] if len(sys.argv) > 2 else sys.argv[1])
