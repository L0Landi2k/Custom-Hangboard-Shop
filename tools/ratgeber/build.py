#!/usr/bin/env python3
"""Ratgeber-Artikel aus Markdown (tools/ratgeber/*.md) in WordPress-Blöcke übersetzen.

Ergebnis: setup/content/ratgeber/<slug>.html und setup/content/ratgeber/artikel.json,
die setup/seed.php beim Einrichten als veröffentlichte Beiträge anlegt.

Unterstützt: ## / ### Überschriften, Absätze, - und 1. Listen, | Tabellen |,
![Alt](datei.webp "Bildunterschrift"), > [!hinweis] / > [!warnung] Kästen,
**fett**, *kursiv*, [Links](/pfad/). Interne Links auf /ratgeber/<slug>/ werden zu
{{artikel:<slug>}}, /konfigurator/ und /befestigung/ zu {{HOME}}/…, damit sie unabhängig
von der Permalink-Einstellung stimmen.

Aufruf: python3 tools/ratgeber/build.py
"""
import html
import json
import re
import sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
ZIEL = HIER.parents[1] / "setup" / "content" / "ratgeber"
WPM = 200  # Lesegeschwindigkeit in Wörtern pro Minute


def anker(text):
    t = text.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        t = t.replace(a, b)
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")
    return t[:60].rstrip("-")


def link_ziel(url):
    m = re.fullmatch(r"/ratgeber/([a-z0-9-]+)/", url)
    if m:
        return "{{artikel:%s}}" % m.group(1)
    if url.startswith("/"):
        return "{{HOME}}" + url
    return url


def inline(text):
    t = html.escape(text, quote=False)
    t = t.replace("&quot;", '"')

    def link(m):
        ziel = link_ziel(html.unescape(m.group(2)))
        extern = ziel.startswith("http")
        rel = ' target="_blank" rel="noopener"' if extern else ""
        return '<a href="%s"%s>%s</a>' % (html.escape(ziel), rel, m.group(1))

    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", t)
    # Typografische Anführungszeichen: „…" → „…“
    t = re.sub(r"„([^\"“]*)\"", "„\\1“", t)
    return t


def absatz(text, klasse=None):
    attr = ' {"className":"%s"}' % klasse if klasse else ""
    cls = ' class="%s"' % klasse if klasse else ""
    inhalt = "<br>".join(inline(z) for z in text.split("\n"))
    return "<!-- wp:paragraph%s -->\n<p%s>%s</p>\n<!-- /wp:paragraph -->" % (attr, cls, inhalt)


def ueberschrift(text, ebene):
    a = anker(text)
    attr = {"level": ebene} if ebene != 2 else {}
    attr["anchor"] = a
    return '<!-- wp:heading %s -->\n<h%d class="wp-block-heading" id="%s">%s</h%d>\n<!-- /wp:heading -->' % (
        json.dumps(attr), ebene, a, inline(text), ebene)


def liste(punkte, geordnet):
    tag = "ol" if geordnet else "ul"
    attr = ' {"ordered":true}' if geordnet else ""
    items = "".join("<!-- wp:list-item -->\n<li>%s</li>\n<!-- /wp:list-item -->\n" % inline(p) for p in punkte)
    return "<!-- wp:list%s -->\n<%s class=\"wp-block-list\">%s</%s>\n<!-- /wp:list -->" % (attr, tag, items, tag)


def tabelle(zeilen):
    zellen = [[c.strip() for c in z.strip().strip("|").split("|")] for z in zeilen]
    kopf, rumpf = zellen[0], [z for z in zellen[2:]]
    th = "".join("<th>%s</th>" % inline(c) for c in kopf)
    tr = "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % inline(c) for c in z) for z in rumpf)
    return ('<!-- wp:table {"className":"hb-tabelle"} -->\n<figure class="wp-block-table hb-tabelle"><table>'
            "<thead><tr>%s</tr></thead><tbody>%s</tbody></table></figure>\n<!-- /wp:table -->") % (th, tr)


def bild(alt, datei, unterschrift):
    cap = '<figcaption class="wp-element-caption">%s</figcaption>' % inline(unterschrift) if unterschrift else ""
    return ('<!-- wp:image {"sizeSlug":"large","className":"hb-artikelbild"} -->\n'
            '<figure class="wp-block-image size-large hb-artikelbild"><img src="{{bild:%s}}" alt="%s"/>%s</figure>\n'
            "<!-- /wp:image -->") % (datei, html.escape(alt), cap)


def kasten(art, zeilen):
    titel = zeilen[0].strip()
    rest = " ".join(z.strip() for z in zeilen[1:])
    klasse = "hb-hinweisbox" + (" hb-hinweisbox--warnung" if art == "warnung" else "")
    inner = '<!-- wp:paragraph {"className":"hb-hinweisbox__titel"} -->\n<p class="hb-hinweisbox__titel"><strong>%s</strong></p>\n<!-- /wp:paragraph -->\n%s' % (
        inline(titel), absatz(rest))
    return '<!-- wp:group {"className":"%s","layout":{"type":"default"}} -->\n<div class="wp-block-group %s">%s</div>\n<!-- /wp:group -->' % (
        klasse, klasse, inner)


