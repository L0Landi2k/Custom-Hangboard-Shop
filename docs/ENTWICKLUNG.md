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

## Inhalte

Seiteninhalte liegen in `setup/content/*.html` (Block-Markup), Startseiten-Abschnitte als
Muster in `wp-content/themes/hangboard/patterns/`. `./bin/setup.sh --inhalte-neu` schreibt
Seiten neu, auch wenn sie im Editor geändert wurden.
