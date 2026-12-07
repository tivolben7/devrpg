#!/usr/bin/env bash
# Устанавливает и запускает Developer RPG Academy на VPS (Debian/Ubuntu, root).
# Использование:  cd /opt/devrpg && bash scripts/deploy-vps.sh
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

say() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }
fail() { printf '\n\033[1;31mОшибка: %s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || fail "запусти скрипт от root (sudo bash scripts/deploy-vps.sh)"
command -v apt-get >/dev/null || fail "этот скрипт рассчитан на Debian/Ubuntu (apt-get)"

say "1/6 Установка Docker и git"
if ! command -v docker >/dev/null 2>&1; then
  apt-get update -qq
  apt-get install -y -qq ca-certificates curl git openssl
  curl -fsSL https://get.docker.com | sh
else
  apt-get install -y -qq git openssl >/dev/null
fi
docker compose version >/dev/null 2>&1 || fail "Docker Compose plugin не установился. Перезайди по SSH и запусти скрипт снова."
systemctl enable --now docker >/dev/null 2>&1 || true

say "2/6 Определение публичного IP"
IP="$(curl -s4 https://ifconfig.me || true)"
if [ -z "${IP:-}" ]; then
  read -r -p "Введи публичный IP сервера: " IP
fi
[ -n "${IP:-}" ] || fail "не удалось определить публичный IP"
echo "Публичный адрес: http://$IP"

say "3/6 Настройка секретов"
cd "$ROOT"
if [ ! -f .env.compose ]; then
  DB_PASS="$(openssl rand -hex 16)"
  cat > .env.compose <<EOF
DB_DATABASE=academy
DB_USERNAME=academy
DB_PASSWORD=$DB_PASS
EOF
fi
DB_PASS="$(grep '^DB_PASSWORD=' .env.compose | cut -d= -f2-)"

cd "$ROOT/backend"
if [ ! -f .env ]; then
  cp .env.production.example .env
  APP_KEY="base64:$(openssl rand -base64 32)"
  sed -i "s|^APP_KEY=.*|APP_KEY=$APP_KEY|" .env
  sed -i "s|^DB_PASSWORD=.*|DB_PASSWORD=$DB_PASS|" .env
  sed -i "s|^APP_URL=.*|APP_URL=http://$IP|" .env
  sed -i "s|^FRONTEND_URL=.*|FRONTEND_URL=http://$IP|" .env
  sed -i "s|^SANCTUM_STATEFUL_DOMAINS=.*|SANCTUM_STATEFUL_DOMAINS=$IP|" .env
  sed -i "s|^ADMIN_EMAIL=.*|ADMIN_EMAIL=admin@academy.local|" .env
  # Пустой пароль заставит AdminSeeder сгенерировать случайный и показать его один раз.
  sed -i "s|^ADMIN_PASSWORD=.*|ADMIN_PASSWORD=|" .env
fi

say "4/6 Сборка образов (может занять 5–15 минут)"
cd "$ROOT"
docker compose --env-file .env.compose build

say "5/6 Запуск"
docker compose --env-file .env.compose up -d

say "6/6 Создание администратора"
sleep 5
docker compose --env-file .env.compose exec -T app php artisan db:seed --class=AdminSeeder --force || true

printf '\n\033[1;32mГотово!\033[0m Сайт: http://%s/\n' "$IP"
printf 'Логин администратора и пароль/приглашение показаны выше в выводе.\n'
printf 'Проверка API: http://%s/api/catalog/version\n' "$IP"
