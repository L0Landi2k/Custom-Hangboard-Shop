# Testplan

Lokal mit `./bin/setup.sh` starten. Mails unter http://localhost:8025 ansehen.
Bereits automatisch geprüft (siehe CI): PHP-Syntax, Python-Tests, Gleichheit Python/PHP
(3.000 Zufallsbretter je Lauf), Gleichheit Browser/Server bei Preis und Fräsregeln.

## Konfigurator

- [ ] Jede Vorlage laden, Preis plausibel
- [ ] Griffe ziehen (Maus, Touch am Handy), mit Pfeiltasten verschieben, Entf löscht
- [ ] „Gespiegelt“: Griff hinzufügen → Paar links/rechts; einen ziehen → das Gegenstück folgt; in die Mitte ziehen → rastet ein, Gegenstück verschwindet; Tiefe links/rechts einzeln
- [ ] „Freie Anordnung“: roter Hinweis erscheint, Griffe bewegen sich einzeln, Zahl der Griffe ohne Gegenstück stimmt
- [ ] Griff an den Rand oder zu nah an einen anderen ziehen → rot, Kaufen gesperrt, Meldung verständlich
- [ ] Länge/Höhe/Dicke an die Grenzen bringen
- [ ] Tiefe, Breite, Radius eines Griffs ändern
- [ ] Oberkante: ohne, R10, R15, R20, Fase (Tiefe ändern) → Zeichnung, 3D und Preis passen
- [ ] Sloper: Griff wählen → „Sloper 30°“, zu niedrige Tasche → verständliche Meldung; `.hop` in HOPS simulieren (V-Fräser fährt in Ebenen die Schräge ab)
- [ ] Rückgängig / Wiederholen
- [ ] 3D-Ansicht: drehen, zoomen, Holzart wechseln, Foto speichern
- [ ] „Link teilen“ → Link in privatem Fenster öffnen → gleiches Brett
- [ ] Seite neu laden → Entwurf bleibt erhalten
- [ ] Handy: untere Leiste mit Preis, alle Reiter erreichbar

## Kauf

- [ ] Brett + Befestigungs-Set in den Warenkorb → beide Positionen, richtige Preise
- [ ] Menge 2 → Preis verdoppelt
- [ ] Versand: unter 150 € 6,90 €, darüber kostenlos; Österreich 14,90 €
- [ ] Kasse mit Vorkasse → Bestellbestätigung, Mail an Kunde und Shop
- [ ] Mit Germanized/PayPal (nach `--empfohlen`): Pflicht-Checkboxen, PayPal-Sandbox

## Backend

- [ ] Bestellung → Box „Hangboard-Fertigung“: Daten stimmen mit dem Konfigurator überein
- [ ] `.hop` herunterladen, in **HOPS öffnen und simulieren**
- [ ] Mehrere Bestellungen → ZIP
- [ ] Preise ändern → Konfigurator zeigt neue Preise
- [ ] Werkzeug-JSON ändern (z. B. kleinerer Fräser) → Konfigurator erlaubt kleinere Radien
- [ ] „Konfiguration öffnen“ aus der Bestellung
- [ ] Kundenkonto → „Erneut bestellen“

## Seiten

- [ ] Alle Menüpunkte, Footer-Links, 404-Seite
- [ ] Kontaktformular → Mail kommt an
- [ ] Seite im Editor ändern → Ansicht stimmt
- [ ] Teilen auf WhatsApp (Vorschau mit Bild)
- [ ] Google Rich Results Test für Produkt und FAQ
- [ ] PageSpeed Insights (Ziel: grün auf Handy)
