import type { TerritoryBundle } from '@/types'

export const tailwindBundle: TerritoryBundle = {
  territory: {
    id: 'tailwind',
    order: 4,
    title: 'Tailwind CSS',
    subtitle: 'Современная стилизация',
    description:
      'Утилитарный CSS-фреймворк: стиль собирается из маленьких классов прямо в разметке. Учимся думать утилитами, строить адаптивные раскладки, управлять состояниями и собирать собственную дизайн-систему.',
    lore:
      'Четвёртая территория мира лежит вдоль Потока Утилит. Это не одна широкая река, а тысячи мелких ручьёв: каждый делает ровно одно дело — отступ, цвет, тень, выравнивание. По отдельности они слабы, но тот, кто научится направлять их вместе, строит интерфейсы быстрее любого каменотёса. Здесь не возводят длинных стен из селекторов: здесь плетут узор из готовых кирпичиков, и течение само подсказывает, какой взять следующим.',
    difficulty: 3,
    color: '#2dd4bf',
    accent: '#5eead4',
    icon: 'wind',
  },
  modules: [
    {
      id: 'tw-mod-utility',
      territoryId: 'tailwind',
      title: 'Utility-first мышление',
      summary: 'Философия утилит, пространство, размеры, цвет, типографика, границы и тени.',
      level: 'base',
      skills: ['tw-utility-skill', 'tw-spacing-skill', 'tw-color-type-skill', 'tw-border-shadow-skill'],
    },
    {
      id: 'tw-mod-layout',
      territoryId: 'tailwind',
      title: 'Раскладка и адаптивность',
      summary: 'Flex, Grid, позиционирование, breakpoints, состояния, тёмная тема и анимации.',
      level: 'middle',
      skills: ['tw-flex-grid-skill', 'tw-position-skill', 'tw-container-skill', 'tw-responsive-skill', 'tw-state-skill', 'tw-form-skill', 'tw-dark-skill', 'tw-motion-skill'],
    },
    {
      id: 'tw-mod-system',
      territoryId: 'tailwind',
      title: 'Система и масштаб',
      summary: 'Токены темы, @theme, компонентные паттерны, организация больших интерфейсов и дизайн-система.',
      level: 'advanced',
      skills: ['tw-theme-skill', 'tw-components-skill', 'tw-reuse-skill', 'tw-architecture-skill', 'tw-design-system-skill'],
    },
  ],
  lessons: [
    {
      id: 'tw-utility-first',
      moduleId: 'tw-mod-utility',
      territoryId: 'tailwind',
      title: 'Utility-first: стили как словарь',
      summary: 'Почему Tailwind предлагает сотни маленьких классов вместо одного большого, и как читать шкалы отступов и размеров.',
      duration: 24,
      goals: [
        'Понять философию utility-first и её компромиссы',
        'Читать шкалу отступов и применять p/m/gap/space',
        'Управлять размерами через w/h/min/max',
        'Замечать типичные ошибки начинающего',
      ],
      sections: [
        {
          type: 'text',
          title: 'Стили как словарь, а не как документ',
          body: `Utility-first — это подход, при котором внешний вид собирается из **маленьких однозадачных классов** прямо в разметке: \`flex\`, \`p-4\`, \`text-teal-600\`. Вместо того чтобы придумывать имя компоненту и писать для него отдельный CSS-файл, ты комбинируешь готовые утилиты.

Класс \`card\` ничего не говорит о том, как выглядит элемент. Класс \`rounded-xl shadow-md p-6\` говорит всё и сразу: скругление, тень, внутренний отступ.

Главный компромисс честный: разметка становится длиннее, зато исчезают мёртвый CSS, война за специфичность и переименования классов, которые ломают стили в трёх местах сразу.`,
        },
        {
          type: 'compare',
          title: 'Два способа описать одну карточку',
          left: {
            title: 'Семантический CSS',
            body: 'Имя класса описывает сущность, стили живут отдельно. Плюс: разметка чистая и переиспользуемая. Минус: нужно придумывать имена и поддерживать файлы.',
            code: `.card {
  padding: 24px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
}`,
          },
          right: {
            title: 'Утилиты Tailwind',
            body: 'Стиль виден прямо в разметке. Плюс: нет мёртвого CSS и переименований. Минус: строка классов может стать длинной.',
            code: `<article class="rounded-xl bg-white p-6 shadow-md">
  ...
</article>`,
          },
        },
        {
          type: 'text',
          title: 'Пространство: шкала вместо магических чисел',
          body: `Отступы в Tailwind задаются шкалой: \`p-4\`, \`mt-2\`, \`gap-6\`. В v4 шкала динамическая: любое целое число умножается на переменную \`--spacing\` (по умолчанию 0.25rem). Значит, \`p-4\` = 1rem, \`p-6\` = 1.5rem, \`p-13\` = 3.25rem.

Это важнее, чем кажется: ограниченный набор ступеней делает интерфейс визуально согласованным. Ты не выбираешь «на глаз» между 13 и 14 пикселями — ты выбираешь между ступенями шкалы.

Помни про направление: \`p\` — со всех сторон, \`px\`/\`py\` — по оси, \`pt\`/\`pr\`/\`pb\`/\`pl\` — конкретная сторона, \`m\` — внешний отступ, \`gap\`/\`space-*\` — расстояние между детьми контейнера.`,
        },
        {
          type: 'table',
          title: 'Часто используемые ступени',
          head: ['Утилита', 'Значение', 'Когда использовать'],
          rows: [
            ['p-4', '1rem со всех сторон', 'Базовый padding карточек и полей'],
            ['px-4 py-2', '1rem по горизонтали, 0.5rem по вертикали', 'Кнопки и бейджи'],
            ['m-0', '0', 'Сброс отступа'],
            ['mx-auto', 'auto по горизонтали', 'Центрирование блока с ограниченной шириной'],
            ['gap-4', '1rem между элементами flex/grid', 'Расстояние без margin'],
            ['space-y-3', '0.75rem между вертикальными соседями', 'Списки и стеки'],
            ['-mt-2', '-0.5rem', 'Отрицательный отступ для наложения'],
          ],
        },
        {
          type: 'code',
          title: 'Отступы в разметке',
          language: 'html',
          code: `<section class="p-8 space-y-4">
  <h2 class="text-xl font-semibold">Заголовок</h2>
  <p class="text-slate-600">Текст абзаца.</p>

  <div class="flex gap-3">
    <button class="px-4 py-2 rounded-lg bg-teal-600 text-white">Сохранить</button>
    <button class="px-4 py-2 rounded-lg border border-slate-300">Отмена</button>
  </div>
</section>`,
          caption: 'p-8 задаёт внутренний отступ секции, space-y-4 разводит строки по вертикали, gap-3 разводит кнопки по горизонтали, px/py формируют кнопку.',
        },
        {
          type: 'text',
          title: 'Размеры: ширина, высота и их ограничения',
          body: `Утилиты размеров читаются как сокращения: \`w\` — width, \`h\` — height, \`min\`/\`max\` — ограничения, \`size\` — ширина и высота одновременно.

- \`w-full\`, \`w-1/2\`, \`w-64\` — ширина: процент от родителя, дробь, ступень шкалы.
- \`h-10\`, \`h-screen\` — высота элемента или всего экрана.
- \`min-h-screen\` — «не меньше экрана»: секция растянется под контент, но не сожмётся.
- \`max-w-md\`, \`max-w-prose\` — предел ширины: строка остаётся читаемой на широком экране.
- \`size-10\` — квадрат 2.5×2.5rem: удобно для иконок и аватаров.

Для адаптивных интерфейсов почти всегда лучше «\`w-full max-w-*\`», чем фиксированная ширина.`,
        },
        {
          type: 'code',
          title: 'Центрированная карточка с аватаром',
          language: 'html',
          code: `<div class="min-h-screen flex items-center justify-center bg-slate-50">
  <div class="w-full max-w-md p-6 rounded-2xl bg-white shadow-lg">
    <img src="avatar.png" alt="Аватар" class="size-12 rounded-full" />
    <h2 class="mt-4 text-lg font-semibold">Лина Ветрова</h2>
    <p class="mt-1 text-sm text-slate-500">Фронтенд-инженер</p>
  </div>
</div>`,
          caption: 'min-h-screen + flex центрируют карточку, w-full max-w-md делает её адаптивной, size-12 задаёт квадратный аватар.',
        },
        {
          type: 'text',
          title: 'Что происходит на сборке: класс превращается в CSS-правило',
          body: `Утилита в разметке выглядит как магия: написал \`p-4\` в HTML — и появился отступ. На самом деле Tailwind работает **на этапе сборки**. Сканер читает исходники, находит строки, похожие на известные классы, и генерирует обычный CSS-файл с правилами только для тех утилит, которые реально встретились.

Например, \`p-4\` превращается примерно в \`.p-4 { padding: calc(var(--spacing) * 4) }\`, а \`md:grid-cols-2\` — в правило внутри \`@media (min-width: 48rem)\`. Браузер получает готовый CSS: самого Tailwind в нём уже нет.

Аналогия: меню в ресторане. Ты называешь блюдо по имени (\`p-4\`), а кухня знает рецепт. Тебе не нужно перечислять ингредиенты, но полезно понимать, что окажется на тарелке.

Отсюда важное следствие: класс должен встречаться в исходнике **целой строкой**. Конструкция \`'text-' + color + '-600'\` не даст сканеру ничего: он не выполняет код.`,
        },
        {
          type: 'warning',
          title: 'Порядок классов в атрибуте не решает конфликты',
          body: `\`class="p-2 p-4"\` не означает «сначала p-2, потом p-4». Оба класса станут правилами, а победит то, которое позже стоит в **сгенерированном CSS**, а не в атрибуте. Для одного и того же свойства это лотерея, которую лучше не устраивать.

- не держи в одном элементе два класса одного свойства (\`p-4\` и \`p-6\`);
- выбирай вариант условно: \`:class="active ? 'p-6' : 'p-4'"\`;
- конфликты из разных источников решай через \`tailwind-merge\`, а не перестановкой строк в разметке.

Исключение: свойства, которые действительно складываются. \`px-4\` и \`py-2\` не конфликтуют, потому что задают разные оси.`,
        },
        {
          type: 'steps',
          title: 'Как читать длинную строку классов',
          items: [
            {
              title: '1. Раскладка',
              body: 'Сначала пойми, как элемент располагает детей: `flex`, `grid`, `block`, `hidden`. От этого зависят остальные решения.',
            },
            {
              title: '2. Коробка',
              body: 'Размеры (`w-full max-w-md`), отступы (`p-6`), границы и скругления. Здесь живёт геометрия элемента.',
            },
            {
              title: '3. Типографика',
              body: '`text-lg font-semibold leading-tight`: размер, насыщенность и межстрочный интервал.',
            },
            {
              title: '4. Цвет и поверхность',
              body: '`bg-white text-slate-900 shadow-sm`: фон, цвет текста и тень.',
            },
            {
              title: '5. Состояния и адаптив',
              body: '`hover:bg-teal-700 md:grid-cols-2 dark:bg-slate-900`: то, что меняется при взаимодействии и на разных экранах.',
            },
          ],
        },
        {
          type: 'walkthrough',
          title: 'Разбор карточки по строкам',
          language: 'html',
          code: `<article class="max-w-sm rounded-xl bg-white p-6 shadow-md">
  <img class="size-12 rounded-full" src="avatar.png" alt="Аватар" />
  <h2 class="mt-4 text-lg font-semibold text-slate-900">Лина Ветрова</h2>
  <p class="mt-1 text-sm text-slate-500">Фронтенд-инженер</p>
  <button class="mt-4 w-full rounded-lg bg-teal-600 px-4 py-2 text-white">
    Пригласить
  </button>
</article>`,
          steps: [
            {
              title: 'Коробка карточки',
              lines: [1],
              body: '`max-w-sm` ограничивает ширину, `rounded-xl` скругляет углы, `bg-white` задаёт фон, `p-6` добавляет внутренний отступ, `shadow-md` рисует тень. Каждый класс отвечает ровно за одно CSS-свойство.',
            },
            {
              title: 'Аватар',
              lines: [2],
              body: '`size-12` задаёт ширину и высоту 3rem, `rounded-full` превращает квадрат в круг. `alt` описывает картинку тем, кто её не увидит.',
            },
            {
              title: 'Имя',
              lines: [3],
              body: '`mt-4` отрывает имя от аватара, `text-lg` задаёт размер и межстрочный интервал, `font-semibold` — насыщенность, `text-slate-900` — почти чёрный цвет.',
            },
            {
              title: 'Роль',
              lines: [4],
              body: '`mt-1` держит подпись близко к имени, `text-sm` уменьшает текст, `text-slate-500` приглушает цвет, но оставляет контраст достаточным для чтения.',
            },
            {
              title: 'Кнопка и закрытие',
              lines: [5, 6, 7, 8],
              body: '`w-full` растягивает кнопку на всю карточку, `px-4 py-2` формируют её размеры, `bg-teal-600 text-white` задают контрастную пару. Текст внутри кнопки и есть её доступное имя. Закрывающий тег `</article>` завершает карточку.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Сопоставь утилиту и CSS',
          variant: 'match',
          prompt: 'Сопоставь утилиту с CSS-эффектом, который она создаёт при стандартной шкале.',
          pairs: [
            { left: 'p-4', right: 'padding: 1rem со всех сторон' },
            { left: 'mx-auto', right: 'margin-left и margin-right: auto' },
            { left: 'gap-2', right: '0.5rem между детьми flex/grid' },
            { left: 'w-full', right: 'width: 100% родителя' },
            { left: 'space-y-3', right: '0.75rem по вертикали между соседями' },
          ],
          explanation:
            '`p-4` умножает шаг шкалы 0.25rem на 4. `mx-auto` центрирует блок с ограниченной шириной. `gap` работает только между детьми контейнера, `space-y` — между соседями по вертикали. `w-full` занимает всю доступную ширину родителя.',
        },
        {
          type: 'tip',
          title: 'Одна утилита — одна ответственность',
          body: `Не спеши заменять комбинацию утилит кастомным классом. Сначала проверь, хватает ли существующей шкалы: чаще всего \`p-6 rounded-xl shadow-sm\` уже решает задачу.

Кастомный CSS оправдан, когда паттерн повторяется в десятках мест или требует того, чего утилиты не умеют: сложные эффекты, нестандартные анимации, печатные стили.`,
        },
        {
          type: 'mistake',
          title: 'Частые ошибки новичка',
          body: `- Отступы через \`margin\` у детей там, где нужен \`gap\` у родителя.
- Магические значения \`mt-[13px]\` вместо ближайшей ступени шкалы.
- \`w-[800px]\` вместо \`w-full max-w-2xl\`.
- Дублирование одинакового набора классов в десяти местах без компонента.
- Попытка «перебить» утилиту другой утилитой того же свойства без понимания порядка классов.`,
        },
        {
          type: 'exercise',
          taskId: 'tw-ex-card',
        },
      ],
      quiz: [
        {
          id: 'tw-utility-first-q1',
          question: 'Что означает подход utility-first?',
          options: [
            'Каждый CSS-класс отвечает за один конкретный стиль',
            'Каждый класс описывает целый компонент',
            'Стили пишутся только в отдельном файле',
            'CSS генерируется из JavaScript',
          ],
          correct: 0,
          explanation: 'Утилита делает одно дело (p-4, flex, text-sm), а сложный стиль получается их комбинацией.',
        },
        {
          id: 'tw-utility-first-q2',
          question: 'Какой класс добавит 1rem внутреннего отступа со всех сторон при стандартной шкале?',
          options: ['m-4', 'p-4', 'gap-4', 'w-4'],
          correct: 1,
          explanation: 'p-4 — padding 1rem: 4 × 0.25rem. m-4 — внешний отступ, gap-4 — расстояние между детьми, w-4 — ширина.',
        },
        {
          id: 'tw-utility-first-q3',
          question: 'Почему у flex-контейнера предпочитают gap, а не margin у детей?',
          options: [
            'gap работает быстрее',
            'gap задаёт расстояние между элементами, не добавляя отступов по краям контейнера',
            'margin вообще не работает во flex',
            'gap работает только в grid',
          ],
          correct: 1,
          explanation: 'margin у детей добавляет лишние отступы по краям и требует исключений, а gap действует только между элементами.',
        },
      ],
      skills: ['tw-utility-skill', 'tw-spacing-skill'],
      prerequisites: [],
      xp: 50,
    },
    {
      id: 'tw-color-type-borders',
      moduleId: 'tw-mod-utility',
      territoryId: 'tailwind',
      title: 'Цвет, типографика и поверхность',
      summary: 'Палитра от 50 до 950, прозрачность через слэш, шкала текста и шрифтов, границы, радиусы, тени и кольца фокуса.',
      duration: 24,
      goals: [
        'Осознанно выбирать оттенки палитры под роли интерфейса',
        'Управлять прозрачностью и контрастом',
        'Собирать типографическую иерархию',
        'Оформлять поверхности: границы, радиусы, тени, ring',
      ],
      sections: [
        {
          type: 'text',
          title: 'Цветовая система: оттенки как роли',
          body: `У каждой краски в Tailwind есть шкала от 50 до 950: чем больше число, тем темнее оттенок. Это не «красивые номера», а роли: 50–100 для лёгких фонов, 500 для акцентов, 600–700 для текста на светлом, 900–950 для заголовков и тёмных поверхностей.

Прозрачность добавляется через слэш: \`bg-teal-500/20\`, \`text-slate-900/70\`, \`border-black/5\`. Это позволяет строить полупрозрачные слои поверх фонов без новых цветов.`,
        },
        {
          type: 'code',
          title: 'Цвет в контексте',
          language: 'html',
          code: `<div class="bg-teal-50 border border-teal-200 rounded-lg p-4">
  <p class="text-teal-900 font-semibold">Успех</p>
  <p class="text-teal-700/80">Второстепенный текст внутри плашки.</p>
</div>

<span class="bg-slate-900/60 text-white px-2 py-1 rounded">
  Полупрозрачная метка
</span>`,
          caption: 'Фон — самый светлый оттенок, граница — на ступень темнее, текст — тёмный. Такой набор читается как «статус», а не как случайные цвета.',
        },
        {
          type: 'table',
          title: 'Роли цвета в интерфейсе',
          head: ['Роль', 'Типичные классы', 'Совет'],
          rows: [
            ['Фон страницы', 'bg-slate-50, bg-white', 'Не чисто белый, если карточки тоже белые'],
            ['Основной текст', 'text-slate-900', 'Максимальный контраст для заголовков'],
            ['Второстепенный текст', 'text-slate-500', 'Только для подписей, не для длинного чтения'],
            ['Акцент', 'bg-teal-500, text-teal-600', 'Один акцент на экран'],
            ['Ошибка', 'bg-rose-50, text-rose-600', 'Всегда дублируй смысл текстом'],
            ['Граница', 'border-slate-200', 'Тонкая граница + мягкая тень = карточка'],
          ],
        },
        {
          type: 'text',
          title: 'Типографика: иерархия из ступеней',
          body: `Типографика в Tailwind тоже утилитарна: \`text-xs\` … \`text-9xl\` задают размер и межстрочный интервал по умолчанию, \`font-*\` управляет насыщенностью, \`leading-*\` межстрочным, \`tracking-*\` межбуквенным.

Иерархия строится не «на глаз», а из ограниченного набора ступеней: заголовок, подзаголовок, основной текст, подпись, метка. Пяти уровней почти всегда достаточно. \`text-balance\` улучшает переносы в заголовках, \`text-pretty\` — в коротких абзацах, \`line-clamp-2\` обрезает длинный текст карточки.`,
        },
        {
          type: 'code',
          title: 'Иерархия текста',
          language: 'html',
          code: `<h1 class="text-3xl font-bold tracking-tight text-slate-900">
  Поток утилит
</h1>
<p class="mt-2 text-base leading-relaxed text-slate-600">
  Длинный текст, который должен читаться легко даже на узком экране.
</p>
<p class="text-sm font-medium uppercase tracking-wide text-teal-700">
  Метка раздела
</p>`,
          caption: 'Размер + насыщенность + цвет вместе создают уровень. Одного размера шрифта для иерархии недостаточно.',
        },
        {
          type: 'warning',
          title: 'Контраст важнее вкуса',
          body: `Светло-серый текст на белом (\`text-slate-400\`) выглядит воздушно, но плохо читается и проваливает требования WCAG для обычного текста. Держи основной текст в диапазоне \`text-slate-600\`–\`text-slate-900\`, а цветные акценты оставь для деталей.

И никогда не передавай смысл только цветом: к ошибке добавь текст или иконку, к статусу — подпись.`,
        },
        {
          type: 'text',
          title: 'Поверхность: граница, радиус, тень, кольцо',
          body: `Поверхность складывается из четырёх слоёв: граница (\`border\`), радиус (\`rounded\`), тень (\`shadow\`) и иногда кольцо (\`ring\`). Тонкая граница плюс мягкая тень дают «карточку», \`ring-*\` удобен для состояния фокуса и аккуратного выделения.

Тени в Tailwind идут шкалой от почти незаметной до драматичной. Для интерфейсов обычно достаточно \`shadow-sm\`–\`shadow-lg\`; тяжёлые тени хороши на демо-стендах, но в плотном интерфейсе быстро превращаются в грязь.`,
        },
        {
          type: 'code',
          title: 'Карточка и кнопка с фокусом',
          language: 'html',
          code: `<article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <h3 class="text-lg font-semibold text-slate-900">Карточка</h3>
  <p class="mt-1 text-sm text-slate-500">Тень мягкая, граница тонкая.</p>
</article>

<button class="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-white
               hover:bg-teal-700
               focus-visible:outline-none focus-visible:ring-2
               focus-visible:ring-teal-400 focus-visible:ring-offset-2">
  Кнопка
</button>`,
          caption: 'ring-offset-2 добавляет зазор между кнопкой и кольцом фокуса — индикатор остаётся заметным на любом фоне.',
        },
        {
          type: 'text',
          title: 'text-sm делает две вещи сразу',
          body: `\`text-sm\` задаёт не только размер шрифта, но и межстрочный интервал под него. Поэтому текст выглядит собранно без ручной настройки.

Если нужен другой интервал, его переопределяют:
- \`leading-relaxed\` для длинных абзацев;
- \`leading-none\` для крупных заголовков;
- \`text-sm/6\` — короткая запись «размер/межстрочный».

Аналогия: размер обуви и стелька. \`text-sm\` подбирает пару «размер + стелька по умолчанию», а \`leading-*\` позволяет заменить стельку под задачу.`,
        },
        {
          type: 'compare',
          title: 'border или ring: чем обвести элемент',
          left: {
            title: 'border',
            body: 'Часть коробки: влияет на размеры и сдвигает содержимое. Подходит для статичной границы карточки или поля ввода.',
            code: '<div class="border border-slate-200 rounded-lg">...</div>',
          },
          right: {
            title: 'ring',
            body: 'Кольцо рисуется поверх элемента и не занимает места в раскладке. Главный инструмент фокуса и аккуратного выделения.',
            code: '<button class="ring-2 ring-teal-400 ring-offset-2">...</button>',
          },
        },
        {
          type: 'mistake',
          title: 'border, border-* и ring-*: кто за что отвечает',
          body: `\`border\` задаёт **толщину и стиль** (1px solid), а цвет берётся из \`currentColor\` или \`border-*\`. Поэтому:

- \`border border-slate-200\` — видимая серая рамка;
- \`border-slate-200\` без \`border\` — ничего, ширина остаётся 0;
- \`border\` без цвета на тёмном фоне может слиться с текстом.

То же с \`ring\`: \`ring-2\` задаёт толщину, \`ring-teal-400\` — цвет. А \`shadow\` уже включает цвет и размытие, его не нужно «раскрашивать» отдельно.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор плашки успеха по строкам',
          language: 'html',
          code: `<div class="rounded-xl border border-teal-200 bg-teal-50 p-4">
  <p class="text-sm font-semibold text-teal-900">Успех</p>
  <p class="mt-1 text-teal-700/80">Изменения сохранены.</p>
  <button class="mt-3 rounded-lg bg-teal-600 px-3 py-1.5 text-sm text-white
                 hover:bg-teal-700 focus-visible:ring-2 focus-visible:ring-teal-400">
    Понятно
  </button>
</div>`,
          steps: [
            {
              title: 'Поверхность',
              lines: [1],
              body: '`rounded-xl` скругляет, `border` задаёт рамку в 1px, `border-teal-200` её красит, `bg-teal-50` делает самый светлый фон, `p-4` добавляет воздух внутри.',
            },
            {
              title: 'Заголовок статуса',
              lines: [2],
              body: '`text-sm` уменьшает размер, `font-semibold` делает текст плотнее, `text-teal-900` даёт максимальный контраст на светлом фоне.',
            },
            {
              title: 'Второстепенный текст',
              lines: [3],
              body: '`mt-1` отделяет подпись от заголовка, а `/80` после цвета включает 80% непрозрачности. Смысл остаётся, акцент снижается.',
            },
            {
              title: 'Кнопка: база и состояния',
              lines: [4, 5],
              body: 'База: `bg-teal-600`, `text-white`, `px-3 py-1.5`, `text-sm`. Затем `hover:bg-teal-700` темнит фон при наведении, а `focus-visible:ring-2` с цветом кольца показывает фокус с клавиатуры.',
            },
            {
              title: 'Текст и закрытие',
              lines: [6, 7, 8],
              body: 'Надпись «Понятно» становится доступным именем кнопки. `</button>` и `</div>` закрывают вложенные элементы: разметка должна оставаться деревом.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Выбери стиль подписи',
          variant: 'predict',
          prompt: 'Какой набор классов лучше всего подходит для второстепенной подписи под заголовком?',
          options: [
            'text-sm text-slate-500',
            'text-2xl font-bold text-slate-900',
            'text-xs uppercase tracking-widest text-white',
            'text-sm text-teal-600/20',
          ],
          correct: 0,
          explanation:
            'Подпись должна быть мельче основного текста и менее акцентной, но оставаться читаемой. Вариант 2 — это заголовок, вариант 3 — метка на тёмном фоне, вариант 4 слишком прозрачен и теряет контраст.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: карточка на обычном CSS',
          description:
            'Демо на обычном CSS, чтобы стиль не зависел от компилятора Tailwind. Эквивалент: `max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm` для карточки, `mb-2 text-lg font-semibold tracking-tight` для заголовка и `text-sm leading-relaxed text-slate-500` для текста.',
          html: `<article class="card">
  <h3>Поток Утилит</h3>
  <p>Карточка собрана обычным CSS. Сравни классы в описании с тем, что видишь.</p>
</article>`,
          css: `body { margin: 0; padding: 24px; background: #f8fafc; font-family: system-ui, sans-serif; }
.card {
  max-width: 320px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.06);
}
.card h3 { margin: 0 0 8px; font-size: 1.125rem; font-weight: 600; letter-spacing: -0.01em; }
.card p { margin: 0; color: #64748b; font-size: 0.875rem; line-height: 1.6; }`,
        },
      ],
      quiz: [
        {
          id: 'tw-color-type-borders-q1',
          question: 'Что означает bg-teal-500/40?',
          options: [
            'Фон teal-500 с прозрачностью 40%',
            'Цвет с индексом 40',
            'Отступ 40px',
            'Размытие 40px',
          ],
          correct: 0,
          explanation: 'Слэш после цвета добавляет модификатор прозрачности: /40 — 40% непрозрачности.',
        },
        {
          id: 'tw-color-type-borders-q2',
          question: 'Какой класс управляет межстрочным интервалом?',
          options: ['tracking-wide', 'leading-relaxed', 'text-lg', 'font-semibold'],
          correct: 1,
          explanation: 'leading-* задаёт line-height. tracking-* отвечает за межбуквенное расстояние, text-lg — за размер.',
        },
        {
          id: 'tw-color-type-borders-q3',
          question: 'Для чего чаще всего используют ring-2?',
          options: [
            'Для внешней тени карточки',
            'Для видимого кольца фокуса',
            'Для рамки таблицы',
            'Для скругления углов',
          ],
          correct: 1,
          explanation: 'ring рисует кольцо поверх border и удобен как индикатор фокуса: оно не сдвигает макет.',
        },
      ],
      skills: ['tw-color-type-skill', 'tw-border-shadow-skill'],
      prerequisites: ['tw-utility-first'],
      xp: 50,
    },
    {
      id: 'tw-flex-grid',
      moduleId: 'tw-mod-layout',
      territoryId: 'tailwind',
      title: 'Flex, Grid и позиционирование',
      summary: 'Выбираем правильный инструмент раскладки и ставим элементы точно: оси, сетка, absolute, sticky, z-index.',
      duration: 28,
      goals: [
        'Различать задачи Flexbox и Grid',
        'Строить типовые раскладки без лишних обёрток',
        'Позиционировать элементы и управлять слоями',
      ],
      sections: [
        {
          type: 'text',
          title: 'Один инструмент на задачу',
          body: `Flexbox и Grid решают разные задачи. Flex выстраивает элементы в **одну ось** и отлично распределяет пространство внутри строки или колонки. Grid задаёт **двумерную сетку** строк и колонок и подходит для макетов страниц, дашбордов и галерей.

Правило-эвристика: если думаешь «в ряд или в колонку и выровнять» — flex; если «сетка из N колонок и K строк» — grid. Смешивать их нормально: grid для страницы, flex внутри карточки.`,
        },
        {
          type: 'code',
          title: 'Flex: шапка с навигацией',
          language: 'html',
          code: `<header class="flex items-center justify-between gap-4 px-6 py-4">
  <a href="/" class="text-lg font-bold">Академия</a>
  <nav class="flex items-center gap-2">
    <a href="#" class="rounded-md px-3 py-2 hover:bg-slate-100">Территории</a>
    <a href="#" class="rounded-md px-3 py-2 hover:bg-slate-100">Профиль</a>
  </nav>
</header>`,
          caption: 'items-center выравнивает по поперечной оси, justify-between разносит края, gap-4 не даёт элементам слипнуться.',
        },
        {
          type: 'table',
          title: 'Шпаргалка по осям',
          head: ['Задача', 'Flex', 'Grid'],
          rows: [
            ['Выстроить элементы в ряд', 'flex (по умолчанию flex-row)', 'grid-flow-col'],
            ['Выстроить в колонку', 'flex flex-col', 'grid с одной колонкой'],
            ['Выровнять по вертикали', 'items-center', 'items-center'],
            ['Разнести края', 'justify-between', 'justify-between'],
            ['Равные колонки', 'flex-1 у детей', 'grid grid-cols-3'],
            ['Элемент на две колонки', 'осложняется', 'col-span-2'],
            ['Расстояние между детьми', 'gap-*', 'gap-*'],
          ],
        },
        {
          type: 'code',
          title: 'Grid: адаптивная сетка карточек',
          language: 'html',
          code: `<section class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
  <article class="rounded-xl bg-white p-6 shadow-sm xl:col-span-2">
    Большая карточка
  </article>
  <article class="rounded-xl bg-white p-6 shadow-sm">Карточка</article>
  <article class="rounded-xl bg-white p-6 shadow-sm">Карточка</article>
</section>`,
          caption: 'Одна колонка на мобильном, две с md, четыре с xl. col-span-2 растягивает первую карточку на две колонки только там, где сетка уже широкая.',
        },
        {
          type: 'text',
          title: 'Позиционирование и слои',
          body: `Позиционирование включается парой утилит: \`relative\` на родителе создаёт контекст, \`absolute\` на ребёнке вынимает его из потока. Дальше \`top-0 right-0 inset-0\` задают координаты, а \`z-10\` управляет порядком наложения.

\`fixed\` прибивает элемент к viewport (модалки, плавающие кнопки), \`sticky\` удерживает его при скролле внутри родителя (оглавление, шапка таблицы).`,
        },
        {
          type: 'code',
          title: 'Бейдж на изображении и липкое оглавление',
          language: 'html',
          code: `<div class="relative overflow-hidden rounded-2xl">
  <img src="cover.jpg" alt="" class="h-48 w-full object-cover" />
  <span class="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
    Новое
  </span>
</div>

<aside class="sticky top-6">Оглавление</aside>`,
          caption: 'Без relative у обёртки бейдж улетел бы к ближайшему позиционированному предку или к странице.',
        },
        {
          type: 'tip',
          title: 'min-w-0 спасает flex-детей',
          body: `Flex-элемент по умолчанию не сжимается ниже своего содержимого, поэтому \`truncate\` на длинном тексте иногда «не работает». Добавь \`min-w-0\` сжимаемому элементу, а соседней кнопке \`shrink-0\` — и текст начнёт обрезаться с многоточием, не выдавливая кнопку за край.`,
        },
        {
          type: 'text',
          title: 'Как flex распределяет место: grow, shrink и basis',
          body: `Flex распределяет свободное место по трём параметрам: \`grow\` (сколько элемент может забрать), \`shrink\` (насколько может сжаться) и \`basis\` (с чего начинает).

- \`flex-1\` = \`flex: 1 1 0%\`: дети делят место поровну, исходная ширина игнорируется.
- \`grow\` = \`flex-grow: 1\`: элемент получает свободное место, но отталкивается от своего размера.
- \`shrink-0\`: «не сжимай меня» — для кнопок и иконок.
- \`basis-1/3\`: стартовая доля до распределения.

Аналогия: маршрутка. \`basis\` — сколько мест уже занято, а \`grow\` и \`shrink\` решают, как перераспределить свободные места между пассажирами.`,
        },
        {
          type: 'compare',
          title: 'flex-1 против w-full',
          left: {
            title: 'flex-1',
            body: 'Делит свободное место с соседями. В строке из двух детей каждый получит половину, и ничего не вылезет за край.',
            code: '<div class="flex gap-2">\n  <div class="flex-1">A</div>\n  <div class="flex-1">B</div>\n</div>',
          },
          right: {
            title: 'w-full',
            body: 'Просит всю ширину родителя и выдавливает соседей: в flex-строке это часто заканчивается переполнением.',
            code: '<div class="flex gap-2">\n  <div class="w-full">A</div>\n  <div>B</div>\n</div>',
          },
        },
        {
          type: 'warning',
          title: 'justify-* и items-* легко перепутать',
          body: `\`justify-*\` работает по **главной** оси, \`items-*\` — по **поперечной**. В \`flex-row\` главная ось горизонтальна: \`justify-center\` центрирует по горизонтали, \`items-center\` — по вертикали. В \`flex-col\` оси меняются местами, и многие команды неожиданно «перестают работать».

Если сомневаешься, задай себе вопрос: «я двигаю элементы вдоль строки или поперёк неё?»`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор карточки с бейджем по строкам',
          language: 'html',
          code: `<div class="relative overflow-hidden rounded-2xl">
  <img src="cover.jpg" alt="" class="h-48 w-full object-cover" />
  <span class="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
    Новое
  </span>
</div>`,
          steps: [
            {
              title: 'Контекст позиционирования',
              lines: [1],
              body: '`relative` делает обёртку точкой отсчёта для absolute-детей. `overflow-hidden` обрезает всё, что выйдет за скруглённые края, а `rounded-2xl` задаёт эти края.',
            },
            {
              title: 'Картинка',
              lines: [2],
              body: '`h-48` фиксирует высоту, `w-full` растягивает по ширине, `object-cover` заполняет область без искажений: лишнее обрезается.',
            },
            {
              title: 'Бейдж',
              lines: [3],
              body: '`absolute` вынимает элемент из потока. `right-3 top-3` отсчитывают координаты от ближайшего позиционированного предка — нашей обёртки. `bg-black/60` даёт полупрозрачную подложку.',
            },
            {
              title: 'Содержимое и закрытие',
              lines: [4, 5, 6],
              body: 'Текст «Новое» остаётся внутри бейджа. Закрывающие теги возвращают нас на уровень выше: без них браузер сам «починит» дерево, но по своим правилам.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди потерянную утилиту',
          variant: 'find-bug',
          prompt: 'Бейдж должен стоять в правом верхнем углу картинки, но улетает к краю страницы. Найди строку, в которой потеряна нужная утилита.',
          code: `<div class="rounded-2xl p-4">
  <img src="cover.jpg" alt="" class="h-48 w-full rounded-xl object-cover" />
  <span class="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
    Новое
  </span>
</div>`,
          language: 'html',
          buggyLine: 1,
          explanation:
            'У обёртки нет `relative`, поэтому absolute-бейдж ищет ближайшего позиционированного предка выше — вплоть до страницы. Достаточно добавить `relative` к строке 1, и `right-3 top-3` начнут отсчитываться от карточки.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: макет на обычном CSS',
          description:
            'Демо повторяет идею обычным CSS. Эквивалент на Tailwind: `grid gap-4 md:grid-cols-[2fr_1fr]` для контейнера и `rounded-xl border border-slate-200 bg-white p-6` для панелей. На мобильном одна колонка, с md — две.',
          html: `<div class="layout">
  <main class="panel">Основная область</main>
  <aside class="panel">Боковая панель</aside>
</div>`,
          css: `body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #f8fafc; }
.layout { display: grid; gap: 16px; }
@media (min-width: 768px) {
  .layout { grid-template-columns: 2fr 1fr; }
}
.panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; }`,
        },
        {
          type: 'mistake',
          title: 'Частые ошибки раскладки',
          body: `- \`absolute\` без \`relative\` у родителя: элемент улетает к ближайшему позиционированному предку.
- Фиксированная высота секции с контентом: лучше \`min-h-*\`.
- \`margin\` между элементами вместо \`gap\`.
- \`grid-cols-3\` без учёта узкого экрана: начинай с одной колонки и расширяй префиксами.
- \`z-50\` везде: порядок слоёв должен быть системой, а не гонкой вооружений.`,
        },
      ],
      quiz: [
        {
          id: 'tw-flex-grid-q1',
          question: 'Когда Grid уместнее Flex?',
          options: [
            'Когда нужно выровнять элементы в одну строку',
            'Когда нужна двумерная сетка строк и колонок',
            'Когда нужен только вертикальный список',
            'Когда элементов больше десяти',
          ],
          correct: 1,
          explanation: 'Grid управляет сразу двумя осями и позволяет элементам занимать несколько ячеек. Flex — инструмент одной оси.',
        },
        {
          id: 'tw-flex-grid-q2',
          question: 'Какой класс разнесёт элементы по краям по главной оси?',
          options: ['justify-center', 'justify-between', 'items-center', 'content-between'],
          correct: 1,
          explanation: 'justify-* работает по главной оси. justify-between прижимает первый элемент к началу, последний к концу.',
        },
        {
          id: 'tw-flex-grid-q3',
          question: 'Что нужно родителю, чтобы absolute-ребёнок позиционировался относительно него?',
          options: ['static', 'relative (или любой нестатический position)', 'flex', 'z-10'],
          correct: 1,
          explanation: 'absolute ищет ближайшего предка с position, отличным от static. relative — самый частый выбор.',
        },
      ],
      skills: ['tw-flex-grid-skill', 'tw-position-skill'],
      prerequisites: ['tw-utility-first'],
      xp: 60,
    },
    {
      id: 'tw-layout-position',
      moduleId: 'tw-mod-layout',
      territoryId: 'tailwind',
      title: 'Раскладка и позиционирование',
      summary: 'display, position, inset, z-index, overflow, aspect-ratio, object-fit и container queries: как элемент занимает место в потоке и слой в интерфейсе.',
      duration: 30,
      goals: [
        'Читать display-утилиты и понимать, как элемент участвует в потоке',
        'Осознанно выбирать position и управлять inset и z-index',
        'Обрезать и масштабировать медиа через overflow, aspect-ratio и object-fit',
        'Строить container queries на @container в v4',
        'Узнавать практические паттерны: sticky header, бейдж поверх карточки, изображение без искажений',
      ],
      sections: [
        {
          type: 'text',
          title: 'display решает, как элемент живёт в потоке',
          body: `Каждый элемент по умолчанию участвует в **потоке**: браузер расставляет блоки сверху вниз, а строчные элементы — слева направо внутри строки. Утилиты display меняют это поведение одним CSS-свойством:

- \`block\` — элемент занимает всю доступную ширину и начинает новую строку;
- \`inline\` — ведёт себя как слово в тексте: ширина по содержимому, вертикальные отступы строку не раздвигают;
- \`inline-block\` — как inline, но принимает ширину и высоту;
- \`flex\` и \`grid\` — превращают элемент в контейнер раскладки для детей;
- \`hidden\` — это \`display: none\`: элемент исчезает из вида, из потока и из дерева доступности.

Tailwind не изобретает новых CSS-свойств: \`flex\` компилируется в \`.flex { display: flex }\`, а \`hidden\` — в \`.hidden { display: none }\`. Поэтому полезно знать обычный CSS: утилита почти всегда короткое имя для знакомого правила.`,
        },
        {
          type: 'table',
          title: 'display-утилиты и их CSS',
          head: ['Утилита', 'CSS', 'Что происходит'],
          rows: [
            ['block', 'display: block', 'Новая строка, ширина на весь родитель'],
            ['inline', 'display: inline', 'Как слово в тексте, без ширины и высоты'],
            ['inline-flex', 'display: inline-flex', 'Flex-контейнер, который ведёт себя как слово'],
            ['flex', 'display: flex', 'Контейнер одной оси для детей'],
            ['grid', 'display: grid', 'Двумерная сетка для детей'],
            ['hidden', 'display: none', 'Убран из макета и дерева доступности'],
            ['contents', 'display: contents', 'Сам элемент исчезает, дети остаются в потоке'],
          ],
        },
        {
          type: 'text',
          title: 'position: где элемент стоит',
          body: `\`position\` отвечает не за место в потоке, а за систему координат.

- \`static\` (по умолчанию) — обычный поток, \`top\`/\`left\` игнорируются.
- \`relative\` — элемент остаётся на своём месте, но \`inset-*\` сдвигают его визуально, а дети с \`absolute\` начинают отсчёт от него.
- \`absolute\` — элемент вынимается из потока и позиционируется относительно ближайшего предка с position, отличным от static.
- \`fixed\` — относительно окна браузера: элемент не скроллится вместе со страницей.
- \`sticky\` — гибрид: ведёт себя как relative, пока не достигнет заданной границы (\`top-0\`), и «прилипает» внутри родителя.

Ключевая мысль: \`absolute\` без \`relative\` у родителя улетит к краю страницы. Это самая частая ошибка новичка.`,
        },
        {
          type: 'code',
          title: 'Относительная точка отсчёта',
          language: 'html',
          code: `<div class="relative rounded-xl border p-4">
  <span class="absolute right-2 top-2 rounded bg-teal-600 px-2 py-1 text-xs text-white">
    4 урока
  </span>
  <h3 class="pr-16 text-lg font-semibold">Поток утилит</h3>
  <p class="mt-1 text-sm text-slate-500">Бейдж прижат к углу карточки.</p>
</div>`,
          caption: 'relative на карточке делает её точкой отсчёта; absolute снимает бейдж с потока; right-2 top-2 задают координаты; pr-16 оставляет заголовку место, чтобы текст не заезжал под бейдж.',
        },
        {
          type: 'text',
          title: 'inset и z-index: координаты и слои',
          body: `\`inset-*\` задаёт координаты сразу со всех сторон: \`inset-0\` растягивает абсолютный элемент на весь родитель, \`inset-x-4\` задаёт только левый и правый отступ. Логические варианты \`start-*\` и \`end-*\` уважают направление текста (слева направо или справа налево), поэтому для локализуемых интерфейсов они лучше \`left-*\`/\`right-*\`.

\`z-index\` управляет порядком наложения: \`z-10\` выше \`z-0\`, \`z-50\` выше \`z-20\`. Но работает он только у элементов, которые участвуют в слоях: позиционированных или детей flex/grid. И ещё один нюанс: \`z-10\` не «победит» соседа с \`z-20\` из другого контекста наложения (stacking context) — например, если родитель создал свой слой через \`transform\`, \`opacity-90\` или \`isolate\`.`,
        },
        {
          type: 'text',
          title: 'overflow: что делать с лишним',
          body: `\`overflow-hidden\` обрезает всё, что выходит за границы элемента, \`overflow-auto\` добавляет скролл только при необходимости, \`overflow-x-auto\` разрешает горизонтальную прокрутку. Для карточек с картинками и бейджами \`overflow-hidden\` обязателен: иначе бейдж или изображение вылезут за скруглённые углы.

\`overflow-hidden\` также создаёт новый контекст форматирования: внутренние отступы и обтекание перестают «протекать» наружу. Побочный эффект: он ломает \`sticky\` у потомков, если тот рассчитывал на скролл страницы. Если липкая шапка перестала липнуть, проверь \`overflow\` у родителей.`,
        },
        {
          type: 'text',
          title: 'aspect-ratio и object-fit: медиа без искажений',
          body: `Картинка по умолчанию занимает свои натуральные пропорции. Если задать только \`w-full h-48\`, изображение растянется и исказится.

- \`aspect-video\` (16 / 9), \`aspect-square\` (1 / 1), \`aspect-[4/3]\` задают пропорцию контейнера.
- \`object-cover\` заполняет область целиком, обрезая лишнее: пропорции сохраняются.
- \`object-contain\` вписывает изображение целиком, оставляя пустые поля.
- \`object-center\`, \`object-top\` управляют точкой обрезки.

Правило: \`aspect-*\` задаёт рамку, \`object-*\` решает, как содержимое в неё вписать. Для обложек почти всегда нужен \`object-cover\`.`,
        },
        {
          type: 'text',
          title: 'Container queries: адаптивность по размеру контейнера',
          body: `Breakpoints (\`md:\`) реагируют на ширину **окна**. Но карточка в сайдбаре и карточка на весь экран имеют одинаковую ширину окна и разную ширину себя. Container queries решают эту проблему: стиль зависит от размера ближайшего контейнера.

В v4 это встроено:
- \`@container\` помечает элемент как контейнер (\`container-type: inline-size\`);
- варианты \`@sm:\`, \`@md:\`, \`@lg:\` применяются по ширине контейнера, а не экрана;
- \`@max-md:\` ограничивает сверху;
- именованный контейнер: \`@container/sidebar\` и \`@md/sidebar:grid-cols-2\`.

Шкала контейнеров своя: \`@sm\` = 24rem, \`@md\` = 28rem, \`@lg\` = 32rem. Другие значения задаются токенами \`--container-*\`.`,
        },
        {
          type: 'code',
          title: 'Одна карточка, два контекста',
          language: 'html',
          code: `<div class="@container">
  <div class="grid grid-cols-1 gap-3 @sm:grid-cols-2">
    <img src="cover.jpg" alt="" class="aspect-square w-full rounded-lg object-cover" />
    <div>
      <h3 class="font-semibold">Поток</h3>
      <p class="text-sm text-slate-500">Сетка меняется по ширине карточки.</p>
    </div>
  </div>
</div>`,
          caption: 'В узком сайдбаре карточка останется в одну колонку, в широком контейнере @sm включит две колонки. Ширина окна при этом не меняется.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор бейджа поверх обложки',
          language: 'html',
          code: `<div class="relative overflow-hidden rounded-2xl">
  <img src="cover.jpg" alt="" class="aspect-video w-full object-cover" />
  <span class="absolute inset-x-3 bottom-3 z-10 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
    Новое
  </span>
</div>`,
          steps: [
            {
              title: 'Точка отсчёта и обрезка',
              lines: [1],
              body: '`relative` делает обёртку точкой отсчёта для абсолютных детей. `overflow-hidden` обрезает всё, что выйдет за скруглённые края, а `rounded-2xl` задаёт эти края.',
            },
            {
              title: 'Медиа без искажений',
              lines: [2],
              body: '`aspect-video` фиксирует пропорцию 16:9, `w-full` тянет по ширине, `object-cover` заполняет рамку и обрезает лишнее. Высота больше не задаётся вручную — она следует из ширины.',
            },
            {
              title: 'Бейдж',
              lines: [3],
              body: '`absolute` вынимает элемент из потока. `inset-x-3 bottom-3` задаёт отступы по бокам и снизу от ближайшего позиционированного предка. `z-10` страхует: если у изображения появится свой слой (transform, opacity), бейдж останется сверху. `bg-black/60` даёт полупрозрачную подложку.',
            },
            {
              title: 'Содержимое и закрытие',
              lines: [4, 5, 6],
              body: 'Текст «Новое» остаётся внутри бейджа. Закрывающие теги возвращают нас на уровень выше: `</span>` закрывает бейдж, `</div>` — карточку.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Почему шапка не липнет',
          variant: 'find-bug',
          prompt: 'Шапка должна оставаться сверху при прокрутке, но ведёт себя как обычный блок. Найди строку с ошибкой.',
          code: `<header class="sticky z-20 border-b bg-white px-4 py-3">
  <h1 class="text-lg font-semibold">Поток</h1>
</header>
<main class="space-y-4 p-4">
  <p>Прокрути страницу: шапка должна остаться сверху.</p>
</main>`,
          language: 'html',
          buggyLine: 1,
          explanation:
            'У `sticky` нет `top-0`, поэтому ему не к чему прилипать: без порога он ведёт себя как `relative`. Добавь `top-0` к строке 1. И проверь, что у родителей нет `overflow-hidden` — он тоже ломает `sticky`.',
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с container query',
          language: 'tailwind',
          html: `<div class="p-4">
  <div class="@container resize-x overflow-auto rounded-2xl border bg-white p-4">
    <div class="grid grid-cols-1 gap-4 @sm:grid-cols-2">
      <div class="aspect-square rounded-xl bg-linear-to-br from-teal-400 to-teal-700"></div>
      <div>
        <h3 class="font-semibold">Поток</h3>
        <p class="text-sm text-slate-500">Потяни за правый край контейнера: сетка перестроится по его ширине.</p>
      </div>
    </div>
  </div>
</div>`,
          note: 'Меняй @sm на @md или добавь @max-sm:hidden к параграфу. Обрати внимание: окно превью не меняется, а раскладка внутри контейнера — да.',
        },
      ],
      quiz: [
        {
          id: 'tw-layout-position-q1',
          question: 'Что делает утилита hidden?',
          options: [
            'display: none — убирает элемент из макета и дерева доступности',
            'visibility: hidden — оставляет место',
            'opacity: 0 — прячет только визуально',
            'Скрывает только детей элемента',
          ],
          correct: 0,
          explanation: 'hidden компилируется в display: none. visibility: hidden оставляет место в макете, а opacity: 0 оставляет элемент доступным для фокуса и скринридера.',
        },
        {
          id: 'tw-layout-position-q2',
          question: 'Относительно чего позиционируется absolute-элемент?',
          options: [
            'Всегда относительно окна браузера',
            'Относительно ближайшего предка с position, отличным от static',
            'Относительно первого соседа',
            'Относительно ближайшего flex-контейнера',
          ],
          correct: 1,
          explanation: 'absolute ищет содержащий блок: ближайшего позиционированного предка. Если такого нет, отсчёт идёт от начального содержащего блока страницы.',
        },
        {
          id: 'tw-layout-position-q3',
          question: 'Зачем связка aspect-video и object-cover для обложки?',
          options: [
            'Чтобы картинка растянулась на всю высоту',
            'Чтобы рамка держала пропорцию 16:9, а изображение заполнило её без искажений с обрезкой',
            'Чтобы изображение стало круглым',
            'Чтобы отключить загрузку изображения',
          ],
          correct: 1,
          explanation: 'aspect-* задаёт пропорцию контейнера, object-cover вписывает содержимое с сохранением пропорций и обрезкой лишнего.',
        },
        {
          id: 'tw-layout-position-q4',
          question: 'Чем @md: отличается от md:?',
          options: [
            '@md: реагирует на ширину ближайшего контейнера, md: — на ширину окна',
            'Ничем, это синонимы',
            '@md: работает только в тёмной теме',
            'md: работает только с grid',
          ],
          correct: 0,
          explanation: 'md: — медиазапрос по окну. @md: — container query по размеру контейнера, помеченного @container.',
        },
      ],
      skills: ['tw-position-skill', 'tw-container-skill'],
      prerequisites: ['tw-flex-grid'],
      xp: 70,
    },
    {
      id: 'tw-responsive-states',
      moduleId: 'tw-mod-layout',
      territoryId: 'tailwind',
      title: 'Адаптивность, состояния и движение',
      summary: 'Mobile-first breakpoints, hover/focus/active/disabled, тёмная тема и аккуратные переходы без вреда для доступности.',
      duration: 30,
      goals: [
        'Мыслить mobile-first и правильно ставить префиксы',
        'Оформлять интерактивные состояния',
        'Включать тёмную тему через dark-вариант',
        'Добавлять анимации, уважающие prefers-reduced-motion',
      ],
      sections: [
        {
          type: 'text',
          title: 'Mobile-first: база для маленького экрана',
          body: `Tailwind использует **mobile-first** подход: базовые классы действуют на всех экранах, а префикс \`sm:\` добавляет условие «от 640px и шире». Это значит, что мобильный стиль пишется без префикса, а расширения накладываются вверх по размеру.

Плохо: сначала написать десктопный вариант и пытаться «отменить» его на мобильном. Хорошо: одна колонка по умолчанию, две с \`md\`, три с \`xl\`.`,
        },
        {
          type: 'code',
          title: 'Сетка, которая растёт вместе с экраном',
          language: 'html',
          code: `<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
  <div class="p-4 sm:p-6">Карточка</div>
</div>

<h1 class="text-2xl sm:text-3xl lg:text-5xl">Поток</h1>`,
          caption: 'Префиксы работают как min-width: указанный стиль действует на этом размере и всех больших.',
        },
        {
          type: 'table',
          title: 'Стандартные breakpoints',
          head: ['Префикс', 'От ширины', 'Типичное применение'],
          rows: [
            ['sm:', '640px / 40rem', 'Крупный телефон, узкий планшет'],
            ['md:', '768px / 48rem', 'Планшет, две колонки'],
            ['lg:', '1024px / 64rem', 'Ноутбук, сайдбар'],
            ['xl:', '1280px / 80rem', 'Десктоп, три-четыре колонки'],
            ['2xl:', '1536px / 96rem', 'Широкие экраны'],
          ],
        },
        {
          type: 'text',
          title: 'Состояния и переходы',
          body: `Интерактивные состояния добавляются префиксами: \`hover:\`, \`focus:\`, \`focus-visible:\`, \`active:\`, \`disabled:\`. Для вложенных элементов работают \`group-*\` и \`peer-*\`, для ARIA-атрибутов — \`aria-*\`, для произвольных данных — \`data-*\`.

\`focus-visible\` отличается от \`focus\` тем, что срабатывает при фокусе с клавиатуры, а не после клика мышью: это лучший выбор для кнопок и ссылок.

Переходы делают смену состояний плавной: \`transition\`, \`duration-200\`, \`ease-out\`. Анимируй только то, что дёшево для браузера: \`transform\` и \`opacity\`, а не \`width\` и \`top\`.`,
        },
        {
          type: 'code',
          title: 'Кнопка и чекбокс с состояниями',
          language: 'html',
          code: `<button class="rounded-lg bg-teal-600 px-4 py-2 text-white transition-colors
               hover:bg-teal-700 active:bg-teal-800
               disabled:cursor-not-allowed disabled:opacity-50
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
  Отправить
</button>

<label class="group flex items-center gap-3 rounded-xl border p-4 hover:border-teal-400">
  <input type="checkbox" class="peer accent-teal-600" />
  <span class="text-slate-600 peer-checked:text-teal-700">Согласен с условиями</span>
</label>`,
          caption: 'group-hover реагирует на наведение на всю метку, peer-checked перекрашивает текст после отметки чекбокса.',
        },
        {
          type: 'text',
          title: 'Тёмная тема',
          body: `Тёмная тема включается вариантом \`dark:\`. По умолчанию в v4 он следует системной настройке (\`prefers-color-scheme\`). Если нужен ручной переключатель, объяви класс-стратегию в CSS:

\`@custom-variant dark (&:where(.dark, .dark *));\`

и переключай класс \`dark\` на \`<html>\` или \`<body>\`. Тогда \`dark:bg-slate-950\` заработает по твоему желанию, а не по желанию операционной системы.`,
        },
        {
          type: 'code',
          title: 'Разметка с поддержкой тёмной темы',
          language: 'html',
          code: `<body class="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <div class="border-slate-200 dark:border-slate-800 p-6">
    <p class="text-slate-600 dark:text-slate-400">Текст подстраивается под тему.</p>
  </div>
</body>`,
        },
        {
          type: 'code',
          title: 'Движение с уважением к настройкам',
          language: 'html',
          code: `<button class="rounded-lg bg-teal-600 px-4 py-2 text-white
               transition-transform duration-200 ease-out
               hover:-translate-y-0.5 hover:shadow-md
               motion-reduce:transition-none motion-reduce:hover:translate-y-0">
  Поднять
</button>

<div class="size-8 animate-spin rounded-full border-2 border-slate-300 border-t-teal-600 motion-reduce:animate-none"></div>`,
          caption: 'motion-reduce отключает движение для тех, кто включил «уменьшить анимацию» в системе.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: интерактивная кнопка на CSS',
          description:
            'Эквивалент на Tailwind: `rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white transition hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 active:scale-[0.97] motion-reduce:transition-none`.',
          html: `<button class="action">Наведи или сфокусируй</button>`,
          css: `body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }
.action {
  padding: 10px 18px;
  border: 0;
  border-radius: 10px;
  background: #0d9488;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms ease, transform 150ms ease;
}
.action:hover { background: #0f766e; }
.action:focus-visible { outline: 2px solid #5eead4; outline-offset: 2px; }
.action:active { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) {
  .action { transition: none; }
}`,
        },
        {
          type: 'text',
          title: 'Префикс компилируется в media query',
          body: `Префикс не «включает класс на этом экране и выключает на других». Он оборачивает правило в \`@media (min-width: ...)\`. Поэтому на широком экране действуют сразу все правила: базовое и все префиксы, которые ниже текущего размера.

Побеждает не «самый важный» класс, а тот, что позже в сгенерированном CSS. Tailwind сортирует варианты по порядку брейкпоинтов, поэтому \`lg:p-12\` переопределит \`md:p-8\`, если оба применимы. Но только для одного и того же свойства.`,
        },
        {
          type: 'warning',
          title: 'hidden md:flex и md:hidden — противоположности',
          body: `\`hidden md:flex\` = «скрыт по умолчанию, с md становится flex».
\`md:hidden\` = «виден по умолчанию, с md скрывается».

\`hidden\` убирает элемент из потока и из дерева доступности. \`invisible\` оставляет место, но прячет содержимое. Выбирай осознанно.

Проверяй себя на самом узком экране: если что-то пропало там, где должно быть, вероятно, префикс «включает» не то.`,
        },
        {
          type: 'mistake',
          title: 'Частые ловушки адаптивности',
          body: `- Писать десктоп как базу и «отменять» его \`max-md:\`.
- Держать конфликтующие классы: \`p-4 md:p-4\` ничего не добавляет.
- Забывать, что \`md:\` действует и на всех экранах шире 768px.
- Прятать важный контент \`hidden\` без альтернативы.
- Проверять вёрстку только на одном размере окна.`,
        },
        {
          type: 'task',
          title: 'Собери mobile-first порядок',
          variant: 'order',
          prompt: 'Расставь классы отступа так, чтобы на мобильном был p-4, а на широком экране отступ рос постепенно.',
          items: ['p-4', 'sm:p-6', 'md:p-8', 'lg:p-12'],
          explanation:
            'Mobile-first: базовый класс действует всегда, каждый следующий префикс добавляет условие min-width и переопределяет предыдущий. На экране 1400px применяются все четыре правила, но побеждает lg как последнее в сгенерированном CSS.',
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с breakpoints',
          language: 'tailwind',
          html: `<div class="p-4">
  <h2 class="mb-4 text-lg font-semibold sm:text-2xl">Поток</h2>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <div class="rounded-xl bg-white p-6 shadow-sm">Карточка 1</div>
    <div class="rounded-xl bg-white p-6 shadow-sm">Карточка 2</div>
    <div class="rounded-xl bg-white p-6 shadow-sm">Карточка 3</div>
  </div>
</div>`,
          note: 'Сузь окно превью и посмотри, в какой момент срабатывает каждый breakpoint. Попробуй поменять sm на md или добавить hover:-translate-y-1 к карточке.',
        },
        {
          type: 'exercise',
          taskId: 'tw-ex-responsive',
        },
      ],
      quiz: [
        {
          id: 'tw-responsive-states-q1',
          question: 'Когда действует md:grid-cols-2?',
          options: [
            'Только до 768px',
            'Начиная с 768px и шире',
            'Только ровно на 768px',
            'На всех экранах',
          ],
          correct: 1,
          explanation: 'Breakpoint-префиксы в Tailwind работают как min-width: стиль действует на указанной ширине и выше.',
        },
        {
          id: 'tw-responsive-states-q2',
          question: 'Чем focus-visible лучше focus для кнопки?',
          options: [
            'Он всегда виден',
            'Он показывает индикатор только при фокусе с клавиатуры, а не после клика мышью',
            'Он быстрее',
            'Он работает только в Safari',
          ],
          correct: 1,
          explanation: 'focus-visible избавляет от «залипшего» кольца после клика мышью, сохраняя доступность для клавиатуры.',
        },
        {
          id: 'tw-responsive-states-q3',
          question: 'Как включить class-стратегию тёмной темы в v4?',
          options: [
            'Обязательно darkMode: "class" в tailwind.config',
            'Через @custom-variant dark (&:where(.dark, .dark *)) в CSS',
            'Добавить класс dark: к body',
            'Никак, доступна только media-стратегия',
          ],
          correct: 1,
          explanation: 'В CSS-first подходе v4 стратегию задают директивой @custom-variant, после чего dark: реагирует на класс dark.',
        },
        {
          id: 'tw-responsive-states-q4',
          question: 'Для чего нужен вариант motion-reduce:?',
          options: [
            'Чтобы отключить анимацию для пользователей, попросивших уменьшить движение',
            'Чтобы ускорить анимацию',
            'Чтобы включить анимацию только на мобильных',
            'Для тёмной темы',
          ],
          correct: 0,
          explanation: 'motion-reduce применяет стиль при prefers-reduced-motion: reduce. Анимации не должны быть обязательными.',
        },
      ],
      skills: ['tw-responsive-skill', 'tw-state-skill', 'tw-dark-skill', 'tw-motion-skill'],
      prerequisites: ['tw-flex-grid'],
      xp: 70,
    },
    {
      id: 'tw-forms-states',
      moduleId: 'tw-mod-layout',
      territoryId: 'tailwind',
      title: 'Формы и состояния',
      summary: 'Стилизация input, select и textarea, focus-visible, disabled, invalid, peer и group, ARIA-состояния и сетка формы.',
      duration: 30,
      goals: [
        'Стилизовать поля ввода, сохраняя их доступность',
        'Управлять состояниями focus-visible, disabled, invalid и checked',
        'Связывать состояния соседей через peer и group',
        'Строить сетку формы, подсказки и сообщения об ошибках',
        'Адаптировать форму под маленькие экраны',
      ],
      sections: [
        {
          type: 'text',
          title: 'Поле ввода — это диалог',
          body: `Поле ввода пользователь видит в разных состояниях: обычное, наведённое, в фокусе, заполненное, ошибочное, отключённое. Если состояния выглядят одинаково, человек не понимает, куда нажал и что пошло не так.

Анатомия поля:
- \`label\` — постоянная подпись, связанная через \`for\`/\`id\`;
- сам \`input\`, \`select\` или \`textarea\`;
- подсказка (hint) с ожидаемым форматом;
- сообщение об ошибке рядом с полем.

Базовый набор классов: \`block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400\`. \`block w-full\` растягивает поле, \`border\` задаёт толщину, \`px-3 py-2\` — внутренний отступ, \`placeholder:text-slate-400\` красит текст-подсказку внутри поля.

Фокус оформляют кольцом: \`focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20\`. \`focus:outline-none\` допустим **только** вместе с видимой заменой: убрать outline и ничего не добавить — значит сломать доступность для клавиатуры.

\`focus-visible\` отличается от \`focus\`: браузер сам решает, нужен ли индикатор. Для кнопок и ссылок он скрывает кольцо после клика мышью, но оставляет при Tab. Для текстовых полей браузер обычно считает фокус видимым в любом случае: пользователь собирается вводить текст.`,
        },
        {
          type: 'code',
          title: 'Поле с подписью, подсказкой и состояниями',
          language: 'html',
          code: `<label for="email" class="block text-sm font-medium text-slate-700">Email</label>
<input
  id="email"
  type="email"
  class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm
         placeholder:text-slate-400
         focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20
         disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400
         invalid:border-rose-500 invalid:ring-1 invalid:ring-rose-500/20"
  placeholder="you@example.com"
/>
<p class="mt-1 text-xs text-slate-500">Формат: name@domain.ru</p>`,
          caption: 'Один набор классов описывает все состояния поля. focus добавляет кольцо, disabled гасит цвет и курсор, invalid перекрашивает рамку.',
        },
        {
          type: 'table',
          title: 'Варианты состояний',
          head: ['Вариант', 'Когда срабатывает', 'Типичное применение'],
          rows: [
            ['focus:', 'Элемент в фокусе', 'Поля ввода, где нужен отклик и от мыши'],
            ['focus-visible:', 'Фокус виден по правилам браузера (обычно клавиатура)', 'Кнопки и ссылки'],
            ['disabled:', 'Атрибут disabled', 'Недоступные поля и кнопки'],
            ['invalid:', ':invalid, включая пустое required', 'Подсветка ошибки'],
            ['user-invalid:', 'После взаимодействия пользователя', 'Ошибки без крика при первой загрузке'],
            ['checked:', ':checked', 'Чекбоксы, радио, переключатели'],
            ['peer-checked:', 'Сосед после отмеченного peer', 'Подпись чекбокса, карточка выбора'],
            ['group-hover:', 'Наведение на родителя с group', 'Карточка, у которой подсвечивается кнопка'],
            ['aria-invalid:', 'Атрибут aria-invalid', 'Связка с ARIA-состоянием'],
            ['has-[:checked]:', 'Родитель содержит отмеченный потомок', 'Подсветка всей карточки выбора'],
          ],
        },
        {
          type: 'text',
          title: 'Нативные состояния: disabled, invalid, required',
          body: `Tailwind отражает нативные CSS-псевдоклассы один в один: \`disabled:\` → \`:disabled\`, \`checked:\` → \`:checked\`, \`invalid:\` → \`:invalid\`, \`required:\` → \`:required\`.

Важный нюанс: \`:invalid\` срабатывает у обязательного пустого поля **сразу при загрузке**, ещё до того, как пользователь что-то сделал. Поэтому красная рамка может «кричать» на пустой форме. В v4 есть \`user-invalid:\`: он применяется после взаимодействия. Если нужен более тонкий контроль, комбинируй \`invalid:\` с \`not-placeholder-shown:\` или показывай ошибку только после отправки.

Для \`select\` и \`textarea\` работают те же состояния. \`appearance-none\` убирает нативную стрелку select — тогда не забудь добавить свою иконку или оставь стрелку браузера.`,
        },
        {
          type: 'text',
          title: 'peer и group: состояния соседей',
          body: `\`group\` ставится на родителя, а \`group-*\` — на любого потомка: \`group-hover:text-teal-700\` подсветит текст, когда навели на карточку.

\`peer\` работает иначе: он ставится на элемент, а \`peer-*\` применяется только к **следующим соседям** на том же уровне вложенности. Поэтому чекбокс должен идти в разметке до подписи, которую он стилизует. Это самая частая причина «peer-checked не работает».

В v4 есть и \`has-*\`: \`has-[:checked]:border-teal-500\` на родителе реагирует на отмеченного потомка, даже если он не сосед.`,
        },
        {
          type: 'code',
          title: 'Кастомный чекбокс на peer',
          language: 'html',
          code: `<label class="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-teal-400">
  <input type="checkbox" class="peer size-4 accent-teal-600" />
  <span class="text-sm text-slate-600 peer-checked:text-teal-700 peer-focus-visible:underline">
    Согласен с условиями
  </span>
</label>`,
          caption: 'peer на чекбоксе стилизует следующих соседей: peer-checked и peer-focus-visible. group на метке реагировал бы на наведение, но peer точнее — он привязан именно к чекбоксу.',
        },
        {
          type: 'text',
          title: 'ARIA и сообщения об ошибках',
          body: `Стили состояний не заменяют семантику. Скринридер не видит красную рамку, ему нужны атрибуты:
- \`aria-describedby="email-hint"\` связывает поле с подсказкой или ошибкой;
- \`aria-invalid="true"\` сообщает, что значение некорректно;
- \`aria-required="true"\` дублирует \`required\`, если обязательность задана логикой;
- \`role="alert"\` или \`aria-live="polite"\` на контейнере ошибки озвучивает её появление.

Ошибка должна быть **текстом**, а не только цветом. И не прячь подсказку в placeholder: он исчезает при вводе.`,
        },
        {
          type: 'text',
          title: 'Сетка формы',
          body: `Форма собирается теми же утилитами, что и любая раскладка: \`space-y-4\` между полями, \`grid gap-4 md:grid-cols-2\` для парных полей, \`fieldset\` с \`legend\` для смысловой группы.

Практические правила:
- одно поле — одна вертикальная колонка на мобильном;
- подсказка и ошибка занимают место сразу: \`min-h-4\`, чтобы форма не прыгала;
- кнопка отправки на всю ширину на мобильном и по содержимому на широком;
- группа чекбоксов и радио — с общим \`fieldset\`/\`legend\`.`,
        },
        {
          type: 'code',
          title: 'Адаптивная форма',
          language: 'html',
          code: `<form class="mx-auto max-w-xl space-y-5 p-4">
  <fieldset class="grid gap-4 md:grid-cols-2">
    <legend class="mb-2 text-sm font-semibold text-slate-700">Подписка</legend>

    <div class="md:col-span-2">
      <label for="name" class="block text-sm font-medium text-slate-700">Имя</label>
      <input id="name" name="name" class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2
             focus-visible:ring-2 focus-visible:ring-teal-400" />
    </div>

    <div>
      <label for="topic" class="block text-sm font-medium text-slate-700">Тема</label>
      <select id="topic" class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2">
        <option>Vue</option>
        <option>Tailwind</option>
      </select>
    </div>

    <div>
      <label for="note" class="block text-sm font-medium text-slate-700">Комментарий</label>
      <textarea id="note" rows="3" class="mt-1 block w-full resize-y rounded-lg border border-slate-300 px-3 py-2"></textarea>
    </div>

    <button type="submit"
      class="rounded-lg bg-teal-600 px-4 py-2 text-white md:col-span-2
             focus-visible:ring-2 focus-visible:ring-teal-400
             disabled:cursor-not-allowed disabled:opacity-50">
      Подписаться
    </button>
  </fieldset>
</form>`,
          caption: 'На мобильном всё в одну колонку; с md поля встают в две, а кнопка растягивается на обе через md:col-span-2.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор поля email по строкам',
          language: 'html',
          code: `<label for="email" class="block text-sm font-medium text-slate-700">Email</label>
<input id="email" type="email" required aria-describedby="email-hint"
       class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2
              focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20
              disabled:bg-slate-100 disabled:text-slate-400
              invalid:border-rose-500 invalid:ring-1 invalid:ring-rose-500/20" />
<p id="email-hint" class="mt-1 text-xs text-slate-500">На этот адрес придёт подтверждение.</p>`,
          steps: [
            {
              title: 'Подпись',
              lines: [1],
              body: '`for="email"` совпадает с `id` поля: клик по подписи фокусирует input, а скринридер читает её как имя поля. `block` выносит подпись на отдельную строку, `text-sm font-medium` задают размер и насыщенность.',
            },
            {
              title: 'Атрибуты поля',
              lines: [2],
              body: '`type="email"` включает проверку формата и правильную клавиатуру на мобильных. `required` делает поле обязательным. `aria-describedby="email-hint"` связывает поле с подсказкой ниже. `id` нужен для связи с label.',
            },
            {
              title: 'Коробка',
              lines: [3],
              body: '`mt-1` отделяет поле от подписи, `block w-full` растягивает на всю ширину, `rounded-lg` скругляет, `border` задаёт рамку, `px-3 py-2` добавляет внутренний отступ.',
            },
            {
              title: 'Фокус',
              lines: [4],
              body: '`focus:border-teal-500` меняет цвет рамки, `focus:outline-none` убирает стандартный контур — но только потому, что дальше есть замена: `focus:ring-2` и цвет кольца с прозрачностью `/20`. Без кольца убирать outline нельзя.',
            },
            {
              title: 'Disabled',
              lines: [5],
              body: '`disabled:bg-slate-100` делает фон серым, `disabled:text-slate-400` приглушает текст. Поле с атрибутом disabled недоступно и для фокуса, и для отправки.',
            },
            {
              title: 'Invalid и закрытие',
              lines: [6],
              body: '`invalid:border-rose-500`, `invalid:ring-1` и `invalid:ring-rose-500/20` подкрашивают поле с ошибкой: ширина кольца плюс его цвет. Помни, что обязательное пустое поле уже invalid при загрузке. `/>` закрывает input: у него нет содержимого.',
            },
            {
              title: 'Подсказка',
              lines: [7],
              body: '`id="email-hint"` — цель для `aria-describedby`. `mt-1 text-xs text-slate-500` держит подсказку рядом и делает её второстепенной, но читаемой.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Почему peer-checked не срабатывает',
          variant: 'find-bug',
          prompt: 'Подпись должна зеленеть после отметки чекбокса, но класс peer-checked ничего не делает. Найди строку, где порядок элементов ломает peer.',
          code: `<label class="flex items-center gap-2">
  <span class="text-slate-600 peer-checked:text-teal-700">Согласен</span>
  <input type="checkbox" class="peer" />
</label>`,
          language: 'html',
          buggyLine: 2,
          explanation:
            'peer-варианты работают только для элементов, которые идут **после** peer. Здесь подпись стоит до чекбокса, поэтому селектор `.peer:checked ~ .peer-checked\\:text-teal-700` её не находит. Поменяй строки 2 и 3 местами.',
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с состояниями формы',
          language: 'tailwind',
          html: `<form class="mx-auto max-w-md space-y-4 p-4">
  <div>
    <label for="pg-email" class="block text-sm font-medium text-slate-700">Email</label>
    <input id="pg-email" type="email" placeholder="you@example.com"
      class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm
             placeholder:text-slate-400
             focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20
             disabled:bg-slate-100 disabled:text-slate-400" />
  </div>

  <label class="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-teal-400">
    <input type="checkbox" class="peer size-4 accent-teal-600" />
    <span class="text-sm text-slate-600 peer-checked:text-teal-700 peer-focus-visible:underline">
      Согласен с условиями
    </span>
  </label>

  <button type="button"
    class="w-full rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white
           hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50
           focus-visible:ring-2 focus-visible:ring-teal-400">
    Отправить
  </button>
  <button type="button" disabled
    class="w-full rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white
           disabled:cursor-not-allowed disabled:opacity-50">
    Отправка недоступна
  </button>
</form>`,
          note: 'Поставь галочку, пройди по форме Tab, попробуй disabled-кнопку. Потом убери peer у чекбокса и посмотри, что перестанет работать.',
        },
      ],
      quiz: [
        {
          id: 'tw-forms-states-q1',
          question: 'Чем focus-visible отличается от focus?',
          options: [
            'Он всегда виден',
            'Браузер показывает индикатор только тогда, когда фокус пришёл от клавиатуры или другого осознанного способа',
            'Он работает только у полей ввода',
            'Он отключает фокус',
          ],
          correct: 1,
          explanation: 'focus-visible следует эвристике браузера: после клика мышью по кнопке кольцо обычно не показывается, а при Tab — показывается.',
        },
        {
          id: 'tw-forms-states-q2',
          question: 'Почему peer-checked не работает, если подпись стоит перед чекбоксом?',
          options: [
            'peer-checked работает только в тёмной теме',
            'peer-варианты применяются к следующим соседям, а не к предыдущим',
            'Нужен атрибут aria-checked',
            'Чекбокс должен быть внутри подписи',
          ],
          correct: 1,
          explanation: 'peer генерирует селектор вида .peer:checked ~ .peer-checked\\:..., а комбинатор ~ смотрит только вперёд по дереву.',
        },
        {
          id: 'tw-forms-states-q3',
          question: 'Почему invalid: может выглядеть агрессивно на пустой форме?',
          options: [
            'Потому что :invalid срабатывает у обязательного пустого поля сразу при загрузке',
            'Потому что invalid работает только с кнопками',
            'Потому что Tailwind добавляет красный цвет по умолчанию',
            'Потому что required отключает стили',
          ],
          correct: 0,
          explanation: 'required + пустое значение = invalid ещё до ввода. user-invalid или показ ошибки после отправки дают более спокойное поведение.',
        },
        {
          id: 'tw-forms-states-q4',
          question: 'Зачем полю aria-describedby?',
          options: [
            'Чтобы стилизовать поле',
            'Чтобы связать поле с подсказкой или текстом ошибки для скринридера',
            'Чтобы запретить отправку',
            'Чтобы изменить тип input',
          ],
          correct: 1,
          explanation: 'aria-describedby указывает на id элемента с описанием. Скринридер озвучит подсказку вместе с полем.',
        },
      ],
      skills: ['tw-state-skill', 'tw-form-skill'],
      prerequisites: ['tw-responsive-states'],
      xp: 70,
    },
    {
      id: 'tw-theme-tokens',
      moduleId: 'tw-mod-system',
      territoryId: 'tailwind',
      title: 'Тема, токены и @theme',
      summary: 'Как Tailwind v4 превращает CSS-переменные в утилиты и как построить собственный словарь дизайн-решений.',
      duration: 26,
      goals: [
        'Понять, как @theme генерирует утилиты',
        'Знать основные пространства имён токенов',
        'Связывать рантайм-переменные с утилитами через @theme inline',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем вообще тема',
          body: `Тема Tailwind — это словарь дизайн-решений: цвета, шрифты, радиусы, тени, брейкпоинты. Чем меньше случайных значений в разметке, тем легче интерфейс поддерживать: \`bg-brand-500\` означает одно и то же в сотне мест, а \`bg-[#14b8a6]\` в сотне мест означает сотню поводов ошибиться.`,
        },
        {
          type: 'text',
          title: 'CSS-first конфигурация',
          body: `Начиная с v4 конфигурация живёт прямо в CSS через директиву \`@theme\`. Ты объявляешь CSS-переменные в специальных пространствах имён, а Tailwind генерирует из них утилиты. Файл \`tailwind.config.js\` больше не обязателен: источник правды — стили.`,
        },
        {
          type: 'code',
          title: 'Собственная тема',
          language: 'css',
          code: `@import "tailwindcss";

@theme {
  --color-brand-50: #f0fdfa;
  --color-brand-500: #14b8a6;
  --color-brand-700: #0f766e;

  --font-display: "Space Grotesk", system-ui, sans-serif;
  --radius-card: 1rem;
  --shadow-card: 0 12px 32px rgb(15 118 110 / 0.12);
  --breakpoint-3xl: 120rem;
}`,
          caption: 'После этого доступны bg-brand-500, text-brand-700, font-display, rounded-card, shadow-card и 3xl:префикс.',
        },
        {
          type: 'table',
          title: 'Пространства имён токенов',
          head: ['CSS-переменная', 'Что создаёт', 'Пример утилиты'],
          rows: [
            ['--color-brand-500', 'Цвет', 'bg-brand-500, text-brand-700'],
            ['--font-display', 'Семейство шрифтов', 'font-display'],
            ['--spacing', 'Базу шкалы отступов', 'p-4, gap-2'],
            ['--breakpoint-3xl', 'Брейкпоинт', '3xl:flex'],
            ['--radius-card', 'Радиус', 'rounded-card'],
            ['--shadow-card', 'Тень', 'shadow-card'],
            ['--animate-shimmer', 'Анимацию', 'animate-shimmer'],
            ['--ease-snappy', 'Функцию сглаживания', 'ease-snappy'],
          ],
        },
        {
          type: 'code',
          title: 'Токены в разметке',
          language: 'html',
          code: `<div class="rounded-card bg-brand-50 p-6 shadow-card 3xl:p-10">
  <h2 class="font-display text-2xl text-brand-700">Поток</h2>
  <p class="mt-2 text-sm text-slate-600">Тема задаёт словарь, разметка им пользуется.</p>
</div>`,
        },
        {
          type: 'tip',
          title: 'Расширяй палитру, а не перезаписывай её',
          body: `\`@theme\` дополняет существующее: \`--color-brand-500\` добавляет новый цвет, не убирая \`teal\`. Если объявить имя, которое уже существует, оно переопределится — это осознанный инструмент брендинга, а не повседневная операция.

Нужны токены, которые меняются в рантайме (например, для тёмной темы)? Объяви CSS-переменные в \`:root\` и \`.dark\`, а в \`@theme inline\` свяжи их с именами Tailwind. \`inline\` заставляет утилиты ссылаться на живую переменную, а не на значение, зафиксированное на этапе сборки.`,
        },
        {
          type: 'warning',
          title: ':root не создаёт утилиты',
          body: `Если объявить \`--color-brand-500\` только в \`:root\`, утилита \`bg-brand-500\` не появится: Tailwind генерирует классы из \`@theme\`, а не из любых CSS-переменных. Переменная в \`:root\` останется доступной через \`var(--color-brand-500)\` в собственном CSS.

Обычно их используют вместе: \`:root\`/\`.dark\` для значений, меняющихся в рантайме, \`@theme inline\` для моста к утилитам.`,
        },
        {
          type: 'text',
          title: 'Токен — имя решения, а не значение',
          body: `Токен отвечает на вопрос «зачем», а не «сколько»: \`--color-brand-500\` говорит «основной цвет бренда», а \`#14b8a6\` — только факт. Когда дизайнер попросит сделать бренд чуть темнее, ты поменяешь одно значение в теме, и обновится сотня мест.

Аналогия: слова в языке. Можно каждый раз описывать предмет заново, а можно договориться о слове. Токен — это договорённость команды.

Имя токена читается справа налево: \`--color-brand-500\` = пространство \`color\` → группа \`brand\` → ступень \`500\`. Именно пространство имени решает, какие утилиты появятся.`,
        },
        {
          type: 'compare',
          title: ':root или @theme',
          left: {
            title: ':root',
            body: 'Обычная CSS-переменная. Доступна через `var(--brand)`, но Tailwind о ней не знает и утилит не создаёт.',
            code: ':root {\n  --brand: #14b8a6;\n}\n\n.btn {\n  background: var(--brand);\n}',
          },
          right: {
            title: '@theme',
            body: 'Директива Tailwind. Регистрирует токен в словаре и генерирует утилиты во всех подходящих свойствах.',
            code: '@theme {\n  --color-brand: #14b8a6;\n}\n\n<button class="bg-brand">...</button>',
          },
        },
        {
          type: 'walkthrough',
          title: 'Разбор темы по строкам',
          language: 'css',
          code: `@import "tailwindcss";

@theme {
  --color-brand-50: #f0fdfa;
  --color-brand-500: #14b8a6;
  --color-brand-700: #0f766e;

  --font-display: "Space Grotesk", system-ui, sans-serif;
  --radius-card: 1rem;
  --breakpoint-3xl: 120rem;
}`,
          steps: [
            {
              title: 'Подключение Tailwind',
              lines: [1],
              body: '`@import "tailwindcss"` подключает базовые стили, утилиты и механизм вариантов. Без него `@theme` некуда регистрировать токены.',
            },
            {
              title: 'Директива темы',
              lines: [3],
              body: '`@theme` — не обычный селектор и не `:root`. Это инструкция сборщику: «прочитай переменные ниже как словарь дизайн-решений».',
            },
            {
              title: 'Палитра бренда',
              lines: [4, 5, 6],
              body: 'Пространство `--color-*` создаёт утилиты цвета: `bg-brand-500`, `text-brand-700`, `border-brand-50`. Ступени 50/500/700 позволяют строить светлые фоны, акценты и тёмный текст из одной семьи.',
            },
            {
              title: 'Шрифт, радиус и breakpoint',
              lines: [8, 9, 10],
              body: '`--font-display` даёт `font-display`, `--radius-card` — `rounded-card`, `--breakpoint-3xl` — префикс `3xl:`. Один токен может породить целую группу утилит.',
            },
            {
              title: 'Закрытие',
              lines: [11],
              body: 'Фигурная скобка завершает блок. Всё, что объявлено внутри, попадает в словарь темы; всё, что снаружи, остаётся обычным CSS.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Токен → утилита',
          variant: 'match',
          prompt: 'Сопоставь объявление токена с утилитой, которая появится после сборки.',
          pairs: [
            { left: '--color-brand-500', right: 'bg-brand-500 / text-brand-500' },
            { left: '--font-display', right: 'font-display' },
            { left: '--radius-card', right: 'rounded-card' },
            { left: '--breakpoint-3xl', right: '3xl:grid-cols-4' },
            { left: '--shadow-card', right: 'shadow-card' },
          ],
          explanation:
            'Пространство имени определяет семейство утилит, а хвост имени становится значением шкалы. Поэтому --radius-card даёт rounded-card, а --breakpoint-3xl включает префикс 3xl для всех вариантов.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: CSS-переменные как токены',
          description:
            'Эквивалент на Tailwind: `@theme { --color-brand-500: #14b8a6; --radius-card: 1rem; }`, затем `rounded-card border border-slate-200 p-6` для блока и `rounded-lg bg-brand-500 px-4 py-2 text-white` для кнопки.',
          html: `<div class="tokens">
  <h3>Токены в действии</h3>
  <button class="btn">Кнопка бренда</button>
</div>`,
          css: `:root {
  --brand-500: #14b8a6;
  --radius-card: 16px;
}
body { font-family: system-ui, sans-serif; padding: 24px; }
.tokens {
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-card);
  padding: 24px;
}
.btn {
  background: var(--brand-500);
  color: #fff;
  padding: 8px 16px;
  border-radius: 8px;
  border: 0;
  cursor: pointer;
}`,
        },
        {
          type: 'mistake',
          title: 'Типичные ошибки темы',
          body: `- Хардкодить hex в разметке: \`bg-[#14b8a6]\` вместо токена.
- Переопределять всю палитру Tailwind, когда нужно добавить один брендовый цвет.
- Забывать \`inline\`, когда токен зависит от \`.dark\`.
- Плодить токены под каждый компонент (\`--button-border-radius\`): токен описывает решение, а не место.
- Держать тему в двух источниках: частично в CSS, частично в старом JS-конфиге.`,
        },
      ],
      quiz: [
        {
          id: 'tw-theme-tokens-q1',
          question: 'Как в v4 объявить кастомный цвет так, чтобы появилась утилита bg-brand-500?',
          options: [
            '--color-brand-500 внутри @theme',
            '--brand-500 внутри :root',
            '@apply bg-brand в CSS',
            'Просто написать bg-brand-500 в HTML',
          ],
          correct: 0,
          explanation: 'Утилиты генерируются из пространства имён --color-* внутри @theme. :root сам по себе утилит не создаёт.',
        },
        {
          id: 'tw-theme-tokens-q2',
          question: 'Зачем используют @theme inline?',
          options: [
            'Чтобы утилиты ссылались на живую CSS-переменную, которая может меняться в рантайме',
            'Чтобы отключить генерацию утилит',
            'Чтобы ускорить сборку в два раза',
            'Чтобы перенести тему в JavaScript',
          ],
          correct: 0,
          explanation: 'Inline удобен, когда токен ссылается на другую переменную: например, при переключении :root/.dark утилита должна видеть актуальное значение.',
        },
        {
          id: 'tw-theme-tokens-q3',
          question: 'Какое пространство имён отвечает за брейкпоинты?',
          options: ['--breakpoint-*', '--screen-*', '--media-*', '--grid-*'],
          correct: 0,
          explanation: 'Например, --breakpoint-3xl: 120rem создаёт префикс 3xl: для всех размеров от 120rem.',
        },
      ],
      skills: ['tw-theme-skill'],
      prerequisites: ['tw-color-type-borders'],
      xp: 70,
    },
    {
      id: 'tw-components',
      moduleId: 'tw-mod-system',
      territoryId: 'tailwind',
      title: 'Компоненты и переиспользование',
      summary: 'Как превращать повторяющиеся цепочки классов в компоненты и собственные утилиты: @apply, @utility, варианты, пропсы и границы утилитарного подхода.',
      duration: 28,
      goals: [
        'Замечать повторение классов и выбирать форму абстракции',
        'Понимать @apply, его пользу и критику',
        'Объявлять собственные утилиты через @utility в v4',
        'Описывать варианты компонента явно, без склейки строк',
        'Решать, когда писать CSS вместо утилит',
        'Организовывать компоненты и дизайн-токены',
      ],
      sections: [
        {
          type: 'text',
          title: 'Почему классы повторяются',
          body: `Кнопка, поле, бейдж и карточка повторяются в интерфейсе десятки раз. Если каждый раз копировать одну и ту же строку классов, рано или поздно одно место обновится, а остальные девять останутся старыми. Utility-first не запрещает абстракцию: он требует, чтобы она появлялась **после** повторения, а не до.

Есть три уровня переиспользования:
- **словарь вариантов** внутри разметки;
- **компонент** (Vue, React) с пропсами;
- **CSS-класс или собственная утилита** для того, что живёт вне компонента.

Выбор зависит от вопроса: «это повторяется потому, что одинаково выглядит, или потому, что одинаково работает?»`,
        },
        {
          type: 'code',
          title: 'Одна и та же кнопка в трёх местах',
          language: 'html',
          code: `<button class="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">
  Сохранить
</button>

<button class="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">
  Отправить
</button>

<button class="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">
  Пригласить
</button>`,
          caption: 'Три кнопки отличаются только текстом. Это сигнал: цепочка классов описывает один компонент, а не три разных.',
        },
        {
          type: 'text',
          title: '@apply: копирование утилит в CSS',
          body: `\`@apply\` копирует объявления утилит в твоё CSS-правило. Во время сборки Tailwind читает \`.btn { @apply rounded-lg px-4 py-2; }\` и разворачивает это в обычные свойства: \`border-radius\`, \`padding-left\`, \`padding-right\` и так далее. В готовом CSS от \`@apply\` не остаётся следа.

Зачем: иногда разметку нельзя менять (сторонний виджет, Markdown, старый шаблон), а стиль нужен. Или примитив действительно один на весь проект и не требует вариантов.

Почему спорят:
- CSS-класс снова становится «чёрным ящиком»: в разметке \`btn\`, а что внутри — надо искать в другом файле;
- варианты всё равно придётся описывать отдельно (\`.btn-primary\`, \`.btn-ghost\`), и их число растёт;
- легко скатиться в обычный CSS, только с зависимостью от Tailwind;
- \`@apply\` не даёт пропсов, слотов и логики компонента.

Критика не означает «нельзя»: для базовых стилей и маленьких общих примитивов это нормальный инструмент. Если используешь \`@apply\` в отдельном CSS-файле (например, в scoped-стиле Vue), сначала добавь \`@reference\` на файл с \`@import "tailwindcss"\`.`,
        },
        {
          type: 'code',
          title: '@apply в слое components',
          language: 'css',
          code: `@import "tailwindcss";

@layer components {
  .btn {
    @apply inline-flex items-center gap-2 rounded-lg px-4 py-2
           text-sm font-medium transition-colors;
  }

  .btn-primary {
    @apply bg-teal-600 text-white hover:bg-teal-700;
  }
}`,
          caption: 'Слой components идёт ниже утилит по каскаду: class="btn-primary bg-rose-600" перекрасит кнопку без ручного повышения специфичности.',
        },
        {
          type: 'text',
          title: '@utility: своя утилита первого класса',
          body: `В v4 собственную утилиту объявляют директивой \`@utility\`. Это не «CSS-класс, который притворяется утилитой», а полноценный участник системы: она сортируется вместе с остальными утилитами, работает с вариантами (\`hover:\`, \`md:\`, \`@sm:\`) и видна сканеру как обычный класс.

Разница с \`@apply\` принципиальна: \`@utility\` объявляет **новую утилиту** в словаре, а \`@apply\` **вставляет** уже существующие утилиты в CSS-правило. Первое расширяет язык, второе собирает из языка фразу.`,
        },
        {
          type: 'code',
          title: 'Собственные утилиты в v4',
          language: 'css',
          code: `@import "tailwindcss";

@utility content-auto {
  content-visibility: auto;
}

@utility tab-* {
  tab-size: --value(integer);
}`,
          caption: 'После сборки доступны content-auto, md:content-auto, tab-2 и tab-4. Функциональная утилита tab-* принимает целое число через --value(integer).',
        },
        {
          type: 'text',
          title: 'Варианты: словарь вместо склейки строк',
          body: `Вариант компонента — это именованная комбинация классов: \`primary\`, \`ghost\`, \`danger\`. Плохо собирать её конкатенацией: \`'bg-' + color + '-600'\` не существует для сканера, а читателю приходится вычислять строку в голове. Хорошо — хранить полные классы в словаре и выбирать ключ.

Правила:
- полные классы всегда присутствуют в исходниках;
- у каждого варианта есть значение по умолчанию;
- варианты называются по роли (\`primary\`, \`ghost\`), а не по цвету (\`green\`, \`red\`);
- конфликты между базой и вариантом решает \`tailwind-merge\`, а не порядок строк.`,
        },
        {
          type: 'code',
          title: 'Компонент с явными вариантами',
          language: 'vue',
          code: `<script setup lang="ts">
const props = withDefaults(
  defineProps<{ variant?: 'primary' | 'ghost' | 'danger' }>(),
  { variant: 'primary' },
)

const variants = {
  primary: 'bg-teal-600 text-white hover:bg-teal-700',
  ghost: 'text-slate-600 hover:bg-slate-100',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}
</script>

<template>
  <button
    class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
    :class="variants[props.variant]"
  >
    <slot />
  </button>
</template>`,
          caption: 'Классы хранятся целиком: сканер видит их в исходнике, а шаблон выбирает готовый вариант по ключу.',
        },
        {
          type: 'text',
          title: 'Компонент как функция и подход extract',
          body: `Аналогия: компонент — это функция. Пропсы — аргументы, разметка и классы — тело, результат — элемент на экране. Если функция принимает \`variant\`, она возвращает разные классы, но интерфейс остаётся одним.

Не всякое повторение требует компонента. Иногда достаточно **извлечь** общую строку в константу (\`const inputBase = '...'\`) и добавлять к ней утилиты на месте. Это дешевле компонента и сохраняет локальность. Компонент оправдан, когда нужны слоты, логика, состояние или собственный API.`,
        },
        {
          type: 'text',
          title: 'Когда писать CSS вместо утилит',
          body: `Собственный CSS всё ещё нужен, когда утилиты не выражают задачу:
- сложные эффекты и многошаговые анимации (\`@keyframes\`);
- печатные стили;
- стилизация контента из CMS (готовый HTML, который ты не контролируешь);
- сторонние виджеты без доступа к разметке;
- базовые стили элементов в \`@layer base\`.

И наоборот: одну карточку или отступ секции не нужно превращать в CSS-класс.

Организация: \`ui/\` для примитивов (Button, Input, Badge), \`patterns/\` для составных блоков (форма входа, карточка товара), \`layouts/\` для каркасов страниц, \`features/\` для конкретной функциональности. Токены берутся из \`@theme\`, а не из случайных hex. Один компонент — один файл, экспорт через \`index.ts\`.`,
        },
        {
          type: 'task',
          title: 'Собери объявление утилиты',
          variant: 'fill',
          prompt: 'Заполни пропуск: объяви собственную утилиту content-auto так, чтобы после сборки работали content-auto и md:content-auto.',
          code: `@import "tailwindcss";

@utility ______ {
  content-visibility: auto;
}`,
          language: 'css',
          blanks: [
            {
              placeholder: '______',
              answer: 'content-auto',
              options: ['content-auto', '.content-auto', 'utilities'],
            },
          ],
          explanation:
            'В v4 утилиту объявляют через @utility и имя без точки. Класс content-auto становится обычной утилитой и получает все варианты: hover:content-auto, md:content-auto, @sm:content-auto.',
        },
        {
          type: 'task',
          title: 'Что не так с @apply-кнопкой',
          variant: 'predict',
          prompt: 'У кнопки .btn-primary появился второй вариант «тихая». Почему @apply-подход здесь быстро становится неудобным?',
          options: [
            '@apply не поддерживает цвета',
            'У CSS-класса нет пропсов и вариантов: каждый вариант придётся описывать отдельным классом и держать в голове',
            'Компоненты всегда работают быстрее CSS',
            '@apply нельзя использовать в @layer components',
          ],
          correct: 1,
          explanation:
            'Варианты в CSS растут как комбинации классов (.btn-primary, .btn-ghost, .btn-danger...). Компонент с пропсами хранит варианты в одном месте и даёт явный API.',
        },
      ],
      quiz: [
        {
          id: 'tw-components-q1',
          question: 'Что делает @apply?',
          options: [
            'Создаёт новый вариант утилиты',
            'Копирует объявления выбранных утилит в CSS-правило',
            'Удаляет неиспользуемые классы',
            'Подключает Tailwind в JavaScript',
          ],
          correct: 1,
          explanation: '@apply разворачивает утилиты в обычные CSS-объявления внутри твоего правила. В готовом CSS самой директивы уже нет.',
        },
        {
          id: 'tw-components-q2',
          question: 'Чем @utility отличается от @apply?',
          options: [
            'Он объявляет новую утилиту в системе, а не вставляет существующие в правило',
            'Он работает только с цветами',
            'Он запрещён в v4',
            'Он создаёт Vue-компонент',
          ],
          correct: 0,
          explanation: '@utility расширяет словарь утилит: новая утилита получает варианты и сортировку. @apply — это подстановка уже существующих утилит в CSS.',
        },
        {
          id: 'tw-components-q3',
          question: 'Почему класс, собранный как bg- + color + -500, может не сработать?',
          options: [
            'Сканер ищет целые классы в исходниках и не выполняет код',
            'Браузер запрещает дефисы',
            'Это работает только в тёмной теме',
            'Нужен атрибут aria',
          ],
          correct: 0,
          explanation: 'Tailwind статически анализирует текст исходников. Строка, собранная в рантайме, не существует там как целый класс.',
        },
        {
          id: 'tw-components-q4',
          question: 'Когда собственный CSS оправдан больше, чем утилиты?',
          options: [
            'Для обычного отступа секции',
            'Для сложных keyframes, печатных стилей и сторонних виджетов',
            'Для любой кнопки',
            'Когда классов больше пяти',
          ],
          correct: 1,
          explanation: 'Утилиты плохо выражают многошаговые анимации, печать и чужую разметку. Там собственный CSS честнее.',
        },
      ],
      skills: ['tw-components-skill', 'tw-reuse-skill'],
      prerequisites: ['tw-theme-tokens', 'tw-color-type-borders'],
      xp: 80,
    },
    {
      id: 'tw-design-system',
      moduleId: 'tw-mod-system',
      territoryId: 'tailwind',
      title: 'Компоненты, архитектура и дизайн-система',
      summary: 'Как не утонуть в классах: слои, компонентные паттерны, организация файлов и сборка собственной дизайн-системы.',
      duration: 32,
      goals: [
        'Решать, когда абстрагировать повторяющиеся классы',
        'Использовать слои base/components/utilities осознанно',
        'Организовывать большие интерфейсы без конфликтов классов',
        'Собирать дизайн-систему из токенов и примитивов',
      ],
      sections: [
        {
          type: 'text',
          title: 'Повторение превращается в абстракцию',
          body: `Utility-first не означает «никогда не абстрагировать». Он означает: абстракция появляется тогда, когда повторение уже стало болью. Если одна и та же цепочка классов встречается в пяти кнопках, это не повод немедленно писать \`.btn\` в CSS, но это повод задуматься о компоненте.

В приложениях на Vue естественное место для такой абстракции — компонент, а не глобальный CSS: пропсы описывают варианты, а утилиты остаются локальными и предсказуемыми.`,
        },
        {
          type: 'code',
          title: 'Кнопка-компонент с вариантами',
          language: 'vue',
          code: `<script setup lang="ts">
defineProps<{ variant?: 'primary' | 'ghost' }>()
</script>

<template>
  <button
    class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
    :class="variant === 'ghost'
      ? 'text-slate-600 hover:bg-slate-100'
      : 'bg-teal-600 text-white hover:bg-teal-700'"
  >
    <slot />
  </button>
</template>`,
          caption: 'Варианты описаны явно, а не собираются из кусков строк: Tailwind-сканер видит полные классы.',
        },
        {
          type: 'text',
          title: 'Слои CSS и @apply',
          body: `Когда примитив действительно общий (кнопка, поле, бейдж), его можно закрепить в CSS-слое components. Слои Tailwind задают порядок каскада: base < components < utilities. Поэтому утилита в разметке всегда сможет переопределить компонентный класс.

\`@apply\` копирует утилиты в твой CSS. Это удобно для маленьких примитивов и опасно для сложных компонентов: выноси туда только то, что действительно одинаково везде.`,
        },
        {
          type: 'code',
          title: 'Слои в действии',
          language: 'css',
          code: `@import "tailwindcss";

@layer base {
  h1 {
    @apply text-3xl font-bold tracking-tight text-slate-900;
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2
           text-sm font-medium text-white transition-colors hover:bg-teal-700;
  }
}

/* Утилита в разметке переопределит компонент:
   class="btn-primary bg-rose-600" */`,
        },
        {
          type: 'steps',
          title: 'Как вырастить дизайн-систему',
          items: [
            {
              title: '1. Инвентаризация',
              body: 'Собери повторяющиеся паттерны: кнопки, поля, карточки, бейджи, состояния. Не начинай с абстракций «на будущее».',
            },
            {
              title: '2. Токены',
              body: 'Опиши цвет, шрифты, радиусы, тени и брейкпоинты в @theme. Это фундамент, на который ссылаются все компоненты.',
            },
            {
              title: '3. Примитивы',
              body: 'Button, Input, Badge, Card: маленькие компоненты с вариантами через пропсы или CVA.',
            },
            {
              title: '4. Композиция',
              body: 'Из примитивов собирай паттерны: форма входа, карточка товара, панель фильтров. Паттерн знает контекст, примитив — нет.',
            },
            {
              title: '5. Документация',
              body: 'Демо-страница со всеми вариантами и состояниями: hover, focus, disabled, ошибка, загрузка. Без неё система расползётся.',
            },
            {
              title: '6. Контроль',
              body: 'Prettier-плагин сортирует классы, tailwind-merge убирает конфликты, линтер ловит динамические классы, которые сканер не увидит.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Организация больших интерфейсов',
          body: `Большой интерфейс держится на трёх правилах: **предсказуемая структура файлов**, **единый порядок классов** и **явные варианты вместо склейки строк**.

Структура: layout-компоненты отдельно от ui-примитивов, фичи отдельно от общих компонентов. Порядок классов лучше отдать \`prettier-plugin-tailwindcss\`. Конфликтующие классы (\`p-4\` и \`p-6\` из разных источников) решает \`tailwind-merge\`. Варианты кнопки лучше описать словарём или CVA, чем тернарниками в шаблоне.`,
        },
        {
          type: 'code',
          title: 'Динамические классы: как не сломать сканер',
          language: 'vue',
          code: `<!-- Плохо: сканер Tailwind не увидит собранную строку -->
<div :class="'text-' + color + '-600'"></div>

<!-- Хорошо: полные классы в словаре -->
<script setup lang="ts">
const tones = {
  success: 'text-emerald-600 bg-emerald-50',
  error: 'text-rose-600 bg-rose-50',
}
</script>

<template>
  <div :class="tones[status]">Статус</div>
</template>`,
          caption: 'Tailwind статически сканирует исходники: он ищет целые классы, а не вычисляет выражения.',
        },
        {
          type: 'code',
          title: 'Сложный адаптивный каркас дашборда',
          language: 'html',
          code: `<div class="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[16rem_1fr]">
  <aside class="hidden border-r border-slate-200 bg-white p-4 lg:block">
    <nav class="space-y-1">...</nav>
  </aside>

  <div>
    <header class="sticky top-0 z-10 flex items-center justify-between border-b
                   bg-white/80 px-4 py-3 backdrop-blur-md">
      <h1 class="text-lg font-semibold">Дашборд</h1>
      <button class="rounded-lg bg-teal-600 px-3 py-1.5 text-sm text-white hover:bg-teal-700">
        Создать
      </button>
    </header>

    <main class="grid gap-6 p-4 sm:p-6 lg:grid-cols-3">
      <section class="rounded-xl bg-white p-6 shadow-sm lg:col-span-2">График</section>
      <section class="rounded-xl bg-white p-6 shadow-sm">Метрики</section>
    </main>
  </div>
</div>`,
          caption: 'lg:grid-cols-[16rem_1fr] задаёт сайдбар фиксированной ширины, а контенту — всё остальное. На мобильном сайдбар скрыт.',
        },
        {
          type: 'tip',
          title: 'Utility-first ≠ только утилиты',
          body: `Зрелый проект почти всегда гибрид: утилиты в разметке, компонентные классы для по-настоящему общих примитивов, токены для темы и немного собственного CSS для сложных эффектов.

Цель не в том, чтобы вообще не писать CSS. Цель в том, чтобы каждая строка CSS была осознанной и не превращалась в свалку из четырёх тысяч строк.`,
        },
        {
          type: 'text',
          title: 'Правило трёх: когда абстракция оправдана',
          body: `Не абстрагируй по первому повторению. Три похожих места — сигнал присмотреться, пять — почти наверняка пора. Но и тогда выбирай форму абстракции:

- одинаковый внешний вид и разные данные → компонент с пропсами;
- одинаковый набор утилит и разные варианты → словарь вариантов;
- общий CSS-примитив вне фреймворка → слой components и \`@apply\`.

Преждевременная абстракция вреднее дублирования: она связывает несвязанные места и заставляет прогибать компонент под каждый новый случай.`,
        },
        {
          type: 'compare',
          title: '@apply или Vue-компонент',
          left: {
            title: '@apply в CSS-слое',
            body: 'Стиль живёт в CSS и работает везде, где есть сгенерированный Tailwind. Хорош для одного простого примитива; не умеет вариантов и пропсов.',
            code: '@layer components {\n  .btn {\n    @apply rounded-lg px-4 py-2;\n  }\n}',
          },
          right: {
            title: 'Vue-компонент',
            body: 'Стиль рядом с разметкой, варианты через пропсы, слоты для содержимого. Хорош для продуктовых компонентов; требует дисциплины, чтобы не превратиться в свалку.',
            code: '<Button variant="ghost">Отмена</Button>',
          },
        },
        {
          type: 'warning',
          title: 'tailwind-merge не читает мысли',
          body: `\`tailwind-merge\` знает конфликты стандартных утилит (\`p-4\` против \`p-6\`), но не знает твоих компонентных классов. Для них нужны собственные правила слияния или явные варианты.

И он не решает конфликт «магически»: если в разметке одновременно \`bg-teal-600\` и \`bg-rose-600\` из разных источников, победит тот, что позже в сгенерированном CSS. Лучше не создавать конфликт, чем потом его лечить.`,
        },
        {
          type: 'task',
          title: 'Найди класс, который сканер не увидит',
          variant: 'find-bug',
          prompt: 'Сканер Tailwind не видит класс, собранный из частей. Найди строку, из-за которой статус останется без цвета.',
          code: `<script setup lang="ts">
const status = 'success'
const color = 'emerald'
</script>

<template>
  <p :class="'text-' + color + '-600'">Готово</p>
</template>`,
          language: 'vue',
          buggyLine: 7,
          explanation:
            'Tailwind статически сканирует исходники и ищет целые классы. Строка `text-` + color + `-600` существует только в рантайме, поэтому правило для `text-emerald-600` не сгенерируется. Полные классы нужно хранить в словаре.',
        },
        {
          type: 'task',
          title: 'Проблема → инструмент',
          variant: 'match',
          prompt: 'Сопоставь проблему с масштабированием интерфейса и подходящий инструмент.',
          pairs: [
            { left: 'Одна цепочка классов повторяется в пяти кнопках', right: 'Компонент кнопки с вариантами' },
            { left: 'p-4 и p-6 пришли из разных источников', right: 'tailwind-merge' },
            { left: 'Класс собирается как text- + color + -600', right: 'Словарь полных классов' },
            { left: 'Классы в файле идут вперемешку', right: 'prettier-plugin-tailwindcss' },
            { left: 'Общий примитив нужен и в Vue, и в старом HTML', right: '@layer components + @apply' },
          ],
          explanation:
            'У каждой проблемы свой уровень: компонент решает повторение, merge — конфликты, словарь — динамику, prettier — порядок, слой components — общий CSS-примитив. Не пытайся решить всё одним инструментом.',
        },
        {
          type: 'exercise',
          taskId: 'tw-ex-design-system',
        },
      ],
      quiz: [
        {
          id: 'tw-design-system-q1',
          question: 'Почему класс, собранный из частей строки (bg- + цвет + -500), может не сработать?',
          options: [
            'Сканер Tailwind ищет целые классы в исходниках и не выполняет код',
            'Браузер запрещает такие классы',
            'CSS не поддерживает дефисы',
            'Это работает только в тёмной теме',
          ],
          correct: 0,
          explanation: 'Tailwind статически анализирует текст: собранная в рантайме строка не существует в исходниках как целый класс.',
        },
        {
          id: 'tw-design-system-q2',
          question: 'Где @apply уместен в v4?',
          options: [
            'Везде вместо классов в разметке',
            'В @layer components/base для по-настоящему общих примитивов',
            'Только внутри HTML-атрибута style',
            'Только в JavaScript',
          ],
          correct: 1,
          explanation: '@apply полезен для небольших общих примитивов, но не должен подменять всю работу с классами.',
        },
        {
          id: 'tw-design-system-q3',
          question: 'Что лучше, чем дублировать длинную цепочку классов в десяти местах?',
          options: [
            'Скопировать ещё раз',
            'Вынести в компонент с вариантами',
            'Удалить стили',
            'Заменить на inline style',
          ],
          correct: 1,
          explanation: 'Компонент с явными вариантами убирает повторение и не теряет предсказуемость утилит.',
        },
      ],
      skills: ['tw-components-skill', 'tw-architecture-skill', 'tw-design-system-skill'],
      prerequisites: ['tw-theme-tokens'],
      xp: 90,
    },
  ],
  skills: [
    {
      id: 'tw-utility-skill',
      name: 'Utility-first подход',
      tech: 'tailwind',
      description: 'Понимание философии утилит и её компромиссов.',
      dependsOn: [],
      relatedLessons: ['tw-utility-first'],
    },
    {
      id: 'tw-spacing-skill',
      name: 'Пространство и размеры',
      tech: 'tailwind',
      description: 'Шкалы отступов, gap/space, ширина и высота с ограничениями.',
      dependsOn: ['tw-utility-skill'],
      relatedLessons: ['tw-utility-first'],
    },
    {
      id: 'tw-color-type-skill',
      name: 'Цвет и типографика',
      tech: 'tailwind',
      description: 'Оттенки как роли, прозрачность, шкала текста и насыщенность.',
      dependsOn: ['tw-utility-skill'],
      relatedLessons: ['tw-color-type-borders'],
    },
    {
      id: 'tw-border-shadow-skill',
      name: 'Границы и тени',
      tech: 'tailwind',
      description: 'border, rounded, shadow и ring для поверхностей и фокуса.',
      dependsOn: ['tw-color-type-skill'],
      relatedLessons: ['tw-color-type-borders'],
    },
    {
      id: 'tw-flex-grid-skill',
      name: 'Flex и Grid',
      tech: 'tailwind',
      description: 'Осевые раскладки и двумерные сетки, выравнивание и gap.',
      dependsOn: ['tw-spacing-skill'],
      relatedLessons: ['tw-flex-grid'],
    },
    {
      id: 'tw-position-skill',
      name: 'Позиционирование',
      tech: 'tailwind',
      description: 'relative/absolute, inset, sticky/fixed и управление слоями.',
      dependsOn: ['tw-flex-grid-skill'],
      relatedLessons: ['tw-flex-grid'],
    },
    {
      id: 'tw-responsive-skill',
      name: 'Адаптивность',
      tech: 'tailwind',
      description: 'Mobile-first мышление и breakpoint-префиксы.',
      dependsOn: ['tw-flex-grid-skill'],
      relatedLessons: ['tw-responsive-states'],
    },
    {
      id: 'tw-state-skill',
      name: 'Состояния интерфейса',
      tech: 'tailwind',
      description: 'hover, focus-visible, active, disabled, group и peer.',
      dependsOn: ['tw-responsive-skill'],
      relatedLessons: ['tw-responsive-states'],
    },
    {
      id: 'tw-dark-skill',
      name: 'Тёмная тема',
      tech: 'tailwind',
      description: 'dark-вариант, media- и class-стратегии.',
      dependsOn: ['tw-state-skill'],
      relatedLessons: ['tw-responsive-states'],
    },
    {
      id: 'tw-motion-skill',
      name: 'Переходы и анимации',
      tech: 'tailwind',
      description: 'Плавные состояния и уважение к prefers-reduced-motion.',
      dependsOn: ['tw-state-skill'],
      relatedLessons: ['tw-responsive-states'],
    },
    {
      id: 'tw-theme-skill',
      name: 'Тема и токены',
      tech: 'tailwind',
      description: 'Пространства имён @theme, кастомизация и @theme inline.',
      dependsOn: ['tw-color-type-skill', 'tw-responsive-skill'],
      relatedLessons: ['tw-theme-tokens'],
    },
    {
      id: 'tw-components-skill',
      name: 'Компонентные паттерны',
      tech: 'tailwind',
      description: 'Варианты, слои и @apply для общих примитивов.',
      dependsOn: ['tw-theme-skill'],
      relatedLessons: ['tw-design-system'],
    },
    {
      id: 'tw-architecture-skill',
      name: 'Организация интерфейсов',
      tech: 'tailwind',
      description: 'Структура файлов, порядок классов, слияние конфликтов.',
      dependsOn: ['tw-components-skill'],
      relatedLessons: ['tw-design-system'],
    },
    {
      id: 'tw-design-system-skill',
      name: 'Дизайн-система',
      tech: 'tailwind',
      description: 'Токены, примитивы, документация и контроль в масштабе.',
      dependsOn: ['tw-components-skill', 'tw-architecture-skill'],
      relatedLessons: ['tw-design-system'],
    },
    {
      id: 'tw-container-skill',
      name: 'Container queries и медиа',
      tech: 'tailwind',
      description: 'Адаптивность по размеру контейнера, пропорции и object-fit.',
      dependsOn: ['tw-position-skill'],
      relatedLessons: ['tw-layout-position'],
    },
    {
      id: 'tw-reuse-skill',
      name: 'Переиспользование стилей',
      tech: 'tailwind',
      description: '@apply, @utility, варианты и границы между утилитами и CSS.',
      dependsOn: ['tw-components-skill'],
      relatedLessons: ['tw-components', 'tw-design-system'],
    },
    {
      id: 'tw-form-skill',
      name: 'Формы и состояния полей',
      tech: 'tailwind',
      description: 'Стилизация полей, focus-visible, disabled, invalid, peer и ARIA.',
      dependsOn: ['tw-state-skill'],
      relatedLessons: ['tw-forms-states', 'tw-responsive-states'],
    },
  ],
  exercises: [
    {
      id: 'tw-ex-card',
      title: 'Карточка участника',
      tech: 'tailwind',
      difficulty: 1,
      summary: 'Собери карточку профиля на утилитах: flex-шапка, аватар, бейджи навыков и кнопка.',
      brief:
        'В гильдии участников показывают карточкой. Сверстай её только утилитами Tailwind, без собственного CSS: контейнер с границей, скруглением и тенью, шапка с аватаром и именем, список навыков-бейджей и кнопка.',
      requirements: [
        'Корневой элемент карточки содержит классы rounded, shadow, p-6 и max-w-sm',
        'Шапка карточки использует flex, items-center и gap-4',
        'Аватар: img с классами w-16 h-16 rounded-full',
        'Имя: заголовок с text-lg и font-semibold',
        'Список навыков: ul с минимум тремя li, каждый li оформлен бейджем (rounded-full, px-2)',
        'Кнопка имеет hover-состояние (например, hover:bg-teal-700)',
      ],
      skills: ['tw-utility-skill', 'tw-spacing-skill'],
      hints: [
        'Начни с контейнера: какие утилиты дадут ему карточный вид?',
        'Для шапки достаточно flex + items-center + gap-4: аватар и текст встанут в ряд.',
        'Квадратный аватар делают связкой w-16 h-16 rounded-full.',
        'Список навыков можно собрать как ul с flex flex-wrap gap-2, а каждый li оформить бейджем.',
      ],
      starter: {
        html: `<!-- Карточка участника: только утилиты Tailwind -->
<article class="">
  <div class="">
    <img src="avatar.png" alt="Аватар" class="" />
    <div>
      <h2 class="">Лина Ветрова</h2>
      <p class="">Фронтенд-инженер</p>
    </div>
  </div>

  <ul class="">
    <li>Vue</li>
    <li>TypeScript</li>
    <li>Tailwind</li>
  </ul>

  <button class="" type="button">Пригласить в команду</button>
</article>
`,
        css: '',
        js: '',
      },
      tests: [
        {
          id: 't1',
          description: 'Шапка карточки выстроена в ряд по центру с gap-4',
          check: {
            type: 'exists',
            selector: 'article [class~="flex"][class~="items-center"][class~="gap-4"]',
            description: 'Внутри article есть элемент с классами flex, items-center и gap-4',
          },
        },
        {
          id: 't2',
          description: 'Карточка ограничена по ширине и имеет внутренний отступ',
          check: {
            type: 'exists',
            selector: 'article[class~="max-w-sm"][class~="p-6"]',
            description: 'article с классами max-w-sm и p-6',
          },
        },
        {
          id: 't3',
          description: 'Аватар квадратный и круглый',
          check: {
            type: 'exists',
            selector: 'img[class~="w-16"][class~="h-16"][class~="rounded-full"]',
            description: 'img с классами w-16, h-16 и rounded-full',
          },
        },
        {
          id: 't4',
          description: 'У карточки есть тень и скругление',
          check: {
            type: 'exists',
            selector: 'article[class*="shadow"][class*="rounded"]',
            description: 'article с классами тени и скругления',
          },
        },
        {
          id: 't5',
          description: 'Минимум три навыка оформлены бейджами',
          check: {
            type: 'count',
            selector: 'article ul li[class~="rounded-full"]',
            min: 3,
            description: 'Три li внутри списка карточки с классом rounded-full',
          },
        },
        {
          id: 't6',
          description: 'У каждого бейджа есть горизонтальный отступ',
          check: {
            type: 'count',
            selector: 'article ul li[class~="px-2"]',
            min: 3,
            description: 'Три li с классом px-2',
          },
        },
        {
          id: 't7',
          description: 'У кнопки есть hover-состояние фона',
          check: {
            type: 'exists',
            selector: 'button[class*="hover:bg"]',
            description: 'button с hover-утилитой фона',
          },
        },
        {
          id: 't8',
          description: 'Имя оформлено крупным полужирным заголовком',
          check: {
            type: 'exists',
            selector: 'h2[class*="text-lg"][class*="font-semibold"]',
            description: 'h2 с классами text-lg и font-semibold',
          },
        },
      ],
      xp: 60,
      relatedLessonId: 'tw-utility-first',
    },
    {
      id: 'tw-ex-responsive',
      title: 'Адаптивная сетка дашборда',
      tech: 'tailwind',
      difficulty: 2,
      summary: 'Собери сетку карточек, которая перестраивается от одной колонки до трёх, с hover- и focus-состояниями.',
      brief:
        'Ты делаешь панель метрик. Нужна адаптивная сетка из трёх карточек, поддержка тёмной темы и кнопки, которые одинаково хорошо ведут себя мышью и клавиатурой. Tailwind-классы проверяются по разметке.',
      requirements: [
        'Контейнер: grid, gap-6, одна колонка на мобильном, две с md и три с xl',
        'Каждая из трёх карточек: bg-white, p-6, rounded-xl, shadow-sm, hover:shadow-lg и transition-shadow',
        'Внутри каждой карточки есть заголовок h3 и кнопка',
        'Кнопка: hover:bg-teal-700, focus-visible:ring-2 и active:scale-95',
        'Обёртка страницы поддерживает тёмную тему: dark:bg-slate-900',
        'Карточки и кнопки тоже имеют dark-варианты: например, dark:bg-slate-800 и dark:text-slate-100',
      ],
      skills: ['tw-responsive-skill', 'tw-state-skill', 'tw-dark-skill'],
      hints: [
        'Начинай с мобильного: grid grid-cols-1. Префиксы добавляй только когда места станет больше.',
        'hover:shadow-lg без transition-shadow сработает, но резко. Добавь переход.',
        'focus-visible:ring-2 требует убрать стандартный outline или дополнить его: не оставляй два индикатора сразу.',
        'Тёмная тема ставится на обёртку: dark:bg-slate-900, а внутри карточек добавь dark:bg-slate-800 и dark:text-slate-100.',
      ],
      starter: {
        html: `<!-- Адаптивный дашборд метрик -->
<div class="">
  <h1 class="mb-6 text-2xl font-bold">Метрики потока</h1>

  <section class="">
    <article class="">
      <h3 class="font-semibold">Уроки</h3>
      <p class="text-3xl font-bold">12</p>
      <button class="" type="button">Открыть</button>
    </article>

    <article class="">
      <h3 class="font-semibold">Навыки</h3>
      <p class="text-3xl font-bold">14</p>
      <button class="" type="button">Открыть</button>
    </article>

    <article class="">
      <h3 class="font-semibold">XP</h3>
      <p class="text-3xl font-bold">860</p>
      <button class="" type="button">Открыть</button>
    </article>
  </section>
</div>
`,
        css: '',
        js: '',
      },
      tests: [
        {
          id: 't1',
          description: 'Контейнер использует grid с отступом gap-6',
          check: {
            type: 'exists',
            selector: 'section[class~="grid"][class~="gap-6"]',
            description: 'section с классами grid и gap-6',
          },
        },
        {
          id: 't2',
          description: 'С md сетка становится двухколоночной',
          check: {
            type: 'exists',
            selector: 'section[class*="md:grid-cols-2"]',
            description: 'У контейнера есть класс md:grid-cols-2',
          },
        },
        {
          id: 't3',
          description: 'С xl сетка становится трёхколоночной',
          check: {
            type: 'exists',
            selector: 'section[class*="xl:grid-cols-3"]',
            description: 'У контейнера есть класс xl:grid-cols-3',
          },
        },
        {
          id: 't4',
          description: 'Все три карточки имеют hover-тень',
          check: {
            type: 'count',
            selector: 'article[class*="hover:shadow-lg"]',
            min: 3,
            description: 'Минимум три article с hover:shadow-lg',
          },
        },
        {
          id: 't5',
          description: 'У каждой кнопки есть видимое кольцо фокуса',
          check: {
            type: 'count',
            selector: 'button[class*="focus-visible:ring-2"]',
            min: 3,
            description: 'Три button с focus-visible:ring-2',
          },
        },
        {
          id: 't6',
          description: 'Страница поддерживает тёмную тему',
          check: {
            type: 'exists',
            selector: 'div[class*="dark:bg-slate-900"]',
            description: 'Обёртка с классом dark:bg-slate-900',
          },
        },
        {
          id: 't7',
          description: 'У карточек плавная смена тени',
          check: {
            type: 'count',
            selector: 'article[class*="transition-shadow"]',
            min: 3,
            description: 'Три article с transition-shadow',
          },
        },
        {
          id: 't8',
          description: 'В сетке ровно три карточки',
          check: {
            type: 'count',
            selector: 'section article',
            min: 3,
            description: 'Минимум три article внутри section',
          },
        },
        {
          id: 't9',
          description: 'У каждой карточки есть заголовок h3',
          check: {
            type: 'count',
            selector: 'article h3',
            min: 3,
            description: 'Три h3 внутри карточек',
          },
        },
        {
          id: 't10',
          description: 'Кнопки дают отклик на нажатие',
          check: {
            type: 'count',
            selector: 'button[class*="active:scale-95"]',
            min: 3,
            description: 'Три button с active:scale-95',
          },
        },
        {
          id: 't11',
          description: 'Карточки имеют тёмный вариант фона',
          check: {
            type: 'count',
            selector: 'article[class*="dark:bg-slate-800"]',
            min: 3,
            description: 'Три article с dark:bg-slate-800',
          },
        },
      ],
      xp: 90,
      relatedLessonId: 'tw-responsive-states',
    },
    {
      id: 'tw-ex-design-system',
      title: 'Мини-дизайн-система «Поток»',
      tech: 'tailwind',
      difficulty: 3,
      summary: 'Собери каталог компонентов на токенах темы: кнопки-варианты, карточки и бейджи.',
      brief:
        'Тема с токенами brand, radius-card и shadow-card уже объявлена в стартовом CSS через @theme. Твоя задача — использовать её в разметке и собрать повторяемые компонентные классы (btn, card, badge) в осмысленный каталог.',
      requirements: [
        'Минимум две кнопки с базовым классом btn, у одной из них есть btn-primary',
        'У кнопок явно указан type="button"',
        'Минимум две карточки с классом card',
        'Где-то в разметке использованы утилиты bg-brand-500, text-brand-700 и rounded-card',
        'Хотя бы один бейдж с классом badge',
        'На странице есть заголовок h1',
      ],
      skills: ['tw-components-skill', 'tw-design-system-skill'],
      hints: [
        'Сначала посмотри, какие токены уже есть в @theme стартового CSS.',
        'Компонентные классы комбинируются с утилитами: class="card p-6".',
        'Вариант кнопки удобно делать вторым классом: class="btn btn-primary".',
        'Не забудь про доступность: у кнопок type="button", у карточек осмысленные заголовки.',
      ],
      starter: {
        html: `<!-- Каталог компонентов дизайн-системы -->
<section class="p-8">
  <h1 class="mb-8 text-2xl font-bold">Дизайн-система «Поток»</h1>

  <div class="mb-8 flex gap-3">
    <button class="">Основная</button>
    <button class="">Тихая</button>
  </div>

  <div class="grid gap-4 md:grid-cols-2">
    <article class="">
      <h2 class="text-lg font-semibold">Карточка</h2>
      <p class="text-slate-500">Содержимое карточки.</p>
    </article>

    <article class="">
      <h2 class="text-lg font-semibold">Ещё карточка</h2>
      <span class="">Бейдж</span>
    </article>
  </div>
</section>
`,
        css: `@import "tailwindcss";

@theme {
  --color-brand-50: #f0fdfa;
  --color-brand-500: #14b8a6;
  --color-brand-600: #0d9488;
  --color-brand-700: #0f766e;
  --radius-card: 1rem;
  --shadow-card: 0 12px 32px rgb(15 118 110 / 0.12);
}

@layer components {
  .btn {
    @apply inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors;
  }
  .btn-primary {
    @apply bg-brand-500 text-white hover:bg-brand-600;
  }
  .card {
    @apply rounded-card border border-slate-200 bg-white p-6 shadow-card;
  }
  .badge {
    @apply inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700;
  }
}
`,
        js: '',
      },
      tests: [
        {
          id: 't1',
          description: 'Есть минимум две кнопки с базовым классом btn',
          check: { type: 'count', selector: 'button.btn', min: 2, description: 'Две или больше button.btn' },
        },
        {
          id: 't2',
          description: 'Есть кнопка-вариант btn-primary',
          check: { type: 'exists', selector: 'button.btn-primary', description: 'button с классами btn btn-primary' },
        },
        {
          id: 't3',
          description: 'Кнопка-вариант не отправляет форму случайно',
          check: { type: 'attribute', selector: 'button.btn-primary', name: 'type', value: 'button', description: 'У btn-primary есть type="button"' },
        },
        {
          id: 't4',
          description: 'Есть минимум две карточки',
          check: { type: 'count', selector: 'article.card', min: 2, description: 'Две или больше article.card' },
        },
        {
          id: 't5',
          description: 'Использован токен цвета bg-brand-500',
          check: { type: 'exists', selector: '[class*="bg-brand-500"]', description: 'Есть класс bg-brand-500' },
        },
        {
          id: 't6',
          description: 'Использован токен радиуса rounded-card',
          check: { type: 'exists', selector: '[class*="rounded-card"]', description: 'Есть класс rounded-card' },
        },
        {
          id: 't7',
          description: 'Есть бейдж',
          check: { type: 'exists', selector: '.badge', description: 'Есть элемент с классом badge' },
        },
        {
          id: 't8',
          description: 'У страницы есть заголовок h1',
          check: { type: 'exists', selector: 'h1', description: 'Есть h1' },
        },
        {
          id: 't9',
          description: 'Использован токен текста text-brand-700',
          check: { type: 'exists', selector: '[class*="text-brand-700"]', description: 'Есть класс text-brand-700' },
        },
        {
          id: 't10',
          description: 'У каждой карточки есть заголовок h2',
          check: { type: 'count', selector: 'article.card h2', min: 2, description: 'Два h2 внутри article.card' },
        },
        {
          id: 't11',
          description: 'Все кнопки btn безопасны по умолчанию',
          check: { type: 'count', selector: 'button.btn[type="button"]', min: 2, description: 'Две или больше button.btn с type="button"' },
        },
      ],
      xp: 120,
      relatedLessonId: 'tw-design-system',
    },
    {
      id: 'tw-ex-media-card',
      title: 'Карточка с обложкой и двумя метками',
      tech: 'tailwind',
      difficulty: 2,
      summary: 'Собери карточку потока: изображение с фиксированной пропорцией и обрезкой, бейдж и метка длительности поверх медиа.',
      brief:
        'В ленте потоков карточка показывает обложку, метку «Новое» и длительность. Обложка не должна искажаться на любой ширине, метки не должны вылезать за скруглённые углы, а сама карточка обязана тянуться по ширине родителя с разумным пределом.',
      requirements: [
        'Корень карточки: relative, overflow-hidden, rounded-* и max-w-*',
        'Изображение: w-full, aspect-* (например, aspect-video) и object-cover',
        'Две метки поверх медиа: бейдж «Новое» и длительность, обе absolute',
        'У бейджа есть top-* и right-*, у длительности — bottom-*',
        'У обеих меток есть z-* и полупрозрачный фон (например, bg-black/60)',
        'Под медиа есть блок с заголовком h3 и коротким описанием',
      ],
      skills: ['tw-position-skill', 'tw-container-skill'],
      hints: [
        'Начни с корня: что нужно, чтобы абсолютные метки считали координаты от карточки, а не от страницы?',
        'Обложке задай рамку пропорции и способ вписывания: одно свойство держит форму, другое сохраняет саму картинку.',
        'Метки вынимаются из потока. Одной нужны top и right, другой — bottom (и, возможно, left).',
        'Полупрозрачный фон задаётся слэшем: bg-black/60. Не забудь z-*, чтобы метки гарантированно были выше изображения.',
      ],
      starter: {
        html: `<!-- Карточка потока: обложка и две метки -->
<article class="">
  <img src="cover.jpg" alt="Обложка потока" class="" />
  <span class="">Новое</span>
  <span class="">12:40</span>

  <div class="p-4">
    <h3 class="font-semibold">Поток утилит</h3>
    <p class="mt-1 text-sm text-slate-500">Короткое описание выпуска.</p>
  </div>
</article>
`,
        css: '',
        js: '',
      },
      tests: [
        {
          id: 't1',
          description: 'Карточка служит точкой отсчёта и обрезает лишнее',
          check: {
            type: 'exists',
            selector: 'article[class~="relative"][class~="overflow-hidden"]',
            description: 'article с классами relative и overflow-hidden',
          },
        },
        {
          id: 't2',
          description: 'У карточки есть скругление и предел ширины',
          check: {
            type: 'exists',
            selector: 'article[class*="rounded-"][class*="max-w-"]',
            description: 'article с rounded-* и max-w-*',
          },
        },
        {
          id: 't3',
          description: 'Обложка держит пропорцию и не искажается',
          check: {
            type: 'exists',
            selector: 'img[class~="w-full"][class~="object-cover"][class*="aspect-"]',
            description: 'img с классами w-full, object-cover и aspect-*',
          },
        },
        {
          id: 't4',
          description: 'Две метки вынуты из потока',
          check: {
            type: 'count',
            selector: 'article > span[class~="absolute"]',
            min: 2,
            description: 'Два span с классом absolute внутри article',
          },
        },
        {
          id: 't5',
          description: 'Бейдж прижат к правому верхнему углу',
          check: {
            type: 'exists',
            selector: 'span[class*="top-"][class*="right-"]',
            description: 'span с классами top-* и right-*',
          },
        },
        {
          id: 't6',
          description: 'Метка длительности прижата к низу',
          check: {
            type: 'exists',
            selector: 'span[class*="bottom-"]',
            description: 'span с классом bottom-*',
          },
        },
        {
          id: 't7',
          description: 'Обе метки лежат выше изображения',
          check: {
            type: 'count',
            selector: 'span[class*="z-"]',
            min: 2,
            description: 'Два span с классом z-*',
          },
        },
        {
          id: 't8',
          description: 'У меток полупрозрачная подложка',
          check: {
            type: 'count',
            selector: 'span[class*="bg-"][class*="/"]',
            min: 2,
            description: 'Два span с полупрозрачным фоном вида bg-*/60',
          },
        },
        {
          id: 't9',
          description: 'Под обложкой есть заголовок карточки',
          check: {
            type: 'exists',
            selector: 'article h3',
            description: 'h3 внутри article',
          },
        },
      ],
      xp: 80,
      relatedLessonId: 'tw-layout-position',
    },
    {
      id: 'tw-ex-form-states',
      title: 'Форма подписки с состояниями',
      tech: 'tailwind',
      difficulty: 3,
      summary: 'Собери форму с email, textarea и кастомным чекбоксом: focus-visible, disabled, invalid, peer-checked и ARIA-связи.',
      brief:
        'Форма подписки должна оставаться понятной в любом состоянии: при фокусе, ошибке, отключении и отметке чекбокса. Стилизуй поля утилитами, свяжи подсказку через aria-describedby, а чекбокс оформи через peer.',
      requirements: [
        'Email: input type="email", required и aria-describedby на подсказку',
        'Email: focus-visible:ring-* и invalid:border-rose-500',
        'Email: disabled:bg-* и disabled:cursor-not-allowed',
        'Textarea: resize-y, min-h-* и те же состояния фокуса',
        'Кнопка: type="submit", disabled:opacity-50, disabled:cursor-not-allowed и focus-visible:ring-2',
        'Чекбокс: input с классом peer, подпись после него использует peer-checked:text-*',
        'Контейнер ошибки: role="alert"',
      ],
      skills: ['tw-state-skill', 'tw-form-skill'],
      hints: [
        'Состояния не должны быть единственным индикатором: ошибке нужен текст, а полю — связь с ним.',
        'aria-describedby указывает на id подсказки. Проверь, что такой id действительно есть в разметке.',
        'peer работает только вперёд: чекбокс должен стоять до подписи, которую он меняет.',
        'Кольцо фокуса — это связка ring-2 и цвета кольца. Не убирай outline, не добавив замену.',
      ],
      starter: {
        html: `<!-- Форма подписки: состояния и доступность -->
<form class="mx-auto max-w-md space-y-5 p-6">
  <div>
    <label for="email" class="block text-sm font-medium text-slate-700">Email</label>
    <input id="email" name="email" type="email" class="" />
    <p id="email-hint" class="mt-1 text-xs text-slate-500">На этот адрес придёт подтверждение.</p>
  </div>

  <div>
    <label for="note" class="block text-sm font-medium text-slate-700">Комментарий</label>
    <textarea id="note" name="note" rows="3" class=""></textarea>
  </div>

  <label class="flex items-center gap-2">
    <input type="checkbox" class="" />
    <span class="text-sm text-slate-600">Согласен с условиями</span>
  </label>

  <p class="text-sm text-rose-600">Проверь заполнение полей.</p>

  <button type="submit" class="">Подписаться</button>
</form>
`,
        css: '',
        js: '',
      },
      tests: [
        {
          id: 't1',
          description: 'Email обязателен',
          check: {
            type: 'attribute',
            selector: 'input[type="email"]',
            name: 'required',
            description: 'У input[type="email"] есть атрибут required',
          },
        },
        {
          id: 't2',
          description: 'Email связан с подсказкой',
          check: {
            type: 'attribute',
            selector: 'input[type="email"]',
            name: 'aria-describedby',
            value: 'email-hint',
            description: 'У email aria-describedby="email-hint"',
          },
        },
        {
          id: 't3',
          description: 'Подсказка существует',
          check: {
            type: 'exists',
            selector: '#email-hint',
            description: 'Есть элемент с id="email-hint"',
          },
        },
        {
          id: 't4',
          description: 'У email есть кольцо фокуса',
          check: {
            type: 'exists',
            selector: 'input[type="email"][class*="focus-visible:ring"]',
            description: 'У email класс focus-visible:ring-*',
          },
        },
        {
          id: 't5',
          description: 'У email есть стиль ошибки',
          check: {
            type: 'exists',
            selector: 'input[type="email"][class*="invalid:border-rose-500"]',
            description: 'У email класс invalid:border-rose-500',
          },
        },
        {
          id: 't6',
          description: 'У email есть стиль отключённого поля',
          check: {
            type: 'exists',
            selector: 'input[type="email"][class*="disabled:"]',
            description: 'У email есть класс disabled:*',
          },
        },
        {
          id: 't7',
          description: 'Textarea можно растягивать по вертикали',
          check: {
            type: 'exists',
            selector: 'textarea[class~="resize-y"][class*="min-h-"]',
            description: 'textarea с классами resize-y и min-h-*',
          },
        },
        {
          id: 't13',
          description: 'У textarea есть кольцо фокуса',
          check: {
            type: 'exists',
            selector: 'textarea[class*="focus-visible:ring"]',
            description: 'У textarea есть класс focus-visible:ring-*',
          },
        },
        {
          id: 't8',
          description: 'Кнопка показывает отключение и фокус',
          check: {
            type: 'exists',
            selector: 'button[class*="disabled:opacity-50"][class*="focus-visible:ring-2"]',
            description: 'button с disabled:opacity-50 и focus-visible:ring-2',
          },
        },
        {
          id: 't9',
          description: 'Чекбокс помечен как peer',
          check: {
            type: 'exists',
            selector: 'input[type="checkbox"][class~="peer"]',
            description: 'input[type="checkbox"] с классом peer',
          },
        },
        {
          id: 't10',
          description: 'Подпись реагирует на отмеченный чекбокс',
          check: {
            type: 'exists',
            selector: 'label span[class*="peer-checked:text-"]',
            description: 'span после peer с классом peer-checked:text-*',
          },
        },
        {
          id: 't11',
          description: 'Контейнер ошибки объявлен как alert',
          check: {
            type: 'exists',
            selector: '[role="alert"]',
            description: 'Есть элемент с role="alert"',
          },
        },
        {
          id: 't12',
          description: 'Кнопка отправляет форму',
          check: {
            type: 'attribute',
            selector: 'button',
            name: 'type',
            value: 'submit',
            description: 'У кнопки type="submit"',
          },
        },
      ],
      xp: 100,
      relatedLessonId: 'tw-forms-states',
    },
  ],
}
