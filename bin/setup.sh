#!/usr/bin/env bash
# Richtet die lokale Shop-Umgebung ein (idempotent, kann beliebig oft laufen).
#   ./bin/setup.sh              WordPress + WooCommerce + Theme + Shop-Plugin + Inhalte
#   ./bin/setup.sh --empfohlen  zusätzlich die empfohlenen Plugins (Rechtstexte, Zahlung, Consent, Newsletter, ...)
#   ./bin/setup.sh --inhalte-neu  Seiteninhalte auch dann neu schreiben, wenn sie im Editor geändert wurden
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env ] || cp .env.example .env
set -a; . ./.env; set +a

EMPFOHLEN=0; FORCE=0
for a in "$@"; do
  case "$a" in
    --empfohlen) EMPFOHLEN=1 ;;
    --inhalte-neu) FORCE=1 ;;
  esac
done

wp() { docker compose --progress quiet run --rm -T -e HB_SEED_FORCE="$FORCE" cli wp "$@"; }
info() { printf '\n\033[1m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[33m[Hinweis] %s\033[0m\n' "$*"; }

info "Container starten"
docker compose up -d
mkdir -p .cache/plugins

info "Warte auf WordPress-Dateien und Datenbank"
for i in $(seq 1 60); do
  if wp core version >/dev/null 2>&1 && wp db check >/dev/null 2>&1; then break; fi
  sleep 2
done

if ! wp core is-installed >/dev/null 2>&1; then
  info "WordPress installieren"
  wp core install --url="$WP_URL" --title="Hangboard Manufaktur" --admin_user="$ADMIN_USER" --admin_password="$ADMIN_PASSWORD" --admin_email="$ADMIN_EMAIL" --skip-email
fi

# Adresse nachziehen, falls sich WP_URL geändert hat (z. B. in GitHub Codespaces)
if [ "$(wp option get home 2>/dev/null)" != "$WP_URL" ]; then
  wp option update home "$WP_URL" >/dev/null && wp option update siteurl "$WP_URL" >/dev/null && echo "  Adresse: $WP_URL"
fi

info "Sprache Deutsch"
wp language core install de_DE --activate >/dev/null 2>&1 || warn "Deutsches Sprachpaket nicht geladen (keine Verbindung zu wordpress.org?). Später unter Dashboard → Aktualisierungen nachholen."

# Plugin aus wordpress.org installieren, sonst aus .cache/plugins/<slug>.zip
plugin() {
  local slug="$1"
  if wp plugin is-installed "$slug" >/dev/null 2>&1; then wp plugin activate "$slug" >/dev/null 2>&1 || true; return 0; fi
  if wp plugin install "$slug" --activate >/dev/null 2>&1; then echo "  + $slug"; return 0; fi
  if [ -f ".cache/plugins/$slug.zip" ]; then wp plugin install "/plugin-zips/$slug.zip" --activate >/dev/null && echo "  + $slug (lokale ZIP)"; return 0; fi
  warn "$slug konnte nicht installiert werden. ZIP nach .cache/plugins/$slug.zip legen oder im Backend installieren."
  return 1
}

info "WooCommerce"
plugin woocommerce
wp language plugin install woocommerce de_DE >/dev/null 2>&1 || true

if [ "$EMPFOHLEN" = 1 ]; then
  info "Empfohlene Plugins (siehe docs/PLUGINS.md)"
  for p in woocommerce-germanized woocommerce-paypal-payments complianz-gdpr mailpoet fluent-smtp updraftplus; do plugin "$p" || true; done
  wp language plugin install --all de_DE >/dev/null 2>&1 || true
fi

info "Theme und Shop-Plugin aktivieren"
wp theme activate hangboard
wp plugin activate hangboard-shop
wp theme delete twentytwentythree twentytwentyfour >/dev/null 2>&1 || true
wp plugin delete hello akismet >/dev/null 2>&1 || true

info "Shop einrichten und Inhalte anlegen"
wp rewrite structure '/ratgeber/%postname%/' --category-base=thema >/dev/null
wp eval-file /setup/seed.php
wp rewrite flush >/dev/null
wp cache flush >/dev/null 2>&1 || true

info "Fertig"
echo "  Shop:     $WP_URL"
echo "  Admin:    $WP_URL/wp-admin  (Benutzer: $ADMIN_USER / Passwort: $ADMIN_PASSWORD)"
echo "  E-Mails:  http://localhost:${MAILPIT_PORT:-8025}"
