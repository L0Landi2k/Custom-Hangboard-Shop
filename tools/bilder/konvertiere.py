#!/usr/bin/env python3
"""PNG aus out/ -> WebP/JPG an die richtigen Stellen im Repo."""
import os
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.normpath(os.path.join(H, "..", ".."))
THEME = os.path.join(R, "wp-content/themes/hangboard/assets/img"); MEDIA = os.path.join(R, "setup/media")
os.makedirs(MEDIA, exist_ok=True)
def lade(n): return Image.open(os.path.join(H, "out", n + ".png"))
def auf_papier(im, farbe=(246, 242, 234)):
    bg = Image.new("RGB", im.size, farbe); bg.paste(im, mask=im.split()[3] if im.mode == "RGBA" else None); return bg
def zuschnitt(im):
    if im.mode == "RGBA":
        box = im.split()[3].getbbox()
        if box:
            m = 40; return im.crop((max(0, box[0]-m), max(0, box[1]-m), min(im.width, box[2]+m), min(im.height, box[3]+m)))
    return im
hero = zuschnitt(lade("hero-classic")); hero.thumbnail((1400, 1400)); hero.save(os.path.join(THEME, "hero-classic.webp"), quality=86)
for n in ["hangboard-classic", "hangboard-kompakt", "hangboard-pro", "hangboard-detail"]:
    im = auf_papier(lade(n)); im.thumbnail((1600, 1600)); im.save(os.path.join(MEDIA, n + ".webp"), quality=84)
d = auf_papier(lade("hangboard-detail")); d.thumbnail((1200, 1200)); d.save(os.path.join(THEME, "detail-leiste.webp"), quality=84)
for n in ["buche", "esche", "ahorn"]:
    im = lade("holz-" + n).convert("RGB").crop((0, 0, 1024, 512)).resize((960, 600)); im.save(os.path.join(THEME, f"holz-{n}.webp"), quality=82)
k = lade("konfigurator").convert("RGB"); k.thumbnail((1400, 1400)); k.save(os.path.join(THEME, "konfigurator.webp"), quality=84)
for n in ["set-wand", "set-balken", "set-platte", "set-portabel"]:
    lade(n).convert("RGB").save(os.path.join(MEDIA, n + ".webp"), quality=85)
# Social-Media-Bild 1200x630
og = Image.new("RGB", (1200, 630), (22, 20, 15)); h2 = zuschnitt(lade("hero-classic")); h2.thumbnail((1050, 520))
og.paste(h2, ((1200 - h2.width) // 2, (630 - h2.height) // 2), h2); og.save(os.path.join(THEME, "og-standard.jpg"), quality=85)
print("fertig")
