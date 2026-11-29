#!/usr/bin/env python3
"""
Prototyp: Hangboard-Bestellung (JSON) -> NC-HOPS .hop (Holz-Her Evolution 7405, HOPS 6.6)

Nur Python-Standardbibliothek. Aufruf:
    python3 hops_generator.py bestellung.json [-w werkzeuge.json] [-o ausgabe.hop]

Erzeugt <bestellnummer>.hop (ASCII, CRLF) und eine SVG-Vorschau.

Koordinatensystem (siehe README):
  X = 0 linke Brettkante, nach rechts
  Y = 0 untere Brettkante (liegt auf der Auflage / Spannseite), nach oben
  Z = 0 Brettoberflaeche (Sichtseite), negativ = ins Material

SICHERHEIT: Ausgabe ist ein Vorschlag. Immer in HOPS simulieren und zuerst in MDF fraesen.
"""
import argparse
import json
import math
import os
import sys

VERSION = "0.1.0"


class PruefFehler(Exception):
    """Bestellung oder Ergebnis verletzt eine Grenze. Es wird KEINE Datei geschrieben."""


# --------------------------------------------------------------------------- Format

def f(v):
    """Zahl wie in HOPS-Beispielen: max. 3 Nachkommastellen, ohne Nullen am Ende."""
    if not math.isfinite(v):
        raise PruefFehler("Ungueltige Zahl im Ergebnis: %r" % v)
    s = "%.3f" % v
    s = s.rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def ascii_text(s, maxlen=40):
    """Nur einfache ASCII-Zeichen (keine Umlaute, keine Hochkommas)."""
    ers = {"ae": "ä", "oe": "ö", "ue": "ü", "Ae": "Ä", "Oe": "Ö", "Ue": "Ü", "ss": "ß"}
    for neu, alt in ers.items():
        s = s.replace(alt, neu)
    erlaubt = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_. "
    return "".join(c for c in s if c in erlaubt)[:maxlen].strip()


# --------------------------------------------------------------------------- Programm-Aufbau

class Programm:
    """Sammelt Befehle und protokolliert jede Bewegung fuer die Nachpruefung."""

    def __init__(self, sicher_z):
        self.zeilen = []
        self.bewegungen = []   # (op_name, x, y, z)
        self.sicher_z = sicher_z
        self.pos = None
        self.op = ""

    def werkzeug(self, cmd, nr, wz):
        self.zeilen.append("%s (%s,%d,%d,%d,%d,_ANF,'1')" % (
            cmd, nr, wz["eintauch"], wz["vorschub"], wz["austauch"], wz["drehzahl"]))

    def sp(self, x, y, z):
        self.zeilen.append("SP (%s,%s,%s,0,0,_ANF,%s)" % (f(x), f(y), f(z), ",".join(["0"] * 17)))
        self._merke(x, y, z)

    def g01(self, x, y, z):
        if self.pos and all(abs(a - b) < 1e-6 for a, b in zip(self.pos, (x, y, z))):
            return  # Nulllaenge weglassen
        self.zeilen.append("G01 (%s,%s,%s,0,0,0)" % (f(x), f(y), f(z)))
        self._merke(x, y, z)

    def g02c(self, x, y, z, mx, my):
        """Kreisbogen im Uhrzeigersinn, Mittelpunkt absolut (wie in HOPS-6.6-Beispielen)."""
        self.zeilen.append("G02C (%s,%s,%s,%s,%s,0,0,0,0)" % (f(x), f(y), f(z), f(mx), f(my)))
        # Fuer Pruefung und Vorschau Zwischenpunkte auf dem Bogen erfassen (alle ~3 Grad)
        r = math.hypot(x - mx, y - my)
        r0 = math.hypot(self.pos[0] - mx, self.pos[1] - my)
        if abs(r - r0) > 0.01:
            raise PruefFehler("%s: Bogen mit ungleichem Radius" % self.op)
        a0 = math.atan2(self.pos[1] - my, self.pos[0] - mx)
        a1 = math.atan2(y - my, x - mx)
        span = (a0 - a1) % (2 * math.pi)
        n = max(1, int(math.degrees(span) / 3))
        z0 = self.pos[2]
        for i in range(1, n):
            a = a0 - span * i / n
            self.bewegungen.append((self.op, mx + r * math.cos(a), my + r * math.sin(a), z0 + (z - z0) * i / n))
        self._merke(x, y, z)

    def ep(self):
        self.zeilen.append("EP (0,_ANF,0)")
        self.pos = None

    def _merke(self, x, y, z):
        self.pos = (x, y, z)
        self.bewegungen.append((self.op, x, y, z))


# --------------------------------------------------------------------------- Tasche

