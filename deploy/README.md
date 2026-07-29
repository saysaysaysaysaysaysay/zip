# Шаг 1: только frontend

Next.js — это не чистая статика: нужен Node.js для страниц и `/api/auth`.
Nginx принимает запросы на `:80` и проксирует их в контейнер `frontend`.

## Структура на сервере

```text
/var/www/zip/          # git clone этого репозитория
  deploy/
    docker-compose.yml
    .env
    deploy.sh
    nginx/
```

## Первичная настройка (один раз)

```bash
# Остановить старый деплой, если был
cd /var/www/deploy 2>/dev/null && docker compose down || true
systemctl stop nginx
systemctl disable nginx

# Клонировать frontend
mkdir -p /var/www
cd /var/www
git clone git@github.com:saysaysaysaysaysaysay/zip.git

# Env
cp /var/www/zip/deploy/.env.example /var/www/zip/deploy/.env
nano /var/www/zip/deploy/.env

chmod +x /var/www/zip/deploy/deploy.sh

# Docker
curl -fsSL https://get.docker.com | sh

# Первый запуск
/var/www/zip/deploy/deploy.sh
```

## GitHub Secrets (репозиторий zip)

| Secret | Значение |
|--------|----------|
| `SERVER_HOST` | IP сервера |
| `SSH_PRIVATE_KEY` | приватный SSH-ключ root |

## Проверка

```bash
curl -I http://localhost
docker compose -f /var/www/zip/deploy/docker-compose.yml ps
```

Сайт: `http://IP_СЕРВЕРА`

## Шаг 2 (позже)

Подключим backend отдельно и добавим маршруты `/api/listings` в nginx.
