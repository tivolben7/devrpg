#!/bin/sh
set -e

cd /var/www/backend

if [ ! -f .env ] && [ -z "${APP_KEY:-}" ]; then
  echo "Ошибка: нет .env и APP_KEY. Передай переменные окружения через env_file." >&2
  exit 1
fi

php artisan config:clear

attempt=0
until php artisan migrate --force --no-interaction; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge 20 ]; then
    echo "База данных недоступна после 20 попыток." >&2
    exit 1
  fi
  echo "Ожидание PostgreSQL ($attempt/20)…"
  sleep 3
done

# Каталог контента общий для всех пользователей: сеем идемпотентно.
php artisan db:seed --class=CatalogSeeder --force --no-interaction || true

php artisan optimize --no-interaction

exec "$@"
