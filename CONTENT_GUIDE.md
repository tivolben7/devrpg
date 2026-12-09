# Developer RPG Academy — формат учебного контента

Весь контент лежит в `src/data/territories/<tech>.ts` и экспортирует `TerritoryBundle`.
Типы: `src/types/index.ts`. Пример: `src/data/territories/html.ts`.

## Обязательные правила

1. **Весь учебный текст на русском языке.** Технические термины можно оставлять на английском с объяснением.
2. Файл экспортирует ровно один bundle: `export const <tech>Bundle: TerritoryBundle = { ... }`.
3. `territory.id`, `module.territoryId`, `lesson.territoryId` совпадают с tech-id.
4. ID уникальны и имеют префикс технологии: `html-...`, `css-...`, `js-...`, `tw-...`, `vue-...`, `vtw-...`.
5. `lesson.moduleId` ссылается на существующий модуль этого же файла.
6. `lesson.skills` и `exercise.skills` ссылаются на skill id этого же файла (или общих навыков из других территорий — только если уверен, что они существуют).
7. Никаких заглушек. Каждый урок — полноценный материал: 6–10 секций, 2–4 вопроса квиза.
8. Не выдавать готовые решения практических задач. В теории допустимы короткие демонстрационные фрагменты.

## LessonSection

- `{ type: 'text', title?, body, beginnerBody? }` — основной текст. Поддерживается простой markdown: `**жирный**`, `` `код` ``, списки строками `- ...`, абзацы через `\n\n`. `beginnerBody` показывается только в режиме «Максимально подробно (с нуля)»: ещё более простое объяснение, аналогия или разбор с нуля.
- `{ type: 'code', title?, language, code, caption?, highlight? }` — пример кода. `highlight` — номера строк для визуального выделения.
- `{ type: 'tip' | 'warning' | 'note' | 'mistake', title?, body }` — важные блоки.
- `{ type: 'table', title?, head: string[], rows: string[][] }`.
- `{ type: 'demo', title, description?, html, css?, js? }` — живая интерактивная демонстрация (встраивается в iframe в песочнице), с переключателем просмотра кода.
- `{ type: 'compare', title?, language?, left: {title, body, code?}, right: {title, body, code?} }`.
- `{ type: 'steps', title?, items: {title, body}[] }`.
- `{ type: 'exercise', taskId }` — ссылка на упражнение из `exercises` этого файла.
- `{ type: 'walkthrough', title?, language, code, steps: { title?, lines: number[], body }[] }` — пошаговый разбор кода: `lines` это номера строк (1-based) в `code`, которые подсвечиваются на шаге.
- `{ type: 'playground', title?, language, html?, css?, js?, note? }` — живая песочница: пользователь меняет код и сразу видит результат. `language`: `html | css | js | vue | tailwind`.
- `{ type: 'trace', title?, code, language?, steps: { title?, lines, variables?, output?, note }[] }` — пошаговая трассировка выполнения: подсветка строки, таблица переменных, вывод.
- `{ type: 'task', title?, variant, prompt, code?, language?, options?, correct?, buggyLine?, items?, pairs?, blanks?, explanation }` — интерактивное задание:
  - `predict`: `options` + `correct` (индекс верного варианта);
  - `find-bug`: `code` + `buggyLine` (номер строки с ошибкой, 1-based);
  - `order`: `items` в правильном порядке (компонент перемешивает их сам);
  - `match`: `pairs: { left, right }[]`;
  - `fill`: `code` с маркерами-плейсхолдерами и `blanks: { placeholder, answer, options }[]`.

## QuizQuestion

```ts
{ id: 'html-quiz-1', question: '...', options: ['...', '...', '...'], correct: 1, explanation: '...' }
```

## Exercise (лаборатория)

```ts
{
  id: 'html-ex-1',
  title: '...',
  tech: 'html',
  difficulty: 1,
  summary: '...',
  brief: 'Описание задачи и контекста.',
  requirements: ['...', '...'],
  skills: ['html-structure-skill'],
  hints: ['лёгкий намёк', 'направление решения', 'объяснение концепции', 'подробный подход'],
  starter: { html: '...', css: '...', js: '...' },
  tests: [
    { id: 't1', description: 'Есть семантический header', check: { type: 'exists', selector: 'header', description: '...' } },
  ],
  xp: 60,
  relatedLessonId: 'html-document',
}
```

