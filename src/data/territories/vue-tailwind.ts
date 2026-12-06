import type { TerritoryBundle } from '@/types'

export const vueTailwindBundle: TerritoryBundle = {
  territory: {
    id: 'vue-tailwind',
    order: 6,
    title: 'Vue + Tailwind',
    subtitle: 'Профессиональная практика',
    description:
      'Совместная практика Vue 3 и Tailwind CSS на уровне продакшена: архитектура слоёв, состояние и права доступа, сложные формы и таблицы данных, тестирование, сборка и деплой.',
    lore:
      'Шестая территория и последний перевал перед финальным проектом. Вершина Мастерства встречает тех, кто уже знает Vue и Tailwind по отдельности: здесь ветер сдувает всё лишнее, оставляя архитектуру, дисциплину данных и инженерную зрелость. Говорят, с этой вершины видно весь мир разработки сразу, но подняться можно лишь собрав приложение, которое не страшно поддерживать через год.',
    difficulty: 5,
    color: '#a78bfa',
    accent: '#c4b5fd',
    icon: 'rocket',
  },
  modules: [
    {
      id: 'vtw-mod-architecture',
      territoryId: 'vue-tailwind',
      title: 'Архитектура приложения',
      summary: 'Проектирование, слои, API-клиент, состояние, права доступа и обработка ошибок.',
      level: 'advanced',
      skills: [
        'vtw-skill-project-design',
        'vtw-skill-layers',
        'vtw-skill-api-client',
        'vtw-skill-state',
        'vtw-skill-auth',
        'vtw-skill-errors',
        'vtw-skill-design-system',
        'vtw-skill-component-api',
      ],
    },
    {
      id: 'vtw-mod-data-interfaces',
      territoryId: 'vue-tailwind',
      title: 'Интерфейсы данных',
      summary: 'Сложные формы, валидация, таблицы, фильтры и честные состояния загрузки, пустоты и ошибки.',
      level: 'advanced',
      skills: ['vtw-skill-forms', 'vtw-skill-validation', 'vtw-skill-tables', 'vtw-skill-ux-states', 'vtw-skill-a11y'],
    },
    {
      id: 'vtw-mod-engineering',
      territoryId: 'vue-tailwind',
      title: 'Инженерная практика',
      summary: 'Тесты, рефакторинг, Git, сборка, деплой и жизнь с легаси-кодом.',
      level: 'advanced',
      skills: ['vtw-skill-testing', 'vtw-skill-refactoring', 'vtw-skill-git', 'vtw-skill-build-deploy', 'vtw-skill-performance'],
    },
  ],
  lessons: [
    {
      id: 'vtw-lesson-architecture-layers',
      moduleId: 'vtw-mod-architecture',
      territoryId: 'vue-tailwind',
      title: 'Архитектура и слои приложения',
      summary:
        'Как проектировать Vue-приложение так, чтобы компоненты не превращались в комбайны: структура проекта, границы слоёв, сервисы и единый API-клиент.',
      duration: 35,
      goals: [
        'Спроектировать структуру проекта под реальный рост',
        'Разделить UI, доменную логику и слой данных',
        'Вынести сетевые запросы в API-клиент и сервисы',
        'Понять правило направления зависимостей',
      ],
      sections: [
        {
          type: 'text',
          title: 'Архитектура начинается с границ',
          body: `Хорошая архитектура — это не количество папок, а **предсказуемые границы**. Каждый слой отвечает на свой вопрос и знает только то, что ему действительно нужно.

- **UI** знает, как показать данные и как отреагировать на пользователя.
- **Логика** знает правила предметной области.
- **Данные** знают, откуда взять и куда сохранить.

Если компонент сам ходит в сеть, сам валидирует бизнес-правила и сам хранит состояние, через месяц он станет местом, куда боятся заходить.`,
        },
        {
          type: 'steps',
          title: 'Четыре слоя',
          items: [
            {
              title: 'UI-слой',
              body: 'Компоненты и страницы: отображение, ввод, доступность. Здесь допустимы только локальные детали интерфейса вроде открытого дропдауна.',
            },
            {
              title: 'Доменный слой',
              body: 'Правила предметной области и типы: можно ли удалить проект, как считается скидка, какие поля обязательны. Без fetch, без DOM и без Vue.',
            },
            {
              title: 'Слой данных',
              body: 'Сервисы и репозитории: HTTP-клиент, кэш, маппинг ответа сервера в модель приложения.',
            },
            {
              title: 'Инфраструктура',
              body: 'Склейка всего: роутер, store, конфигурация окружения, обработчики ошибок, аналитика.',
            },
          ],
        },
        {
          type: 'code',
          title: 'Структура проекта',
          language: 'text',
          code: `src/
├─ app/            # точка входа, роутер, глобальные провайдеры
│  ├─ main.ts
│  └─ router.ts
├─ pages/          # маршруты: только композиция
│  └─ projects/
│     └─ ProjectsPage.vue
├─ features/       # пользовательские сценарии
│  └─ project-create/
│     ├─ ui/
│     ├─ model/
│     └─ api/
├─ entities/       # доменные модели
│  └─ project/
│     ├─ model/
│     └─ ui/
└─ shared/         # ui-kit, api, lib, config
   ├─ api/
   └─ ui/`,
          caption:
            'Папки отражают ответственность, а не типы файлов. Важнее правила импортов между ними.',
        },
        {
          type: 'compare',
          title: 'Толстый компонент против тонкого',
          left: {
            title: 'Всё в компоненте',
            body: 'Быстро написать, тяжело тестировать, невозможно переиспользовать.',
            code: `<script setup>
const projects = ref([])
const loading = ref(false)

async function load() {
  loading.value = true
  const res = await fetch('/api/projects')
  projects.value = await res.json()
  loading.value = false
}
</script>`,
          },
          right: {
            title: 'Тонкий компонент',
            body: 'Компонент занимается только отображением. Загрузка живёт в composable, сеть — в сервисе.',
            code: `<script setup>
const { projects, loading } = useProjects()
</script>`,
          },
        },
        {
          type: 'code',
          title: 'API-клиент как единая точка входа',
          language: 'ts',
          code: `// shared/api/http.ts
export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

export async function http<T>(url: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(\`\${import.meta.env.VITE_API_URL}\${url}\`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init.headers,
    },
  })

  if (!response.ok) {
    throw new HttpError(response.status, await response.text())
  }

  return response.json() as Promise<T>
}`,
          caption:
            'Один клиент = одно место, где добавляются заголовки, токен, обработка 401 и логирование.',
        },
        {
          type: 'code',
          title: 'Сервис поверх клиента',
          language: 'ts',
          code: `// features/project-create/api/createProject.ts
import { http } from '@/shared/api/http'
import type { Project, ProjectDraft } from '@/entities/project/model/types'

export function createProject(draft: ProjectDraft): Promise<Project> {
  return http<Project>('/projects', {
    method: 'POST',
    body: JSON.stringify(draft),
  })
}`,
        },
        {
          type: 'table',
          title: 'Где что хранить',
          head: ['Вопрос', 'Правильный слой'],
          rows: [
            ['Как выглядит карточка проекта?', 'UI: components'],
            ['Можно ли удалить проект в статусе archived?', 'Домен: entity/features model'],
            ['Как получить список проектов?', 'Данные: api-сервис'],
            ['Кто ещё имеет доступ к странице?', 'Инфраструктура: router guard и права'],
            ['Как показать ошибку 500?', 'UI + общий обработчик ошибок'],
          ],
        },
        {
          type: 'warning',
          title: 'Направление зависимостей',
          body: 'UI → логика → данные. Обратное недопустимо: сервис не должен импортировать компонент, а доменная модель не должна знать про Vue. Если для теста приходится поднимать весь store, значит граница проведена не там.',
        },
        {
          type: 'tip',
          title: 'Правило одного вопроса',
          body: 'Если при описании файла ты говоришь «и ...», это повод разделить его. Но не доводи до крайности: маленькая команда может позволить себе плоский проект, если договорилась о правилах.',
        },
        {
          type: 'text',
          title: 'Слои простыми словами',
          body: `Представь ресторан. Официант принимает заказ и приносит блюдо, повар решает, как его приготовить, а кладовая хранит продукты. Официант не бегает на ферму за картошкой, а повар не выходит в зал с меню.

В приложении роли те же:

- **UI** (официант) показывает данные и принимает действия пользователя.
- **Домен** (повар) знает правила: можно ли удалить проект, какая скидка положена, какие поля обязательны.
- **Данные** (кладовая) знают, где хранятся сведения и как их получить.
- **Инфраструктура** (менеджер зала) связывает всех: роутер, store, конфигурация, обработчики ошибок.

**Зачем это нужно.** Когда слои разделены, ошибку видно сразу: цифра на экране неверная — смотри UI; сервер вернул не то поле — смотри маппинг данных; правило считается неправильно — смотри домен. И тест правила можно написать без браузера.

**Как это работает.** Пользователь нажимает «Удалить» → компонент вызывает действие → действие проверяет правила и обращается к сервису → сервис делает HTTP-запрос → ответ превращается в модель → состояние обновляется → UI перерисовывается. Данные меняют форму на каждом шаге, но не перепрыгивают через слой.`,
        },
        {
          type: 'steps',
          title: 'Путь одного запроса через слои',
          items: [
            {
              title: '1. Действие в UI',
              body: 'Кнопка не знает ни URL, ни формата ответа. Она вызывает handleDelete(project) и показывает состояние загрузки.',
            },
            {
              title: '2. Действие и правило',
              body: 'Composable или store проверяет, что проект вообще можно удалить, и только потом идёт дальше. Здесь же решается, что показать при ошибке.',
            },
            {
              title: '3. Сервис',
              body: 'projectsApi.remove(id) знает адрес ресурса и тип ответа. Он не знает, какая кнопка это вызвала.',
            },
            {
              title: '4. API-клиент',
              body: 'http() добавляет базовый URL, заголовки, токен и превращает неуспешный ответ в понятную ошибку.',
            },
            {
              title: '5. Обновление состояния',
              body: 'После успеха список перечитывается или меняется локально. После ошибки состояние остаётся прежним, а пользователь получает сообщение.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Архитектура ради архитектуры',
          body: 'Слои нужны, чтобы уменьшать стоимость изменений, а не чтобы нарисовать красивое дерево папок. Если в проекте один экран, пять слоёв и три интерфейса для одного запроса, это лишняя сложность. Правило простое: усложняй, когда боль уже реальна и понятна, а не когда архитектура «должна выглядеть солидно».',
        },
        {
          type: 'walkthrough',
          title: 'Разбор API-клиента по строкам',
          language: 'ts',
          code: `export async function http<T>(url: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(\`\${import.meta.env.VITE_API_URL}\${url}\`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init.headers },
  })

  if (!response.ok) {
    throw new HttpError(response.status, await response.text())
  }

  return response.json() as Promise<T>
}`,
          steps: [
            {
              title: 'Обобщённая сигнатура',
              lines: [1],
              body: '`<T>` — тип результата, который задаёт вызывающий код. `init` по умолчанию пустой объект, поэтому клиент можно вызвать без настроек. Возвращается `Promise<T>`, а не `any`: сервис над клиентом уже знает, что ожидает.',
            },
            {
              title: 'Один адрес на весь проект',
              lines: [2],
              body: '`import.meta.env.VITE_API_URL` подставляет адрес окружения при сборке, а `url` остаётся относительным. Так один и тот же код работает на локальной машине, в staging и в продакшене.',
            },
            {
              title: 'Порядок spread-ов важен',
              lines: [3, 4, 5],
              body: 'Сначала `...init`, затем вычисленные заголовки: так конкретный вызов может переопределить `Content-Type` (например, для FormData его нужно убрать) или добавить свой заголовок. Если перевернуть порядок, настройки вызова молча потеряются.',
            },
            {
              title: 'fetch не бросает ошибку на 404',
              lines: [7, 8, 9],
              body: 'Это самая частая ловушка: `fetch` отклоняет промис только при сетевом сбое. Ответ 401 или 500 считается успешно полученным. Поэтому проверяем `response.ok` и сами бросаем `HttpError` со статусом и телом ответа.',
            },
            {
              title: 'Разбор успешного ответа',
              lines: [11, 12],
              body: '`response.json()` тоже возвращает промис, поэтому нужен `await`. Приведение `as Promise<T>` оставляет ответственность за форму данных на сервисе: клиент не знает, что именно вернул сервер.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Проверь понимание',
          variant: 'match',
          prompt: 'Сопоставь слой с его зоной ответственности.',
          pairs: [
            { left: 'UI-слой', right: 'Отображение, ввод и доступность' },
            { left: 'Доменный слой', right: 'Правила предметной области и типы' },
            { left: 'Слой данных', right: 'HTTP-клиент, кэш и маппинг ответов' },
            { left: 'Инфраструктура', right: 'Роутер, store, конфигурация и обработчики ошибок' },
          ],
          explanation:
            'UI показывает и собирает ввод, домен знает правила, данные общаются с внешним миром, инфраструктура связывает всё вместе. Если пара «не помещается» в один слой, скорее всего, ты нашёл проблему в архитектуре.',
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-architecture-1',
          question: 'Что доменное правило должно знать о Vue?',
          options: ['Всё о реактивности', 'Ничего: домен не зависит от фреймворка', 'Только про роутер', 'Только про компоненты'],
          correct: 1,
          explanation: 'Доменный слой описывает правила предметной области и не должен зависеть от UI-фреймворка.',
        },
        {
          id: 'vtw-quiz-architecture-2',
          question: 'Где место HTTP-запросу?',
          options: ['В шаблоне компонента', 'В сервисе слоя данных', 'В CSS-классах', 'В router'],
          correct: 1,
          explanation: 'Сетевые запросы живут в сервисах/репозиториях, а компонент получает уже готовые данные.',
        },
        {
          id: 'vtw-quiz-architecture-3',
          question: 'В какую сторону направлены зависимости между слоями?',
          options: ['данные → UI → логика', 'UI → логика → данные', 'В любую сторону', 'Только UI → данные'],
          correct: 1,
          explanation: 'UI зависит от логики, логика — от данных. Обратные импорты разрушают границы.',
        },
      ],
      skills: ['vtw-skill-project-design', 'vtw-skill-layers', 'vtw-skill-api-client'],
      prerequisites: [],
      xp: 70,
    },
    {
      id: 'vtw-lesson-design-system',
      moduleId: 'vtw-mod-architecture',
      territoryId: 'vue-tailwind',
      title: 'Дизайн-система на Vue + Tailwind',
      summary:
        'Токены вместо случайных цветов, варианты компонентов вместо дублирования классов, слоты вместо копий разметки и документация, без которой система не живёт.',
      duration: 45,
      goals: [
        'Понять, зачем проекту дизайн-система',
        'Задать токены дизайна поверх Tailwind',
        'Проектировать API компонента через variant и size',
        'Собирать классы без конфликтов',
        'Использовать слоты для гибкости',
        'Документировать компоненты и их состояния',
      ],
      sections: [
        {
          type: 'text',
          title: 'Дизайн-система — это словарь и грамматика интерфейса',
          body: `Дизайн-система (design system) — договорённости о том, как выглядит и ведёт себя интерфейс: цвета, отступы, типографика, компоненты и правила их использования. Это не просто папка с компонентами, а общий язык команды.

Представь конструктор LEGO. Детали разных наборов совместимы, потому что у них один стандарт крепления. Дизайн-система делает то же для интерфейса: кнопка из набора «формы» и кнопка из набора «таблицы» выглядят и ведут себя одинаково, потому что собраны из одних деталей.

**Зачем это нужно.** Без системы каждый экран придумывает свои отступы и свой красный. Через полгода интерфейс похож на лоскутное одеяло, а правка «сделать кнопки чуть выше» превращается в тридцать файлов. С системой изменение происходит в одном месте.

**Из чего она состоит:**
- **Токены** (tokens) — именованные значения: цвет, отступ, радиус, тень, шрифт.
- **Примитивы** (primitives) — кнопка, поле, бейдж.
- **Паттерны** (patterns) — как из примитивов собрать форму или пустое состояние.
- **Правила и документация** — когда что использовать и почему.`,
        },
        {
          type: 'code',
          title: 'Токены поверх Tailwind',
          language: 'ts',
          code: `// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          500: '#8b5cf6',
          600: '#7c3aed',
          900: '#4c1d95',
        },
        surface: '#0f172a',
      },
      borderRadius: {
        card: '0.875rem',
      },
      boxShadow: {
        panel: '0 10px 30px -12px rgb(15 23 42 / 0.35)',
      },
    },
  },
} satisfies Config`,
          caption:
            'В Tailwind v4 токены описывают через @theme прямо в CSS. Идея та же: имена вместо магических значений.',
        },
        {
          type: 'text',
          title: 'Варианты вместо копий',
          body: `У компонента есть **варианты** (variant) и **размеры** (size) — это часть его публичного API, такого же, как props.

- \`variant="primary"\` — главное действие на экране: «Сохранить», «Создать».
- \`variant="ghost"\` — второстепенное: «Отмена», иконка в тулбаре.
- \`variant="danger"\` — необратимое: «Удалить».

Вместо трёх разных кнопок с разной разметкой делают одну, которая принимает вариант. Это не «экономия файлов»: одинаковая высота, радиус и поведение достаются бесплатно, а исправление доступности применяется ко всем кнопкам сразу.

**Правило дизайна API:** вариантов должно быть мало, и они должны отвечать на вопрос «какая роль у действия», а не «какой цвет мне нравится». Если появился \`variant="purple-with-shadow"\`, скорее всего, это не вариант, а одноразовое оформление.`,
        },
        {
          type: 'code',
          title: 'BaseButton с вариантами',
          language: 'vue',
          code: `<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>(), { variant: 'primary', size: 'md', disabled: false })

const variants = {
  primary: 'bg-violet-600 text-white hover:bg-violet-500',
  ghost: 'text-slate-200 hover:bg-slate-800',
  danger: 'bg-rose-600 text-white hover:bg-rose-500',
}

const sizes = {
  sm: 'h-8 px-2 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

const classes = computed(() => [
  'inline-flex items-center justify-center rounded-lg font-medium',
  variants[props.variant],
  sizes[props.size],
])
</script>

<template>
  <button :class="classes" :disabled="disabled">
    <slot />
  </button>
</template>`,
          caption: 'variant и size независимы: любая комбинация должна выглядеть осмысленно.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор BaseButton по строкам',
          language: 'vue',
          code: `<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>(), { variant: 'primary', size: 'md', disabled: false })

const variants = {
  primary: 'bg-violet-600 text-white hover:bg-violet-500',
  ghost: 'text-slate-200 hover:bg-slate-800',
  danger: 'bg-rose-600 text-white hover:bg-rose-500',
}

const sizes = {
  sm: 'h-8 px-2 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

const classes = computed(() => [
  'inline-flex items-center justify-center rounded-lg font-medium',
  variants[props.variant],
  sizes[props.size],
])
</script>

<template>
  <button :class="classes" :disabled="disabled">
    <slot />
  </button>
</template>`,
          steps: [
            {
              title: 'Публичный API',
              lines: [4, 5, 6, 7, 8],
              body: 'Props описывают контракт: какие варианты и размеры существуют и что будет по умолчанию. `withDefaults` заполняет необязательные значения, поэтому `variant` всегда строка, а не `undefined`.',
            },
            {
              title: 'Словарь вариантов',
              lines: [10, 11, 12, 13, 14],
              body: 'Каждый вариант — набор утилит Tailwind. Это единственное место, где меняется внешний вид primary-кнопки. Обрати внимание: здесь нет размеров, они не должны дублироваться в каждом варианте.',
            },
            {
              title: 'Словарь размеров',
              lines: [16, 17, 18, 19, 20],
              body: 'Размеры живут отдельно: высота, горизонтальный отступ, размер текста. Комбинация `variant="danger"` и `size="lg"` собирается из двух независимых словарей.',
            },
            {
              title: 'Композиция классов',
              lines: [22, 23, 24, 25, 26],
              body: '`computed` собирает массив: общая база, затем вариант, затем размер. Массив автоматически превращается в строку через пробел. Пока это простая склейка, но именно здесь позже появится `cn()` для разрешения конфликтов.',
            },
            {
              title: 'Корень и слот',
              lines: [30, 31, 32],
              body: 'Кнопка получает классы и `disabled`. `<slot />` вставляет то, что передал родитель: текст, иконку или их комбинацию. Компонент не знает, какая это кнопка, поэтому его можно использовать везде.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Почему class="px-2 px-4" не работает как ожидается',
          body: `В атрибуте class оба класса живут одновременно, и **порядок в атрибуте ничего не решает**. Браузер применяет CSS-правила по их собственному порядку в таблице стилей и по специфичности. \`px-4\` может победить \`px-2\`, даже если \`px-2\` написано позже.

Это особенно опасно, когда родитель передаёт \`class="px-6"\` в компонент, а внутри уже есть \`px-4\`: оба класса окажутся на кнопке, и что победит — зависит от порядка утилит в собранном CSS, а не от твоих намерений.`,
        },
        {
          type: 'code',
          title: 'Склейка классов без конфликтов',
          language: 'ts',
          code: `import { twMerge } from 'tailwind-merge'

export function cn(...inputs: Array<string | false | null | undefined>) {
  return twMerge(inputs.filter(Boolean).join(' '))
}

// cn('px-4 py-2 text-sm', 'px-2')
// → 'py-2 text-sm px-2'
// tailwind-merge знает, что px-* конфликтуют, и оставляет последний`,
          caption:
            'class-variance-authority (cva) строит варианты поверх той же идеи. Можно обойтись и объектом-словарём, как в BaseButton.',
        },
        {
          type: 'code',
          title: 'Слоты делают компонент гибким',
          language: 'vue',
          code: `<template>
  <button class="inline-flex items-center gap-2 rounded-lg px-4 py-2">
    <slot name="icon" />
    <slot>Действие</slot>
  </button>
</template>

<!-- Использование: иконка слева, текст свой -->
<BaseButton variant="ghost">
  <template #icon>
    <PlusIcon class="h-4 w-4" aria-hidden="true" />
  </template>
  Создать проект
</BaseButton>`,
          caption: 'Содержимое слота по умолчанию показывается, если родитель ничего не передал.',
        },
        {
          type: 'text',
          title: 'Состояния и документация',
          body: `У кнопки есть не только цвет, но и состояния: **default, hover, focus-visible, active, disabled, loading**. Дизайн-система описывает каждое, иначе компонент «работает», но пользователь не понимает, что происходит.

- \`focus-visible:ring-2\` — фокус виден при навигации с клавиатуры. Это не значит, что фокус можно убрать совсем.
- \`disabled\` убирает кнопку из Tab-порядка. Если нужно объяснить, почему действие недоступно, оставь кнопку доступной и покажи ошибку после нажатия либо используй \`aria-disabled="true"\` и обработай клик.
- \`loading\` сопровождается \`aria-busy="true"\` и текстом, а не только крутящимся спиннером.
- Контраст текста и фона проверяется для каждого варианта, а не только для основного.

**Документация** компонента отвечает на четыре вопроса: как выглядит, какие props принимает, когда использовать и когда не использовать. Хороший формат: таблица props, живые примеры всех вариантов и состояний, do/don't. Storybook, Histoire или собственная страница-песочница подойдут; главное, чтобы примеры обновлялись вместе с компонентом.`,
        },
        {
          type: 'task',
          title: 'Проверь понимание',
          variant: 'predict',
          prompt: 'Что увидит пользователь, если в компоненте собрать классы как ["px-4", "px-2"]?',
          options: [
            'Отступ 2, потому что строка идёт позже в массиве',
            'Оба класса окажутся в атрибуте, а победит тот, чьё CSS-правило сильнее или позже в таблице стилей',
            'Vue выбросит ошибку',
            'Браузер сложит отступы: 6',
          ],
          correct: 1,
          explanation:
            'Конкатенация строк не разрешает конфликты. Оба класса попадут в class, а итог решит CSS. Для предсказуемого результата нужен tailwind-merge (или cn()).',
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй: варианты и размеры',
          language: 'vue',
          html: `<div id="app"></div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.stack { display: grid; gap: 12px; justify-items: start; }
.btn { display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; font-weight: 500; cursor: pointer; }
.btn--primary { background: #7c3aed; color: white; }
.btn--ghost { background: transparent; color: #334155; box-shadow: inset 0 0 0 1px #cbd5e1; }
.btn--sm { height: 32px; padding: 0 8px; font-size: 13px; }
.btn--md { height: 40px; padding: 0 16px; font-size: 14px; }
.btn--lg { height: 48px; padding: 0 24px; font-size: 16px; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn:focus-visible { outline: 2px solid #7c3aed; outline-offset: 2px; }`,
          js: `const { createApp } = Vue

const BaseButton = {
  props: {
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    disabled: Boolean,
  },
  template: \`
    <button
      :class="['btn', 'btn--' + variant, 'btn--' + size]"
      :disabled="disabled"
    >
      <slot />
    </button>
  \`,
}

const app = createApp({
  components: { BaseButton },
  data: () => ({ size: 'md' }),
  template: \`
    <div class="stack">
      <BaseButton>Основная</BaseButton>
      <BaseButton variant="ghost" size="sm">Второстепенная</BaseButton>
      <BaseButton variant="ghost" :disabled="true">Недоступная</BaseButton>
      <label>
        Размер:
        <select v-model="size">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </label>
      <BaseButton :size="size">Размер из выбора</BaseButton>
    </div>
  \`,
})

app.mount('#app')`,
          note: 'В реальном проекте btn--primary были бы утилитами Tailwind. Здесь стили заданы вручную, чтобы песочница выглядела одинаково без сборки Tailwind.',
        },
        {
          type: 'steps',
          title: 'Как масштабировать без боли',
          items: [
            {
              title: 'Начни с токенов и трёх компонентов',
              body: 'Кнопка, поле и бейдж закрывают большую часть интерфейса. Не рисуй сразу двести компонентов.',
            },
            {
              title: 'Договорись о правилах',
              body: 'Когда primary, когда danger; где живут компоненты; кто владеет изменениями. Система без правил превращается в ещё одну свалку.',
            },
            {
              title: 'Документируй по мере роста',
              body: 'Каждый новый вариант сопровождается примером и причиной появления. Если причину сложно сформулировать, вариант, скорее всего, не нужен.',
            },
            {
              title: 'Версионируй',
              body: 'Пакет ui в монорепозитории или отдельная библиотека с changelog. Ломающее изменение API должно быть видно до обновления.',
            },
            {
              title: 'Мерь принятие',
              body: 'Система живёт, если её используют: сколько экранов на компоненте и сколько локальных «почти таких же кнопок» осталось. Иначе это просто красивая папка.',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-design-1',
          question: 'Где должна храниться информация о фирменном цвете?',
          options: ['В каждом компоненте отдельно', 'В токенах темы', 'В inline-style', 'В имени файла'],
          correct: 1,
          explanation:
            'Токены дают одно имя для одного значения. Изменение темы происходит в одном месте, а не в тридцати компонентах.',
        },
        {
          id: 'vtw-quiz-design-2',
          question: 'Что делает tailwind-merge?',
          options: [
            'Удаляет неиспользуемый CSS',
            'Разрешает конфликтующие утилиты, оставляя последнюю',
            'Собирает проект',
            'Проверяет типы',
          ],
          correct: 1,
          explanation:
            'twMerge понимает, что px-2 и px-4 конфликтуют, и оставляет последнее значение, а не полагается на порядок в атрибуте class.',
        },
        {
          id: 'vtw-quiz-design-3',
          question: 'Когда слот лучше prop?',
          options: [
            'Когда нужно передать произвольную разметку',
            'Когда нужен цвет',
            'Когда нужен size',
            'Никогда',
          ],
          correct: 0,
          explanation:
            'Слот оставляет родителю свободу передать что угодно: текст, иконку, ссылку. Prop хорош для данных, слот — для содержимого.',
        },
      ],
      skills: ['vtw-skill-design-system', 'vtw-skill-component-api'],
      prerequisites: ['vtw-lesson-architecture-layers'],
      xp: 80,
    },
    {
      id: 'vtw-lesson-state-auth-errors',
      moduleId: 'vtw-mod-architecture',
      territoryId: 'vue-tailwind',
      title: 'Состояние, авторизация и ошибки',
      summary:
        'Четыре вида состояния, Pinia по назначению, проверка прав на всех уровнях и обработка ошибок, после которой пользователь понимает, что делать.',
      duration: 40,
      goals: [
        'Различать серверное, глобальное, URL- и локальное состояние',
        'Хранить сессию и права без «магических флагов»',
        'Строить защиту маршрутов и интерфейса поверх проверок API',
        'Нормализовать ошибки в один предсказуемый тип',
      ],
      sections: [
        {
          type: 'text',
          title: 'Четыре вида состояния',
          body: `Самый частый источник хаоса во Vue-приложении — попытка хранить всё в одном месте. Состояние бывает разным:

- **Серверное**: данные, которые пришли из API (список проектов, профиль).
- **Клиентское глобальное**: тема, уведомления, текущий пользователь.
- **URL-состояние**: страница, фильтры, вкладка — то, что можно отправить ссылкой.
- **Локальное**: открыт ли дропдаун, текст в поле, наведён ли курсор.

Каждому виду — свой инструмент: Pinia для глобального, \`ref\` для локального, router для URL, а серверные данные кэшируются осознанно.`,
        },
        {
          type: 'compare',
          title: 'Один store на всё против распределения',
          left: {
            title: 'Store на всё',
            body: 'Любое изменение тянет за собой всё приложение, а тесты требуют полного store.',
            code: `// store/app.ts
export const useAppStore = defineStore('app', {
  state: () => ({
    projects: [],
    filters: {},
    user: null,
    sidebarOpen: false,
    modal: null,
    theme: 'dark',
  }),
})`,
          },
          right: {
            title: 'По назначению',
            body: 'Pinia хранит сессию и общие справочники; фильтры живут в URL; дропдаун — локально.',
            code: `const filters = useRouteQuery()   // URL
const user = useSessionStore()    // Pinia
const isOpen = ref(false)         // локально`,
          },
        },
        {
          type: 'code',
          title: 'Store сессии',
          language: 'ts',
          code: `// entities/session/model/session.ts
export const useSessionStore = defineStore('session', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isAuthenticated = computed(() => Boolean(user.value && token.value))
  const can = (permission: Permission) =>
    user.value?.permissions.includes(permission) ?? false

  async function login(credentials: Credentials) {
    const session = await authApi.login(credentials)
    user.value = session.user
    token.value = session.token
  }

  function logout() {
    user.value = null
    token.value = null
  }

  return { user, token, isAuthenticated, can, login, logout }
})`,
        },
        {
          type: 'code',
          title: 'Guard маршрута и проверка права',
          language: 'ts',
          code: `// app/router.ts
router.beforeEach(async (to) => {
  const session = useSessionStore()

  if (!session.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.permission && !session.can(to.meta.permission)) {
    return { name: 'forbidden' }
  }
})`,
        },
        {
          type: 'table',
          title: 'Кто проверяет права',
          head: ['Уровень', 'Что делает', 'Чего недостаточно'],
          rows: [
            ['UI', 'Скрывает кнопки и маршруты', 'Можно обойти через devtools'],
            ['Router', 'Не пускает на страницу', 'Обходится прямым запросом'],
            ['API', 'Отклоняет операцию по токену', 'Единственный настоящий барьер'],
            ['Store', 'Даёт удобный интерфейс can()', 'Не безопасность'],
          ],
        },
        {
          type: 'mistake',
          title: 'Типичные ошибки авторизации',
          body: `- Хранить \`isAdmin\` в localStorage и верить ему.
- Прятать кнопку вместо проверки права на сервере.
- Смешивать проверку сессии и загрузку профиля в один запрос без обработки ошибок.
- Оставлять токен в URL или в логах.
- Делать 401 «тихой» ошибкой: пользователь должен быть перенаправлен на вход.`,
        },
        {
          type: 'steps',
          title: 'Обработка ошибок по уровням',
          items: [
            {
              title: 'Нормализация',
              body: 'Свести все ошибки к одному типу: network, http, validation, unknown.',
            },
            {
              title: 'Локально',
              body: 'Форма показывает ошибки конкретных полей рядом с ними.',
            },
            {
              title: 'Глобально',
              body: 'Перехватчик ловит 401/403/500 и решает: разлогинить, показать тост или страницу ошибки.',
            },
            {
              title: 'Пользователю',
              body: 'Понятный текст и действие. Не stack trace и не «Error 500».',
            },
            {
              title: 'Разработчику',
              body: 'Лог с контекстом запроса и корреляционным id, чтобы инцидент можно было найти.',
            },
          ],
        },
        {
          type: 'code',
          title: 'Нормализация ошибок',
          language: 'ts',
          code: `export type AppError =
  | { kind: 'validation'; fields: Record<string, string> }
  | { kind: 'auth'; message: string }
  | { kind: 'network'; message: string }
  | { kind: 'unknown'; message: string }

export function toAppError(error: unknown): AppError {
  if (error instanceof HttpError) {
    if (error.status === 422) {
      return { kind: 'validation', fields: parseFields(error.message) }
    }
    if (error.status === 401 || error.status === 403) {
      return { kind: 'auth', message: 'Нужно войти заново' }
    }
  }
  if (error instanceof TypeError) {
    return { kind: 'network', message: 'Нет соединения с сервером' }
  }
  return { kind: 'unknown', message: 'Что-то пошло не так' }
}`,
        },
        {
          type: 'demo',
          title: 'Демонстрация: проверка права без Vue',
          description:
            'Чистый HTML и JavaScript: кнопка удаления доступна только роли с правом project:delete. Так выглядит идея проверки права в изоляции от фреймворка.',
          html: `<div class="panel">
  <label for="role">Роль</label>
  <select id="role">
    <option value="editor">Редактор</option>
    <option value="admin">Администратор</option>
  </select>
  <button id="delete" type="button">Удалить проект</button>
  <p id="message"></p>
</div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.panel { max-width: 320px; padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; }
select, button { margin-top: 8px; padding: 6px 10px; }
button:disabled { opacity: 0.5; cursor: not-allowed; }
#message { font-size: 14px; color: #475569; }`,
          js: `const permissions = {
  editor: ['project:update'],
  admin: ['project:update', 'project:delete'],
}

const select = document.querySelector('#role')
const button = document.querySelector('#delete')
const message = document.querySelector('#message')

function render() {
  const allowed = permissions[select.value].includes('project:delete')
  button.disabled = !allowed
  message.textContent = allowed
    ? 'Право project:delete есть'
    : 'Нет права project:delete'
}

select.addEventListener('change', render)
button.addEventListener('click', () => {
  message.textContent = 'Проект удалён (демо)'
})
render()`,
        },
        {
          type: 'text',
          title: 'Аутентификация и авторизация: кто ты и что тебе можно',
          body: `Два слова звучат похоже, но отвечают на разные вопросы.

- **Аутентификация** (authentication) — «кто ты?». Проверка логина и пароля, вход по токену, срок жизни сессии.
- **Авторизация** (authorization) — «что тебе разрешено?». Права: читать проект, удалять участников, публиковать.

Аналогия: аутентификация — это паспорт на входе в здание. Авторизация — пропуск, который определяет, на какие этажи и двери ты можешь зайти. Паспорт есть у всех сотрудников, но не у всех есть доступ в серверную.

**Как это работает обычно.** Пользователь отправляет логин и пароль → сервер проверяет и выдаёт токен или ставит httpOnly cookie → браузер прикладывает их к следующим запросам → сервер по ним узнаёт пользователя и проверяет права на каждую операцию. Клиент может хранить удобный снимок прав, чтобы скрывать кнопки, но решает всегда сервер.

**Что запомнить.** Скрытая кнопка — это вежливость, а не защита. Любой запрос можно отправить руками мимо интерфейса.`,
        },
        {
          type: 'warning',
          title: 'Где хранить токен',
          body: `\`localStorage\` удобно читать из кода, но любой XSS-скрипт на странице тоже его прочитает. httpOnly cookie браузер не отдаёт JavaScript, но требует настроек CORS и защиты от CSRF. Выбор зависит от угроз:

- не храни токены в URL и в логах;
- для чувствительных сессий предпочитай httpOnly cookie;
- если используешь \`localStorage\`, помни о риске XSS и защищай вывод;
- всегда имей быстрый logout и истечение сессии.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор guard-а по строкам',
          language: 'ts',
          code: `router.beforeEach(async (to) => {
  const session = useSessionStore()

  if (!session.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.permission && !session.can(to.meta.permission)) {
    return { name: 'forbidden' }
  }
})`,
          steps: [
            {
              title: 'Перехват навигации',
              lines: [1],
              body: '`beforeEach` вызывается перед каждым переходом. Если вернуть объект маршрута, роутер пойдёт туда вместо запрошенной страницы. Если вернуть `undefined`, переход продолжится. `async` нужен на случай, когда перед проверкой придётся восстановить сессию запросом.',
            },
            {
              title: 'Store внутри guard-а',
              lines: [2],
              body: '`useSessionStore()` вызывается внутри функции, а не на верхнем уровне модуля: Pinia должна быть уже установлена в приложение. Иначе получишь ошибку «no active Pinia» при старте.',
            },
            {
              title: 'Нет сессии — на вход',
              lines: [4, 5, 6],
              body: 'Проверяем не «есть ли токен в localStorage», а состояние store. В `redirect` кладём `to.fullPath`: после входа пользователь вернётся туда, куда шёл, а не на главную.',
            },
            {
              title: 'Сессия есть, права нет',
              lines: [8, 9, 10],
              body: '`to.meta.permission` описывает требуемое право у маршрута, `session.can()` отвечает, есть ли оно. На 403 не разлогиниваем: пользователь вошёл, просто ему сюда нельзя. Поэтому отдельная страница «Доступ запрещён».',
            },
          ],
        },
        {
          type: 'task',
          title: 'Проверь понимание',
          variant: 'match',
          prompt: 'Сопоставь тип ошибки с правильной реакцией интерфейса.',
          pairs: [
            { left: 'validation (422)', right: 'Показать ошибки у конкретных полей' },
            { left: 'auth (401)', right: 'Сбросить сессию и отправить на вход' },
            { left: 'auth (403)', right: 'Показать «Доступ запрещён», не разлогинивая' },
            { left: 'network', right: 'Предложить повторить и проверить соединение' },
            { left: 'unknown (500)', right: 'Общее сообщение и лог с контекстом для разработчика' },
          ],
          explanation:
            '401 значит «сессия недействительна» — её сбрасывают. 403 значит «сессия валидна, но прав нет» — разлогин только запутает. 422 приходит с описанием полей, сеть и 500 не виноваты в данных пользователя.',
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-state-1',
          question: 'Где хранить фильтры списка, чтобы ссылкой можно было поделиться?',
          options: ['В localStorage', 'В URL (router query)', 'В локальном ref компонента', 'В CSS'],
          correct: 1,
          explanation: 'URL-состояние переживает перезагрузку и передаётся ссылкой. Локальный ref потеряется.',
        },
        {
          id: 'vtw-quiz-state-2',
          question: 'Что является настоящей проверкой прав?',
          options: ['Скрытая кнопка', 'Router guard', 'Проверка на API', 'Флаг в localStorage'],
          correct: 2,
          explanation: 'UI и router лишь улучшают опыт. Реальную защиту даёт сервер.',
        },
        {
          id: 'vtw-quiz-state-3',
          question: 'Что разумно сделать при ответе 401?',
          options: [
            'Показать stack trace',
            'Сбросить сессию и перенаправить на вход',
            'Проигнорировать',
            'Повторить запрос бесконечно',
          ],
          correct: 1,
          explanation: '401 означает, что сессия недействительна. Её нужно сбросить и отправить пользователя на вход.',
        },
      ],
      skills: ['vtw-skill-state', 'vtw-skill-auth', 'vtw-skill-errors'],
      prerequisites: ['vtw-lesson-architecture-layers'],
      xp: 70,
    },
    {
      id: 'vtw-lesson-forms-validation',
      moduleId: 'vtw-mod-data-interfaces',
      territoryId: 'vue-tailwind',
      title: 'Сложные формы и валидация',
      summary:
        'Форма как конечный автомат: уровни валидации, ошибки после касания, серверные ошибки, загрузка файлов и понятная обратная связь.',
      duration: 45,
      goals: [
        'Управлять состояниями формы: touched, dirty, submitting, server errors',
        'Выбрать между computed-валидацией и схемой',
        'Корректно загружать файлы через FormData',
        'Не терять данные пользователя при ошибках',
      ],
      sections: [
        {
          type: 'text',
          title: 'Форма — это конечный автомат',
          body: `У сложной формы есть состояния: **idle → editing → validating → submitting → success | error**. Если рисовать ошибки «когда получится», пользователь увидит их слишком рано или слишком поздно.

Договорись о правилах заранее:

- ошибка поля показывается после \`blur\` или попытки отправки;
- кнопка блокируется только на время запроса, а не вместо сообщений;
- серверные ошибки привязываются к конкретным полям;
- введённые данные не теряются при ошибке.`,
        },
        {
          type: 'steps',
          title: 'Три уровня валидации',
          items: [
            {
              title: 'Нативная',
              body: 'required, type, minlength. Бесплатно и доступно, но ограничено и по-разному выглядит в браузерах.',
            },
            {
              title: 'Клиентская',
              body: 'computed или схема: мгновенная обратная связь и подсказки до отправки.',
            },
            {
              title: 'Серверная',
              body: 'Источник истины. Клиентскую проверку можно обойти, поэтому API проверяет всё заново.',
            },
          ],
        },
        {
          type: 'code',
          title: 'Форма с ошибками после касания',
          language: 'vue',
          code: `<script setup lang="ts">
const form = reactive({ name: '', email: '', budget: 0 })
const touched = reactive<Record<string, boolean>>({})
const submitting = ref(false)
const serverErrors = ref<Record<string, string>>({})

const errors = computed(() => {
  const result: Record<string, string> = {}
  if (form.name.trim().length < 3) result.name = 'Минимум 3 символа'
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(form.email)) result.email = 'Некорректный email'
  if (form.budget < 0) result.budget = 'Бюджет не может быть отрицательным'
  return { ...result, ...serverErrors.value }
})

function show(field: string) {
  return touched[field] && errors.value[field]
}
</script>

<template>
  <form @submit.prevent="submit">
    <input v-model="form.name" @blur="touched.name = true" />
    <p v-if="show('name')" class="text-rose-500">{{ errors.name }}</p>

    <input v-model="form.email" type="email" @blur="touched.email = true" />
    <p v-if="show('email')" class="text-rose-500">{{ errors.email }}</p>

    <button type="submit" :disabled="submitting">Сохранить</button>
  </form>
</template>`,
          caption: 'touched защищает от красной формы при первом открытии.',
        },
        {
          type: 'compare',
          title: 'Computed против схемы',
          left: {
            title: 'Ручной computed',
            body: 'Хорошо для маленькой формы, но правила расползаются по компоненту и их трудно переиспользовать.',
            code: `const errors = computed(() => {
  const result = {}
  if (form.name.length < 3) result.name = 'Минимум 3'
  if (!isEmail(form.email)) result.email = 'Email?'
  return result
})`,
          },
          right: {
            title: 'Схема (Zod, Valibot)',
            body: 'Данные описываются декларативно. Схему можно переиспользовать в тестах и на сервере.',
            code: `const ProjectSchema = z.object({
  name: z.string().trim().min(3, 'Минимум 3 символа'),
  email: z.string().email('Некорректный email'),
  budget: z.number().nonnegative('Бюджет < 0'),
})`,
          },
        },
        {
          type: 'table',
          title: 'Поле и его ловушки',
          head: ['Поле', 'Ловушка', 'Решение'],
          rows: [
            ['Число', 'v-model отдаёт строку', 'v-model.number и проверка на NaN'],
            ['Файл', 'Нельзя отправить JSON', 'FormData и multipart/form-data'],
            ['Select', 'Пустая строка вместо null', 'Явный disabled placeholder'],
            ['Дата', 'Часовой пояс', 'Хранить ISO, показывать локально'],
            ['Группа чекбоксов', 'Массив мутируется на месте', 'Новый массив в setter'],
          ],
        },
        {
          type: 'warning',
          title: 'Не блокируй кнопку молча',
          body: 'Если кнопка `disabled` без объяснения, пользователь не понимает, что исправить. Покажи, каких условий не хватает, или оставь кнопку активной и покажи ошибки после нажатия. Блокировка уместна на время отправки, а не как замена сообщениям.',
        },
        {
          type: 'code',
          title: 'Загрузка файла',
          language: 'ts',
          code: `async function upload(file: File) {
  const data = new FormData()
  data.append('file', file)

  await http('/files', {
    method: 'POST',
    body: data,
    // Content-Type не задаём: браузер добавит boundary
  })
}`,
          caption: 'Для прогресса нужен XMLHttpRequest или библиотека: fetch не умеет upload progress.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: валидация по blur',
          description:
            'Чистые HTML, CSS и JavaScript: ошибки появляются после ухода из поля, а не при каждом нажатии клавиши.',
          html: `<form id="signup" novalidate>
  <label for="email">Email</label>
  <input id="email" type="email" placeholder="you@example.com" />
  <p class="error" id="email-error"></p>

  <label for="password">Пароль</label>
  <input id="password" type="password" />
  <p class="error" id="password-error"></p>

  <button type="submit">Зарегистрироваться</button>
  <p class="success" id="success"></p>
</form>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
label { display: block; margin-top: 12px; font-weight: 600; }
input { display: block; width: 260px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }
.error { color: #e11d48; font-size: 13px; min-height: 18px; margin: 4px 0; }
.success { color: #059669; font-weight: 600; }
button { margin-top: 8px; padding: 8px 14px; }`,
          js: `const form = document.querySelector('#signup')
const email = document.querySelector('#email')
const password = document.querySelector('#password')
const emailError = document.querySelector('#email-error')
const passwordError = document.querySelector('#password-error')
const success = document.querySelector('#success')

function validate() {
  let valid = true

  if (!email.value.includes('@') || !email.value.includes('.')) {
    emailError.textContent = 'Похоже, это не email'
    valid = false
  } else {
    emailError.textContent = ''
  }

  if (password.value.length < 8) {
    passwordError.textContent = 'Минимум 8 символов'
    valid = false
  } else {
    passwordError.textContent = ''
  }

  return valid
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  success.textContent = validate() ? 'Форма валидна' : ''
})

email.addEventListener('blur', validate)
password.addEventListener('blur', validate)`,
        },
        {
          type: 'text',
          title: 'Форма для новичка: что происходит на самом деле',
          body: `Форма кажется простой: поля и кнопка. Но под ней живёт маленькая машина состояний.

- **Значения** — то, что ввёл пользователь. \`v-model\` связывает поле и переменную в обе стороны: изменился ввод → изменилась переменная, изменилась переменная → обновилось поле.
- **Ошибки** — вычисленные сообщения: какие поля не проходят правила.
- **Касание** (\`touched\`) — заходил ли пользователь в поле. Пока не заходил, ругать его рано.
- **Отправка** (\`submitting\`) — идёт ли запрос. В это время кнопку можно заблокировать.
- **Серверные ошибки** — то, что API вернул после проверки: их нужно привязать к полям, а не показать одним «Что-то не так».

Аналогия: это бланк в приёмной. Сначала ты заполняешь строки, затем клерк проверяет каждую. Если ошибка в строке «Email», он указывает на неё, а не выкидывает весь бланк.

**Почему нельзя валидировать только на сервере.** Серверная проверка обязательна, но каждая ошибка стоит секунд ожидания. Клиентская даёт мгновенную подсказку, серверная остаётся последней линией защиты.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор отправки формы по строкам',
          language: 'ts',
          code: `async function submit() {
  if (Object.keys(errors.value).length) return
  submitting.value = true
  serverErrors.value = {}
  try {
    await projectsApi.create(form)
    router.push({ name: 'projects' })
  } catch (error) {
    const appError = toAppError(error)
    if (appError.kind === 'validation') {
      serverErrors.value = appError.fields
    } else {
      formError.value = appError.message
    }
  } finally {
    submitting.value = false
  }
}`,
          steps: [
            {
              title: 'Ранний выход',
              lines: [1, 2],
              body: 'Если клиентские ошибки уже есть, запрос не отправляем. Пользователь увидит их в форме, а сервер не получит заведомо неверные данные.',
            },
            {
              title: 'Подготовка состояния',
              lines: [3, 4],
              body: 'Блокируем кнопку и очищаем ошибки прошлой попытки. Иначе старые серверные сообщения будут висеть рядом с новыми.',
            },
            {
              title: 'Запрос и успех',
              lines: [5, 6, 7],
              body: '`await` дожидается ответа. Навигация после успеха уводит пользователя из формы — важно делать это только после реального сохранения, а не по нажатию кнопки.',
            },
            {
              title: 'Нормализация ошибки',
              lines: [8, 9],
              body: '`catch` получает всё: HttpError, сетевой сбой, ошибку парсинга. `toAppError` приводит их к одному виду, чтобы ветвление было понятным.',
            },
            {
              title: 'Ветвление по виду ошибки',
              lines: [10, 11, 12, 13, 14],
              body: 'Ошибки валидации привязываются к полям и показываются рядом с ними. Всё остальное уходит в общее сообщение формы. Пользователь не должен гадать, какое поле виновато в 500.',
            },
            {
              title: 'finally',
              lines: [15, 16, 17],
              body: 'Блок выполняется при любом исходе. Именно он снимает блокировку кнопки, даже если выше что-то выбросило исключение. Без него форма навсегда останется «отправляющейся».',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди баг в форме',
          variant: 'find-bug',
          prompt: 'Пользователь открывает форму и видит красное сообщение ещё до того, как что-то ввёл. Найди строку, из-за которой это происходит.',
          code: `<script setup>
const form = reactive({ name: '' })
const errors = computed(() => ({
  name: form.name.length < 3 ? 'Минимум 3 символа' : '',
}))
</script>

<template>
  <form @submit.prevent="save">
    <input v-model="form.name" />
    <p v-if="errors.name">{{ errors.name }}</p>
  </form>
</template>`,
          language: 'vue',
          buggyLine: 11,
          explanation:
            'Ошибка показывается сразу, потому что условие не учитывает touched: пустое поле уже невалидно. Нужно показывать сообщение только после blur или попытки отправки, например v-if="touched.name && errors.name".',
        },
        {
          type: 'mistake',
          title: 'Ошибки в формах',
          body: `- Показывать все ошибки при открытии.
- Очищать поля после неудачной отправки.
- Терять ошибки сервера и показывать только «Ошибка».
- Блокировать кнопку без объяснения, чего не хватает.
- Валидировать число как строку и ловить NaN слишком поздно.
- Отправлять файл через JSON.stringify.`,
        },
        {
          type: 'exercise',
          taskId: 'vtw-ex-project-form',
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-forms-1',
          question: 'Когда показывать ошибку конкретного поля?',
          options: ['Сразу при открытии формы', 'После blur или попытки отправки', 'Только в консоли', 'Никогда'],
          correct: 1,
          explanation: 'touched/blur не даёт пугать пользователя ошибками в полях, которые он ещё не заполнял.',
        },
        {
          id: 'vtw-quiz-forms-2',
          question: 'Почему серверная валидация обязательна, даже если есть клиентская?',
          options: [
            'Она красивее',
            'Клиентскую проверку можно обойти, сервер — источник истины',
            'Она быстрее',
            'Она нужна только для файлов',
          ],
          correct: 1,
          explanation: 'Пользователь может отключить JS или отправить запрос напрямую. API должен проверять данные сам.',
        },
        {
          id: 'vtw-quiz-forms-3',
          question: 'Что использовать для отправки файла вместе с полями?',
          options: ['JSON.stringify', 'FormData', 'URLSearchParams', 'localStorage'],
          correct: 1,
          explanation: 'FormData умеет смешивать файлы и текстовые поля, а браузер сам задаёт boundary.',
        },
      ],
      skills: ['vtw-skill-forms', 'vtw-skill-validation'],
      prerequisites: ['vtw-lesson-state-auth-errors'],
      xp: 80,
    },
    {
      id: 'vtw-lesson-tables-filters',
      moduleId: 'vtw-mod-data-interfaces',
      territoryId: 'vue-tailwind',
      title: 'Таблицы, фильтры и пагинация',
      summary:
        'Конвейер данных: фильтрация, сортировка, пагинация и честные состояния загрузки, пустоты и ошибки без гонок запросов.',
      duration: 45,
      goals: [
        'Собрать таблицу как цепочку независимых преобразований',
        'Выбрать клиентскую или серверную обработку',
        'Показывать правильное состояние интерфейса',
        'Хранить фильтры в URL и не ловить гонки запросов',
      ],
      sections: [
        {
          type: 'text',
          title: 'Таблица данных — это конвейер',
          body: `Источник → фильтрация → сортировка → пагинация → отображение.

Каждый шаг должен быть предсказуемым и независимым. Если фильтр внезапно меняет страницу, а сортировка сбрасывает выбор, пользователь теряет контекст. Решение простое: **состояние таблицы живёт отдельно от строк**, а цепочка преобразований описывается явно.`,
        },
        {
          type: 'code',
          title: 'Composable таблицы',
          language: 'ts',
          code: `type SortDir = 'asc' | 'desc'

export function useDataTable(rows: Ref<Project[]>) {
  const search = ref('')
  const sortKey = ref<keyof Project | null>(null)
  const sortDir = ref<SortDir>('asc')
  const page = ref(1)
  const pageSize = 10

  const filtered = computed(() =>
    rows.value.filter((row) =>
      row.name.toLowerCase().includes(search.value.toLowerCase()),
    ),
  )

  const sorted = computed(() => {
    if (!sortKey.value) return filtered.value
    return [...filtered.value].sort((a, b) => {
      const left = String(a[sortKey.value!])
      const right = String(b[sortKey.value!])
      return left.localeCompare(right) * (sortDir.value === 'asc' ? 1 : -1)
    })
  })

  const total = computed(() => sorted.value.length)
  const paged = computed(() =>
    sorted.value.slice((page.value - 1) * pageSize, page.value * pageSize),
  )

  watch(search, () => {
    page.value = 1
  })

  return { search, sortKey, sortDir, page, filtered, sorted, paged, total }
}`,
          caption: 'Сброс страницы при смене фильтра — мелочь, которую пользователи замечают сразу.',
        },
        {
          type: 'compare',
          title: 'Клиентская и серверная обработка',
          left: {
            title: 'В браузере',
            body: 'Данные уже в памяти: мгновенно и просто. Не масштабируется на большие объёмы.',
            code: `const visible = computed(() =>
  sorted.value.slice(
    (page.value - 1) * pageSize,
    page.value * pageSize,
  ),
)`,
          },
          right: {
            title: 'На сервере',
            body: 'Масштабируется, но каждый чих превращается в запрос. Нужны debounce и отмена.',
            code: `watch([search, sortKey, page], async () => {
  const data = await projectsApi.list({
    search: search.value,
    sort: sortKey.value,
    page: page.value,
  })
  rows.value = data.items
  total.value = data.total
})`,
          },
        },
        {
          type: 'table',
          title: 'Состояния интерфейса',
          head: ['Состояние', 'Что показать'],
          rows: [
            ['Загрузка', 'Скелетон или спиннер, но не пустую таблицу'],
            ['Пусто', 'Объяснение и действие: «Создать первый проект»'],
            ['Ошибка', 'Текст, кнопка повтора и сохранённые фильтры'],
            ['Нет результатов по фильтру', 'Отдельный текст и кнопка сброса фильтров'],
            ['Обновление', 'Старые данные плюс ненавязчивый индикатор'],
          ],
        },
        {
          type: 'steps',
          title: 'URL как источник истины',
          items: [
            {
              title: 'Прочитай query',
              body: 'При монтировании возьми фильтры, сортировку и страницу из URL.',
            },
            {
              title: 'Обновляй через replace',
              body: 'Чтобы каждое нажатие клавиши не создавало запись в истории браузера.',
            },
            {
              title: 'Дебаунси ввод',
              body: '300–500 мс достаточно, чтобы не отправлять запрос на каждый символ.',
            },
            {
              title: 'Сбрасывай страницу',
              body: 'При изменении фильтра или сортировки возвращайся на первую страницу.',
            },
            {
              title: 'Храни только общее',
              body: 'В URL попадает то, чем можно поделиться. Открытый дропдаун там не нужен.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Гонка запросов',
          body: 'Пользователь быстро меняет фильтр, и ответ на старый запрос приходит позже нового. Таблица покажет чужие данные. Решение: отменяй предыдущий запрос через `AbortController`, сверяй id запроса или используй библиотеку, которая умеет это сама.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: фильтр и сортировка таблицы',
          description:
            'Обычные HTML, CSS и JavaScript: поиск по имени и сортировка без фреймворка. Обрати внимание на отдельное состояние «ничего не найдено».',
          html: `<div class="app">
  <input id="search" type="search" placeholder="Поиск по имени" />
  <table>
    <thead>
      <tr><th>Имя</th><th>Роль</th><th>Проекты</th></tr>
    </thead>
    <tbody id="rows"></tbody>
  </table>
  <p id="empty" hidden>Ничего не найдено</p>
</div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.app { max-width: 420px; }
input { width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; margin-bottom: 12px; box-sizing: border-box; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; font-size: 13px; color: #475569; }
#empty { color: #64748b; font-style: italic; }`,
          js: `const people = [
  { name: 'Анна', role: 'Frontend', projects: 4 },
  { name: 'Борис', role: 'Backend', projects: 2 },
  { name: 'Вера', role: 'Дизайнер', projects: 5 },
  { name: 'Глеб', role: 'QA', projects: 3 },
]

const rows = document.querySelector('#rows')
const empty = document.querySelector('#empty')
const search = document.querySelector('#search')

function render() {
  const query = search.value.trim().toLowerCase()
  const visible = people
    .filter((person) => person.name.toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name))

  rows.innerHTML = visible
    .map(
      (person) =>
        '<tr><td>' + person.name + '</td><td>' +
        person.role + '</td><td>' + person.projects + '</td></tr>',
    )
    .join('')

  empty.hidden = visible.length > 0
}

search.addEventListener('input', render)
render()`,
        },
        {
          type: 'text',
          title: 'Таблица, фильтр, сортировка, пагинация: разбираем по словам',
          body: `Таблица данных — это просто список объектов, показанный строками.

- **Фильтр** отвечает на вопрос «какие строки оставить?». Он не меняет исходные данные.
- **Сортировка** отвечает «в каком порядке показать?». Она всегда работает с копией массива: \`sort\` мутирует исходный.
- **Пагинация** отвечает «сколько строк показать за раз?». Это окно в уже отфильтрованный и отсортированный список.
- **Страница** зависит от размера окна: поменял фильтр — вернись на первую страницу.

Аналогия: библиотечный каталог. Сначала ты ищешь книги по теме (фильтр), потом расставляешь их по алфавиту (сортировка), и только потом листаешь по 10 карточек (пагинация). Если искать заново, листать с пятой страницы бессмысленно.

**Клиент или сервер?** Если данных десятки или сотни, всё можно сделать в браузере. Если тысячи, фильтрация и пагинация уходят на сервер, а браузер превращается в панель управления запросом.`,
        },
        {
          type: 'steps',
          title: 'Серверный запрос таблицы по шагам',
          items: [
            {
              title: 'Прочитай состояние из URL',
              body: 'Фильтры, сортировка и страница должны переживать перезагрузку и копирование ссылки. Источник истины — query, а не локальный ref.',
            },
            {
              title: 'Дебаунси ввод',
              body: '300–500 мс после последнего символа. Иначе на слово из десяти букв уйдёт десять запросов.',
            },
            {
              title: 'Отмени прошлый запрос',
              body: 'AbortController обрывает устаревший запрос. Это экономит сеть и не даёт старому ответу прийти позже нового.',
            },
            {
              title: 'Проверь актуальность ответа',
              body: 'Даже с отменой полезно сверить id запроса или текущие фильтры: ответ мог прийти в момент между отменой и новым запросом.',
            },
            {
              title: 'Разложи ответ по состояниям',
              body: 'loading, error, items и отдельный признак «пусто из-за фильтра». Это четыре разных экрана, а не один.',
            },
          ],
        },
        {
          type: 'trace',
          title: 'Трассировка загрузки списка',
          code: `const items = ref<Project[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    items.value = await projectsApi.list()
  } catch (e) {
    error.value = toAppError(e).message
  } finally {
    loading.value = false
  }
}`,
          language: 'ts',
          steps: [
            {
              title: 'Старт',
              lines: [1, 2, 3],
              variables: { items: '[]', loading: false, error: null },
              note: 'Три независимых ref: данные, признак загрузки и ошибка. Их можно объединить в один объект, но раздельные ref проще читать в шаблоне.',
            },
            {
              title: 'Запрос начался',
              lines: [6, 7],
              variables: { items: '[]', loading: true, error: null },
              note: 'Включаем загрузку и очищаем старую ошибку. Старые items не обнуляем: таблица не мигает пустотой, пока грузятся новые данные.',
            },
            {
              title: 'Успешный ответ',
              lines: [9],
              variables: { items: '3 проекта', loading: true, error: null },
              note: 'await приостанавливает функцию до ответа. items получает новые данные, но loading ещё true: запрос формально не завершён.',
            },
            {
              title: 'Пустой ответ',
              lines: [9],
              variables: { items: '[]', loading: true, error: null },
              note: 'Пустой массив — это не ошибка. Интерфейс должен показать «пока ничего нет» и действие, а не красный экран.',
            },
            {
              title: 'Ошибка',
              lines: [10, 11],
              variables: { items: '[]', loading: true, error: 'Нет соединения' },
              note: 'catch получает и сетевую, и HTTP-ошибку. toAppError приводит их к одному типу, чтобы шаблон не разбирал десятки вариантов.',
            },
            {
              title: 'Завершение',
              lines: [12, 13],
              variables: { items: '[]', loading: false, error: 'Нет соединения' },
              note: 'finally выполняется и при успехе, и при ошибке: именно он гарантирует, что спиннер не останется навсегда.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди гонку запросов',
          variant: 'find-bug',
          prompt: 'Пользователь быстро меняет поисковый запрос. Иногда таблица показывает результаты для старого текста. Найди строку, которая записывает возможно устаревший ответ.',
          code: `watch(search, async () => {
  const data = await projectsApi.list({ search: search.value })
  rows.value = data.items
})`,
          language: 'ts',
          buggyLine: 3,
          explanation:
            'Ответы приходят не в том порядке, в котором отправлены: медленный старый запрос может завершиться после нового и перезаписать свежие данные. Перед записью нужно убедиться, что ответ актуален: отменить запрос через AbortController или сравнить id/фильтры текущего запроса с теми, что были при отправке.',
        },
        {
          type: 'exercise',
          taskId: 'vtw-ex-team-panel',
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-tables-1',
          question: 'Что делать со страницей при изменении фильтра?',
          options: ['Оставить как есть', 'Сбросить на первую', 'Увеличить на единицу', 'Спрятать пагинацию'],
          correct: 1,
          explanation: 'Иначе можно остаться на пятой странице отфильтрованного списка из трёх строк.',
        },
        {
          id: 'vtw-quiz-tables-2',
          question: 'Чем опасна гонка запросов?',
          options: [
            'Утечкой памяти',
            'Старый ответ может перезаписать новые данные',
            'Браузер зависнет',
            'Пропадёт CSS',
          ],
          correct: 1,
          explanation: 'Ответы приходят не по порядку. Нужно отменять или игнорировать устаревшие запросы.',
        },
        {
          id: 'vtw-quiz-tables-3',
          question: 'Что показать, если фильтр не дал результатов?',
          options: [
            'Пустую таблицу без объяснений',
            'Текст «Ничего не найдено» и кнопку сброса фильтров',
            'Ошибку 404',
            'Скелетон навсегда',
          ],
          correct: 1,
          explanation: 'Пользователь должен понимать, что данных нет именно из-за фильтра, и уметь вернуться назад.',
        },
      ],
      skills: ['vtw-skill-tables', 'vtw-skill-ux-states'],
      prerequisites: ['vtw-lesson-forms-validation'],
      xp: 80,
    },
    {
      id: 'vtw-lesson-accessibility',
      moduleId: 'vtw-mod-data-interfaces',
      territoryId: 'vue-tailwind',
      title: 'Доступность интерфейсов',
      summary:
        'Семантика вместо div-кнопок, управление фокусом, ARIA только по делу, доступные формы и модальные окна, контраст и проверка со скринридером.',
      duration: 45,
      goals: [
        'Понять, для кого и зачем нужна доступность',
        'Строить интерфейс на нативных элементах',
        'Управлять фокусом и клавиатурой',
        'Использовать ARIA только при необходимости',
        'Связывать ошибки формы с полями',
        'Сделать модальное окно доступным и проверить его',
      ],
      sections: [
        {
          type: 'text',
          title: 'Доступность — это качество продукта, а не галочка',
          body: `Доступность (accessibility, a11y) — возможность пользоваться интерфейсом в разных условиях: со скринридером, только с клавиатуры, при плохом зрении, на маленьком экране, с тремором рук.

Пользователи не «какие-то другие люди». Ограничение бывает:
- **постоянным** (незрячий пользователь),
- **временным** (сломанная рука, мигрень),
- **ситуативным** (яркое солнце, шум, маленький экран).

Аналогия: пандус у входа придумали для колясок, но им пользуются родители с коляской, курьеры с тележкой и все с чемоданом. Это **curb-cut effect**: доступное решение помогает всем.

Основа — четыре принципа **POUR**:
- **Perceivable** (воспринимаемо): можно увидеть, услышать, прочитать.
- **Operable** (управляемо): работает с клавиатуры, фокус не теряется.
- **Understandable** (понятно): предсказуемое поведение и понятные ошибки.
- **Robust** (устойчиво): семантика и ARIA корректны для разных технологий.`,
        },
        {
          type: 'code',
          title: 'Семантика бесплатно даёт поведение',
          language: 'html',
          code: `<!-- Плохо: div притворяется кнопкой -->
<div class="btn" @click="save">Сохранить</div>

<!-- Хорошо: нативная кнопка -->
<button type="button" @click="save">Сохранить</button>

<nav aria-label="Основная навигация">...</nav>
<main id="main">...</main>`,
          caption:
            'Нативный button получает фокус, Enter/Space, роль и состояние. div не получает ничего из этого.',
        },
        {
          type: 'text',
          title: 'Фокус и клавиатура',
          body: `Фокус (focus) — элемент, который сейчас принимает клавиатурный ввод. По Tab браузер переходит к следующему фокусируемому элементу в порядке DOM.

- \`tabindex="0"\` добавляет элемент в Tab-порядок, \`-1\` позволяет фокусировать только программно (например, контейнер диалога), \`tabindex="1+"\` не используй: он ломает естественный порядок.
- Видимый индикатор фокуса обязателен. \`outline: none\` без замены — преступление против клавиатурных пользователей. Tailwind: \`focus-visible:ring-2 focus-visible:ring-violet-500\`.
- Enter и Space активируют кнопку, Enter переходит по ссылке, Escape закрывает диалог, стрелки двигают в меню.
- **Skip-link** («К содержимому») стоит первым в DOM и скрыт до фокуса: \`<a href="#main" class="sr-only focus:not-sr-only">К содержимому</a>\`. Он спасает от прохода по меню на каждой странице.`,
        },
        {
          type: 'text',
          title: 'ARIA: добавляй только когда нативного не хватает',
          body: `ARIA (Accessible Rich Internet Applications) — атрибуты, которые описывают роль, имя и состояние элемента для assistive-технологий.

**Первое правило ARIA: не используй ARIA, если есть нативный элемент.** \`<button>\` лучше, чем \`<div role="button" tabindex="0">\`: role не добавляет поведение, клавиатуру и отправку формы придётся реализовывать самому.

Когда ARIA действительно нужна:
- \`aria-label\` / \`aria-labelledby\` — у элемента нет видимого текста (иконка-кнопка) или нужно уточнить имя.
- \`aria-describedby\` — связать поле с подсказкой или ошибкой.
- \`aria-expanded\` + \`aria-controls\` — состояние раскрывающегося меню.
- \`aria-invalid\` — поле с ошибкой.
- \`aria-live\` / \`role="alert"\` — объявить изменившуюся информацию.
- \`aria-hidden="true"\` — скрыть декоративную иконку от скринридера.

Частые ошибки: \`aria-label\` дублирует видимый текст (и маскирует его); \`aria-hidden="true"\` на фокусируемом элементе; \`role="button"\` без обработки клавиатуры; \`aria-selected\` без роли.`,
        },
        {
          type: 'code',
          title: 'Ошибка формы, связанная с полем',
          language: 'vue',
          code: `<label for="email">Email</label>
<input
  id="email"
  v-model="email"
  type="email"
  :aria-invalid="emailError ? 'true' : undefined"
  :aria-describedby="emailError ? 'email-error' : undefined"
/>
<p v-if="emailError" id="email-error" role="alert">
  {{ emailError }}
</p>`,
          caption:
            'Ошибка связана с полем через id, а не только цветом рамки. role="alert" объявляет сообщение сразу.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор доступной формы по строкам',
          language: 'vue',
          code: `<form @submit.prevent="submit" novalidate>
  <label for="email">Email</label>
  <input
    id="email"
    v-model="email"
    type="email"
    :aria-invalid="emailError ? 'true' : undefined"
    :aria-describedby="emailError ? 'email-error' : undefined"
  />
  <p v-if="emailError" id="email-error" role="alert">
    {{ emailError }}
  </p>
  <button type="submit">Сохранить</button>
</form>`,
          steps: [
            {
              title: 'Форма берёт валидацию на себя',
              lines: [1],
              body: '`novalidate` отключает нативные пузыри браузера, чтобы показать свои сообщения в едином стиле. `@submit.prevent` не даёт странице перезагрузиться при отправке.',
            },
            {
              title: 'Подпись связана с полем',
              lines: [2, 3, 4],
              body: '`label for="email"` и `input id="email"` должны совпадать. Тогда клик по подписи фокусирует поле, а скринридер читает имя поля.',
            },
            {
              title: 'Тип и значение',
              lines: [5, 6],
              body: '`v-model` связывает ввод и переменную. `type="email"` даёт правильную клавиатуру на мобильном и подсказку браузеру о формате.',
            },
            {
              title: 'Состояние ошибки',
              lines: [7, 8],
              body: '`aria-invalid` и `aria-describedby` выставляются только при ошибке. Постоянный `aria-describedby` на несуществующий id путает технологии.',
            },
            {
              title: 'Сообщение об ошибке',
              lines: [10, 11, 12],
              body: '`role="alert"` заставляет скринридер объявить текст, когда он появляется. `id="email-error"` — тот самый адрес, на который ссылается `aria-describedby`.',
            },
            {
              title: 'Отправка',
              lines: [13],
              body: '`type="submit"` запускает обработчик формы. После неудачной проверки переведи фокус на первое неверное поле, чтобы пользователь не искал ошибку вручную.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Контраст и цвет',
          body: `Минимальные требования WCAG AA:
- обычный текст — 4.5:1 к фону;
- крупный текст (от 24px или 19px жирного) — 3:1;
- элементы интерфейса, иконки и границы полей — 3:1.

Контраст (contrast ratio) измеряется от 1:1 до 21:1. Не доверяй глазомеру и палитре Tailwind: \`slate-400\` на белом подходит для крупных элементов, но не для мелкого текста.

И главное: **не передавай смысл только цветом**. Ошибка формы должна быть текстом, статус — текстом или иконкой с подписью, обязательное поле — не только красной звёздочкой. Проверяй в DevTools (contrast checker) и при симуляции дальтонизма.`,
        },
        {
          type: 'code',
          title: 'Модальное окно: фокус, ловушка, возврат',
          language: 'vue',
          code: `<script setup>
import { nextTick, ref, watch } from 'vue'

const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ confirm: [] }>()
const dialog = ref<HTMLElement | null>(null)
let previouslyFocused: HTMLElement | null = null

watch(open, async (isOpen) => {
  if (isOpen) {
    previouslyFocused = document.activeElement as HTMLElement
    await nextTick()
    dialog.value?.focus()
  } else {
    previouslyFocused?.focus()
  }
})

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
  if (event.key !== 'Tab' || !dialog.value) return

  const elements = dialog.value.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
  )
  const first = elements[0]
  const last = elements[elements.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function confirmDelete() {
  emit('confirm')
  open.value = false
}
</script>

<template>
  <div
    v-if="open"
    ref="dialog"
    role="dialog"
    aria-modal="true"
    aria-labelledby="dialog-title"
    tabindex="-1"
    @keydown="onKeydown"
  >
    <h2 id="dialog-title">Удалить проект?</h2>
    <p>Действие нельзя отменить.</p>
    <button type="button" @click="open = false">Отмена</button>
    <button type="button" @click="confirmDelete">Удалить</button>
  </div>
</template>`,
          caption:
            'У нативного <dialog> с showModal() многое из этого уже есть. Кастомный пример показывает, что именно нужно обеспечить: сохранить фокус, перевести его в диалог, удержать Tab внутри, закрыть по Escape и вернуть фокус.',
        },
        {
          type: 'trace',
          title: 'Трассировка: путь фокуса через диалог',
          code: `<a href="#main">К содержимому</a>
<button id="open">Открыть диалог</button>
<div id="dialog" role="dialog" tabindex="-1" hidden>
  <button id="cancel">Отмена</button>
  <button id="confirm">Удалить</button>
</div>`,
          language: 'html',
          steps: [
            {
              title: 'Первый Tab',
              lines: [1],
              variables: { focused: 'a[href="#main"]', dialog: 'закрыт' },
              output: 'Фокус на «К содержимому»',
              note: 'Skip-link стоит первым в DOM, поэтому получает фокус первым и позволяет перепрыгнуть меню.',
            },
            {
              title: 'Второй Tab',
              lines: [2],
              variables: { focused: '#open', dialog: 'закрыт' },
              output: 'Фокус на кнопке открытия',
              note: 'Браузер идёт по DOM: следующая фокусируемая точка — кнопка открытия.',
            },
            {
              title: 'Enter',
              lines: [2],
              variables: { focused: '#dialog', dialog: 'открыт' },
              output: 'Диалог открыт',
              note: 'Обработчик открытия убирает hidden и программно переводит фокус в контейнер диалога (tabindex="-1"), чтобы скринридер начал читать его содержимое.',
            },
            {
              title: 'Tab внутри',
              lines: [3, 4],
              variables: { focused: '#cancel', dialog: 'открыт' },
              output: 'Фокус на «Отмена»',
              note: 'Сам контейнер с tabindex="-1" в Tab-порядок не входит, поэтому следующий Tab попадает на первую кнопку внутри.',
            },
            {
              title: 'Ещё Tab',
              lines: [5],
              variables: { focused: '#confirm', dialog: 'открыт' },
              output: 'Фокус на «Удалить»',
              note: 'Фокус двигается по элементам диалога в порядке DOM.',
            },
            {
              title: 'Tab с последнего элемента',
              lines: [4],
              variables: { focused: '#cancel', dialog: 'открыт' },
              output: 'Фокус снова на «Отмена»',
              note: 'Ловушка фокуса: обработчик keydown видит, что активен последний элемент, и возвращает фокус на первый. Фокус не уходит на страницу под диалогом.',
            },
            {
              title: 'Escape',
              lines: [3],
              variables: { focused: '#open', dialog: 'закрыт' },
              output: 'Диалог закрыт',
              note: 'Escape закрывает диалог и возвращает фокус на элемент, который его открыл. Иначе пользователь клавиатуры теряет место на странице.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди недоступную кнопку',
          variant: 'find-bug',
          prompt:
            'Кнопка закрытия с иконкой не озвучивается скринридером: он говорит просто «кнопка». Найди строку, где упущено доступное имя.',
          code: `<button class="icon-btn" @click="close">
  <svg aria-hidden="true" viewBox="0 0 16 16">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
</button>`,
          language: 'html',
          buggyLine: 1,
          explanation:
            'Иконка скрыта от скринридера через aria-hidden, а у самой кнопки нет ни текста, ни aria-label. Доступного имени нет. Исправление: <button class="icon-btn" aria-label="Закрыть" @click="close">.',
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй: порядок фокуса',
          language: 'html',
          html: `<a href="#content" class="skip">К содержимому</a>
<button>Первая кнопка</button>
<a href="#">Ссылка</a>
<button tabindex="2">Кнопка с tabindex="2"</button>
<div id="content">Основной контент</div>
<p id="log"></p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
:focus-visible { outline: 3px solid #7c3aed; outline-offset: 2px; }
button, a { margin-right: 8px; }
#content { margin-top: 12px; padding: 12px; background: #f1f5f9; border-radius: 8px; }
#log { color: #475569; }`,
          js: `const log = document.querySelector('#log')
let order = 0

document.addEventListener('focusin', (event) => {
  order += 1
  const el = event.target
  const name = el.textContent.trim().slice(0, 30) || el.tagName
  log.textContent = 'Фокус #' + order + ': ' + name
})`,
          note: 'Нажми Tab внутри превью: кнопка с tabindex="2" выпрыгнет вперёд, хотя стоит последней. Убери tabindex или поставь 0 и сравни порядок.',
        },
        {
          type: 'text',
          title: 'Проверка со скринридером и что запомнить',
          body: `Скринридер (screen reader) — программа, которая озвучивает интерфейс: NVDA (Windows, бесплатный), JAWS (Windows, платный), VoiceOver (macOS/iOS), TalkBack (Android).

С чего начать проверку:
1. Пройди интерфейс только с клавиатуры: Tab, Shift+Tab, Enter, Space, Escape, стрелки. Все действия должны быть достижимы.
2. Проверь имена: у каждой кнопки-иконки и поля есть понятное имя.
3. Проверь заголовки и ориентиры: скринридер умеет перепрыгивать по h1–h6, main, nav, form.
4. Проверь формы: подпись поля читается вместе с ошибкой, ошибка объявляется.
5. Проверь модальные окна: фокус входит в диалог, не уходит наружу, возвращается обратно.
6. Увеличь масштаб до 200% и проверь, что ничего не потерялось.

Инструменты (axe DevTools, Lighthouse) ловят часть проблем, но не заменяют ручную проверку.

**Что запомнить:**
- Семантика сначала, ARIA потом.
- Клавиатура и видимый фокус обязательны.
- Ошибка формы — текст, связанный с полем, а не только цвет.
- Модалка: вход фокуса, ловушка, Escape, возврат.
- Доступность проверяют руками и скринридером, а не только оценкой Lighthouse.`,
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-a11y-1',
          question: 'Как сделать кликабельное действие доступным?',
          options: [
            '<div role="button" onclick>',
            'Нативная <button>',
            '<span onclick>',
            '<a> без href',
          ],
          correct: 1,
          explanation:
            'Нативная кнопка уже имеет роль, фокус, обработку Enter/Space и состояние disabled. Остальное придётся реализовывать вручную.',
        },
        {
          id: 'vtw-quiz-a11y-2',
          question: 'Как связать сообщение об ошибке с полем?',
          options: [
            'Красной рамкой',
            'id у сообщения и aria-describedby у поля',
            'Placeholder',
            'Атрибутом title',
          ],
          correct: 1,
          explanation:
            'aria-describedby ссылается на id сообщения: скринридер прочитает ошибку вместе с полем. Цвет — только дополнение.',
        },
        {
          id: 'vtw-quiz-a11y-3',
          question: 'Куда вернуть фокус после закрытия модального окна?',
          options: [
            'В body',
            'На элемент, который открыл окно',
            'На первый заголовок страницы',
            'Никуда, фокус можно потерять',
          ],
          correct: 1,
          explanation:
            'Пользователь клавиатуры должен продолжить с того места, где остановился. Потерянный фокус заставляет проходить страницу заново.',
        },
      ],
      skills: ['vtw-skill-a11y'],
      prerequisites: ['vtw-lesson-forms-validation'],
      xp: 80,
    },
    {
      id: 'vtw-lesson-testing-refactoring',
      moduleId: 'vtw-mod-engineering',
      territoryId: 'vue-tailwind',
      title: 'Тестирование и рефакторинг',
      summary:
        'Unit- и компонентные тесты, которые не мешают изменениям, и безопасный рефакторинг легаси по шагам.',
      duration: 40,
      goals: [
        'Выбрать уровень теста под задачу',
        'Писать тесты на поведение, а не на реализацию',
        'Начать рефакторинг легаси без страха',
        'Отличать полезный тест от ритуала',
      ],
      sections: [
        {
          type: 'text',
          title: 'Тесты как страховка, а не ритуал',
          body: `Тест имеет ценность, когда он ломается по делу и объясняет, почему. Тест, который проверяет приватный метод или точную разметку компонента, скорее всего, будет мешать рефакторингу.

Пирамида проста: много быстрых unit-тестов на правила, меньше компонентных на взаимодействие, ещё меньше e2e на критические сценарии.`,
        },
        {
          type: 'table',
          title: 'Уровни тестов',
          head: ['Уровень', 'Что проверяет', 'Скорость'],
          rows: [
            ['Unit', 'Чистые функции, валидацию, маппинг', 'Миллисекунды'],
            ['Component', 'Рендер, события, состояния', 'Сотни миллисекунд'],
            ['Contract', 'Согласование с API', 'Секунды'],
            ['E2E', 'Критический путь пользователя', 'Минуты'],
          ],
        },
        {
          type: 'code',
          title: 'Unit-тест на Vitest',
          language: 'ts',
          code: `import { describe, expect, it } from 'vitest'
import { calculateDiscount } from './calculateDiscount'

describe('calculateDiscount', () => {
  it('не даёт скидку меньше порога', () => {
    expect(calculateDiscount(900)).toBe(0)
  })

  it('применяет 10% от 1000', () => {
    expect(calculateDiscount(1000)).toBe(100)
  })

  it('не уходит в минус при отрицательной сумме', () => {
    expect(calculateDiscount(-10)).toBe(0)
  })
})`,
        },
        {
          type: 'code',
          title: 'Компонентный тест',
          language: 'ts',
          code: `import { mount } from '@vue/test-utils'
import ProjectCard from './ProjectCard.vue'

it('показывает название и статус', () => {
  const wrapper = mount(ProjectCard, {
    props: {
      project: { id: 1, name: 'Академия', status: 'active' },
    },
  })

  expect(wrapper.text()).toContain('Академия')
  expect(wrapper.get('[data-test="status"]').text()).toBe('Активен')
})

it('испускает событие при клике', async () => {
  const wrapper = mount(ProjectCard, {
    props: { project: { id: 1, name: 'Академия', status: 'active' } },
  })

  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('archive')).toHaveLength(1)
})`,
          caption: 'data-test отделяет тест от случайных изменений вёрстки.',
        },
        {
          type: 'steps',
          title: 'Рефакторинг легаси',
          items: [
            {
              title: 'Зафиксируй поведение',
              body: 'Characterization-тесты на текущее поведение, даже если оно странное. Это твоя сетка безопасности.',
            },
            {
              title: 'Найди шов',
              body: 'Функция, модуль или компонент, который можно заменить, не переписывая всё сразу.',
            },
            {
              title: 'Меняй по шагам',
              body: 'Один рефакторинг — один осмысленный коммит с зелёными тестами.',
            },
            {
              title: 'Не смешивай',
              body: 'Переименование и изменение поведения в одном коммите делают diff нечитаемым.',
            },
            {
              title: 'Удаляй мёртвый код',
              body: 'Только после проверки, что он действительно нигде не используется.',
            },
          ],
        },
        {
          type: 'mistake',
          title: 'Тесты на реализацию',
          body: `- Завязка на CSS-классы вместо ролей и текста.
- Проверка вызовов приватных методов.
- Огромные snapshot-файлы, которые обновляют не глядя.
- Мокание всего подряд: тест проходит, приложение нет.`,
        },
        {
          type: 'tip',
          title: 'Правило трёх',
          body: 'Если один и тот же кусок кода меняется в третий раз по той же причине, вынеси его. Если тест приходится править при каждом изменении структуры, тест проверяет структуру, а не поведение.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: мини-набор assert-проверок',
          description:
            'Чистый JavaScript: самодельный assertEqual и несколько проверок. Так выглядит идея теста без фреймворка.',
          html: `<h1>Результаты проверок</h1>
<pre id="out"></pre>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
h1 { font-size: 1.1rem; }
pre { background: #0f172a; color: #e2e8f0; padding: 12px; border-radius: 8px; white-space: pre-wrap; }`,
          js: `function sum(numbers) {
  return numbers.reduce((acc, n) => acc + n, 0)
}

function normalize(value) {
  return value.trim().toLowerCase()
}

const results = []

function assertEqual(actual, expected, label) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  results.push((ok ? '✓ ' : '✗ ') + label)
}

assertEqual(sum([1, 2, 3]), 6, 'sum складывает числа')
assertEqual(normalize('  Vue  '), 'vue', 'normalize обрезает пробелы')
assertEqual(sum([]), 0, 'sum пустого массива равна 0')

document.querySelector('#out').textContent = results.join(' · ')`,
        },
        {
          type: 'text',
          title: 'Тест для новичка: три шага и одна идея',
          body: `Тест — это программа, которая проверяет программу. Звучит странно, но идея простая: ты один раз описываешь ожидаемое поведение, а машина проверяет его после каждого изменения.

Почти каждый тест состоит из трёх шагов (их называют **AAA**):

- **Arrange** — подготовь данные и окружение: создай проект, смонтируй компонент.
- **Act** — выполни действие: вызови функцию, нажми кнопку.
- **Assert** — проверь результат: ожидаемое равно фактическому.

Аналогия: проверка рецепта. Подготовил продукты, приготовил блюдо, сравнил вкус с ожидаемым. Если не сравнил, это не проверка, а просто готовка.

**Зачем писать тесты.** Они ловят регрессии, служат документацией («так должно работать») и дают смелость рефакторить. Плохой тест делает всё наоборот: ломается от любого изменения и ничего не говорит о поведении.`,
        },
        {
          type: 'compare',
          title: 'Тест поведения против теста реализации',
          left: {
            title: 'Тест реализации',
            body: 'Завязан на приватные методы, классы и внутреннюю структуру. Ломается при рефакторинге, даже если поведение не изменилось.',
            code: `expect(wrapper.vm.$children[0].isOpen).toBe(true)
expect(button.classes()).toContain('btn-primary')`,
          },
          right: {
            title: 'Тест поведения',
            body: 'Проверяет то, что видит пользователь: текст, роль, событие, результат.',
            code: `await wrapper.get('button').trigger('click')
expect(wrapper.emitted('archive')).toHaveLength(1)`,
          },
        },
        {
          type: 'walkthrough',
          title: 'Разбор компонентного теста по строкам',
          language: 'ts',
          code: `import { mount } from '@vue/test-utils'
import ProjectCard from './ProjectCard.vue'

it('испускает событие при клике', async () => {
  const wrapper = mount(ProjectCard, {
    props: { project: { id: 1, name: 'Академия', status: 'active' } },
  })

  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('archive')).toHaveLength(1)
})`,
          steps: [
            {
              title: 'Инструменты и компонент',
              lines: [1, 2],
              body: '`mount` создаёт настоящий экземпляр компонента в тестовом DOM. Импорт самого компонента позволяет передать ему props так же, как это сделает родитель.',
            },
            {
              title: 'Имя теста = ожидание',
              lines: [4],
              body: 'Фраза «испускает событие при клике» описывает поведение, а не реализацию. Если тест упадёт, из имени уже понятно, что сломалось.',
            },
            {
              title: 'Arrange: подготовка',
              lines: [5, 6, 7],
              body: '`mount` получает props с минимальными данными, нужными компоненту. Чем меньше лишнего в подготовке, тем понятнее причина падения.',
            },
            {
              title: 'Act: действие',
              lines: [9],
              body: '`get` находит элемент, `trigger` выполняет клик. `await` обязателен: Vue обновляет DOM асинхронно, и без ожидания проверка увидит старое состояние.',
            },
            {
              title: 'Assert: проверка',
              lines: [10, 11],
              body: '`emitted` возвращает список испущенных событий. Проверяем факт и количество, а не внутренний метод, который это событие вызвал.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Проверь понимание',
          variant: 'order',
          prompt: 'Расставь шаги цикла разработки через тест в правильном порядке.',
          items: [
            'Написать падающий тест на новое поведение',
            'Убедиться, что тест падает по нужной причине',
            'Сделать минимальное изменение, чтобы тест позеленел',
            'Отрефакторить код при зелёных тестах',
            'Повторить для следующего маленького шага',
          ],
          explanation:
            'Красный → зелёный → рефакторинг. Если тест не падал до изменения, он может проходить по случайной причине и ничего не проверять. Рефакторинг делают только на зелёных тестах, чтобы любое поведение осталось прежним.',
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-testing-1',
          question: 'Какой тест полезнее для компонента кнопки?',
          options: [
            'Проверка, что в нём ровно 14 строк',
            'Проверка текста, доступной роли и события клика',
            'Snapshot всего HTML',
            'Проверка имени приватной функции',
          ],
          correct: 1,
          explanation: 'Поведение и доступность устойчивы к рефакторингу, в отличие от структуры и приватностей.',
        },
        {
          id: 'vtw-quiz-testing-2',
          question: 'С чего начать рефакторинг легаси?',
          options: [
            'С полной переписки',
            'С characterization-тестов текущего поведения',
            'С удаления всех комментариев',
            'С обновления всех зависимостей сразу',
          ],
          correct: 1,
          explanation: 'Сначала фиксируем поведение тестами, потом меняем код маленькими шагами.',
        },
        {
          id: 'vtw-quiz-testing-3',
          question: 'Почему snapshot всего HTML компонента может мешать?',
          options: [
            'Он слишком быстрый',
            'Любое изменение разметки ломает тест, даже если поведение не изменилось',
            'Он не работает в Vue',
            'Его нельзя обновить',
          ],
          correct: 1,
          explanation: 'Большой snapshot проверяет структуру, а не смысл, и его часто обновляют не глядя.',
        },
      ],
      skills: ['vtw-skill-testing', 'vtw-skill-refactoring'],
      prerequisites: ['vtw-lesson-tables-filters'],
      xp: 70,
    },
    {
      id: 'vtw-lesson-performance',
      moduleId: 'vtw-mod-engineering',
      territoryId: 'vue-tailwind',
      title: 'Производительность Vue-приложений',
      summary:
        'Как найти узкое место, а не угадать его: лишние ререндеры, кэш computed, v-memo, ключи, ленивые маршруты, размер бандла и Core Web Vitals.',
      duration: 45,
      goals: [
        'Измерять производительность до оптимизации',
        'Понимать, когда компонент рендерится повторно',
        'Отличать computed от метода в шаблоне',
        'Осознанно применять v-memo и ключи',
        'Лениво грузить маршруты и тяжёлые компоненты',
        'Следить за бандлом, изображениями и Core Web Vitals',
      ],
      sections: [
        {
          type: 'text',
          title: 'Сначала измерь, потом оптимизируй',
          body: `Производительность кажется очевидной: «вот этот компонент медленный». Но глаз ошибается. Тяжёлый запрос, лишний ререндер и большой шрифт выглядят одинаково: «страница тормозит».

**Три вопроса перед любой оптимизацией:**
1. Что именно медленно: загрузка страницы, реакция на клик или анимация?
2. На каких данных и устройстве это воспроизводится?
3. Сколько миллисекунд было и стало?

Инструменты:
- **Chrome DevTools → Performance** записывает загрузку и взаимодействия: видно длинные задачи (long tasks) и время рендера.
- **Vue DevTools → Profiler** показывает, какие компоненты рендерились и сколько времени заняли.
- **Lighthouse** даёт общую оценку и советы по загрузке, но это лабораторные условия, а не реальные пользователи.
- \`performance.mark()\` и \`performance.measure()\` измеряют конкретный участок кода.

Аналогия: врач не лечит «плохое самочувствие» — он сначала измеряет давление и температуру. Оптимизация без измерения лечит симптом и часто делает код сложнее без пользы.`,
        },
        {
          type: 'text',
          title: 'Как Vue решает, что обновить',
          body: `Vue следит за реактивными значениями. Когда \`ref\` меняется, планируется повторное выполнение render-функции компонента, который его прочитал. Затем Vue сравнивает новое виртуальное дерево со старым (diff) и обновляет только изменившиеся узлы реального DOM.

Важно разделять слова:
- **ререндер** (re-render) — повторное выполнение шаблона компонента;
- **перерисовка** (repaint) — работа браузера по отрисовке пикселей.

Лишний ререндер не всегда виден, а дорогая работа в шаблоне видна сразу. Аналогия: редактор заново перечитывает главу (ререндер), но типография печатает только изменённые страницы (patch). Если главу перечитывать на каждую запятую, страдает скорость, даже если печатается одна страница.`,
        },
        {
          type: 'compare',
          title: 'Метод в шаблоне против computed',
          left: {
            title: 'Метод в шаблоне',
            body: 'Вызывается при каждом рендере компонента, даже если данные не менялись. В цикле по сотне строк дорогая функция выполнится сотню раз.',
            code: `<p>{{ formatPrice(total) }}</p>`,
          },
          right: {
            title: 'Computed',
            body: 'Кэшируется по зависимостям: пересчитывается только когда изменился total. Повторные чтения бесплатны.',
            code: `const formattedPrice = computed(
  () => formatPrice(total.value),
)

// шаблон
<p>{{ formattedPrice }}</p>`,
          },
        },
        {
          type: 'trace',
          title: 'Трассировка: кэш computed против метода',
          code: `let computedRuns = 0
let methodCalls = 0
const items = ref([{ name: 'Vue' }, { name: 'Tailwind' }])
const query = ref('')
const theme = ref('dark')

const filtered = computed(() => {
  computedRuns += 1
  return items.value.filter((item) => item.name.includes(query.value))
})

function visibleItems() {
  methodCalls += 1
  return items.value.filter((item) => item.name.includes(query.value))
}`,
          language: 'ts',
          steps: [
            {
              title: 'Старт',
              lines: [1, 2, 3, 4, 5],
              variables: { computedRuns: 0, methodCalls: 0, query: '', theme: 'dark', filtered: 'не вычислен' },
              note: 'Есть два источника: computed filtered и обычная функция visibleItems. Пока шаблон не прочитал их, ни одна не выполнилась.',
            },
            {
              title: 'Первый рендер',
              lines: [7, 8, 9, 10],
              variables: { computedRuns: 1, methodCalls: 1, filtered: 'Vue, Tailwind' },
              note: 'Computed выполнился один раз и запомнил результат вместе со своими зависимостями: items и query. Метод тоже вызван один раз — шаблон прочитал и его.',
            },
            {
              title: 'Пользователь ввёл Vue',
              lines: [4, 7, 8, 9, 10],
              variables: { computedRuns: 2, methodCalls: 2, query: 'Vue', filtered: 'Vue' },
              note: 'query изменился, а он является зависимостью: кэш инвалидирован, computed пересчитался один раз. Метод снова вызван при рендере. Дальше шаблон может читать filtered сколько угодно.',
            },
            {
              title: 'Сменилась тема',
              lines: [5, 12, 13, 14, 15],
              variables: { computedRuns: 2, methodCalls: 3, theme: 'light', filtered: 'Vue (из кэша)' },
              note: 'theme участвует в рендере, поэтому шаблон выполнился заново. computed не пересчитывался: его зависимости не менялись. А visibleItems() — обычная функция, она вызвана снова.',
            },
            {
              title: 'Тема сменилась ещё раз',
              lines: [5, 12, 13, 14, 15],
              variables: { computedRuns: 2, methodCalls: 4, theme: 'dark' },
              note: 'Каждый рендер = новый вызов метода. В списке из ста строк это сто вызовов на каждое незначительное изменение.',
            },
          ],
        },
        {
          type: 'code',
          title: 'v-memo: пропустить обновление поддерева',
          language: 'vue',
          code: `<li
  v-for="row in rows"
  :key="row.id"
  v-memo="[row.selected, row.status]"
>
  <RowDetails :row="row" />
</li>`,
          caption:
            'v-memo сравнивает массив зависимостей с прошлым рендером поэлементно. Пока значения равны, поддерево не обновляется.',
        },
        {
          type: 'warning',
          title: 'Ключи: индекс против стабильного id',
          body: `\`:key="index"\` выглядит безобидно, пока список не меняет порядок. При удалении первой строки Vue сопоставит элементы по позиции: первый DOM-узел останется, но получит данные второй строки. Локальное состояние (чекбокс, фокус, анимация, введённый текст) съедет на соседнюю строку.

Используй стабильный \`:key="item.id"\`. И не заменяй его на \`Math.random()\`: тогда при каждом рендере все узлы будут пересозданы заново.

Ключ нужен не «для красоты», а чтобы Vue понимал, какой элемент соответствует каким данным.`,
        },
        {
          type: 'code',
          title: 'Ленивая загрузка маршрутов и компонентов',
          language: 'ts',
          code: `// router/index.ts
const routes = [
  { path: '/', component: HomePage },
  {
    path: '/projects',
    component: () => import('@/pages/ProjectsPage.vue'),
  },
]

// тяжёлый виджет внутри страницы
const HeavyChart = defineAsyncComponent({
  loader: () => import('@/widgets/HeavyChart.vue'),
  loadingComponent: ChartSkeleton,
  delay: 200,
})`,
          caption:
            'Динамический import создаёт отдельный chunk: пользователь качает код только когда открывает маршрут или виджет. Не ленись лениво грузить всё подряд: каждый chunk — лишний сетевой запрос.',
        },
        {
          type: 'table',
          title: 'Что чаще всего раздувает приложение',
          head: ['Источник', 'Что делать'],
          rows: [
            ['Весь lodash или moment', 'Именованные импорты, date-fns или Intl'],
            ['Иконки целой библиотекой', 'Импорт конкретных иконок'],
            ['Тяжёлый редактор или графики на каждом маршруте', 'Динамический import только на нужной странице'],
            ['Дубли зависимостей', 'npm ls, анализ бандла, обновление'],
            ['Огромные изображения', 'Правильный формат, сжатие, srcset и явные размеры'],
            ['Нет анализа', 'rollup-plugin-visualizer или встроенный отчёт Vite'],
          ],
        },
        {
          type: 'code',
          title: 'Debounce для поиска и resize',
          language: 'ts',
          code: `import { onUnmounted } from 'vue'

export function useDebounce(fn: (...args: unknown[]) => void, delay = 300) {
  let timer: ReturnType<typeof setTimeout> | undefined

  function run(...args: unknown[]) {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }

  onUnmounted(() => clearTimeout(timer))
  return run
}`,
          caption:
            'Debounce ждёт паузу после последнего вызова; throttle гарантирует не чаще раза в интервал. Для поиска бери debounce 300–500 мс и отменяй устаревшие запросы через AbortController.',
        },
        {
          type: 'task',
          title: 'Найди проблему с ключом',
          variant: 'find-bug',
          prompt:
            'Список можно сортировать и удалять участников. После удаления у строк съезжает локальное состояние чекбоксов. Найди строку, которая к этому приводит.',
          code: `<template>
  <ul>
    <li v-for="(user, index) in users" :key="index">
      {{ user.name }}
    </li>
  </ul>
</template>`,
          language: 'vue',
          buggyLine: 3,
          explanation:
            'Индекс — это позиция, а не идентичность. После удаления или сортировки позиции меняются, и Vue переиспользует DOM-узлы по номерам, перенося на них чужое локальное состояние. Нужен стабильный :key="user.id".',
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй: computed и метод',
          language: 'vue',
          html: `<div id="app"></div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.panel { display: grid; gap: 10px; max-width: 420px; }
button { justify-self: start; padding: 6px 12px; }`,
          js: `const { createApp, ref, computed } = Vue

const app = createApp({
  setup() {
    const items = ref(['Vue', 'Tailwind', 'Vite'])
    const query = ref('')
    const tick = ref(0)

    const filtered = computed(() => {
      console.log('computed: пересчёт')
      return items.value.filter((item) =>
        item.toLowerCase().includes(query.value.toLowerCase()),
      )
    })

    function visibleItems() {
      console.log('метод: вызов на каждый рендер')
      return items.value.filter((item) =>
        item.toLowerCase().includes(query.value.toLowerCase()),
      )
    }

    return { query, tick, filtered, visibleItems }
  },
  template: \`
    <div class="panel">
      <input v-model="query" placeholder="Поиск" />
      <p>computed: {{ filtered.join(', ') || 'пусто' }}</p>
      <p>метод: {{ visibleItems().join(', ') || 'пусто' }}</p>
      <button @click="tick++">Нерелевантное состояние: {{ tick }}</button>
    </div>
  \`,
})

app.mount('#app')`,
          note: 'Открой консоль: при клике на кнопку метод вызывается снова, а computed пересчитывается только при изменении поиска.',
        },
        {
          type: 'text',
          title: 'Core Web Vitals кратко',
          body: `Core Web Vitals (CWV) — три метрики, которыми измеряют опыт пользователя:

- **LCP** (Largest Contentful Paint) — когда появился главный крупный элемент (обычно картинка или заголовок). Хорошо: ≤ 2.5 с. Помогают оптимизация изображений, шрифтов и критического CSS.
- **INP** (Interaction to Next Paint) — задержка от клика до видимой реакции. Хорошо: ≤ 200 мс. Помогают дробление длинных JS-задач, меньше работы в обработчиках, ленивые компоненты.
- **CLS** (Cumulative Layout Shift) — насколько страница «прыгает» при загрузке. Хорошо: ≤ 0.1. Помогают явные width/height у картинок, место под рекламу и шрифты.

Мерить нужно и в лаборатории (Lighthouse), и в поле (реальные пользователи через web-vitals и RUM). Лаборатория воспроизводима, поле честно. Оптимизируй то, что видно в обеих.`,
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-performance-1',
          question: 'С чего начинается оптимизация?',
          options: ['С переписывания на v-memo', 'С измерения: что медленно и насколько', 'С удаления всех анимаций', 'С покупки нового ноутбука'],
          correct: 1,
          explanation:
            'Без измерения ты не знаешь, что узкое место, и не сможешь доказать, что стало лучше. Профилировщик показывает реальные цифры.',
        },
        {
          id: 'vtw-quiz-performance-2',
          question: 'Чем computed лучше метода в шаблоне?',
          options: [
            'Он короче',
            'Он кэширует результат и пересчитывается только при изменении зависимостей',
            'Он работает в фоне',
            'Он не требует return',
          ],
          correct: 1,
          explanation:
            'Метод вызывается на каждый рендер, computed отдаёт кэш, пока его реактивные зависимости не изменились.',
        },
        {
          id: 'vtw-quiz-performance-3',
          question: 'Почему индекс массива плох как key?',
          options: [
            'Индекс слишком длинный',
            'При изменении порядка Vue переиспользует узлы по позиции и путает состояние',
            'Индекс нельзя вывести в шаблоне',
            'Vue не поддерживает числа в key',
          ],
          correct: 1,
          explanation:
            'Индекс описывает позицию, а не элемент. При вставке, удалении и сортировке идентичность теряется, поэтому нужен стабильный id.',
        },
      ],
      skills: ['vtw-skill-performance'],
      prerequisites: ['vtw-lesson-tables-filters'],
      xp: 80,
    },
    {
      id: 'vtw-lesson-git-build-deploy',
      moduleId: 'vtw-mod-engineering',
      territoryId: 'vue-tailwind',
      title: 'Git, сборка и деплой',
      summary:
        'От ветки до продакшена: осмысленная история коммитов, конфигурация Vite, CI-проверки, секреты и обратимая доставка.',
      duration: 35,
      goals: [
        'Вести понятную историю изменений',
        'Понимать разницу dev- и production-сборки',
        'Настроить минимальный CI перед деплоем',
        'Не допустить секреты в бандл',
      ],
      sections: [
        {
          type: 'text',
          title: 'Код в репозитории ≠ продукт',
          body: `Между «работает у меня» и «пользуются люди» лежат три вещи: **история изменений**, **сборка** и **доставка**. Git отвечает за первую, Vite за вторую, CI/CD за третью.

Хороший процесс делает изменения маленькими и обратимыми: ветка, коммит, ревью, сборка, деплой, наблюдение.`,
        },
        {
          type: 'steps',
          title: 'Рабочий цикл Git',
          items: [
            {
              title: 'Ветка от актуальной основы',
              body: 'Например, feat/project-filters. Не работай прямо в main.',
            },
            {
              title: 'Маленькие коммиты',
              body: 'В императиве и с осмысленным сообщением: feat: add project filters.',
            },
            {
              title: 'Push и Pull Request',
              body: 'Опиши, что изменилось, зачем и как проверять руками.',
            },
            {
              title: 'Ревью и зелёный CI',
              body: 'Обсуждение в PR дешевле, чем разбор инцидента после релиза.',
            },
            {
              title: 'Merge и очистка',
              body: 'Squash-merge, удаление ветки. Тег релиза, если проект версионируется.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Команды, которые нужны каждый день',
          head: ['Команда', 'Зачем'],
          rows: [
            ['git status', 'Что изменено и что уже в индексе'],
            ['git diff', 'Построчный обзор до коммита'],
            ['git add -p', 'Выбрать изменения по частям'],
            ['git log --oneline', 'История коротко'],
            ['git stash', 'Временно убрать изменения'],
            ['git switch -c имя', 'Новая ветка'],
            ['git rebase -i', 'Причесать локальные коммиты'],
          ],
        },
        {
          type: 'code',
          title: 'Vite-конфигурация',
          language: 'ts',
          code: `// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    sourcemap: true,
    chunkSizeWarningLimit: 600,
  },
})`,
        },
        {
          type: 'code',
          title: 'CI: проверка перед деплоем',
          language: 'yaml',
          code: `name: ci

on:
  pull_request:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run test -- --run
      - run: npm run build`,
          caption: 'Один и тот же пайплайн должен проверять PR и main.',
        },
        {
          type: 'warning',
          title: 'Секреты и окружение',
          body: `- Никогда не коммить \`.env\` с секретами.
- Переменные Vite (\`VITE_*\`) **попадают в бандл**: там не должно быть паролей и приватных ключей.
- Разделяй \`.env.development\`, \`.env.staging\`, \`.env.production\` и документируй обязательные переменные в \`.env.example\`.
- Конфигурация деплоя и секреты живут в CI, а не в коде.`,
        },
        {
          type: 'compare',
          title: 'Dev- и production-сборка',
          left: {
            title: 'Разработка',
            body: 'Быстрый запуск, HMR, подробные ошибки, без минификации.',
            code: `npm run dev`,
          },
          right: {
            title: 'Продакшен',
            body: 'Минификация, tree-shaking, хеши в именах файлов, строгий режим Vue.',
            code: `npm run build
npm run preview`,
          },
        },
        {
          type: 'tip',
          title: 'Деплой маленькими шагами',
          body: 'Сначала включи превью-деплой на каждом PR. Потом автоматизируй staging. И только после этого доверяй main. Откат должен быть быстрее, чем поиск причины: имей план на случай неудачного релиза.',
        },
        {
          type: 'text',
          title: 'Git, сборка и деплой для новичка',
          body: `Три слова, которые звучат сложно, но описывают простые вещи.

- **Git** — история версий проекта. Каждый коммит — снимок изменений с сообщением. Ветка — отдельная линия работы, которую можно влить в основную.
- **Сборка** (build) — превращение исходников в файлы, которые понимает браузер: JS, CSS, картинки, HTML.
- **Деплой** (deploy) — публикация собранных файлов на сервере, откуда их скачают пользователи.
- **CI** (continuous integration) — робот, который на каждый push запускает установку, линтер, тесты и сборку.
- **CD** (continuous delivery/deployment) — продолжение: доставка проверенной сборки на сервер.

Аналогия: Git — черновики и история правок рукописи; сборка — печать чистового экземпляра; деплой — доставка в магазин; CI — корректор, который читает каждую версию до печати.

**Зачем это нужно.** Без истории невозможно понять, что сломалось. Без сборки код работает только в dev-режиме. Без проверок ошибка уходит пользователям. Без обратимого деплоя любая ошибка превращается в долгий простой.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор CI-пайплайна по строкам',
          language: 'yaml',
          code: `name: ci

on:
  pull_request:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run test -- --run
      - run: npm run build`,
          steps: [
            {
              title: 'Имя пайплайна',
              lines: [1],
              body: '`name` виден в интерфейсе CI и в списке проверок Pull Request. Короткое имя помогает быстро понять, какая проверка упала.',
            },
            {
              title: 'Когда запускаться',
              lines: [3, 4, 5, 6],
              body: 'На каждый Pull Request и на push в main. Один и тот же набор проверок должен охранять и ревью, и основную ветку: иначе в main можно попасть в обход проверок.',
            },
            {
              title: 'Рабочая машина',
              lines: [8, 9, 10],
              body: 'Job `check` выполняется на чистой Ubuntu-машине в облаке. Никаких твоих локальных файлов и секретов там нет по умолчанию.',
            },
            {
              title: 'Код в машину',
              lines: [12],
              body: '`actions/checkout` клонирует репозиторий на нужный коммит. Без этого шага остальные команды выполнятся в пустой папке.',
            },
            {
              title: 'Окружение Node',
              lines: [13, 14, 15, 16],
              body: 'Ставится Node 22, а `cache: npm` ускоряет повторные запуски, сохраняя скачанные пакеты между сборками. Версия должна совпадать с той, что указана в проекте.',
            },
            {
              title: 'Чистая установка',
              lines: [17],
              body: '`npm ci` ставит зависимости строго по lock-файлу и падает, если package.json и lock расходятся. Это важнее, чем `npm install`, который может молча обновить версии.',
            },
            {
              title: 'Проверки',
              lines: [18, 19],
              body: 'Линтер ловит стиль и часть ошибок, тесты проверяют поведение. Дешёвые проверки ставят раньше дорогих: упавший линтер не должен ждать пяти минут тестов.',
            },
            {
              title: 'Сборка',
              lines: [20],
              body: 'Финальная проверка, что проект вообще собирается. Именно этот артефакт потом можно отдать в деплой, а не собирать заново на сервере.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Проверь понимание',
          variant: 'order',
          prompt: 'Расставь путь изменения от идеи до продакшена в правильном порядке.',
          items: [
            'Создать ветку от актуальной основы',
            'Сделать маленький коммит',
            'Отправить ветку (push) и открыть Pull Request',
            'Дождаться зелёного CI и ревью',
            'Влить изменения (merge)',
            'Задеплоить и проверить',
          ],
          explanation:
            'Ветка изолирует работу, маленький коммит легко откатить, PR показывает diff команде, CI и ревью ловят ошибки до main, merge объединяет проверенное, деплой доставляет. Если переставить деплой раньше проверок, пользователи станут тестировщиками.',
        },
        {
          type: 'mistake',
          title: 'Гигиена коммитов и релизов',
          body: `- Коммит «fix» на 40 файлов: потом невозможно найти причину.
- Смешаны переименование и изменение логики.
- \`.env\` или ключи попали в историю: удалить файл мало, секрет нужно считать скомпрометированным и перевыпустить.
- force-push в общую ветку.
- Деплой из локальной машины без фиксации версии.
- Нет плана отката.`,
        },
      ],
      quiz: [
        {
          id: 'vtw-quiz-git-1',
          question: 'Почему нельзя хранить секреты в переменных VITE_*?',
          options: [
            'Они слишком длинные',
            'Они попадают в клиентский бандл',
            'Vite их не читает',
            'Они работают только в dev',
          ],
          correct: 1,
          explanation: 'Всё, что доступно клиентскому коду, видно пользователю. Секреты должны жить на сервере и в CI.',
        },
        {
          id: 'vtw-quiz-git-2',
          question: 'Зачем CI перед деплоем?',
          options: [
            'Чтобы замедлить команду',
            'Чтобы поймать ошибки линтера, тестов и сборки до пользователей',
            'Чтобы хранить секреты',
            'Чтобы заменить ревью',
          ],
          correct: 1,
          explanation: 'Автоматическая проверка на каждом PR ловит проблемы раньше и дешевле, чем в продакшене.',
        },
        {
          id: 'vtw-quiz-git-3',
          question: 'Чем production-сборка отличается от dev?',
          options: [
            'Ничем',
            'Минификацией, оптимизацией и хешами файлов',
            'Только цветом логотипа',
            'Она запускается медленнее',
          ],
          correct: 1,
          explanation: 'Продакшен-сборка сжимает код, удаляет неиспользуемое и добавляет хеши для кэширования.',
        },
      ],
      skills: ['vtw-skill-git', 'vtw-skill-build-deploy'],
      prerequisites: ['vtw-lesson-testing-refactoring'],
      xp: 60,
    },
  ],
  skills: [
    {
      id: 'vtw-skill-project-design',
      name: 'Проектирование приложения',
      tech: 'vue-tailwind',
      description: 'Структура проекта, ответственность модулей и осмысленные границы.',
      dependsOn: [],
      relatedLessons: ['vtw-lesson-architecture-layers'],
    },
    {
      id: 'vtw-skill-layers',
      name: 'Разделение слоёв',
      tech: 'vue-tailwind',
      description: 'UI, доменная логика и данные без встречных зависимостей.',
      dependsOn: ['vtw-skill-project-design'],
      relatedLessons: ['vtw-lesson-architecture-layers'],
    },
    {
      id: 'vtw-skill-api-client',
      name: 'API-клиент и сервисы',
      tech: 'vue-tailwind',
      description: 'Единая точка HTTP-запросов, маппинг ответов и сервисный слой.',
      dependsOn: ['vtw-skill-layers'],
      relatedLessons: ['vtw-lesson-architecture-layers'],
    },
    {
      id: 'vtw-skill-state',
      name: 'Управление состоянием',
      tech: 'vue-tailwind',
      description: 'Серверное, глобальное, URL- и локальное состояние по назначению.',
      dependsOn: ['vtw-skill-layers'],
      relatedLessons: ['vtw-lesson-state-auth-errors'],
    },
    {
      id: 'vtw-skill-auth',
      name: 'Авторизация и права',
      tech: 'vue-tailwind',
      description: 'Сессия, проверки прав в UI, router guard и на API.',
      dependsOn: ['vtw-skill-state', 'vtw-skill-api-client'],
      relatedLessons: ['vtw-lesson-state-auth-errors'],
    },
    {
      id: 'vtw-skill-errors',
      name: 'Обработка ошибок',
      tech: 'vue-tailwind',
      description: 'Нормализация, уровни обработки и понятные сообщения пользователю.',
      dependsOn: ['vtw-skill-api-client'],
      relatedLessons: ['vtw-lesson-state-auth-errors'],
    },
    {
      id: 'vtw-skill-forms',
      name: 'Сложные формы',
      tech: 'vue-tailwind',
      description: 'Состояния формы, touched/dirty, серверные ошибки и загрузка файлов.',
      dependsOn: ['vtw-skill-state'],
      relatedLessons: ['vtw-lesson-forms-validation'],
    },
    {
      id: 'vtw-skill-validation',
      name: 'Валидация',
      tech: 'vue-tailwind',
      description: 'Нативная, клиентская и серверная проверка данных, схемы и сообщения.',
      dependsOn: ['vtw-skill-forms'],
      relatedLessons: ['vtw-lesson-forms-validation'],
    },
    {
      id: 'vtw-skill-tables',
      name: 'Таблицы данных',
      tech: 'vue-tailwind',
      description: 'Фильтрация, сортировка, пагинация и серверная обработка списков.',
      dependsOn: ['vtw-skill-state'],
      relatedLessons: ['vtw-lesson-tables-filters'],
    },
    {
      id: 'vtw-skill-ux-states',
      name: 'Состояния интерфейса',
      tech: 'vue-tailwind',
      description: 'Загрузка, пустота, ошибка и обновление без обмана пользователя.',
      dependsOn: ['vtw-skill-tables', 'vtw-skill-errors'],
      relatedLessons: ['vtw-lesson-tables-filters'],
    },
    {
      id: 'vtw-skill-testing',
      name: 'Тестирование',
      tech: 'vue-tailwind',
      description: 'Unit- и компонентные тесты на поведение, а не на реализацию.',
      dependsOn: ['vtw-skill-project-design'],
      relatedLessons: ['vtw-lesson-testing-refactoring'],
    },
    {
      id: 'vtw-skill-refactoring',
      name: 'Рефакторинг',
      tech: 'vue-tailwind',
      description: 'Безопасное изменение легаси по шагам с Characterization-тестами.',
      dependsOn: ['vtw-skill-testing'],
      relatedLessons: ['vtw-lesson-testing-refactoring'],
    },
    {
      id: 'vtw-skill-git',
      name: 'Git-дисциплина',
      tech: 'vue-tailwind',
      description: 'Ветки, маленькие коммиты, ревью и читаемая история.',
      dependsOn: [],
      relatedLessons: ['vtw-lesson-git-build-deploy'],
    },
    {
      id: 'vtw-skill-build-deploy',
      name: 'Сборка и деплой',
      tech: 'vue-tailwind',
      description: 'Vite, CI-проверки, секреты и обратимая доставка в продакшен.',
      dependsOn: ['vtw-skill-git'],
      relatedLessons: ['vtw-lesson-git-build-deploy'],
    },
    {
      id: 'vtw-skill-design-system',
      name: 'Дизайн-система',
      tech: 'vue-tailwind',
      description: 'Токены, варианты компонентов, композиция классов и масштабирование UI-кита.',
      dependsOn: ['vtw-skill-project-design', 'vtw-skill-layers'],
      relatedLessons: ['vtw-lesson-design-system'],
    },
    {
      id: 'vtw-skill-component-api',
      name: 'API компонентов',
      tech: 'vue-tailwind',
      description: 'Props, варианты, слоты и предсказуемый контракт переиспользуемого компонента.',
      dependsOn: ['vtw-skill-design-system'],
      relatedLessons: ['vtw-lesson-design-system'],
    },
    {
      id: 'vtw-skill-performance',
      name: 'Производительность',
      tech: 'vue-tailwind',
      description: 'Измерение, лишние ререндеры, ленивая загрузка, бандл и Core Web Vitals.',
      dependsOn: ['vtw-skill-state', 'vtw-skill-build-deploy'],
      relatedLessons: ['vtw-lesson-performance'],
    },
    {
      id: 'vtw-skill-a11y',
      name: 'Доступность интерфейсов',
      tech: 'vue-tailwind',
      description: 'Семантика, фокус, клавиатура, ARIA по необходимости и доступные состояния.',
      dependsOn: ['vtw-skill-forms', 'vtw-skill-ux-states'],
      relatedLessons: ['vtw-lesson-accessibility', 'vtw-lesson-forms-validation'],
    },
  ],
  exercises: [
    {
      id: 'vtw-ex-team-panel',
      title: 'Панель команды с фильтром',
      tech: 'vue-tailwind',
      difficulty: 4,
      summary:
        'Собери на Vue панель команды: поиск, сортировка, карточки с Tailwind-классами и пустое состояние.',
      brief: `В песочнице есть глобальный Vue и контейнер #app.

Собери панель команды:

- Внутри #app отрисовывается section с заголовком h1 «Команда» и полем input[type="search"].
- Участники хранятся в data() массивом и выводятся через v-for в article. В каждой карточке: h2 с именем, p с ролью и span со статусом.
- Исходный массив не отсортирован: Вера, Анна, Глеб, Борис. Отсортируй участников по имени — первая карточка должна содержать «Анну».
- Поиск фильтрует по имени без учёта регистра и применяется до сортировки. Если совпадений нет, вместо сетки показывается p «Ничего не найдено».
- Фильтрация и сортировка живут в отдельной функции filterMembers(members, query), а не внутри computed: так их можно проверить без браузера.
- Используй классы Tailwind: grid на контейнере карточек, rounded-lg и border на карточке, rounded-full на статусе, rounded-lg на поле поиска.

Ожидаемый DOM по умолчанию:

<section>
  <header>
    <h1>Команда</h1>
    <input type="search" class="rounded-lg ..." />
  </header>
  <div class="grid ...">
    <article class="rounded-lg border ...">
      <h2>Анна</h2>
      <p>Frontend</p>
      <span class="rounded-full ...">В сети</span>
    </article>
    <article>...</article>
  </div>
  <p v-if="filtered.length === 0">Ничего не найдено</p>
</section>

Проверки ищут классы как отдельные токены через [class~="..."], поэтому не склеивай классы и не переноси их в CSS.`,
      requirements: [
        'Приложение Vue смонтировано в #app',
        'Заголовок h1 с текстом «Команда»',
        'Поле input[type="search"] с классом rounded-lg',
        'Карточки участников выводятся через v-for в article с классом rounded-lg',
        'Участники отсортированы по имени: первая карточка содержит «Анна»',
        'Статус участника оформлен span с классом rounded-full',
        'Сетка карточек имеет класс grid',
        'Для пустого результата есть сообщение «Ничего не найдено»',
        'Фильтрация и сортировка вынесены в глобальную функцию filterMembers(members, query), которую вызывает computed',
      ],
      skills: ['vtw-skill-tables', 'vtw-skill-ux-states'],
      hints: [
        'Начни с данных: массив объектов и search в data().',
        'В computed отфильтруй массив, затем отсортируй копию: [...result].sort((a, b) => a.name.localeCompare(b.name)).',
        'В шаблоне используй v-for="member in filtered" :key="member.id". Пустое состояние включается через v-if="filtered.length === 0".',
        'Классы Tailwind пиши прямо в атрибуте class: <article class="rounded-lg border p-4">. Проверка ищет ровно такой токен.',
        'Вынеси фильтрацию и сортировку в отдельную функцию filterMembers(members, query): её можно проверить без браузера, а computed будет только вызывать её с текущими данными.',
      ],
      starter: {
        html: `<div id="app">
  <!-- Панель команды: заголовок, поиск, сетка карточек, пустое состояние -->
</div>
`,
        css: '',
        js: `const app = Vue.createApp({
  data() {
    return {
      search: '',
      members: [
        { id: 1, name: 'Вера', role: 'Дизайнер', online: true },
        { id: 2, name: 'Анна', role: 'Frontend', online: true },
        { id: 3, name: 'Глеб', role: 'Backend', online: false },
        { id: 4, name: 'Борис', role: 'QA', online: false },
      ],
    }
  },
  computed: {
    filtered() {
      // Отфильтруй по search и отсортируй по имени
      return this.members
    },
  },
})

app.mount('#app')
`,
      },
      tests: [
        {
          id: 't1',
          description: 'Есть заголовок панели',
          check: { type: 'text', selector: 'h1', contains: 'Команда', description: 'h1 содержит «Команда»' },
        },
        {
          id: 't2',
          description: 'Есть поле поиска',
          check: { type: 'exists', selector: 'input[type="search"]', description: 'input[type="search"]' },
        },
        {
          id: 't3',
          description: 'У поля поиска есть Tailwind-класс rounded-lg',
          check: { type: 'exists', selector: 'input[type="search"][class~="rounded-lg"]', description: 'input с class~="rounded-lg"' },
        },
        {
          id: 't4',
          description: 'Сетка карточек использует grid',
          check: { type: 'exists', selector: '[class~="grid"]', description: 'Элемент с классом grid' },
        },
        {
          id: 't5',
          description: 'Выведены все четыре карточки',
          check: { type: 'count', selector: 'article', min: 4, description: 'Минимум 4 article' },
        },
        {
          id: 't6',
          description: 'Первая карточка — Анна (сортировка по имени)',
          check: { type: 'text', selector: 'article:first-of-type h2', contains: 'Анна', description: 'Первая h2 содержит «Анна»' },
        },
        {
          id: 't7',
          description: 'Карточка оформлена классами rounded-lg и border',
          check: { type: 'exists', selector: 'article[class~="rounded-lg"]', description: 'article с class~="rounded-lg"' },
        },
        {
          id: 't8',
          description: 'Статус оформлен как rounded-full',
          check: { type: 'exists', selector: 'span[class~="rounded-full"]', description: 'span с class~="rounded-full"' },
        },
        {
          id: 't9',
          description: 'Нет ошибок в консоли',
          check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' },
        },
        {
          id: 't10',
          description: 'Отсортированы все карточки, а не только первая',
          check: { type: 'text', selector: 'article:nth-of-type(2) h2', contains: 'Борис', description: 'Вторая h2 содержит «Борис»' },
        },
        {
          id: 't11',
          description: 'У каждого участника есть статус',
          check: { type: 'count', selector: 'article span', min: 4, description: 'Минимум 4 span внутри article' },
        },
        {
          id: 't12',
          description: 'filterMembers фильтрует без учёта регистра',
          check: {
            type: 'js-call',
            functionName: 'filterMembers',
            args: [
              [
                { id: 1, name: 'Вера' },
                { id: 2, name: 'Анна' },
              ],
              'ан',
            ],
            expected: [{ id: 2, name: 'Анна' }],
            description: 'filterMembers([Вера, Анна], "ан") → [Анна]',
          },
        },
        {
          id: 't13',
          description: 'filterMembers сортирует результат по имени',
          check: {
            type: 'js-call',
            functionName: 'filterMembers',
            args: [
              [
                { id: 1, name: 'Вера' },
                { id: 2, name: 'Анна' },
              ],
              '',
            ],
            expected: [
              { id: 2, name: 'Анна' },
              { id: 1, name: 'Вера' },
            ],
            description: 'filterMembers([Вера, Анна], "") → [Анна, Вера]',
          },
        },
        {
          id: 't14',
          description: 'filterMembers возвращает пустой массив, если совпадений нет',
          check: {
            type: 'js-call',
            functionName: 'filterMembers',
            args: [[{ id: 1, name: 'Вера' }], 'zzz'],
            expected: [],
            description: 'filterMembers([Вера], "zzz") → []',
          },
        },
      ],
      xp: 120,
      relatedLessonId: 'vtw-lesson-tables-filters',
    },
    {
      id: 'vtw-ex-project-form',
      title: 'Форма нового проекта',
      tech: 'vue-tailwind',
      difficulty: 4,
      summary:
        'Форма на Vue с валидацией: touched-поля, блокировка кнопки, Tailwind-классы и сообщение об успехе.',
      brief: `В песочнице есть глобальный Vue и контейнер #app.

Собери форму создания проекта:

- В #app отрисовывается h1 «Новый проект» и form с обработчиком @submit.prevent.
- Три поля: #project-name (текст), #project-email (email), #project-budget (number). У каждого поля есть label с for, совпадающим с id.
- Ошибки полей выводятся в p с классом text-rose-500 и показываются только после касания поля (blur) или попытки отправки.
- Кнопка button[type="submit"] с текстом «Создать», классами bg-violet-600 и rounded-lg. Пока форма невалидна, кнопка имеет атрибут disabled.
- При успешной отправке показывается p с классом text-emerald-600 и текстом «Проект создан».

Правила валидации: имя не короче 3 символов, email похож на email, бюджет больше нуля.

Валидация оформлена функцией validateProject(form), которая возвращает массив имён невалидных полей в порядке name, email, budget.

Ожидаемый DOM по умолчанию (поля пустые, ошибки ещё не показаны):

<section>
  <h1>Новый проект</h1>
  <form>
    <label for="project-name">Название</label>
    <input id="project-name" class="border ..." />
    <label for="project-email">Email</label>
    <input id="project-email" type="email" class="border ..." />
    <label for="project-budget">Бюджет</label>
    <input id="project-budget" type="number" class="border ..." />
    <button type="submit" class="bg-violet-600 rounded-lg ..." disabled>Создать</button>
  </form>
</section>

Проверки ищут классы как отдельные токены через [class~="..."]. Tailwind в песочнице может не компилироваться, поэтому важно именно наличие классов в разметке.`,
      requirements: [
        'Заголовок h1 с текстом «Новый проект»',
        'Форма с тремя полями: #project-name, #project-email, #project-budget',
        'У каждого поля есть label с for, равным id',
        'Поля имеют Tailwind-класс border',
        'Кнопка button[type="submit"] с классом bg-violet-600',
        'Пока форма невалидна, кнопка disabled',
        'Email-поле имеет type="email"',
        'После успешной отправки есть сообщение «Проект создан»',
        'Валидация вынесена в глобальную функцию validateProject(form), которая возвращает массив имён невалидных полей в порядке name, email, budget',
      ],
      skills: ['vtw-skill-forms', 'vtw-skill-validation'],
      hints: [
        'Храни форму и touched в data(): touched по умолчанию false для каждого поля.',
        'Посчитай ошибки в computed. Показывай ошибку только если touched[field] или submitted.',
        'Для disabled используй :disabled="!isValid", а isValid получи из пустоты объекта ошибок.',
        'На blur вызывай метод touch(field). В submit выстави submitted = true и, если ошибок нет, покажи успех.',
        'Сделай validateProject обычной функцией вне Vue: она получает объект формы и возвращает список полей с ошибками. Тогда errors в computed станет тонкой обёрткой над ней.',
      ],
      starter: {
        html: `<div id="app">
  <!-- Форма нового проекта -->
</div>
`,
        css: '',
        js: `const app = Vue.createApp({
  data() {
    return {
      form: { name: '', email: '', budget: 0 },
      touched: { name: false, email: false, budget: false },
      submitted: false,
      created: false,
    }
  },
  computed: {
    errors() {
      // Верни объект с ошибками полей
      return {}
    },
    isValid() {
      return Object.keys(this.errors).length === 0
    },
  },
  methods: {
    touch(field) {
      this.touched[field] = true
    },
    submit() {
      this.submitted = true
      // Покажи успех, если форма валидна
    },
  },
})

app.mount('#app')
`,
      },
      tests: [
        {
          id: 't1',
          description: 'Есть заголовок формы',
          check: { type: 'text', selector: 'h1', contains: 'Новый проект', description: 'h1 содержит «Новый проект»' },
        },
        {
          id: 't2',
          description: 'Есть форма',
          check: { type: 'exists', selector: 'form', description: 'form присутствует' },
        },
        {
          id: 't3',
          description: 'Label связан с полем названия',
          check: { type: 'exists', selector: 'label[for="project-name"]', description: 'label[for="project-name"]' },
        },
        {
          id: 't4',
          description: 'Поле названия оформлено классом border',
          check: { type: 'exists', selector: 'input#project-name[class~="border"]', description: '#project-name с class~="border"' },
        },
        {
          id: 't5',
          description: 'Email-поле имеет правильный тип',
          check: { type: 'attribute', selector: '#project-email', name: 'type', value: 'email', description: '#project-email[type=email]' },
        },
        {
          id: 't6',
          description: 'Кнопка окрашена Tailwind-классом',
          check: { type: 'exists', selector: 'button[type="submit"][class~="bg-violet-600"]', description: 'button с class~="bg-violet-600"' },
        },
        {
          id: 't7',
          description: 'Кнопка заблокирована при невалидной форме',
          check: { type: 'attribute', selector: 'button[type="submit"]', name: 'disabled', description: 'У кнопки есть disabled' },
        },
        {
          id: 't8',
          description: 'Нет ошибок в консоли',
          check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' },
        },
        {
          id: 't9',
          description: 'Бюджет — числовое поле с Tailwind-классом border',
          check: { type: 'exists', selector: 'input#project-budget[type="number"][class~="border"]', description: '#project-budget[type=number] с class~="border"' },
        },
        {
          id: 't10',
          description: 'Label связан с email-полем',
          check: { type: 'exists', selector: 'label[for="project-email"]', description: 'label[for="project-email"]' },
        },
        {
          id: 't11',
          description: 'Label связан с полем бюджета',
          check: { type: 'exists', selector: 'label[for="project-budget"]', description: 'label[for="project-budget"]' },
        },
        {
          id: 't12',
          description: 'validateProject находит все три ошибки',
          check: {
            type: 'js-call',
            functionName: 'validateProject',
            args: [{ name: 'ab', email: 'bad', budget: 0 }],
            expected: ['name', 'email', 'budget'],
            description: 'validateProject({ name: "ab", email: "bad", budget: 0 }) → ["name", "email", "budget"]',
          },
        },
        {
          id: 't13',
          description: 'validateProject пропускает корректную форму',
          check: {
            type: 'js-call',
            functionName: 'validateProject',
            args: [{ name: 'Академия', email: 'a@b.co', budget: 100 }],
            expected: [],
            description: 'validateProject({ name: "Академия", email: "a@b.co", budget: 100 }) → []',
          },
        },
      ],
      xp: 120,
      relatedLessonId: 'vtw-lesson-forms-validation',
    },
    {
      id: 'vtw-ex-button-variants',
      title: 'Кнопка с вариантами',
      tech: 'vue-tailwind',
      difficulty: 3,
      summary:
        'Собери BaseButton на Vue: variant, size, disabled и Tailwind-классы без дублирования разметки.',
      brief: `В песочнице есть глобальный Vue и контейнер #app.

Собери мини-набор кнопок:

- В #app отрисовывается section с h1 «Кнопки» и четырьмя кнопками.
- Все кнопки создаются одним компонентом BaseButton, зарегистрированным локально, а не четырьмя копиями разметки.
- У каждой кнопки есть класс btn, атрибут data-variant со значением своего варианта и data-size со значением размера.
- Четыре кнопки: primary/md с текстом «Создать», ghost/md с текстом «Отмена», danger/sm с текстом «Удалить» и primary/lg с текстом «Сохранить», у которой есть атрибут disabled.
- У всех кнопок type="button".
- primary-кнопки несут класс bg-violet-600, danger-кнопка — bg-rose-600, ghost-кнопка — bg-transparent.
- Внутри BaseButton используется <slot />: текст кнопки передаётся снаружи, а не зашит в компонент.

Ожидаемый DOM по умолчанию:

<section>
  <h1>Кнопки</h1>
  <button class="btn ..." data-variant="primary" data-size="md" type="button">Создать</button>
  <button class="btn ..." data-variant="ghost" data-size="md" type="button">Отмена</button>
  <button class="btn ..." data-variant="danger" data-size="sm" type="button">Удалить</button>
  <button class="btn ..." data-variant="primary" data-size="lg" type="button" disabled>Сохранить</button>
</section>

Проверки ищут классы как отдельные токены через [class~="..."] и сравнивают атрибуты точно.`,
      requirements: [
        'Заголовок h1 с текстом «Кнопки»',
        'Минимум четыре кнопки с классом btn',
        'Все кнопки отрисованы одним компонентом BaseButton со слотом',
        'У кнопок есть data-variant и data-size с точными значениями',
        'primary-кнопки имеют класс bg-violet-600',
        'danger-кнопка имеет класс bg-rose-600',
        'ghost-кнопка имеет класс bg-transparent',
        'У всех кнопок type="button"',
        'Кнопка «Сохранить» disabled',
      ],
      skills: ['vtw-skill-design-system', 'vtw-skill-component-api'],
      hints: [
        'Начни с props: variant, size и disabled. Значения по умолчанию пригодятся, когда кнопка используется без настроек.',
        'Собери словари классов для вариантов и размеров, а в computed верни массив: база + вариант + размер.',
        'В шаблоне BaseButton прокинь props в data-атрибуты, собери :class и оставь <slot /> для текста.',
        'Используй компонент четыре раза с нужными props. Текст «Создать», «Отмена», «Удалить», «Сохранить» передавай внутрь через слот.',
        'Проверки ищут точные значения: data-variant="danger" и data-size="sm". Классы Tailwind должны быть отдельными токенами в class, не склеенными строками вроде bg-violet-600text-white.',
      ],
      starter: {
        html: `<div id="app">
  <h1>Кнопки</h1>
  <!-- Четыре кнопки: primary/md, ghost/md, danger/sm, primary/lg disabled -->
</div>
`,
        css: '',
        js: `const BaseButton = {
  props: {
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    disabled: Boolean,
  },
  // template: кнопка с классами, data-атрибутами и слотом
}

const app = Vue.createApp({
  components: { BaseButton },
})

app.mount('#app')
`,
      },
      tests: [
        {
          id: 't1',
          description: 'Есть заголовок набора',
          check: { type: 'text', selector: 'h1', contains: 'Кнопки', description: 'h1 содержит «Кнопки»' },
        },
        {
          id: 't2',
          description: 'Отрисовано минимум четыре кнопки',
          check: { type: 'count', selector: 'button.btn', min: 4, description: 'Минимум 4 button.btn' },
        },
        {
          id: 't3',
          description: 'Есть primary-кнопка среднего размера',
          check: { type: 'exists', selector: 'button[data-variant="primary"][data-size="md"]', description: 'button[data-variant="primary"][data-size="md"]' },
        },
        {
          id: 't4',
          description: 'Есть ghost-кнопка',
          check: { type: 'exists', selector: 'button[data-variant="ghost"][data-size="md"]', description: 'button[data-variant="ghost"][data-size="md"]' },
        },
        {
          id: 't5',
          description: 'Есть danger-кнопка маленького размера',
          check: { type: 'exists', selector: 'button[data-variant="danger"][data-size="sm"]', description: 'button[data-variant="danger"][data-size="sm"]' },
        },
        {
          id: 't6',
          description: 'Кнопка «Сохранить» заблокирована',
          check: { type: 'exists', selector: 'button[data-variant="primary"][data-size="lg"][disabled]', description: 'primary/lg с disabled' },
        },
        {
          id: 't7',
          description: 'У ghost-кнопки правильный type',
          check: { type: 'attribute', selector: 'button[data-variant="ghost"]', name: 'type', value: 'button', description: 'type="button"' },
        },
        {
          id: 't8',
          description: 'Primary-кнопка окрашена',
          check: { type: 'exists', selector: 'button[data-variant="primary"][class~="bg-violet-600"]', description: 'class~="bg-violet-600"' },
        },
        {
          id: 't9',
          description: 'Danger-кнопка окрашена',
          check: { type: 'exists', selector: 'button[data-variant="danger"][class~="bg-rose-600"]', description: 'class~="bg-rose-600"' },
        },
        {
          id: 't10',
          description: 'Ghost-кнопка прозрачная',
          check: { type: 'exists', selector: 'button[data-variant="ghost"][class~="bg-transparent"]', description: 'class~="bg-transparent"' },
        },
        {
          id: 't11',
          description: 'Текст приходит в слот primary-кнопки',
          check: { type: 'text', selector: 'button[data-variant="primary"][data-size="md"]', contains: 'Создать', description: 'primary/md содержит «Создать»' },
        },
        {
          id: 't12',
          description: 'Нет ошибок в консоли',
          check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' },
        },
      ],
      xp: 100,
      relatedLessonId: 'vtw-lesson-design-system',
    },
    {
      id: 'vtw-ex-accessible-dialog',
      title: 'Доступное модальное окно',
      tech: 'vue-tailwind',
      difficulty: 4,
      summary:
        'Диалог приглашения с role=dialog, aria-modal, заголовком, формой email и связанной ошибкой через aria-describedby.',
      brief: `В песочнице есть глобальный Vue и контейнер #app.

Собери страницу с доступным модальным окном приглашения участника:

- В #app есть кнопка #open-dialog с текстом «Открыть форму» и type="button".
- По клику открывается диалог: контейнер с role="dialog", aria-modal="true" и aria-labelledby="dialog-title".
- Внутри диалога h2#dialog-title с текстом «Пригласить участника» и form.
- У формы поле email: label[for="invite-email"] и input#invite-email с type="email".
- Есть кнопка закрытия #close-dialog с aria-label="Закрыть" (иконку или символ скрой от скринридера через aria-hidden).
- При отправке пустого email в форме появляется ошибка: p#invite-error с role="alert" и текстом «Введите email». У поля в этот момент есть aria-invalid="true" и aria-describedby="invite-error".
- Пока ошибки нет, aria-invalid и aria-describedby у поля отсутствуют.
- Кнопка отправки: button[type="submit"] с текстом «Пригласить».

После открытия переведи фокус в диалог, а после закрытия верни на #open-dialog. Проверки это не видят, но пользователь клавиатуры почувствует сразу.`,
      requirements: [
        'Кнопка #open-dialog открывает диалог',
        'Диалог имеет role="dialog", aria-modal="true" и aria-labelledby="dialog-title"',
        'Заголовок #dialog-title с текстом «Пригласить участника»',
        'У кнопки закрытия #close-dialog есть aria-label="Закрыть"',
        'Поле #invite-email связано с label и имеет type="email"',
        'При пустом email после отправки появляется #invite-error с role="alert" и текстом «Введите email»',
        'При ошибке у поля aria-invalid="true" и aria-describedby="invite-error"',
        'Фокус переходит в диалог и возвращается на кнопку открытия',
      ],
      skills: ['vtw-skill-a11y', 'vtw-skill-forms'],
      hints: [
        'Видимостью управляет isOpen: v-if="isOpen" на контейнере диалога. Пока false, в DOM нет ни диалога, ни его полей.',
        'Контейнер диалога: role="dialog", aria-modal="true", aria-labelledby="dialog-title" и tabindex="-1". Заголовок h2 внутри имеет id="dialog-title".',
        'Кнопка закрытия: button#close-dialog type="button" с aria-label="Закрыть". Сам символ крестика можно обернуть в span aria-hidden="true".',
        'Поле: label for="invite-email" и input#invite-email type="email" v-model="email". Для ошибки привяжи aria-invalid к строке "true" только когда error не пуст, иначе к undefined. То же для aria-describedby со значением "invite-error".',
        'В submit проверь email и заполни error текстом «Введите email». Не ставь required: тогда браузер перехватит отправку своим пузырём и твой обработчик не выполнится. Используй @submit.prevent.',
        'Для фокуса возьми ref на диалог: после открытия await this.$nextTick() и this.$refs.dialog.focus(). При закрытии верни фокус на кнопку открытия.',
      ],
      starter: {
        html: `<div id="app">
  <button id="open-dialog" type="button" @click="open">Открыть форму</button>

  <!-- Диалог: v-if="isOpen", role="dialog", aria-modal, aria-labelledby -->
</div>
`,
        css: '',
        js: `const app = Vue.createApp({
  data() {
    return {
      isOpen: false,
      email: '',
      error: '',
    }
  },
  methods: {
    open() {
      this.isOpen = true
      // Переведи фокус в диалог
    },
    close() {
      this.isOpen = false
      // Верни фокус на кнопку открытия
    },
    submit() {
      // Проверь email и заполни error
    },
  },
})

app.mount('#app')
`,
      },
      tests: [
        {
          id: 't1',
          description: 'Кнопка открывает диалог',
          check: { type: 'click', selector: '#open-dialog', description: 'Клик по #open-dialog' },
        },
        {
          id: 't2',
          description: 'Диалог появился в DOM',
          check: { type: 'exists', selector: '[role="dialog"]', description: '[role="dialog"]' },
        },
        {
          id: 't3',
          description: 'Диалог помечен как модальный',
          check: { type: 'attribute', selector: '[role="dialog"]', name: 'aria-modal', value: 'true', description: 'aria-modal="true"' },
        },
        {
          id: 't4',
          description: 'Диалог назван заголовком',
          check: { type: 'attribute', selector: '[role="dialog"]', name: 'aria-labelledby', value: 'dialog-title', description: 'aria-labelledby="dialog-title"' },
        },
        {
          id: 't5',
          description: 'Заголовок диалога на месте',
          check: { type: 'text', selector: '#dialog-title', contains: 'Пригласить участника', description: '#dialog-title содержит «Пригласить участника»' },
        },
        {
          id: 't6',
          description: 'У поля email есть подпись',
          check: { type: 'exists', selector: 'label[for="invite-email"]', description: 'label[for="invite-email"]' },
        },
        {
          id: 't7',
          description: 'Поле email имеет правильный тип',
          check: { type: 'attribute', selector: '#invite-email', name: 'type', value: 'email', description: '#invite-email[type=email]' },
        },
        {
          id: 't8',
          description: 'У кнопки закрытия есть доступное имя',
          check: { type: 'attribute', selector: '#close-dialog', name: 'aria-label', value: 'Закрыть', description: '#close-dialog[aria-label="Закрыть"]' },
        },
        {
          id: 't9',
          description: 'Отправка пустой формы',
          check: { type: 'click', selector: 'button[type="submit"]', description: 'Клик по button[type="submit"]' },
        },
        {
          id: 't10',
          description: 'Поле помечено как невалидное',
          check: { type: 'attribute', selector: '#invite-email', name: 'aria-invalid', value: 'true', description: 'aria-invalid="true"' },
        },
        {
          id: 't11',
          description: 'Ошибка связана с полем',
          check: { type: 'attribute', selector: '#invite-email', name: 'aria-describedby', value: 'invite-error', description: 'aria-describedby="invite-error"' },
        },
        {
          id: 't12',
          description: 'Текст ошибки понятен',
          check: { type: 'text', selector: '#invite-error', contains: 'Введите email', description: '#invite-error содержит «Введите email»' },
        },
        {
          id: 't13',
          description: 'Нет ошибок в консоли',
          check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' },
        },
      ],
      xp: 110,
      relatedLessonId: 'vtw-lesson-accessibility',
    },
  ],
}
