## Особенности установленной версии Next.js

В этой версии есть несовместимые изменения. API, соглашения и структура файлов могут отличаться от тех, что известны из обучающих данных. Перед написанием кода прочитать соответствующее руководство в `node_modules/next/dist/docs/`. Путь отсчитывается от каталога этого файла. В монорепозитории пакет `next` может быть недоступен из корня репозитория. Учитывать уведомления об устаревших возможностях.

Этот блок создаётся и повторно добавляется командой `next dev`. Проверить это можно в `node_modules/next/dist/server/lib/generate-agent-files.js`. Если удалить блок из изменений, команда создаст его снова и изменение останется незакоммиченным. Чтобы рабочее дерево оставалось чистым, включить блок в коммит вместе с остальными изменениями.

## Напоминания об обновлении Next.js

Напоминания об обновлении, которые установленная в проекте утилита Next.js выводит при `next dev` или `next build`, относятся к механизму `experimental.agentUpgrade`. Следовать их инструкциям с учётом указаний пользователя об отказе от обновлений.

## Правила создания компонентов в проекте

1. Для стилей компонентов использовать только Tailwind CSS.
2. Все данные хранить в `src/data/`.
3. Все типы хранить в `src/types/`.
4. При создании компонентов в первую очередь использовать shadcn/ui на Base UI в стиле Nova и иконки из `lucide-react`.
5. Для каждого компонента по умолчанию предусматривать уместные анимации и переходы состояний. Учитывать настройку `prefers-reduced-motion`, уменьшая или отключая движение для пользователей, которые этого предпочитают. Использовать возможности Tailwind CSS и существующего стека.

## Обязательное чтение перед работой

1. Перед выполнением любой задачи прочитать `README.md` и `decomposition.md` в корне проекта. Учитывать описанный стек, архитектуру, границы MVP и текущий этап работ.
2. Перед изменением зависимостей, настройкой окружения или подключением сервисов сверить выбранные технологии с документацией и существующими конфигурациями (например, `package.json`, `package-lock.json`, `prisma/schema.prisma` и `prisma.config.ts`).
3. Соблюдать утверждённый стек.
4. При расхождении документации и конфигурации явно отметить его и проверить контекст задачи. Не выбирать другой стек по умолчанию и не устанавливать альтернативные зависимости для обхода проблемы. Если разрешение расхождения требует изменения утверждённой архитектуры, уточнить решение у пользователя.

## Подтверждение изменений

1. Перед внесением любых изменений описать пользователю, как агент понял задачу, какие изменения планирует и какие файлы затронет.
2. Дождаться явного подтверждения пользователя. До подтверждения разрешено изучать проект без изменения файлов.
3. После подтверждения выполнить согласованные изменения. Если потребуется существенно изменить план или затронуть дополнительные области, сначала сообщить об этом и получить новое подтверждение.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
