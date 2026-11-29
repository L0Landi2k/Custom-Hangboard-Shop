# Entwicklung

## Grundregel: eine Logik, drei Sprachen

Fräsregeln und Preise existieren dreimal und müssen exakt gleich rechnen:

| Ort | Datei | Zweck |
|---|---|---|
| Python | `tools/hops-generator/hops_generator.py` | Referenz, offline nutzbar |
| PHP | `wp-content/plugins/hangboard-shop/includes/class-hbs-hops-generator.php` | Server: Prüfung beim Kauf, `.hop` im Backend |
| JavaScript | `wp-content/plugins/hangboard-shop/assets/js/konfigurator-core.js` | Live-Prüfung im Browser |

Wer eine Regel ändert, ändert alle drei und lässt die Tests laufen:

```bash
python3 -m unittest discover -s tools/hops-generator      # Python-Tests
python3 tests/parity/run_parity.py                        # Python ↔ PHP (.hop byte-gleich)
node tests/parity/konfigurator_parity.js                  # Browser ↔ Server (Preis, Fräsbarkeit)
```

Die Tests laufen auch automatisch bei jedem Push (GitHub Actions, `.github/workflows/ci.yml`).

## 3D-Ansicht

```bash
cd tools/konfigurator-3d && npm install && npm run build
```
Schreibt `assets/js/konfigurator-3d.js` ins Plugin (wird eingecheckt, damit der Server kein Node braucht).

## Platzhalterbilder neu erzeugen

```bash
docker compose up -d
node tools/bilder/render.js http://localhost:8080
python3 tools/bilder/konvertiere.py
./bin/setup.sh
```

## Fotorealistische Produktbilder (Blender/Cycles, kostenlos)

`tools/foto/render_foto.py` baut das Brett aus `config/vorlagen.json` als 3D-Modell (Taschen mit gerundeter
Lippe, Griffkante R10, Schrauben), erzeugt die Buchen-Maserung selbst (`holztextur.py`: Lamellen, Jahresringe,
Markstrahlen, Poren) und rendert mit Cycles vor einer Putzwand. Keine Fremdbilder, keine Lizenzen.

```bash
uv venv --python 3.13 /tmp/bvenv && uv pip install --python /tmp/bvenv/bin/python bpy==5.2.5
/tmp/bvenv/bin/python tools/foto/render_foto.py --vorlage classic --aus hero.png --breite 1800 --hoehe 1300 --samples 220
/tmp/bvenv/bin/python tools/foto/render_foto.py --vorlage classic --kamera nah --aus detail.png
```
Dauer auf einem normalen Rechner: wenige Minuten pro Bild. Echte Werkstattfotos ersetzen die Bilder später.

## Inhalte

Seiteninhalte liegen in `setup/content/*.html` (Block-Markup), Startseiten-Abschnitte als
Muster in `wp-content/themes/hangboard/patterns/`. `./bin/setup.sh --inhalte-neu` schreibt
Seiten neu, auch wenn sie im Editor geändert wurden.
