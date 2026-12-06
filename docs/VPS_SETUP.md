# Настройка VPS QubitHost

> **Статус:** панель `https://vm.qubithost.biz/` и SSH-доступ к серверу из этой среды недоступны. Публичный IP неизвестен, поэтому он нигде не выдуман и не прописан. Раздел ниже описывает точные шаги после получения доступа.

## Что нужно от владельца сервера

Не присылай пароль в открытом чате. Нужно:

1. **Публичный IP** сервера (из панели QubitHost).
2. **SSH-доступ**: пользователь, порт и либо SSH-ключ, добавленный в `~/.ssh/authorized_keys`, либо одноразовый пароль, который ты введёшь сам.
3. **ОС** (Ubuntu/Debian/Alma и т.п.) — для точных команд.
4. Подтверждение, что панель QubitHost позволяет входящие соединения на порты 80/443.

После этого развёртывание по `docs/DEPLOYMENT.md` выполняется на сервере.

## Шаги на сервере (после доступа)

```bash
# 1. Проверка системы
cat /etc/os-release
ip addr show | grep 'inet '
df -h
free -h

# 2. Обновление
sudo apt update && sudo apt upgrade -y     # для Ubuntu/Debian

# 3. Firewall
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# 4. Docker + Compose plugin
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"
newgrp docker

# 5. Проверка
docker --version && docker compose version
```

## Публичный доступ по IP

- Nginx слушает 80 (и 443 при настройке TLS) в контейнере `web`.
- Порты публикуются в `compose.yml`: `"80:80"`, `"443:443"`.
- PostgreSQL наружу **не** публикуется: у сервиса `db` нет `ports`, только внутренняя сеть Compose.
- В `backend/.env` укажи `APP_URL=http://IP`, `FRONTEND_URL=http://IP`, `SANCTUM_STATEFUL_DOMAINS=IP`.

## HTTPS для IP-адреса

Let's Encrypt с 2025 года выпускает короткоживущие сертификаты для IP, но это требует ACME-клиента с поддержкой IP-идентификатора и профиля `shortlived`. Возможности провайдера и актуальную поддержку нужно проверять на сервере.

```bash
# Пример с certbot (проверь версию и поддержку IP на сервере)
sudo apt install certbot
sudo certbot certonly --webroot -w /var/www/certbot \
  -d ПУБЛИЧНЫЙ_IP --preferred-profile shortlived
```

Что учесть:

- Сертификат для IP действует коротко (порядка нескольких дней) → нужен автоматический renew + reload Nginx (hook/cron).
- Если IP-сертификат недоступен: варианты — бесплатный домен (например, DuckDNS) и обычный Let's Encrypt, либо Cloudflare Tunnel. Покупка домена не обязательна для первого варианта.
- **Не открывай вход с реальными паролями по HTTP.** До HTTPS можно использовать только локальную сеть или VPN, либо временный self-signed сертификат с предупреждением браузера.
- После включения HTTPS: `SESSION_SECURE_COOKIE=true` и `APP_URL=https://…`.

## Панель QubitHost

Панель управляет самим сервером (питание, переустановка, сеть). Она не даёт SSH автоматически. Если панель доступна только тебе, все действия через неё (перезагрузка, IP, firewall) выполняй сам и сообщай результат.
