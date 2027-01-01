# Hosting und Livegang

**Offen:** Wo soll der Shop laufen? Das entscheidet Andreas. Bis dahin läuft alles lokal mit Docker.

## Empfehlung

Ein normales **Managed-WordPress- oder Webhosting-Paket** in Deutschland reicht völlig.
Ein eigener Server (VPS) lohnt sich erst bei viel Traffic und macht Arbeit (Updates, Sicherheit).

| Anbieter (Beispiele) | Paket | ca. Kosten | Passt, weil |
|---|---|---|---|
| all-inkl.com | PrivatPlus / Premium | 8–15 €/Monat | Günstig, SSH, deutscher Support, bei Handwerkern verbreitet |
| Raidboxes | Managed WordPress | ab ca. 15–30 €/Monat | Sehr schnell, Staging mit einem Klick, Backups inklusive |
| netcup / Hetzner Webhosting | Webhosting | 5–15 €/Monat | Günstig, Server in DE |

Preise sind grobe Richtwerte, bitte beim Anbieter prüfen. Wichtig ist: PHP 8.3, MySQL/MariaDB,
SSH-Zugang, kostenloses SSL (Let's Encrypt), Serverstandort Deutschland/EU, AV-Vertrag (DSGVO).

Falls der Shop von Michis Schreinerplattform schon bei einem Anbieter liegt, ist derselbe
Anbieter meist die einfachste Wahl.

## Livegang Schritt für Schritt

1. **Hosting buchen**, Domain verbinden, SSL aktivieren, PHP 8.3 einstellen.
2. **WordPress installieren** (meist per Klick im Hosting-Panel), Sprache Deutsch.
3. **Code hochladen:** `wp-content/themes/hangboard` und `wp-content/plugins/hangboard-shop`
   per SFTP in denselben Ordner auf dem Server kopieren. Dazu `setup/` in einen Ordner außerhalb
   des Webroots (z. B. `~/hangboard-setup`).
4. **Einrichten** per SSH:
   ```bash
   wp plugin install woocommerce --activate
   wp theme activate hangboard && wp plugin activate hangboard-shop
   wp rewrite structure '/ratgeber/%postname%/' --category-base=thema
   HB_SEED_DIR=~/hangboard-setup wp eval 'define("HB_SEED_DIR", getenv("HB_SEED_DIR")); define("HB_SEED_FORCE", false); require HB_SEED_DIR . "/seed.php";'
   wp language plugin install --all de_DE
   ```
   Ohne SSH: Theme und Plugin als ZIP über „Plugins → Installieren → Hochladen“ einspielen,
   dann Seiten/Produkte über „Werkzeuge → Importieren“ (WordPress-Export aus der lokalen Version).
5. **Empfohlene Plugins** installieren und einrichten (siehe [PLUGINS.md](PLUGINS.md)):
   Germanized, PayPal Payments, Complianz, MailPoet, FluentSMTP, UpdraftPlus.
6. **Rechtliches fertigstellen** ([RECHTLICHES.md](RECHTLICHES.md)). Ohne das nicht live gehen.
7. **Firmendaten, Bankdaten, Preise** im Backend eintragen ([BACKEND.md](BACKEND.md)).
8. **Testbestellung** mit echtem Zahlungsweg (PayPal-Sandbox, dann 1 € echte Bestellung, stornieren).
9. **„Demnächst verfügbar“ ausschalten:** WooCommerce → Einstellungen → Sichtbarkeit der Website → Live.
   Bis dahin sehen Besucher nur eine Wartungsseite, eingeloggte Admins sehen den ganzen Shop.
10. Google Search Console einrichten, Sitemap `https://deine-domain.de/wp-sitemap.xml` einreichen.

## Updates nach dem Livegang

Weiterentwicklung passiert hier im Repository. Ein Update auf dem Server heißt:
die zwei Ordner `themes/hangboard` und `plugins/hangboard-shop` neu hochladen.
Inhalte (Seiten, Produkte, Bestellungen) bleiben dabei unberührt.

Sobald das Hosting feststeht, kann ein automatischer Upload per GitHub Action (SFTP/rsync)
ergänzt werden, der nur auf Knopfdruck läuft.

## Vorher immer

- Backup (UpdraftPlus) vor jedem Update
- Erst auf Staging/lokal testen, dann live