def tasche_bahnen(el, wz):
    """Konzentrische Bahnen (innen -> aussen) fuer eine Rechtecktasche mit Eckradius."""
    r = wz["durchmesser"] / 2.0
    w, h, rc = el["breite"], el["hoehe"], el["eckradius"]
    min_halb = min(w, h) / 2.0
    stufe_max = wz["durchmesser"] * wz["ueberlappung"]
    n = max(1, int(math.ceil((min_halb - r) / stufe_max - 1e-9)))
    stufe = (min_halb - r) / n
    bahnen = []
    for k in range(n, -1, -1):          # k = n innerste (zur Linie entartet), k = 0 Schlichtbahn
        inset = r + k * stufe
        a = max(w / 2.0 - inset, 0.0)
        b = max(h / 2.0 - inset, 0.0)
        c = max(rc - inset, 0.0)
        bahnen.append((a, b, min(c, a, b)))
    return bahnen, stufe


def schleife(p, cx, cy, a, b, c, z):
    """Eine Bahn im Uhrzeigersinn, Start/Ende oben Mitte (cx, cy+b)."""
    p.g01(cx, cy + b, z)
    if a == 0 and b == 0:
        return
    p.g01(cx + a - c, cy + b, z)
    if c > 0:
        p.g02c(cx + a, cy + b - c, z, cx + a - c, cy + b - c)
    p.g01(cx + a, cy - b + c, z)
    if c > 0:
        p.g02c(cx + a - c, cy - b, z, cx + a - c, cy - b + c)
    p.g01(cx - a + c, cy - b, z)
    if c > 0:
        p.g02c(cx - a, cy - b + c, z, cx - a + c, cy - b + c)
    p.g01(cx - a, cy + b - c, z)
    if c > 0:
        p.g02c(cx - a + c, cy + b, z, cx - a + c, cy + b - c)
    p.g01(cx, cy + b, z)


def fraese_tasche(p, el, wz):
    cx, cy = el["x"], el["y"]
    r = wz["durchmesser"] / 2.0
    bahnen, _ = tasche_bahnen(el, wz)
    n_z = int(math.ceil(el["tiefe"] / wz["max_zustellung"] - 1e-9))
    tiefen = [-el["tiefe"] * (i + 1) / n_z for i in range(n_z)]
    # Rampe auf der Mittellinie der laengeren Seite
    if el["breite"] >= el["hoehe"]:
        L = el["breite"] / 2.0 - r
        p1, p2 = (cx - L, cy), (cx + L, cy)
    else:
        L = el["hoehe"] / 2.0 - r
        p1, p2 = (cx, cy - L), (cx, cy + L)
    tan_a = math.tan(math.radians(wz["rampenwinkel"]))
    z_vorher = 0.0
    for z in tiefen:
        z_start = z_vorher + (p.sicher_z if z_vorher == 0 else 1.0)
        p.sp(p1[0], p1[1], z_start)
        # Zickzack-Rampe von z_start auf z
        rest = (z_start - z) / tan_a       # benoetigter Horizontalweg
        akt, ziel, zz = p1, p2, z_start
        for _ in range(200):
            seg = math.hypot(ziel[0] - akt[0], ziel[1] - akt[1])
            if rest <= seg:
                t = rest / seg
                akt = (akt[0] + (ziel[0] - akt[0]) * t, akt[1] + (ziel[1] - akt[1]) * t)
                p.g01(akt[0], akt[1], z)
                break
            rest -= seg
            zz -= seg * tan_a
            p.g01(ziel[0], ziel[1], zz)
            akt, ziel = ziel, (p1 if ziel == p2 else p2)
        else:
            raise PruefFehler("%s: Rampe konnte nicht berechnet werden" % el["name"])
        for a, b, c in bahnen:
            schleife(p, cx, cy, a, b, c, z)
        p.g01(p.pos[0], p.pos[1], p.sicher_z)
        p.ep()
        z_vorher = z
    return n_z, len(bahnen)


# --------------------------------------------------------------------------- V-Fraeser (Sloper, Fase)

def v_werkzeug(cfg, neigung):
    """V-Fraeser, dessen halber Spitzenwinkel der gewuenschten Neigung entspricht."""
    for nr in sorted(cfg["werkzeuge"]):
        w = cfg["werkzeuge"][nr]
        if w.get("typ") == "v" and abs(w["winkel"] / 2.0 - neigung) < 1e-6:
            return nr
    return None


def tan_grad(g):
    return math.tan(g * (math.pi / 180.0))


