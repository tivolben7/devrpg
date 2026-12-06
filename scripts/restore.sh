#!/usr/bin/env bash
# Восстановление базы из дампа.
# Использование: ./scripts/restore.sh /var/backups/.../academy-YYYYMMDD-HHMMSS.dump
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "Использование: $0 <dump-файл>" >&2
  exit 1
fi

DUMP="$1"
if [ ! -s "$DUMP" ]; then
  echo "Файл не найден или пуст: $DUMP" >&2
  exit 1
fi

cd "$(dirname "$0")/.."
# shellcheck disable=SC1091
set -a; source .env.compose; set +a

if [ -f "$DUMP.sha256" ]; then
  echo "[restore] проверка контрольной суммы…"
  sha256sum -c "$DUMP.sha256"
fi

echo "[restore] останавливаю приложение, чтобы не было новых записей…"
docker compose --env-file .env.compose stop app || true

echo "[restore] восстановление в $DB_DATABASE…"
docker compose --env-file .env.compose exec -T db \
  pg_restore -U "$DB_USERNAME" -d "$DB_DATABASE" --clean --if-exists --no-owner < "$DUMP"

echo "[restore] запускаю приложение…"
docker compose --env-file .env.compose start app
docker compose --env-file .env.compose exec app php artisan migrate --force || true

echo "[restore] готово. Проверь /api/catalog/version и вход в аккаунт."
