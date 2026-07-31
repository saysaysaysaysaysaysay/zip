# ZIP — заметки для агента

Маркетплейс объявлений. Два репозитория рядом:

| Репо | Стек | Порт |
|------|------|------|
| `zip` (этот) | Next.js 16 App Router, FSD, Better Auth, Prisma (только auth), TanStack Query | `:3000` |
| `zip-backend` | NestJS, TypeORM, PostgreSQL | `:3003` |

Общая БД Postgres `zip`. Prisma здесь — **только** таблицы Better Auth (`user`, `session`, …). Листинги, фото, избранное — в backend (TypeORM, `synchronize: true`).

## Запуск (локально)

```bash
# backend
cd ../zip-backend && pnpm start:dev   # :3003

# frontend
pnpm dev                              # :3000
```

Ключевые env frontend: `DATABASE_URL`, `LISTINGS_API_URL=http://localhost:3003`, `BETTER_AUTH_URL=http://localhost:3000`.  
Backend watermark: `WATERMARK_TEXT`, `WATERMARK_OPACITY`.

## Архитектура UI (FSD)

```
app/           # pages + BFF route handlers (app/api/*)
entities/      # listing, card, favorite — api, model, hooks, ui
features/      # add-listing, auth, toggle-favorite, toggle-theme
widgets/       # app-header, cards-board, user-menu, cards-search
shared/        # api client, providers, styles
components/ui/ # shadcn/base-ui примитивы
```

- Слои: `features` не импортируют `widgets`; `entities` не импортируют `features`.
- Стили фич/виджетов/entities — **только CSS modules** (`.module.scss`). Tailwind — в `components/ui/*`, не в feature-разметке.
- UI-примитивы: shadcn (Base UI). Документацию и add — через MCP `shadcn`.

## Auth и шапка

- Better Auth: `lib/auth.ts` (server), `lib/auth-client.ts` (client).
- Сессию для хедера читать на **сервере**: `auth.api.getSession({ headers })` в Server Component. Не показывать `isPending` / «…» вместо аватара — это мигает.
- После login/logout — `router.refresh()`, чтобы серверная шапка обновилась.
- Меню профиля: `widgets/user-menu` (DropdownMenu по клику на Avatar).

## API

- Браузер → Next BFF `/api/*` → Nest `LISTINGS_API_URL/api/*`.
- Ошибки axios → `ApiError` в interceptor (`shared/api`). В route handlers: `resolveApiError(error)`.
- Мутации с user id: BFF берёт `session.user.id`, в Nest не доверять «голый» userId с клиента без сессии на BFF (как у POST listings / favorites).

## Домен

- Объявления: CRUD + фото (`listings`, `listing_photos`).
- Избранное: таблица `favorites`, BFF `/api/favorites`.
- Водяной знак: чекбокс в форме → `applyWatermark` **query-параметром** на upload фото (multipart body через axios часто теряется).
- Медиа в деталях: `object-fit: contain`, без растягивания квадратных фото.

## Поведение агента

- Отвечать **на русском**.
- Коммиты / push / PR — **только по явной просьбе**.
- Не трогать `.env` с секретами в коммитах.
- Не раздувать diff: только то, что нужно для задачи.