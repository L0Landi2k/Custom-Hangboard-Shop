# Ratgeber-Artikel

Die Artikel im Ratgeber (Blog) entstehen aus den Markdown-Dateien in diesem Ordner.

1. Artikel als `NN-name.md` anlegen (Kopfbereich wie bei den vorhandenen: slug, titel, seo_titel,
   auszug = Meta-Beschreibung bis 160 Zeichen, kategorie = Training / Montage / Holzpflege, bild, bild_alt, datum).
2. `python3 tools/ratgeber/build.py` erzeugt `setup/content/ratgeber/<slug>.html` und `artikel.json`.
3. Bilder als WebP (ca. 1600 px breit) nach `setup/media/` legen. Fehlt ein Bild, wird der Artikel
   trotzdem angelegt, nur ohne dieses Bild.
4. `bin/setup.sh` (oder der Playground) legt die Artikel als veröffentlichte Beiträge an. Artikel, die
   im WordPress-Editor geändert wurden, werden nicht überschrieben (außer mit `--inhalte-neu`).

Schreibweise: `> [!hinweis] Titel` bzw. `> [!warnung] Titel` für Kästen, `![Alt](datei.webp "Unterschrift")`
für Bilder, Links auf andere Artikel als `/ratgeber/<slug>/`, auf den Konfigurator als `/konfigurator/`.

Die KI-Bilder (Higgsfield) stehen in `bilder.json`, `bilder_holen.py` lädt sie nach `setup/media/`.
Die Zeichnungen zu Hochlochziegel und Leistentiefe sind selbst gezeichnet (keine KI-Bilder): Quellen in `zeichnungen/`,
mit Playwright als 1600 x 1073 px Screenshot rendern und als WebP speichern.

Bei KI-Bildern vorher prüfen, ob die Szene praxistauglich ist: Hangboard hängt so hoch, dass man daran hängt,
Werkzeug wird so benutzt wie in echt, keine lesbaren Fantasietexte.
