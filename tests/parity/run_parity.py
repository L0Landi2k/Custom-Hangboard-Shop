#!/usr/bin/env python3
"""Paritaetstest: Python-Generator (Referenz) vs. PHP-Port (Shop-Backend).

    python3 tests/parity/run_parity.py [anzahl] [seed]

Erzeugt Zufallsbestellungen (gueltige und ungueltige), laesst beide Generatoren laufen und
verlangt: gleiche Entscheidung (fraesbar/abgelehnt) und Byte-gleiche .hop-Datei.
"""
import copy, json, os, random, subprocess, sys

HIER = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HIER, "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "hops-generator"))
import hops_generator as hg  # noqa: E402

CFG = json.load(open(os.path.join(ROOT, "wp-content/plugins/hangboard-shop/config/werkzeuge.json"), encoding="utf-8"))


def zufall(rng):
    r1 = lambda a, b: round(rng.uniform(a, b), rng.choice([0, 0, 1, 1, 2]))
    dx, dy, dz = r1(180, 1550), r1(70, 420), r1(16, 74)
    els = []
    for i in range(rng.randint(0, 9)):
        b, h = r1(5, 160), r1(5, 70)
        el = {"typ": "tasche", "name": rng.choice(["Leiste", "Tasche 3F", "Mono", "Griff ä", "Henkel"]) + " %d" % i,
              "x": r1(-10, dx + 10), "y": r1(-10, dy + 10), "breite": b, "hoehe": h,
              "tiefe": r1(-1, 40), "eckradius": r1(1, 30)}
        if rng.random() < 0.8:
            el["werkzeug"] = rng.choice(["101", "102", "102", "103", "104", "201", "301", "999"])
        if rng.random() < 0.3:
            el["sloper"] = rng.choice([30, 22.5, 30, 25, 0, -5, 60])
        els.append(el)
    if rng.random() < 0.6:
        k = {"typ": "griffkante", "name": "Griffkante oben", "werkzeug": rng.choice(["201", "201", "202", "203", "301", "302", "102"])}
        if k["werkzeug"].startswith("30") and rng.random() < 0.9:
            k["fase_tiefe"] = r1(1, 45)
        if rng.random() < 0.3:
            k["richtung"] = rng.choice(["plus_x", "minus_x", "falsch"])
        if rng.random() < 0.3:
            k["tiefe_zusatz"] = r1(0, 0.7)
        els.append(k)
    best = {"bestellnummer": "HB-%04d" % rng.randint(1, 9999),
            "brett": {"laenge_x": dx, "hoehe_y": dy, "dicke_z": dz, "material": rng.choice(["Buche", "Esche", "Ahorn"])},
            "elemente": els}
    if rng.random() < 0.5:
        best["taschenrand"] = rng.choice(["204", "204", "201", "202", "102", "999", 204])
    return best


def gueltig_nah(rng):
    """Gueltige Bretter wie aus dem Konfigurator (damit viele Faelle wirklich fraesen)."""
    dx, dy, dz = rng.choice([450, 500, 600, 750, 800]), rng.choice([150, 180, 200, 220]), rng.choice([30, 35, 40, 60, 70])
    els, y = [], 55
    while y < dy - 45:
        x = 20
        while True:
            b, h = rng.choice([28, 55, 80, 110, 120]) + rng.choice([0, 0.5, 3]), rng.choice([20, 25, 28, 30]) + rng.choice([0, 0.5])
            if x + b > dx - 10:
                break
            els.append({"typ": "tasche", "name": "G%d" % len(els), "x": round(x + b / 2, 1), "y": round(y, 1), "breite": b, "hoehe": h,
                        "tiefe": rng.choice([10, 12.5, 15, 20]), "eckradius": rng.choice([6, 7, 8, 9.5]),
                        "werkzeug": rng.choice(["102", "102", "103"])})
            if rng.random() < 0.25:
                els[-1]["sloper"] = rng.choice([30, 22.5])
                els[-1]["hoehe"] = rng.choice([30, 34, 38, 40])
            x += b + rng.choice([12, 15, 25])
        y += 45
    if rng.random() < 0.7:
        nr = rng.choice(["201", "202", "203", "301", "302"])
        k = {"typ": "griffkante", "name": "Griffkante oben", "werkzeug": nr}
        if nr.startswith("30"):
            k["fase_tiefe"] = rng.choice([8, 10, 12.5, 15])
        els.append(k)
    best = {"bestellnummer": "HB-%d" % rng.randint(1, 99999), "brett": {"laenge_x": dx, "hoehe_y": dy, "dicke_z": dz, "material": "Buche"}, "elemente": els}
    if rng.random() < 0.6:
        best["taschenrand"] = rng.choice(["204", "204", "201"])
    return best


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 400
    seed = int(sys.argv[2]) if len(sys.argv) > 2 else 4711
    rng = random.Random(seed)
    faelle = [{"best": (zufall(rng) if i % 2 else gueltig_nah(rng)), "cfg": CFG} for i in range(n)]
    py = []
    for f in faelle:
        try:
            py.append({"ok": True, "text": hg.erzeuge(copy.deepcopy(f["best"]), copy.deepcopy(f["cfg"]))[0]})
        except hg.PruefFehler as e:
            py.append({"ok": False, "fehler": str(e)})
    res = subprocess.run(["php", os.path.join(HIER, "hop_cli.php")], input=json.dumps(faelle).encode(), capture_output=True)
    if res.returncode != 0:
        print(res.stderr.decode(), res.stdout.decode()[:2000]); return 1
    php = json.loads(res.stdout)
    schlecht = 0
    for i, (a, b) in enumerate(zip(py, php)):
        if a["ok"] != b["ok"] or (a["ok"] and a["text"] != b["text"]):
            schlecht += 1
            if schlecht <= 3:
                print("ABWEICHUNG Fall %d: python=%s php=%s" % (i, a["ok"], b["ok"]))
                print(json.dumps(faelle[i]["best"])[:600])
                if a["ok"] and b["ok"]:
                    la, lb = a["text"].split("\r\n"), b["text"].split("\r\n")
                    for j, (x, y) in enumerate(zip(la, lb)):
                        if x != y:
                            print("  Zeile %d\n  py : %s\n  php: %s" % (j, x, y)); break
                else:
                    print("  py :", a.get("fehler", "")[:300], "\n  php:", b.get("fehler", "")[:300])
    ok = sum(1 for a in py if a["ok"])
    print("Paritaet: %d Faelle, %d fraesbar, %d abgelehnt, %d Abweichungen" % (n, ok, n - ok, schlecht))
    return 1 if schlecht else 0


if __name__ == "__main__":
    sys.exit(main())
