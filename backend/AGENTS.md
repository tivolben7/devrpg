# Backend guidelines

Laravel 13 API для Developer RPG Academy. PHP 8.4+, PostgreSQL в продакшене, SQLite для локальных тестов.

## Правила

- Бизнес-логика живёт в `app/Services`, контроллеры тонкие.
- Награды (XP, уровни, достижения, навыки) начисляет только сервер. Никогда не принимай XP от клиента.
- Любое повторяемое событие должно быть идемпотентным (уникальные ключи в БД или `sync_operations`).
- Валидация входа — через Form Requests.
- Новые таблицы прогресса ссылаются на каталог внешними ключами.
- Учебный каталог общий: `database/data/catalog.json` генерируется из фронтенда (`npx vite-node scripts/export-catalog.ts`).
- Тесты обязательны: `php artisan test`.

## Запуск

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000
php artisan test
```