def keil_ebenen(p, wz, y_plan, tan_b, tiefe, y_ende, x_bereich):
    """Schraege Flaeche y = y_plan + (-z) * tan_b mit dem V-Fraeser freilegen.

    Der Keil zwischen dieser Flaeche und y_ende wird ebenenweise von oben nach unten
    abgetragen. Die Flanke des Fraesers liegt dabei immer genau auf der Flaeche.
    Ebenenabstand 0,4 x Kegelhoehe, Bahnabstand 0,4 x D: so traegt immer nur der Kegel,
    nie der Schaft.
    """
    D = wz["durchmesser"]
    H = D / 2.0 / tan_b
    n_z = int(math.ceil(tiefe / (0.4 * H) - 1e-9))
    w_max = 0.4 * D
    for k in range(1, n_z + 1):
        d = tiefe * k / n_z
        z = -d
        y_a = y_plan + d * tan_b
        span = max(0.0, y_ende - y_a)
        n_y = int(math.ceil(span / w_max - 1e-9))
        ys = [y_a + span * j / n_y for j in range(n_y + 1)] if n_y > 0 else [y_a]
        rho = min(D / 2.0, d * tan_b)
        xa, xb = x_bereich(rho)
        vor = True
        for j, y in enumerate(ys):
            x1, x2 = (xa, xb) if vor else (xb, xa)
            if j == 0:
                p.sp(x1, y, p.sicher_z)
            p.g01(x1, y, z)
            p.g01(x2, y, z)
            vor = not vor
        p.g01(p.pos[0], p.pos[1], p.sicher_z)
        p.ep()
    return n_z


def fraese_sloper(p, el, wz):
    """Untere Auflageflaeche der Tasche mit der Neigung el['sloper'] (nach vorne abfallend)."""
    x0, y0, x1, y1 = el["_box"]
    t = tan_grad(el["sloper"])
    rc = el["eckradius"]
    return keil_ebenen(p, wz, y0, t, el["tiefe"], y0 + el["tiefe"] * t,
                       lambda rho: (x0 + max(rho, rc), x1 - max(rho, rc)))


def fraese_fase(p, el, wz, brett):
    """Obere Vorderkante als Schraege (Fase) mit V-Fraeser, ueber die ganze Laenge."""
    dx, dy = brett["laenge_x"], brett["hoehe_y"]
    t = tan_grad(wz["winkel"] / 2.0)
    c = el["fase_tiefe"]
    frei = wz["durchmesser"] / 2.0 + 5.0
    return keil_ebenen(p, wz, dy - c * t, t, c, dy, lambda rho: (-frei, dx + frei))


def kantenmass(cfg, k):
    """Wie weit die Oberkante nach unten in die Sichtflaeche reicht (Y)."""
    wz = cfg["werkzeuge"][k["werkzeug"]]
    if wz["typ"] == "v":
        return k["fase_tiefe"] * tan_grad(wz["winkel"] / 2.0)
    return wz["radius"]


# --------------------------------------------------------------------------- Taschenrand

def fraese_taschenrand(p, el, wz):
    """Vorderkante rund um die Tasche mit dem Abrundfraeser runden.

    Die Spitze (Durchmesser spitzen_durchmesser) laeuft auf Tiefe R an der Taschenwand entlang,
    das Radiusprofil darueber rundet die Kante zur Sichtflaeche. Beim Sloper wird die untere
    Wand auf Tiefe R genommen (_rbox), so bleibt das Profil ueber der Schraege.
    """
    x0, y0, x1, y1 = el["_rbox"]
    c = wz["spitzen_durchmesser"] / 2.0
    cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
    z = -wz["radius"]
    vs = wz["vorschnitt"]
    for v in ((vs, 0.0) if vs > 0 else (0.0,)):
        a = max((x1 - x0) / 2.0 - c - v, 0.0)
        b = max((y1 - y0) / 2.0 - c - v, 0.0)
        cc = min(max(el["eckradius"] - c - v, 0.0), a, b)
        p.sp(cx, cy + b, p.sicher_z)
        schleife(p, cx, cy, a, b, cc, z)
        p.g01(p.pos[0], p.pos[1], p.sicher_z)
        p.ep()
    return 2 if vs > 0 else 1


# --------------------------------------------------------------------------- Griffkante

def fraese_griffkante(p, el, wz, brett):
    """Obere Vorderkante (Y = DY) mit Abrundfraeser runden, ueber die ganze Laenge."""
    dx, dy = brett["laenge_x"], brett["hoehe_y"]
    R = wz["radius"]
    y_nenn = dy + wz["spitzen_durchmesser"] / 2.0
    z = -(R + el.get("tiefe_zusatz", 0.0))
    frei = wz["durchmesser"] / 2.0 + 5.0       # komplett ausserhalb des Bretts ansetzen
    xa, xe = -frei, dx + frei
    if el.get("richtung", "minus_x") == "minus_x":
        xa, xe = xe, xa
    for y in (y_nenn + wz["vorschnitt"], y_nenn) if wz["vorschnitt"] > 0 else (y_nenn,):
        p.sp(xa, y, p.sicher_z)
        p.g01(xa, y, z)
        p.g01(xe, y, z)
        p.g01(xe, y, p.sicher_z)
        p.ep()


# --------------------------------------------------------------------------- Pruefungen

def zahl(d, key, ctx):
    v = d.get(key)
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v):
        raise PruefFehler("%s: '%s' fehlt oder ist keine Zahl" % (ctx, key))
    return float(v)


