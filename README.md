# Hangboard-Shop

Onlineshop für individuell konfigurierbare Hangboards aus Massivholz.
WordPress + WooCommerce, eigenes Theme, eigenes Shop-Plugin mit 3D-Konfigurator und
direkter Erzeugung der NC-HOPS-Fräsprogramme (`.hop`) für die Holz-Her Evolution 7405.

> Markenname „Hangboard Manufaktur“, Preise, Bankdaten und Rechtstexte sind **Platzhalter**.

## Im Browser testen (ohne Installation)

**Schnell, ohne Konto:** [Shop in WordPress Playground öffnen](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/L0Landi2k/Custom-Hangboard-Shop/claude/project-thread-1w8dmh/playground/blueprint.json)
Läuft komplett im eigenen Browser (1–2 Minuten Aufbau), kostet nichts und verschwindet beim Schließen des Tabs.
Bestellungen, .hop-Download und Backend funktionieren; Mails werden nicht verschickt. Backend-Login: `admin` / `password`.

**Dauerhafter, mit Mails:** GitHub Codespaces (verbraucht Codespaces-Kontingent):

[![In GitHub Codespaces öffnen](https://github.com/codespaces/badge.svg)](https://codespaces.new/L0Landi2k/Custom-Hangboard-Shop)

Ein Klick baut den kompletten Shop mit Beispieldaten in einem GitHub Codespace auf (ca. 3–5 Minuten).
Danach öffnet sich der Shop im Browser, Login `admin` / `admin`. Die Mails liegen im Reiter *PORTS* unter Port 8025.
Für private Konten sind 60 Stunden im Monat kostenlos. Codespace nach dem Testen unter
github.com/codespaces stoppen oder löschen.

## Schnellstart (lokal)

Voraussetzung: Docker Desktop (Windows/Mac) bzw. Docker + Compose (Linux).

```bash
./bin/setup.sh               # startet alles und richtet den Shop ein (beliebig oft ausführbar)
./bin/setup.sh --empfohlen   # zusätzlich die empfohlenen Plugins (siehe docs/PLUGINS.md)
```

| Was | Adresse |
|---|---|
| Shop | http://localhost:8080 |
| Konfigurator | http://localhost:8080/konfigurator/ |
| Admin | http://localhost:8080/wp-admin (admin / admin) |
| Mails (alle Shop-Mails landen hier) | http://localhost:8025 |

Weitere Befehle: `./bin/wp …` (WP-CLI im Container), `docker compose down` (stoppen),
`docker compose down -v` (alles inkl. Datenbank löschen).

## Aufbau

```
wp-content/themes/hangboard/        Eigenes Theme (schnell, ohne Page-Builder, Block-Muster unter /patterns)
wp-content/plugins/hangboard-shop/  Shop-Plugin: Konfigurator, Preis- & Fräsregeln, HOPS-Generator (PHP),
                                    Fertigungs-Downloads, SEO, Tracking mit Einwilligung, Shortcodes
setup/                              Einrichtung: Shop-Einstellungen, Produkte, Seiten, Menüs, Bilder
tools/hops-generator/               HOPS-Generator in Python (Referenz, mit Tests)
tools/konfigurator-3d/              Quellcode der 3D-Ansicht (three.js), wird zu einer Datei gebaut
tools/bilder/                       Erzeugt die Platzhalterbilder aus der 3D-Ansicht
tests/parity/                       Prüft, dass PHP, Python und Browser exakt gleich rechnen
docs/                               Anleitungen
```

## Wie eine Bestellung zur Fräsdatei wird

1. Kunde gestaltet im Konfigurator. Der Browser prüft live, ob alles fräsbar ist.
2. Beim „In den Warenkorb“ prüft der **Server** alles noch einmal mit denselben Regeln
   und rechnet den Preis selbst aus (manipulierte Preise sind so ausgeschlossen).
3. Die Konfiguration wird als JSON an der Bestellposition gespeichert.
4. Im Backend (Bestellung öffnen → Box „Hangboard-Fertigung“) gibt es `.hop`, `.json` und Vorschau-SVG.
   In der Bestellübersicht: Bestellungen anhaken → „Fertigungsdateien herunterladen (ZIP)“.
5. **Immer erst in HOPS simulieren**, bei neuen Layouts MDF-Testfräsung.

Die `.hop` wird beim Herunterladen mit den aktuellen Werkzeugeinstellungen erzeugt
(WooCommerce → Hangboard → Fertigung). Sie ist Byte für Byte identisch mit dem Python-Generator.

## Anleitungen

- [docs/BACKEND.md](docs/BACKEND.md): Bedienung im Alltag (Preise, Werkzeuge, Bestellungen, Inhalte)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Hosting und Livegang
- [docs/PLUGINS.md](docs/PLUGINS.md): Welche Plugins und warum
- [docs/RECHTLICHES.md](docs/RECHTLICHES.md): Was vor dem Livegang rechtlich fertig sein muss
- [docs/MARKETING-SEO.md](docs/MARKETING-SEO.md): SEO, Tracking, Newsletter
- [docs/TESTPLAN.md](docs/TESTPLAN.md): Checkliste zum Durchtesten
- [docs/ENTWICKLUNG.md](docs/ENTWICKLUNG.md): Für Änderungen am Code (Tests, 3D-Build, Bilder)
