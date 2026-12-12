# Правила проекта TVMaze

Монорепозиторий на pnpm workspaces для поиска сериалов через [TVMaze API](https://www.tvmaze.com/api). Это учебный проект буткемпа **Simple Architecture**. При работе над фичами приоритет имеют архитектура и разделение ответственности. Node 22.12+ или 20.19+.

Перед работой с файлами в `apps/web/` прочитайте [правила фронтенда](apps/web/guides/frontend.md) и [архитектурные правила](apps/web/guides/architecture.md). Следуйте обоим документам.

- `apps/web` (`@tvmaze/web`) — React 19 + Vite. Ходит только в свой бэкенд по относительным `/api`; в `dev` и `preview` Vite проксирует их на `API_URL` (по умолчанию `http://localhost:3000`).
- `apps/api` (`@tvmaze/api`) — NestJS: поиск через TVMaze, вход по email без пароля, избранное, фича-флаги, аналитика. Базы данных нет, всё состояние в памяти процесса — на Vercel при нескольких инстансах избранное, флаги и события могут расходиться.
- `packages/contracts` (`@tvmaze/contracts`) — только типы запросов и ответов, общие для web и api; сборки нет, импорт только через `import type`.

## Команды

Из корня репозитория:

```bash
pnpm dev            # api + web (http://localhost:3000, http://localhost:5173)
pnpm dev:api        # только api
pnpm dev:web        # только web
pnpm build          # собрать все пакеты
pnpm start          # запустить собранный api
pnpm preview        # раздать собранный web
pnpm check          # typecheck + lint + lint:deps + format:check — перед каждым коммитом
pnpm lint:fix       # oxlint --fix
pnpm format         # oxfmt с записью
pnpm deps:graph     # граф импортов app и доменных модулей web в deps-graph.mmd (Mermaid)
```

- Зависимость в пакет: `pnpm --filter @tvmaze/<web|api> add <pkg>`. Тестового раннера нет.
- Husky: `pre-commit` — lint-staged (oxlint --fix, oxfmt); `commit-msg` — commitlint, сообщения по Conventional Commits.

## Инструменты

- **Oxlint и Oxfmt** вместо ESLint и Prettier (`.oxlintrc.json`, `.oxfmtrc.json`). Порядок импортов задаёт форматтер. `max-lines: 120` на файл (кроме `ui-kit/`) действует и для конфигов.
- **dependency-cruiser** проверяет архитектурные правила импортов: `.dependency-cruiser.cjs`, отдельные наборы правил для `libs`, маршрутов, Features и утилит лежат в `.dependency-cruiser.*.cjs`. Новая архитектурная договорённость = новое правило там. Код разбирается парсером SWC: TS 7 не даёт dependency-cruiser нужного API.
- **TypeScript 7**, `verbatimModuleSyntax` — `import type` или inline `type`.
- **api** собирается в CommonJS — на Vercel ESM-вывод падает:
  - относительные импорты заканчиваются на `.js`;
  - ESM-only пакеты (Nest 12, `entities`) подключаются через `require(esm)`, поэтому top-level await нельзя;
  - DI через parameter properties (`experimentalDecorators`, `emitDecoratorMetadata`).
- **api и Vercel**:
  - сборка — `tsc`, затем esbuild в самодостаточный `dist/bundle.js` (в функцию не попадают `node_modules` монорепо). Опциональные пакеты Nest помечены external — при подключении убрать из списка в `package.json`;
  - вход для Vercel — `apps/api/main.js`, исходный — `src/bootstrap.ts`. **Не создавайте `src/main.*`, `src/index.*`, `src/app.*`, `src/server.*`**: пресет NestJS тогда игнорирует `entrypoint` и собирает функцию без зависимостей;
  - переменные — `apps/api/.env.example`: `PORT`, `TVMAZE_BASE_URL`, `SESSION_SECRET` (обязателен в production).

## Модули API (`apps/api/src`)

- `libs/tvmaze/` — единственное место запросов к TVMaze, кеш в памяти на 5 минут; ошибки TVMaze → 429, 404, 502.
- `libs/session-token/` — HMAC-подпись токена сессии.
- `auth/` — `POST /login`, `POST /logout`, `GET /me`. Сессия — подписанная HttpOnly-cookie `tvmaze_session` без хранилища, фронтенд токен не видит.
- `shows/` — `GET /api/shows`: валидация, фильтр по жанру, пагинация.
- `favorites/` — `GET/PUT/DELETE /api/favorites`, только с сессией.
- `tickets/` — варианты покупки для Show, подтверждение и предстоящие билеты пользователя в памяти API. Флаг `ticketBooking` управляет новыми покупками.
- `analytics/` — `POST /api/analytics/events` (пачка до 50 событий, пользователь — по cookie, повторный `id` отбрасывается), `GET /api/analytics/overview`, `GET /api/analytics/users/:id/events`. Кольцевой буфер на 5000 событий. Новое событие = тип в `TrackedEvent` (contracts) + запись в `logic/event-schema.ts`.
- `feature-flags/` — `GET /api/feature-flags`, SSE `/stream`; меняются из браузера: `/api/feature-flags/:name/set?value=…`, `/:name/reset`. Новый флаг = тип в `FeatureFlags` (contracts) + запись в `logic/flag-registry.ts`.