def pruefe_bestellung(best, cfg):
    fehler = []
    g, m = cfg["grenzen"], cfg["maschine"]
    b = best.get("brett") or {}
    for k in ("laenge_x", "hoehe_y", "dicke_z"):
        b[k] = zahl(b, k, "Brett")
    if not g["brett_x_min"] <= b["laenge_x"] <= g["brett_x_max"]:
        fehler.append("Brettlaenge %g ausserhalb %g..%g" % (b["laenge_x"], g["brett_x_min"], g["brett_x_max"]))
    if not g["brett_y_min"] <= b["hoehe_y"] <= m["max_spannhoehe_y"]:
        fehler.append("Bretthoehe %g ausserhalb %g..%g (Spannhoehe)" % (b["hoehe_y"], g["brett_y_min"], m["max_spannhoehe_y"]))
    if not g["brett_z_min"] <= b["dicke_z"] <= g["brett_z_max"]:
        fehler.append("Brettdicke %g ausserhalb %g..%g" % (b["dicke_z"], g["brett_z_min"], g["brett_z_max"]))

    elemente = best.get("elemente")
    if not isinstance(elemente, list) or not elemente:
        raise PruefFehler("Keine Elemente in der Bestellung")
    taschen, kanten = [], []
    rand_nr, rwz = best.get("taschenrand"), None
    if rand_nr is not None:
        rand_nr = str(rand_nr)
        rwz = cfg["werkzeuge"].get(rand_nr)
        if rwz is None or rwz.get("typ") != "radius":
            fehler.append("Taschenrand: Werkzeug %s ist kein Abrundfraeser der Werkzeugliste" % rand_nr)
            rwz = None
    R_rand = rwz["radius"] if rwz else 0.0
    for i, el in enumerate(elemente):
        el.setdefault("name", "Element %d" % (i + 1))
        el["name"] = ascii_text(str(el["name"])) or "Element %d" % (i + 1)
        typ = el.get("typ")
        nr = str(el.get("werkzeug", cfg["standard"].get(typ, "")))
        wz = cfg["werkzeuge"].get(nr)
        el["werkzeug"] = nr
        ctx = el["name"]
        if typ not in ("tasche", "griffkante"):
            fehler.append("%s: unbekannter Typ %r" % (ctx, typ))
            continue
        if wz is None:
            fehler.append("%s: Werkzeug %s nicht in Werkzeugliste" % (ctx, nr))
            continue
        if typ == "tasche":
            if wz["typ"] != "schaft":
                fehler.append("%s: Werkzeug %s ist kein Schaftfraeser" % (ctx, nr))
                continue
            for k in ("x", "y", "breite", "hoehe", "tiefe", "eckradius"):
                el[k] = zahl(el, k, ctx)
            el["sloper"] = zahl(el, "sloper", ctx) if "sloper" in el else 0.0
            keil = 0.0                           # Sloper: so viel Hoehe bleibt fuer den V-Fraeser stehen
            if el["sloper"] != 0:
                vnr = v_werkzeug(cfg, el["sloper"])
                if not 0 < el["sloper"] < 60:
                    fehler.append("%s: Sloper-Neigung %g Grad nicht moeglich" % (ctx, el["sloper"]))
                elif vnr is None:
                    fehler.append("%s: kein V-Fraeser fuer Sloper %g Grad in der Werkzeugliste" % (ctx, el["sloper"]))
                else:
                    el["sloper_werkzeug"] = vnr
                    vw = cfg["werkzeuge"][vnr]
                    keil = el["tiefe"] * tan_grad(el["sloper"])
                    rho = min(vw["durchmesser"] / 2.0, keil)
                    if el["hoehe"] - keil < rho - 1e-9:
                        fehler.append("%s: zu niedrig fuer Sloper %g Grad" % (ctx, el["sloper"]))
                    if el["breite"] - 2 * max(rho, el["eckradius"]) < 10 - 1e-9:
                        fehler.append("%s: zu schmal fuer Sloper (V-Fraeser)" % ctx)
            hf = el["hoehe"] - keil
            d, r = wz["durchmesser"], wz["durchmesser"] / 2.0
            if el["eckradius"] < r - 1e-9:
                fehler.append("%s: Eckradius %g < Fraeserradius %g" % (ctx, el["eckradius"], r))
            if el["eckradius"] > min(el["breite"], hf) / 2.0 + 1e-9:
                fehler.append("%s: Eckradius groesser als halbe Taschenbreite/-hoehe" % ctx)
            if min(el["breite"], hf) < d + 1:
                fehler.append("%s: Tasche schmaler als Fraeser-D + 1 mm (%g)" % (ctx, d + 1))
            if max(el["breite"], hf) < 2 * d:
                fehler.append("%s: Tasche zu klein zum Rampen (laengere Seite < 2 x D)" % ctx)
            if el["tiefe"] <= 0:
                fehler.append("%s: Tiefe muss > 0 sein" % ctx)
            if el["tiefe"] > b["dicke_z"] - g["min_restboden"]:
                fehler.append("%s: Tiefe %g laesst weniger als %g mm Restboden" % (ctx, el["tiefe"], g["min_restboden"]))
            if el["tiefe"] > wz["schneidenlaenge"] - 2:
                fehler.append("%s: Tiefe %g > Schneidenlaenge - 2 mm" % (ctx, el["tiefe"]))
            x0, x1 = el["x"] - el["breite"] / 2, el["x"] + el["breite"] / 2
            y0, y1 = el["y"] - el["hoehe"] / 2, el["y"] + el["hoehe"] / 2
            rand = max(g["min_randabstand"], R_rand)
            if rwz:
                c = rwz["spitzen_durchmesser"] / 2.0
                ry0 = y0 + R_rand * tan_grad(el["sloper"]) if keil > 0 else y0
                if el["tiefe"] < R_rand - 1e-9:
                    fehler.append("%s: zu flach fuer Taschenrand R%g (min. %g mm tief)" % (ctx, R_rand, R_rand))
                if min(x1 - x0, y1 - ry0) < 2 * c - 1e-9:
                    fehler.append("%s: zu schmal fuer den Abrundfraeser (min. %g mm)" % (ctx, 2 * c))
                el["_rbox"] = (x0, ry0, x1, y1)
                el["_rand"] = rand_nr
            if x0 < rand or x1 > b["laenge_x"] - rand:
                fehler.append("%s: zu nah an linker/rechter Kante (min. %g mm)" % (ctx, rand))
            if y1 > b["hoehe_y"] - rand:
                fehler.append("%s: zu nah an oberer Kante (min. %g mm)" % (ctx, rand))
            if y0 < max(rand, m["spannzone_unten_y"]):
                if m["spannzone_unten_y"] > rand:
                    fehler.append("%s: ragt in Spannzone unten (Y < %g)" % (ctx, m["spannzone_unten_y"]))
                else:
                    fehler.append("%s: zu nah an unterer Kante (min. %g mm)" % (ctx, rand))
            el["_box"] = (x0, y0, x1, y1)
            el["_fbox"] = (x0, y0 + keil, x1, y1)   # Bereich des Schaftfraesers
            taschen.append(el)
        elif wz["typ"] == "v":
            el["fase_tiefe"] = zahl(el, "fase_tiefe", ctx)
            if not 3 <= el["fase_tiefe"] <= b["dicke_z"] - g["min_restboden"]:
                fehler.append("%s: Fasentiefe %g mm ausserhalb 3..%g mm" % (ctx, el["fase_tiefe"], b["dicke_z"] - g["min_restboden"]))
            kanten.append(el)
        else:
            if wz["typ"] != "radius":
                fehler.append("%s: Werkzeug %s ist kein Radius- oder V-Fraeser" % (ctx, nr))
                continue
            el["tiefe_zusatz"] = float(el.get("tiefe_zusatz", 0.0))
            if not 0 <= el["tiefe_zusatz"] <= 0.5:
                fehler.append("%s: tiefe_zusatz nur 0..0.5 mm" % ctx)
            if el.get("richtung", "minus_x") not in ("plus_x", "minus_x"):
                fehler.append("%s: richtung muss plus_x oder minus_x sein" % ctx)
            if wz["radius"] > b["dicke_z"] - g["min_restboden"]:
                fehler.append("%s: Radius zu gross fuer Brettdicke" % ctx)
            kanten.append(el)
    if len(kanten) > 1:
        fehler.append("Nur eine Griffkante pro Brett erlaubt")
    # Stege zwischen Taschen (mit Taschenrand: beide Rundungen muessen Platz haben)
    steg = max(g["min_steg"], 2 * R_rand)
    for i in range(len(taschen)):
        for j in range(i + 1, len(taschen)):
            a, c = taschen[i]["_box"], taschen[j]["_box"]
            abst = max(c[0] - a[2], a[0] - c[2], c[1] - a[3], a[1] - c[3])
            if abst < steg:
                fehler.append("%s / %s: Steg %.1f mm < %g mm" % (taschen[i]["name"], taschen[j]["name"], abst, steg))
    # Taschen gegen Griffkante
    for k in kanten:
        R = kantenmass(cfg, k)
        for t in taschen:
            st = max(g["min_steg"], R_rand)
            if t["_box"][3] > b["hoehe_y"] - R - st:
                fehler.append("%s: zu nah an der Griffkante (%g + Steg %g)" % (t["name"], R, st))
    if fehler:
        raise PruefFehler("Bestellung abgelehnt:\n  - " + "\n  - ".join(fehler))
    return b, taschen, kanten


