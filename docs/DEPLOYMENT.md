# Развёртывание

## Локальная разработка

```bash
# Backend
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000

# Frontend (в другом терминале, из корня)
npm install
npm run dev
```

Vite поднимает SPA на `http://localhost:5180` и проксирует `/api` и `/sanctum` на `http://127.0.0.1:8000` (см. `vite.config.ts`).

Первый администратор и приглашение:

```bash
cd backend
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=секрет php artisan db:seed --class=AdminSeeder
```

## Production на VPS (Docker Compose)

```bash
git clone <репозиторий> /opt/developer-rpg-academy
cd /opt/developer-rpg-academy

# 1. Переменные Laravel
cp backend/.env.production.example backend/.env
# впиши APP_KEY, DB_PASSWORD, SANCTUM_STATEFUL_DOMAINS (публичный IP), MAIL_*, ADMIN_*
php -r "echo 'base64:'.base64_encode(random_bytes(32)).PHP_EOL;"   # APP_KEY

# 2. Переменные compose
cp .env.compose.example .env.compose
# впиши тот же DB_PASSWORD

# 3. Сборка и запуск
docker compose --env-file .env.compose build
docker compose --env-file .env.compose up -d

# 4. Первый администратор
docker compose --env-file .env.compose exec app php artisan db:seed --class=AdminSeeder
```

Открой `http://ПУБЛИЧНЫЙ_IP/` — SPA отдаст Nginx, API работает по `/api`.

### Обновление после изменений

```bash
git pull
npx vite-node scripts/export-catalog.ts        # если менялся учебный контент
docker compose --env-file .env.compose build
docker compose --env-file .env.compose up -d
docker compose --env-file .env.compose exec app php artisan migrate --force
```

Пересборка фронтенда обязательна: образ `web` собирает `dist`.

### Проверка

```bash
docker compose ps
docker compose logs -f app
curl -s http://localhost/up
curl -s http://localhost/api/catalog/version
```

## Управление секретами

`backend/.env` и `.env.compose` содержат секреты и исключены из образов и Git (`.dockerignore`, `.gitignore`). Никогда не коммить `APP_KEY`, `DB_PASSWORD`, SMTP и пароль администратора.
