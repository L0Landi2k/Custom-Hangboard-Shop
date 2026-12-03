# Bedienung im Backend

Alles Hangboard-Spezifische liegt unter **WooCommerce → Hangboard**.

## Preise (Reiter „Preise“)

Preis = Holz + (Grundpreis + Oberfläche + Griffe + Aufschläge) × Längenfaktor, aufgerundet auf ,90 €.

| Posten | Einstellung | Rechnung |
|---|---|---|
| Holz | Preis je m³ pro Holzart, Verschnittfaktor | Brettvolumen × €/m³ × Verschnitt |
| Grundpreis | € je Brett | fix |
| Oberfläche | € je m² | alle sechs Seiten (Schleifen, Ölen) |
| Griffe | € je Griff, Aufschlag ab x mm Tiefe | Anzahl × Fixwert |
| Sloper | € je Sloper | Anzahl × Aufschlag |
| Oberkante | € Radius (R10/15/20), € Fase | einmal je Brett |
| Länge | Basislänge, % je 100 mm, kleinster Faktor | wirkt nur auf die Fertigung, nicht aufs Holz |

Alle Werte sind Platzhalter. Änderungen gelten sofort im Konfigurator **und** auf dem Server
(der Warenkorb wird serverseitig neu gerechnet). Holzarten: eine Zeile je Holzart
(`Name | €/m³ | Farbe | Text`); alte Einstellungen in „€ je m² und mm“ werden automatisch ×1000 umgerechnet.
Außerdem hier: maximale Griffanzahl, Lieferzeittext.

## Fertigung (Reiter „Fertigung“)

Die Werkzeugtabelle als JSON: Werkzeugnummern, Durchmesser, Drehzahl, Vorschub, Zustellung,
Mindestabstände, Spannzone (Standard 0 mm: das Brett wird von hinten angesaugt, die ganze Vorderseite ist bearbeitbar). Daraus leitet sich ab, **was der Konfigurator zulässt**
(z. B. kleinster Eckradius = Radius des kleinsten Fräsers).

- Beim Speichern wird geprüft, ob alles gültig ist. Ungültiges wird nicht übernommen.
- „Auf Standard zurücksetzen“ lädt `config/werkzeuge.json` aus dem Plugin.
- `standard.taschenrand` (Standard `204`, Abrundfräser R5): damit werden alle Griffränder rundum gerundet. Anderen Abrundfräser eintragen (z. B. `201` für R10, dann reicht ein Fräser für Oberkante und Griffe) oder den Eintrag löschen, um nicht zu runden. Der Konfigurator passt Mindestabstände und -tiefen automatisch an.
- Werkzeugnummern sind noch fiktiv (101–104, 201–203, 301–302). Bitte an die echte Maschine anpassen.
- Welche Sloper-Neigungen und Oberkanten der Konfigurator anbietet, ergibt sich aus der Werkzeugliste: jeder V-Fräser (Typ `v`, `winkel`) erzeugt einen Sloper mit halbem Winkel, jeder Abrundfräser eine Radius-Option. Fräser, die du nicht kaufst, einfach aus der Werkzeug-JSON entfernen.

## Marketing (Reiter „Marketing“)

GA4-ID, Meta-Pixel-ID, Newsletter-Shortcode. Siehe [MARKETING-SEO.md](MARKETING-SEO.md).

## Firma (Reiter „Firma“)

Firmenname, Anschrift, Telefon, E-Mail, USt-IdNr. Diese Daten erscheinen automatisch im
Impressum, im Footer und in den Suchmaschinen-Daten.

## Bestellungen bearbeiten

1. WooCommerce → Bestellungen. Spalte **Fertigung** zeigt, ob eine Bestellung Hangboards enthält.
2. Bestellung öffnen → Box **Hangboard-Fertigung**: Maße, Griffliste, Prüfergebnis,
   Downloads `.hop`, `.json`, Vorschau.
3. Mehrere Bestellungen: anhaken → Aktion **Fertigungsdateien herunterladen (ZIP)**.
   Das ZIP enthält pro Position einen Ordner plus `Fertigungsliste.csv`.
4. Programmname: `HB-<Bestellnummer>-<Position>`.
5. In HOPS öffnen, **simulieren**, erst dann fräsen.

## Konfigurator-Produkt

Das Produkt „Dein Hangboard“ hat das Häkchen **„Hangboard-Konfigurator“** (Reiter Allgemein).
Text, Bilder und SEO-Angaben normal im Produkt pflegen. Der Preis im Produkt ist nur der
„ab“-Preis für Übersichten, der echte Preis kommt aus dem Konfigurator.

## Vorlagen

Die Startbretter (Classic, Kompakt, Pro, Leer) stehen in `config/vorlagen.json` im Plugin.
Jede Vorlage lässt sich auch direkt verlinken: `/konfigurator/?vorlage=pro`.

## Seiten und Inhalte

Alle Seiten sind normale WordPress-Seiten und im Block-Editor änderbar. Die Startseite besteht
aus Abschnitten (Muster), die man in der Seitenleiste unter „Muster → Hangboard“ wiederfindet.
Geänderte Seiten werden vom Einrichtungsskript **nicht** überschrieben.

Kurztexte im Kopf (Hinweisleiste) und Fußzeile: Design → Customizer.

## Kundenlinks

Jede Konfiguration lässt sich als Link teilen („Link teilen“ im Konfigurator). In der
Bestellung gibt es „Konfiguration öffnen“, um das Brett im Konfigurator anzusehen.
Kunden können über „Erneut bestellen“ dasselbe Brett noch einmal kaufen.