def pruefe_ergebnis(p, b, taschen, kanten, cfg):
    """Zweite, unabhaengige Pruefung auf den erzeugten Bewegungen."""
    fehler = []
    sz = cfg["maschine"]["sicherheitshoehe_z"]
    max_tiefe = b["dicke_z"] - cfg["grenzen"]["min_restboden"]
    for op, x, y, z in p.bewegungen:
        if z > sz + 1e-6:
            fehler.append("%s: Z %.3f ueber Sicherheitshoehe" % (op, z))
        if z < -max_tiefe - 1e-6:
            fehler.append("%s: Z %.3f tiefer als erlaubt (%.1f)" % (op, z, -max_tiefe))
    for t in taschen:
        wz = cfg["werkzeuge"][t["werkzeug"]]
        r = wz["durchmesser"] / 2.0
        x0, y0, x1, y1 = t["_fbox"]
        for op, x, y, z in p.bewegungen:
            if op != t["name"] or z >= 0:
                continue
            if x - r < x0 - 1e-3 or x + r > x1 + 1e-3 or y - r < y0 - 1e-3 or y + r > y1 + 1e-3:
                fehler.append("%s: Fraeser verlaesst Tasche bei X%.3f Y%.3f" % (op, x, y))
            if z < -t["tiefe"] - 1e-6:
                fehler.append("%s: tiefer als bestellt" % op)
    for t in taschen:
        if t["sloper"] == 0:
            continue
        wz = cfg["werkzeuge"][t["sloper_werkzeug"]]
        tb = tan_grad(t["sloper"])
        x0, y0, x1, y1 = t["_box"]
        for op, x, y, z in p.bewegungen:
            if op != t["name"] + " Sloper" or z >= 0:
                continue
            rho = min(wz["durchmesser"] / 2.0, -z * tb)
            if y < y0 + (-z) * tb - 1e-3:
                fehler.append("%s: V-Fraeser unter der Sloper-Flaeche (Y %.3f)" % (op, y))
            if x - rho < x0 - 1e-3 or x + rho > x1 + 1e-3 or y + rho > y1 + 1e-3:
                fehler.append("%s: V-Fraeser verlaesst Tasche bei X%.3f Y%.3f" % (op, x, y))
            if z < -t["tiefe"] - 1e-6:
                fehler.append("%s: tiefer als bestellt" % op)
    for t in taschen:
        if "_rand" not in t:
            continue
        wz = cfg["werkzeuge"][t["_rand"]]
        c = wz["spitzen_durchmesser"] / 2.0
        x0, y0, x1, y1 = t["_rbox"]
        for op, x, y, z in p.bewegungen:
            if op != t["name"] + " Rand" or z >= 0:
                continue
            if x - c < x0 - 1e-3 or x + c > x1 + 1e-3 or y - c < y0 - 1e-3 or y + c > y1 + 1e-3:
                fehler.append("%s: Spitze verlaesst Tasche bei X%.3f Y%.3f" % (op, x, y))
            if z < -wz["radius"] - 1e-6 or z < -t["tiefe"] - 1e-6:
                fehler.append("%s: zu tief" % op)
    for k in kanten:
        wz = cfg["werkzeuge"][k["werkzeug"]]
        if wz["typ"] == "v":
            tb = tan_grad(wz["winkel"] / 2.0)
            for op, x, y, z in p.bewegungen:
                if op == k["name"] and z < 0:
                    if y < b["hoehe_y"] - k["fase_tiefe"] * tb + (-z) * tb - 1e-3:
                        fehler.append("%s: V-Fraeser unter der Fase (Y %.3f)" % (op, y))
                    if z < -k["fase_tiefe"] - 1e-6:
                        fehler.append("%s: zu tief" % op)
            continue
        for op, x, y, z in p.bewegungen:
            if op == k["name"] and z < 0:
                if y - wz["spitzen_durchmesser"] / 2.0 < b["hoehe_y"] - 1e-6:
                    fehler.append("%s: Spitze ragt ins Brett (Y %.3f)" % (op, y))
                if z < -(wz["radius"] + 0.5) - 1e-6:
                    fehler.append("%s: zu tief" % op)
    text = "\r\n".join(p.zeilen)
    try:
        text.encode("ascii")
    except UnicodeEncodeError:
        fehler.append("Nicht-ASCII-Zeichen im Programm")
    if fehler:
        raise PruefFehler("Ergebnispruefung fehlgeschlagen:\n  - " + "\n  - ".join(fehler[:20]))


