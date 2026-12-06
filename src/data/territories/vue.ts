import type { TerritoryBundle } from '@/types'

export const vueBundle: TerritoryBundle = {
  territory: {
    id: 'vue',
    order: 5,
    title: 'Vue 3',
    subtitle: 'Разработка приложений',
    description:
      'Реактивность, компонентная архитектура и полный путь от первого приложения до маршрутизации, глобального состояния и работы с API.',
    lore:
      'Пятая территория мира. Цитадель Реактивности стоит на переплетении живых потоков: измени один сигнал в Дворе Сигналов, и стены откликнутся сами. Здесь не приказывают интерфейсу, а описывают зависимости, и он обновляется без ручного труда. За первым двором тянутся Двор Компонентов и Ворота Приложения: пройди их по порядку, иначе каналы запутаются и данные потекут не туда.',
    difficulty: 4,
    color: '#34d399',
    accent: '#6ee7b7',
    icon: 'layers',
  },
  modules: [
    {
      id: 'vue-mod-reactivity',
      territoryId: 'vue',
      title: 'Реактивность и Composition API',
      summary: 'Состояние, производные значения, побочные эффекты и жизненный цикл компонента.',
      level: 'base',
      skills: [
        'vue-basics-skill',
        'vue-lifecycle-skill',
        'vue-ref-skill',
        'vue-reactive-skill',
        'vue-computed-skill',
        'vue-watch-skill',
      ],
    },
    {
      id: 'vue-mod-components',
      territoryId: 'vue',
      title: 'Компоненты',
      summary: 'Контракты компонентов, слоты, динамический рендер, provide/inject и composables.',
      level: 'middle',
      skills: [
        'vue-components-skill',
        'vue-props-emits-skill',
        'vue-slots-skill',
        'vue-provide-inject-skill',
        'vue-composables-skill',
      ],
    },
    {
      id: 'vue-mod-app',
      territoryId: 'vue',
      title: 'Приложение',
      summary: 'Маршрутизация, глобальное состояние, формы, работа с API и качество кода.',
      level: 'advanced',
      skills: ['vue-router-skill', 'vue-pinia-skill', 'vue-api-skill'],
    },
    {
      id: 'vue-router-module',
      territoryId: 'vue',
      title: 'Vue Router: навигация в SPA',
      summary: 'От маршрутов и параметров до guards, layouts и архитектуры защищённых приложений.',
      level: 'advanced',
      skills: ['vue-router-skill', 'vue-router-guards-skill', 'vue-router-arch-skill'],
    },
    {
      id: 'vue-mod-state',
      territoryId: 'vue',
      title: 'Управление состоянием: Pinia',
      summary: 'Глобальное состояние, домены store, плагины, persistence и связь с маршрутизацией.',
      level: 'advanced',
      skills: ['vue-pinia-basics-skill', 'vue-pinia-architecture-skill'],
    },
  ],
  lessons: [
    {
      id: 'vue-intro',
      moduleId: 'vue-mod-reactivity',
      territoryId: 'vue',
      title: 'Vue 3 и script setup: первое приложение',
      summary:
        'Что такое Vue, как устроен однофайловый компонент и почему script setup стал основным способом писать компоненты.',
      duration: 25,
      goals: [
        'Понять декларативную модель Vue',
        'Собрать и смонтировать первое приложение',
        'Разобраться в структуре SFC и script setup',
        'Познакомиться с хуками жизненного цикла',
      ],
      sections: [
        {
          type: 'text',
          title: 'Декларативный интерфейс',
          body: `Vue — прогрессивный фреймворк для интерфейсов: его можно подключить одним скриптом к готовой странице или собрать на нём целое приложение. Главная идея: ты описываешь, **как состояние превращается в разметку**, а фреймворк сам решает, что и когда обновить в DOM.

Императивный код звучит как инструкция: «найди кнопку, повесь обработчик, при клике измени текст». Декларативный — как описание: «кнопка показывает счётчик, счётчик хранится вот здесь». Чем больше интерфейс, тем сильнее выигрывает второй подход: не нужно помнить все места, где разработчик обязан вручную синхронизировать экран и данные.`,
        },
        {
          type: 'code',
          title: 'Первое приложение',
          language: 'html',
          code: `<div id="app"></div>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<script>
  const { createApp, ref } = Vue

  createApp({
    setup() {
      const count = ref(0)
      return { count }
    },
    template: \`
      <button @click="count++">
        Нажато: {{ count }}
      </button>
    \`,
  }).mount('#app')
</script>`,
          caption: 'createApp создаёт приложение, а mount вставляет его в элемент #app.',
        },
        {
          type: 'text',
          title: 'Однофайловые компоненты',
          body: `В реальном проекте компоненты пишут в файлах \`.vue\`. Такой файл (SFC, Single-File Component) содержит три блока: \`<script>\` с логикой, \`<template>\` с разметкой и \`<style>\` с оформлением.

Блок \`<script setup>\` — это синтаксический сахар над обычным \`setup()\`. Всё, что объявлено на верхнем уровне, автоматически доступно шаблону: не нужно ничего возвращать. Компилятор сам превращает такой код в функцию setup компонента.`,
        },
        {
          type: 'code',
          title: 'Компонент целиком',
          language: 'vue',
          code: `<script setup>
import { ref, onMounted } from 'vue'

const count = ref(0)
const button = ref(null)

onMounted(() => {
  console.log('компонент уже в DOM')
})

function increment() {
  count.value += 1
}
</script>

<template>
  <button ref="button" @click="increment">
    Нажато: {{ count }}
  </button>
</template>

<style scoped>
button {
  padding: 8px 16px;
  border-radius: 8px;
}
</style>`,
        },
        {
          type: 'compare',
          title: 'Options API и Composition API',
          left: {
            title: 'Options API',
            body: 'Логика разложена по опциям: data, methods, computed, watch. Просто для маленьких компонентов, но одна фича часто размазана по нескольким блокам.',
            code: `export default {
  data() {
    return { count: 0 }
  },
  methods: {
    increment() {
      this.count += 1
    },
  },
}`,
          },
          right: {
            title: 'Composition API',
            body: 'Код группируется вокруг логики, а не вокруг опций. Отдельные куски можно выносить в composables и переиспользовать.',
            code: `import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value += 1
}`,
          },
        },
        {
          type: 'steps',
          title: 'Жизненный цикл компонента',
          items: [
            {
              title: 'setup',
              body: 'Создание реактивного состояния. Весь верхний уровень script setup и есть этот этап.',
            },
            {
              title: 'onBeforeMount → onMounted',
              body: 'Сначала компонент ещё не вставлен в DOM, затем уже вставлен. В onMounted доступны элементы через ref и можно подписываться на внешние события.',
            },
            {
              title: 'onBeforeUpdate → onUpdated',
              body: 'Срабатывают перед и после перерисовки из-за изменения реактивных данных. Нужны редко: чаще хватает computed.',
            },
            {
              title: 'onBeforeUnmount → onUnmounted',
              body: 'Компонент вот-вот исчезнет, затем исчез окончательно. Здесь чистят таймеры, подписки и слушатели событий.',
            },
          ],
        },
        {
          type: 'tip',
          title: 'ref в скрипте и в шаблоне',
          body: 'В JavaScript значение ref живёт в поле `.value`: `count.value += 1`. В шаблоне Vue разворачивает ref автоматически, поэтому там пишут просто `{{ count }}`. Это частая причина путаницы у новичков.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: как было бы без Vue',
          description: 'Обычный JavaScript: каждый шаг обновления интерфейса описан вручную. Сравни объём кода с первым примером на Vue.',
          html: `<button id="counter">Нажато: 0</button>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
button { padding: 8px 16px; font-size: 16px; cursor: pointer; }`,
          js: `let count = 0
const button = document.getElementById('counter')

button.addEventListener('click', () => {
  count += 1
  button.textContent = 'Нажато: ' + count
})`,
        },
        {
          type: 'text',
          title: 'Реактивность: главная идея Vue',
          body: `**Реактивность** (reactivity) — механизм, при котором изменение данных автоматически обновляет те места интерфейса, которые от этих данных зависят. Ты не командуешь «перерисуй кнопку»: ты меняешь значение, а Vue сам находит, кого это касается.

Представь таблицу в Excel. В ячейке B1 формула «=A1*2». Меняешь A1 — B1 пересчитывается сама, потому что зависимость уже известна. В Vue так же: компонент, который прочитал \`count\`, становится зависимым от \`count\`, и при изменении попадает в очередь на обновление.

Под капотом три шага:
- **чтение** регистрирует зависимость: «этот рендер использует count»;
- **запись** уведомляет подписчиков: «count изменился»;
- **планировщик** объединяет изменения и обновляет компонент один раз за тик, а не десять раз подряд.

Обычная переменная ничего этого не умеет: у неё нет ни геттера, ни сеттера, которые могли бы заметить чтение и запись. Поэтому состояние во Vue хранят в \`ref\` или \`reactive\`.`,
        },
        {
          type: 'table',
          title: 'Что происходит при изменении ref',
          head: ['Шаг', 'Что делает Vue', 'Что видит пользователь'],
          rows: [
            ['1. Чтение', 'Рендер-функция читает count.value, Vue записывает компонент в зависимости count.', 'Ничего: это подготовка.'],
            ['2. Запись', 'count.value = 1 вызывает сеттер, зависимости получают уведомление.', 'Пока ничего: обновление отложено.'],
            ['3. Очередь', 'Планировщик ставит компонент в очередь и склеивает несколько изменений.', 'Ничего.'],
            ['4. Перерендер', 'Рендер-функция выполняется заново и строит новое дерево VNode.', 'Промежуточный этап.'],
            ['5. Patch', 'Vue сравнивает старое и новое дерево и меняет только отличающиеся DOM-узлы.', 'Обновлённый текст на экране.'],
          ],
        },
        {
          type: 'mistake',
          title: 'ref без .value',
          body: `В скрипте \`const count = ref(0)\` создаёт **обёртку**, а не число. Запись \`count += 1\` заменит обёртку обычным значением и сломает реактивность: отслеживать станет нечего. Правильно: \`count.value += 1\`.

В шаблоне наоборот: Vue разворачивает ref автоматически, поэтому там пишут \`{{ count }}\`, а не \`{{ count.value }}\`. Авторазворачивание работает на верхнем уровне шаблона; внутри массива или обычного объекта ref останется обёрткой.`,
        },
        {
          type: 'tip',
          title: 'Почему SFC удобен',
          body: `Однофайловый компонент держит вместе разметку, логику и стили одной единицы интерфейса. Компилятор Vue разбирает \`<template>\` в рендер-функцию, \`<script setup>\` в \`setup()\`, а \`<style scoped>\` добавляет селекторам уникальный атрибут компонента, чтобы стили не протекали наружу. Такой файл проще ревьюить, тестировать и переносить между проектами.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор SFC-счётчика по строкам',
          language: 'vue',
          code: `<script setup>
import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value += 1
}
</script>

<template>
  <button @click="increment">
    Нажато: {{ count }}
  </button>
</template>`,
          steps: [
            {
              title: 'Блок логики',
              lines: [1, 2],
              body: '`<script setup>` открывает логику компонента. Импорт `ref` нужен, потому что реактивные обёртки не входят в глобальный объект Vue: их приносят из пакета `vue`.',
            },
            {
              title: 'Реактивное состояние',
              lines: [4],
              body: '`count` — не число, а ref-обёртка со значением 0. Шаблон читает её как `count`, а скрипт — как `count.value`.',
            },
            {
              title: 'Единственное место записи',
              lines: [6, 7, 8],
              body: 'Функция `increment` увеличивает `count.value` на единицу. Это централизованное изменение: если логика усложнится, менять её нужно здесь, а не в разметке.',
            },
            {
              title: 'Привязка к событию',
              lines: [12],
              body: '`@click="increment"` — сокращение `v-on:click`. Vue вешает настоящий DOM-обработчик на кнопку и вызывает функцию при клике.',
            },
            {
              title: 'Интерполяция',
              lines: [13],
              body: '`{{ count }}` вставляет значение в текст узла. После изменения count рендер-функция выполнится заново, Vue сравнит «Нажато: 0» и «Нажато: 1» и изменит только текстовый узел, не пересоздавая кнопку.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи результат',
          variant: 'predict',
          prompt: 'Сколько покажет абзац после одного клика по кнопке?',
          code: `<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <p>{{ count }}</p>
  <button @click="count++">+1</button>
</template>`,
          language: 'vue',
          options: ['0', '1', 'Ошибка: в шаблоне нельзя изменять ref', 'Ничего не изменится'],
          correct: 1,
          explanation: 'В шаблоне ref разворачивается, и выражение count++ компилируется в count.value++. Сеттер уведомляет компонент, тот перерисовывается, и абзац показывает 1.',
        },
      ],
      quiz: [
        {
          id: 'vue-intro-q1',
          question: 'Что делает вызов mount("#app")?',
          options: [
            'Создаёт элемент #app в документе',
            'Монтирует приложение в элемент с id app',
            'Подключает глобальный CSS',
            'Регистрирует компонент App',
          ],
          correct: 1,
          explanation: 'mount принимает селектор или сам элемент и отрисовывает приложение внутри него.',
        },
        {
          id: 'vue-intro-q2',
          question: 'Что из перечисленного автоматически доступно шаблону в script setup?',
          options: [
            'Только значения, возвращённые через return',
            'Все переменные и функции верхнего уровня',
            'Только реактивные переменные',
            'Только props',
          ],
          correct: 1,
          explanation: 'script setup компилируется так, что все привязки верхнего уровня попадают в шаблон.',
        },
        {
          id: 'vue-intro-q3',
          question: 'Какой хук вызывается после вставки компонента в DOM?',
          options: ['onCreate', 'onMounted', 'onRendered', 'onInsert'],
          correct: 1,
          explanation: 'onMounted срабатывает, когда компонент уже смонтирован, и в нём доступны элементы через ref.',
        },
      ],
      skills: ['vue-basics-skill', 'vue-lifecycle-skill'],
      prerequisites: [],
      xp: 50,
    },
    {
      id: 'vue-ref-reactive',
      moduleId: 'vue-mod-reactivity',
      territoryId: 'vue',
      title: 'ref и reactive: два способа хранить состояние',
      summary:
        'Разбираемся, когда использовать ref, когда reactive и почему деструктуризация ломает реактивность.',
      duration: 22,
      goals: [
        'Создавать реактивные примитивы через ref',
        'Работать с объектами через reactive',
        'Понимать разницу между .value и прямым доступом',
        'Не терять реактивность при деструктуризации',
      ],
      sections: [
        {
          type: 'text',
          title: 'Одна задача, две формы',
          body: `\`ref\` и \`reactive\` решают одну задачу: сделать значение «наблюдаемым», чтобы Vue знал, где его перерисовать. Разница в форме и ограничениях.

\`ref\` принимает любое значение и возвращает объект с полем \`.value\`. \`reactive\` принимает только объект и возвращает прокси, у которого свойства доступны напрямую.`,
        },
        {
          type: 'code',
          title: 'ref для примитивов и объектов',
          language: 'js',
          code: `import { ref } from 'vue'

const count = ref(0)
const user = ref({ name: 'Ада' })

count.value += 1
user.value.name = 'Грейс'

console.log(count.value) // 1`,
          caption: 'В шаблоне ref разворачивается: {{ count }}, {{ user.name }}.',
        },
        {
          type: 'text',
          title: 'Автоматическое разворачивание',
          body: `В шаблоне Vue сам разворачивает ref: можно писать \`{{ count }}\`, а не \`{{ count.value }}\`. Исключение — ref внутри массива или коллекции, где авторазворачивание не срабатывает.

\`reactive\` удобен для форм и вложенных структур: свойства читаются и пишутся как у обычного объекта.`,
        },
        {
          type: 'code',
          title: 'reactive для объекта формы',
          language: 'js',
          code: `import { reactive } from 'vue'

const form = reactive({
  email: '',
  password: '',
})

form.email = 'dev@example.com'
form.password = 'secret'`,
        },
        {
          type: 'compare',
          title: 'ref или reactive',
          left: {
            title: 'ref',
            body: 'Универсален: подходит для примитивов и объектов. В скрипте нужен .value, в шаблоне разворачивается сам.',
            code: `const count = ref(0)
count.value += 1`,
          },
          right: {
            title: 'reactive',
            body: 'Только объекты, массивы, Map и Set. Свойства доступны напрямую, но весь объект нельзя заменить целиком без потери реактивности.',
            code: `const state = reactive({ count: 0 })
state.count += 1`,
          },
        },
        {
          type: 'warning',
          title: 'Деструктуризация теряет реактивность',
          body: '`const { count } = state` копирует значение в обычную переменную, и связь с прокси исчезает. Используй `toRefs(state)` или обращайся к `state.count` напрямую.',
        },
        {
          type: 'table',
          title: 'Что выбрать',
          head: ['Ситуация', 'Инструмент'],
          rows: [
            ['Одно число, строка или флаг', 'ref'],
            ['Объект формы или вложенное состояние', 'reactive'],
            ['Нужно заменить значение целиком', 'ref'],
            ['Большая структура, которая редко меняется', 'shallowRef'],
            ['Передать часть состояния в шаблон', 'toRef / toRefs'],
          ],
        },
        {
          type: 'text',
          title: 'ref: коробка с одним значением',
          body: `\`ref\` кладёт значение в специальный объект-обёртку и возвращает его. У обёртки есть геттер и сеттер для \`.value\`: при чтении Vue регистрирует зависимость, при записи уведомляет подписчиков.

Аналогия: коробка с ярлыком. Снаружи написано «count», внутри лежит число. Пока ты достаёшь и кладёшь обратно через \`.value\`, коробка знает о каждом изменении. Заменишь коробку числом — следить станет не за чем.

ref принимает любой тип: число, строку, массив, объект и даже DOM-элемент. Объект внутри ref дополнительно оборачивается в reactive-прокси, поэтому \`user.value.name = 'Ада'\` тоже реактивно.`,
        },
        {
          type: 'text',
          title: 'reactive: прокси вместо коробки',
          body: `\`reactive\` принимает объект и возвращает **Proxy** — обёртку, которая перехватывает чтение и запись свойств. Ты работаешь с \`form.email\` как с обычным полем, а прокси в этот момент сообщает Vue, кто прочитал свойство и кто его изменил.

Аналогия: умный дом. Выключатель выглядит как обычный, но каждое нажатие фиксируется системой и запускает сценарии. Обычный объект — выключатель без умного дома: щёлкнул, но никто не узнал.

Ограничения reactive:
- работает только с объектами: объект, массив, Map, Set;
- замена переменной целиком (\`state = reactive({...})\`) рвёт связь со старым прокси;
- деструктуризация вытаскивает обычное значение, а не живое свойство;
- в шаблоне обращаются напрямую: \`state.count\`, без \`.value\`.`,
        },
        {
          type: 'table',
          title: 'ref и reactive под капотом',
          head: ['Вопрос', 'ref', 'reactive'],
          rows: [
            ['Что принимает', 'Любое значение', 'Только объект: объект, массив, Map, Set'],
            ['Что возвращает', 'Объект с полем .value', 'Proxy исходного объекта'],
            ['Чтение в скрипте', 'count.value', 'state.count'],
            ['Чтение в шаблоне', 'count (разворачивается)', 'state.count'],
            ['Замена целиком', 'Да: count.value = 5', 'Нет: переменная заменится, прокси останется старым'],
            ['Где живёт зависимость', 'Геттер и сеттер .value', 'Перехват свойств прокси'],
            ['Деструктуризация', 'Сам ref лучше не разбирать: передавай обёртку', 'Копирует значения, спасает toRefs'],
          ],
        },
        {
          type: 'tip',
          title: 'toRef, toRefs и unref',
          body: `\`toRef(state, 'count')\` создаёт ref, связанный с конкретным свойством: чтение и запись идут в оригинал. \`toRefs(state)\` превращает все свойства в refs. Так деструктуризация остаётся реактивной: \`const { count } = toRefs(state)\`.

\`unref(value)\` делает обратное: для ref возвращает \`.value\`, для обычного значения — само значение. Удобно в утилитах, которые принимают «ref или число».`,
        },
        {
          type: 'trace',
          title: 'Трассировка: reactive + computed',
          code: `import { computed, reactive } from 'vue'

const state = reactive({ count: 0 })
const double = computed(() => state.count * 2)

console.log(double.value)
state.count = 3
console.log(double.value)`,
          language: 'js',
          steps: [
            {
              title: 'Создаём прокси',
              lines: [3],
              variables: { state: '{ count: 0 } (Proxy)' },
              note: 'reactive оборачивает объект в прокси. Подписок пока нет: никто ещё не читал count.',
            },
            {
              title: 'Объявляем computed',
              lines: [4],
              variables: { double: 'computed (ещё не вычислен)' },
              note: 'computed ленивый: геттер не выполняется до первого чтения. Список зависимостей будет собран во время выполнения.',
            },
            {
              title: 'Первое чтение',
              lines: [6],
              variables: { 'double.value': 0 },
              output: '0',
              note: 'Геттер запускается, читает state.count через прокси и подписывается на него. Результат 0 кешируется.',
            },
            {
              title: 'Меняем состояние',
              lines: [7],
              variables: { state: '{ count: 3 } (Proxy)', 'double.value': '0 (кеш устарел)' },
              note: 'Запись через прокси уведомляет подписчиков. computed помечается как «грязный», но не пересчитывается в этот момент.',
            },
            {
              title: 'Повторное чтение',
              lines: [8],
              variables: { 'double.value': 6 },
              output: '6',
              note: 'При чтении Vue видит, что кеш устарел, выполняет геттер заново (3 * 2) и запоминает новое значение. Если double выводится в шаблоне, этот пересчёт произойдёт во время рендера и обновит только зависящий от него текст.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди ошибку реактивности',
          variant: 'find-bug',
          prompt: 'Почему после клика интерфейс не обновится? Отметь строку с настоящей ошибкой.',
          code: `import { reactive } from 'vue'

const state = reactive({ count: 0 })

function increment() {
  let { count } = state
  count += 1
}`,
          language: 'js',
          buggyLine: 6,
          explanation: 'Деструктуризация копирует число в обычную переменную. Следующая строка увеличивает копию, а state.count остаётся прежним, поэтому Vue нечего обновлять. Правильно: state.count += 1 или const { count } = toRefs(state) и count.value += 1.',
        },
        {
          type: 'exercise',
          taskId: 'vue-ex-counter',
        },
      ],
      quiz: [
        {
          id: 'vue-ref-reactive-q1',
          question: 'Как получить значение ref в JavaScript?',
          options: ['Через .value', 'Через .data', 'Напрямую, без обёртки', 'Через get()'],
          correct: 0,
          explanation: 'ref возвращает объект-обёртку, а само значение лежит в поле .value. В шаблоне обёртка разворачивается автоматически.',
        },
        {
          id: 'vue-ref-reactive-q2',
          question: 'Что можно передать в reactive?',
          options: ['Число', 'Строку', 'Объект или массив', 'Boolean'],
          correct: 2,
          explanation: 'reactive работает только с объектами, массивами, Map и Set. Для примитивов используй ref.',
        },
        {
          id: 'vue-ref-reactive-q3',
          question: 'Что произойдёт с реактивностью при const { count } = state, где state создан через reactive?',
          options: [
            'Реактивность сохранится',
            'count станет обычным значением без связи с state',
            'Vue выбросит ошибку',
            'count автоматически станет ref',
          ],
          correct: 1,
          explanation: 'Деструктуризация копирует текущее значение. Чтобы сохранить связь, используют toRefs.',
        },
      ],
      skills: ['vue-ref-skill', 'vue-reactive-skill'],
      prerequisites: ['vue-intro'],
      xp: 50,
    },
    {
      id: 'vue-computed-watch',
      moduleId: 'vue-mod-reactivity',
      territoryId: 'vue',
      title: 'computed, watch и watchEffect',
      summary:
        'Производные значения с кешированием, точечное слежение и побочные эффекты без лишних пересчётов.',
      duration: 24,
      goals: [
        'Вычислять производное состояние через computed',
        'Реагировать на изменения через watch',
        'Понимать разницу между computed и watchEffect',
        'Не смешивать чистые вычисления и побочные эффекты',
      ],
      sections: [
        {
          type: 'text',
          title: 'Производное состояние и побочные эффекты',
          body: `\`computed\` описывает **производное значение**: оно зависит от других реактивных значений и пересчитывается только при их изменении. Результат кешируется, поэтому тяжёлые вычисления не выполняются заново на каждой перерисовке.

\`watch\` и \`watchEffect\` решают другую задачу — **побочные эффекты**: запрос к API, сохранение в localStorage, синхронизация с внешней библиотекой. Держи эти две роли раздельно.`,
        },
        {
          type: 'code',
          title: 'computed: сумма заказа',
          language: 'js',
          code: `import { ref, computed } from 'vue'

const price = ref(1200)
const quantity = ref(2)

const total = computed(() => price.value * quantity.value)`,
          caption: 'total пересчитается сам, когда изменится price или quantity.',
        },
        {
          type: 'code',
          title: 'computed: фильтрация списка',
          language: 'js',
          code: `import { ref, computed } from 'vue'

const products = ref([
  { title: 'Vue', price: 100 },
  { title: 'Pinia', price: 80 },
])
const query = ref('')

const filtered = computed(() =>
  products.value.filter((product) =>
    product.title.toLowerCase().includes(query.value.toLowerCase())
  )
)`,
        },
        {
          type: 'text',
          title: 'watch и watchEffect',
          body: `\`watch\` явно указывает источник и даёт доступ к новому и старому значению. \`watchEffect\` запускается сразу и сам собирает зависимости из выполненного кода. Первый удобнее для точечной реакции, второй — для синхронизации, где зависимости очевидны из тела.`,
        },
        {
          type: 'code',
          title: 'watch с асинхронной загрузкой',
          language: 'js',
          code: `import { ref, watch } from 'vue'

const search = ref('')
const results = ref([])

watch(
  search,
  async (value) => {
    if (value.length < 2) return
    results.value = await loadResults(value)
  },
  { immediate: true }
)`,
        },
        {
          type: 'compare',
          title: 'computed или watch',
          left: {
            title: 'computed',
            body: 'Возвращает значение и кеширует его. Должен быть чистым: без запросов, работы с DOM и изменения других состояний.',
            code: `const total = computed(
  () => price.value * quantity.value
)`,
          },
          right: {
            title: 'watch и watchEffect',
            body: 'Ничего не возвращают. Созданы для побочных эффектов: сеть, хранилище, внешние подписки.',
            code: `watchEffect(() => {
  localStorage.setItem('theme', theme.value)
})`,
          },
        },
        {
          type: 'table',
          title: 'Опции watch',
          head: ['Опция', 'Зачем нужна'],
          rows: [
            ['immediate', 'Запустить колбэк сразу при создании, а не только при изменении.'],
            ['deep', 'Следить за вложенными свойствами объекта. Осторожно с большими структурами.'],
            ['flush', 'Когда запускать: before, post или sync. post удобен, когда нужен обновлённый DOM.'],
            ['once', 'Выполнить один раз и остановиться (Vue 3.4+).'],
          ],
        },
        {
          type: 'mistake',
          title: 'Частые ошибки',
          body: `- Делать запрос к API внутри computed: он должен оставаться чистым.
- Присваивать значение computed: он доступен только для чтения.
- Забывать очищать таймеры и подписки: используй onCleanup в watch.
- Следить за целым большим объектом с deep: true, когда нужен один геттер.`,
        },
        {
          type: 'tip',
          title: 'Геттер вместо объекта',
          body: `Если интересен только фрагмент состояния, передай в watch геттер: \`watch(() => user.name, ...)\`. Для объекта watch реагирует на замену ссылки, поэтому изменение вложенного свойства требует \`deep: true\`.

\`watchEffect\` возвращает функцию остановки: вызови её, если нужно прекратить слежение раньше размонтирования.`,
        },
        {
          type: 'text',
          title: 'Как computed узнаёт зависимости',
          body: `\`computed\` принимает функцию-геттер и возвращает объект с \`.value\`. При первом чтении Vue выполняет геттер в режиме отслеживания: всё реактивное, что функция прочитала, становится её зависимостями. Результат запоминается вместе со списком зависимостей.

Когда зависимость меняется, computed помечается как «грязный» (dirty), но не пересчитывается сразу. Пересчёт произойдёт при следующем чтении \`.value\` и только если результат кому-то нужен. Это **ленивое кеширование**: если между изменениями значение никто не читал, сто изменений подряд дадут один пересчёт.

Аналогия: повар готовит по заказу. Пока никто не просит, он не тратит продукты, даже если рецепт изменился. Попросили — приготовил свежую порцию и запомнил её до следующего изменения рецепта.`,
        },
        {
          type: 'text',
          title: 'watch и watchEffect: кто решает, за чем следить',
          body: `\`watch\` получает **явный источник**: ref, reactive-объект, геттер или массив источников. Vue точно знает, за чем следить, и передаёт в колбэк новое и старое значения.

\`watchEffect\` ничего не получает: он просто выполняет функцию и записывает все реактивные чтения как зависимости. Плюс — меньше кода и автоматическая подписка на всё, что реально используется. Минус — зависимости неочевидны из сигнатуры, и легко случайно подписаться на лишнее.

Выбирай \`watch\`, когда важна причина реакции (старое и новое значение, точечный источник), и \`watchEffect\` для синхронизации, где важен сам факт «после каждого изменения».`,
        },
        {
          type: 'warning',
          title: 'watch не видит вложенные изменения по умолчанию',
          body: `\`watch(state, cb)\` реагирует на замену ссылки на объект, а не на \`state.count += 1\`. Для вложенных изменений нужен \`{ deep: true }\` или геттер \`watch(() => state.count, cb)\`. Геттер точнее и дешевле: deep обходит всю структуру и может заметно тормозить на больших массивах.`,
        },
        {
          type: 'table',
          title: 'Когда что использовать',
          head: ['Задача', 'Инструмент', 'Почему'],
          rows: [
            ['Показать сумму или отфильтрованный список', 'computed', 'Нужно значение, кеш экономит работу'],
            ['Сохранить тему в localStorage', 'watch / watchEffect', 'Побочный эффект, значение никому не возвращается'],
            ['Загрузить данные при смене поиска', 'watch с debounce и cleanup', 'Нужен контроль источника и отмена прошлого запроса'],
            ['Синхронизировать внешнюю библиотеку с DOM', 'watchEffect + flush: post', 'Зависимости читаются в теле, DOM уже обновлён'],
            ['Запустить один раз после монтирования', 'onMounted или watch immediate', 'Важен момент, а не факт изменения'],
          ],
        },
        {
          type: 'trace',
          title: 'Трассировка: кеш computed',
          code: `import { computed, ref } from 'vue'

const price = ref(100)
const quantity = ref(2)
const total = computed(() => price.value * quantity.value)

console.log(total.value)
price.value = 150
console.log(total.value)
quantity.value = 3
console.log(total.value)`,
          language: 'js',
          steps: [
            {
              title: 'Создаём источники',
              lines: [3, 4],
              variables: { price: 100, quantity: 2 },
              note: 'Два ref-значения. Зависимостей у них пока нет.',
            },
            {
              title: 'Объявляем computed',
              lines: [5],
              variables: { total: 'computed (не вычислен)' },
              note: 'Геттер не выполняется. computed ждёт первого чтения.',
            },
            {
              title: 'Первое чтение',
              lines: [7],
              variables: { total: 200 },
              output: '200',
              note: 'Геттер читает price и quantity, подписывается на оба, результат 200 кешируется.',
            },
            {
              title: 'Меняем price',
              lines: [8],
              variables: { price: 150, total: '200 (кеш устарел)' },
              note: 'Сеттер помечает computed грязным. Пересчёта пока нет: значение никто не просил.',
            },
            {
              title: 'Читаем снова',
              lines: [9],
              variables: { total: 300 },
              output: '300',
              note: 'Кеш устарел, поэтому геттер выполняется заново: 150 * 2 = 300.',
            },
            {
              title: 'Меняем quantity',
              lines: [10],
              variables: { quantity: 3, total: '300 (кеш устарел)' },
              note: 'Снова только пометка «грязный». Обрати внимание: пересчёт происходит при чтении, а не при записи.',
            },
            {
              title: 'Финальное чтение',
              lines: [11],
              variables: { total: 450 },
              output: '450',
              note: '150 * 3 = 450. После первого вычисления было ровно два пересчёта: на строках 9 и 11. Если total читается в шаблоне, каждый пересчёт вызывает перерендер компонента.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что выведет console.log после изменения count?',
          code: `import { computed, ref } from 'vue'

const count = ref(1)
const double = computed(() => count.value * 2)

count.value = 5
console.log(double.value)`,
          language: 'js',
          options: ['2', '5', '10', 'Ошибка: computed нельзя читать после изменения'],
          correct: 2,
          explanation: 'computed ленивый. К моменту чтения он видит, что count изменился, пересчитывает 5 * 2 и возвращает 10. Старое значение 2 никто не увидел, потому что до изменения double не читали.',
        },
        {
          type: 'exercise',
          taskId: 'vue-ex-todo',
        },
      ],
      quiz: [
        {
          id: 'vue-computed-watch-q1',
          question: 'Почему computed не пересчитывается при каждой перерисовке?',
          options: [
            'Vue кеширует результат, пока не изменились зависимости',
            'computed выполняется один раз навсегда',
            'computed работает только с примитивами',
            'computed запускается вручную',
          ],
          correct: 0,
          explanation: 'computed ленивый и кеширующий: повторное вычисление происходит только при изменении отслеживаемых зависимостей.',
        },
        {
          id: 'vue-computed-watch-q2',
          question: 'Чем watchEffect отличается от watch?',
          options: [
            'Он не умеет следить за объектами',
            'Он сам собирает зависимости из кода и запускается сразу',
            'Он работает только в шаблоне',
            'Он возвращает computed',
          ],
          correct: 1,
          explanation: 'watchEffect выполняет функцию немедленно и отслеживает всё реактивное, что было прочитано во время выполнения.',
        },
        {
          id: 'vue-computed-watch-q3',
          question: 'Почему fetch лучше не вызывать внутри computed?',
          options: [
            'computed должен быть чистым, а запрос — побочный эффект',
            'fetch не поддерживается в Vue',
            'computed не умеет работать со строками',
            'Это замедлит сборку',
          ],
          correct: 0,
          explanation: 'Побочные эффекты внутри computed приводят к непредсказуемым повторным запросам. Для этого есть watch и watchEffect.',
        },
        {
          id: 'vue-computed-watch-q4',
          question: 'Как следить за вложенным свойством объекта?',
          options: [
            'Достаточно watch(obj)',
            'Передать deep: true или использовать геттер',
            'watchEffect отключит слежение',
            'С reactive это невозможно',
          ],
          correct: 1,
          explanation: 'watch по умолчанию сравнивает ссылку. Для вложенных изменений нужен deep: true либо геттер до конкретного поля.',
        },
      ],
      skills: ['vue-computed-skill', 'vue-watch-skill'],
      prerequisites: ['vue-ref-reactive'],
      xp: 60,
    },
    {
      id: 'vue-components-basics',
      moduleId: 'vue-mod-components',
      territoryId: 'vue',
      title: 'Компоненты, props и emits',
      summary:
        'Как делить интерфейс на компоненты, передавать данные вниз и события вверх, не нарушая однонаправленный поток.',
      duration: 26,
      goals: [
        'Понимать компонент как единицу интерфейса',
        'Передавать данные через props',
        'Сообщать родителю о событиях через emits',
        'Соблюдать однонаправленный поток данных',
      ],
      sections: [
        {
          type: 'text',
          title: 'Компонент как единица интерфейса',
          body: `Компонент — это переиспользуемая единица интерфейса со своим состоянием, разметкой и стилями. В Vue компонентом может быть целое приложение, страница, модальное окно или одна кнопка.

Данные вниз передаются через **props**, события вверх — через **emits**. Это однонаправленный поток: родитель владеет состоянием, ребёнок сообщает о намерениях.`,
        },
        {
          type: 'code',
          title: 'Родитель передаёт данные и слушает событие',
          language: 'vue',
          code: `<script setup>
import { ref } from 'vue'
import UserCard from './UserCard.vue'

const user = ref({ name: 'Ада', role: 'инженер' })

function onSelect(selected) {
  console.log('выбран', selected.name)
}
</script>

<template>
  <UserCard :user="user" @select="onSelect" />
</template>`,
        },
        {
          type: 'code',
          title: 'Ребёнок объявляет контракт',
          language: 'vue',
          code: `<script setup>
const props = defineProps({
  user: { type: Object, required: true },
})

const emit = defineEmits(['select'])
</script>

<template>
  <article class="card" @click="emit('select', props.user)">
    <h3>{{ user.name }}</h3>
    <p>{{ user.role }}</p>
  </article>
</template>`,
        },
        {
          type: 'text',
          title: 'Макросы компилятора',
          body: `\`defineProps\` и \`defineEmits\` в script setup импортировать не нужно: это макросы, которые компилятор обрабатывает на этапе сборки. Пропсы в дочернем компоненте доступны только для чтения: он получает данные, но не владеет ими.`,
        },
        {
          type: 'table',
          title: 'Механизмы связи компонентов',
          head: ['Механизм', 'Направление', 'Когда использовать'],
          rows: [
            ['props', 'родитель → ребёнок', 'Передать данные и настройки'],
            ['emits', 'ребёнок → родитель', 'Сообщить о событии или попросить изменить состояние'],
            ['slots', 'родитель → ребёнок', 'Вложить произвольную разметку'],
            ['provide/inject', 'предок → любой потомок', 'Не прокидывать props через пять уровней'],
            ['v-model', 'двусторонняя привязка', 'Поле формы или контролируемый компонент'],
          ],
        },
        {
          type: 'steps',
          title: 'Как разделить интерфейс на компоненты',
          items: [
            {
              title: 'Начни с повторений',
              body: 'Если один и тот же блок встречается дважды с разными данными, это кандидат в компонент.',
            },
            {
              title: 'Выдели ответственность',
              body: 'Компонент должен делать одну понятную вещь: показывать карточку, принимать ввод, управлять диалогом.',
            },
            {
              title: 'Определи контракт',
              body: 'Реши, что приходит через props, что уходит через emits, а что передаётся слотами.',
            },
            {
              title: 'Не дроби слишком мелко',
              body: 'Компонент ради одной строки разметки усложняет навигацию по коду. Начинай с крупных блоков.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Не мутируй props',
          body: `Ребёнок не должен делать \`props.user.name = '...'\`. Prop принадлежит родителю. Нужно изменить данные — отправь событие или используй v-model с явным \`update:modelValue\`.`,
        },
        {
          type: 'tip',
          title: 'Компонентный v-model',
          body: `В Vue 3.4+ для этого есть \`defineModel()\`: \`const model = defineModel()\`. В шаблоне родителя работает обычный \`v-model="value"\`.`,
        },
        {
          type: 'demo',
          title: 'Демонстрация: фабрика карточек без Vue',
          description: 'Функция принимает данные и возвращает разметку. Это прообраз компонента: один шаблон, разные входные данные.',
          html: `<div id="cards"></div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; margin-bottom: 8px; }
.card h3 { margin: 0 0 4px; }
.card p { margin: 0; color: #475569; }`,
          js: `function createCard({ title, text }) {
  return '<article class="card"><h3>' + title + '</h3><p>' + text + '</p></article>'
}

document.getElementById('cards').innerHTML = [
  createCard({ title: 'Vue', text: 'реактивность' }),
  createCard({ title: 'Pinia', text: 'состояние' }),
].join('')`,
        },
        {
          type: 'text',
          title: 'Компонент под капотом',
          body: `Компонент в Vue — это объект с параметрами (props, emits, setup, render) или SFC, который компилятор превращает в такой объект. Когда ты пишешь \`<UserCard :user="user" />\`, Vue:
- создаёт экземпляр компонента (vnode с типом UserCard);
- передаёт props как реактивный объект только для чтения;
- выполняет setup и рендер-функцию;
- вставляет результат в дерево DOM на место тега.

Родитель и ребёнок общаются по контракту: props вниз, события вверх. Контракт явный, поэтому компонент можно менять внутри, не заглядывая в каждого потребителя.

Аналогия: заказ в кафе. Меню (props) описывает, что можно заказать, официант (emits) приносит уведомления на кухню (родитель). Клиент не заходит на кухню сам и не переставляет ингредиенты.`,
        },
        {
          type: 'text',
          title: 'props: входные данные, а не копия',
          body: `Props передаются сверху вниз и обновляются, когда меняется источник в родителе. Это **односторонняя привязка**: ребёнок видит новое значение, но не должен его переписывать.

Если нужна локальная копия для редактирования, делай её явно: \`const draft = ref(props.user.name)\`. Если нужен двусторонний контрол, объявляй \`defineModel()\` или событие \`update:modelValue\` и меняй состояние через родителя.

Валидация props не заменяет TypeScript и серверную проверку: она ловит ошибки разработчика в dev-режиме, а не вредоносные данные.`,
        },
        {
          type: 'table',
          title: 'Что куда передавать',
          head: ['Нужно', 'Механизм', 'Пример'],
          rows: [
            ['Показать данные', 'props', 'user, items, isOpen'],
            ['Сообщить о действии', 'emits', 'select, close, submit'],
            ['Вложить разметку', 'slots', 'header, default, footer'],
            ['Дать доступ к контексту', 'provide/inject', 'тема, текущий пользователь, i18n'],
            ['Двусторонний ввод', 'v-model / defineModel', 'поле формы, чекбокс'],
          ],
        },
        {
          type: 'warning',
          title: 'Имена props и событий',
          body: `В шаблоне props пишут в kebab-case: \`<UserCard :user-name="name" />\`, а в скрипте объявляют camelCase: \`defineProps({ userName: String })\`. Vue приводит имена автоматически, но путаница в них — частая причина «prop не передался».

События объявляют через \`defineEmits(['select'])\` и слушают как \`@select\`. Если событие называется \`update:modelValue\`, в шаблоне работает \`v-model\`.`,
        },
        {
          type: 'tip',
          title: 'emit: событие вместо записи в prop',
          body: `Ребёнок не меняет данные напрямую: он объявляет событие через \`defineEmits\` и вызывает \`emit('select', payload)\`. Родитель решает, что сделать: обновить состояние, открыть модалку, отправить запрос.

Событие несёт полезную нагрузку вторым аргументом. В шаблоне его слушают через \`@select\`, а в \`defineEmits\` перечисляют строками или типизированным объектом. Событие \`update:modelValue\` включает \`v-model\`.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор дочернего компонента',
          language: 'vue',
          code: `<script setup>
const props = defineProps({
  title: { type: String, required: true },
  count: { type: Number, default: 0 },
})

const emit = defineEmits(['increment'])
</script>

<template>
  <article class="card">
    <h3>{{ title }}</h3>
    <p>Значение: {{ count }}</p>
    <button @click="emit('increment')">+1</button>
  </article>
</template>`,
          steps: [
            {
              title: 'Контракт входа',
              lines: [1, 2],
              body: '`defineProps` — макрос компилятора, импортировать его не нужно. Он объявляет входные данные и возвращает объект props.',
            },
            {
              title: 'Описание каждого prop',
              lines: [3, 4, 5],
              body: '`title` обязателен и должен быть строкой, `count` — число со значением по умолчанию 0. Vue предупредит в консоли, если родитель передаст не тот тип или забудет обязательный prop.',
            },
            {
              title: 'Контракт выхода',
              lines: [7],
              body: '`defineEmits` объявляет события, которые компонент имеет право отправлять. Явный список документирует API и помогает TypeScript.',
            },
            {
              title: 'Корень шаблона',
              lines: [10, 11],
              body: 'Компонент может иметь несколько корневых узлов, но здесь один `article` с классом. Класс пригодится для стилей и тестов.',
            },
            {
              title: 'Отображение props',
              lines: [12, 13],
              body: 'В шаблоне props доступны по имени: `title`, а не `props.title`. В скрипте пришлось бы писать `props.title`: это разные контексты.',
            },
            {
              title: 'Отправка события',
              lines: [14],
              body: 'Клик вызывает `emit(\'increment\')`. Компонент ничего не меняет сам: он сообщает родителю, а тот решает, увеличить счётчик или проигнорировать событие.',
            },
          ],
        },
        {
          type: 'playground',
          title: 'Песочница: props и emit',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createApp, ref } = Vue

const CounterButton = {
  props: { label: { type: String, default: 'Нажми' } },
  emits: ['pressed'],
  template: \`
    <button @click="$emit('pressed')">{{ label }}</button>
  \`,
}

createApp({
  components: { CounterButton },
  setup() {
    const total = ref(0)
    return { total }
  },
  template: \`
    <CounterButton label="+1" @pressed="total++" />
    <p>Всего: {{ total }}</p>
  \`,
}).mount('#app')`,
          note: 'Поменяй label, добавь второй CounterButton или передай в событие полезную нагрузку. Обрати внимание: total меняет только родитель.',
        },
      ],
      quiz: [
        {
          id: 'vue-components-basics-q1',
          question: 'Как передать данные от родителя к ребёнку?',
          options: ['Через emit', 'Через props', 'Только через provide', 'Изменив состояние родителя напрямую'],
          correct: 1,
          explanation: 'props описывают входные данные компонента и передаются сверху вниз.',
        },
        {
          id: 'vue-components-basics-q2',
          question: 'Как ребёнок сообщает родителю о действии?',
          options: ['Мутирует prop', 'Вызывает emit', 'Меняет DOM напрямую', 'Импортирует родителя'],
          correct: 1,
          explanation: 'emit отправляет событие, на которое родитель подписывается через @имя-события.',
        },
        {
          id: 'vue-components-basics-q3',
          question: 'Почему нельзя менять prop в дочернем компоненте?',
          options: [
            'Prop доступен только для чтения, а данными владеет родитель',
            'Vue перезапустит приложение',
            'Это замедляет рендер',
            'Можно, это рекомендуемая практика',
          ],
          correct: 0,
          explanation: 'Однонаправленный поток делает изменения предсказуемыми: ребёнок просит, родитель решает.',
        },
      ],
      skills: ['vue-components-skill', 'vue-props-emits-skill'],
      prerequisites: ['vue-intro'],
      xp: 60,
    },
    {
      id: 'vue-slots-provide',
      moduleId: 'vue-mod-components',
      territoryId: 'vue',
      title: 'Слоты, динамические компоненты, provide/inject и composables',
      summary:
        'Гибкость компонентов: передача разметки, переключение компонентов на лету, общий контекст и переиспользование логики.',
      duration: 30,
      goals: [
        'Передавать разметку через именованные слоты',
        'Переключать компоненты через component :is',
        'Делиться контекстом через provide/inject',
        'Выносить логику в composables',
      ],
      sections: [
        {
          type: 'text',
          title: 'Слоты',
          body: `Слоты передают разметку внутрь компонента: компонент задаёт структуру, а вызывающий код решает, чем её наполнить. Это следующий шаг после props: props передают данные, слоты — целые куски шаблона.`,
        },
        {
          type: 'code',
          title: 'Именованные слоты',
          language: 'vue',
          code: `<!-- LayoutPanel.vue -->
<template>
  <section class="panel">
    <header>
      <slot name="header">Заголовок по умолчанию</slot>
    </header>
    <div class="panel__body">
      <slot />
    </div>
  </section>
</template>

<!-- Использование -->
<template>
  <LayoutPanel>
    <template #header>
      <h2>Настройки профиля</h2>
    </template>
    <p>Основное содержимое попадает в слот по умолчанию.</p>
  </LayoutPanel>
</template>`,
        },
        {
          type: 'text',
          title: 'Динамические компоненты',
          body: `\`<component :is="...">\` переключает компонент во время выполнения: вкладки, шаги мастера, модальные окна. Обёртка \`<KeepAlive>\` сохраняет состояние скрытых компонентов вместо повторного создания.`,
        },
        {
          type: 'code',
          title: 'Переключение вкладок',
          language: 'vue',
          code: `<script setup>
import { computed, ref } from 'vue'
import TabProfile from './TabProfile.vue'
import TabSettings from './TabSettings.vue'

const tabs = { profile: TabProfile, settings: TabSettings }
const current = ref('profile')
const currentTab = computed(() => tabs[current.value])
</script>

<template>
  <nav>
    <button @click="current = 'profile'">Профиль</button>
    <button @click="current = 'settings'">Настройки</button>
  </nav>
  <KeepAlive>
    <component :is="currentTab" />
  </KeepAlive>
</template>`,
        },
        {
          type: 'text',
          title: 'provide/inject',
          body: `provide/inject решает проблему «прокидывания» props через много уровней. Предок объявляет значение, любой потомок его внедряет. Это не замена глобальному хранилищу: связь живёт внутри дерева компонентов.`,
        },
        {
          type: 'code',
          title: 'Общий контекст темы',
          language: 'js',
          code: `// Предок
import { provide, readonly, ref } from 'vue'

const theme = ref('dark')
provide('theme', readonly(theme))

// Потомок
import { inject } from 'vue'

const injectedTheme = inject('theme', 'light')`,
        },
        {
          type: 'warning',
          title: 'provide не делает значение реактивным',
          body: 'Сам по себе `provide(\'theme\', theme.value)` передаст строку: потомок не узнает об изменениях. Передавай ref или reactive-объект, при необходимости обёрнутый в readonly.',
        },
        {
          type: 'text',
          title: 'Composables',
          body: `Composable — функция, которая инкапсулирует реактивную логику и начинается с \`use\`. Она вызывается внутри setup и может использовать ref, computed, watch и хуки жизненного цикла. Именно так переиспользуют логику, а не только разметку.`,
        },
        {
          type: 'code',
          title: 'Composable и его использование',
          language: 'js',
          code: `// composables/useCounter.js
import { ref } from 'vue'

export function useCounter(initial = 0) {
  const count = ref(initial)

  function increment() {
    count.value += 1
  }

  return { count, increment }
}

// В компоненте
import { useCounter } from '@/composables/useCounter'

const { count, increment } = useCounter(10)`,
        },
        {
          type: 'tip',
          title: 'Правила хорошего composable',
          body: `- Название начинается с \`use\`.
- Возвращает refs и функции, а не голые значения.
- Не создаёт глобальное состояние без явного намерения.
- Очищает подписки через onUnmounted или onCleanup.`,
        },
        {
          type: 'text',
          title: 'Слоты: разметка как параметр',
          body: `Props передают данные, слоты передают **разметку**. \`<slot />\` внутри компонента работает как окно: содержимое между тегами \`<LayoutPanel>...</LayoutPanel>\` встаёт на место этого окна.

У слотов есть fallback-контент: то, что написано внутри \`<slot>по умолчанию</slot>\`, показывается, если вызывающий ничего не передал. Именованные слоты (\`name="header"\`) раскладывают части разметки по разным местам компонента.

Аналогия: рамка для фото. Рамка задаёт размер, отступ и место под подпись (слоты), а фотографию вставляет тот, кто её использует. Одна рамка подходит для любых фото.`,
        },
        {
          type: 'text',
          title: 'Composable: что происходит при вызове',
          body: `Composable — обычная функция, которая вызывается внутри setup (или внутри другой composable). Магии нет: ref, computed, watch и хуки жизненного цикла работают потому, что в момент вызова есть активный экземпляр компонента, и Vue привязывает созданные эффекты к нему.

Когда компонент размонтируется, Vue останавливает эффекты, созданные в его setup, но не внешние подписки: addEventListener, setInterval, fetch. Их чистят вручную через onUnmounted или onCleanup.

Аналогия: набор инструментов. useCounter даёт молоток (count) и гвоздь (increment), но не строит дом за тебя. Каждый вызов создаёт независимый набор: два компонента с useCounter не делят счёт, если состояние не создано вне функции.

Правила: имя начинается с use; возвращай refs и функции; не создавай глобальное состояние случайно; принимай ref или значение через MaybeRef и разворачивай через unref.`,
        },
        {
          type: 'text',
          title: 'provide/inject: скрытый канал контекста',
          body: `\`provide(key, value)\` вызывается в компоненте-предке один раз, \`inject(key, fallback)\` достаёт значение в любом потомке на любой глубине. Промежуточные компоненты в цепочке не участвуют и даже не знают о значении.

Это удобно для темы, локализации, текущего пользователя, конфигурации формы. Ключом может быть строка, но в TypeScript надёжнее \`Symbol('theme')\`: символы не пересекаются между библиотеками.

Аналогия: водопровод в доме. Стояк (provide) один, кран (inject) можно открыть в любой квартире, не прокладывая отдельную трубу из подвала в каждую комнату.`,
        },
        {
          type: 'table',
          title: 'Слоты, props и provide: что выбрать',
          head: ['Инструмент', 'Что передаёт', 'Когда использовать'],
          rows: [
            ['props', 'Данные и настройки вниз', 'Компонент отображает переданное значение'],
            ['slots', 'Разметку внутрь', 'Содержимое решает снаружи: заголовок, тело, подвал'],
            ['provide/inject', 'Контекст на любой уровень', 'Тема, auth, i18n, настройки приложения'],
            ['emits', 'События вверх', 'Ребёнок просит родителя изменить состояние'],
            ['composable', 'Логику', 'Одинаковое поведение в разных компонентах'],
          ],
        },
        {
          type: 'mistake',
          title: 'Ошибки со слотами, provide и composables',
          body: `- Ожидать, что \`<slot>\` увидит данные ребёнка: по умолчанию слот рендерится в контексте родителя. Для этого есть scoped slots: \`<slot :item="item" />\` и \`<template #default="{ item }">\`.
- Пытаться изменить \`inject\` напрямую: чаще всего это readonly-значение; менять состояние должен тот, кто его предоставил.
- Создавать composable, который держит глобальный ref вне функции: состояние станет общим для всех вызовов, что почти всегда неожиданно.
- Вызывать \`provide\` внутри обработчика или после \`await\`: он должен выполняться синхронно в setup.`,
        },
        {
          type: 'walkthrough',
          title: 'Слоты и provide в одном SFC',
          language: 'vue',
          code: `<script setup>
import { provide, ref } from 'vue'

const theme = ref('dark')
provide('theme', theme)
</script>

<template>
  <LayoutPanel>
    <template #header>
      <h2>Профиль</h2>
    </template>
    <p>Тема: {{ theme }}</p>
  </LayoutPanel>
</template>`,
          steps: [
            {
              title: 'Импорт и setup',
              lines: [1, 2],
              body: 'Всё в `<script setup>` выполняется при создании экземпляра компонента. `provide` и `ref` приходят из пакета vue.',
            },
            {
              title: 'Источник истины',
              lines: [4],
              body: '`theme` — ref. Важно, где он создан: здесь, в предке, поэтому все потомки будут видеть одно и то же значение.',
            },
            {
              title: 'Предоставляем контекст',
              lines: [5],
              body: 'Передаётся сам ref, а не `theme.value`. Потомок, прочитавший ref, сохранит реактивную связь и обновится при смене темы.',
            },
            {
              title: 'Открываем LayoutPanel',
              lines: [8, 9],
              body: '`LayoutPanel` — чужой компонент (его импорт для краткости опущен). Мы не знаем его внутренностей, но знаем контракт: у него есть именованный слот header и слот по умолчанию.',
            },
            {
              title: 'Заполняем именованный слот',
              lines: [10, 11, 12],
              body: '`<template #header>` заполняет `<slot name="header">` внутри LayoutPanel. Заголовок принадлежит вызывающему коду, а место вставки определяет компонент.',
            },
            {
              title: 'Слот по умолчанию',
              lines: [13],
              body: 'Обычный `<p>` без обёртки попадает в `<slot />` по умолчанию. Здесь же работает provide: любой потомок LayoutPanel может внедрить theme.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Сопоставь механизм и назначение',
          variant: 'match',
          prompt: 'Свяжи API Vue с задачей, которую он решает.',
          pairs: [
            { left: 'provide', right: 'Объявить значение для всех потомков' },
            { left: 'inject', right: 'Получить значение из ближайшего предка' },
            { left: '<slot />', right: 'Место для разметки от вызывающего кода' },
            { left: 'KeepAlive', right: 'Сохранить состояние переключённого компонента' },
            { left: 'composable', right: 'Переиспользуемая реактивная логика' },
          ],
          explanation: 'provide и inject работают парой на разных концах дерева; слот вставляет разметку, KeepAlive кеширует экземпляр, а composable упаковывает логику в функцию use*.',
        },
      ],
      quiz: [
        {
          id: 'vue-slots-provide-q1',
          question: 'Как передать разметку в именованный слот header?',
          options: [
            'Через <template #header>',
            'Через <slot name="header">',
            'Через атрибут props',
            'Через emit("header")',
          ],
          correct: 0,
          explanation: 'Сокращение #header означает v-slot:header и заполняет слот с именем header.',
        },
        {
          id: 'vue-slots-provide-q2',
          question: 'Для чего нужен provide/inject?',
          options: [
            'Для передачи данных через много уровней без прокидывания props',
            'Для замены emits',
            'Для маршрутизации',
            'Для стилизации компонентов',
          ],
          correct: 0,
          explanation: 'provide/inject создаёт канал от предка к любому потомку в дереве компонентов.',
        },
        {
          id: 'vue-slots-provide-q3',
          question: 'Что обычно возвращает composable?',
          options: ['Готовый HTML', 'Реактивные значения и функции', 'Компонент', 'Promise'],
          correct: 1,
          explanation: 'Composable возвращает refs, computed и функции, чтобы компонент мог их использовать и отображать.',
        },
        {
          id: 'vue-slots-provide-q4',
          question: 'Что делает KeepAlive?',
          options: [
            'Сохраняет состояние компонента при переключении',
            'Удаляет компонент навсегда',
            'Ускоряет fetch',
            'Подключает CSS',
          ],
          correct: 0,
          explanation: 'KeepAlive кеширует экземпляры динамических компонентов, сохраняя их состояние и избегая повторного монтирования.',
        },
      ],
      skills: ['vue-slots-skill', 'vue-provide-inject-skill', 'vue-composables-skill'],
      prerequisites: ['vue-components-basics'],
      xp: 70,
    },
    {
      id: 'vue-router-pinia',
      moduleId: 'vue-mod-app',
      territoryId: 'vue',
      title: 'Vue Router, Pinia и архитектура приложения',
      summary:
        'Маршруты, представления, глобальное состояние и структура проекта, которую не стыдно показать команде.',
      duration: 30,
      goals: [
        'Настроить Vue Router с ленивой загрузкой',
        'Использовать RouterLink, RouterView и useRoute',
        'Создать Pinia-стор и подключить его в компоненте',
        'Разложить проект по папкам осмысленно',
      ],
      sections: [
        {
          type: 'text',
          title: 'Одностраничное приложение',
          body: `SPA (Single Page Application) не перезагружает страницу при переходе: Vue Router подменяет компоненты представления и обновляет адресную строку через History API. Каждому URL соответствует маршрут, а вложенным маршрутам — вложенные \`<RouterView>\`.`,
        },
        {
          type: 'code',
          title: 'Настройка маршрутов',
          language: 'js',
          code: `// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/lesson/:id',
      name: 'lesson',
      component: () => import('../views/LessonView.vue'),
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router`,
          caption: 'Динамический import() грузит представление только при переходе и уменьшает начальный бандл.',
        },
        {
          type: 'code',
          title: 'Ссылки и текущий маршрут',
          language: 'vue',
          code: `<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <nav>
    <RouterLink to="/">Главная</RouterLink>
    <RouterLink :to="{ name: 'lesson', params: { id: 'reactivity' } }">
      Урок
    </RouterLink>
  </nav>

  <RouterView />

  <p>Текущий путь: {{ route.path }}</p>
</template>`,
        },
        {
          type: 'text',
          title: 'Глобальное состояние с Pinia',
          body: `Pinia — официальное хранилище состояния для Vue. Store создаётся через \`defineStore\` и содержит state, getters и actions либо всё то же в setup-синтаксисе через ref и функции. Сторы доступны любому компоненту без «прокидывания» props.`,
        },
        {
          type: 'code',
          title: 'Store и его подключение',
          language: 'js',
          code: `// stores/counter.js
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)

  function increment() {
    count.value += 1
  }

  return { count, double, increment }
})

// В компоненте
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'

const store = useCounterStore()
const { count, double } = storeToRefs(store)`,
        },
        {
          type: 'compare',
          title: 'Локальное состояние или store',
          left: {
            title: 'Локальное состояние',
            body: 'Живёт в компоненте и исчезает вместе с ним. Идеально для UI-состояния: открыт ли диалог, текст в поле, выбранная вкладка.',
            code: `const isOpen = ref(false)`,
          },
          right: {
            title: 'Pinia store',
            body: 'Живёт на уровне приложения. Нужен для данных, которые делят страницы: пользователь, корзина, кеш запросов.',
            code: `const user = useUserStore()`,
          },
        },
        {
          type: 'steps',
          title: 'Структура проекта',
          items: [
            {
              title: 'src/views',
              body: 'Страницы, привязанные к маршрутам: HomeView, LessonView, NotFoundView.',
            },
            {
              title: 'src/components',
              body: 'Переиспользуемые блоки интерфейса: карточки, кнопки, модальные окна.',
            },
            {
              title: 'src/stores',
              body: 'Pinia-сторы с общим состоянием и действиями.',
            },
            {
              title: 'src/composables',
              body: 'Логика без привязки к разметке: useFetch, useAuth, usePagination.',
            },
            {
              title: 'src/router',
              body: 'Маршруты, guards и метаданные страниц.',
            },
          ],
        },
        {
          type: 'tip',
          title: 'storeToRefs',
          body: 'Деструктуризация стора в обычные переменные теряет реактивность. `storeToRefs(store)` возвращает refs для state и getters, а actions можно доставать напрямую.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: мини-роутер на хешах',
          description: 'Так браузерные приложения переключают представления без перезагрузки. Vue Router делает то же самое, но с полноценными маршрутами.',
          html: `<nav>
  <a href="#/">Главная</a>
  <a href="#/about">О проекте</a>
</nav>
<main id="view"></main>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
nav { display: flex; gap: 12px; margin-bottom: 16px; }
a { color: #0f766e; }
#view { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }`,
          js: `const view = document.getElementById('view')
const pages = {
  '/': 'Главная страница',
  '/about': 'О проекте',
}

function render() {
  const path = location.hash.slice(1) || '/'
  view.textContent = pages[path] || '404'
}

window.addEventListener('hashchange', render)
render()`,
        },
        {
          type: 'text',
          title: 'Как Vue Router работает под капотом',
          body: `Роутер слушает историю браузера (History API или хеш) и при каждом изменении адреса сопоставляет URL с таблицей маршрутов. Найденный маршрут отображается в \`<RouterView>\`: это компонент, который подставляет текущее представление.

\`<RouterLink>\` не перезагружает страницу: он перехватывает клик, просит роутер перейти по маршруту, и только после успешной навигации вызывается \`history.pushState\`. Кнопки «назад/вперёд» работают через \`popstate\`, поэтому состояние приложения должно восстанавливаться по одному URL.

У маршрута есть \`params\` (часть пути, \`/lesson/:id\`) и \`query\` (\`?tab=quiz\`). Params участвуют в сопоставлении, query обычно хранит фильтры и настройки вида.`,
        },
        {
          type: 'text',
          title: 'Pinia: почему не обычный глобальный объект',
          body: `Pinia даёт сторам единый контракт: создание через \`defineStore\`, доступ через функцию \`useXStore()\`, интеграцию с devtools, SSR-безопасность (состояние не утекает между запросами) и расширение плагинами.

Store реактивен: state хранится в ref/reactive, getters кешируются как computed, actions — обычные функции, которые могут быть асинхронными. В setup-стиле ты сам решаешь, что вернуть; в options-стиле Pinia раскладывает state, getters и actions сама.

Аналогия: склад приложения. Компоненты не тащат вещи друг у друга, а идут на склад. Склад один, его содержимое видят все, а порядок задают действия со склада.`,
        },
        {
          type: 'warning',
          title: 'Реактивность маршрута',
          body: `\`route.params.id\` меняется при переходе между похожими маршрутами, но \`const { params } = route\` ломает связь: ты получишь снимок. Читай \`route.params.id\` напрямую или оборачивай через \`toRefs\`/геттер.

Если компонент остаётся тем же при смене параметра (/lesson/1 → /lesson/2), \`onMounted\` второй раз не сработает. Загружай данные через \`watch(() => route.params.id, load, { immediate: true })\` или в \`beforeRouteUpdate\`.`,
        },
        {
          type: 'table',
          title: 'Что где хранить',
          head: ['Данные', 'Где хранить', 'Почему'],
          rows: [
            ['Открыт ли диалог, текст в поле', 'Локально в компоненте', 'Нужно только одному месту'],
            ['Текущая страница и фильтры', 'URL (router)', 'Ссылку можно скопировать и обновить'],
            ['Пользователь, корзина', 'Pinia store', 'Нужно многим страницам'],
            ['Кеш ответов API', 'Pinia или composable', 'Переживает переключение страниц'],
            ['Токен сессии', 'httpOnly cookie', 'Недоступен JavaScript, защита от XSS'],
          ],
        },
        {
          type: 'walkthrough',
          title: 'Разбор конфигурации роутера',
          language: 'js',
          code: `import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/lesson/:id', name: 'lesson', component: () => import('../views/LessonView.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})`,
          steps: [
            {
              title: 'Фабрики роутера',
              lines: [1],
              body: '`createRouter` создаёт экземпляр, `createWebHistory` выбирает режим адресов. Без истории роутер не знает, откуда брать текущий URL.',
            },
            {
              title: 'Таблица маршрутов',
              lines: [3, 4],
              body: 'Это массив правил. Порядок важен: роутер берёт первое совпадение. Главная страница объявлена явным путём `/`.',
            },
            {
              title: 'Динамический параметр',
              lines: [5],
              body: '`:id` означает «любая часть пути»: она попадёт в `route.params.id`. Компонент загружается лениво через `import()`: код урока не входит в стартовый бандл.',
            },
            {
              title: 'Ловушка для остального',
              lines: [6],
              body: '`/:pathMatch(.*)*` совпадает с любым путём. Такой маршрут обязан быть последним, иначе он перехватит все остальные. Он показывает страницу 404.',
            },
            {
              title: 'Сборка роутера',
              lines: [9, 10, 11, 12],
              body: '`createWebHistory()` даёт красивые URL без решётки. На сервере это значит, что все пути должны отдавать `index.html`, иначе прямой заход на `/lesson/5` вернёт 404 от сервера.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Порядок навигации',
          variant: 'order',
          prompt: 'Расставь шаги перехода по RouterLink в правильном порядке.',
          items: [
            'Пользователь кликает по <RouterLink>',
            'Роутер вызывает router.push(to)',
            'Срабатывают навигационные guards (beforeEach)',
            'History API обновляет адрес без перезагрузки',
            '<RouterView> рендерит компонент нового маршрута',
          ],
          explanation: 'Guards могут отменить переход, поэтому адрес меняется только после их подтверждения. RouterView обновляется, когда навигация завершена и текущий маршрут стал новым.',
        },
      ],
      quiz: [
        {
          id: 'vue-router-pinia-q1',
          question: 'Что рендерит RouterView?',
          options: [
            'Компонент текущего маршрута',
            'Все маршруты сразу',
            'HTML-шаблон приложения',
            'Pinia-стор',
          ],
          correct: 0,
          explanation: 'RouterView — это место, куда Vue Router вставляет компонент, совпавший с текущим URL.',
        },
        {
          id: 'vue-router-pinia-q2',
          question: 'Зачем нужен storeToRefs?',
          options: [
            'Чтобы деструктуризация стора не потеряла реактивность',
            'Чтобы удалить store',
            'Чтобы создать маршрут',
            'Чтобы типизировать props',
          ],
          correct: 0,
          explanation: 'storeToRefs оборачивает state и getters в refs, сохраняя связь с хранилищем.',
        },
        {
          id: 'vue-router-pinia-q3',
          question: 'Что даёт динамический import() в маршруте?',
          options: [
            'Ленивую загрузку и меньший начальный бандл',
            'Автоматический серверный рендеринг',
            'Гарантию кеширования',
            'Ничего, это устаревший синтаксис',
          ],
          correct: 0,
          explanation: 'Код представления загружается только при переходе, поэтому стартовая страница грузится быстрее.',
        },
      ],
      skills: ['vue-router-skill', 'vue-pinia-skill'],
      prerequisites: ['vue-components-basics'],
      xp: 70,
    },
    {
      id: 'vue-app-quality',
      moduleId: 'vue-mod-app',
      territoryId: 'vue',
      title: 'Формы, REST API, авторизация и качество приложения',
      summary:
        'Работа с вводом и валидацией, загрузка данных, защита маршрутов, тесты и производительность.',
      duration: 32,
      goals: [
        'Связать форму с состоянием через v-model',
        'Вынести загрузку данных в composable',
        'Понимать базовую схему авторизации в SPA',
        'Писать тесты и следить за производительностью',
      ],
      sections: [
        {
          type: 'text',
          title: 'Формы и v-model',
          body: `\`v-model\` связывает поле формы с состоянием: для input это комбинация \`:value\` и обработчика ввода, для checkbox — \`checked\`, для select — \`value\`. Модификаторы \`.trim\`, \`.number\` и \`.lazy\` убирают часть ручной работы.`,
        },
        {
          type: 'code',
          title: 'Форма с валидацией',
          language: 'vue',
          code: `<script setup>
import { computed, reactive } from 'vue'

const form = reactive({ email: '', password: '' })

const errors = computed(() => ({
  email: form.email.includes('@') ? '' : 'Введите email',
  password: form.password.length >= 8 ? '' : 'Минимум 8 символов',
}))

const isValid = computed(() => !errors.value.email && !errors.value.password)

function submit() {
  if (!isValid.value) return
  // отправка данных
}
</script>

<template>
  <form @submit.prevent="submit">
    <label>
      Email
      <input v-model.trim="form.email" type="email" />
    </label>
    <p v-if="errors.email">{{ errors.email }}</p>

    <label>
      Пароль
      <input v-model="form.password" type="password" />
    </label>
    <p v-if="errors.password">{{ errors.password }}</p>

    <button :disabled="!isValid">Отправить</button>
  </form>
</template>`,
        },
        {
          type: 'warning',
          title: 'Клиентская валидация — это удобство, а не защита',
          body: 'Пользователь может обойти любую проверку в браузере. Сервер обязан повторно проверять формат, права и бизнес-правила. Клиентская валидация нужна для быстрой обратной связи.',
        },
        {
          type: 'code',
          title: 'Composable для запроса к API',
          language: 'js',
          code: `// composables/useFetch.js
import { ref } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const response = await fetch(url)
      if (!response.ok) throw new Error('HTTP ' + response.status)
      data.value = await response.json()
    } catch (cause) {
      error.value = cause.message
    } finally {
      loading.value = false
    }
  }

  return { data, error, loading, load }
}`,
        },
        {
          type: 'text',
          title: 'Авторизация кратко',
          body: `В SPA авторизация обычно строится на токене: сервер выдаёт его после входа, клиент добавляет заголовок Authorization к запросам, а guard маршрута не пускает в закрытые разделы. Хранить токен лучше в httpOnly cookie: он недоступен JavaScript и меньше страдает от XSS. localStorage удобнее, но любой внедрённый скрипт сможет его прочитать.`,
        },
        {
          type: 'table',
          title: 'Уровни проверки данных',
          head: ['Уровень', 'Что проверяет', 'Можно ли обойти'],
          rows: [
            ['HTML-атрибуты', 'required, type, minlength', 'Да'],
            ['Клиентская логика', 'Подсказки и блокировка кнопки', 'Да'],
            ['Сервер', 'Права, уникальность, бизнес-правила', 'Нет'],
          ],
        },
        {
          type: 'steps',
          title: 'Пирамида тестирования',
          items: [
            {
              title: 'Unit-тесты (Vitest)',
              body: 'Чистые функции, composables и расчёты. Быстрые и дешёвые, их должно быть больше всего.',
            },
            {
              title: 'Компонентные тесты (@vue/test-utils)',
              body: 'Монтируют компонент, взаимодействуют с ним и проверяют отрендеренный DOM.',
            },
            {
              title: 'E2E (Playwright)',
              body: 'Настоящий браузер и критические сценарии пользователя: вход, оформление, оплата.',
            },
            {
              title: 'С чего начать',
              body: 'Сначала покрой тестами валидацию, расчёты и composables: там ошибки встречаются чаще всего.',
            },
          ],
        },
        {
          type: 'code',
          title: 'Компонентный тест',
          language: 'js',
          code: `import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

describe('Counter', () => {
  it('увеличивает счёт по клику', async () => {
    const wrapper = mount(Counter)
    await wrapper.get('button').trigger('click')
    expect(wrapper.get('.count').text()).toBe('1')
  })
})`,
        },
        {
          type: 'text',
          title: 'Производительность',
          body: `- Стабильный \`:key\` в \`v-for\`: индекс массива плохо работает при вставке и удалении.
- Ленивые маршруты и динамический \`import()\`.
- \`computed\` вместо тяжёлых выражений прямо в шаблоне.
- \`shallowRef\` и \`shallowReactive\` для больших структур, которые меняются целиком.
- Виртуализация длинных списков и \`v-memo\` для дорогих фрагментов.
- \`markRaw\` для объектов, которым реактивность не нужна.`,
        },
        {
          type: 'tip',
          title: 'TypeScript в Vue',
          body: `Типы пишутся прямо в макросах: \`defineProps<{ user: User }>()\` и \`defineEmits<{ select: [user: User] }>()\`. Для сторов и composables экспортируй интерфейсы явно: редактор подскажет ошибки ещё до запуска.`,
        },
        {
          type: 'text',
          title: 'v-model под капотом',
          body: `\`v-model="email"\` — сахар. Для обычного input компилятор превращает его в \`:value="email"\` плюс \`@input="email = $event.target.value"\`. Для checkbox используются \`checked\` и \`change\`, для select — \`value\` и \`change\`.

Модификаторы:
- \`.trim\` обрезает пробелы;
- \`.number\` приводит к числу (если ввести не число, останется строка);
- \`.lazy\` слушает \`change\` вместо \`input\`: обновление по потере фокуса или Enter.

На компоненте \`v-model\` разворачивается в prop \`modelValue\` и событие \`update:modelValue\`. Именно поэтому компонент может управлять своим поведением: принимает значение, проверяет и отправляет новое.`,
        },
        {
          type: 'text',
          title: 'useFetch: от запроса к состоянию',
          body: `Хороший composable скрывает три состояния: **data**, **error**, **loading**. Компонент не должен сам помнить, что запрос уже идёт и что ошибку нужно сбросить.

Под капотом:
- \`loading.value = true\` перед запросом, \`false\` в finally;
- ошибка ловится и превращается в понятное сообщение;
- успешный ответ кладётся в data;
- отмена (AbortController) нужна, если пользователь ушёл со страницы или изменил запрос;
- повторный вызов load сбрасывает старую ошибку.

Аналогия: курьерская служба. Клиент видит «едет» (loading), «прибыло» (data) или «не дозвонились» (error). Внутренние звонки и перенаправления его не касаются.`,
        },
        {
          type: 'warning',
          title: 'Асинхронность и размонтирование',
          body: `Запрос может завершиться после того, как компонент исчез. Тогда установка \`data.value\` вызовет лишнюю работу, а с таймерами и подписками всё хуже: они продолжат жить.

Решение: \`onUnmounted\` для очистки, \`AbortController\` для запросов, \`onCleanup\` внутри watch. И всегда проверяй \`response.ok\`: \`fetch\` не бросает исключение на 404 или 500.`,
        },
        {
          type: 'table',
          title: 'Состояния экрана, которые легко забыть',
          head: ['Состояние', 'Что показать', 'Частая ошибка'],
          rows: [
            ['loading', 'Скелетон или спиннер, кнопки disabled', 'Показывать пустой экран и мигать'],
            ['error', 'Понятное сообщение и кнопку «Повторить»', 'Показывать сырой стек или молчать'],
            ['empty', 'Объяснение и подсказку, что делать', 'Пустой список без комментариев'],
            ['success', 'Данные', 'Забыть про одновременный loading'],
            ['stale', 'Старые данные и индикатор обновления', 'Стирать экран на каждый запрос'],
          ],
        },
        {
          type: 'mistake',
          title: 'Ошибки при работе с API',
          body: `- Доверять \`response.json()\` без проверки статуса.
- Забывать про кодировку и заголовки при отправке формы.
- Держать токен в localStorage и вставлять серверные данные через innerHTML: обе практики повышают риск XSS.
- Гонять запрос в computed: он должен быть чистым.
- Не отменять предыдущий запрос при быстром изменении фильтра: ответы приходят в случайном порядке.
- Валидировать только на клиенте.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: computed с объектом ошибок',
          code: `import { computed, reactive } from 'vue'

const form = reactive({ email: '', password: '' })

const errors = computed(() => ({
  email: form.email.includes('@') ? '' : 'Введите email',
  password: form.password.length >= 8 ? '' : 'Минимум 8 символов',
}))

form.email = 'dev@example.com'
console.log(errors.value.email)
form.password = 'secret'
console.log(errors.value.password)`,
          language: 'js',
          steps: [
            {
              title: 'Реактивная форма',
              lines: [3],
              variables: { form: "{ email: '', password: '' } (Proxy)" },
              note: 'reactive создаёт прокси. Пока никто не читал поля, зависимостей нет.',
            },
            {
              title: 'Объявляем computed',
              lines: [5, 6, 7, 8],
              variables: { errors: 'computed (не вычислен)' },
              note: 'Функция вернёт объект, но выполнится только при первом чтении errors.value.',
            },
            {
              title: 'Меняем email',
              lines: [10],
              variables: { 'form.email': 'dev@example.com', 'errors.value': 'кеш устарел' },
              note: 'Запись через прокси помечает computed грязным. Пересчёта пока нет.',
            },
            {
              title: 'Первое чтение',
              lines: [11],
              variables: { 'errors.value.email': "'' (пустая строка)", 'errors.value.password': "'Минимум 8 символов'" },
              output: '(пустая строка)',
              note: 'Геттер выполняется целиком: читает email и password, поэтому подписывается на оба поля, даже если мы вывели только email.',
            },
            {
              title: 'Меняем password',
              lines: [12],
              variables: { 'form.password': 'secret (6 символов)', 'errors.value': 'кеш устарел' },
              note: 'Снова только пометка. Обрати внимание: длина 6, а не 8.',
            },
            {
              title: 'Читаем ошибку пароля',
              lines: [13],
              variables: { 'errors.value.password': "'Минимум 8 символов'" },
              output: 'Минимум 8 символов',
              note: '6 < 8, поэтому сообщение остаётся. Введи 8 и больше символов — computed вернёт пустую строку. В компоненте повторное чтение случилось бы при перерендере, и обновился бы только текст ошибки.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди ошибку в computed',
          variant: 'find-bug',
          prompt: 'Форма валидируется неправильно. Отметь строку, где кроется причина.',
          code: `import { computed, reactive } from 'vue'

const form = reactive({ email: '' })

const isValid = computed(() => {
  form.email.includes('@')
})

function submit() {
  if (!isValid) return
}`,
          language: 'js',
          buggyLine: 6,
          explanation: 'Стрелочная функция с фигурными скобками ничего не возвращает, поэтому isValid.value всегда undefined. Нужно return form.email.includes(\'@\') или убрать скобки. В submit тоже ошибка: проверять надо !isValid.value, а не сам объект computed.',
        },
      ],
      quiz: [
        {
          id: 'vue-app-quality-q1',
          question: 'Что делает @submit.prevent?',
          options: [
            'Отменяет поведение формы по умолчанию и вызывает обработчик submit',
            'Отправляет форму на сервер',
            'Очищает поля',
            'Отключает кнопку',
          ],
          correct: 0,
          explanation: 'Модификатор prevent вызывает preventDefault, поэтому страница не перезагружается, а логика выполняется в обработчике.',
        },
        {
          id: 'vue-app-quality-q2',
          question: 'Почему клиентской валидации недостаточно?',
          options: [
            'Её легко обойти, сервер обязан проверять данные снова',
            'Она не работает во Vue',
            'Она замедляет fetch',
            'Она нужна только для HTML',
          ],
          correct: 0,
          explanation: 'Браузер подконтролен пользователю. Доверять можно только данным, проверенным на сервере.',
        },
        {
          id: 'vue-app-quality-q3',
          question: 'Какой :key лучше для v-for?',
          options: ['Индекс элемента', 'Стабильный id сущности', 'Math.random()', 'Ключ не нужен'],
          correct: 1,
          explanation: 'Стабильный id позволяет Vue переиспользовать правильные узлы при вставке и удалении элементов.',
        },
        {
          id: 'vue-app-quality-q4',
          question: 'С чего начинают тестирование приложения?',
          options: [
            'С e2e на все сценарии',
            'С unit-тестов чистой логики',
            'С тестов CSS',
            'С нагрузочных тестов',
          ],
          correct: 1,
          explanation: 'Основа пирамиды — быстрые unit-тесты логики и composables, затем компонентные и e2e проверки.',
        },
      ],
      skills: ['vue-api-skill', 'vue-pinia-skill', 'vue-composables-skill'],
      prerequisites: ['vue-router-pinia', 'vue-slots-provide'],
      xp: 80,
    },
    {
      id: 'vue-router-basics',
      moduleId: 'vue-router-module',
      territoryId: 'vue',
      title: 'Основы маршрутизации',
      summary:
        'Маршруты и представления, RouterView и RouterLink, именованные маршруты, params, query и программная навигация.',
      duration: 30,
      goals: [
        'Понять, зачем SPA нужна маршрутизация',
        'Настроить Vue Router и подключить его к приложению',
        'Связать URL с компонентом через RouterView',
        'Работать с именованными маршрутами, params и query',
        'Переходить между страницами программно через useRouter',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем приложению маршрутизация',
          body: `Маршрутизация (routing) — это правило, по которому адрес страницы определяет, что показать пользователю. В обычном сайте на каждый адрес сервер отдаёт готовый HTML: клик по ссылке означает новый запрос и полную перезагрузку. В SPA (Single Page Application) HTML грузится один раз, а Vue Router перехватывает переходы и подменяет компонент представления, не трогая страницу целиком.

Зачем это нужно:
- адрес можно сохранить в закладки и отправить другу: он откроет то же место приложения;
- кнопки «назад/вперёд» работают ожидаемо, потому что каждая страница — запись в истории браузера;
- приложение делится на экраны, которые можно грузить по требованию;
- состояние вроде фильтров и вкладок живёт в URL и переживает перезагрузку.

Три понятия, которые важно не путать: **URL** (адрес в строке браузера), **маршрут** (route, описание «какой URL какому компоненту соответствует») и **компонент страницы** (view, обычный Vue-компонент, который рендерится для маршрута).`,
        },
        {
          type: 'compare',
          title: 'Классический сайт и SPA',
          left: {
            title: 'Классический сайт (MPA)',
            body: 'Каждый переход запрашивает новый HTML у сервера. Просто для контентных сайтов, но состояние интерфейса теряется, а переход ощущается как загрузка.',
            code: `<a href="/lessons">Уроки</a>
<!-- браузер уйдёт на сервер за новой страницей -->`,
          },
          right: {
            title: 'SPA с Vue Router',
            body: 'Переход выполняет JavaScript: роутер меняет представление и адрес через History API. Страница не перезагружается, состояние приложения сохраняется.',
            code: `<RouterLink to="/lessons">Уроки</RouterLink>
<!-- роутер подменит только <RouterView> -->`,
          },
        },
        {
          type: 'code',
          title: 'Установка и первый роутер',
          language: 'js',
          code: `// терминал
npm install vue-router@4

// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
  ],
})

export default router`,
          caption:
            'createRouter принимает режим истории и таблицу маршрутов. createWebHistory даёт обычные URL вида /about без решётки.',
        },
        {
          type: 'text',
          title: 'URL, маршрут и компонент страницы',
          body: `Таблица routes читается сверху вниз: роутер берёт первое правило, чей path совпал с URL. Для '/' сработает home, для '/about' — about. Если ничего не совпало, нужен маршрут-ловушка, иначе экран останется пустым.

Чтобы представление появилось, в шаблоне нужен \`<RouterView>\` (глобальный компонент \`router-view\`): это «дырка», куда Vue Router вставляет компонент текущего маршрута. Ссылки делают через \`<RouterLink to="/about">\`: он рендерится в \`<a>\` с правильным href, но перехватывает обычный клик и просит роутер выполнить навигацию без перезагрузки.

Несколько страниц описываются несколькими элементами массива. Один RouterView показывает одну страницу за раз; вложенные маршруты добавляют второй RouterView внутри layout — об этом отдельный урок.

Подключение к приложению занимает две строки: \`app.use(router)\` регистрирует компоненты RouterView и RouterLink и даёт доступ к \`$route\` в шаблонах, а \`app.mount('#app')\` запускает приложение.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор конфигурации маршрутов',
          language: 'js',
          code: `import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/lesson/:id', name: 'lesson', component: LessonView },
  { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})`,
          steps: [
            {
              title: 'Фабрика роутера',
              lines: [1],
              body: 'Импортируем `createRouter` и режим истории. Сам роутер появится в конце файла: сначала описываем данные, потом собираем экземпляр.',
            },
            {
              title: 'Массив правил',
              lines: [3, 4],
              body: 'Каждый объект — маршрут. `path` участвует в сопоставлении, `name` даёт короткий идентификатор для программных переходов, `component` определяет, что рендерить.',
            },
            {
              title: 'Динамический параметр',
              lines: [5],
              body: '`:id` совпадает с любым сегментом пути: `/lesson/5` даст `params.id === "5"`. Параметр всегда строка, даже если в адресе число.',
            },
            {
              title: 'meta: данные для guards',
              lines: [6],
              body: '`meta` не влияет на сопоставление — это свободный «карман» для информации о маршруте: требуется ли вход, какая роль, какой заголовок. Guard прочитает её в третьем уроке.',
            },
            {
              title: 'Сборка экземпляра',
              lines: [9, 10, 11],
              body: '`createRouter` принимает историю и маршруты. `routes` здесь — сокращённая запись `routes: routes`. `createWebHistory()` требует серверной настройки: любой путь должен отдавать index.html.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Именованные маршруты, параметры и query',
          body: `Имя маршрута (name) освобождает от ручной сборки URL. Вместо '/lesson/' + id пишешь \`router.push({ name: 'lesson', params: { id: 2 } })\`. Если путь позже изменится, переходы останутся рабочими.

В маршруте различают:
- **params** — часть пути: '/lesson/:id' для '/lesson/2' даёт \`{ id: '2' }\`;
- **query** — часть после «?»: '/search?q=vue&page=2' даёт \`{ q: 'vue', page: '2' }\`.

Внутри \`setup()\` получают \`route = useRoute()\` (текущий маршрут, только чтение) и \`router = useRouter()\` (объект для переходов). Оба работают через inject, поэтому вызывать их нужно внутри компонента, который рендерится роутером или находится под ним.

Связь с реактивностью: \`route.params\` и \`route.query\` обновляются при переходах, но \`const { params } = route\` копирует значения и теряет связь. Читай \`route.params.id\` напрямую или оборачивай в computed / toRefs.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: пайплайн навигации',
          code: `const Lesson = {
  beforeRouteEnter(to) {
    console.log('beforeRouteEnter', to.params.id)
  },
  template: '<h2>Урок</h2>',
}

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/lesson/:id',
      component: Lesson,
      beforeEnter: (to) => console.log('beforeEnter', to.params.id),
    },
  ],
})

router.beforeEach((to) => console.log('beforeEach', to.path))
router.afterEach((to) => console.log('afterEach', to.fullPath))

router.push('/lesson/2')`,
          language: 'js',
          steps: [
            {
              title: 'Старт перехода',
              lines: [22],
              variables: { to: "'/lesson/2'", from: "'/'", meta: '{}', result: 'навигация запущена' },
              note: 'router.push запускает асинхронную навигацию. Пока guards не разрешили переход, текущий маршрут остаётся прежним.',
            },
            {
              title: 'Глобальный beforeEach',
              lines: [19],
              variables: { to: "'/lesson/2'", from: "'/'", meta: '{}', result: 'продолжаем' },
              output: 'beforeEach /lesson/2',
              note: 'Guard вернул undefined — это значит «переход разрешён». Если вернуть строку адреса, роутер отменит переход и начнёт новый.',
            },
            {
              title: 'beforeEnter маршрута',
              lines: [14],
              variables: { to: "'/lesson/2'", from: "'/'", meta: '{}', 'to.params.id': "'2'", result: 'продолжаем' },
              output: 'beforeEnter 2',
              note: 'Локальный guard вызывается только для своего маршрута. Параметр уже разобран из URL, хотя компонент ещё не создан.',
            },
            {
              title: 'beforeRouteEnter компонента',
              lines: [2, 3],
              variables: { to: "'/lesson/2'", from: "'/'", meta: '{}', 'this': 'недоступен', result: 'продолжаем' },
              output: 'beforeRouteEnter 2',
              note: 'К моменту вызова экземпляр компонента ещё не создан, поэтому `this` нет. Данные получают из параметров to/from или через next(vm => ...).',
            },
            {
              title: 'Глобальный afterEach',
              lines: [20],
              variables: { to: "'/lesson/2'", from: "'/'", meta: '{}', result: 'успех' },
              output: 'afterEach /lesson/2',
              note: 'afterEach срабатывает после подтверждения перехода. Он не может его отменить: здесь делают аналитику, смену заголовка документа, сброс скролла.',
            },
            {
              title: 'Маршрут подтверждён',
              lines: [12, 13],
              variables: { 'route.params': "{ id: '2' }", 'route.fullPath': "'/lesson/2'", result: 'success' },
              note: 'RouterView получил новый маршрут и рендерит Lesson. Полная цепочка: beforeEach → beforeEnter → beforeRouteEnter → afterEach.',
            },
          ],
        },
        {
          type: 'playground',
          title: 'Песочница: params и query',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp } = Vue

const UserView = {
  setup() {
    const route = VueRouter.useRoute()
    return { route }
  },
  template: \`
    <h2>Пользователь {{ route.params.id }}</h2>
    <p>Вкладка: {{ route.query.tab || 'не выбрана' }}</p>
  \`,
}

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: { template: '<h2>Главная</h2>' } },
    { path: '/user/:id', component: UserView },
  ],
})

createApp({
  template: \`
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/user/7">Пользователь 7</router-link>
      <router-link to="/user/7?tab=profile">Профиль 7</router-link>
    </nav>
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
}).use(router).mount('#app')`,
          note: 'В превью используется createMemoryHistory(): у iframe нет собственного адреса, поэтому текущий маршрут показан в .url. В реальном приложении здесь был бы createWebHistory(). Переключай ссылки и следи, как меняются params и query.',
        },
        {
          type: 'text',
          title: 'Программная навигация и передача параметров',
          body: `Программная навигация нужна, когда переход инициирует не ссылка, а логика: после отправки формы, при успешном входе, при выборе фильтра.
- \`router.push(...)\` добавляет новую запись в историю;
- \`router.replace(...)\` меняет текущую запись: удобно для редиректов и синхронизации фильтров;
- \`router.back()\`, \`router.forward()\`, \`router.go(-1)\` двигаются по истории браузера.

Параметры можно передать строкой '/lesson/2?tab=quiz' или объектом \`{ name: 'lesson', params: { id: 2 }, query: { tab: 'quiz' } }\`. Объект надёжнее: роутер сам закодирует спецсимволы.

Компоненту часто удобнее получать данные через props, а не через useRoute. В маршрут добавляют \`props: true\`, и params становятся обычными props компонента: их видно в объявлении, легко типизировать и тестировать. Для query тот же приём делают через функцию \`props: (route) => ({ q: route.query.q })\`.`,
        },
        {
          type: 'task',
          title: 'Предскажи адрес',
          variant: 'predict',
          prompt: 'Маршрут называется lesson и имеет path /lesson/:id. Что окажется в адресной строке после вызова?',
          code: `router.push({
  name: 'lesson',
  params: { id: 42 },
  query: { tab: 'quiz' },
})`,
          language: 'js',
          options: ['/lesson/42?tab=quiz', '/lesson/42#tab=quiz', '/lesson?id=42&tab=quiz', '/lesson/42/tab/quiz'],
          correct: 0,
          explanation:
            'params подставляются в сегменты пути (/lesson/42), а query сериализуется после знака вопроса (?tab=quiz). Порядок параметров в query не гарантирован, но на сопоставление это не влияет.',
        },
      ],
      quiz: [
        {
          id: 'vue-router-basics-q1',
          question: 'Что рендерит <RouterView>?',
          options: [
            'Компонент текущего маршрута',
            'Все маршруты сразу',
            'HTML-шаблон всего приложения',
            'Таблицу маршрутов',
          ],
          correct: 0,
          explanation: 'RouterView — место, куда Vue Router вставляет компонент, совпавший с текущим URL.',
        },
        {
          id: 'vue-router-basics-q2',
          question: 'Как объявить маршрут, который принимает id из /lesson/2?',
          options: ["path: '/lesson/:id'", "path: '/lesson/id'", "path: '/lesson/?id'", "params: ['id']"],
          correct: 0,
          explanation: 'Двоеточие помечает динамический сегмент пути. Значение попадёт в route.params.id.',
        },
        {
          id: 'vue-router-basics-q3',
          question: 'Чем query отличается от params?',
          options: [
            'Query идёт после ? и обычно хранит фильтры, params является частью пути',
            'Query участвует в сопоставлении маршрута, params нет',
            'Params доступны только в guard-ах',
            'Это одно и то же',
          ],
          correct: 0,
          explanation: 'Params определяют, какой маршрут совпал; query дополняет его данными вида (фильтры, вкладки) и не влияет на выбор маршрута.',
        },
      ],
      skills: ['vue-router-skill'],
      prerequisites: ['vue-components-basics'],
      xp: 70,
    },
    {
      id: 'vue-router-nested',
      moduleId: 'vue-router-module',
      territoryId: 'vue',
      title: 'Вложенные маршруты и layouts',
      summary:
        'Дерево маршрутов, несколько RouterView, общие layouts, meta, страница 404, scrollBehavior и работа с историей браузера.',
      duration: 28,
      goals: [
        'Строить вложенные маршруты через children',
        'Понимать, как работают несколько RouterView',
        'Выносить общий каркас страницы в layout',
        'Настраивать 404 и meta для вложенных маршрутов',
        'Управлять прокруткой и историей браузера',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем вкладывать маршруты',
          body: `Вложенный маршрут (nested route) описывает страницу, которая живёт внутри другой страницы. Типичный пример: '/dashboard/settings'. Общий каркас дашборда (боковое меню, шапка) остаётся, меняется только внутренняя область.

Vue Router моделирует это деревом: у родительского маршрута есть \`children\`, и каждый ребёнок рендерится во второй \`<RouterView>\`, который находится в компоненте родителя. Чем глубже дерево, тем больше уровней RouterView.

Зачем это нужно:
- layout пишется один раз, а не копируется в каждую страницу;
- общие элементы (навигация, хлебные крошки) не перемонтируются при переходе между детьми;
- URL отражает иерархию, и вложенность видна в адресе.

Аналогия: театр. Здание и сцена (layout) стоят на месте, а спектакли (дочерние страницы) сменяют друг друга внутри неё.`,
        },
        {
          type: 'code',
          title: 'Layout с вложенным RouterView',
          language: 'vue',
          code: `<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <aside>
    <RouterLink to="/dashboard">Обзор</RouterLink>
    <RouterLink to="/dashboard/settings">Настройки</RouterLink>
  </aside>

  <main>
    <RouterView />
  </main>
</template>`,
          caption:
            'Корневой RouterView в App.vue показывает DashboardLayout, а RouterView внутри него — дочернюю страницу.',
        },
        {
          type: 'text',
          title: 'Несколько RouterView и структура файлов',
          body: `В приложении с вложенными маршрутами RouterView встречается несколько раз. Первый (в App.vue) показывает маршрут верхнего уровня, например DashboardLayout. Внутри DashboardLayout второй RouterView показывает ребёнка: Overview или Settings. Если у ребёнка есть свои children, понадобится третий RouterView.

Уровень RouterView соответствует глубине массива matched: для '/dashboard/settings' он содержит и запись родителя, и запись ребёнка. Поэтому meta тоже собирается по цепочке.

Как раскладывать файлы, когда маршрутов много:
- src/router/index.ts — создание роутера и импорт готовых таблиц;
- src/router/routes/public.ts и protected.ts — разделение по доступу;
- src/layouts/DefaultLayout.vue, DashboardLayout.vue — каркасы с RouterView;
- src/views/... — компоненты страниц, сгруппированные по фичам.

Такая структура помогает не держать сотню маршрутов в одном файле и явно показывает, какие экраны публичные, а какие защищённые.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор дерева маршрутов',
          language: 'ts',
          code: `const routes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: '', name: 'home', component: HomeView },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: DashboardView,
        meta: { requiresAuth: true },
        children: [
          { path: '', name: 'overview', component: OverviewView },
          { path: 'settings', name: 'settings', component: SettingsView },
        ],
      },
    ],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]`,
          steps: [
            {
              title: 'Родительский layout',
              lines: [2, 3, 4],
              body: 'Маршрут с path "/" и компонентом AppLayout становится корнем дерева. Он рендерится в RouterView приложения.',
            },
            {
              title: 'Дочерний маршрут по умолчанию',
              lines: [5, 6],
              body: 'Пустой path "" совпадает с адресом родителя: для "/" покажется HomeView. Это удобный способ задать главную страницу внутри layout.',
            },
            {
              title: 'Относительный путь',
              lines: [8, 9, 10],
              body: 'Путь ребёнка "dashboard" не начинается со слеша и склеивается с родительским: получается "/dashboard". Абсолютный "/dashboard" тоже сработал бы, но относительный лучше переносится при смене родителя.',
            },
            {
              title: 'meta на родителе',
              lines: [11],
              body: 'meta попадает в каждый matched-элемент и наследуется детьми: requiresAuth защитит и "/dashboard", и "/dashboard/settings". Своя meta ребёнка может переопределить поле.',
            },
            {
              title: 'Ещё уровень вложенности',
              lines: [12, 13, 14],
              body: 'Для этих страниц нужен RouterView внутри DashboardView. Адреса: "/dashboard" и "/dashboard/settings", и каждый уровень может иметь свои guards.',
            },
            {
              title: 'Ловушка для неизвестных путей',
              lines: [19],
              body: 'Catch-all маршрут обязан быть последним: он совпадает с чем угодно, и всё, что объявлено после него, станет недостижимым.',
            },
          ],
        },
        {
          type: 'trace',
          title: 'Трассировка: переход во вложенный маршрут',
          language: 'js',
          code: `const Settings = {
  beforeRouteEnter() {
    console.log('beforeRouteEnter settings')
  },
  template: '<h2>Настройки</h2>',
}

