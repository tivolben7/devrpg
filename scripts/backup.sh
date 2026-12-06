#!/usr/bin/env bash
# Ежедневный бэкап PostgreSQL с проверкой целостности и ротацией.
# Запуск: ./scripts/backup.sh  (или из cron на VPS)
set -euo pipefail

cd "$(dirname "$0")/.."

BACKUP_DIR="${BACKUP_DIR:-/var/backups/developer-rpg-academy}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y%m%d-%H%M%S)"
FILE="$BACKUP_DIR/academy-$STAMP.dump"

# shellcheck disable=SC1091
set -a; source .env.compose; set +a

mkdir -p "$BACKUP_DIR"

echo "[backup] дамп базы $DB_DATABASE…"
docker compose --env-file .env.compose exec -T db \
  pg_dump -U "$DB_USERNAME" -d "$DB_DATABASE" -Fc > "$FILE"

if [ ! -s "$FILE" ]; then
  echo "[backup] дамп пустой, удаляю и выхожу с ошибкой" >&2
  rm -f "$FILE"
  exit 1
fi

echo "[backup] проверка pg_restore --list…"
if ! docker compose --env-file .env.compose exec -T db pg_restore --list < "$FILE" > /dev/null; then
  echo "[backup] дамп повреждён" >&2
  exit 1
fi

sha256sum "$FILE" > "$FILE.sha256"

# Офсайт-копия: настрой rclone remote, например "qubithost-backup:dra".
if [ -n "${RCLONE_REMOTE:-}" ]; then
  echo "[backup] копия на $RCLONE_REMOTE…"
  rclone copy "$FILE" "$RCLONE_REMOTE" --checksum
  rclone copy "$FILE.sha256" "$RCLONE_REMOTE" --checksum
fi

echo "[backup] ротация: удаляю дампы старше $KEEP_DAYS дней…"
find "$BACKUP_DIR" -name 'academy-*.dump*' -mtime "+$KEEP_DAYS" -delete

echo "[backup] готово: $FILE"
