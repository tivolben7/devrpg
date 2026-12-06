# Обслуживание

## Логи

```bash
docker compose logs -f app        # PHP/Laravel
docker compose logs -f web        # Nginx
docker compose exec app tail -f storage/logs/laravel.log
```

## Перезапуск и статус

```bash
docker compose ps
docker compose restart app web
docker compose up -d --build     # после обновления кода
docker compose down             # остановить (данные в volumes сохраняются)
```

Контейнеры с `restart: unless-stopped` поднимаются сами после перезагрузки VPS (при включённом Docker-сервисе).

## Миграции

```bash
docker compose exec app php artisan migrate --force
docker compose exec app php artisan migrate:status
```

## Обновление учебного каталога

```bash
npx vite-node scripts/export-catalog.ts
docker compose exec app php artisan db:seed --class=CatalogSeeder --force
```

Затем пересобери `web` (образ содержит новый `dist`).

## Частые проблемы

| Симптом | Проверить |
| --- | --- |
| 500 на `/api/*` | `docker compose logs app`, `storage/logs/laravel.log`, права на `storage` |
| 401 после входа | `SANCTUM_STATEFUL_DOMAINS` должен содержать текущий хост:порт, cookie не `Secure` без HTTPS |
| 419 CSRF | фронтенд должен сначала получить `/sanctum/csrf-cookie`; проверь, что запросы идут через один origin |
| Долгий вход/зависание | доступность БД (`docker compose ps`), `db` healthy, пароль в `.env` |
| SPA отдаёт 404 на маршрутах | Nginx `try_files … /index.html` |
| API 404 | Nginx location `~ ^/(api|sanctum|storage|up)` проксирует в PHP-FPM |
| Ошибки после обновления | `php artisan optimize:clear`, затем `php artisan optimize` |

## Добавление серверного verifier для упражнений

Сейчас код проверяется в браузерной песочнице, а сервер валидирует структуру результата. Для полноценной серверной проверки:

1. Добавь отдельный сервис `verifier` (Node + jsdom) в `compose.yml` без публичных портов.
2. Отправляй ему код и спецификацию тестов по внутреннему HTTP.
3. Возвращай в `ExerciseService` только результаты, посчитанные verifier'ом.
4. Ограничь ресурсы контейнера и время выполнения.

Это осознанно вынесено за пределы текущей реализации, чтобы не запускать пользовательский код на хосте с секретами.

## Обновление контента

Учебный контент живёт в `src/data/`. После правок: `npm test` (включая тест целостности программы), `npx vite-node scripts/export-catalog.ts`, пересборка образов.

## Проверки перед деплоем

```bash
npm test && npm run build                    # фронтенд
cd backend && php artisan test              # API
```