# --------------------------------------------------------------------------- Ausgabe

def kopf(best, b, cfg):
    m = cfg["maschine"]
    name = ascii_text(str(best.get("bestellnummer", "HANGBOARD")), 30) or "HANGBOARD"
    kom = ascii_text("Hangboard %s %s gen %s" % (name, b.get("material", ""), VERSION), 60)
    z = [
        ";MAKROTYP=0",
        ";INSTVERSION=",
        ";EXEVERSION=%s[Hops.exe]" % m["hops_version"],
        ";BILD=",
        ";INFO=Milling",
        ";WZGV=%s" % m["wzgv"],
        ";WZGVCONFIG=",
        ";MASCHINE=HOLZHER",
        ";NCNAME=%s" % name,
        ";KOMMENTAR=%s" % kom,
        ";DX=0",
        ";DY=0",
        ";DZ=0",
        ";DIALOGDLL=Dialoge.dll",
        ";DIALOGPROC=StandardFormAnzeigen",
        ";DIALOGKIND=0",
        ";AUTOSCRIPTSTART=1",
        ";BUTTONBILD=",
        ";DIMENSION_UNIT=0",
        "VARS",
        "   DX := %s;*VAR*Dimension X" % f(b["laenge_x"]),
        "   DY := %s;*VAR*Dimension Y" % f(b["hoehe_y"]),
        "   DZ := %s;*VAR*Dimension Z" % f(b["dicke_z"]),
        "START",
        "Fertigteil (DX,DY,DZ,0,0,0.00,0.00,0.00,'',0,0,0)",
    ]
    if m.get("park_makro"):
        z.append(m["park_makro"])
    return z, name