def inhaltsverzeichnis(h2):
    punkte = "".join('<!-- wp:list-item -->\n<li><a href="#%s">%s</a></li>\n<!-- /wp:list-item -->\n' % (anker(t), inline(t))
                     for t in h2 if t != "Quellen")
    return ('<!-- wp:group {"tagName":"nav","className":"hb-verzeichnis","layout":{"type":"default"}} -->\n'
            '<nav class="wp-block-group hb-verzeichnis"><!-- wp:paragraph {"className":"hb-verzeichnis__titel"} -->\n'
            '<p class="hb-verzeichnis__titel">Inhalt</p>\n<!-- /wp:paragraph -->\n'
            '<!-- wp:list {"ordered":true} -->\n<ol class="wp-block-list">%s</ol>\n<!-- /wp:list --></nav>\n<!-- /wp:group -->') % punkte


def lies(pfad):
    roh = pfad.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", roh, re.S)
    if not m:
        sys.exit("Kopfbereich fehlt: %s" % pfad)
    meta = dict(z.split(": ", 1) for z in m.group(1).splitlines() if z.strip())
    return meta, m.group(2)


def baue(text):
    bloecke, h2, bilder = [], [], []
    zeilen = text.splitlines()
    i = 0
    while i < len(zeilen):
        z = zeilen[i]
        if not z.strip():
            i += 1
            continue
        if z.startswith("### "):
            bloecke.append(ueberschrift(z[4:].strip(), 3))
        elif z.startswith("## "):
            h2.append(z[3:].strip())
            bloecke.append(ueberschrift(z[3:].strip(), 2))
        elif z.startswith("> [!"):
            art = re.match(r"> \[!(\w+)\]", z).group(1)
            inhalt = [z.split("]", 1)[1]]
            i += 1
            while i < len(zeilen) and zeilen[i].startswith(">"):
                inhalt.append(zeilen[i][1:])
                i += 1
            bloecke.append(kasten(art, inhalt))
            continue
        elif z.startswith("!["):
            m = re.match(r'!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)', z)
            bilder.append(m.group(2))
            bloecke.append(bild(m.group(1), m.group(2), m.group(3)))
        elif z.startswith("|"):
            tab = []
            while i < len(zeilen) and zeilen[i].startswith("|"):
                tab.append(zeilen[i])
                i += 1
            bloecke.append(tabelle(tab))
            continue
        elif re.match(r"(- |\d+\. )", z):
            geordnet = not z.startswith("- ")
            punkte = []
            while i < len(zeilen) and re.match(r"(- |\d+\. )", zeilen[i]):
                punkte.append(re.sub(r"^(- |\d+\. )", "", zeilen[i]))
                i += 1
            bloecke.append(liste(punkte, geordnet))
            continue
        else:
            teile = [z.strip()]
            i += 1
            while i < len(zeilen) and zeilen[i].strip() and not re.match(r"(#|>|!\[|\||- |\d+\. )", zeilen[i]):
                teile.append(zeilen[i].strip())
                i += 1
            # Zeilen innerhalb eines Absatzes, z. B. "**Frage?**" + Antwort, als Zeilenumbruch erhalten
            bloecke.append(absatz("\n".join(teile)))
            continue
        i += 1
    # Inhaltsverzeichnis nach dem ersten Kasten bzw. Einleitungsabsatz einsetzen
    pos = next((n + 1 for n, b in enumerate(bloecke) if "hb-hinweisbox" in b), 1)
    bloecke.insert(pos, inhaltsverzeichnis(h2))
    return "\n\n".join(bloecke) + "\n", bilder


def main():
    ZIEL.mkdir(parents=True, exist_ok=True)
    liste_meta = []
    for pfad in sorted(HIER.glob("[0-9][0-9]-*.md")):
        meta, text = lies(pfad)
        blocks, bilder = baue(text)
        woerter = len(re.findall(r"\w+", re.sub(r"\[[^\]]*\]\([^)]*\)", " ", text)))
        (ZIEL / ("%s.html" % meta["slug"])).write_text(blocks, encoding="utf-8")
        meta.update({"datei": "%s.html" % meta["slug"], "bilder": bilder,
                     "woerter": woerter, "lesezeit": max(1, round(woerter / WPM))})
        liste_meta.append(meta)
        print("%-40s %5d Wörter  %2d min  %d Bilder" % (meta["slug"], woerter, meta["lesezeit"], len(bilder) + 1))
    (ZIEL / "artikel.json").write_text(json.dumps(liste_meta, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
