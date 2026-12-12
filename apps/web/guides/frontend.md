# Правила фронтенда

Перед изменением файлов в `apps/web/` прочитайте [архитектурные правила](architecture.md) и следуйте им.

## Стиль кода

- Прикладные компоненты и хуки объявляются стрелочными функциями (`export const Foo = () => …`).
- Строгий TypeScript: без `any` и без небезопасных приведений типов там, где тип можно вывести или проверить.
- Файл прикладного кода — не больше 120 строк (кроме `ui-kit/`). Делить по ответственности, а не сжимать код.
- Файл View называется как директория компонента; хуки начинаются с `use`, Tasks — с глагола.
- Имена файлов и функций отражают ответственность и предметную область; без `helper`, `utils`, `manager`. Единственная директория `utils` — `logic/utils/` (см. [раздел 5](architecture.md#5-утилитарные-функции)).
- Tasks и функции API принимают и возвращают объекты (`logIn({ email })` → `{ user }`), результат сразу раскладывается в именованные переменные.

## TypeScript и UI-стек

- `erasableSyntaxOnly` (без enum, namespace, parameter properties); алиас `~/*` → `apps/web/src/*`.
- shadcn/ui со стилем **`base-nova` на Base UI** (`@base-ui/react`), не на Radix.
- Иконки — **Phosphor** (`@phosphor-icons/react`).
- Tailwind 4 через `@tailwindcss/vite`, `tailwind.config.*` нет — тема в `src/index.css` (`@theme inline`).
- Шрифты: JetBrains Mono (текст и UI), Oxanium (`--font-heading`, только название и крупные заголовки). `prefers-reduced-motion` учитывается глобально.

## Структура приложения (`apps/web/src`)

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
