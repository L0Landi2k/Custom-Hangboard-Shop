#!/usr/bin/env python3
"""Laedt die Ratgeber-Bilder aus bilder.json und speichert sie als WebP (1600 px breit) in setup/media.

Aufruf: python3 tools/ratgeber/bilder_holen.py   (braucht Pillow und Zugriff auf die Bild-URLs)
"""
import io
import json
import urllib.request
from pathlib import Path

from PIL import Image

HIER = Path(__file__).resolve().parent
ZIEL = HIER.parents[1] / "setup" / "media"

for name, url in json.loads((HIER / "bilder.json").read_text()).items():
    if name.startswith("_"):
        continue
    pfad = ZIEL / name
    if pfad.exists():
        print("vorhanden", name)
        continue
    with urllib.request.urlopen(url, timeout=60) as r:
        im = Image.open(io.BytesIO(r.read())).convert("RGB")
    if im.width > 1600:
        im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(pfad, "WEBP", quality=80, method=6)
    print("gespeichert", name, im.size, pfad.stat().st_size // 1024, "KB")
