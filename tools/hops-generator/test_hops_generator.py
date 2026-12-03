"""Tests: python3 -m unittest test_hops_generator.py -v"""
import copy
import json
import math
import os
import re
import unittest

import hops_generator as hg

HIER = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(HIER, "werkzeuge.json"), encoding="utf-8"))
BEST = json.load(open(os.path.join(HIER, "beispiel_bestellung.json"), encoding="utf-8"))


def gen(best=None, cfg=None):
    return hg.erzeuge(copy.deepcopy(best or BEST), copy.deepcopy(cfg or CFG))


def mit_tasche(**aend):
    b = copy.deepcopy(BEST)
    b["elemente"][0].update(aend)
    return b


class Format(unittest.TestCase):
    def test_ascii_crlf(self):
        text = gen()[0]
        text.encode("ascii")
        self.assertNotIn("\n", text.replace("\r\n", ""))
        self.assertTrue(text.endswith("\r\n"))

    def test_aufbau_wie_hops66(self):
        z = gen()[0].split("\r\n")
        self.assertEqual(z[0], ";MAKROTYP=0")
        self.assertIn("VARS", z)
        i = z.index("START")
        self.assertEqual(z[i + 1], "Fertigteil (DX,DY,DZ,0,0,0.00,0.00,0.00,'',0,0,0)")
        muster = [r"^;", r"^VARS$", r"^   D[XYZ] := ", r"^START$", r"^Fertigteil ",
                  r"^TOOLM \(\d+,\d+,\d+,\d+,\d+,_ANF,'1'\)$",
                  r"^SP \(-?[\d.]+,-?[\d.]+,-?[\d.]+,0,0,_ANF(,0){17}\)$",
                  r"^G01 \(-?[\d.]+,-?[\d.]+,-?[\d.]+,0,0,0\)$",
                  r"^G02C \((-?[\d.]+,){5}0,0,0,0\)$", r"^EP \(0,_ANF,0\)$", r"^$"]
        for zeile in z:
            self.assertTrue(any(re.match(m, zeile) for m in muster), zeile)

    def test_sp_ep_paarweise(self):
        z = gen()[0].split("\r\n")
        offen = False
        for zeile in z:
            if zeile.startswith("SP "):
                self.assertFalse(offen); offen = True
            elif zeile.startswith("EP "):
                self.assertTrue(offen); offen = False
            elif zeile.startswith(("G01", "G02C")):
                self.assertTrue(offen, zeile)
        self.assertFalse(offen)

    def test_boegen_konsistent(self):
        z = gen()[0].split("\r\n")
        pos = None
        for zeile in z:
            nums = [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", zeile.split("(", 1)[-1])] if "(" in zeile else []
            if zeile.startswith(("SP ", "G01 ")):
                pos = nums[:2]
            elif zeile.startswith("G02C"):
                x, y, _, mx, my = nums[:5]
                self.assertAlmostEqual(math.hypot(pos[0] - mx, pos[1] - my), math.hypot(x - mx, y - my), places=2)
                # Uhrzeigersinn: Kreuzprodukt negativ
                cr = (pos[0] - mx) * (y - my) - (pos[1] - my) * (x - mx)
                self.assertLess(cr, 0)
                pos = [x, y]


class Geometrie(unittest.TestCase):
    def test_tasche_vollstaendig_ausgeraeumt(self):
        """Rasterprobe: jeder Punkt der Tasche liegt auf Endtiefe im Fraeserkreis einer Bahn."""
        for el_aend in ({}, {"breite": 40, "hoehe": 70, "eckradius": 6}, {"breite": 50, "hoehe": 50, "eckradius": 25}):
            best = mit_tasche(**el_aend)
            _, _, p, _, taschen, _, _ = gen(best)
            t = taschen[0]
            r = CFG["werkzeuge"]["102"]["durchmesser"] / 2
            pts = [(x, y) for op, x, y, z in p.bewegungen if op == t["name"] and abs(z + t["tiefe"]) < 1e-6]
            segs = list(zip(pts, pts[1:]))
            x0, y0, x1, y1 = t["_box"]
            rc = t["eckradius"]
            def in_tasche(x, y):
                dx = max(abs(x - t["x"]) - (t["breite"] / 2 - rc), 0)
                dy = max(abs(y - t["y"]) - (t["hoehe"] / 2 - rc), 0)
                return math.hypot(dx, dy) <= rc - 0.3
            def dist(p, a, b):
                ax, ay = b[0] - a[0], b[1] - a[1]
                L = ax * ax + ay * ay
                u = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * ax + (p[1] - a[1]) * ay) / L))
                return math.hypot(p[0] - a[0] - u * ax, p[1] - a[1] - u * ay)
            for i in range(61):
                for j in range(61):
                    q = (x0 + (x1 - x0) * i / 60, y0 + (y1 - y0) * j / 60)
                    if in_tasche(*q):
                        # Boegen sind als Sehnen genaehert -> 0.3 mm Toleranz
                        self.assertLess(min(dist(q, a, b) for a, b in segs), r + 0.3, (el_aend, q))