Поддерживаемые проверки:
- `exists` (selector)
- `count` (selector, min)
- `text` (selector, contains)
- `attribute` (selector, name, value?)
- `css-property` (selector, property, value) — значение сравнивается после нормализации
- `js-call` (functionName, args, expected) — пользователь должен определить глобальную функцию
- `no-console-errors`

CSS-проверки делай по вычисленным стилям элемента, не по тексту кода.

## Skill

```ts
{ id: 'html-structure-skill', name: 'Структура документа', tech: 'html', description: '...', dependsOn: [], relatedLessons: ['html-document'] }
```

## Территория

```ts
territory: {
  id: 'html', order: 1, title: 'HTML', subtitle: 'Структура веба',
  description: '...', lore: 'Атмосферное описание территории как части мира разработчика.',
  difficulty: 1, color: '#f59e0b', accent: '#fbbf24', icon: 'code',
}
```

Иконки: `code`, `palette`, `bolt`, `wind`, `layers`, `rocket`.

## Объём

- 2–4 модуля.
- 5–8 уроков суммарно.
- 2–4 упражнения.
- 8–14 навыков.
- Урок: 100–220 строк TS.
- Проверяй синтаксис: строки в одинарных кавычках или шаблонных литералах, внутренние обратные кавычки экранируй.

## Глубина объяснений (обязательно)

Каждый урок должен быть понятен человеку, который впервые открыл редактор кода.

- Объясняй термин до первого использования: «DOM (дерево элементов страницы, которое строит браузер)».
- Для ключевых тем добавляй: что это, зачем нужно, как работает, аналогию из жизни, разбор в коде, где применяется, типичные ошибки, что запомнить.
- Не копируй сухие определения из документации. Показывай причинно-следственные связи и промежуточные шаги рассуждения.
- Дополнительный текст должен приносить пользу: без воды и повторений.

## Два режима объяснения

Приложение поддерживает два режима, которые переключаются в настройках урока:

1. **Базовый (подробный)** — по умолчанию: весь `body` секций.
2. **Максимально подробный (с нуля)** — дополнительно показывает:
   - `beginnerBody` текст-секций;
   - автоматический словарь терминов, найденных в тексте (он строится по `src/data/glossary.ts`).

Поэтому:
- пиши `beginnerBody` для ключевых текстовых секций (минимум 2 на урок): это место для аналогии, разбора «с нуля» и объяснения очевидных для тебя, но не для новичка вещей;
- используй термины из словаря естественно, не выдумывая свои названия без расшифровки;
- не добавляй в `beginnerBody` новый материал, который должен быть в основном режиме: это углубление, а не замена.

## Интерактивность (обязательно)

В каждом уроке добавь хотя бы 1–2 интерактивные секции, если тема это позволяет:

- `walkthrough` для разбора нетривиального примера кода;
- `trace` для выполнения кода по шагам (переменные, вывод, строки);
- `task` для проверки понимания (predict/find-bug/order/match/fill);
- `playground` для свободного эксперимента.

Правила:
- В `walkthrough` и `trace` номера строк обязаны точно соответствовать `code` (посчитай строки).
- В `predict` индекс `correct` указывает на реально верный вариант.
- В `find-bug` `buggyLine` указывает на строку с настоящей ошибкой.
- В `match` пары должны быть однозначными, без двух подходящих ответов.
- Не превращай урок в набор заданий: интерактив помогает объяснению, а не заменяет его.

## Vue-песочница

В песочнице доступны `window.Vue` и `window.VueRouter`. Превью живёт в изолированном iframe с opaque origin, поэтому **History API там запрещён**: `createWebHashHistory()` и `createWebHistory()` падают с SecurityError.

В любом исполняемом коде (playground, trace, starter упражнений) используй:

```js
const router = VueRouter.createRouter({
  history: VueRouter.createMemoryHistory(),
  routes: [...],
})
```

И показывай текущий адрес на странице: `<p class="url">Адрес: {{ $route.fullPath }}</p>`. О реальных `createWebHashHistory`/`createWebHistory` рассказывай в теории, но не запускай их в песочнице.

В упражнениях также доступны проверки `click` (клик по элементу перед следующими проверками) и `hash` (для настоящего hash, не для memory history).
