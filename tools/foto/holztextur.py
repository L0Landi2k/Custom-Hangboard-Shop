"""Erzeugt eine Holztextur (verleimte Lamellen, Jahresringe, Markstrahlen, Poren) als numpy-Array.

Koordinaten in mm: x = Faserrichtung (Brettlänge), y = quer (Brett-Höhe). Rückgabe: RGB linear (h, w, 3)
und eine Höhenkarte (h, w) für Bump/Rauheit. Nur numpy, keine Fremdbilder.
"""
import numpy as np

HOLZARTEN = {
    # sRGB-Grundfarbe Frühholz, Faktor Spätholz, Ringbreite mm, Markstrahlen (Anzahl je cm²)
    "Buche": ((0.80, 0.60, 0.44), 0.76, 2.6, 1.3),
    "Esche": ((0.80, 0.66, 0.47), 0.62, 3.6, 0.0),
    "Ahorn": ((0.86, 0.75, 0.58), 0.88, 2.2, 0.4),
}

def _srgb2lin(c):
    c = np.asarray(c, dtype=np.float32)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)

def _rausch(rng, h, w, sx, sy):
    """Glattes Rauschen (Gauß im Frequenzraum), sx/sy = Korrelationslänge in Pixeln."""
    f = np.fft.rfft2(rng.standard_normal((h, w)).astype(np.float32))
    ky = np.fft.fftfreq(h)[:, None]; kx = np.fft.rfftfreq(w)[None, :]
    f *= np.exp(-2 * (np.pi ** 2) * ((kx * sx) ** 2 + (ky * sy) ** 2))
    r = np.fft.irfft2(f, s=(h, w)).astype(np.float32)
    return r / (r.std() + 1e-8)

def erzeuge(laenge_mm=620, hoehe_mm=220, px_mm=6, holz="Buche", lamelle_mm=47.5, saat=7):
    rng = np.random.default_rng(saat)
    grund, spaet, ring_mm, strahlen = HOLZARTEN.get(holz, HOLZARTEN["Buche"])
    w, h = int(laenge_mm * px_mm), int(hoehe_mm * px_mm)
    x = (np.arange(w, dtype=np.float32) / px_mm)[None, :]
    y = (np.arange(h, dtype=np.float32) / px_mm)[:, None]
    lam = np.floor(y / lamelle_mm).astype(int) * np.ones((1, w), int)
    n_lam = lam.max() + 1
    # großräumige Verwerfung der Fasern
    verz = _rausch(rng, h, w, 60 * px_mm, 6 * px_mm) * 1.4 + _rausch(rng, h, w, 12 * px_mm, 2 * px_mm) * 0.25
    ring = np.zeros((h, w), np.float32)
    ton = np.ones((h, w), np.float32)
    for i in range(n_lam):
        m = lam == i
        yy = (y - i * lamelle_mm) * np.ones((1, w), np.float32)
        art = rng.random()
        if art < 0.45:   # Fladern: Kathedralenbögen, Mark unterhalb der Lamelle
            yp = rng.uniform(-0.4, 1.4) * lamelle_mm
            tiefe = rng.uniform(4, 18)
            neigung = rng.uniform(-0.03, 0.03)
            phase = x * neigung + rng.uniform(0, 300)
            d = tiefe + 6 * np.sin(phase * 0.02) + 4 * np.sin(phase * 0.007 + 1)
            r = np.sqrt((yy - yp + verz) ** 2 + d ** 2 * 3.0)
        else:            # Rift/Halbrift: fast parallele Linien
            r = yy * rng.uniform(0.6, 1.0) + verz * 1.2 + x * rng.uniform(-0.004, 0.004) + rng.uniform(0, 50)
        ph = r / (ring_mm * rng.uniform(0.8, 1.25))
        fr = ph - np.floor(ph)
        sp = np.clip((fr - 0.72) / 0.2, 0, 1) ** 1.6 * np.clip((1.0 - fr) / 0.06, 0, 1)
        ring[m] = sp[m]
        ton[m] = rng.uniform(0.84, 1.08)
    # Poren / feine Faserstreifen (stark in x gestreckt)
    poren = _rausch(rng, h, w, 9 * px_mm, 0.18 * px_mm)
    poren = np.clip(poren * 0.5 + 0.5, 0, 1)
    # Markstrahlen: kurze dunkle Spindeln entlang der Faser
    strahl = np.zeros((h, w), np.float32)
    n = int(strahlen * laenge_mm * hoehe_mm / 100)
    if n:
        cx = rng.uniform(0, w, n).astype(int); cy = rng.uniform(0, h, n).astype(int)
        lx = (rng.uniform(0.6, 2.4, n) * px_mm).astype(int) + 1
        for a, b, l in zip(cx, cy, lx):
            for k in range(-l, l + 1):
                xx = a + k
                if 0 <= xx < w:
                    strahl[b, xx] = max(strahl[b, xx], 1 - (k / (l + 1)) ** 2)
        strahl = np.maximum(strahl, np.roll(strahl, 1, 0) * 0.5)
    # Leimfugen
    fuge = np.ones((h, 1), np.float32)
    rest = np.mod(y, lamelle_mm)
    fuge = np.where((rest < 0.18) | (rest > lamelle_mm - 0.12), 0.72, 1.0).astype(np.float32)
    hell = (1 - ring * (1 - spaet)) * (0.93 + 0.1 * poren) * (1 - 0.28 * strahl) * ton * fuge
    hell *= 1 + 0.035 * _rausch(rng, h, w, 25 * px_mm, 25 * px_mm)
    lin = _srgb2lin(grund)[None, None, :] * hell[..., None]
    # Spätholz/Strahlen etwas rötlicher
    lin[..., 2] *= (1 - 0.12 * ring)
    hoehe = 0.6 * ring + 0.3 * (1 - poren) + 0.6 * strahl
    return np.clip(lin, 0, 1), hoehe.astype(np.float32)

if __name__ == "__main__":
    import sys
    from PIL import Image
    lin, _ = erzeuge(px_mm=4)
    srgb = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * lin ** (1 / 2.4) - 0.055)
    Image.fromarray((srgb * 255).astype(np.uint8)).save(sys.argv[1] if len(sys.argv) > 1 else "holz.png")