class Pruefungen(unittest.TestCase):
    def abgelehnt(self, best, text):
        with self.assertRaises(hg.PruefFehler) as cm:
            gen(best)
        self.assertIn(text, str(cm.exception))

    def test_zu_tief(self):
        self.abgelehnt(mit_tasche(tiefe=30), "Restboden")

    def test_ohne_spannzone_bis_zum_rand(self):
        # Brett wird von hinten angesaugt: unten gilt nur der normale Randabstand
        self.assertEqual(CFG["maschine"]["spannzone_unten_y"], 0)
        gen(mit_tasche(y=27))
        self.abgelehnt(mit_tasche(y=20), "Kante")

    def test_spannzone_falls_eingestellt(self):
        cfg = copy.deepcopy(CFG); cfg["maschine"]["spannzone_unten_y"] = 40
        with self.assertRaises(hg.PruefFehler) as cm:
            gen(mit_tasche(y=40), cfg)
        self.assertIn("Spannzone", str(cm.exception))

    def test_sloper(self):
        text, _, p, b, taschen, kanten, bericht = gen(mit_tasche(hoehe=34, tiefe=20, sloper=30))
        self.assertIn("TOOLM (301,", text)
        self.assertTrue(any("Sloper 30 Grad" in z for z in bericht))
        t = taschen[0]
        # Schaftfraeser bleibt oberhalb des Keils, V-Fraeser liegt auf der Schraege
        tb = math.tan(math.radians(30))
        for op, x, y, z in p.bewegungen:
            if op.endswith("Sloper") and z < 0:
                self.assertGreaterEqual(y, t["_box"][1] + (-z) * tb - 1e-3)
            if op == t["name"] and z < 0:
                self.assertGreaterEqual(y - 6, t["_box"][1] + 20 * tb - 1e-3)

    def test_sloper_zu_niedrig(self):
        # Keil 11,5 mm: fuer den Schaftfraeser bleiben nur 8,5 mm Hoehe
        self.abgelehnt(mit_tasche(hoehe=20, tiefe=20, sloper=30), "schmaler")

    def test_sloper_ohne_werkzeug(self):
        self.abgelehnt(mit_tasche(hoehe=34, tiefe=20, sloper=25), "kein V-Fraeser")

    def test_fase_oben(self):
        b = copy.deepcopy(BEST)
        b["elemente"][1] = {"typ": "griffkante", "name": "Fase", "werkzeug": "301", "fase_tiefe": 15}
        text = gen(b)[0]
        self.assertIn("TOOLM (301,", text)
        b["elemente"][-1]["fase_tiefe"] = 40
        with self.assertRaises(hg.PruefFehler):
            gen(b)

    def test_fase_abstand_griffe(self):
        b = mit_tasche(y=113)  # mit R10 noch erlaubt, mit Fase (11,5 mm) nicht mehr
        b["elemente"][1] = {"typ": "griffkante", "name": "Fase", "werkzeug": "301", "fase_tiefe": 20}
        with self.assertRaises(hg.PruefFehler) as cm:
            gen(b)
        self.assertIn("Griffkante", str(cm.exception))

    def test_radius_r20(self):
        b = copy.deepcopy(BEST)
        b["elemente"][1] = {"typ": "griffkante", "name": "Kante", "werkzeug": "203"}
        self.assertIn("TOOLM (203,", gen(b)[0])

    def test_taschenrand(self):
        b = mit_tasche(); b["taschenrand"] = "204"
        text, _, p, _, taschen, _, bericht = gen(b)
        self.assertIn("TOOLM (204,", text)
        t = taschen[0]
        x0, y0, x1, y1 = t["_box"]
        n = 0
        for op, x, y, z in p.bewegungen:
            if op == t["name"] + " Rand" and z < 0:
                n += 1
                self.assertAlmostEqual(z, -5)
                self.assertTrue(x0 + 5 - 1e-6 <= x <= x1 - 5 + 1e-6 and y0 + 5 - 1e-6 <= y <= y1 - 5 + 1e-6)
        self.assertGreater(n, 8)
        # Fertigschnitt liegt mit der Spitze genau an der Wand
        ys = [y for op, x, y, z in p.bewegungen if op.endswith("Rand") and z < 0]
        self.assertAlmostEqual(max(ys), y1 - 5)
        self.assertTrue(any("Taschenrand R5" in z for z in bericht))

    def test_taschenrand_zu_flach(self):
        b = mit_tasche(tiefe=4); b["taschenrand"] = "204"
        self.abgelehnt(b, "zu flach")

    def test_taschenrand_sloper(self):
        b = mit_tasche(hoehe=34, tiefe=20, sloper=30); b["taschenrand"] = "204"
        _, _, p, _, taschen, _, _ = gen(b)
        y0 = taschen[0]["_box"][1]
        ys = [y for op, x, y, z in p.bewegungen if op.endswith("Rand") and z < 0]
        # Spitze bleibt auf Tiefe 5 ueber der Schraege
        self.assertAlmostEqual(min(ys) - 5, y0 + 5 * math.tan(math.radians(30)))

    def test_taschenrand_steg(self):
        b = copy.deepcopy(BEST)
        b["elemente"].insert(1, dict(b["elemente"][0], name="Zweite", x=300 + 100 + 10.5))
        gen(b)
        b["taschenrand"] = "201"   # R10 braucht 20 mm Steg
        self.abgelehnt(b, "Steg")

    def test_werkzeugwechsel_minimal(self):
        # Oberkante R10 und Taschenrand R10: derselbe Fraeser, nur einmal einwechseln
        b = mit_tasche(); b["taschenrand"] = "201"
        text, *_, bericht = gen(b)
        self.assertEqual(text.count("TOOLM (201,"), 1)
        self.assertIn("Werkzeuge: 2 (102, 201), also 1 Wechsel", bericht[-1])
        b["taschenrand"] = "204"
        text, *_, bericht = gen(b)
        self.assertIn("Werkzeuge: 3 (102, 204, 201)", bericht[-1])

    def test_dicke_70(self):
        b = copy.deepcopy(BEST); b["brett"]["dicke_z"] = 70
        gen(b)
        b["brett"]["dicke_z"] = 71
        with self.assertRaises(hg.PruefFehler):
            gen(b)

    def test_eckradius_kleiner_fraeser(self):
        self.abgelehnt(mit_tasche(eckradius=4), "Eckradius")

    def test_rand(self):
        self.abgelehnt(mit_tasche(x=50), "Kante")

    def test_griffkante_abstand(self):
        self.abgelehnt(mit_tasche(y=115), "Griffkante")

    def test_werkzeug_unbekannt(self):
        self.abgelehnt(mit_tasche(werkzeug="999"), "nicht in Werkzeugliste")

    def test_falscher_werkzeugtyp(self):
        self.abgelehnt(mit_tasche(werkzeug="201"), "kein Schaftfraeser")

    def test_brett_zu_hoch(self):
        b = copy.deepcopy(BEST); b["brett"]["hoehe_y"] = 950
        self.abgelehnt(b, "Spannhoehe")

    def test_keine_zahl(self):
        self.abgelehnt(mit_tasche(tiefe="20"), "keine Zahl")

    def test_steg(self):
        b = copy.deepcopy(BEST)
        b["elemente"][0].update(x=150)
        b["elemente"].append(dict(b["elemente"][0], name="Zweite", x=255))
        self.abgelehnt(b, "Steg")

    def test_zwei_taschen_ok(self):
        b = copy.deepcopy(BEST)
        b["elemente"][0].update(x=150)
        b["elemente"].append(dict(b["elemente"][0], name="Zweite", x=450))
        text = gen(b)[0]
        self.assertEqual(text.count("TOOLM (102"), 1)  # Werkzeug nur einmal eingewechselt

    def test_umlaute_im_namen(self):
        b = mit_tasche(name="Fingerloch grün 'x'")
        gen(b)[0].encode("ascii")


if __name__ == "__main__":
    unittest.main()
