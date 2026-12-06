# Восстановление

## Полное восстановление на сервере

```bash
cd /opt/developer-rpg-academy
./scripts/restore.sh /var/backups/dra/academy-20261206-031500.dump
```

Скрипт проверяет sha256, останавливает `app`, делает `pg_restore --clean --if-exists`, запускает приложение и прогоняет миграции.

## Тестовое восстановление (обязательно)

Не восстанавливай сразу поверх рабочей базы. Проверь дамп на отдельной базе:

```bash
# 1. Создать временную базу
docker compose --env-file .env.compose exec -T db createdb -U academy academy_restore_test

# 2. Влить дамп
docker compose --env-file .env.compose exec -T db \
  pg_restore -U academy -d academy_restore_test --no-owner < /var/backups/dra/academy-...dump

# 3. Проверить данные
docker compose --env-file .env.compose exec -T db psql -U academy -d academy_restore_test \
  -c "select count(*) from users; select count(*) from lesson_completions; select sum(xp) from user_experiences;"

# 4. Удалить временную базу
docker compose --env-file .env.compose exec -T db dropdb -U academy academy_restore_test
```

Сравни количество пользователей, завершённых уроков и XP с ожидаемыми.

## Восстановление только из офсайт-копии

```bash
rclone copy qubithost-backup:dra/academy-20261206-031500.dump /var/backups/dra/
rclone copy qubithost-backup:dra/academy-20261206-031500.dump.sha256 /var/backups/dra/
./scripts/restore.sh /var/backups/dra/academy-20261206-031500.dump
```

## Если приложение не стартует после восстановления

```bash
docker compose logs app
docker compose exec app php artisan migrate:status
docker compose exec app php artisan config:clear
docker compose exec app php artisan migrate --force
docker compose restart app web
```
