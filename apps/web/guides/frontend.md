# Правила фронтенда

Перед изменением файлов в `apps/web/` прочитайте [архитектурные правила](architecture.md) и следуйте им.

## Стиль кода

- Прикладные компоненты и хуки объявляются стрелочными функциями (`export const Foo = () => …`).
- Строгий TypeScript: без `any` и без небезопасных приведений типов там, где тип можно вывести или проверить.
- Файл прикладного кода — не больше 120 строк (кроме `ui-kit/`). Делить по ответственности, а не сжимать код.
- Файл View называется как директория компонента; хуки начинаются с `use`, Tasks — с глагола.
- Имена файлов и функций отражают ответственность и предметную область; без `helper`, `utils`, `manager`. Локальные утилиты размещаются в `logic/utils/`, общие предметные — в `utils/` их владельца (см. [раздел 5](architecture.md#5-утилитарные-функции)).
- Tasks и функции API принимают и возвращают объекты (`logIn({ email })` → `{ user }`), результат сразу раскладывается в именованные переменные.

## TypeScript и UI-стек

- `erasableSyntaxOnly` (без enum, namespace, parameter properties); алиас `~/*` → `apps/web/src/*`.
- shadcn/ui со стилем **`base-nova` на Base UI** (`@base-ui/react`), не на Radix.
- Иконки — **Phosphor** (`@phosphor-icons/react`).
- Tailwind 4 через `@tailwindcss/vite`, `tailwind.config.*` нет — тема в `src/app/index.css` (`@theme inline`).
- Шрифты: JetBrains Mono (текст и UI), Oxanium (`--font-heading`, только название и крупные заголовки). `prefers-reduced-motion` учитывается глобально.

## Структура приложения (`apps/web/src`)

- `main.tsx` — `RouterProvider` с роутером из `app/app.router.ts`.
- `app/` — корневой UI, общие стили и сборка маршрутов. Middleware корневого маршрута загружает флаги и восстанавливает сессию. Во время загрузки виден `AppFallback`.
- `routes/main-layout/` — общая шапка для поиска, избранного, аналитики, покупки и списка билетов. Поиск и избранное получают обработчики через `<Outlet context>`.
- `modules/shows/routes/` — поиск (`/`) и избранное (`/favorites`, только с сессией). У каждого маршрута есть свой `*.route.ts`.
- `modules/shows/components/` — общие для экранов карточка сериала и сообщения о состоянии. `modules/shows/features/favorites/` предоставляет операции и селекторы избранного.
- `modules/auth/routes/login-page/` — вход для гостей. Через `modules/auth/features/session/` приложение читает и меняет сессию. Роутер подписывается на смену её статуса для повторной проверки доступа.
- `modules/tickets/flows/book-ticket/` — выбор зала, сеанса и места и подтверждение покупки. Выбор хранится в URL. Персональный список билетов находится в `modules/tickets/routes/upcoming/`.
- `modules/analytics/routes/analytics-page/` — дашборд событий (`/analytics`), таймлайн по сессиям и фильтр в URL (`?user=&category=`).
- `libs/` — модули интеграции: `api` (бэкенд), `analytics` (очередь событий, autocapture по `data-track`), `feature-flags` (снимок и SSE), `viewport`, `plural`.
- `ui-kit/` — shadcn/ui: это алиас `ui` в `components.json`, `pnpm dlx shadcn add <component>` запускается из `apps/web`. Алиасы `utils`, `lib`, `hooks` тоже указывают сюда — `src/lib/` и `src/hooks/` не создаются.
- Общие токены темы и анимации находятся в `app/index.css`. Стили фона и VHS-кассеты лежат рядом с компонентами в `*.module.css`.

Поиск, фильтр и пагинация — на сервере; критерии живут в URL (`?q=&genre=&page=`, как у `GET /api/shows`), хранилища у поиска нет.