def erzeuge(best, cfg):
    b, taschen, kanten = pruefe_bestellung(best, cfg)
    m = cfg["maschine"]
    p = Programm(m["sicherheitshoehe_z"])
    bericht = []
    # Reihenfolge: erst Taschen (Brett noch voll steif), dann Griffkante. Nach Werkzeug gruppiert.
    # Reihenfolge: Taschen (Schaftfraeser), dann Sloper (V-Fraeser), zuletzt die Oberkante.
    schritte = [("tasche", e, e["werkzeug"]) for e in sorted(taschen, key=lambda e: e["werkzeug"])]
    schritte += [("sloper", e, e["sloper_werkzeug"]) for e in sorted([t for t in taschen if t["sloper"] != 0], key=lambda e: e["sloper_werkzeug"])]
    # Werkzeugwechsel sparen: V-Oberkante direkt nach den Slopern, runde Oberkante direkt nach dem
    # Taschenrand (gleicher Fraeser = kein Wechsel).
    v_kanten = [e for e in kanten if cfg["werkzeuge"][e["werkzeug"]]["typ"] == "v"]
    schritte += [("kante", e, e["werkzeug"]) for e in v_kanten]
    schritte += [("rand", e, e["_rand"]) for e in taschen if "_rand" in e]
    schritte += [("kante", e, e["werkzeug"]) for e in kanten if e not in v_kanten]
    aktuelles = None
    wechsel = []
    for art, el, nr in schritte:
        wz = cfg["werkzeuge"][nr]
        if nr != aktuelles:
            p.werkzeug(m["werkzeugbefehl"], nr, wz)
            aktuelles = nr
            wechsel.append(nr)
        p.op = el["name"]
        if art == "tasche":
            ef = el
            if el["sloper"] != 0:
                ef = dict(el)
                ef["y"] = (el["_fbox"][1] + el["_fbox"][3]) / 2.0
                ef["hoehe"] = el["_fbox"][3] - el["_fbox"][1]
            n_z, n_b = fraese_tasche(p, ef, wz)
            bericht.append("%s: Tasche %gx%g T%g R%g mit WZ %s, %d Zustellungen, %d Bahnen je Ebene"
                           % (el["name"], el["breite"], el["hoehe"], el["tiefe"], el["eckradius"], nr, n_z, n_b))
        elif art == "rand":
            p.op = el["name"] + " Rand"
            n = fraese_taschenrand(p, el, wz)
            bericht.append("%s: Taschenrand R%g mit WZ %s, %s" % (el["name"], wz["radius"], nr,
                                                                "Vor- + Fertigschnitt" if n > 1 else "1 Schnitt"))
        elif art == "sloper":
            p.op = el["name"] + " Sloper"
            n_z = fraese_sloper(p, el, wz)
            bericht.append("%s: Sloper %g Grad mit V-Fraeser WZ %s, %d Ebenen" % (el["name"], el["sloper"], nr, n_z))
        elif wz["typ"] == "v":
            n_z = fraese_fase(p, el, wz, b)
            bericht.append("%s: Fase %g Grad oben, %g mm tief, mit WZ %s, %d Ebenen"
                           % (el["name"], wz["winkel"] / 2.0, el["fase_tiefe"], nr, n_z))
        else:
            fraese_griffkante(p, el, wz, b)
            bericht.append("%s: Griffkante R%g oben (Y=%g) mit WZ %s, %s"
                           % (el["name"], wz["radius"], b["hoehe_y"], nr,
                              "Vor- + Fertigschnitt" if wz["vorschnitt"] > 0 else "1 Schnitt"))
    bericht.append("Werkzeuge: %d (%s), also %d Wechsel nach dem ersten Einwechseln"
                   % (len(wechsel), ", ".join(wechsel), len(wechsel) - 1))
    plaetze = m.get("magazin_plaetze")
    if plaetze and len(wechsel) > plaetze:
        bericht.append("ACHTUNG: %d Werkzeuge, Magazin hat nur %d Plaetze" % (len(wechsel), plaetze))
    pruefe_ergebnis(p, b, taschen, kanten, cfg)
    kz, name = kopf(best, b, cfg)
    text = "\r\n".join(kz + p.zeilen) + "\r\n"
    return text, name, p, b, taschen, kanten, bericht


