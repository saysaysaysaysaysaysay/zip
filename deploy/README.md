# Шаг 1: только frontend

Next.js — это не чистая статика: нужен Node.js для страниц и `/api/auth`.
Nginx принимает запросы на `:80` и проксирует их в контейнер `frontend`.

## Структура на сервере

```text
/var/www/deploy/
  frontend/          # git clone zip (у тебя уже есть)
    deploy/
      docker-compose.yml
      .env
      deploy.sh
      nginx/
  backend/           # шаг 2 — zip-backend
```

## Первичная настройка (один раз)

```bash
# Остановить старый стек, если поднимался
cd /var/www/deploy && docker compose down || true
systemctl stop nginx
systemctl disable nginx

# Подтянуть новые deploy-файлы во frontend
cd /var/www/deploy/frontend && git pull origin main

# Env
cp /var/www/deploy/frontend/deploy/.env.example /var/www/deploy/frontend/deploy/.env
nano /var/www/deploy/frontend/deploy/.env

chmod +x /var/www/deploy/frontend/deploy/deploy.sh

# Первый запуск
/var/www/deploy/frontend/deploy/deploy.sh
```

## GitHub Secrets (репозиторий zip)

| Secret | Значение |
|--------|----------|
| `SERVER_HOST` | IP сервера |
| `SSH_PRIVATE_KEY` | приватный SSH-ключ root |

## Проверка

```bash
curl -I http://localhost
docker compose -f /var/www/deploy/frontend/deploy/docker-compose.yml ps
```

Сайт: `http://IP_СЕРВЕРА`

## Шаг 2 (позже)

Подключим backend отдельно и добавим маршруты `/api/listings` в nginx.