const routes = [
  {
    path: '/dashboard',
    component: DashboardLayout,
    beforeEnter: () => console.log('beforeEnter layout'),
    children: [
      { path: 'settings', component: Settings },
    ],
  },
]

const router = createRouter({ history: createMemoryHistory(), routes })

router.beforeEach((to) => console.log('beforeEach', to.path))
router.afterEach((to) => console.log('afterEach', to.fullPath))

router.push('/dashboard/settings')`,
          steps: [
            {
              title: 'Старт',
              lines: [24],
              variables: { to: "'/dashboard/settings'", from: "'/'", meta: '{}', result: 'навигация запущена' },
              note: 'Роутер сначала должен сопоставить URL с деревом маршрутов: подойдут родитель /dashboard и его ребёнок settings.',
            },
            {
              title: 'Глобальный beforeEach',
              lines: [21],
              variables: { to: "'/dashboard/settings'", from: "'/'", meta: '{}', result: 'продолжаем' },
              output: 'beforeEach /dashboard/settings',
              note: 'Глобальный guard выполняется один раз на переход, а не на каждый уровень matched.',
            },
            {
              title: 'beforeEnter родителя',
              lines: [12],
              variables: { to: "'/dashboard/settings'", from: "'/'", meta: '{}', 'to.matched.length': 2, result: 'продолжаем' },
              output: 'beforeEnter layout',
              note: 'Локальные beforeEnter выполняются по цепочке matched: сначала у родителя, затем у ребёнка. В нашем примере у ребёнка своего beforeEnter нет.',
            },
            {
              title: 'beforeRouteEnter ребёнка',
              lines: [2, 3],
              variables: { to: "'/dashboard/settings'", from: "'/'", meta: '{}', 'this': 'недоступен', result: 'продолжаем' },
              output: 'beforeRouteEnter settings',
              note: 'Компонент Settings ещё не создан. Если бы DashboardLayout оставался тем же при переходе /dashboard → /dashboard/settings, у него сработал бы beforeRouteUpdate, а не повторное создание.',
            },
            {
              title: 'afterEach',
              lines: [22],
              variables: { to: "'/dashboard/settings'", from: "'/'", meta: '{}', result: 'успех' },
              output: 'afterEach /dashboard/settings',
              note: 'Навигация подтверждена. После этого оба RouterView обновятся: корневой оставит DashboardLayout, вложенный покажет Settings.',
            },
            {
              title: 'Итоговое дерево',
              lines: [10, 11, 14],
              variables: { 'route.path': "'/dashboard/settings'", matched: "['/dashboard', '/dashboard/settings']", result: 'success' },
              note: 'Массив matched хранит записи от корня к листу. Именно по нему guards понимают глубину и собирают meta.',
            },
          ],
        },
        {
          type: 'playground',
          title: 'Песочница: layout и дочерние страницы',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp } = Vue

const AppLayout = {
  template: \`
    <header><h1>Панель обучения</h1></header>
    <nav>
      <router-link to="/">Обзор</router-link>
      <router-link to="/settings">Настройки</router-link>
    </nav>
    <main><router-view /></main>
  \`,
}

const Overview = { template: '<h2>Обзор</h2><p>Курсы и прогресс.</p>' }
const Settings = { template: '<h2>Настройки</h2><p>Профиль и уведомления.</p>' }

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      component: AppLayout,
      children: [
        { path: '', component: Overview },
        { path: 'settings', component: Settings },
      ],
    },
  ],
})

createApp({
  template: \`
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
}).use(router).mount('#app')`,
          note: 'Корневой router-view показывает AppLayout, а router-view внутри layout — дочернюю страницу. Добавь второй ребёнок или третий уровень вложенности и проверь адрес. В песочнице используется createMemoryHistory(), поэтому текущий путь выводится в .url.',
        },
        {
          type: 'code',
          title: 'Страница 404 для неизвестных адресов',
          language: 'js',
          code: `const routes = [
  { path: '/', component: HomeView },
  {
    path: '/dashboard',
    component: DashboardLayout,
    children: [{ path: 'settings', component: SettingsView }],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]`,
          caption:
            'Синтаксис :pathMatch(.*)* ловит любой путь, включая вложенные сегменты. Такой маршрут обязан быть последним. NotFoundView может показать route.fullPath и ссылку на главную.',
        },
        {
          type: 'text',
          title: 'scrollBehavior и история браузера',
          body: `История браузера хранит стек записей: каждый push добавляет запись, back/forward двигают указатель. Vue Router синхронизируется с ней через событие popstate, поэтому приложение обязано уметь восстановить экран только по URL.

В реальном приложении выбирают режим:
- \`createWebHistory()\` — чистые URL ('/dashboard'), нужен серверный fallback на index.html;
- \`createWebHashHistory()\` — адрес с решёткой ('/#/dashboard'), не требует настройки сервера, но выглядит хуже и хуже индексируется.

\`scrollBehavior\` управляет прокруткой при переходах: можно вернуть сохранённую позицию при back/forward или прокрутить наверх при новом переходе:
\`scrollBehavior(to, from, savedPosition) { return savedPosition || { top: 0 } }\`.
Он работает с историей браузера; в песочнице с memory history прокрутка не нужна.

Важное ограничение песочницы: превью живёт в изолированном iframe с opaque origin, где createWebHistory и createWebHashHistory падают с SecurityError на history.replaceState. Поэтому в примерах этого модуля всегда используется createMemoryHistory(), а текущий адрес показывается в интерфейсе: \`<p class="url">Адрес: {{ $route.fullPath }}</p>\`.`,
        },
        {
          type: 'task',
          title: 'Найди ошибку в порядке маршрутов',
          variant: 'find-bug',
          prompt: 'Почему переход на /lesson/5 показывает 404? Отметь строку с настоящей ошибкой.',
          code: `const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  { path: '/lesson/:id', name: 'lesson', component: Lesson },
]`,
          language: 'js',
          buggyLine: 3,
          explanation:
            'Catch-all стоит раньше конкретного маршрута и перехватывает /lesson/5 первым. Маршруты сопоставляются по порядку, поэтому catch-all всегда объявляют последним.',
        },
        {
          type: 'exercise',
          taskId: 'vue-ex-router-query',
        },
      ],
      quiz: [
        {
          id: 'vue-router-nested-q1',
          question: 'Где рендерится дочерний маршрут?',
          options: [
            'В RouterView внутри компонента родителя',
            'Только в App.vue',
            'В отдельном окне браузера',
            'В RouterLink',
          ],
          correct: 0,
          explanation: 'Каждый уровень вложенности показывает своего ребёнка в RouterView родительского компонента.',
        },
        {
          id: 'vue-router-nested-q2',
          question: 'Почему catch-all маршрут объявляют последним?',
          options: [
            'Он совпадает с любым путём и перехватит всё, что объявлено после него',
            'Vue Router сортирует маршруты по алфавиту',
            'Иначе он вызовет бесконечный цикл',
            'Это требуется только для ленивой загрузки',
          ],
          correct: 0,
          explanation: 'Сопоставление идёт по порядку объявления, а :pathMatch(.*)* подходит почти под любой URL.',
        },
        {
          id: 'vue-router-nested-q3',
          question: 'Что вернёт scrollBehavior при нажатии «назад»?',
          options: [
            'savedPosition с прежней прокруткой, если его вернуть из функции',
            'Всегда { top: 0 }',
            'Ничего: история не хранит позицию',
            'Ошибку, потому что savedPosition доступен только в guards',
          ],
          correct: 0,
          explanation: 'Браузер передаёт сохранённую позицию в savedPosition; типичная реализация: return savedPosition || { top: 0 }.',
        },
      ],
      skills: ['vue-router-skill'],
      prerequisites: ['vue-router-basics'],
      xp: 70,
    },
    {
      id: 'vue-router-guards',
      moduleId: 'vue-router-module',
      territoryId: 'vue',
      title: 'Guards, доступ и архитектура',
      summary:
        'Глобальные и локальные guards, защищённые маршруты, роли, lazy loading, связь с Pinia и типизация маршрутов.',
      duration: 35,
      goals: [
        'Понимать порядок выполнения guards',
        'Защищать маршруты проверкой авторизации',
        'Ограничивать доступ по ролям через meta',
        'Лениво подгружать представления через import()',
        'Связывать роутер с Pinia и типизировать meta в TypeScript',
      ],
      sections: [
        {
          type: 'text',
          title: 'Пайплайн навигации',
          body: `Навигационный guard (guard) — функция, которую Vue Router вызывает в процессе перехода. Она может пропустить переход, отменить его или перенаправить в другое место. Guards нужны для авторизации, ролей, подтверждения несохранённых изменений и загрузки данных до рендера.

Порядок вызова:
- **beforeEach** — глобальный, до подтверждения маршрута; здесь обычно проверяют авторизацию;
- **beforeEnter** — локальный guard конкретного маршрута;
- **beforeRouteEnter / beforeRouteUpdate / beforeRouteLeave** — guards компонента;
- **beforeResolve** — глобальный, после всех guards, но до подтверждения;
- **afterEach** — глобальный, уже после навигации; отменить переход не может.

Каждый guard получает to (куда), from (откуда) и next. В Vue Router 4 next необязателен: можно вернуть false, строку-адрес или объект маршрута. Возврат значения читается лучше, чем цепочка next(...).

Если guard возвращает адрес, текущая навигация отменяется и запускается новая. Поэтому важно не устроить бесконечный цикл: например, не перенаправлять '/login' на '/login'.`,
        },
        {
          type: 'code',
          title: 'Глобальные guards',
          language: 'js',
          code: `router.beforeEach((to) => {
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

router.beforeResolve(async (to) => {
  if (to.meta.loadData) await loadPageData(to)
})

router.afterEach((to, from, failure) => {
  document.title = to.meta.title || 'Developer RPG Academy'
  if (!failure) analytics.track(to.fullPath)
})`,
          caption:
            'beforeEach решает, пустить ли; beforeResolve дожидается данных; afterEach уже не может отменить переход, зато идеален для заголовка и аналитики.',
        },
        {
          type: 'trace',
          title: 'Трассировка: guard-пайплайн',
          language: 'js',
          code: `import { ref } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'

const isLoggedIn = ref(true)

const Admin = {
  beforeRouteEnter(to, from, next) {
    console.log('beforeRouteEnter')
    next()
  },
  template: '<h2>Админка</h2>',
}

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/admin',
      component: Admin,
      meta: { requiresAuth: true },
      beforeEnter: () => console.log('beforeEnter'),
    },
  ],
})

router.beforeEach((to) => {
  console.log('beforeEach')
  if (to.meta.requiresAuth && !isLoggedIn.value) return '/login'
})

router.afterEach((to, from, failure) => {
  console.log('afterEach', to.fullPath, Boolean(failure))
})

router.push('/admin')`,
          steps: [
            {
              title: 'Старт',
              lines: [35],
              variables: { to: "'/admin'", from: "'/'", meta: '{ requiresAuth: true }', result: 'навигация запущена' },
              note: 'Пользователь вошёл (isLoggedIn = true). Роутер уже сопоставил /admin с единственным маршрутом.',
            },
            {
              title: 'beforeEach',
              lines: [26, 27, 28],
              variables: { to: "'/admin'", from: "'/'", meta: '{ requiresAuth: true }', result: 'продолжаем' },
              output: 'beforeEach',
              note: 'Условие ложно, потому что isLoggedIn = true, и guard ничего не возвращает. Если бы флаг был false, строка 28 вернула бы "/login": beforeEnter и beforeRouteEnter уже не выполнились бы, а afterEach сработал бы для нового перехода.',
            },
            {
              title: 'beforeEnter маршрута',
              lines: [21],
              variables: { to: "'/admin'", from: "'/'", meta: '{ requiresAuth: true }', result: 'продолжаем' },
              output: 'beforeEnter',
              note: 'Локальный guard знает только свой маршрут. Его удобно держать рядом с описанием маршрута, когда проверка специфична для одной страницы.',
            },
            {
              title: 'beforeRouteEnter компонента',
              lines: [7, 8, 9],
              variables: { to: "'/admin'", from: "'/'", meta: '{ requiresAuth: true }', 'this': 'недоступен', result: 'продолжаем' },
              output: 'beforeRouteEnter',
              note: 'Экземпляр компонента ещё не создан, `this` нет. Здесь можно проверить to, а доступ к экземпляру получить через next(vm => ...).',
            },
            {
              title: 'afterEach',
              lines: [31, 32],
              variables: { to: "'/admin'", from: "'/'", meta: '{ requiresAuth: true }', result: 'успех' },
              output: 'afterEach /admin false',
              note: 'failure равен undefined, Boolean(failure) печатает false. При отмене или ошибке сюда пришёл бы объект ошибки.',
            },
            {
              title: 'Маршрут подтверждён',
              lines: [18, 19, 20],
              variables: { 'route.path': "'/admin'", 'route.meta.requiresAuth': true, result: 'success' },
              note: 'Итог: beforeEach → beforeEnter → beforeRouteEnter → afterEach. Порядок всегда такой, а guards могут остановить цепочку.',
            },
          ],
        },
        {
          type: 'code',
          title: 'Локальные и компонентные guards',
          language: 'js',
          code: `const routes = [
  {
    path: '/checkout',
    component: CheckoutView,
    beforeEnter: (to) => {
      if (!cartStore.items.length) return { name: 'cart' }
    },
  },
]

// внутри CheckoutView
onBeforeRouteLeave(() => {
  if (hasUnsavedChanges.value) return window.confirm('Уйти без сохранения?')
})

onBeforeRouteUpdate((to) => {
  loadOrder(to.params.id)
})`,
          caption:
            'Композиционные функции onBeforeRouteEnter / onBeforeRouteUpdate / onBeforeRouteLeave доступны в setup. beforeEnter не имеет доступа к экземпляру компонента.',
        },
        {
          type: 'text',
          title: 'Защищённые маршруты, роли и meta',
          body: `Защищённый маршрут (protected route) — тот, вход в который разрешён не всем. Простейшая схема:
- у маршрута есть \`meta: { requiresAuth: true }\` или \`meta: { roles: ['admin'] }\`;
- глобальный beforeEach читает meta и решает: пустить, отправить на /login или показать 403;
- после входа пользователь возвращается туда, куда шёл, по redirect из query.

Важно: guard во фронтенде — удобство, а не безопасность. Любой может изменить JavaScript в браузере, поэтому сервер обязан проверять токен и права на каждом запросе. Фронтенд лишь не показывает лишние экраны.

meta собирается по цепочке matched: у ребёнка есть поля родителя, а свои значения он переопределяет. Поэтому requiresAuth удобно ставить на родительский layout — все дети автоматически защищены. Роли проверяют так же: \`meta.roles?.includes(auth.user.role)\`.

Разделяй маршруты на публичные (главная, логин, каталог) и защищённые (профиль, админка, оплата). Тогда guard читается как одна понятная политика, а не как набор исключений.`,
        },
        {
          type: 'code',
          title: 'Ленивая загрузка и типизация маршрутов',
          language: 'ts',
          code: `// router/routes.ts
import type { RouteRecordRaw } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    roles?: Array<'admin' | 'user'>
    title?: string
  }
}

export const protectedRoutes: RouteRecordRaw[] = [
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, roles: ['admin'], title: 'Админка' },
    children: [
      { path: '', name: 'admin-home', component: () => import('../views/admin/HomeView.vue') },
      { path: 'users', name: 'admin-users', component: () => import('../views/admin/UsersView.vue') },
    ],
  },
]`,
          caption:
            'Динамический import() вырезает страницу в отдельный чанк: она загрузится при первом переходе. Расширение RouteMeta через declare module даёт автодополнение и проверку to.meta.requiresAuth.',
        },
        {
          type: 'text',
          title: 'Связь с Pinia и организация крупного приложения',
          body: `Хранилище авторизации обычно живёт в Pinia: \`const auth = useAuthStore()\`, где есть user, isLoggedIn, login() и logout(). Роутер и store связывают двумя способами:
- guard читает store внутри beforeEach (store вызывается лениво, когда Pinia уже активна);
- после login/logout действие store само делает router.push или router.replace.

Порядок инициализации важен: \`useAuthStore()\` вне активного Pinia выбросит ошибку. Если guard срабатывает до \`app.use(pinia)\`, store нужно вызывать после инициализации или передавать pinia явно.

Восстановление сессии (например, токена из cookie) делают асинхронно до \`router.isReady()\`: дождись \`await auth.restore()\`, иначе guard увидит «не вошёл» и зря перенаправит на логин.

Организация крупного приложения:
- router/index.ts собирает роутер из publicRoutes и protectedRoutes;
- guards вынесены в router/guards.ts и читают stores через функции;
- layouts отвечают за каркас, views — за страницы, features — за бизнес-логику;
- meta описывает политику доступа декларативно, а не разбросана по компонентам;
- ленивые import() держат начальный бандл маленьким.`,
        },
        {
          type: 'playground',
          title: 'Песочница: защищённый маршрут',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp, ref } = Vue

const isLoggedIn = ref(false)

const Home = { template: '<h2>Главная</h2><p>Открой админку по ссылке.</p>' }

const Login = {
  template: \`
    <h2>Вход</h2>
    <button @click="login">Войти как админ</button>
  \`,
  setup() {
    const router = VueRouter.useRouter()
    function login() {
      isLoggedIn.value = true
      router.push('/admin')
    }
    return { login }
  },
}

const Admin = { template: '<h2>Админка</h2><p>Только для вошедших.</p>' }

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/admin', component: Admin, meta: { requiresAuth: true } },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
})

createApp({
  template: \`
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/admin">Админка</router-link>
    </nav>
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
}).use(router).mount('#app')`,
          note: 'Кликни «Админка»: guard отменит переход и отправит на /login с redirect в query. После входа push вернёт в /admin. Адрес виден в .url, потому что песочница использует createMemoryHistory() вместо браузерной истории.',
        },
        {
          type: 'task',
          title: 'Порядок guards',
          variant: 'order',
          prompt: 'Расставь этапы обработки перехода в том порядке, в котором их вызывает Vue Router.',
          items: [
            'beforeEach (глобальный)',
            'beforeEnter (маршрута)',
            'beforeRouteEnter (компонента)',
            'beforeResolve (глобальный)',
            'afterEach (глобальный)',
          ],
          explanation:
            'Сначала глобальные beforeEach, затем локальные beforeEnter по цепочке matched, затем компонентные guards, затем beforeResolve и уже после подтверждения — afterEach. Переход может остановиться на любом шаге до afterEach.',
        },
        {
          type: 'exercise',
          taskId: 'vue-ex-router-guards',
        },
      ],
      quiz: [
        {
          id: 'vue-router-guards-q1',
          question: 'Какой guard может отменить переход?',
          options: [
            'beforeEach и другие guards до подтверждения навигации',
            'Только afterEach',
            'Только RouterLink',
            'Только scrollBehavior',
          ],
          correct: 0,
          explanation: 'Любой guard до подтверждения может вернуть false или новый адрес. afterEach выполняется уже после навигации.',
        },
        {
          id: 'vue-router-guards-q2',
          question: 'Почему проверка ролей на клиенте не заменяет серверную?',
          options: [
            'Пользователь может изменить код в браузере, поэтому сервер обязан проверять права сам',
            'Vue Router не умеет читать meta',
            'Роли хранятся только в CSS',
            'Сервер не видит URL',
          ],
          correct: 0,
          explanation: 'Клиентские guards лишь управляют интерфейсом. Реальная защита данных — проверка токена и прав на сервере.',
        },
        {
          id: 'vue-router-guards-q3',
          question: 'Что доступно в beforeRouteEnter?',
          options: [
            'to, from и next, но не this',
            'Только this',
            'Ничего',
            'Только DOM-элементы компонента',
          ],
          correct: 0,
          explanation: 'Экземпляр компонента ещё не создан. К нему можно получить доступ через next(vm => ...).',
        },
        {
          id: 'vue-router-guards-q4',
          question: 'Что даёт component: () => import(...) в маршруте?',
          options: [
            'Ленивую загрузку: код страницы скачивается при первом переходе',
            'Автоматический серверный рендеринг',
            'Гарантию кеширования',
            'Ничего, это устаревший синтаксис',
          ],
          correct: 0,
          explanation: 'Динамический import создаёт отдельный чанк, поэтому начальный бандл меньше, а страница грузится по требованию.',
        },
      ],
      skills: ['vue-router-skill', 'vue-router-guards-skill', 'vue-router-arch-skill'],
      prerequisites: ['vue-router-basics', 'vue-router-pinia'],
      xp: 80,
    },
    {
      id: 'vue-router-params-query',
      moduleId: 'vue-router-module',
      territoryId: 'vue',
      title: 'Параметры, query и программная навигация',
      summary:
        'Params и query, useRoute и useRouter, push и replace, именованные маршруты, передача state и слежение за изменением адреса.',
      duration: 32,
      goals: [
        'Различать params и query и выбирать подходящий',
        'Переходить программно через router.push и router.replace',
        'Строить переходы по имени маршрута и передавать state',
        'Следить за изменением параметров через watch',
        'Не терять реактивность при чтении route',
      ],
      sections: [
        {
          type: 'text',
          title: 'Два кармана адреса',
          body: `У URL две части с разным назначением. \`params\` (параметры пути) вшиты в сегменты: в маршруте \`/lesson/:id\` адрес \`/lesson/42\` даёт \`{ id: '42' }\`. \`query\` (строка запроса) идёт после знака вопроса: \`/search?q=vue&page=2\` даёт \`{ q: 'vue', page: '2' }\`.

Params отвечают на вопрос «какую страницу открыть», поэтому участвуют в сопоставлении: без id маршрут \`/lesson/:id\` не совпадёт. Query уточняет, что показать на этой странице: вкладку, фильтр, номер страницы списка. Один и тот же маршрут живёт с любым query.

Аналогия: params — номер квартиры в адресе дома, query — записка на домофоне «кто звонил и зачем». Дом один и тот же, записка может быть любой.`,
        },
        {
          type: 'code',
          title: 'Один маршрут, два вида данных',
          language: 'js',
          code: `const routes = [
  { path: '/search', name: 'search', component: SearchView },
  { path: '/lesson/:id', name: 'lesson', component: LessonView },
]

// /lesson/42?tab=quiz
router.push({
  name: 'lesson',
  params: { id: 42 },
  query: { tab: 'quiz' },
})`,
          caption:
            'params подставляются в путь, query сериализуется после «?». Число 42 в адресе станет строкой.',
        },
        {
          type: 'text',
          title: 'useRoute и useRouter',
          body: `Внутри \`setup\` доступны две разные функции:
- \`useRoute()\` возвращает **реактивный объект текущего маршрута**: path, params, query, meta, fullPath. Его читают, но не меняют.
- \`useRouter()\` возвращает **экземпляр роутера** с методами навигации: push, replace, back, forward.

Обе работают через inject, поэтому вызывать их можно только в компоненте, который отрисован роутером или находится под ним. В шаблоне то же самое доступно как \`$route\` и \`$router\`.`,
        },
        {
          type: 'table',
          title: 'params или query',
          head: ['Критерий', 'params', 'query'],
          rows: [
            ['Где в URL', 'Сегменты пути: /lesson/42', 'После «?»: ?tab=quiz'],
            ['Влияет на маршрут', 'Да, участвует в сопоставлении', 'Нет, дополняет найденный маршрут'],
            ['Тип значения', 'Всегда строка или массив строк', 'Всегда строка, массив или undefined'],
            ['Типичное содержимое', 'id сущности, slug категории', 'Фильтры, вкладки, сортировка, страница'],
            ['Можно ли пропустить', 'Нет: без id маршрут не совпадёт', 'Да: страница работает и без query'],
            ['Пример', '/users/7', '/users?role=admin&page=2'],
          ],
        },
        {
          type: 'walkthrough',
          title: 'Разбор страницы урока по строкам',
          language: 'vue',
          code: `<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tab = computed(() => route.query.tab || 'all')
const lessonId = computed(() => route.params.id)

function openQuiz() {
  router.push({ name: 'lesson', params: { id: lessonId.value }, query: { tab: 'quiz' } })
}
</script>

<template>
  <h2>Урок {{ lessonId }}</h2>
  <p>Вкладка: {{ tab }}</p>
  <button @click="openQuiz">Квиз</button>
</template>`,
          steps: [
            {
              title: 'Импорты',
              lines: [1, 2, 3],
              body: '`computed` берём из vue, `useRoute` и `useRouter` — из vue-router. Это две разные роли: чтение маршрута и управление навигацией.',
            },
            {
              title: 'Два объекта',
              lines: [5, 6],
              body: '`route` — реактивный снимок текущего адреса, `router` — инструмент переходов. Не путай их: у route нет метода push, а у router нет params.',
            },
            {
              title: 'computed-обёртки',
              lines: [8, 9],
              body: '`route.query.tab` читается внутри computed, поэтому значение обновится само при смене query. Заодно нормализуем отсутствующую вкладку в строку all. `route.params.id` всегда строка.',
            },
            {
              title: 'Переход по имени',
              lines: [11, 12, 13],
              body: 'Именованный маршрут избавляет от склейки URL: если путь `/lesson/:id` поменяется, переход продолжит работать. `params` заполняют путь, `query` добавляют вкладку. Query при этом **заменяется целиком**: остальные ключи нужно переносить через `...route.query`.',
            },
            {
              title: 'Шаблон',
              lines: [17, 18, 19],
              body: 'В шаблоне computed разворачиваются автоматически: `{{ lessonId }}`, а не `lessonId.value`. Обработчик `@click` вызывает функцию, которая меняет адрес, а не данные напрямую.',
            },
          ],
        },
        {
          type: 'text',
          title: 'push, replace, именованные переходы и state',
          body: `\`router.push(to)\` добавляет запись в историю, \`router.replace(to)\` заменяет текущую. Replace уместен для редиректа, нормализации фильтра или переключения вкладки, когда кнопка «назад» не должна листать промежуточные состояния. Обе функции возвращают Promise: успешный переход разрешается, отменённый guard-ом или дублирующийся отклоняется — полезно ловить результат при отладке.

Переход принимает строку ('/lesson/42') или объект. Объект надёжнее: \`{ name: 'lesson', params: { id: 42 }, query: { tab: 'quiz' }, hash: '#comments' }\`. Роутер сам закодирует спецсимволы и сверит обязательные params с маршрутом.

Третий аргумент — опции. \`router.push(to, { state: { from: 'catalog' } })\` кладёт сериализуемые данные в \`history.state\`: они не видны в адресе, но доступны при возврате назад через \`window.history.state\`. Не храни там секреты и не полагайся на state как на единственный источник истины: после перезагрузки страницы он восстанавливается не полностью.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: watch за параметром маршрута',
          code: `import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

watch(
  () => route.params.id,
  (newId, oldId) => {
    console.log('загрузка урока', newId, 'вместо', oldId)
    loadLesson(newId)
  },
  { immediate: true }
)`,
          language: 'js',
          steps: [
            {
              title: 'Контекст компонента',
              lines: [1, 2, 4],
              variables: { route: 'объект текущего маршрута (реактивный)' },
              note: 'Код выполняется внутри setup компонента LessonView, поэтому useRoute() находит роутер через inject. Вне компонента эта функция выбросит ошибку.',
            },
            {
              title: 'Источник слежения',
              lines: [6, 7],
              variables: { source: '() => route.params.id' },
              note: 'Передан геттер, а не значение: watcher будет перечитывать его после каждого изменения реактивных зависимостей. Здесь отслеживается только params.id, но не query.',
            },
            {
              title: 'immediate: первый запуск',
              lines: [8, 9, 10, 12],
              variables: { newId: "'1'", oldId: 'undefined', loading: true },
              output: 'загрузка урока 1 вместо undefined',
              note: 'immediate заставляет колбэк выполниться сразу, не дожидаясь изменения. Старого значения ещё нет, поэтому oldId = undefined. loadLesson получает строку "1".',
            },
            {
              title: 'Переход /lesson/1 → /lesson/2',
              lines: [6, 7, 8, 9],
              variables: { newId: "'2'", oldId: "'1'", loading: true },
              output: 'загрузка урока 2 вместо 1',
              note: 'Роутер обновил params.id, watcher заметил изменение и загрузил новый урок. Компонент при этом остался тем же: onMounted второй раз не сработал бы.',
            },
            {
              title: 'Смена query ?tab=quiz',
              lines: [6, 7],
              variables: { 'route.params.id': "'2'", 'route.query.tab': "'quiz'", "watch сработал": false },
              note: 'Геттер вернул то же значение "2", поэтому колбэк не вызвался. Если вкладка тоже должна грузить данные, добавь её в источник: watch(() => [route.params.id, route.query.tab], ...).',
            },
            {
              title: 'Размонтирование',
              lines: [6],
              variables: { watcher: 'остановлен автоматически' },
              note: 'Внутри компонента watcher привязан к его области и останавливается при размонтировании. Незавершённый запрос сам не отменится: для этого нужен AbortController или onCleanup.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Снимок вместо реакции',
          body: `\`const { id } = route.params\` копирует строку в обычную переменную. При переходе на другой урок route обновится, а id останется старым. То же с query: \`const { tab } = route.query\`.

Читай \`route.params.id\` напрямую в шаблоне, оборачивай в computed или используй \`toRefs\`. И помни: компонент переиспользуется при смене params, поэтому загрузку данных вешают на watch с immediate, а не только на onMounted.`,
        },
        {
          type: 'text',
          title: 'Повторное использование компонента',
          body: `Когда меняется только params или query, а маршрут остаётся тем же компонентом, Vue Router **не пересоздаёт** экземпляр. Хуки onMounted и onUnmounted не срабатывают заново: это экономит работу и сохраняет локальное состояние (например, прокрутку формы).

Отсюда правило: данные, зависящие от адреса, загружай в watch с \`{ immediate: true }\` или в \`onBeforeRouteUpdate\`. Если нужно полностью пересоздать страницу при смене id, в \`<RouterView>\` передают \`:key="$route.fullPath"\` — но делать это стоит осознанно: состояние формы сбросится.

Watch с immediate покрывает и первый вход, и последующие изменения, поэтому один обработчик заменяет пару onMounted + watch.`,
        },
        {
          type: 'task',
          title: 'Найди ошибку реактивности',
          variant: 'find-bug',
          prompt: 'Почему при переходе на другой урок обработчик не загружает новые данные? Отметь строку с настоящей причиной.',
          code: `<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const { id } = route.params

watch(id, () => {
  loadLesson(id)
})
</script>`,
          language: 'vue',
          buggyLine: 6,
          explanation:
            'id — обычная строка, скопированная из params в момент создания компонента. У неё нет реактивной связи с route, поэтому watch(id) никогда не сработает при навигации. Нужно watch(() => route.params.id, (newId) => loadLesson(newId), { immediate: true }).',
        },
        {
          type: 'playground',
          title: 'Песочница: params, query и replace',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp } = Vue

const Home = { template: '<h2>Главная</h2><p>Выбери урок в меню.</p>' }

const Lesson = {
  setup() {
    const route = VueRouter.useRoute()
    const router = VueRouter.useRouter()

    function setTab(value) {
      router.replace({ query: { ...route.query, tab: value } })
    }

    return { setTab }
  },
  template: \`
    <h2>Урок {{ $route.params.id }}</h2>
    <p>Вкладка из URL: {{ $route.query.tab || 'all' }}</p>
    <button @click="setTab('theory')">Теория</button>
    <button @click="setTab('quiz')">Квиз</button>
  \`,
}

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/lesson/:id', component: Lesson },
  ],
})

createApp({
  template: \`
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/lesson/1">Урок 1</router-link>
      <router-link to="/lesson/2?tab=quiz">Урок 2 (квиз)</router-link>
    </nav>
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
}).use(router).mount('#app')`,
          note: 'В превью используется createMemoryHistory(): у iframe нет собственного адреса, поэтому текущий маршрут виден в .url. Переключай уроки и вкладки: setTab меняет только query через replace, а id живёт в params. Обрати внимание, что компонент Lesson не пересоздаётся при смене id.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Params описывают, **какой** маршрут открыт, query — **что** на нём показать.
- \`push\` добавляет запись истории, \`replace\` заменяет текущую.
- Переход объектом с \`name\` надёжнее склейки строки URL.
- \`route.params\` и \`route.query\` реактивны целиком, но их свойства нельзя деструктурировать без потери связи.
- При переходе между одинаковыми маршрутами компонент переиспользуется: \`onMounted\` не сработает второй раз, нужен \`watch\` или \`onBeforeRouteUpdate\`.`,
        },
      ],
      quiz: [
        {
          id: 'vue-router-params-query-q1',
          question: 'Что из перечисленного лучше хранить в query, а не в params?',
          options: [
            'Идентификатор открытого урока',
            'Вкладку и фильтр списка',
            'Slug категории товара',
            'Номер пользователя в пути',
          ],
          correct: 1,
          explanation:
            'Query дополняет страницу настройками вида и не участвует в сопоставлении маршрута. Id и slug определяют саму страницу и живут в params.',
        },
        {
          id: 'vue-router-params-query-q2',
          question: 'Чем router.replace отличается от router.push?',
          options: [
            'Заменяет текущую запись истории вместо добавления новой',
            'Не вызывает guards',
            'Работает только с query',
            'Перезагружает страницу',
          ],
          correct: 0,
          explanation:
            'Обе функции выполняют навигацию, но replace меняет текущую запись: кнопка «назад» не вернёт промежуточное состояние. Это удобно для вкладок и редиректов.',
        },
        {
          id: 'vue-router-params-query-q3',
          question:
            'Компонент открыт на /lesson/1, пользователь перешёл на /lesson/2. Почему onMounted не загрузил новый урок?',
          options: [
            'Компонент переиспользуется, onMounted вызывается один раз',
            'Vue Router запрещает параметры в пути',
            'onMounted работает только в Options API',
            'Маршрут не изменился',
          ],
          correct: 0,
          explanation:
            'Роутер видит тот же компонент и переиспользует экземпляр: onMounted не повторяется. Данные перезагружают через watch(() => route.params.id, ..., { immediate: true }) или onBeforeRouteUpdate.',
        },
      ],
      skills: ['vue-router-params-skill'],
      prerequisites: ['vue-router-basics'],
      xp: 70,
    },
    {
      id: 'vue-router-meta-lazy',
      moduleId: 'vue-router-module',
      territoryId: 'vue',
      title: 'Meta, lazy loading и архитектура маршрутов',
      summary:
        'Метаданные и их типизация, ленивая загрузка страниц, scrollBehavior, режимы истории, разделение маршрутов по файлам и layouts для крупного приложения.',
      duration: 34,
      goals: [
        'Описывать политику страницы в meta и типизировать её',
        'Подключать представления через динамический import()',
        'Настраивать scrollBehavior и понимать режимы истории',
        'Раскладывать маршруты по файлам и layout-маршрутам',
        'Связывать маршруты с Pinia, авторизацией и страницей 404',
      ],
      sections: [
        {
          type: 'text',
          title: 'meta: паспорт маршрута',
          body: `\`meta\` — свободный объект с данными о маршруте. Роутер не использует его для сопоставления, зато guards, компоненты и \`$route.meta\` читают оттуда политику страницы: нужен ли вход, какие роли допущены, какой заголовок показать, нужно ли предзагрузить данные.

Аналогия: на двери висит табличка. Сама дверь открывается ключом (path), а табличка объясняет, кому можно входить и что внутри (meta). Табличка не мешает открыть дверь, но охрана и посетители ориентируются именно на неё.

meta собирается по цепочке matched: ребёнок видит поля родителя и может переопределить их своими. Поэтому \`meta: { requiresAuth: true }\` на layout автоматически защищает все дочерние страницы.`,
        },
        {
          type: 'code',
          title: 'meta для доступа и заголовка',
          language: 'js',
          code: `const routes = [
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, roles: ['admin'], title: 'Админка' },
  },
]

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Developer RPG Academy'
})`,
          caption:
            'Политика доступа читается до перехода, заголовок документа обновляется после. Оба guard-а видят одно и то же meta.',
        },
        {
          type: 'text',
          title: 'Типизация meta',
          body: `Сам по себе meta имеет тип \`Record<string | number | symbol, unknown>\`: TypeScript не знает, какие поля ты туда положил, и не подскажет опечатку. Vue Router позволяет расширить интерфейс \`RouteMeta\` через declaration merging (объединение объявлений) — дополнение существующего интерфейса в другом файле.

После этого \`to.meta.requiresAuth\` получает тип \`boolean | undefined\`, а опечатка \`requiresAth\` станет ошибкой компиляции. Поля делают необязательными: не у каждого маршрута есть заголовок или роли.`,
        },
        {
          type: 'code',
          title: 'Расширение RouteMeta',
          language: 'ts',
          code: `// router/types.ts
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    roles?: Array<'admin' | 'teacher' | 'student'>
    title?: string
  }
}`,
          caption:
            'Файл должен быть модулем (хотя бы один import/export), иначе declare module не сработает как надо.',
        },
        {
          type: 'text',
          title: 'Ленивая загрузка',
          body: `**Ленивая загрузка** (lazy loading) — приём, при котором код страницы скачивается не сразу, а при первом переходе. Вместо статического \`import LessonView from './LessonView.vue'\` пишут \`component: () => import('./LessonView.vue')\`.

Сборщик вырезает LessonView и её зависимости в отдельный **чанк** (chunk, кусочек бандла) и подгружает его по требованию. Начальный бандл меньше, первая страница открывается быстрее, а редкие админские экраны не грузятся у обычного пользователя вовсе. После первой загрузки браузер кеширует чанк, и повторные переходы мгновенны.

Vue Router дожидается загрузки компонента до подтверждения навигации: пользователь не увидит полусобранную страницу. Если загрузка упала (например, пропала сеть), ошибку ловят в \`router.onError\` и показывают сообщение.`,
        },
        {
          type: 'compare',
          title: 'Статический и динамический import',
          language: 'js',
          left: {
            title: 'Статический',
            body: 'Код страницы попадает в основной бандл и грузится всегда, даже если страницу никто не откроет. Подходит для layout и главной страницы.',
            code: `import LessonView from '../views/LessonView.vue'

const routes = [
  { path: '/lesson/:id', component: LessonView },
]`,
          },
          right: {
            title: 'Динамический',
            body: 'Сборщик создаёт отдельный чанк. Плата — небольшая задержка при первом переходе, зато старт приложения легче.',
            code: `const routes = [
  { path: '/lesson/:id', component: () => import('../views/LessonView.vue') },
]`,
          },
        },
        {
          type: 'walkthrough',
          title: 'Разбор конфигурации крупного роутера',
          language: 'js',
          code: `import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'

const routes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: '', name: 'home', component: () => import('../views/HomeView.vue') },
      { path: 'lessons/:id', name: 'lesson', component: () => import('../views/LessonView.vue'), meta: { title: 'Урок' } },
    ],
  },
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'admin', component: () => import('../views/AdminView.vue') },
    ],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})`,
          steps: [
            {
              title: 'Импорты и каркас',
              lines: [1, 2],
              body: 'Из истории сразу берём `createWebHistory` для чистых URL. `AppLayout` импортирован статически: он нужен почти на каждом экране, поэтому класть его в отдельный чанк бессмысленно.',
            },
            {
              title: 'Корневой layout',
              lines: [4, 5, 6, 7, 8],
              body: 'Родительский маршрут с path "/" и компонентом AppLayout показывает общий каркас. Всё, что внутри `children`, рендерится во второй RouterView, который лежит в AppLayout.',
            },
            {
              title: 'Главная как ребёнок',
              lines: [9],
              body: 'Пустой path "" совпадает с адресом родителя: для "/" откроется HomeView. Компонент грузится лениво: главная тоже отдельный чанк, что разумно, если приложение стартует не с неё.',
            },
            {
              title: 'Урок с meta',
              lines: [10],
              body: 'Путь ребёнка относительный: "lessons/:id" склеится с "/" в "/lessons/:id". В meta указан title, который прочитает afterEach. Динамический import даёт отдельный чанк для тяжёлой страницы.',
            },
            {
              title: 'Защищённая ветка',
              lines: [13, 14, 15, 16, 17, 18, 19, 20],
              body: 'У админки свой layout, загружаемый лениво, и meta.requiresAuth на родителе: guard проверит её и для всех детей. Это пример декларативной политики: защита описана рядом с маршрутами, а не размазана по компонентам.',
            },
            {
              title: 'Ловушка 404',
              lines: [21],
              body: 'Catch-all стоит последним. Он совпадает с любым путём, который не подошёл предыдущим маршрутам, и тоже грузится лениво.',
            },
            {
              title: 'Сборка и прокрутка',
              lines: [24, 25, 26, 27, 28, 29, 30],
              body: '`createRouter` получает историю, маршруты и `scrollBehavior`. При возврате назад браузер передаёт `savedPosition`, и мы возвращаем читателя туда, где он был; при новом переходе прокручиваем наверх.',
            },
          ],
        },
        {
          type: 'text',
          title: 'scrollBehavior и режимы истории',
          body: `\`scrollBehavior(to, from, savedPosition)\` вызывается после успешного перехода и решает, куда прокрутить окно:
- \`{ top: 0 }\` при обычном переходе на новую страницу;
- \`savedPosition\` при «назад/вперёд»: браузер помнит позицию;
- \`{ el: to.hash, behavior: 'smooth' }\` для якоря #section.

Типичная реализация: \`return savedPosition || { top: 0 }\`. Если всегда возвращать \`{ top: 0 }\`, кнопка «назад» потеряет смысл: читатель не попадёт туда, откуда ушёл.

Режим истории определяет вид адреса и требования к серверу:
- \`createWebHistory()\` → /lesson/2. Красиво, но сервер обязан отдавать index.html на любой путь, иначе прямой заход вернёт 404.
- \`createWebHashHistory()\` → /#/lesson/2. Всё после решётки не уходит на сервер, настройка не нужна; минус — менее приятный адрес и индексация.
- \`createMemoryHistory()\` → история в памяти без адресной строки. Для тестов, SSR и песочниц.

Ограничение песочницы: превью живёт в iframe с opaque origin, где History API запрещён и \`createWebHistory()\` / \`createWebHashHistory()\` падают с SecurityError. Поэтому во всех исполняемых примерах модуля используется \`createMemoryHistory()\`, а адрес показывается на странице через \`$route.fullPath\`.`,
        },
        {
          type: 'steps',
          title: 'Как разложить крупное приложение',
          items: [
            {
              title: 'src/router/index.ts',
              body: 'Собирает роутер: история, объединённые таблицы маршрутов, guards, scrollBehavior и обработка ошибок загрузки.',
            },
            {
              title: 'src/router/routes/public.ts и protected.ts',
              body: 'Разделение по доступу. Публичные экраны не читают auth-store, защищённые явно помечены meta.',
            },
            {
              title: 'src/layouts',
              body: 'DefaultLayout, AdminLayout, AuthLayout: каркасы с RouterView, навигацией и общим оформлением.',
            },
            {
              title: 'src/router/guards.ts',
              body: 'Одна политика авторизации и ролей вместо проверок в каждом компоненте. Читает meta и stores.',
            },
            {
              title: 'src/views по фичам',
              body: 'lessons/, admin/, auth/: страницы сгруппированы по смыслу, а ленивые import() держат начальный бандл маленьким.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Сопоставь настройку и эффект',
          variant: 'match',
          prompt: 'Свяжи элемент конфигурации маршрутов с тем, что он делает.',
          pairs: [
            { left: 'meta.requiresAuth', right: 'Guard не пускает на страницу без входа' },
            { left: 'meta.title', right: 'Заголовок вкладки, который выставляет afterEach' },
            { left: 'component: () => import(...)', right: 'Отдельный чанк, загружаемый при первом переходе' },
            { left: 'scrollBehavior', right: 'Позиция прокрутки после навигации' },
            { left: 'pathMatch(.*)*', right: 'Страница 404 для неизвестных адресов' },
          ],
          explanation:
            'meta описывает политику страницы, динамический import отвечает за доставку кода, scrollBehavior за прокрутку, а catch-all замыкает таблицу маршрутов и ловит всё неизвестное.',
        },
        {
          type: 'playground',
          title: 'Песочница: meta, layout и 404',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp } = Vue

const AppLayout = {
  template: \`
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/admin">Админка</router-link>
      <router-link to="/missing">Неизвестный адрес</router-link>
    </nav>
    <main><router-view /></main>
  \`,
}

const Home = { template: '<h2>Главная</h2>' }
const Admin = { template: '<h2>Админка</h2><p>meta.requiresAuth: {{ $route.meta.requiresAuth }}</p>' }
const NotFound = { template: '<h2>404</h2><p>Путь: {{ $route.fullPath }}</p>' }

// имитация ленивой загрузки: компонент приходит из Promise
const lazy = (component) => () => Promise.resolve(component)

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      component: AppLayout,
      children: [
        { path: '', component: lazy(Home), meta: { title: 'Главная' } },
        { path: 'admin', component: lazy(Admin), meta: { requiresAuth: true, title: 'Админка' } },
      ],
    },
    { path: '/:pathMatch(.*)*', component: NotFound },
  ],
})

createApp({
  template: \`
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <p class="meta">meta.title: {{ $route.meta.title || '—' }}</p>
    <router-view />
  \`,
}).use(router).mount('#app')`,
          note: 'История в памяти: current address выводится в .url. Кликай ссылки: layout остаётся, меняется только внутренний router-view; meta.title обновляется; неизвестный адрес попадает в catch-all и показывает 404. В реальном приложении здесь была бы createWebHistory(), а страницы грузились бы настоящими чанками.',
        },
      ],
      quiz: [
        {
          id: 'vue-router-meta-lazy-q1',
          question: 'Для чего нужен meta у маршрута?',
          options: [
            'Для декларативных данных о странице: доступ, роли, заголовок',
            'Для сопоставления URL с компонентом',
            'Для стилизации RouterLink',
            'Для замены params',
          ],
          correct: 0,
          explanation:
            'meta не участвует в сопоставлении. Её читают guards, компоненты и afterEach, чтобы узнать политику страницы.',
        },
        {
          id: 'vue-router-meta-lazy-q2',
          question: 'Что даёт component: () => import("./LessonView.vue")?',
          options: [
            'Ленивую загрузку: отдельный чанк скачивается при первом переходе',
            'Автоматический серверный рендеринг',
            'Гарантию, что компонент загрузится мгновенно',
            'Ничего, это устаревший синтаксис',
          ],
          correct: 0,
          explanation:
            'Динамический import создаёт отдельный чанк, поэтому начальный бандл меньше, а страница грузится по требованию и кешируется браузером.',
        },
        {
          id: 'vue-router-meta-lazy-q3',
          question: 'Что вернуть из scrollBehavior, чтобы восстановить позицию при кнопке «назад»?',
          options: ['savedPosition', 'Всегда { top: 0 }', 'Ничего: история не хранит позицию', 'to.hash'],
          correct: 0,
          explanation:
            'Браузер передаёт сохранённую позицию в savedPosition. Типичная реализация: return savedPosition || { top: 0 }.',
        },
        {
          id: 'vue-router-meta-lazy-q4',
          question: 'Почему catch-all маршрут объявляют последним?',
          options: [
            'Он совпадает с любым путём и перехватит всё, что объявлено после него',
            'Vue Router сортирует маршруты по алфавиту',
            'Иначе он вызовет бесконечный цикл',
            'Это требуется только для ленивой загрузки',
          ],
          correct: 0,
          explanation:
            'Сопоставление идёт по порядку объявления, а pathMatch(.*)* подходит почти под любой URL. Всё, что стоит после него, станет недостижимым.',
        },
      ],
      skills: ['vue-router-meta-skill', 'vue-router-arch-skill'],
      prerequisites: ['vue-router-basics', 'vue-router-nested'],
      xp: 80,
    },
    {
      id: 'vue-pinia-basics',
      moduleId: 'vue-mod-state',
      territoryId: 'vue',
      title: 'Pinia: основы',
      summary:
        'Зачем нужно глобальное состояние, как создать Pinia и store через defineStore, чем setup-store отличается от options-store и как читать store в компоненте.',
      duration: 30,
      goals: [
        'Понять, когда состояние должно жить вне компонента',
        'Создать Pinia и подключить её к приложению',
        'Описать store в options- и setup-стиле',
        'Читать state и getters через storeToRefs',
        'Пользоваться devtools и не терять реактивность',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем глобальное состояние',
          body: `Локальное состояние (local state) живёт в конкретном компоненте: \`const isOpen = ref(false)\`. Это правильно, пока данные нужны одному месту. Но пользователь, корзина или тема нужны шапке, странице, модалке и боковому меню одновременно.

Прокидывать их через props сверху вниз на каждом уровне называют **prop drilling**: промежуточные компоненты вынуждены принимать и передавать данные, которыми сами не пользуются. Один забытый \`v-bind\` — и часть интерфейса не обновится.

**Глобальное хранилище** (store) решает это: состояние лежит в одном месте, любой компонент подключается к нему напрямую. Pinia — официальная библиотека хранилищ для Vue 3.

Аналогия: школьный склад. Учитель не носит парты из класса в класс (props), а идёт на склад (store) и берёт нужное. Склад один, учёт общий, а порядок задают правила выдачи (actions).`,
        },
        {
          type: 'compare',
          title: 'Локальное состояние или store',
          left: {
            title: 'Локальное состояние',
            body: 'Живёт в компоненте и исчезает вместе с ним. Идеально для UI-мелочей: открыт ли диалог, текст в поле, выбранная вкладка.',
            code: `const isOpen = ref(false)`,
          },
          right: {
            title: 'Pinia store',
            body: 'Живёт на уровне приложения и доступен многим страницам: пользователь, корзина, кеш, настройки. Переживает переключение компонентов.',
            code: `const user = useUserStore()`,
          },
        },
        {
          type: 'text',
          title: 'createPinia и подключение',
          body: `Pinia создаётся один раз на приложение функцией \`createPinia()\` и устанавливается через \`app.use(pinia)\` **до** первого использования store. Внутри Pinia держит активный экземпляр, к которому подключаются все \`useXStore()\`.

В тестах и SSR создают отдельный Pinia на каждый прогон: так состояние не протекает между запросами и тестами.`,
        },
        {
          type: 'code',
          title: 'main.js',
          language: 'js',
          code: `import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')`,
          caption: 'Порядок важен: use(createPinia()) выполняется до mount и до первого useXStore().',
        },
        {
          type: 'text',
          title: 'defineStore: options-стиль',
          body: `\`defineStore(id, options)\` создаёт **фабрику** store. Ещё ничего не создано: экземпляр появится при первом вызове \`useXStore()\`. В options-стиле store описывают как компонент:
- \`state\` — функция, возвращающая начальные данные (функция нужна, чтобы у каждого экземпляра был свой объект);
- \`getters\` — производные значения, как computed;
- \`actions\` — методы, которые меняют state; внутри них \`this\` указывает на store.`,
        },
        {
          type: 'code',
          title: 'Options-store счётчика',
          language: 'js',
          code: `import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  getters: {
    double: (state) => state.count * 2,
  },
  actions: {
    increment() {
      this.count += 1
    },
  },
})`,
          caption: 'id counter уникален и виден в devtools. state возвращается из функции, а action меняет this.count.',
        },
        {
          type: 'text',
          title: 'setup-store: тот же store, но в Composition API',
          body: `Второй способ описания — передать в \`defineStore\` функцию, как в \`setup\`. Внутри создают ref, computed и обычные функции, а в конце возвращают то, что станет публичным API store.

- \`ref\` → state;
- \`computed\` → getters;
- \`function\` → actions.

Внутри функции нет ограничений options-стиля, зато нужно явно решать, что возвращать. Это удобно, когда логика store переплетается с другими composables. Выбор стиля — вкус команды: оба дают одинаковый store снаружи.`,
        },
        {
          type: 'code',
          title: 'Setup-store счётчика',
          language: 'js',
          code: `import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)

  function increment() {
    count.value += 1
  }

  return { count, double, increment }
})`,
          caption: 'Снаружи store выглядит так же: counter.count, counter.double, counter.increment().',
        },
        {
          type: 'walkthrough',
          title: 'Разбор компонента, который читает store',
          language: 'vue',
          code: `<script setup>
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
const { count, double } = storeToRefs(counter)

function onClick() {
  counter.increment()
}
</script>

<template>
  <button @click="onClick">{{ count }} × 2 = {{ double }}</button>
</template>`,
          steps: [
            {
              title: 'Импорты',
              lines: [1, 2, 3],
              body: '`storeToRefs` берём из pinia, фабрику store — из нашего модуля. Файл store обычно лежит в src/stores.',
            },
            {
              title: 'Экземпляр store',
              lines: [5],
              body: 'Первый вызов `useCounterStore()` создаёт store (или возвращает уже созданный). Внутри компонента setup это безопасно: Pinia уже установлена через app.use.',
            },
            {
              title: 'storeToRefs',
              lines: [6],
              body: '`storeToRefs` возвращает refs для state и getters. Деструктуризация сохраняет реактивность: `count` и `double` продолжают следить за store. Actions сюда не попадают — это обычные функции.',
            },
            {
              title: 'Действие',
              lines: [8, 9, 10],
              body: 'Action вызывается через сам store: `counter.increment()`. Если попытаться деструктурировать `const { increment } = counter`, это тоже сработает, потому что функции не нужно оборачивать в ref.',
            },
            {
              title: 'Шаблон',
              lines: [14],
              body: 'В шаблоне refs разворачиваются автоматически: `{{ count }}`, а не `{{ count.value }}`. После клика action меняет state, getter double пересчитывается, кнопка обновляется.',
            },
          ],
        },
        {
          type: 'trace',
          title: 'Трассировка: first useCounterStore()',
          language: 'js',
          code: `import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)

  function increment() {
    count.value += 1
  }

  return { count, double, increment }
})

const counter = useCounterStore()
console.log(counter.double)
counter.increment()
console.log(counter.double)`,
          steps: [
            {
              title: 'Фабрика объявлена',
              lines: [1, 2, 4],
              variables: { useCounterStore: 'фабрика store (экземпляра ещё нет)' },
              note: 'defineStore регистрирует store под id counter, но не создаёт состояние. Внутренняя функция выполнится только при первом вызове.',
            },
            {
              title: 'Первый вызов',
              lines: [15],
              variables: { counter: 'store', 'counter.count': 0, 'counter.double': 'computed (не вычислен)' },
              note: 'Pinia выполняет setup-функцию один раз: count = 0, double создан лениво. Store стал реактивным объектом, поля которого видны всем компонентам.',
            },
            {
              title: 'Чтение getter',
              lines: [16],
              variables: { 'counter.double': 0 },
              output: '0',
              note: 'computed выполняет геттер, читает count и подписывается на него. Результат 0 кешируется.',
            },
            {
              title: 'Action',
              lines: [17, 8, 9, 10],
              variables: { 'counter.count': 1, 'counter.double': '0 (кеш устарел)' },
              note: 'Action меняет count через ref. Подписчики уведомлены, computed помечен грязным, но пересчёта пока нет.',
            },
            {
              title: 'Повторное чтение',
              lines: [18],
              variables: { 'counter.double': 2 },
              output: '2',
              note: 'Кеш устарел, поэтому геттер пересчитывается: 1 * 2 = 2. В шаблоне этот пересчёт случился бы при перерисовке.',
            },
            {
              title: 'Что вернулось',
              lines: [5, 6, 12],
              variables: { store: '{ count, double, increment }' },
              note: 'Из setup-store вернулись ref, computed и функция. Pinia превратила их в поля store и сделала объект реактивным. Снаружи count читается как counter.count, без .value.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что выведет console.log после такого кода?',
          code: `const counter = useCounterStore()

let { count } = counter
count += 1

console.log(counter.count)`,
          language: 'js',
          options: ['0', '1', 'undefined', 'Ошибка: store нельзя деструктурировать'],
          correct: 0,
          explanation:
            'count — обычное число, скопированное из store. Строка count += 1 увеличивает копию, а counter.count остаётся 0. Реактивность сохраняет storeToRefs(counter): const { count } = storeToRefs(counter), и тогда писать нужно count.value += 1.',
        },
        {
          type: 'tip',
          title: 'Devtools и что запомнить',
          body: `Pinia видна в Vue Devtools: видно state каждого store, историю actions и их аргументы, время выполнения. Это главный инструмент отладки: сначала смотри, изменился ли state, потом уже подозревай шаблон.

- Store создаётся через \`defineStore\` и появляется при первом \`useXStore()\`.
- \`createPinia()\` подключается до первого обращения к store.
- state — ref/reactive, getters — computed, actions — функции.
- Для state и getters бери \`storeToRefs\`, actions можно деструктурировать.
- Глобальное состояние оправдано, когда данные переживают страницу и нужны многим.`,
        },
      ],
      quiz: [
        {
          id: 'vue-pinia-basics-q1',
          question: 'Что произойдёт при первом вызове useCounterStore()?',
          options: [
            'Будет создан экземпляр store и выполнена его setup-функция',
            'Только зарегистрируется маршрут',
            'Vue перезагрузит приложение',
            'State вернётся как обычный объект без реактивности',
          ],
          correct: 0,
          explanation:
            'defineStore создаёт фабрику. Экземпляр и его состояние появляются при первом вызове use-функции, дальше возвращается тот же store.',
        },
        {
          id: 'vue-pinia-basics-q2',
          question: 'Зачем нужен storeToRefs(store)?',
          options: [
            'Он возвращает refs для state и getters, чтобы деструктуризация не потеряла реактивность',
            'Он удаляет store из памяти',
            'Он превращает actions в computed',
            'Он сохраняет store в localStorage',
          ],
          correct: 0,
          explanation:
            'Деструктуризация обычного объекта копирует значения. storeToRefs оборачивает state и getters в refs, сохраняя связь с store. Actions остаются обычными функциями.',
        },
        {
          id: 'vue-pinia-basics-q3',
          question: 'Что произойдёт, если вызвать useUserStore() на верхнем уровне модуля до app.use(pinia)?',
          options: [
            'Pinia выбросит ошибку: нет активного экземпляра',
            'Store создастся автоматически',
            'Вернётся пустой объект',
            'Vue подождёт до установки Pinia',
          ],
          correct: 0,
          explanation:
            'useUserStore() ищет активную Pinia через inject или глобальный setActivePinia. До app.use(pinia) её нет, поэтому вызов падает. Внутри setup, guard или action к этому моменту Pinia уже установлена.',
        },
      ],
      skills: ['vue-pinia-basics-skill'],
      prerequisites: ['vue-ref-reactive', 'vue-computed-watch'],
      xp: 70,
    },
    {
      id: 'vue-pinia-architecture',
      moduleId: 'vue-mod-state',
      territoryId: 'vue',
      title: 'Pinia: архитектура',
      summary:
        'Домены store, композиция, storeToRefs, плагины, сохранение состояния, связка с guards и роутером, тестирование и границы применимости.',
      duration: 34,
      goals: [
        'Делить глобальное состояние на домены, а не один мега-store',
        'Строить store из других stores без циклических зависимостей',
        'Подключать плагины и persistent-состояние осознанно',
        'Связывать auth-store с router guard и восстановлением сессии',
        'Тестировать store в изоляции и понимать, когда Pinia не нужна',
      ],
      sections: [
        {
          type: 'text',
          title: 'От одного мега-store к доменам',
          body: `Соблазн новичка — сделать \`useAppStore\` со всем приложением внутри. Через месяц там сотни полей, любой компонент может поменять что угодно, а тест одного сценария требует собрать полмира.

Хорошая архитектура делит состояние по **доменам** (области ответственности), как в предметной модели: \`auth\`, \`cart\`, \`notifications\`, \`ui\`. Домен отвечает на один вопрос приложения и прячет детали за actions. Компонент не пишет в \`cart.items\` напрямую, а зовёт \`cart.add(product)\`: так правила остаются в одном месте.

Аналогия: больница с отделениями. Хирургия не хранит карточки бухгалтерии, а регистратура не проводит операции. Каждое отделение знает своё дело и общается через понятные процедуры.`,
        },
        {
          type: 'code',
          title: 'Структура stores',
          language: 'text',
          code: `src/stores/
  auth.ts          // user, ready, login, logout, restore
  cart.ts          // items, total, add, remove
  notifications.ts // очередь тостов, push, dismiss
  ui.ts            // тема, размер sidebar, модалки
  index.ts         // общий экспорт фабрик`,
          caption: 'Домен — файл. Фабрики экспортируются по имени useXStore.',
        },
        {
          type: 'text',
          title: 'Store может использовать другой store',
          body: `Store не обязан быть изолированным: setup-store может вызвать \`useAuthStore()\` и построить на его данных геттер. Это обычная композиция функции с функцией.

Правило порядка: вызывай другой store **внутри** setup-функции, action или getter, а не на верхнем уровне модуля до установки Pinia. Внутри setup-функции Pinia уже активна, потому что кто-то вызвал \`useCartStore()\`.`,
        },
        {
          type: 'code',
          title: 'Композиция cart и auth',
          language: 'js',
          code: `// stores/cart.js
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

export const useCartStore = defineStore('cart', () => {
  const auth = useAuthStore()
  const items = ref([])

  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.price, 0)
  )
  const canCheckout = computed(() => auth.isLoggedIn && items.value.length > 0)

  function add(product) {
    items.value.push(product)
  }

  return { items, total, canCheckout, add }
})`,
          caption: 'auth вызывается при создании cart-store, поэтому cart должен создаваться после установки Pinia.',
        },
        {
          type: 'warning',
          title: 'Циклы и порядок инициализации',
          body: `- \`useStore()\` на верхнем уровне модуля до \`app.use(pinia)\` бросает ошибку: активного экземпляра ещё нет.
- Циклический импорт: cart импортирует auth, а auth импортирует cart. Один из модулей получит undefined, и вызов упадёт. Разрывай цикл: вынеси общий домен в третий store или вызывай второй store лениво внутри action.
- Не храни в store DOM-элементы, экземпляры роутера и несериализуемые объекты: их сложно восстанавливать и отлаживать.
- Не дублируй одно состояние в двух stores: источник истины должен быть один.`,
        },
        {
          type: 'text',
          title: 'storeToRefs: что именно возвращается',
          body: `\`storeToRefs(store)\` возвращает объект refs **только для state и getters**. Actions остаются обычными функциями: их можно деструктурировать без потери реактивности.

\`\`\`js
const cart = useCartStore()
const { items, total } = storeToRefs(cart)
const { add } = cart
\`\`\`

Если деструктурировать сам store (\`const { total } = cart\`), получится снимок числа: при изменении корзины шаблон не обновится. Это самая частая ошибка после перехода с обычных объектов на store.`,
        },
        {
          type: 'text',
          title: 'Плагины и сохранение состояния',
          body: `**Плагин** Pinia получает контекст \`{ pinia, app, store, options }\` и может добавить поле в каждый store, подписаться на изменения или подключить persistence. Плагины подключаются один раз в main: \`pinia.use(myPlugin)\`.

**Persistence** (сохранение между перезагрузками) нужна корзине, теме, черновикам. Официальный пакет \`pinia-plugin-persistedstate\` сохраняет store в localStorage и восстанавливает при старте. Своя реализация: \`watch(() => store.$state, save, { deep: true })\` плюс восстановление через \`store.$patch(...)\` до первого рендера.

Что не сохранять: токены в localStorage (XSS), загрузочные флаги, устаревшие серверные данные, огромные кеши без срока жизни. Persistence должна иметь план инвалидации: версия схемы, TTL или явная очистка при выходе.`,
        },
        {
          type: 'code',
          title: 'Плагин persistence',
          language: 'js',
          code: `// main.js
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

// stores/cart.js
export const useCartStore = defineStore('cart', {
  state: () => ({ items: [] }),
  persist: true,
})`,
          caption: 'persist: true сохраняет state целиком. Для выборочных полей используют persist: { pick: [...] } или отдельные ключи.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор guard-а с auth-store',
          language: 'ts',
          code: `import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { routes } from './routes'

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (!auth.ready) {
    await auth.restore()
  }

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})`,
          steps: [
            {
              title: 'Импорты',
              lines: [1, 2, 3],
              body: 'Роутер, auth-store и таблица маршрутов. Store импортируется как фабрика: экземпляр создаётся только внутри guard-а, когда Pinia уже установлена.',
            },
            {
              title: 'Создание роутера',
              lines: [5, 6, 7, 8],
              body: 'История и маршруты. Здесь нет проверок доступа: они централизованы в guard-е, чтобы политика не расползалась по компонентам.',
            },
            {
              title: 'Guard и store',
              lines: [10, 11],
              body: '`beforeEach` асинхронный: внутри можно ждать восстановление сессии. `useAuthStore()` вызывается при каждом переходе, но возвращает один и тот же store.',
            },
            {
              title: 'Восстановление сессии один раз',
              lines: [13, 14, 15],
              body: 'Если сессия ещё не проверена, `restore()` читает пользователя по токену. Без этого guard принял бы вошедшего за гостя сразу после перезагрузки страницы и зря отправил на логин.',
            },
            {
              title: 'Редирект с возвратом',
              lines: [17, 18, 19],
              body: 'Если маршрут защищён, а пользователя нет, возвращаем объект перехода на логин и запоминаем полный путь в query. После входа форма вернёт пользователя туда, куда он шёл. Guard должен пропустить сам /login, иначе получится бесконечный цикл.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Тесты store и границы применимости',
          body: `Store тестируется как обычный модуль. В \`beforeEach\` вызывают \`setActivePinia(createPinia())\` — свежий экземпляр на каждый тест, иначе тесты поделятся состоянием и порядок их выполнения начнёт влиять на результат. Дальше проверяют state, getters и actions: после \`cart.add(...)\` ожидаем \`cart.total\` и длину корзины.

**Когда Pinia не нужна:**
- состояние нужно одному компоненту → обычный ref внутри;
- состояние должно жить в адресе и переживать перезагрузку → router query;
- нужна только логика без общего состояния → composable;
- серверные данные с кешем → специализированная библиотека или свой useFetch.

Store оправдан, когда данные живут дольше страницы и нужны нескольким несвязанным местам: пользователь, корзина, уведомления, настройки интерфейса. Если это не так, глобальное состояние только добавляет связности.`,
        },
        {
          type: 'code',
          title: 'Тест store в Vitest',
          language: 'ts',
          code: `import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '@/stores/cart'

describe('cart store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('добавляет товар и считает сумму', () => {
    const cart = useCartStore()
    cart.add({ id: 1, title: 'Vue', price: 500 })

    expect(cart.items).toHaveLength(1)
    expect(cart.total).toBe(500)
  })
})`,
          caption:
            'Свежая Pinia в beforeEach изолирует тесты. Проверяем поведение через публичный API store, а не через внутренние refs.',
        },
        {
          type: 'task',
          title: 'Сопоставь инструмент и задачу',
          variant: 'match',
          prompt: 'Что чем решается в архитектуре состояния?',
          pairs: [
            { left: 'storeToRefs', right: 'Реактивные state и getters при деструктуризации' },
            { left: 'pinia.use(plugin)', right: 'Общая логика для всех stores' },
            { left: 'persist: true', right: 'Сохранить состояние между перезагрузками' },
            { left: 'router.beforeEach + useAuthStore()', right: 'Проверить вход до открытия маршрута' },
            { left: 'setActivePinia(createPinia())', right: 'Изолированный store в каждом тесте' },
          ],
          explanation:
            'storeToRefs сохраняет реактивность, плагины расширяют все stores сразу, persistence переживает перезагрузку, guard читает auth-store до перехода, а setActivePinia даёт тестам чистый экземпляр.',
        },
      ],
      quiz: [
        {
          id: 'vue-pinia-architecture-q1',
          question: 'Где безопасно вызывать useAuthStore()?',
          options: [
            'Внутри setup компонента, action или guard после app.use(pinia)',
            'На верхнем уровне модуля до установки Pinia',
            'В CSS-файле',
            'Только в options-стиле store',
          ],
          correct: 0,
          explanation:
            'К моменту этих вызовов Pinia уже активна. На верхнем уровне модуля до app.use(pinia) активного экземпляра нет, и вызов бросит ошибку.',
        },
        {
          id: 'vue-pinia-architecture-q2',
          question: 'Что возвращает storeToRefs(store)?',
          options: [
            'Refs для state и getters, без actions',
            'Все поля, включая actions, в виде refs',
            'Копию состояния на момент вызова',
            'Promise с состоянием',
          ],
          correct: 0,
          explanation:
            'Actions остаются обычными функциями и не нуждаются в ref-обёртке. Для state и getters деструктуризация без storeToRefs потеряла бы реактивность.',
        },
        {
          id: 'vue-pinia-architecture-q3',
          question: 'Когда Pinia действительно нужна?',
          options: [
            'Когда данные живут дольше страницы и нужны нескольким несвязанным компонентам',
            'Всегда: это обязательная часть Vue',
            'Только для хранения одного boolean',
            'Только когда есть сервер',
          ],
          correct: 0,
          explanation:
            'Для локального UI-состояния хватает ref, для состояния в адресе — router query, для логики — composable. Store оправдан общим долгоживущим состоянием.',
        },
        {
          id: 'vue-pinia-architecture-q4',
          question: 'Что произойдёт при циклическом импорте двух stores?',
          options: [
            'Один из модулей получит undefined при инициализации, и вызов упадёт',
            'Pinia автоматически разорвёт цикл',
            'Оба store создадутся дважды',
            'Ничего, циклы в ES-модулях запрещены',
          ],
          correct: 0,
          explanation:
            'ES-модули поддерживают циклы, но один из импортов на момент выполнения окажется недоделанным. Разрывай цикл общим доменом или ленивым вызовом внутри action.',
        },
      ],
      skills: ['vue-pinia-architecture-skill'],
      prerequisites: ['vue-pinia-basics', 'vue-router-basics'],
      xp: 80,
    },
    {
      id: 'vue-typescript-basics',
      moduleId: 'vue-mod-app',
      territoryId: 'vue',
      title: 'TypeScript в Vue: основы',
      summary:
        'Зачем типы, примитивы и вывод, интерфейсы и union, generics кратко, типизированные props через defineProps<T> и ref.',
      duration: 30,
      goals: [
        'Понять, какую ошибку ловит TypeScript и когда',
        'Описывать формы данных через interface и type',
        'Использовать union и сужение типов',
        'Типизировать props, ref и computed',
        'Читать сообщения об ошибках типов',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем типы в JavaScript-проекте',
          body: `JavaScript динамический: тип значения известен только во время выполнения. \`user.nmae\` не упадёт при загрузке файла — оно вернёт undefined и сломает страницу позже, в другом месте.

**TypeScript** добавляет слой статических типов: проверка происходит до запуска, в редакторе и на сборке. Тип — это контракт: «здесь всегда объект с полем id: number». Компилятор проверяет, что код контракт соблюдает, и показывает ошибку рядом со строкой.

Аналогия: чертёж и постройка. TypeScript — инженер, который читает чертёж и говорит «эта балка не встанет в паз» ещё до того, как рабочие приехали на объект. JavaScript в браузере — сама постройка: там проверка уже физическая.

Важно: типы **стираются** при компиляции. В браузере остаётся обычный JavaScript без interface и generic. Поэтому TypeScript не защищает от вредоносных данных с сервера: для этого нужны проверки в рантайме.`,
        },
        {
          type: 'code',
          title: 'Примитивы и вывод типов',
          language: 'ts',
          code: `const title = 'Vue'        // string
const count = 0            // number
const isReady = false      // boolean
const tags = ['ref']       // string[]

function greet(name: string): string {
  return 'Привет, ' + name
}`,
          caption:
            'Вывод типов (inference): TypeScript сам вычисляет тип из значения. Аннотации нужны там, где вывода мало.',
        },
        {
          type: 'text',
          title: 'interface, type и union',
          body: `\`interface\` описывает форму объекта: набор полей и их типов. \`type\` даёт имя любому типу, в том числе объединению. Оба часто взаимозаменяемы; интерфейс удобно расширять, type — собирать литералы и union.

\`?\` после поля делает его необязательным: тип становится \`string | undefined\`. **Union** перечисляет допустимые варианты через \`|\`: \`'idle' | 'loading' | 'error'\`. Внутри \`if (status === 'loading')\` TypeScript **сужает** (narrows) тип до конкретного варианта, и подсказки становятся точнее.`,
        },
        {
          type: 'code',
          title: 'Интерфейс и объединение',
          language: 'ts',
          code: `interface User {
  id: number
  name: string
  role: 'admin' | 'student'
  email?: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

function label(status: Status): string {
  if (status === 'loading') return 'Загрузка...'
  return status
}

const user: User = { id: 1, name: 'Ада', role: 'admin' }`,
          caption: 'email можно не передавать: поле optional. role принимает только два литерала, а не любую строку.',
        },
        {
          type: 'text',
          title: 'Generics за минуту',
          body: `**Generic** (обобщённый тип) — параметр типа, который подставляется при вызове. В \`function first<T>(items: T[]): T | undefined\` буква T означает «тип, который станет известен позже». Для массива чисел T = number, для массива пользователей T = User.

Это не «любой тип» (\`any\`), а связь между входом и выходом: если на вход пришёл массив строк, на выходе будет строка, а не что угодно. \`ref<T>\`, \`computed<T>\` и \`defineProps<T>()\` устроены так же: T подставляется из аргумента или явно в угловых скобках.`,
        },
        {
          type: 'code',
          title: 'Generic-функция',
          language: 'ts',
          code: `function first<T>(items: T[]): T | undefined {
  return items[0]
}

const firstCourse = first([{ title: 'Vue' }])
// { title: string } | undefined`,
          caption: 'T выведен из аргумента: тип результата связан с типом массива.',
        },
        {
          type: 'text',
          title: 'defineProps<T> и типизация ref',
          body: `\`defineProps<{ courses: Course[] }>()\` объявляет входные данные компонента через тип. Компилятор Vue генерирует runtime-объявление props и передаёт типы в шаблон: \`props.courses\` подсказывается как массив Course, а \`<CourseCard :course="...">\` проверяет, что передан именно Course.

Поле с \`?\` становится необязательным. Без значения по умолчанию оно будет undefined, поэтому в шаблоне нужна проверка или \`withDefaults\`.

\`ref\` тоже generic: \`ref(0)\` выводит \`Ref<number>\`, а \`ref<User | null>(null)\` явно разрешает null до загрузки и User после. Без аргумента \`ref(null)\` выведет \`Ref<null>\`, и записать туда пользователя не получится. \`computed\` выводит тип из возвращаемого значения, а vue-tsc проверяет выражения шаблона.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор типизированного компонента',
          language: 'vue',
          code: `<script setup lang="ts">
import { computed, ref } from 'vue'

interface Course {
  id: number
  title: string
  price: number
}

const props = defineProps<{ courses: Course[] }>()

const query = ref('')
const filtered = computed(() =>
  props.courses.filter((course) =>
    course.title.toLowerCase().includes(query.value.toLowerCase())
  )
)
</script>

<template>
  <input v-model="query" placeholder="Поиск" />
  <p>Найдено: {{ filtered.length }}</p>
</template>`,
          steps: [
            {
              title: 'Режим TypeScript',
              lines: [1, 2],
              body: 'Атрибут lang="ts" включает проверку типов в .vue-файле. Импорт computed и ref типизирован: функции возвращают специальные обёртки, а не any.',
            },
            {
              title: 'Форма данных',
              lines: [4, 5, 6, 7, 8],
              body: 'interface Course описывает, какие поля обязаны быть у курса. Это контракт и для props, и для элементов массива, и для шаблона.',
            },
            {
              title: 'Props через generic',
              lines: [10],
              body: 'defineProps<{ courses: Course[] }>() возвращает объект props с точным типом. Обращение props.courses.tyle вызовет ошибку до запуска, а в шаблоне :courses="123" подсветится как несовпадение типов.',
            },
            {
              title: 'Вывод для ref',
              lines: [12],
              body: 'ref("") выводит Ref<string>: начальное значение задаёт тип. Для данных, которых ещё нет, понадобился бы ref<User | null>(null).',
            },
            {
              title: 'computed выводит тип',
              lines: [13, 14, 15, 16, 17],
              body: 'Возвращаемое значение — массив Course, поэтому filtered имеет тип ComputedRef<Course[]>. Внутри callback course уже Course: TS знает это из типа props.courses. query.value тоже string, метод toLowerCase доступен.',
            },
            {
              title: 'Шаблон проверяется',
              lines: [21, 22],
              body: 'v-model="query" совместим с Ref<string>, filtered.length существует у массива. vue-tsc проверяет шаблон как код: опечатка в имени переменной или неверный аргумент компонента всплывут при сборке.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Где типы что проверяют',
          head: ['Конструкция', 'Что даёт'],
          rows: [
            ['interface User', 'Форму объекта, проверяется редактором и vue-tsc'],
            ['defineProps<{ id: number }>()', 'Типы props плюс runtime-объявление, сгенерированное компилятором'],
            ['ref<User | null>(null)', 'Тип значения в .value'],
            ['computed(() => count.value * 2)', 'ComputedRef<number>'],
            ['vue-tsc --noEmit', 'Проверку типов в .vue-файлах при сборке'],
            ['any', 'Отключение проверки: ошибки всплывут в рантайме'],
          ],
        },
        {
          type: 'mistake',
          title: 'Частые ошибки',
          body: `- Использовать \`any\` для данных с сервера: лучше \`unknown\` и проверка.
- Писать \`ref(null)\` и ждать, что туда можно положить объект: тип навсегда null.
- Ожидать, что типы проверят данные в браузере: интерфейсы стираются при компиляции.
- Забывать \`.value\` внутри скрипта: TS подскажет, но сообщение звучит загадочно.
- Мутировать props: readonly-тип не даст, а в рантайме это ломает источник истины.
- Объявлять props интерфейсом, но забывать, что обязательные поля надо передать в шаблоне.`,
        },
        {
          type: 'task',
          title: 'Сопоставь типы и инструменты',
          variant: 'match',
          prompt: 'Свяжи конструкцию TypeScript с её ролью во Vue-проекте.',
          pairs: [
            { left: 'interface', right: 'Форма объекта с именованными полями' },
            { left: 'union', right: 'Значение одного из нескольких вариантов' },
            { left: 'generic', right: 'Параметр типа, подставленный при вызове' },
            { left: 'defineProps<T>()', right: 'Объявление входных данных компонента по типу' },
            { left: 'Ref<T>', right: 'Обёртка реактивного значения' },
            { left: 'unknown', right: 'Безопасный вход для непроверенных данных' },
          ],
          explanation:
            'interface описывает форму, union ограничивает варианты, generic связывает вход и выход, defineProps<T> переносит тип в контракт компонента, Ref<T> типизирует реактивную обёртку, а unknown заставляет сузить тип перед использованием.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- TypeScript проверяет код **до** запуска, а в браузере типы исчезают.
- \`interface\` описывает форму, \`union\` перечисляет варианты, \`generic\` связывает типы.
- \`defineProps<{ ... }>()\`, \`ref<T>(...)\` и \`computed\` дают типам попасть в шаблон.
- Данные извне (сервер, URL, localStorage) начинаются как \`unknown\` и сужаются проверкой.
- Ошибка типа — это подсказка о реальной ошибке, а не помеха сборке.`,
        },
      ],
      quiz: [
        {
          id: 'vue-typescript-basics-q1',
          question: 'Когда TypeScript ловит ошибку?',
          options: [
            'До запуска: в редакторе и на этапе сборки',
            'Только после падения браузера',
            'В момент отрисовки DOM',
            'Только в тестах через fetch',
          ],
          correct: 0,
          explanation:
            'Статическая проверка выполняется компилятором до выполнения кода. Но она не заменяет проверку данных в рантайме.',
        },
        {
          id: 'vue-typescript-basics-q2',
          question: 'Что делает defineProps<{ title: string }>()?',
          options: [
            'Объявляет props с типами и генерирует runtime-описание',
            'Создаёт ref с заголовком',
            'Удаляет props из компонента',
            'Регистрирует глобальный компонент',
          ],
          correct: 0,
          explanation:
            'Компилятор Vue читает generic-тип, создаёт соответствующие props и передаёт типы в шаблон и vue-tsc.',
        },
        {
          id: 'vue-typescript-basics-q3',
          question: 'Зачем писать ref<User | null>(null), а не ref(null)?',
          options: [
            'Чтобы .value могло хранить User после загрузки, а не только null',
            'Чтобы ref стал reactive',
            'Чтобы шаблон не разворачивал значение',
            'Чтобы отключить проверку типов',
          ],
          correct: 0,
          explanation:
            'ref(null) выводит Ref<null>. Явный generic разрешает null как начальное состояние и User как основное значение.',
        },
        {
          id: 'vue-typescript-basics-q4',
          question: 'Что произойдёт с interface и generic в браузере?',
          options: [
            'Они стираются при компиляции, остаётся обычный JavaScript',
            'Они выполняются как функции',
            'Они сохраняются в DOM как атрибуты',
            'Они превращаются в CSS',
          ],
          correct: 0,
          explanation:
            'Типы существуют только на этапе компиляции. Поэтому проверка реальных данных должна происходить в коде, а не полагаться на interface.',
        },
      ],
      skills: ['vue-typescript-basics-skill'],
      prerequisites: ['vue-components-basics'],
      xp: 70,
    },
    {
      id: 'vue-typescript-composables',
      moduleId: 'vue-mod-app',
      territoryId: 'vue',
      title: 'TypeScript: composables и API',
      summary:
        'Типизация composables и их возврата, generics, defineEmits и defineModel, ответы API как unknown, type guards и дженерик-компоненты.',
      duration: 34,
      goals: [
        'Типизировать вход и выход composable',
        'Передавать generics через composable и компонент',
        'Описывать emits и model через типы',
        'Проверять ответы API type guards вместо any',
        'Понимать дженерик-компоненты в script setup',
      ],
      sections: [
        {
          type: 'text',
          title: 'Где типы встречаются в Vue-коде',
          body: `Четыре главные точки типизации:
- **props и emits** компонента: defineProps<T>, defineEmits<T>, defineModel<T>;
- **composable**: что принимает функция и что возвращает;
- **ответ API**: какая форма данных пришла с сервера;
- **шаблон**: vue-tsc проверяет, что ты передаёшь правильные значения в правильные места.

Composable (функция use*) типизируется как обычная функция: параметры с типами, возвращаемое значение можно выводить или описать явно. Главное правило: наружу отдавай реактивные обёртки (Ref, ComputedRef), а не голые значения, иначе потребитель потеряет реактивность.`,
        },
        {
          type: 'code',
          title: 'Типизированный useCounter',
          language: 'ts',
          code: `import { computed, ref } from 'vue'
import type { ComputedRef, Ref } from 'vue'

interface CounterApi {
  count: Ref<number>
  double: ComputedRef<number>
  increment: () => void
}

export function useCounter(initial = 0): CounterApi {
  const count = ref(initial)
  const double = computed(() => count.value * 2)

  function increment() {
    count.value += 1
  }

  return { count, double, increment }
}`,
          caption:
            'Явный CounterApi документирует контракт: потребитель знает, что count нужно читать через .value. initial выведен как number.',
        },
        {
          type: 'text',
          title: 'Generics в composables',
          body: `Composable часто должен работать с любым типом данных: загрузчик, пагинация, сортировка. Тогда функцию делают generic: \`useFetch<T>(url)\` возвращает \`Ref<T | null>\`. T указывают явно (\`useFetch<Post[]>('/api/posts')\`) или выводят из аргумента-функции преобразования.

Внутри будь осторожен с \`as T\`: утверждение (assertion) лишь замолкает компилятор, но не проверяет данные. \`JSON.parse\` и \`response.json()\` возвращают неизвестную форму, поэтому перед использованием нужна проверка.`,
        },
        {
          type: 'code',
          title: 'useFetch с generic',
          language: 'ts',
          code: `import { ref } from 'vue'

export function useFetch<T>(url: string) {
  const data = ref<T | null>(null)
  const error = ref<string | null>(null)
  const loading = ref(false)

  async function load(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const response = await fetch(url)
      if (!response.ok) throw new Error('HTTP ' + response.status)
      data.value = (await response.json()) as T
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Неизвестная ошибка'
    } finally {
      loading.value = false
    }
  }

  return { data, error, loading, load }
}`,
          caption:
            'Возврат выводится автоматически: { data: Ref<T | null>, error: Ref<string | null>, ... }. as T — обещание разработчика, а не проверка.',
        },
        {
          type: 'text',
          title: 'defineEmits и defineModel с типами',
          body: `\`defineEmits<{ select: [id: number]; close: [] }>()\` использует синтаксис «событие → массив аргументов». \`select: [id: number]\` означает, что при \`emit('select', 5)\` аргумент обязан быть числом, а \`emit('close')\` не принимает аргументов. Опечатка в имени события или лишний аргумент станут ошибкой типа.

\`defineModel<string>('title', { required: true })\` объявляет двустороннюю привязку: родитель пишет \`v-model:title="title"\`, ребёнок получает Ref<string> и меняет .value. Модификатор required заставляет родителя передать значение, а generic задаёт допустимый тип. Без имени модель называется modelValue и работает с обычным v-model.`,
        },
        {
          type: 'code',
          title: 'События и модель',
          language: 'vue',
          code: `<script setup lang="ts">
const emit = defineEmits<{
  select: [id: number]
  close: []
}>()

const title = defineModel<string>('title', { required: true })

function onSelect(id: number) {
  emit('select', id)
}
</script>

<template>
  <h2>{{ title }}</h2>
  <button @click="onSelect(1)">Выбрать</button>
  <button @click="emit('close')">Закрыть</button>
</template>`,
          caption: 'В родителе: <LessonCard v-model:title="title" @select="open" @close="hide" />.',
        },
        {
          type: 'text',
          title: 'Ответы API: unknown, DTO и type guard',
          body: `Сервер может вернуть что угодно: другой формат, ошибку в виде HTML, поле строкой вместо числа. Поэтому \`JSON.parse\` и \`response.json()\` считаются «неизвестными» данными, а не готовым интерфейсом.

Схема:
1. Опиши **DTO** (Data Transfer Object) — форму ответа, как ты её ожидаешь.
2. Получи данные как \`unknown\`.
3. Проверь их **type guard**-ом: функцией, которая возвращает \`value is Post\` и реально проверяет поля.
4. Только после проверки присваивай типизированной переменной.

\`as Post\` не проверяет ничего: это обещание компилятору. Type guard проверяет в рантайме и сообщает компилятору результат через предикат \`value is Post\`.`,
        },
        {
          type: 'code',
          title: 'Type guard',
          language: 'ts',
          code: `interface Post {
  id: number
  title: string
}

function isPost(value: unknown): value is Post {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'title' in value
  )
}

const parsed: unknown = JSON.parse('{"id":1,"title":"Vue"}')
if (isPost(parsed)) {
  parsed.title // здесь parsed уже Post
}`,
          caption:
            'Упрощённая проверка: поля существуют, но их типы не проверены. Надёжнее проверять Number.isInteger(value.id) и typeof value.title === "string" или использовать схему вроде zod.',
        },
        {
          type: 'text',
          title: 'Дженерик-компоненты',
          body: `Компонент может быть generic, как функция. В \`<script setup lang="ts" generic="T extends { id: number }">\` параметр T доступен в defineProps, defineEmits, слотах и локальных переменных. Родитель получает вывод типа из переданного массива: передал User[] — в слоте item имеет тип User.

Ограничение \`T extends { id: number }\` гарантирует, что у элемента есть id: тогда \`:key="item.id"\` безопасен для любого T. Без ограничения пришлось бы проверять поле вручную.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор дженерик-списка',
          language: 'vue',
          code: `<script setup lang="ts" generic="T extends { id: number }">
import { computed } from 'vue'

const props = defineProps<{ items: T[]; query: string }>()

const filtered = computed(() =>
  props.items.filter((item) =>
    JSON.stringify(item).toLowerCase().includes(props.query.toLowerCase())
  )
)
</script>

<template>
  <ul>
    <li v-for="item in filtered" :key="item.id">
      <slot :item="item">{{ item.id }}</slot>
    </li>
  </ul>
</template>`,
          steps: [
            {
              title: 'Параметр типа компонента',
              lines: [1],
              body: 'generic="T extends { id: number }" объявляет T для всего script setup. Ограничение extends гарантирует поле id, поэтому шаблон может им пользоваться.',
            },
            {
              title: 'Props зависят от T',
              lines: [2, 4],
              body: 'items имеет тип T[], query — string. Если родитель передаст User[], T станет User и весь компонент получит точный элементный тип.',
            },
            {
              title: 'computed сохраняет T',
              lines: [6, 7, 8, 9, 10],
              body: 'filter по массиву T[] возвращает T[]. JSON.stringify доступен любому T, а item внутри callback уже имеет тип T.',
            },
            {
              title: 'Ключ безопасен',
              lines: [15],
              body: ':key="item.id" допустим только благодаря ограничению T extends { id: number }. Без него TypeScript не знал бы, что у item есть id.',
            },
            {
              title: 'Слот передаёт T',
              lines: [16],
              body: 'В scoped-слот :item="item" летит T. Родитель получит его в <template #default="{ item }"> уже с правильным типом, если указал props.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди ошибку типа',
          variant: 'find-bug',
          prompt: 'Почему присваивание T на строке 7 не пройдёт проверку типов? Отметь строку с корневой причиной.',
          code: `function useFetch<T>(url: string) {
  const data = ref(null)
  const error = ref<string | null>(null)

  async function load(): Promise<void> {
    const response = await fetch(url)
    data.value = (await response.json()) as T
  }

  return { data, error, load }
}`,
          language: 'ts',
          buggyLine: 2,
          explanation:
            'ref(null) выводит Ref<null>, поэтому data.value принимает только null, а строка 7 пытается записать T. Нужно ref<T | null>(null). Отдельно помни: as T не проверяет данные в рантайме, для этого нужен type guard.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Composable типизируй по контракту: вход с параметрами, выход с Ref и функциями.
- Generic композируется: useFetch<T> и компоненты с generic="T" передают тип по цепочке.
- \`defineEmits<{ event: [arg: Type] }>()\` и \`defineModel<T>()\` описывают контракт компонента.
- Данные из API начинаются как unknown и проходят guard; \`as\` ничего не проверяет.
- Type guard возвращает предикат \`value is T\` и реально проверяет поля.`,
        },
      ],
      quiz: [
        {
          id: 'vue-typescript-composables-q1',
          question: 'Что делает возвращаемый тип value is Post?',
          options: [
            'Сужает unknown до Post после проверки',
            'Превращает значение в Post в рантайме',
            'Запрещает функции возвращать что-то ещё',
            'Создаёт интерфейс Post',
          ],
          correct: 0,
          explanation:
            'Предикат сообщает компилятору: если функция вернула true, аргумент имеет тип Post. Проверка внутри функции выполняется в рантайме.',
        },
        {
          id: 'vue-typescript-composables-q2',
          question: 'Зачем нужен ref<T | null>(null) в загрузчике?',
          options: [
            'Начальное значение null, но после загрузки .value принимает T',
            'Чтобы отключить реактивность',
            'Чтобы ref работал только с массивами',
            'Чтобы шаблон не разворачивал значение',
          ],
          correct: 0,
          explanation:
            'Без generic ref(null) имеет тип Ref<null> и не примет данные. Явный T | null описывает оба состояния загрузчика.',
        },
        {
          id: 'vue-typescript-composables-q3',
          question: 'Как типизировать событие select с аргументом id: number?',
          options: [
            "defineEmits<{ select: [id: number] }>()",
            'defineEmits([\'select\'])',
            'defineProps<{ select: number }>()',
            'emit<number>(\'select\')',
          ],
          correct: 0,
          explanation:
            'Синтаксис «событие → кортеж аргументов» описывает и имя, и полезную нагрузку. Массив строк типов не проверяет аргументы.',
        },
        {
          id: 'vue-typescript-composables-q4',
          question: 'Что даёт generic="T extends { id: number }" в script setup?',
          options: [
            'Параметр типа T для props, emits, слотов и локальных переменных',
            'Глобальную переменную T',
            'Автоматический id каждому элементу',
            'Отключение проверки шаблона',
          ],
          correct: 0,
          explanation:
            'Компонент становится обобщённым: T выводится из props родителя и гарантирует наличие id благодаря ограничению extends.',
        },
      ],
      skills: ['vue-typescript-composables-skill'],
      prerequisites: ['vue-typescript-basics', 'vue-slots-provide'],
      xp: 80,
    },
    {
      id: 'vue-api-fetching',
      moduleId: 'vue-mod-app',
      territoryId: 'vue',
      title: 'Данные с сервера',
      summary:
        'fetch и axios, состояния loading/error/empty, слежение за параметрами, отмена запросов, гонки ответов, кеширование и composable useFetch.',
      duration: 34,
      goals: [
        'Делать запрос и правильно читать ответ',
        'Показывать loading, error, empty и success',
        'Отменять устаревшие запросы через AbortController',
        'Строить useFetch и простое кеширование',
      ],
      sections: [
        {
          type: 'text',
          title: 'Сервер — внешний мир, который может молчать',
          body: `Локальное состояние меняется мгновенно, а данные с сервера приходят через сеть: с задержкой, ошибками и ответами не в том порядке. **API** (Application Programming Interface) здесь — набор HTTP-адресов, по которым приложение просит данные: \`GET /api/lessons\`, \`POST /api/lessons\`.

У экрана с данными всегда минимум четыре состояния:
- **loading** — запрос выполняется;
- **error** — запрос не удался (сеть, 500, неверный формат);
- **empty** — запрос успешен, но данных нет;
- **success** — данные пришли.

Аналогия: заказ в ресторане. loading — «готовится», error — «блюдо не удалось», empty — «принесли пустую тарелку», success — «принесли заказанное». Если показывать только success, пользователь при ошибке видит вечно пустой экран.

\`fetch\` и \`axios\` решают одну задачу. fetch встроен в браузер, но не бросает ошибку на 404/500 и не парсит JSON сам. axios удобнее с интерцепторами и автоматическим JSON, зато это зависимость.`,
        },
        {
          type: 'code',
          title: 'Запрос с обработкой состояний',
          language: 'js',
          code: `import { ref } from 'vue'

const lessons = ref([])
const loading = ref(false)
const error = ref(null)

async function loadLessons() {
  loading.value = true
  error.value = null
  try {
    const response = await fetch('/api/lessons')
    if (!response.ok) throw new Error('HTTP ' + response.status)
    lessons.value = await response.json()
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Неизвестная ошибка'
  } finally {
    loading.value = false
  }
}`,
          caption:
            'response.ok истинно только для 2xx. fetch не бросает исключение на 404 или 500: статус проверяют вручную.',
        },
        {
          type: 'text',
          title: 'Порядок веток в шаблоне',
          body: `Ветки \`v-if\` / \`v-else-if\` проверяются сверху вниз, и порядок имеет значение. Сначала loading, потом error, потом empty, и только затем список данных. Если поставить пустой список раньше loading, пользователь на мгновение увидит «данных нет» вместо спиннера.

**Empty** не отдельный запрос: это успешный ответ с пустым массивом. Отличай его от ошибки: при пустом ответе нет смысла показывать «Повторить», лучше объяснить, что делать (создать первый элемент, изменить фильтр).

Полезно сохранять старые данные во время повторной загрузки (stale) и показывать поверх них индикатор: экран не мигает, пользователь видит контекст. Если это не важно, достаточно чистого loading.`,
        },
        {
          type: 'code',
          title: 'Шаблон состояний',
          language: 'vue',
          code: `<template>
  <p v-if="loading">Загрузка...</p>
  <p v-else-if="error" class="error">
    {{ error }}
    <button @click="loadLessons">Повторить</button>
  </p>
  <p v-else-if="!lessons.length">Уроков пока нет</p>
  <ul v-else>
    <li v-for="lesson in lessons" :key="lesson.id">{{ lesson.title }}</li>
  </ul>
</template>`,
          caption: 'Порядок веток отражает приоритет: загрузка важнее ошибки, ошибка важнее пустоты.',
        },
        {
          type: 'text',
          title: 'ref + watch: запрос следует за фильтром',
          body: `Если данные зависят от выбранного урока или поиска, запускай запрос из \`watch\` с \`{ immediate: true }\`: он сработает и при первом входе, и при каждом изменении.

Главная ловушка — **гонка запросов** (race condition). Пользователь ввёл «a», затем «ab»; ответ на «a» вернулся позже и перезаписал свежие результаты «ab». Скорость сети не гарантирует порядок ответов.

Два способа победить:
- **отмена**: \`AbortController\` прерывает устаревший запрос;
- **проверка актуальности**: сохранить номер запроса и применять ответ, только если он последний.

Отмену делать лучше: экономит сеть и не даёт лишним обработчикам выполниться. При отмене fetch отклоняется с ошибкой \`AbortError\` — её не показывают пользователю. В \`finally\` тоже нельзя бездумно сбрасывать loading: устаревший запрос мог завершиться позже нового.`,
        },
        {
          type: 'code',
          title: 'watch с отменой прошлого запроса',
          language: 'js',
          code: `import { onBeforeUnmount, ref, watch } from 'vue'

const search = ref('')
const results = ref([])
const loading = ref(false)
let controller = null

watch(search, async (value) => {
  controller?.abort()
  const current = new AbortController()
  controller = current
  loading.value = true

  try {
    const response = await fetch('/api/search?q=' + encodeURIComponent(value), {
      signal: current.signal,
    })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    results.value = await response.json()
  } catch (cause) {
    if (cause.name !== 'AbortError') results.value = []
  } finally {
    if (controller === current) loading.value = false
  }
}, { immediate: true })

onBeforeUnmount(() => controller?.abort())`,
          caption:
            'current хранит контроллер именно этого запроса: только он решает, можно ли гасить loading. При размонтировании запрос отменяется.',
        },
        {
          type: 'text',
          title: 'Повторные запросы и кеширование',
          body: `Повторный запрос нужен после ошибки, по кнопке «Обновить» и после изменения данных (создал урок → перезагрузил список). Полезно:
- **debounce** для поиска: подождать 300 мс после последнего символа, а не бить сервер на каждую букву;
- **retry** с паузой для сетевых сбоев и 5xx, но не для 400/401/403: повтор не исправит неверный запрос или права;
- **инвалидация**: после мутации кеш соответствующего списка устарел.

Кеш бывает трёх уровней: \`Map\` в composable (живёт, пока жив модуль), Pinia store (переживает переключение страниц), HTTP-кеш браузера (по заголовкам ответа). Простой кеш в памяти экономит повторные переходы, но требует срока жизни или ручной очистки, иначе пользователь долго видит старые данные.`,
        },
        {
          type: 'code',
          title: 'Простой кеш в памяти',
          language: 'js',
          code: `const cache = new Map()

async function loadLessons() {
  const key = '/api/lessons'
  if (cache.has(key)) {
    lessons.value = cache.get(key)
    return
  }

  const response = await fetch(key)
  if (!response.ok) throw new Error('HTTP ' + response.status)
  const data = await response.json()
  cache.set(key, data)
  lessons.value = data
}

function invalidateLessons() {
  cache.delete('/api/lessons')
}`,
          caption:
            'Кеш без инвалидации и TTL быстро устаревает. После создания или удаления урока вызывай invalidateLessons().',
        },
        {
          type: 'trace',
          title: 'Трассировка: отмена устаревшего запроса',
          code: `let controller = null

async function load(query) {
  controller?.abort()
  controller = new AbortController()
  const current = controller

  loading.value = true
  try {
    const response = await fetch('/api?q=' + query, { signal: current.signal })
    const data = await response.json()
    if (controller === current) results.value = data
  } catch (cause) {
    if (cause.name !== 'AbortError') error.value = cause.message
  } finally {
    if (controller === current) loading.value = false
  }
}

load('vu')
load('vue')`,
          language: 'js',
          steps: [
            {
              title: 'До первого вызова',
              lines: [1],
              variables: { controller: null, loading: false },
              note: 'Ссылки на текущий запрос нет. loading начинается с false.',
            },
            {
              title: 'Первый запрос',
              lines: [20, 4, 5, 6, 8],
              variables: { controller: 'A', current: 'A', loading: true, query: "'vu'" },
              note: 'abort не нужен: отменять нечего. Создан контроллер A, сохранён и как общий, и как локальный current. Запрос A отправлен.',
            },
            {
              title: 'Второй запрос приходит раньше',
              lines: [21, 4, 5, 6, 8],
              variables: { controller: 'B (A прерван)', current: 'B', loading: true, query: "'vue'" },
              note: 'Пользователь ввёл «vue». controller?.abort() прерывает A, создаётся B. Теперь глобальный controller указывает на B, а у первого вызова остался его локальный A.',
            },
            {
              title: 'Ответ A приходит с ошибкой',
              lines: [13, 14, 15, 16],
              variables: { 'current (в вызове A)': 'A', controller: 'B', cause: 'AbortError', loading: true },
              output: 'AbortError: проигнорирован',
              note: 'Отменённый fetch отклоняется. catch не показывает ошибку пользователю, а finally видит controller !== current (B ≠ A) и НЕ трогает loading: второй запрос ещё идёт.',
            },
            {
              title: 'Ответ B успешен',
              lines: [10, 11, 12],
              variables: { 'current (в вызове B)': 'B', controller: 'B', results: "данные для 'vue'" },
              output: 'список обновлён данными для vue',
              note: 'Проверка controller === current прошла, поэтому результаты применяются. Если бы ответ B пришёл первым, ответ A отбросился бы этой же проверкой.',
            },
            {
              title: 'Завершение B',
              lines: [15, 16],
              variables: { controller: 'B', current: 'B', loading: false },
              note: 'Только последний запрос гасит loading. Без локального current и проверки спиннер исчезал бы при завершении любого запроса, а не последнего.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи поведение списка',
          variant: 'predict',
          prompt: 'Пользователь ввёл «a», затем быстро «ab». Запрос «a» ответил позже запроса «ab». Что покажет список, если нет ни AbortController, ни проверки актуальности?',
          code: `watch(search, async (value) => {
  const response = await fetch('/api?q=' + value)
  results.value = await response.json()
})`,
          language: 'js',
          options: [
            'Результаты «a»: поздний ответ перезаписал свежий',
            'Результаты «ab»: Vue хранит последний запрос',
            'Ошибку сети',
            'Пустой список: второй запрос отменил первый',
          ],
          correct: 0,
          explanation:
            'Каждый колбэк независим. Ответ «a» пришёл позже и последним присвоил results.value, хотя соответствует устаревшему вводу. Отмена или проверка номера запроса решает гонку.',
        },
        {
          type: 'playground',
          title: 'Песочница: состояния экрана на мок-API',
          language: 'vue',
          html: '<div id="app"></div>',
          js: `const { createApp, ref, computed } = Vue

const database = [
  { id: 1, title: 'Основы Vue' },
  { id: 2, title: 'Компоненты' },
  { id: 3, title: 'Vue Router' },
]

// Настоящий fetch в песочнице запрещён, поэтому сервер имитируется.
function mockRequest(mode) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mode === 'error') reject(new Error('Сервер ответил 500'))
      else if (mode === 'empty') resolve([])
      else resolve(database)
    }, 600)
  })
}

createApp({
  setup() {
    const items = ref([])
    const error = ref('')
    const loading = ref(false)
    const loaded = ref(false)

    async function load(mode = 'success') {
      loading.value = true
      error.value = ''
      try {
        items.value = await mockRequest(mode)
        loaded.value = true
      } catch (cause) {
        error.value = cause.message
        items.value = []
      } finally {
        loading.value = false
      }
    }

    const isEmpty = computed(
      () => loaded.value && !loading.value && !error.value && !items.value.length
    )

    return { items, error, loading, isEmpty, load }
  },
  template: \`
    <div>
      <button @click="load('success')">Загрузить</button>
      <button @click="load('empty')">Пустой ответ</button>
      <button @click="load('error')">Ошибка</button>
    </div>
    <p v-if="loading" class="state">Загрузка...</p>
    <p v-else-if="error" class="state">Ошибка: {{ error }}</p>
    <p v-else-if="isEmpty" class="state">Данных нет</p>
    <ul v-else>
      <li v-for="item in items" :key="item.id">{{ item.title }}</li>
    </ul>
  \`,
}).mount('#app')`,
          note: 'Нажимай кнопки: loading сменяется success, empty или error. Мок нужен потому, что политика песочницы запрещает сетевые запросы (connect-src none). В реальном коде вместо mockRequest был бы fetch, а структура состояний осталась бы той же.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- \`fetch\` не бросает ошибку на 4xx/5xx: проверяй \`response.ok\`.
- У экрана данных четыре состояния: loading, error, empty, success. Показывай все.
- Запрос из watch отменяй через AbortController или проверяй актуальность ответа.
- \`AbortError\` не показывай пользователю; \`finally\` не должен гасить loading нового запроса.
- Кеш без TTL и инвалидации превращается в источник устаревших данных.
- useFetch окупается, когда одна и та же логика нужна нескольким экранам.`,
        },
      ],
      quiz: [
        {
          id: 'vue-api-fetching-q1',
          question: 'Почему перед response.json() проверяют response.ok?',
          options: [
            'fetch не бросает ошибку на 404 и 500, а JSON может не оказаться',
            'json() работает только с 200',
            'ok отключает кеш',
            'Без ok браузер не отправит запрос',
          ],
          correct: 0,
          explanation:
            'Сетевой сбой отклоняет Promise, а HTTP-ошибка приходит обычным ответом. Статус проверяют вручную, иначе код попытается разобрать страницу ошибки как JSON.',
        },
        {
          id: 'vue-api-fetching-q2',
          question: 'Зачем AbortController при запросе из watch?',
          options: [
            'Отменить устаревший запрос, чтобы его ответ не перезаписал свежий',
            'Ускорить сервер',
            'Закешировать ответ',
            'Превратить fetch в axios',
          ],
          correct: 0,
          explanation:
            'При быстрой смене параметров ответы могут прийти не по порядку. Отмена старого запроса убирает гонку и лишнюю работу.',
        },
        {
          id: 'vue-api-fetching-q3',
          question: 'Чем empty отличается от error?',
          options: [
            'Empty — успешный ответ без данных, error — запрос не удался',
            'Ничем, это одно состояние',
            'Empty бывает только при 500',
            'Error показывают только при пустом массиве',
          ],
          correct: 0,
          explanation:
            'Пустой массив при 200 означает «данных нет»: это повод объяснить, что делать. Ошибка означает, что данные не получены, и предлагает повтор.',
        },
        {
          id: 'vue-api-fetching-q4',
          question: 'Где разумно держать кеш ответов между страницами?',
          options: [
            'В Pinia store или composable на уровне модуля',
            'В ref внутри компонента страницы',
            'В CSS-переменной',
            'В параметре функции каждый раз',
          ],
          correct: 0,
          explanation:
            'Локальный ref умирает вместе с компонентом. Store или модульный composable переживают переходы, поэтому кеш доступен разным страницам. Не забудь про инвалидацию.',
        },
      ],
      skills: ['vue-api-fetching-skill'],
      prerequisites: ['vue-computed-watch', 'vue-typescript-basics'],
      xp: 80,
    },
    {
      id: 'vue-api-auth',
      moduleId: 'vue-mod-app',
      territoryId: 'vue',
      title: 'Авторизация и API',
      summary:
        'Access и refresh токены, заголовки, интерцепторы, обновление токена без гонок, logout, хранение секретов, связь с Pinia и Router guard, коды 401/403.',
      duration: 36,
      goals: [
        'Понимать схему access + refresh токенов',
        'Добавлять авторизацию в запросы через интерцепторы',
        'Обновлять токен один раз и повторять запрос',
        'Правильно обрабатывать 401, 403 и остальные статусы',
        'Связывать auth-store с роутером и понимать пределы frontend-защиты',
      ],
      sections: [
        {
          type: 'text',
          title: 'Пропуск, а не пароль в каждом запросе',
          body: `После входа сервер выдаёт **токен** (token) — строку, которая подтверждает личность. Клиент отправляет её в заголовке \`Authorization: Bearer <token>\`, и сервер не спрашивает пароль заново.

Обычно токенов два:
- **access-токен** — короткоживущий (минуты), уходит с каждым запросом;
- **refresh-токен** — долгоживущий, нужен только чтобы получить новый access, когда старый истёк.

Аналогия: пропуск и удостоверение. Пропуск (access) действует до конца смены и предъявляется на каждом посту. Когда он истёк, охрана не выгоняет тебя на улицу, а отправляет в отдел кадров (refresh) за новым.

Пароль и refresh-токен не должны быть доступны JavaScript: иначе XSS-скрипт прочитает их. Access-токен держат в памяти, refresh — в httpOnly cookie.`,
        },
        {
          type: 'table',
          title: 'Где хранить токены',
          head: ['Способ', 'Плюсы', 'Минусы'],
          rows: [
            ['localStorage', 'Просто, переживает перезагрузку', 'Читается любым скриптом: XSS крадёт токен'],
            ['sessionStorage', 'Живёт до закрытия вкладки', 'То же XSS, плюс теряется между вкладками'],
            ['httpOnly cookie', 'Недоступна JavaScript, отправляется автоматически', 'Нужны SameSite/CSRF-защита и настройка сервера'],
            ['Память (Pinia)', 'Недоступна при XSS-чтении хранилища', 'Теряется при перезагрузке: нужен refresh'],
          ],
        },
        {
          type: 'code',
          title: 'Клиент с заголовком авторизации',
          language: 'js',
          code: `import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const api = {
  async request(path, options = {}) {
    const headers = new Headers(options.headers)
    headers.set('Content-Type', 'application/json')

    if (auth.accessToken) {
      headers.set('Authorization', 'Bearer ' + auth.accessToken)
    }

    const response = await fetch('/api' + path, { ...options, headers })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    return response.json()
  },
}`,
          caption:
            'Пока всё вручную. Если повторять это в каждом запросе, рано или поздно забудешь заголовок или обработку 401.',
        },
        {
          type: 'text',
          title: 'Интерцепторы: общая обёртка над запросами',
          body: `**Интерцептор** (interceptor) — функция-перехватчик, которая выполняется до отправки запроса или после получения ответа. Один раз настроил:
- request-интерцептор добавляет Authorization и общие заголовки;
- response-интерцептор пропускает успешные ответы и централизованно обрабатывает ошибки, включая 401.

\`axios\` поддерживает интерцепторы из коробки: \`api.interceptors.request.use(...)\` и \`api.interceptors.response.use(...)\`. Для \`fetch\` пишут свою функцию-обёртку с тем же смыслом. Главное правило request-интерцептора: **вернуть config**, иначе запрос не уйдёт.

В интерцепторе не должно быть тяжёлой логики и запросов без причины: он выполняется на каждый запрос, а 401 может прийти сразу у нескольких.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор интерцепторов авторизации',
          language: 'ts',
          code: `import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

export const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.accessToken) {
    config.headers.Authorization = 'Bearer ' + auth.accessToken
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const auth = useAuthStore()
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true
      await auth.refresh()
      return api(error.config)
    }
    return Promise.reject(error)
  }
)`,
          steps: [
            {
              title: 'Импорты',
              lines: [1, 2],
              body: 'axios и auth-store. Store вызывается внутри функций-перехватчиков, то есть уже после установки Pinia, а не на верхнем уровне модуля.',
            },
            {
              title: 'Экземпляр клиента',
              lines: [4],
              body: 'create baseURL: все запросы пишут /lessons вместо полного адреса. Один экземпляр на всё приложение проще конфигурировать и мокать в тестах.',
            },
            {
              title: 'Request-интерцептор',
              lines: [6, 7, 8, 9, 10, 11, 12],
              body: 'Перед каждым запросом берём актуальный access-токен из store и добавляем заголовок. Если токена нет (гость), заголовок не ставим. Строка return config обязательна: без неё запрос не отправится.',
            },
            {
              title: 'Response-интерцепторы',
              lines: [14, 15, 16],
              body: 'Первый обработчик получает успешный ответ и просто возвращает его. Второй вызывается при ошибке: сетевой сбой, 4xx, 5xx. Именно здесь централизуется реакция на истёкший токен.',
            },
            {
              title: 'Признак 401 и защита от цикла',
              lines: [17, 18, 19],
              body: '401 означает «не аутентифицирован или токен истёк». Флаг _retry на config не даёт обновлять токен бесконечно: если после refresh снова 401, второй раз refresh не запускаем. Поле _retry живёт только в объекте конфигурации этого запроса.',
            },
            {
              title: 'Обновление и повтор',
              lines: [20, 21],
              body: 'refresh() получает новый access и сохраняет его в store. Повтор api(error.config) отправит исходный запрос заново, уже с новым заголовком: request-интерцептор сработает снова. Если refresh упал, исключение уйдёт наверх.',
            },
            {
              title: 'Прочие ошибки',
              lines: [23],
              body: 'Всё остальное пробрасываем: 403, 500, сетевой сбой. Promise.reject сохраняет ошибку для вызывающего кода, который покажет сообщение.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Обновление токена без гонок',
          body: `Когда страница делает пять запросов параллельно и у всех истёк access, каждый 401 попытается запустить refresh. Пять запросов refresh конкурируют: часть может проиграть, сервер может инвалидировать refresh-токен после первого успеха, и пользователь вылетит на логин.

Решение: один общий \`refreshPromise\`. Первый 401 создаёт Promise обновления, остальные ждут его же и получают тот же новый токен. После завершения (успех или ошибка) ссылку обнуляют, чтобы следующий цикл мог начать заново.

Порядок реакции:
1. 401 → если refresh ещё не идёт, запустить; дождаться результат.
2. Обновить access в store, повторить исходные запросы один раз.
3. Если refresh вернул 401/403 → полный logout: очистить store, удалить cookie на сервере, перейти на /login.
4. 403 не повод обновлять токен: пользователь аутентифицирован, но у него нет прав.`,
        },
        {
          type: 'code',
          title: 'Один refresh на всех',
          language: 'js',
          code: `// stores/auth.js
let refreshPromise = null

async function refresh() {
  if (!refreshPromise) {
    refreshPromise = fetch('/api/refresh', {
      method: 'POST',
      credentials: 'include',
    })
      .then((response) => {
        if (!response.ok) throw new Error('Refresh failed')
        return response.json()
      })
      .then((data) => {
        accessToken.value = data.accessToken
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}`,
          caption:
            'credentials: include отправляет httpOnly cookie с refresh-токеном. Пока Promise жив, все 401 ждут его, а не запускают новый.',
        },
        {
          type: 'text',
          title: 'Logout, Pinia и восстановление сессии',
          body: `**Logout** — это не только «очистить переменную»:
- запросить у сервера отзыв refresh-токена и удаление cookie;
- очистить auth-store и связанные кеши (корзина, личные данные);
- сбросить заголовок Authorization;
- перейти на /login через \`router.replace\`, чтобы «назад» не вернул в закрытую страницу.

Auth-store живёт в Pinia: user, accessToken, ready, isLoggedIn, login(), logout(), restore(). Router guard читает его перед переходом. Восстановление сессии делают **до** \`router.isReady()\`: иначе guard увидит ready = false и зря отправит вошедшего на логин.

Не импортируй router в store без нужды: это связывает домены. Часто проще вернуть результат из action, а переадресацию сделать в компоненте или guard-е.`,
        },
        {
          type: 'code',
          title: 'Auth-store и старт приложения',
          language: 'ts',
          code: `// stores/auth.ts
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const ready = ref(false)
  const isLoggedIn = computed(() => Boolean(user.value))

  async function restore() {
    try {
      user.value = await api.request('/me')
    } catch {
      user.value = null
    } finally {
      ready.value = true
    }
  }

  async function logout() {
    await api.request('/logout', { method: 'POST' }).catch(() => {})
    user.value = null
    router.replace({ name: 'login' })
  }

  return { user, ready, isLoggedIn, restore, logout }
})

// main.ts
const pinia = createPinia()
const app = createApp(App).use(pinia)
const auth = useAuthStore()

await auth.restore()
await router.isReady()
app.use(router).mount('#app')`,
          caption:
            'Сначала Pinia, потом restore, потом первый переход. К моменту guard-а ready уже true, и он знает реальный статус входа.',
        },
        {
          type: 'table',
          title: 'Коды ответов и реакция клиента',
          head: ['Код', 'Смысл', 'Что делать клиенту'],
          rows: [
            ['401', 'Не аутентифицирован или токен истёк', 'Один refresh, затем повторить; иначе logout'],
            ['403', 'Аутентифицирован, но нет прав', 'Показать «нет доступа», не разлогинивать'],
            ['429', 'Слишком много запросов', 'Подождать Retry-After и повторить позже'],
            ['500 / 502', 'Ошибка сервера', 'Сообщение и предложение повторить'],
            ['Сеть', 'Запрос не дошёл', 'Проверить подключение, дать retry'],
          ],
        },
        {
          type: 'task',
          title: 'Сопоставь код и реакцию',
          variant: 'match',
          prompt: 'Свяжи ситуацию с правильным действием клиента.',
          pairs: [
            { left: '401', right: 'Обновить токен или разлогинить' },
            { left: '403', right: 'Показать «нет доступа», не разлогинивать' },
            { left: '429', right: 'Подождать и повторить позже' },
            { left: 'logout', right: 'Очистить store и вернуться на /login' },
            { left: 'httpOnly cookie', right: 'Токен недоступен JavaScript' },
          ],
          explanation:
            '401 говорит о потере аутентификации, 403 — о нехватке прав, 429 требует паузы. Logout очищает состояние и адрес, а httpOnly cookie закрывает токен от скриптов.',
        },
        {
          type: 'warning',
          title: 'Безопасность: что действительно важно',
          body: `- **XSS** опаснее хранения: если скрипт выполнился на странице, он может делать запросы от твоего имени даже с httpOnly cookie. Экранируй ввод, не вставляй HTML через v-html без очистки, используй CSP.
- **CSRF**: cookie отправляется автоматически, поэтому нужны SameSite и CSRF-токен на мутирующих запросах.
- **HTTPS** обязателен: иначе токен перехватят в сети.
- Не логируй Authorization, пароли и персональные данные.
- Guard во фронтенде лишь скрывает экраны. Сервер обязан проверять токен и права на каждом запросе: клиент полностью под контролем пользователя.
- Не клади пароль или refresh-токен в localStorage ради удобства.`,
        },
      ],
      quiz: [
        {
          id: 'vue-api-auth-q1',
          question: 'Почему refresh-токен лучше хранить в httpOnly cookie, а не в localStorage?',
          options: [
            'Cookie недоступна JavaScript, поэтому XSS-скрипт не прочитает токен',
            'Cookie работает быстрее',
            'localStorage очищается при каждой навигации',
            'Cookie нельзя отправить на сервер',
          ],
          correct: 0,
          explanation:
            'httpOnly запрещает доступ из JavaScript. localStorage читается любым внедрённым скриптом, поэтому украденный токен даёт злоумышленнику долгую сессию.',
        },
        {
          id: 'vue-api-auth-q2',
          question: 'Что делать клиенту при 401 на обычном запросе?',
          options: [
            'Один раз попробовать refresh и повторить запрос, иначе logout',
            'Сразу удалить аккаунт',
            'Повторить запрос бесконечно',
            'Игнорировать: Vue повторит сам',
          ],
          correct: 0,
          explanation:
            '401 означает истёкшую или отсутствующую аутентификацию. Один refresh с повтором восстанавливает сессию; если и он не удался, пользователя отправляют на логин.',
        },
        {
          id: 'vue-api-auth-q3',
          question: 'Зачем флаг _retry в обработчике 401?',
          options: [
            'Чтобы не зациклиться: refresh может сам вернуть 401',
            'Чтобы закешировать ответ',
            'Чтобы отправить запрос дважды',
            'Чтобы отключить интерцептор навсегда',
          ],
          correct: 0,
          explanation:
            'Без флага повторный запрос снова получит 401 и снова вызовет refresh: бесконечный цикл. _retry разрешает ровно одну повторную попытку.',
        },
        {
          id: 'vue-api-auth-q4',
          question: 'Заменяет ли Router guard серверную проверку прав?',
          options: [
            'Нет: guard лишь управляет интерфейсом, сервер обязан проверять каждую операцию',
            'Да: если маршрут закрыт, данные защищены',
            'Да, если guard асинхронный',
            'Только для администраторов',
          ],
          correct: 0,
          explanation:
            'Пользователь контролирует браузер и может обойти guard. Реальная защита данных — проверка токена и прав на сервере.',
        },
      ],
      skills: ['vue-api-auth-skill'],
      prerequisites: ['vue-api-fetching', 'vue-pinia-basics', 'vue-router-guards'],
      xp: 90,
    },
  ],
  skills: [
    {
      id: 'vue-basics-skill',
      name: 'Основы Vue',
      tech: 'vue',
      description: 'Приложение, шаблоны, однофайловые компоненты и script setup.',
      dependsOn: [],
      relatedLessons: ['vue-intro'],
    },
    {
      id: 'vue-lifecycle-skill',
      name: 'Жизненный цикл',
      tech: 'vue',
      description: 'Хуки монтирования, обновления и размонтирования компонента.',
      dependsOn: ['vue-basics-skill'],
      relatedLessons: ['vue-intro'],
    },
    {
      id: 'vue-ref-skill',
      name: 'ref',
      tech: 'vue',
      description: 'Реактивные значения-обёртки и работа с .value.',
      dependsOn: ['vue-basics-skill'],
      relatedLessons: ['vue-ref-reactive'],
    },
    {
      id: 'vue-reactive-skill',
      name: 'reactive',
      tech: 'vue',
      description: 'Реактивные объекты, массивы и прокси-состояние.',
      dependsOn: ['vue-ref-skill'],
      relatedLessons: ['vue-ref-reactive'],
    },
    {
      id: 'vue-computed-skill',
      name: 'computed',
      tech: 'vue',
      description: 'Производные значения с кешированием и ленивым пересчётом.',
      dependsOn: ['vue-ref-skill', 'vue-reactive-skill'],
      relatedLessons: ['vue-computed-watch'],
    },
    {
      id: 'vue-watch-skill',
      name: 'watch и watchEffect',
      tech: 'vue',
      description: 'Слежение за изменениями и побочные эффекты.',
      dependsOn: ['vue-computed-skill'],
      relatedLessons: ['vue-computed-watch'],
    },
    {
      id: 'vue-components-skill',
      name: 'Компоненты',
      tech: 'vue',
      description: 'Разбиение интерфейса на переиспользуемые единицы.',
      dependsOn: ['vue-basics-skill'],
      relatedLessons: ['vue-components-basics'],
    },
    {
      id: 'vue-props-emits-skill',
      name: 'props и emits',
      tech: 'vue',
      description: 'Контракты компонентов и однонаправленный поток данных.',
      dependsOn: ['vue-components-skill'],
      relatedLessons: ['vue-components-basics'],
    },
    {
      id: 'vue-slots-skill',
      name: 'Слоты',
      tech: 'vue',
      description: 'Передача разметки внутрь компонента через именованные слоты.',
      dependsOn: ['vue-components-skill'],
      relatedLessons: ['vue-slots-provide'],
    },
    {
      id: 'vue-provide-inject-skill',
      name: 'provide/inject',
      tech: 'vue',
      description: 'Общий контекст через дерево компонентов без лишних props.',
      dependsOn: ['vue-components-skill'],
      relatedLessons: ['vue-slots-provide'],
    },
    {
      id: 'vue-composables-skill',
      name: 'Composables',
      tech: 'vue',
      description: 'Переиспользование реактивной логики в функциях use*.',
      dependsOn: ['vue-ref-skill', 'vue-lifecycle-skill'],
      relatedLessons: ['vue-slots-provide'],
    },
    {
      id: 'vue-router-skill',
      name: 'Vue Router',
      tech: 'vue',
      description: 'Маршруты, навигация, ленивая загрузка и guards.',
      dependsOn: ['vue-components-skill'],
      relatedLessons: ['vue-router-pinia'],
    },
    {
      id: 'vue-pinia-skill',
      name: 'Pinia',
      tech: 'vue',
      description: 'Глобальное состояние, сторы и storeToRefs.',
      dependsOn: ['vue-ref-skill', 'vue-components-skill'],
      relatedLessons: ['vue-router-pinia', 'vue-app-quality'],
    },
    {
      id: 'vue-api-skill',
      name: 'REST API и формы',
      tech: 'vue',
      description: 'Запросы, обработка ошибок, формы, валидация и авторизация.',
      dependsOn: ['vue-composables-skill', 'vue-pinia-skill'],
      relatedLessons: ['vue-app-quality'],
    },
    {
      id: 'vue-router-guards-skill',
      name: 'Навигационные guards',
      tech: 'vue',
      description: 'Проверки до, во время и после перехода: авторизация, роли и редиректы.',
      dependsOn: ['vue-router-skill'],
      relatedLessons: ['vue-router-guards'],
    },
    {
      id: 'vue-router-arch-skill',
      name: 'Архитектура маршрутизации',
      tech: 'vue',
      description: 'Layouts, метаданные, разделение публичных и защищённых маршрутов, типизация и масштабирование.',
      dependsOn: ['vue-router-guards-skill', 'vue-pinia-skill'],
      relatedLessons: ['vue-router-nested', 'vue-router-guards'],
    },
    {
      id: 'vue-router-params-skill',
      name: 'Параметры и query',
      tech: 'vue',
      description: 'Params и query, программная навигация через push/replace и слежение за адресом.',
      dependsOn: ['vue-router-skill'],
      relatedLessons: ['vue-router-params-query'],
    },
    {
      id: 'vue-router-meta-skill',
      name: 'Meta и архитектура маршрутов',
      tech: 'vue',
      description: 'Типизированные метаданные, ленивая загрузка, scrollBehavior и разделение маршрутов по файлам.',
      dependsOn: ['vue-router-skill'],
      relatedLessons: ['vue-router-meta-lazy'],
    },
    {
      id: 'vue-pinia-basics-skill',
      name: 'Pinia: основы',
      tech: 'vue',
      description: 'defineStore, state, getters, actions, setup-store и storeToRefs.',
      dependsOn: ['vue-ref-skill', 'vue-reactive-skill'],
      relatedLessons: ['vue-pinia-basics'],
    },
    {
      id: 'vue-pinia-architecture-skill',
      name: 'Pinia: архитектура',
      tech: 'vue',
      description: 'Домены store, композиция, плагины, persistence, связка с guards и тестирование.',
      dependsOn: ['vue-pinia-basics-skill', 'vue-router-skill'],
      relatedLessons: ['vue-pinia-architecture'],
    },
    {
      id: 'vue-typescript-basics-skill',
      name: 'TypeScript в Vue',
      tech: 'vue',
      description: 'Интерфейсы, union, generics, defineProps<T> и типизация ref.',
      dependsOn: ['vue-components-skill', 'vue-props-emits-skill'],
      relatedLessons: ['vue-typescript-basics'],
    },
    {
      id: 'vue-typescript-composables-skill',
      name: 'TypeScript: composables и API',
      tech: 'vue',
      description: 'Типизация composables, defineEmits, defineModel, ответов API и дженерик-компонентов.',
      dependsOn: ['vue-typescript-basics-skill', 'vue-composables-skill'],
      relatedLessons: ['vue-typescript-composables'],
    },
    {
      id: 'vue-api-fetching-skill',
      name: 'Загрузка данных',
      tech: 'vue',
      description: 'fetch, состояния экрана, отмена запросов, кеширование и composable useFetch.',
      dependsOn: ['js-async-skill', 'vue-typescript-basics-skill'],
      relatedLessons: ['vue-api-fetching'],
    },
    {
      id: 'vue-api-auth-skill',
      name: 'Авторизация и API',
      tech: 'vue',
      description: 'Токены, интерцепторы, refresh без гонок, logout, 401/403 и связка с Pinia и guards.',
      dependsOn: ['vue-api-fetching-skill', 'vue-pinia-basics-skill', 'vue-router-guards-skill'],
      relatedLessons: ['vue-api-auth'],
    },
  ],
  exercises: [
    {
      id: 'vue-ex-counter',
      title: 'Счётчик очков',
      tech: 'vue',
      difficulty: 1,
      summary: 'Собери маленькое Vue-приложение со счётчиком и отрендери его в #app.',
      brief: `Песочница уже подключила Vue и подготовила контейнер #app. Напиши приложение в поле JS: создай его через Vue.createApp, храни счёт в ref и смонтируй в #app.

Ожидаемая структура DOM:
#app
└── div.counter
    ├── h1 «Счётчик очков»
    ├── p.score «Очки: 0»
    └── button «+1»

При клике на кнопку счёт увеличивается на единицу, а текст в .score обновляется на «Очки: 1», «Очки: 2» и так далее.`,
      requirements: [
        'Приложение создаётся через Vue.createApp и монтируется в #app',
        'Счёт хранится в ref, а не в обычной переменной',
        'Внутри #app есть div.counter, а в нём h1 с текстом «Счётчик очков»',
        'Параграф .score показывает «Очки: 0» при старте',
        'Кнопка подписана «+1» и через @click увеличивает счёт на единицу',
        'После клика текст .score обновляется без перезагрузки страницы',
        'Монтирование проходит без ошибок в консоли',
      ],
      skills: ['vue-ref-skill', 'vue-computed-skill'],
      hints: [
        'Начни с `const { createApp, ref } = Vue`.',
        'В setup создай count = ref(0) и функцию increment, затем верни их.',
        'В шаблоне выведи count через {{ count }}, а на кнопку повесь @click.',
        'Дерево разметки: div.counter > h1 + p.score + button; в конце вызови .mount("#app").',
      ],
      starter: {
        html: `<div id="app"></div>`,
        css: `body { font-family: system-ui, sans-serif; }
.counter { padding: 16px; }
button { padding: 8px 16px; cursor: pointer; }`,
        js: `const { createApp, ref } = Vue

createApp({
  setup() {
    // создай счёт и функцию увеличения

    return {
      // верни то, что нужно шаблону
    }
  },
  template: \`
    <div class="counter">
      <!-- собери разметку счётчика -->
    </div>
  \`,
}).mount('#app')`,
      },
      tests: [
        {
          id: 't1',
          description: 'В #app отрендерен заголовок',
          check: { type: 'exists', selector: '#app h1', description: 'Внутри #app есть <h1>' },
        },
        {
          id: 't2',
          description: 'Заголовок подписан как счётчик',
          check: { type: 'text', selector: '#app h1', contains: 'Счётчик очков', description: 'h1 содержит «Счётчик очков»' },
        },
        {
          id: 't3',
          description: 'Начальное значение счёта равно нулю',
          check: { type: 'text', selector: '#app .score', contains: 'Очки: 0', description: '.score содержит «Очки: 0»' },
        },
        {
          id: 't4',
          description: 'Есть кнопка увеличения',
          check: { type: 'exists', selector: '#app button', description: 'Внутри #app есть <button>' },
        },
        {
          id: 't5',
          description: 'Разметка обёрнута в контейнер счётчика',
          check: { type: 'exists', selector: '#app .counter', description: 'Внутри #app есть div.counter' },
        },
        {
          id: 't6',
          description: 'Кнопка подписана +1',
          check: { type: 'text', selector: '#app button', contains: '+1', description: 'Текст кнопки содержит +1' },
        },
        {
          id: 't7',
          description: 'Нет ошибок в консоли',
          check: { type: 'no-console-errors', description: 'Приложение монтируется без ошибок' },
        },
      ],
      xp: 80,
      relatedLessonId: 'vue-ref-reactive',
    },
    {
      id: 'vue-ex-todo',
      title: 'Список задач',
      tech: 'vue',
      difficulty: 2,
      summary: 'Отрендери список задач с выполненными пунктами и счётчиком оставшихся через computed.',
      brief: `Собери список задач и смонтируй его в #app. В состоянии должно быть три задачи, первая уже выполнена. Через computed посчитай, сколько задач осталось.

Ожидаемая структура DOM:
#app
└── div.todo
    ├── h1 «План на день»
    ├── ul.todo-list
    │   ├── li.done «Изучить ref»
    │   ├── li «Разобраться с computed»
    │   └── li «Собрать todo-лист»
    └── p.summary «Осталось: 2»

Выполненные задачи получают класс done. Если переключить задачу, счётчик в .summary должен пересчитаться автоматически.`,
      requirements: [
        'Задачи хранятся в реактивном массиве (ref или reactive)',
        'Список рендерится через v-for, у каждого элемента уникальный :key (не индекс)',
        'Выполненная задача получает класс done',
        'Количество оставшихся задач считается через computed из массива, а не вводится вручную',
        'Клик по задаче переключает её статус, и счётчик обновляется сам',
        'При старте .summary содержит «Осталось: 2»',
        'Внутри #app есть заголовок h1 «План на день»',
        'В консоли нет ошибок',
      ],
      skills: ['vue-reactive-skill', 'vue-computed-skill'],
      hints: [
        'Опиши массив объектов вида { text, done }.',
        'Для класса используй :class="{ done: task.done }".',
        'Оставшиеся задачи: tasks.filter((task) => !task.done).length внутри computed; по клику переключай task.done.',
        'Монтируй приложение в #app и не забудь :key="task.text" в v-for.',
      ],
      starter: {
        html: `<div id="app"></div>`,
        css: `body { font-family: system-ui, sans-serif; }
.todo { padding: 16px; }
.done { text-decoration: line-through; color: #64748b; }`,
        js: `const { createApp, ref, computed } = Vue

createApp({
  setup() {
    const tasks = ref([
      // три задачи, первая выполнена
    ])

    const remaining = computed(() => {
      // посчитай оставшиеся
    })

    return { tasks, remaining }
  },
  template: \`
    <div class="todo">
      <!-- заголовок, список и счётчик -->
    </div>
  \`,
}).mount('#app')`,
      },
      tests: [
        {
          id: 't1',
          description: 'Есть список задач',
          check: { type: 'exists', selector: '#app ul.todo-list', description: 'Внутри #app есть ul.todo-list' },
        },
        {
          id: 't2',
          description: 'Отрендерены все три задачи',
          check: { type: 'count', selector: '#app ul.todo-list li', min: 3, description: 'В списке минимум три li' },
        },
        {
          id: 't3',
          description: 'Выполненная задача помечена',
          check: { type: 'exists', selector: '#app li.done', description: 'Есть li с классом done' },
        },
        {
          id: 't4',
          description: 'Счётчик показывает две оставшиеся задачи',
          check: { type: 'text', selector: '#app .summary', contains: 'Осталось: 2', description: '.summary содержит «Осталось: 2»' },
        },
        {
          id: 't5',
          description: 'Есть заголовок списка',
          check: { type: 'exists', selector: '#app h1', description: 'Внутри #app есть h1' },
        },
        {
          id: 't6',
          description: 'Заголовок соответствует заданию',
          check: { type: 'text', selector: '#app h1', contains: 'План на день', description: 'h1 содержит «План на день»' },
        },
        {
          id: 't7',
          description: 'Первая задача отмечена выполненной',
          check: { type: 'text', selector: '#app li.done', contains: 'Изучить ref', description: 'li.done содержит «Изучить ref»' },
        },
        {
          id: 't8',
          description: 'Счётчик подписан',
          check: { type: 'text', selector: '#app .summary', contains: 'Осталось:', description: '.summary содержит «Осталось:»' },
        },
        {
          id: 't9',
          description: 'Нет ошибок в консоли',
          check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' },
        },
      ],
      xp: 100,
      relatedLessonId: 'vue-computed-watch',
    },
    {
      id: 'vue-ex-router-nav',
      title: 'Навигация и динамический маршрут',
      tech: 'vue',
      difficulty: 2,
      summary: 'Настрой Vue Router: добавь маршрут товара с параметром id и ссылку, которая ведёт на него.',
      brief: `Песочница уже подключила Vue и Vue Router (глобальный объект \`VueRouter\`), а также подготовила контейнер #app.

Важно: превью живёт в изолированном iframe без собственного адреса, поэтому настоящий URL менять нельзя. Используй \`createMemoryHistory()\` и показывай текущий адрес на странице: \`<p class="url">Адрес: {{ $route.fullPath }}</p>\`.

В стартовом коде настроены маршруты главной страницы и страницы «О проекте». Доработай приложение:

- создай компонент товара, который выводит заголовок вида «Товар 7», беря число из параметра маршрута \`id\`;
- зарегистрируй маршрут \`/product/:id\`;
- добавь в навигацию ссылку на товар с id 7.

Ожидаемый DOM до клика:
#app
├── nav
│   ├── a[href="/"] «Главная»
│   ├── a[href="/about"] «О проекте»
│   └── a[href="/product/7"] «Товар 7»
├── p.url «Адрес: /»
└── h1 «Главная»

После клика по ссылке товара в .url отображается \`/product/7\`, а в h1 — «Товар 7».`,
      requirements: [
        'Зарегистрирован маршрут /product/:id',
        'Компонент товара читает id из параметров маршрута',
        'В nav есть ссылка на /product/7',
        'Адрес текущего маршрута выводится в .url',
        'После перехода h1 показывает «Товар 7»',
        'Нет ошибок в консоли',
      ],
      skills: ['vue-router-skill', 'vue-basics-skill'],
      hints: [
        'Маршрут товара описывается строкой пути с двоеточием: "/product/:id". Параметр станет доступен компоненту через $route.params.',
        'Внутри шаблона компонента используй интерполяцию {{ $route.params.id }}, а не обычный JS: в шаблоне $route доступен как свойство экземпляра.',
        'Ссылка должна вести на конкретный товар: <router-link to="/product/7">Товар 7</router-link>. RouterLink сам построит правильный href.',
        'Порядок: компонент Product → маршрут в routes → router-link в nav → покажи $route.fullPath в .url → проверь, что router-view отрисует Product после клика.',
      ],
      starter: {
        html: '<div id="app"></div>',
        css: `body { font-family: system-ui, sans-serif; padding: 16px; }
nav { display: flex; gap: 12px; margin-bottom: 8px; }
a { color: #0f766e; }
.url { font-family: monospace; color: #64748b; }`,
        js: `const { createRouter, createMemoryHistory } = VueRouter

const Home = { template: '<h1>Главная</h1>' }
const About = { template: '<h1>О проекте</h1>' }
// TODO: компонент товара должен показывать id из параметра маршрута

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/about', component: About },
    // TODO: маршрут товара с динамическим параметром id
  ],
})

const app = Vue.createApp({
  template: \`
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/about">О проекте</router-link>
      <!-- TODO: ссылка на товар 7 -->
    </nav>
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
})
app.use(router)
app.mount('#app')`,
      },
      tests: [
        { id: 't1', description: 'Есть ссылка на главную', check: { type: 'exists', selector: 'nav a[href="/"]', description: 'nav a[href="/"]' } },
        { id: 't2', description: 'Есть ссылка на страницу «О проекте»', check: { type: 'text', selector: 'nav', contains: 'О проекте', description: 'nav содержит текст «О проекте»' } },
        { id: 't3', description: 'Есть ссылка на товар 7', check: { type: 'exists', selector: 'nav a[href="/product/7"]', description: 'nav a[href="/product/7"]' } },
        { id: 't4', description: 'Клик по ссылке выполняет переход', check: { type: 'click', selector: 'nav a[href="/product/7"]', description: 'Клик по ссылке товара' } },
        { id: 't5', description: 'Адрес страницы обновился', check: { type: 'text', selector: '.url', contains: '/product/7', description: '.url содержит /product/7' } },
        { id: 't6', description: 'Отрендерен заголовок товара', check: { type: 'text', selector: '#app h1', contains: 'Товар', description: '#app h1 содержит «Товар»' } },
        { id: 't7', description: 'Показан id из параметра', check: { type: 'text', selector: '#app h1', contains: '7', description: '#app h1 содержит 7' } },
        { id: 't8', description: 'Нет ошибок выполнения', check: { type: 'no-console-errors', description: 'Консоль без ошибок' } },
      ],
      xp: 90,
      relatedLessonId: 'vue-router-pinia',
    },
    {
      id: 'vue-ex-router-query',
      title: 'Поиск через query-параметры',
      tech: 'vue',
      difficulty: 2,
      summary: 'Синхронизируй поиск по каталогу с адресом: фильтр хранится в ?q=, а список строится из маршрута.',
      brief: `Песочница подключила Vue и Vue Router (глобальные объекты \`Vue\` и \`VueRouter\`). Собери каталог фреймворков, в котором поиск живёт в URL, а не в отдельной переменной.

Важно: превью работает в изолированном iframe без собственного адреса, поэтому используй \`createMemoryHistory()\` и показывай текущий путь: \`<p class="url">Адрес: {{ $route.fullPath }}</p>\`.

Что нужно сделать:
- \`filtered\` должен быть computed, который фильтрует массив \`frameworks\` по \`route.query.q\` (регистр не важен);
- кнопка «Искать» записывает \`search\` в query через \`router.push\`, сохраняя остальные параметры;
- добавь чип-ссылку \`<router-link class="chip" :to="{ path: '/', query: { q: 'vue' } }">Vue</router-link>\`, чтобы фильтр можно было поставить одним кликом;
- после клика по чипу адрес содержит \`q=vue\`, в списке остаётся одна карточка, а счётчик показывает «Найдено: 1».

Счётчик \`.found\` и \`.url\` должны обновляться сами: они читают реактивные \`route\` и \`filtered\`.`,
      requirements: [
        'Роутер создан через createMemoryHistory()',
        'Текущий адрес выводится в .url через $route.fullPath',
        'filtered — computed, зависящий от route.query.q, а не от search',
        'Чип-ссылка .chip ставит в query значение q=vue',
        'Кнопка .search-btn записывает введённый текст в query через router.push',
        'После q=vue остаётся одна карточка и .found содержит «Найдено: 1»',
        'В консоли нет ошибок',
      ],
      skills: ['vue-router-skill', 'vue-computed-skill'],
      hints: [
        'Query приходит строкой: route.query.q может быть undefined. Нормализуй значение: (route.query.q || "").toLowerCase().',
        'filtered должен зависеть от route.query.q: computed сам пересчитается, когда роутер обновит маршрут. Если фильтровать по search, URL и список разойдутся.',
        'RouterLink принимает объект: :to="{ path: "/", query: { q: "vue" } }". Он сам соберёт href "/?q=vue", поэтому чип заработает без ручного push.',
        'Для кнопки собери новый query из route.query, положи туда search.value и вызови router.push. Пустую строку лучше удалить, чтобы адрес не заканчивался на ?q=.',
      ],
      starter: {
        html: '<div id="app"></div>',
        css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.url { font-family: monospace; color: #64748b; }
.catalog { display: grid; gap: 8px; padding: 0; list-style: none; }
.card { padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
.chip { display: inline-block; margin: 8px 0; padding: 4px 10px; border-radius: 999px; background: #d1fae5; color: #065f46; text-decoration: none; }
.search { padding: 6px 8px; }
.search-btn { padding: 6px 10px; margin-left: 4px; }`,
        js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp, ref, computed } = Vue

const frameworks = [
  { id: 'vue', title: 'Vue', note: 'реактивность и компоненты' },
  { id: 'react', title: 'React', note: 'компоненты и JSX' },
  { id: 'angular', title: 'Angular', note: 'полный фреймворк' },
  { id: 'svelte', title: 'Svelte', note: 'компилятор без рантайма' },
]

const Catalog = {
  setup() {
    const route = VueRouter.useRoute()
    const router = VueRouter.useRouter()
    const search = ref('')

    // TODO: построй filtered из frameworks и route.query.q
    const filtered = computed(() => frameworks)

    // TODO: запиши search в query маршрута
    function applySearch() {}

    return { search, filtered, applySearch }
  },
  template: \`
    <h2>Каталог фреймворков</h2>
    <input class="search" v-model="search" placeholder="Поиск..." />
    <button class="search-btn" @click="applySearch">Искать</button>
    <p class="found">Найдено: {{ filtered.length }}</p>
    <ul class="catalog">
      <li class="card" v-for="item in filtered" :key="item.id">
        {{ item.title }} — {{ item.note }}
      </li>
    </ul>
    <!-- TODO: чип-ссылка с class="chip", которая ставит q=vue -->
  \`,
}

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/', component: Catalog }],
})

const app = Vue.createApp({
  template: \`
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
})
app.use(router)
app.mount('#app')`,
      },
      tests: [
        {
          id: 't1',
          description: 'Есть поле поиска',
          check: { type: 'exists', selector: 'input.search', description: 'input.search' },
        },
        {
          id: 't2',
          description: 'Каталог отрендерил карточки',
          check: { type: 'exists', selector: '.catalog .card', description: '.catalog .card' },
        },
        {
          id: 't3',
          description: 'Есть чип-ссылка фильтра',
          check: { type: 'exists', selector: '.chip', description: '.chip' },
        },
        {
          id: 't4',
          description: 'Клик по чипу выполняет переход',
          check: { type: 'click', selector: '.chip', description: 'Клик по .chip' },
        },
        {
          id: 't5',
          description: 'Фильтр попал в адрес',
          check: { type: 'text', selector: '.url', contains: 'q=vue', description: '.url содержит q=vue' },
        },
        {
          id: 't6',
          description: 'Счётчик показывает одну найденную карточку',
          check: { type: 'text', selector: '.found', contains: 'Найдено: 1', description: '.found содержит «Найдено: 1»' },
        },
        {
          id: 't7',
          description: 'В каталоге осталась хотя бы одна карточка',
          check: { type: 'count', selector: '.catalog .card', min: 1, description: 'Минимум одна карточка после фильтрации' },
        },
        {
          id: 't8',
          description: 'Каталог показывает Vue',
          check: { type: 'text', selector: '.catalog', contains: 'Vue', description: '.catalog содержит Vue' },
        },
        {
          id: 't9',
          description: 'Нет ошибок выполнения',
          check: { type: 'no-console-errors', description: 'Консоль без ошибок' },
        },
      ],
      xp: 100,
      relatedLessonId: 'vue-router-basics',
    },
    {
      id: 'vue-ex-router-guards',
      title: 'Защищённый маршрут',
      tech: 'vue',
      difficulty: 3,
      summary: 'Закрой /admin глобальным guard-ом: без входа пользователя перенаправляй на /login.',
      brief: `Песочница подключила Vue и Vue Router. Маршруты \`/\`, \`/login\` и \`/admin\` уже объявлены, у админки есть \`meta: { requiresAuth: true }\`, а приложение стартует переходом на \`/admin\` до монтирования. Сейчас защиты нет: без guard открывается админ-панель.

Добавь глобальный \`beforeEach\`, который проверяет \`to.meta.requiresAuth\` и для неавторизованного пользователя возвращает \`/login\`. После этого стартовый переход на \`/admin\` будет отменён, а на экране появится форма входа.

Важно: превью работает в изолированном iframe, поэтому используется \`createMemoryHistory()\`, а адрес виден в \`.url\`. Не вызывай \`router.push\` внутри guard: верни адрес (строку или объект), и роутер сам выполнит редирект.

Проверка «нет текста Админ» реализуется через заголовок: на странице должен быть \`<h2>Вход</h2>\`, а не заголовок админки.`,
      requirements: [
        'Маршрут /admin объявлен с meta.requiresAuth',
        'Глобальный beforeEach проверяет meta и возвращает /login, если пользователь не вошёл',
        'Стартовая навигация на /admin заканчивается на /login',
        '.url показывает /login',
        'На странице входа есть форма .login-form с полями email и password',
        'После submit форма помечает вход и открывает /admin',
        'Приложение работает без ошибок в консоли',
      ],
      skills: ['vue-router-skill', 'vue-router-guards-skill'],
      hints: [
        'Guard регистрируется через router.beforeEach((to, from) => { ... }) до первого перехода. Он выполняется и для стартового push, и для каждого следующего.',
        'Внутри посмотри на to.meta.requiresAuth: meta доступна каждому маршруту и собирается по цепочке matched.',
        'Чтобы отменить переход и перенаправить, верни "/login" или { path: "/login", query: { redirect: to.fullPath } }. Возврат false просто отменит переход.',
        'Не вызывай router.push из guard и не возвращай "/login" для самого "/login": получится бесконечный цикл. Убедись, что push("/admin") выполняется до mount, чтобы приложение увидело уже готовый маршрут.',
      ],
      starter: {
        html: '<div id="app"></div>',
        css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.url { font-family: monospace; color: #64748b; }
.login-form { display: grid; gap: 8px; max-width: 260px; }
.login-form input, .login-form button { padding: 6px 8px; }`,
        js: `const { createRouter, createMemoryHistory } = VueRouter
const { createApp, ref } = Vue

const isLoggedIn = ref(false)

const Home = {
  template: '<h2>Главная</h2><p>Открой защищённый маршрут /admin.</p>',
}

const Login = {
  template: \`
    <h2>Вход</h2>
    <form class="login-form" @submit.prevent="submit">
      <input name="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Пароль" />
      <button type="submit">Войти</button>
    </form>
  \`,
  setup() {
    const router = VueRouter.useRouter()
    function submit() {
      isLoggedIn.value = true
      router.push('/admin')
    }
    return { submit }
  },
}

const Admin = {
  template: '<h2>Админ-панель</h2><p>Секретные настройки.</p>',
}

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/admin', component: Admin, meta: { requiresAuth: true } },
  ],
})

// TODO: добавь beforeEach с проверкой meta.requiresAuth
// и редиректом на /login

const app = Vue.createApp({
  template: \`
    <p class="url">Адрес: {{ $route.fullPath }}</p>
    <router-view />
  \`,
})

app.use(router)
// Стартуем с защищённого адреса, чтобы сразу увидеть работу guard
router.push('/admin').then(() => app.mount('#app'))`,
      },
      tests: [
        {
          id: 't1',
          description: 'Показана страница входа',
          check: { type: 'text', selector: '#app', contains: 'Вход', description: '#app содержит «Вход»' },
        },
        {
          id: 't2',
          description: 'Заголовок принадлежит странице входа, а не админке',
          check: { type: 'text', selector: '#app h2', contains: 'Вход', description: '#app h2 содержит «Вход»' },
        },
        {
          id: 't3',
          description: 'Есть форма входа',
          check: { type: 'exists', selector: 'form.login-form', description: 'form.login-form' },
        },
        {
          id: 't4',
          description: 'Есть поле email',
          check: { type: 'exists', selector: 'form.login-form input[name="email"]', description: 'input[name="email"]' },
        },
        {
          id: 't5',
          description: 'У формы два поля',
          check: { type: 'count', selector: 'form.login-form input', min: 2, description: 'Минимум два input' },
        },
        {
          id: 't6',
          description: 'Guard перенаправил на логин',
          check: { type: 'text', selector: '.url', contains: '/login', description: '.url содержит /login' },
        },
        {
          id: 't7',
          description: 'Нет ошибок выполнения',
          check: { type: 'no-console-errors', description: 'Консоль без ошибок' },
        },
      ],
      xp: 110,
      relatedLessonId: 'vue-router-guards',
    },
    {
      id: 'vue-ex-pinia-cart',
      title: 'Корзина на Pinia',
      tech: 'vue',
      difficulty: 2,
      summary:
        'Собери setup-store корзины на настоящем Pinia: state, геттеры и действие, а затем отрендери его в #app.',
      brief: `Песочница подключила Vue, Vue Router и Pinia (глобальные объекты \`Vue\`, \`VueRouter\`, \`Pinia\`). Собери корзину как setup-store через \`defineStore('cart', () => { ... })\`.

В стартовом коде уже есть:
- \`items\` — ref с массивом двух товаров;
- \`count\` — геттер количества;
- \`total\` и \`addItem\` с TODO;
- подключение \`createPinia()\` к приложению.

Доработай store:
- \`total\` считает сумму цен всех товаров;
- \`addItem\` добавляет товар \`{ id: 3, title: 'Курс Router', price: 300 }\`.

Ожидаемый DOM до клика:
#app
└── div.cart
    ├── h2 «Корзина»
    ├── ul.cart-list с двумя li
    ├── p.count «Товаров: 2»
    ├── p.total «Итого: 900 ₽»
    └── button.add «Добавить товар»

После клика по кнопке: три li, \`.count\` показывает «Товаров: 3», а \`.total\` — «Итого: 1200 ₽».`,
      requirements: [
        'Store создан через defineStore в setup-стиле',
        'createPinia() подключён к приложению',
        'total — computed, который суммирует цены, а не вписанное число',
        'addItem добавляет товар с id 3, названием «Курс Router» и ценой 300',
        'После клика .count содержит «Товаров: 3»',
        'После клика .total содержит «Итого: 1200»',
        'Приложение монтируется без ошибок в консоли',
      ],
      skills: ['vue-pinia-basics-skill', 'vue-computed-skill'],
      hints: [
        'В setup-store state объявляется через ref, а геттеры — через computed: Pinia сама развернёт их при доступе cart.total.',
        'Внутри store к ref обращаются через .value: items.value.reduce((sum, item) => sum + item.price, 0).',
        'Действие меняет state: items.value.push({ id: 3, title: "Курс Router", price: 300 }).',
        'В шаблоне store ведёт себя как объект: cart.items, cart.total. Деструктуризация const { total } = cart потеряла бы реактивность — для неё нужен storeToRefs.',
      ],
      starter: {
        html: '<div id="app"></div>',
        css: `body { font-family: system-ui, sans-serif; }
.cart { padding: 16px; }
.cart-list { padding-left: 20px; }
button { padding: 8px 16px; cursor: pointer; }`,
        js: `const { createApp, ref, computed } = Vue
const { createPinia, defineStore } = Pinia

const useCartStore = defineStore('cart', () => {
  const items = ref([
    { id: 1, title: 'Курс Vue', price: 500 },
    { id: 2, title: 'Курс Pinia', price: 400 },
  ])

  const count = computed(() => items.value.length)
  const total = computed(() => {
    // TODO: посчитай сумму цен
  })

  function addItem() {
    // TODO: добавь товар { id: 3, title: 'Курс Router', price: 300 }
  }

  return { items, count, total, addItem }
})

createApp({
  setup() {
    const cart = useCartStore()
    return { cart }
  },
  template: \`
    <div class="cart">
      <h2>Корзина</h2>
      <ul class="cart-list">
        <li v-for="item in cart.items" :key="item.id">
          {{ item.title }} — {{ item.price }} ₽
        </li>
      </ul>
      <p class="count">Товаров: {{ cart.count }}</p>
      <p class="total">Итого: {{ cart.total }} ₽</p>
      <button class="add" @click="cart.addItem">Добавить товар</button>
    </div>
  \`,
})
  .use(createPinia())
  .mount('#app')`,
      },
      tests: [
        { id: 't1', description: 'Корзина отрендерена', check: { type: 'exists', selector: '#app .cart', description: '#app .cart' } },
        { id: 't2', description: 'Счётчик показывает два товара', check: { type: 'text', selector: '#app .count', contains: 'Товаров: 2', description: '.count содержит «Товаров: 2»' } },
        { id: 't3', description: 'Сумма двух товаров', check: { type: 'text', selector: '#app .total', contains: 'Итого: 900', description: '.total содержит «Итого: 900»' } },
        { id: 't4', description: 'В списке два товара', check: { type: 'count', selector: '#app .cart-list li', min: 2, description: 'Минимум два li' } },
        { id: 't5', description: 'Клик по кнопке добавления', check: { type: 'click', selector: '#app button.add', description: 'Клик по button.add' } },
        { id: 't6', description: 'Счётчик вырос до трёх', check: { type: 'text', selector: '#app .count', contains: 'Товаров: 3', description: '.count содержит «Товаров: 3»' } },
        { id: 't7', description: 'Сумма пересчиталась', check: { type: 'text', selector: '#app .total', contains: 'Итого: 1200', description: '.total содержит «Итого: 1200»' } },
        { id: 't8', description: 'В списке три товара', check: { type: 'count', selector: '#app .cart-list li', min: 3, description: 'Минимум три li' } },
        { id: 't9', description: 'Нет ошибок в консоли', check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' } },
      ],
      xp: 100,
      relatedLessonId: 'vue-pinia-basics',
    },
    {
      id: 'vue-ex-ts-card',
      title: 'Типизированная карточка пользователя',
      tech: 'vue',
      difficulty: 2,
      summary:
        'Опиши контракт пользователя через JSDoc-типы и реализуй функции, которые проверяет TypeScript-подобный контракт.',
      brief: `Песочница исполняет JavaScript, поэтому типы здесь описаны JSDoc-комментариями: TypeScript и редактор понимают их так же, как обычный синтаксис. В настоящем \`.vue\`-файле это было бы \`<script setup lang="ts">\` с \`defineProps<User>()\`.

Дана форма:
\`{ id: number, name: string, role: 'admin' | 'student', active: boolean }\`

Реализуй две функции:
- \`describeUser(user)\` возвращает строку \`Имя (роль) — активен\`, если \`active\`, и \`Имя (роль) — заблокирован\` иначе. Например: \`Ада (admin) — активен\`.
- \`isAdmin(user)\` возвращает \`true\`, только если роль администратора.

Компонент уже выводит список \`.user-card\`: у каждой карточки есть \`data-role\`, текст из describeUser и бейдж «админ» для администратора. Тебе осталось заполнить функции: шаблон и данные менять не нужно.`,
      requirements: [
        'describeUser возвращает «Имя (роль) — активен» для active: true',
        'describeUser возвращает «Имя (роль) — заблокирован» для active: false',
        'isAdmin возвращает true для роли admin',
        'isAdmin возвращает false для роли student',
        'Отрендерено минимум две карточки .user-card',
        'У администратора есть бейдж .badge',
        'Нет ошибок в консоли',
      ],
      skills: ['vue-typescript-basics-skill', 'vue-components-skill'],
      hints: [
        'JSDoc @param {User} user описывает вход, @returns {string} — выход. Редактор подсказывает поля user из @typedef.',
        'Строка собирается конкатенацией или шаблонным литералом: user.name + " (" + user.role + ")" и дальше условие по active.',
        'isAdmin — это проверка user.role === "admin". В TypeScript такой предикат мог бы быть value is Admin.',
        'Шаблон вызывает твои функции для каждого пользователя: если describeUser вернёт undefined, текст карточки будет пустым, а бейдж не появится при неверном isAdmin.',
      ],
      starter: {
        html: '<div id="app"></div>',
        css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.users { list-style: none; padding: 0; display: grid; gap: 8px; max-width: 320px; }
.user-card { padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
.badge { margin-left: 8px; padding: 2px 8px; border-radius: 999px; background: #d1fae5; color: #065f46; font-size: 12px; }`,
        js: `const { createApp, ref } = Vue

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 * @property {'admin' | 'student'} role
 * @property {boolean} active
 */

/**
 * Опиши пользователя одной строкой.
 * @param {User} user
 * @returns {string}
 */
function describeUser(user) {
  // TODO: "Имя (роль) — активен" или "Имя (роль) — заблокирован"
}

/**
 * Проверь, что пользователь администратор.
 * @param {User} user
 * @returns {boolean}
 */
function isAdmin(user) {
  // TODO
}

createApp({
  setup() {
    const users = ref([
      { id: 1, name: 'Ада', role: 'admin', active: true },
      { id: 2, name: 'Грейс', role: 'student', active: false },
    ])
    return { users, describeUser, isAdmin }
  },
  template: \`
    <h2>Команда</h2>
    <ul class="users">
      <li
        v-for="user in users"
        :key="user.id"
        class="user-card"
        :data-role="user.role"
      >
        {{ describeUser(user) }}
        <span v-if="isAdmin(user)" class="badge">админ</span>
      </li>
    </ul>
  \`,
}).mount('#app')`,
      },
      tests: [
        { id: 't1', description: 'Есть карточки пользователей', check: { type: 'exists', selector: '#app .user-card', description: '#app .user-card' } },
        { id: 't2', description: 'Отрендерены обе карточки', check: { type: 'count', selector: '#app .user-card', min: 2, description: 'Минимум две карточки' } },
        { id: 't3', description: 'У администратора есть бейдж', check: { type: 'exists', selector: '#app .user-card .badge', description: '.user-card .badge' } },
        { id: 't4', description: 'Карточка описывает имя и роль', check: { type: 'text', selector: '#app .users', contains: 'Ада (admin)', description: '.users содержит «Ада (admin)»' } },
        {
          id: 't5',
          description: 'describeUser для активного админа',
          check: {
            type: 'js-call',
            functionName: 'describeUser',
            args: [{ id: 1, name: 'Ада', role: 'admin', active: true }],
            expected: 'Ада (admin) — активен',
            description: 'describeUser({ active: true }) → «Ада (admin) — активен»',
          },
        },
        {
          id: 't6',
          description: 'describeUser для заблокированного студента',
          check: {
            type: 'js-call',
            functionName: 'describeUser',
            args: [{ id: 2, name: 'Грейс', role: 'student', active: false }],
            expected: 'Грейс (student) — заблокирован',
            description: 'describeUser({ active: false }) → «Грейс (student) — заблокирован»',
          },
        },
        {
          id: 't7',
          description: 'isAdmin узнаёт администратора',
          check: {
            type: 'js-call',
            functionName: 'isAdmin',
            args: [{ id: 1, name: 'Ада', role: 'admin', active: true }],
            expected: true,
            description: 'isAdmin({ role: "admin" }) → true',
          },
        },
        {
          id: 't8',
          description: 'isAdmin не путает студента с админом',
          check: {
            type: 'js-call',
            functionName: 'isAdmin',
            args: [{ id: 2, name: 'Грейс', role: 'student', active: false }],
            expected: false,
            description: 'isAdmin({ role: "student" }) → false',
          },
        },
        { id: 't9', description: 'Нет ошибок в консоли', check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' } },
      ],
      xp: 100,
      relatedLessonId: 'vue-typescript-basics',
    },
    {
      id: 'vue-ex-api-states',
      title: 'Состояния ответа API',
      tech: 'vue',
      difficulty: 2,
      summary:
        'Реализуй обработчик ответа сервера: success, empty и error, а затем проверь его на мок-API в интерфейсе.',
      brief: `Настоящий fetch в песочнице запрещён политикой безопасности (\`connect-src none\`), поэтому сервер имитируется функцией \`mockFetch(url)\`: она возвращает объект с \`ok\`, \`status\` и методом \`json()\`.

Реализуй глобальную функцию \`handleResponse(response)\` (объявлена через function, поэтому доступна как window.handleResponse). Она принимает \`{ ok, status, data }\` и возвращает объект состояния \`{ status, message, items }\` по правилам:
- \`ok === false\` → \`{ status: 'error', message: 'Ошибка ' + status, items: [] }\`;
- \`ok === true\` и \`data\` — пустой массив → \`{ status: 'empty', message: 'Данных нет', items: [] }\`;
- \`ok === true\` и в \`data\` есть элементы → \`{ status: 'success', message: 'Загружено: ' + data.length, items: data }\`.

Интерфейс уже вызывает твой обработчик в \`load(url)\` и показывает \`state.message\` в \`.state\`, а \`state.items\` — списком \`.list\`. Кнопки «Загрузить уроки», «Пустой ответ» и «Ошибка» бьют по разным мок-адресам.`,
      requirements: [
        'handleResponse возвращает success с сообщением «Загружено: N» и исходными items',
        'Пустой массив данных даёт status empty и сообщение «Данных нет»',
        'Ответ с ok: false даёт status error и сообщение «Ошибка <код>»',
        'Для ошибки items всегда пустой массив',
        'Кнопка «Загрузить уроки» показывает «Загружено: 2» и два элемента списка',
        'Кнопка «Пустой ответ» показывает «Данных нет»',
        'Кнопка «Ошибка» показывает «Ошибка 500»',
        'Нет ошибок в консоли',
      ],
      skills: ['vue-api-fetching-skill', 'vue-watch-skill'],
      hints: [
        'Начни с ветки ошибки: if (!response.ok) return { status: "error", message: "Ошибка " + response.status, items: [] }.',
        'Для успешного ответа проверь длину: const items = response.data || []; если items.length === 0, верни empty.',
        'Не мутируй response.data: верни его как items (или копию [...items]) и посчитай message из длины.',
        'handleResponse должна быть объявлена как function, а не const: тогда она станет глобальной и проверка js-call её найдёт.',
      ],
      starter: {
        html: '<div id="app"></div>',
        css: `body { font-family: system-ui, sans-serif; padding: 16px; }
button { margin-right: 6px; padding: 6px 10px; cursor: pointer; }
.state { font-weight: 600; }
.list { margin-top: 8px; }`,
        js: `const { createApp, ref } = Vue

// Настоящий fetch в песочнице запрещён, поэтому сервер имитируется.
function mockFetch(url) {
  if (url === '/api/lessons') {
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () =>
        Promise.resolve([
          { id: 1, title: 'Основы Vue' },
          { id: 2, title: 'Vue Router' },
        ]),
    })
  }
  if (url === '/api/empty') {
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    })
  }
  return Promise.resolve({
    ok: false,
    status: 500,
    json: () => Promise.resolve({ message: 'Сервер упал' }),
  })
}

/**
 * Преврати ответ сервера в состояние экрана.
 * @param {{ ok: boolean, status: number, data?: Array<{ id: number, title: string }> }} response
 * @returns {{ status: 'success' | 'error' | 'empty', message: string, items: Array<{ id: number, title: string }> }}
 */
function handleResponse(response) {
  // TODO: верни объект состояния по правилам из задания
  return { status: 'idle', message: 'Ожидание', items: [] }
}

createApp({
  setup() {
    const state = ref({ status: 'idle', message: 'Ожидание', items: [] })

    async function load(url) {
      const response = await mockFetch(url)
      const data = await response.json()
      state.value = handleResponse({ ok: response.ok, status: response.status, data })
    }

    return { state, load }
  },
  template: \`
    <div class="api-demo">
      <button class="load" @click="load('/api/lessons')">Загрузить уроки</button>
      <button class="load-empty" @click="load('/api/empty')">Пустой ответ</button>
      <button class="load-error" @click="load('/api/missing')">Ошибка</button>
      <p class="state">{{ state.message }}</p>
      <ul class="list">
        <li v-for="item in state.items" :key="item.id">{{ item.title }}</li>
      </ul>
    </div>
  \`,
}).mount('#app')`,
      },
      tests: [
        {
          id: 't1',
          description: 'Успешный ответ',
          check: {
            type: 'js-call',
            functionName: 'handleResponse',
            args: [{ ok: true, status: 200, data: [{ id: 1, title: 'Vue' }, { id: 2, title: 'Router' }] }],
            expected: { status: 'success', message: 'Загружено: 2', items: [{ id: 1, title: 'Vue' }, { id: 2, title: 'Router' }] },
            description: 'handleResponse({ ok: true, data: [2 элемента] }) → success',
          },
        },
        {
          id: 't2',
          description: 'Пустой ответ',
          check: {
            type: 'js-call',
            functionName: 'handleResponse',
            args: [{ ok: true, status: 200, data: [] }],
            expected: { status: 'empty', message: 'Данных нет', items: [] },
            description: 'handleResponse({ ok: true, data: [] }) → empty',
          },
        },
        {
          id: 't3',
          description: 'Ошибка сервера',
          check: {
            type: 'js-call',
            functionName: 'handleResponse',
            args: [{ ok: false, status: 500 }],
            expected: { status: 'error', message: 'Ошибка 500', items: [] },
            description: 'handleResponse({ ok: false, status: 500 }) → error',
          },
        },
        {
          id: 't4',
          description: 'Ошибка авторизации',
          check: {
            type: 'js-call',
            functionName: 'handleResponse',
            args: [{ ok: false, status: 401 }],
            expected: { status: 'error', message: 'Ошибка 401', items: [] },
            description: 'handleResponse({ ok: false, status: 401 }) → error',
          },
        },
        { id: 't5', description: 'Интерфейс отрендерен', check: { type: 'exists', selector: '#app .api-demo', description: '#app .api-demo' } },
        { id: 't6', description: 'Клик по кнопке загрузки', check: { type: 'click', selector: '#app button.load', description: 'Клик по button.load' } },
        { id: 't7', description: 'Показано успешное состояние', check: { type: 'text', selector: '#app .state', contains: 'Загружено: 2', description: '.state содержит «Загружено: 2»' } },
        { id: 't8', description: 'Список заполнен данными', check: { type: 'count', selector: '#app .list li', min: 2, description: 'Минимум два li' } },
        { id: 't9', description: 'Клик по пустому ответу', check: { type: 'click', selector: '#app button.load-empty', description: 'Клик по button.load-empty' } },
        { id: 't10', description: 'Показано пустое состояние', check: { type: 'text', selector: '#app .state', contains: 'Данных нет', description: '.state содержит «Данных нет»' } },
        { id: 't11', description: 'Клик по ошибочному запросу', check: { type: 'click', selector: '#app button.load-error', description: 'Клик по button.load-error' } },
        { id: 't12', description: 'Показана ошибка', check: { type: 'text', selector: '#app .state', contains: 'Ошибка 500', description: '.state содержит «Ошибка 500»' } },
        { id: 't13', description: 'Нет ошибок в консоли', check: { type: 'no-console-errors', description: 'Приложение работает без ошибок' } },
      ],
      xp: 110,
      relatedLessonId: 'vue-api-fetching',
    },
  ],
}