def svg_vorschau(p, b, taschen, kanten, cfg):
    s, rand = 1.5, 20
    W, H = b["laenge_x"] * s + 2 * rand, b["hoehe_y"] * s + 2 * rand + 30
    Y = lambda y: rand + 30 + (b["hoehe_y"] - y) * s
    X = lambda x: rand + x * s
    o = ['<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" font-family="sans-serif" font-size="11">' % (W, H),
         '<rect width="100%" height="100%" fill="white"/>',
         '<text x="%d" y="16">Vorschau (nur Orientierung, nicht massgeblich) - Ansicht auf Sichtseite, Y nach oben</text>' % rand,
         '<rect x="%g" y="%g" width="%g" height="%g" fill="#f3e3c3" stroke="black"/>' % (X(0), Y(b["hoehe_y"]), b["laenge_x"] * s, b["hoehe_y"] * s)]
    sz = cfg["maschine"]["spannzone_unten_y"]
    if sz > 0:
        o.append('<rect x="%g" y="%g" width="%g" height="%g" fill="#d55" fill-opacity="0.2"/>' % (X(0), Y(sz), b["laenge_x"] * s, sz * s))
        o.append('<text x="%g" y="%g" fill="#a00">Spannzone</text>' % (X(4), Y(4)))
    o.append('<text x="%g" y="%g">0/0</text>' % (X(0) - 18, Y(0) + 12))
    for t in taschen:
        x0, y0, x1, y1 = t["_box"]
        if "_rand" in t:
            R = cfg["werkzeuge"][t["_rand"]]["radius"]
            o.append('<rect x="%g" y="%g" width="%g" height="%g" rx="%g" fill="#e2c9a0" stroke="none"/>'
                     % (X(x0 - R), Y(y1 + R), (x1 - x0 + 2 * R) * s, (y1 - y0 + 2 * R) * s, (t["eckradius"] + R) * s))
        o.append('<rect x="%g" y="%g" width="%g" height="%g" rx="%g" fill="#b98" stroke="black"/>'
                 % (X(x0), Y(y1), (x1 - x0) * s, (y1 - y0) * s, t["eckradius"] * s))
    for k in kanten:
        R = kantenmass(cfg, k)
        o.append('<rect x="%g" y="%g" width="%g" height="%g" fill="#86b" fill-opacity="0.5"/>' % (X(0), Y(b["hoehe_y"]), b["laenge_x"] * s, R * s))
    pts, last_op = [], None
    for op, x, y, z in p.bewegungen:
        if z < 0:
            pts.append("%g,%g" % (X(x), Y(y)))
        elif pts:
            o.append('<polyline points="%s" fill="none" stroke="#04c" stroke-width="0.6"/>' % " ".join(pts))
            pts = []
    if pts:
        o.append('<polyline points="%s" fill="none" stroke="#04c" stroke-width="0.6"/>' % " ".join(pts))
    o.append("</svg>")
    return "\n".join(o)


def main(argv=None):
    hier = os.path.dirname(os.path.abspath(__file__))
    ap = argparse.ArgumentParser(description="Hangboard-Bestellung -> NC-HOPS .hop (Prototyp)")
    ap.add_argument("bestellung")
    ap.add_argument("-w", "--werkzeuge", default=os.path.join(hier, "werkzeuge.json"))
    ap.add_argument("-o", "--ausgabe")
    a = ap.parse_args(argv)
    with open(a.bestellung, encoding="utf-8") as fh:
        best = json.load(fh)
    with open(a.werkzeuge, encoding="utf-8") as fh:
        cfg = json.load(fh)
    try:
        text, name, p, b, taschen, kanten, bericht = erzeuge(best, cfg)
    except PruefFehler as e:
        print("FEHLER - keine Datei geschrieben.\n%s" % e, file=sys.stderr)
        return 2
    ziel = a.ausgabe or os.path.join(os.path.dirname(os.path.abspath(a.bestellung)), name.replace(" ", "_") + ".hop")
    with open(ziel, "wb") as fh:
        fh.write(text.encode("ascii"))
    with open(os.path.splitext(ziel)[0] + "_vorschau.svg", "w", encoding="utf-8") as fh:
        fh.write(svg_vorschau(p, b, taschen, kanten, cfg))
    print("OK: %s (%d Zeilen)" % (ziel, text.count("\r\n")))
    for z in bericht:
        print("  " + z)
    print("NICHT ungeprueft an die Maschine: in HOPS simulieren, dann MDF-Testfraesung.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
