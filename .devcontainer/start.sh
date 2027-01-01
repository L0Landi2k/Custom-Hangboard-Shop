#!/usr/bin/env bash
# Startet den Shop in GitHub Codespaces: richtet .env mit der öffentlichen Codespace-Adresse ein
# und ruft das normale Einrichtungsskript auf. Läuft bei jedem Start des Codespace.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env ] || cp .env.example .env
if [ -n "${CODESPACE_NAME:-}" ]; then
  url="https://${CODESPACE_NAME}-8080.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
  sed -i "s#^WP_URL=.*#WP_URL=${url}#" .env
fi
# Docker im Codespace braucht nach dem Start einen Moment
for i in $(seq 1 30); do docker info >/dev/null 2>&1 && break; sleep 2; done
./bin/setup.sh 2>&1 | tee /tmp/hangboard-setup.log
echo
echo "Shop läuft. Im Reiter PORTS auf die Weltkugel bei Port 8080 klicken, falls er sich nicht von selbst öffnet."
