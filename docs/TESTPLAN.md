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
- [ ] Handy: Griff mit dem Finger ziehen, Wischen neben dem Brett scrollt die Seite
- [ ] Startbretter zeigen das Niveau (Einsteiger, Fortgeschritten, Profi, …)
- [ ] Gewicht und Maße in der Preisbox ändern sich mit Länge, Dicke, Holzart
- [ ] Pro 650 laden → „Gut zu wissen“ nennt Mono, flache Leisten, Zweifingertaschen; Einstieg 580 → keine Hinweise
- [ ] i-Symbole antippen → Erklärung erscheint, Tippen daneben oder × schließt
- [ ] „Speichern“ → Name → erscheint unter „Meine gespeicherten Boards“, Öffnen/Link/Löschen
- [ ] Versandkosten und voraussichtliches Versanddatum stehen unter dem Preis

## Kauf

- [ ] Brett + Befestigungs-Set in den Warenkorb → beide Positionen, richtige Preise
- [ ] Menge 2 → Preis verdoppelt
- [ ] Versand: unter 150 € 6,90 €, darüber kostenlos; Österreich 14,90 €
- [ ] Warenkorb: Box mit Skizze, Gewicht, Lieferzeit; „Im Konfigurator ändern“ → ändern → „Änderung übernehmen“ ersetzt das Board
- [ ] Kasse: Häkchen „Bewertung“ ist **nicht** vorausgewählt
- [ ] Kasse mit Vorkasse → Bestellbestätigung mit Skizze, Mail an Kunde und Shop
- [ ] Status „In Fertigung“ → Mail an Kunde; „Fertiggestellt“ mit Bewertungs-Häkchen → Aktion unter WooCommerce → Status → Geplante Aktionen („hbs_bewertung_senden“)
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
- [ ] Befestigung: Wand-Check, jede Wand anklicken → passende Antwort und Set-Links
- [ ] Kontaktformular → Mail kommt an
- [ ] Seite im Editor ändern → Ansicht stimmt
- [ ] Teilen auf WhatsApp (Vorschau mit Bild)
- [ ] Google Rich Results Test für Produkt und FAQ
- [ ] PageSpeed Insights (Ziel: grün auf Handy)
