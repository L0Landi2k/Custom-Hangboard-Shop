# Plugins

Grundsatz: so wenige wie möglich. Alles Hangboard-Spezifische steckt im eigenen Plugin
`hangboard-shop`. Zahlung, Rechnungen, Rechtstexte und Cookie-Einwilligung kommen von
bewährten Plugins, weil dort Haftung und laufende Rechtsänderungen dranhängen.

`./bin/setup.sh --empfohlen` installiert die folgenden Plugins lokal (deaktiviert bleiben die,
die erst Zugangsdaten brauchen).

| Plugin | Wofür | Kosten |
|---|---|---|
| **WooCommerce** | Shop, Warenkorb, Kasse, Bestellungen | kostenlos |
| **Germanized for WooCommerce** | Deutsche Rechtssicherheit: Pflichtangaben, Checkboxen, Rechnungen (PDF), Lieferzeiten, Button-Lösung | kostenlos (Pro optional) |
| **WooCommerce PayPal Payments** | PayPal, Kreditkarte, Apple Pay, Google Pay, Später bezahlen | nur Transaktionsgebühren |
| **Complianz** | Cookie-Banner, Einwilligung für Google Analytics/Meta (Consent Mode v2) | kostenlos |
| **MailPoet** | Newsletter mit Double-Opt-in, Abmeldelink, Statistiken | kostenlos bis 1.000 Abonnenten |
| **FluentSMTP** | Shop-Mails zuverlässig zustellen (über Mailserver des Hosters) | kostenlos |
| **UpdraftPlus** | Automatische Backups | kostenlos |

Optional später:
- **Stripe** (falls Kreditkarte lieber über Stripe als PayPal)
- **Rank Math / Yoast** wird **nicht** gebraucht: SEO-Grundlagen sind im Shop-Plugin eingebaut.
  Wird trotzdem eins aktiviert, schaltet sich die eingebaute SEO-Ausgabe automatisch ab.

Nicht installieren: Page-Builder (Elementor & Co.), zusätzliche Cache-Plugins ohne Absprache
mit dem Hoster, „All-in-one“-Sicherheitsplugins. Sie machen den Shop langsamer und fehleranfälliger.

## Zusammenspiel mit dem Shop-Plugin

- **Newsletter:** MailPoet-Formular anlegen und dessen Shortcode unter
  WooCommerce → Hangboard → Marketing eintragen. Dann erscheint der Newsletter-Abschnitt.
- **Tracking:** GA4-ID und Meta-Pixel-ID unter WooCommerce → Hangboard → Marketing eintragen.
  Geladen wird erst nach Einwilligung im Complianz-Banner.
- **Rechnungen:** kommen von Germanized. Die Konfiguration (Maße, Holz, Griffe) steht automatisch
  als Positionsdetail auf der Rechnung.
