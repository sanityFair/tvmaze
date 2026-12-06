# CLAUDE.md

Инструкции для Claude Code по работе с этим репозиторием.

## Проект

Монорепозиторий на pnpm workspaces: поиск сериалов через [TVMaze API](https://www.tvmaze.com/api). Учебный проект буткемпа **Simple Architecture** — архитектура и разделение ответственности важнее фич; правила — в `.claude/rules/architecture.md`, стиль кода — в `.claude/rules/frontend.md`. Node 22.12+ или 20.19+.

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
pnpm deps:graph     # граф импортов web/app в deps-graph.mmd (Mermaid)
```

- Зависимость в пакет: `pnpm --filter @tvmaze/<web|api> add <pkg>`. Тестового раннера нет.
- Husky: `pre-commit` — lint-staged (oxlint --fix, oxfmt); `commit-msg` — commitlint, сообщения по Conventional Commits.

## Инструменты

- **Oxlint и Oxfmt** вместо ESLint и Prettier (`.oxlintrc.json`, `.oxfmtrc.json`). Порядок импортов задаёт форматтер. `max-lines: 120` на файл (кроме `ui-kit/`) действует и для конфигов.
- **dependency-cruiser** проверяет архитектурные правила импортов: `.dependency-cruiser.cjs`, правила `libs` и маршрутов — в `.dependency-cruiser.libs.cjs` и `.dependency-cruiser.routes.cjs`. Новая архитектурная договорённость = новое правило там. Код разбирается парсером SWC: TS 7 не даёт dependency-cruiser нужного API.
- **TypeScript 7**, `verbatimModuleSyntax` — `import type` или inline `type`.
- **web**: `erasableSyntaxOnly` (без enum, namespace, parameter properties); алиас `~/*` → `apps/web/src/*`.
- **api** собирается в CommonJS — на Vercel ESM-вывод падает:
  - относительные импорты заканчиваются на `.js`;
  - ESM-only пакеты (Nest 12, `entities`) подключаются через `require(esm)`, поэтому top-level await нельзя;
  - DI через parameter properties (`experimentalDecorators`, `emitDecoratorMetadata`).
- **api и Vercel**:
  - сборка — `tsc`, затем esbuild в самодостаточный `dist/bundle.js` (в функцию не попадают `node_modules` монорепо). Опциональные пакеты Nest помечены external — при подключении убрать из списка в `package.json`;
  - вход для Vercel — `apps/api/main.js`, исходный — `src/bootstrap.ts`. **Не создавайте `src/main.*`, `src/index.*`, `src/app.*`, `src/server.*`**: пресет NestJS тогда игнорирует `entrypoint` и собирает функцию без зависимостей;
  - переменные — `apps/api/.env.example`: `PORT`, `TVMAZE_BASE_URL`, `SESSION_SECRET` (обязателен в production).

## Где что лежит

### web (`apps/web/src`)

- `main.tsx` — `RouterProvider` с роутером из `app/app.router.ts`.
- `app/` — только дерево UI; у каждого владельца маршрута — `<name>.route.ts`:
  - `app.route.ts` — корень: `middleware` загружает флаги и сессию до первого рендера, пока идёт загрузка — `AppFallback`;
  - `login-page/` — `/login`, гостям;
  - `analytics-page/` — `/analytics`, дашборд событий: пользователи и гости, таймлайн по сессиям, фильтр в URL (`?user=&category=`);
  - `main-page/` — шапка и страницы `/` (поиск) и `/favorites` (только с сессией). Обработчики страницам — через `<Outlet context>` (`main-page.outlet.ts`).
- `stores/session.store.ts` — статус сессии и пользователь.
- `libs/` — модули интеграции: `api` (бэкенд), `analytics` (очередь событий, autocapture по `data-track`), `feature-flags` (снимок и SSE), `viewport`, `plural`.
- `ui-kit/` — shadcn/ui: это алиас `ui` в `components.json`, `pnpm dlx shadcn add <component>` запускается из `apps/web`. Алиасы `utils`, `lib`, `hooks` тоже указывают сюда — `src/lib/` и `src/hooks/` не создаются.
- `index.css` — Tailwind 4, токены темы, анимации и утилиты (`vhs-spine`, `vhs-vertical`).

Поиск, фильтр и пагинация — на сервере; критерии живут в URL (`?q=&genre=&page=`, как у `GET /api/shows`), хранилища у поиска нет.

### api (`apps/api/src`)

- `libs/tvmaze/` — единственное место запросов к TVMaze, кеш в памяти на 5 минут; ошибки TVMaze → 429, 404, 502.
- `libs/session-token/` — HMAC-подпись токена сессии.
- `auth/` — `POST /login`, `POST /logout`, `GET /me`. Сессия — подписанная HttpOnly-cookie `tvmaze_session` без хранилища, фронтенд токен не видит.
- `shows/` — `GET /api/shows`: валидация, фильтр по жанру, пагинация.
- `favorites/` — `GET/PUT/DELETE /api/favorites`, только с сессией.
- `analytics/` — `POST /api/analytics/events` (пачка до 50 событий, пользователь — по cookie, повторный `id` отбрасывается), `GET /api/analytics/overview`, `GET /api/analytics/users/:id/events`. Кольцевой буфер на 5000 событий. Новое событие = тип в `TrackedEvent` (contracts) + запись в `logic/event-schema.ts`.
- `feature-flags/` — `GET /api/feature-flags`, SSE `/stream`; меняются из браузера: `/api/feature-flags/:name/set?value=…`, `/:name/reset`. Новый флаг = тип в `FeatureFlags` (contracts) + запись в `logic/flag-registry.ts`.

## UI-стек

- shadcn/ui со стилем **`base-nova` на Base UI** (`@base-ui/react`), не на Radix.
- Иконки — **Phosphor** (`@phosphor-icons/react`).
- Tailwind 4 через `@tailwindcss/vite`, `tailwind.config.*` нет — тема в `src/index.css` (`@theme inline`).
- Шрифты: JetBrains Mono (текст и UI), Oxanium (`--font-heading`, только название и крупные заголовки). `prefers-reduced-motion` учитывается глобально.
