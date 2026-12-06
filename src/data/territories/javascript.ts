import type { TerritoryBundle } from '@/types'

export const javascriptBundle: TerritoryBundle = {
  territory: {
    id: 'javascript',
    order: 3,
    title: 'JavaScript',
    subtitle: 'Программирование',
    description:
      'Язык поведения и логики: переменные, структуры данных, DOM, события и асинхронность. Здесь страница перестаёт быть статичной и начинает реагировать на действия пользователя.',
    lore:
      'Третья территория мира, известная как Кузница Логики. Каменное Основание дало ей форму, Долина Стилей одела в краски, а здесь механизмы начинают двигаться. В Кузнице не рисуют картинки — здесь придумывают причины и следствия: каждое правило превращается в действие, каждый выбор запускает цепочку последствий. Ошибка не портит внешний вид, она ломает механизм, поэтому кузнецы ценят терпение выше скорости, а ясность выше хитрости.',
    difficulty: 3,
    color: '#facc15',
    accent: '#fde047',
    icon: 'bolt',
  },
  modules: [
    {
      id: 'js-basics',
      territoryId: 'javascript',
      title: 'Основы языка',
      summary: 'Переменные, типы, операторы, условия, циклы, функции и области видимости.',
      level: 'base',
      skills: ['js-variables-skill', 'js-operators-skill', 'js-loops-skill', 'js-functions-skill', 'js-scope-skill', 'js-module-system-skill'],
    },
    {
      id: 'js-data',
      territoryId: 'javascript',
      title: 'Данные и структуры',
      summary: 'Массивы, объекты, деструктуризация, spread/rest, замыкания и контекст this.',
      level: 'middle',
      skills: ['js-arrays-skill', 'js-objects-skill', 'js-closures-skill', 'js-array-basics-skill', 'js-array-iteration-skill', 'js-array-methods-skill', 'js-array-sort-skill', 'js-object-deep-skill'],
    },
    {
      id: 'js-dom',
      territoryId: 'javascript',
      title: 'DOM и события',
      summary: 'Поиск и создание элементов, события, делегирование, формы и модули.',
      level: 'middle',
      skills: ['js-dom-skill', 'js-events-skill', 'js-modules-skill'],
    },
    {
      id: 'js-async',
      territoryId: 'javascript',
      title: 'Асинхронность',
      summary: 'Promise, async/await, Fetch API, обработка ошибок, JSON и основы HTTP.',
      level: 'advanced',
      skills: ['js-promises-skill', 'js-async-skill', 'js-errors-skill', 'js-http-skill', 'js-promise-deep-skill', 'js-fetch-skill'],
    },
  ],
  lessons: [
    {
      id: 'js-variables-types',
      moduleId: 'js-basics',
      territoryId: 'javascript',
      title: 'Переменные и типы данных',
      summary: 'let, const и var, примитивные типы, typeof и осторожное обращение с операторами.',
      duration: 20,
      goals: [
        'Осознанно выбирать между let и const',
        'Различать примитивные типы и объекты',
        'Понимать приведение типов и оператор ===',
        'Называть переменные так, чтобы код читался',
      ],
      sections: [
        {
          type: 'text',
          title: 'JavaScript оживляет страницу',
          body: `HTML задаёт структуру, CSS оформляет её, а JavaScript отвечает за **поведение**: реакцию на клики, изменение содержимого, работу с данными и сетевыми запросами. Код исполняется в браузере или на сервере через Node.js, а переменные служат именованными ячейками памяти, к которым ты обращаешься по имени.

В этом уроке мы соберём фундамент: научимся объявлять переменные, различать типы и понимать, когда JavaScript незаметно приводит одно значение к другому.`,
        },
        {
          type: 'code',
          title: 'let и const',
          language: 'javascript',
          code: `let score = 0
const player = 'Аня'

score = score + 10 // let разрешает новое значение
// player = 'Игорь' // ошибка: const нельзя переназначить

console.log(score, player)`,
          caption: 'const запрещает переназначать саму переменную, но не делает неизменяемым объект, на который она указывает.',
        },
        {
          type: 'table',
          title: 'Типы значений',
          head: ['Тип', 'Пример', 'Особенность'],
          rows: [
            ['string', "'Кузница'", 'Текст в кавычках: одинарных, двойных или обратных.'],
            ['number', '42, 3.14, NaN', 'Одно числовое значение, включая Infinity и NaN.'],
            ['boolean', 'true, false', 'Результат логических операций и условий.'],
            ['undefined', 'let x', 'Значение не присвоено.'],
            ['null', 'null', 'Намеренное отсутствие значения.'],
            ['symbol', "Symbol('id')", 'Уникальный идентификатор.'],
            ['bigint', '10n', 'Целые числа произвольной длины.'],
            ['object', "{ name: 'Аня' }, [1, 2]", 'Объекты, массивы, функции и Date.'],
          ],
        },
        {
          type: 'warning',
          title: 'const не замораживает объект',
          body: `Объект, объявленный через \`const\`, нельзя заменить другим значением, но его свойства менять можно: \`const hero = { hp: 10 }\`, затем \`hero.hp = 5\` — допустимо, а \`hero = { hp: 5 }\` — ошибка.

Если нужна настоящая неизменяемость, создавай новую копию через spread, а \`Object.freeze\` используй только для поверхностной защиты.`,
        },
        {
          type: 'text',
          title: 'Операторы: не только арифметика',
          body: `Операторы делятся на группы: арифметические (\`+\`, \`-\`, \`*\`, \`/\`, \`%\`, \`**\`), сравнения (\`===\`, \`!==\`, \`<\`, \`>\`), логические (\`&&\`, \`||\`, \`!\`, \`??\`) и присваивания (\`+=\`, \`-=\`).

Для сравнения почти всегда используй **строгое** \`===\`: оно не приводит типы. Нестрогое \`==\` сначала преобразует значения, и результат бывает неожиданным: например, \`0 == ''\` истинно.`,
        },
        {
          type: 'code',
          title: 'Как ведут себя операторы',
          language: 'javascript',
          code: `console.log(2 + 3)        // 5
console.log('2' + 3)      // '23'
console.log('2' - 3)      // -1
console.log(2 == '2')     // true
console.log(2 === '2')    // false
console.log(null ?? 'запасное значение') // 'запасное значение'`,
          caption: 'Плюс со строкой выполняет конкатенацию, а остальные арифметические операторы пытаются привести значение к числу.',
        },
        {
          type: 'mistake',
          title: 'Значение из input — всегда строка',
          body: `\`input.value\` возвращает строку, даже если поле имеет \`type="number"\` и выглядит числом. Поэтому \`'42' + 1\` даст \`'421'\`, а не \`43\`. Преобразуй явно через \`Number(value)\` и проверяй результат на \`NaN\` перед вычислениями.`,
        },
        {
          type: 'demo',
          title: 'Демонстрация: разведка типов',
          description: 'typeof показывает тип значения, но у null и массивов есть исторические особенности.',
          html: `<h3>Разведка типов</h3>
<pre id="out"></pre>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
#out { background: #0f172a; color: #fde047; padding: 12px; border-radius: 8px; line-height: 1.6; }`,
          js: `const values = [42, '42', true, null, undefined, [1, 2], { a: 1 }]
const out = document.getElementById('out')

out.textContent = values
  .map((value) => typeof value + ' -> ' + String(value))
  .join('\\n')`,
        },
        {
          type: 'tip',
          title: 'Именование',
          body: `Имя переменной отвечает на вопрос «что здесь лежит?»: \`userName\`, \`totalPrice\`, \`isLoading\`. Избегай \`data\`, \`temp\`, \`x2\` без причины. Хорошее имя экономит комментарий.`,
        },
        {
          type: 'text',
          title: 'Переменная — это подписанная ячейка',
          body: `Переменная — это имя, под которым JavaScript хранит значение. Представь ряд пронумерованных ячеек: вместо номера ты даёшь ячейке подпись \`score\` и потом обращаешься к ней по этой подписи. Объявление \`let score\` создаёт ячейку, оператор \`=\` кладёт в неё значение, а чтение \`score + 1\` забирает его обратно.

JavaScript **динамически типизирован**: тип принадлежит значению, а не переменной. Одна и та же ячейка может сначала хранить число, а потом строку: \`let x = 1\`, затем \`x = 'один'\` — это допустимо, хотя обычно так делать не стоит. \`const\` запрещает лишь переназначить саму ячейку; содержимое объекта по ней менять можно.

\`var\` работает иначе: он виден во всей функции, а не в блоке, и поднимается к началу. В новом коде его не используют: \`let\` и \`const\` предсказуемее.`,
        },
        {
          type: 'compare',
          title: 'Примитив против объекта',
          left: {
            title: 'Примитив',
            body: 'Число, строка, boolean, null, undefined, symbol и bigint. Значение хранится целиком, копируется по значению и сравнивается по значению.',
            code: `let a = 5
let b = a
b = 10
// a осталось 5`,
          },
          right: {
            title: 'Объект',
            body: 'Объект, массив, функция. Переменная хранит ссылку на объект в памяти: копия ссылки указывает на те же данные, а сравнение проверяет, один ли это объект.',
            code: `const a = { hp: 5 }
const b = a
b.hp = 10
// a.hp тоже 10`,
          },
        },
        {
          type: 'warning',
          title: 'NaN не равен даже самому себе',
          body: `\`NaN\` расшифровывается как «not a number», но \`typeof NaN\` возвращает \`'number'\`: это числовой результат неудачной операции, например \`Number('abc')\` или \`0 / 0\`. Любое сравнение с ним даёт \`false\`, в том числе \`NaN === NaN\`, поэтому проверять нужно через \`Number.isNaN(value)\`. Глобальный \`isNaN('abc')\` сначала приводит аргумент к числу и вернёт \`true\`; \`Number.isNaN('abc')\` честно вернёт \`false\`, потому что строка — не NaN.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор: как тип влияет на оператор',
          language: 'javascript',
          code: `let score = 10
const player = 'Аня'

score = score + 5
const bonus = '5'

console.log(score + bonus)
console.log(score - bonus)
console.log(typeof bonus)`,
          steps: [
            {
              title: 'Объявление',
              lines: [1, 2],
              body: 'Создаются две переменные: `score` получает число 10, `player` — строку. `let` разрешит позже присвоить новое значение, `const` — нет.',
            },
            {
              title: 'Присваивание и новая строка',
              lines: [4, 5],
              body: 'Справа от `=` сначала вычисляется `score + 5` (10 + 5), затем результат 15 записывается обратно в `score`. В `bonus` лежит строка `\'5\'`: кавычки делают её текстом, хотя она выглядит как число.',
            },
            {
              title: 'Плюс склеивает',
              lines: [7],
              body: 'Один из операндов — строка, поэтому число 15 превращается в `\'15\'` и происходит конкатенация: `\'155\'`. Это не сложение.',
            },
            {
              title: 'Минус считает',
              lines: [8],
              body: 'Оператор `-` определён только для чисел, поэтому `\'5\'` приводится к 5. Получается 10. Один и тот же операнд ведёт себя по-разному в зависимости от оператора.',
            },
            {
              title: 'typeof смотрит на значение',
              lines: [9],
              body: 'Возвращается `\'string\'`, потому что тип принадлежит значению `\'5\'`, а не имени `bonus`. Если бы там лежало число 5, результат был бы `\'number\'`.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что напечатает код в консоли?',
          code: `const a = '10'
const b = 10

console.log(a + b)
console.log(a - b)`,
          language: 'javascript',
          options: ['1010, затем 0', '20, затем 0', '1010, затем NaN', 'NaN, затем 0'],
          correct: 0,
          explanation: `Плюс со строкой склеивает: \`'10' + 10\` даёт \`'1010'\`. Минус приводит оба операнда к числу: \`10 - 10 = 0\`. Одна и та же пара значений ведёт себя по-разному.`,
        },
      ],
      quiz: [
        {
          id: 'js-variables-types-q1',
          question: 'Какое объявление позволит позже присвоить переменной новое значение?',
          options: ['const', 'let', 'final', 'static'],
          correct: 1,
          explanation: 'let разрешает переназначение, const — нет. var тоже разрешает, но в списке его нет и он устарел.',
        },
        {
          id: 'js-variables-types-q2',
          question: 'Что вернёт typeof null?',
          options: ['"null"', '"object"', '"undefined"', '"boolean"'],
          correct: 1,
          explanation: 'Историческая особенность языка: typeof null возвращает "object", хотя null не является объектом.',
        },
        {
          id: 'js-variables-types-q3',
          question: 'Какое сравнение не приводит типы?',
          options: ['==', '===', '!=', '<'],
          correct: 1,
          explanation: '=== сравнивает и значение, и тип. == перед сравнением выполняет приведение.',
        },
      ],
      skills: ['js-variables-skill'],
      prerequisites: [],
      xp: 40,
    },
    {
      id: 'js-control-flow',
      moduleId: 'js-basics',
      territoryId: 'javascript',
      title: 'Условия и циклы',
      summary: 'Ветвление, truthy/falsy, четыре вида циклов и то, как не поймать бесконечный цикл.',
      duration: 22,
      goals: [
        'Писать читаемые условия и избегать глубокой вложенности',
        'Понимать, какие значения считаются ложными',
        'Выбирать подходящий цикл для задачи',
        'Останавливать цикл вовремя',
      ],
      sections: [
        {
          type: 'text',
          title: 'Код принимает решения',
          body: `Программа отличается от разметки тем, что умеет выбирать: выполнить один блок кода или другой. Ветвление строится на логических выражениях, а циклы повторяют действие, пока условие остаётся истинным.

Главная мысль урока: **условие должно быть понятным**, а тело цикла должно приближать цикл к завершению.`,
        },
        {
          type: 'code',
          title: 'if, тернарный оператор и switch',
          language: 'javascript',
          code: `const hour = 14

if (hour < 6) {
  console.log('Ночь')
} else if (hour < 12) {
  console.log('Утро')
} else if (hour < 18) {
  console.log('День')
} else {
  console.log('Вечер')
}

const partOfDay = hour < 12 ? 'до полудня' : 'после полудня'

const role = 'mentor'
switch (role) {
  case 'admin':
    console.log('Полный доступ')
    break
  case 'mentor':
    console.log('Доступ к проверке работ')
    break
  default:
    console.log('Обычный доступ')
}`,
          caption: 'Тернарный оператор хорош для короткого выбора. switch удобен для набора равноправных вариантов.',
        },
        {
          type: 'note',
          title: 'Truthy и falsy',
          body: `В логическом контексте ложными считаются только шесть значений: \`false\`, \`0\`, \`''\`, \`null\`, \`undefined\` и \`NaN\`. Всё остальное истинно, включая строку \`'0'\` и пустой массив \`[]\`. Поэтому не полагайся на «пустоту» без явной проверки: \`if (items.length)\` надёжнее, чем \`if (items)\`.`,
        },
        {
          type: 'code',
          title: 'Четыре способа повторять',
          language: 'javascript',
          code: `for (let i = 0; i < 3; i++) {
  console.log('шаг', i)
}

const fruits = ['яблоко', 'груша']
for (const fruit of fruits) {
  console.log(fruit) // значения
}

const user = { name: 'Аня', role: 'mentor' }
for (const key in user) {
  console.log(key, user[key]) // ключи
}

let energy = 3
while (energy > 0) {
  energy--
}`,
          caption: 'for...of перебирает значения, for...in — ключи. Для массивов почти всегда нужен первый.',
        },
        {
          type: 'table',
          title: 'Какой цикл выбрать',
          head: ['Конструкция', 'Когда уместна'],
          rows: [
            ['for', 'Известное число шагов или нужен индекс элемента.'],
            ['for...of', 'Перебор значений массива, строки, Map или Set.'],
            ['for...in', 'Перебор ключей объекта. Для массивов не использовать.'],
            ['while', 'Повтор, пока условие истинно; число шагов заранее неизвестно.'],
            ['do...while', 'Тело должно выполниться хотя бы один раз.'],
          ],
        },
        {
          type: 'mistake',
          title: 'Бесконечный цикл и выход за границы',
          body: `Условие цикла должно когда-то стать ложным. Если внутри \`while\` не менять переменную условия, страница зависнет. Вторая классика — граница: \`i < array.length\` безопасно, а \`i <= array.length\` даст \`undefined\` на последнем шаге. Для аварийного выхода из цикла есть \`break\`, для пропуска шага — \`continue\`.`,
        },
        {
          type: 'demo',
          title: 'Демонстрация: FizzBuzz',
          description: 'Введи предел и посмотри, как условия внутри цикла выбирают текст для каждого числа.',
          html: `<label for="limit">Числа до:</label>
<input id="limit" type="number" value="15" min="1" max="30" />
<button id="run" type="button">Построить</button>
<ul id="out"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input { width: 70px; padding: 4px; }
button { margin-left: 8px; padding: 6px 10px; }
li { margin: 2px 0; }`,
          js: `const run = document.getElementById('run')
const out = document.getElementById('out')

run.addEventListener('click', () => {
  const limit = Number(document.getElementById('limit').value)
  out.innerHTML = ''
  for (let i = 1; i <= limit; i++) {
    const item = document.createElement('li')
    if (i % 15 === 0) item.textContent = i + ' — FizzBuzz'
    else if (i % 3 === 0) item.textContent = i + ' — Fizz'
    else if (i % 5 === 0) item.textContent = i + ' — Buzz'
    else item.textContent = String(i)
    out.appendChild(item)
  }
})`,
        },
        {
          type: 'steps',
          title: 'Как выбрать конструкцию',
          items: [
            {
              title: 'Один из двух вариантов',
              body: 'Обычный if/else, а для короткого выражения — тернарный оператор.',
            },
            {
              title: 'Несколько равноправных вариантов',
              body: 'switch или объект-словарь, если значений много.',
            },
            {
              title: 'Пройти по коллекции',
              body: 'for...of, если нужны значения, или forEach, если коллекция уже массив.',
            },
            {
              title: 'Повторять до результата',
              body: 'while с условием, которое меняется внутри тела.',
            },
            {
              title: 'Ранний выход',
              body: 'guard clause: проверь крайний случай сверху и вернись, не углубляя вложенность.',
            },
          ],
        },
        {
          type: 'tip',
          title: 'Сначала предусловия',
          body: `Вместо вложенных \`if\` проверяй крайние случаи сверху и выходи рано: \`if (!user) return\`, \`if (!user.active) return\`. Основная логика останется на одном уровне вложенности и будет читаться сверху вниз.`,
        },
        {
          type: 'text',
          title: 'Как if принимает решение',
          body: `Условие в скобках — это обычное выражение. JavaScript сначала вычисляет его, затем приводит результат к boolean по правилам truthy/falsy и выполняет **только одну** ветку: либо блок \`if\`, либо \`else\`.

Фигурные скобки создают блок с собственной областью видимости. Если их опустить, к условию относится ровно одна следующая инструкция — источник классических ошибок, поэтому скобки пишут всегда.

Условие стоит читать как фразу: \`if (user && user.active)\` — «если пользователь существует и активен». Здесь работают \`&&\` и \`||\`: первый возвращает последний истинный или первый ложный операнд, второй — первый истинный. \`??\` вмешивается только для \`null\` и \`undefined\`. Именно поэтому \`user && user.active\` безопасно: при \`user === null\` второе выражение даже не вычисляется.`,
        },
        {
          type: 'compare',
          title: 'if/else против switch',
          left: {
            title: 'if / else if',
            body: 'Для диапазонов, составных условий и проверок на null. Порядок веток важен: выполняй самые строгие условия раньше.',
            code: `if (age < 0) {
  return 'Ошибка'
} else if (age < 18) {
  return 'Ребёнок'
} else {
  return 'Взрослый'
}`,
          },
          right: {
            title: 'switch',
            body: 'Для сравнения одной переменной с набором конкретных значений. Сравнение строгое (===), а без break или return выполнение провалится в следующий case.',
            code: `switch (role) {
  case 'admin':
    return 'Всё'
  case 'mentor':
    return 'Проверка'
  default:
    return 'Чтение'
}`,
          },
        },
        {
          type: 'warning',
          title: 'break и continue меняют поток',
          body: `\`break\` выходит из ближайшего цикла или \`switch\`, \`continue\` пропускает остаток текущей итерации и переходит к следующей. В цикле \`for\` при \`continue\` всё равно выполняется шаг обновления (\`i++\`), а в \`while\` — нет: если условие меняется в конце тела, \`continue\` может создать бесконечный цикл. Для выхода из вложенных циклов используют метки (\`outer: for (...) { break outer }\`), но часто проще вынести код в функцию и сделать \`return\`.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: цикл с continue',
          language: 'javascript',
          code: `let sum = 0
for (let i = 1; i <= 4; i++) {
  if (i === 3) continue
  sum += i
}
console.log(sum)`,
          steps: [
            {
              title: 'Накопитель',
              lines: [1],
              variables: { sum: 0 },
              note: 'Создаётся переменная sum со значением 0. В неё будем складывать числа.',
            },
            {
              title: 'Первая итерация',
              lines: [2],
              variables: { sum: 0, i: 1 },
              note: 'Инициализация цикла: i = 1. Условие 1 <= 4 истинно, входим в тело.',
            },
            {
              title: 'Проверка внутри тела',
              lines: [3],
              variables: { sum: 0, i: 1 },
              note: 'i === 3? Нет (1 не равно 3), поэтому continue не срабатывает.',
            },
            {
              title: 'Сложение',
              lines: [4],
              variables: { sum: 1, i: 1 },
              note: 'sum = 0 + 1 = 1. Затем i++ делает i = 2.',
            },
            {
              title: 'Вторая итерация',
              lines: [2],
              variables: { sum: 1, i: 2 },
              note: '2 <= 4 истинно, снова входим в тело.',
            },
            {
              title: 'Сложение',
              lines: [3, 4],
              variables: { sum: 3, i: 2 },
              note: 'i не равно 3, поэтому sum = 1 + 2 = 3. Затем i = 3.',
            },
            {
              title: 'Третья итерация',
              lines: [2],
              variables: { sum: 3, i: 3 },
              note: '3 <= 4 истинно, входим в тело.',
            },
            {
              title: 'continue срабатывает',
              lines: [3],
              variables: { sum: 3, i: 3 },
              note: 'i === 3 истинно → continue. Остаток тела пропускается, управление уходит к шагу обновления i++.',
            },
            {
              title: 'Четвёртая итерация',
              lines: [2],
              variables: { sum: 3, i: 4 },
              note: 'i = 4. Условие 4 <= 4 истинно.',
            },
            {
              title: 'Сложение',
              lines: [3, 4],
              variables: { sum: 7, i: 4 },
              note: 'i не равно 3, поэтому sum = 3 + 4 = 7. Затем i = 5.',
            },
            {
              title: 'Выход из цикла',
              lines: [2],
              variables: { sum: 7, i: 5 },
              note: '5 <= 4 ложно, тело больше не выполняется.',
            },
            {
              title: 'Вывод',
              lines: [6],
              variables: { sum: 7 },
              output: '7',
              note: 'Печатается итог. Число 3 пропущено из-за continue: 1 + 2 + 4 = 7.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди ошибку',
          variant: 'find-bug',
          prompt: 'Этот обратный отсчёт должен закончиться, но он зависает. Укажи строку с ошибкой.',
          code: `function countdown(start) {
  let n = start
  while (n > 0) {
    console.log(n)
    n++
  }
  return 'Готово'
}`,
          language: 'javascript',
          buggyLine: 5,
          explanation: `Условие \`n > 0\` ждёт, что n уменьшается, а \`n++\` увеличивает его: цикл никогда не завершится. Правильно — \`n--\` (или \`n -= 1\`). Вторая частая причина зависания: изменение спрятано внутри \`if\`, который не срабатывает.`,
        },
      ],
      quiz: [
        {
          id: 'js-control-flow-q1',
          question: 'Какой цикл лучше всего подходит для перебора значений массива?',
          options: ['for...in', 'for...of', 'while (true)', 'switch'],
          correct: 1,
          explanation: 'for...of отдаёт значения, а for...in перебирает ключи и для массивов может вернуть индексы и лишние свойства.',
        },
        {
          id: 'js-control-flow-q2',
          question: 'Какое из значений в условии считается истинным?',
          options: ['0', 'пустая строка ""', 'пустой массив []', 'NaN'],
          correct: 2,
          explanation: 'Пустой массив — объект, а любой объект истинен. Остальные три значения ложные.',
        },
        {
          id: 'js-control-flow-q3',
          question: 'Зачем нужен break внутри switch?',
          options: [
            'Чтобы выйти из текущего case и не провалиться в следующий',
            'Чтобы вернуть значение из функции',
            'Чтобы пропустить текущую итерацию цикла',
            'Чтобы объявить переменную',
          ],
          correct: 0,
          explanation: 'Без break выполнение продолжится в следующем case (fallthrough), что часто приводит к ошибке.',
        },
      ],
      skills: ['js-operators-skill', 'js-loops-skill'],
      prerequisites: ['js-variables-types'],
      xp: 40,
    },
    {
      id: 'js-functions-scope',
      moduleId: 'js-basics',
      territoryId: 'javascript',
      title: 'Функции, область видимости и hoisting',
      summary: 'Три формы функций, лексические области видимости и почему одни объявления доступны раньше других.',
      duration: 24,
      goals: [
        'Писать функции с понятными параметрами и результатом',
        'Отличать function declaration от стрелочной функции',
        'Понимать блочную и функциональную область видимости',
        'Объяснять hoisting и TDZ без мистики',
      ],
      sections: [
        {
          type: 'text',
          title: 'Функция как единица поведения',
          body: `Функция принимает входные данные через **параметры**, выполняет шаги и возвращает результат. Она позволяет дать куску логики имя и переиспользовать его в разных местах.

Хорошая функция делает одну вещь, не зависит от случайных внешних переменных и легко проверяется: вызвал с известным входом — получил предсказуемый выход.`,
        },
        {
          type: 'code',
          title: 'Три формы записи',
          language: 'javascript',
          code: `function greet(name) {
  return 'Привет, ' + name
}

const add = function (a, b) {
  return a + b
}

const double = (n) => n * 2

console.log(greet('Аня'))
console.log(add(2, 3))
console.log(double(4))`,
          caption: 'Стрелка без фигурных скобок возвращает выражение автоматически. С фигурными скобками нужен явный return.',
        },
        {
          type: 'compare',
          title: 'Declaration против стрелочной',
          left: {
            title: 'Function declaration',
            body: 'Поднимается целиком: функцию можно вызвать до её объявления. Имеет собственный this и arguments.',
            code: `function sum(a, b) {
  return a + b
}`,
          },
          right: {
            title: 'Стрелочная функция',
            body: 'Не поднимается как значение. Не имеет своего this и arguments: берёт this из окружающего кода.',
            code: `const sum = (a, b) => a + b`,
          },
        },
        {
          type: 'text',
          title: 'Область видимости',
          body: `Область видимости определяет, какие имена доступны в данной точке кода. JavaScript использует **лексическую** область видимости: функция видит то, что было вокруг неё в момент объявления, а не в момент вызова.

- Глобальная область — всё, что объявлено на верхнем уровне.
- Функциональная — переменные внутри функции.
- Блочная — \`let\` и \`const\` внутри \`{}\`, например в \`if\` или цикле.`,
        },
        {
          type: 'code',
          title: 'Одно имя — разные области',
          language: 'javascript',
          code: `const title = 'глобальная'

function show() {
  const title = 'локальная'
  if (true) {
    const blockOnly = 'видна только в if'
    console.log(title, blockOnly)
  }
  console.log(title)
  // console.log(blockOnly) // ReferenceError
}

show()
console.log(title)`,
          caption: 'Внутренняя переменная затеняет внешнюю, но не изменяет её.',
        },
        {
          type: 'warning',
          title: 'Hoisting: поднимаются не значения, а объявления',
          body: `Перед выполнением кода движок собирает объявления. \`function\` и \`var\` поднимаются к началу области видимости, а \`let\`, \`const\` и \`class\` попадают во **временную мёртвую зону** (TDZ): имя уже известно, но обращение до строки объявления бросит \`ReferenceError\`.`,
        },
        {
          type: 'table',
          title: 'Что видно до объявления',
          head: ['Объявление', 'Поднимается?', 'Доступно до строки'],
          rows: [
            ['function name() {}', 'Целиком', 'Можно вызвать'],
            ['var x = 1', 'Только имя', 'undefined'],
            ['let / const', 'Имя, но в TDZ', 'ReferenceError'],
            ['class', 'Имя, но в TDZ', 'ReferenceError'],
            ['const fn = () => {}', 'Как const', 'ReferenceError'],
          ],
        },
        {
          type: 'demo',
          title: 'Демонстрация: калькулятор скидки',
          description: 'Функция с параметром по умолчанию принимает цену и процент скидки.',
          html: `<label for="price">Цена:</label>
<input id="price" type="number" value="1000" />
<label for="discount">Скидка, %:</label>
<input id="discount" type="number" value="10" />
<button id="calc" type="button">Посчитать</button>
<p id="result"></p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input { width: 90px; margin-right: 12px; padding: 4px; }
button { padding: 6px 10px; }
#result { font-weight: 600; }`,
          js: `function applyDiscount(price, percent = 0) {
  return Math.round(price - (price * percent) / 100)
}

document.getElementById('calc').addEventListener('click', () => {
  const price = Number(document.getElementById('price').value)
  const percent = Number(document.getElementById('discount').value)
  document.getElementById('result').textContent = 'Итог: ' + applyDiscount(price, percent) + ' ₽'
})`,
        },
        {
          type: 'text',
          title: 'Параметр, аргумент и return: словарь',
          body: `Функция похожа на кофемашину: ты кладёшь внутрь ингредиенты, нажимаешь кнопку и получаешь напиток. **Параметры** — это имена в объявлении функции (\`function add(a, b)\`), а **аргументы** — конкретные значения при вызове (\`add(2, 3)\`). Одно и то же объявление может получать разные аргументы.

\`return\` завершает функцию немедленно и отдаёт значение тому, кто её вызвал. Код после \`return\` в этой ветке не выполняется. Если \`return\` нет, функция всё равно завершится, но её результат будет \`undefined\` — это не ошибка, а пустое значение.

Функции в JavaScript — такие же значения: их можно сохранить в переменную, передать в другую функцию (callback) и вернуть из функции. Хорошая функция делает одну вещь и возвращает предсказуемый результат: вызвал с известным входом — получил известный выход.`,
        },
        {
          type: 'compare',
          title: 'return против console.log',
          left: {
            title: 'return',
            body: 'Отдаёт значение вызывающему коду. Его можно сохранить, сложить, передать дальше и проверить тестом. Функция остаётся чистой, если не меняет внешний мир.',
            code: `function double(n) {
  return n * 2
}
const x = double(5) + 1
// x = 11`,
          },
          right: {
            title: 'console.log',
            body: 'Печатает значение в консоль и возвращает undefined. Это побочный эффект: удобно для отладки, но бесполезно, если результат нужен другой функции.',
            code: `function double(n) {
  console.log(n * 2)
}
const x = double(5) + 1
// x = NaN`,
          },
        },
        {
          type: 'table',
          title: 'Что вернёт функция',
          head: ['Код', 'Результат', 'Почему'],
          rows: [
            ['function f() {}', 'undefined', 'Нет return.'],
            ['function f() { return }', 'undefined', 'Пустой return.'],
            ['const f = (x) => x * 2', 'Удвоенное число', 'Неявный return выражения.'],
            ['const f = (x) => { x * 2 }', 'undefined', 'Фигурные скобки создают блок без return.'],
            ['async function f() { return 1 }', 'Promise с 1', 'async всегда упаковывает результат в Promise.'],
          ],
        },
        {
          type: 'walkthrough',
          title: 'Разбор: ранний return решает, какая ветка сработает',
          language: 'javascript',
          code: `function describeScore(score) {
  if (score >= 90) return 'отлично'
  if (score >= 60) return 'хорошо'
  return 'нужно повторить'
}

const result = describeScore(75)
console.log(result)`,
          steps: [
            {
              title: 'Объявление',
              lines: [1],
              body: 'Пока это только рецепт: тело функции не выполняется, параметр `score` ещё не существует как значение.',
            },
            {
              title: 'Вызов',
              lines: [7],
              body: 'Вызов с аргументом 75 запускает функцию: параметр `score` получает 75, а `result` ждёт возвращённое значение.',
            },
            {
              title: 'Первая проверка',
              lines: [2],
              body: '75 >= 90 ложно, поэтому `return` не срабатывает и выполнение идёт дальше.',
            },
            {
              title: 'Вторая проверка',
              lines: [3],
              body: '75 >= 60 истинно → `return \'хорошо\'` немедленно завершает функцию. Последняя строка тела уже не выполнится.',
            },
            {
              title: 'Результат',
              lines: [8],
              body: '`result` хранит строку `\'хорошо\'`, и `console.log` печатает её. Если бы функция ничего не вернула, в консоли было бы `undefined`.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что напечатает консоль?',
          code: `function double(n) {
  n * 2
}

console.log(double(5))`,
          language: 'javascript',
          options: ['10', 'undefined', 'NaN', 'SyntaxError'],
          correct: 1,
          explanation: `Выражение \`n * 2\` вычисляется, но никуда не возвращается: результат теряется. Без \`return\` функция отдаёт \`undefined\`. Стрелка \`(n) => n * 2\` вернула бы 10, а \`(n) => { n * 2 }\` — снова undefined.`,
        },
        {
          type: 'exercise',
          taskId: 'js-ex-chunk',
        },
      ],
      quiz: [
        {
          id: 'js-functions-scope-q1',
          question: 'Какая функция доступна до строки своего объявления?',
          options: [
            'Стрелочная, присвоенная const',
            'Function declaration',
            'Function expression',
            'Метод объекта',
          ],
          correct: 1,
          explanation: 'Только function declaration поднимается целиком. Остальные варианты ведут себя как значения переменных.',
        },
        {
          id: 'js-functions-scope-q2',
          question: 'Где доступна переменная, объявленная через let внутри if?',
          options: ['Во всей функции', 'Только внутри блока if', 'Глобально', 'Нигде'],
          correct: 1,
          explanation: 'let и const имеют блочную область видимости: блок if ограничивает их видимость.',
        },
        {
          id: 'js-functions-scope-q3',
          question: 'Когда срабатывает значение параметра по умолчанию?',
          options: [
            'Когда аргумент равен undefined или не передан',
            'Когда аргумент равен null',
            'Всегда',
            'Когда функция вызвана без return',
          ],
          correct: 0,
          explanation: 'Значение по умолчанию подставляется только для undefined. Для null оно не сработает.',
        },
      ],
      skills: ['js-functions-skill', 'js-scope-skill'],
      prerequisites: ['js-control-flow'],
      xp: 50,
    },
    {
      id: 'js-arrays',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Массивы и методы перебора',
      summary: 'map, filter, reduce, find, some, every и sort: как превращать коллекции данных осмысленно.',
      duration: 26,
      goals: [
        'Создавать массивы и безопасно изменять их',
        'Выбирать метод под задачу, а не по привычке',
        'Читать цепочки map/filter/reduce',
        'Помнить, какие методы мутируют массив',
      ],
      sections: [
        {
          type: 'text',
          title: 'Массив — упорядоченная коллекция',
          body: `Массив хранит элементы в порядке добавления и даёт доступ по индексу, начиная с нуля. Это самая частая структура данных в веб-разработке: список товаров, строк таблицы, результаты запроса.

Ключевое различие методов: одни возвращают **новый** массив, другие **меняют** исходный. Понимание этого различия спасает от половины загадочных багов.`,
        },
        {
          type: 'code',
          title: 'Базовые операции',
          language: 'javascript',
          code: `const stack = ['html', 'css']
stack.push('javascript')   // в конец
stack.unshift('git')       // в начало
console.log(stack[0], stack.length)
console.log(stack.indexOf('css'))

const last = stack.pop()          // удаляет последний
const part = stack.slice(1, 3)    // копия, без мутации
console.log(last, part, stack)`,
          caption: 'push, pop, shift, unshift и splice мутируют массив. slice возвращает копию.',
        },
        {
          type: 'table',
          title: 'Методы, которые стоит знать',
          head: ['Метод', 'Что возвращает', 'Когда нужен'],
          rows: [
            ['map', 'Новый массив той же длины', 'Преобразовать каждый элемент.'],
            ['filter', 'Новый массив подходящих', 'Отобрать по условию.'],
            ['reduce', 'Одно значение', 'Свернуть в сумму, объект или строку.'],
            ['find', 'Первый элемент или undefined', 'Найти один объект по условию.'],
            ['some', 'boolean', 'Проверить, есть ли хотя бы один подходящий.'],
            ['every', 'boolean', 'Проверить, что подходят все.'],
            ['sort', 'Тот же массив, отсортированный', 'Упорядочить, помня о мутации.'],
            ['forEach', 'undefined', 'Выполнить побочный эффект для каждого.'],
          ],
        },
        {
          type: 'code',
          title: 'Цепочка: отобрать и преобразовать',
          language: 'javascript',
          code: `const products = [
  { title: 'Клавиатура', price: 3000, inStock: true },
  { title: 'Монитор', price: 12000, inStock: false },
  { title: 'Мышь', price: 1500, inStock: true },
]

const availableTitles = products
  .filter((product) => product.inStock)
  .map((product) => product.title)

console.log(availableTitles) // ['Клавиатура', 'Мышь']`,
          caption: 'Цепочка читается сверху вниз: сначала отбираем, потом преобразуем.',
        },
        {
          type: 'code',
          title: 'reduce: много значений в одно',
          language: 'javascript',
          code: `const numbers = [2, 4, 6]
const total = numbers.reduce((sum, n) => sum + n, 0)
console.log(total) // 12`,
          caption: 'Первый аргумент callback — накопитель, второй — текущий элемент. Ноль в конце — начальное значение.',
        },
        {
          type: 'text',
          title: 'Почему у reduce два аргумента',
          body: `У \`reduce\` есть начальное значение накопителя. Если его не передать, накопителем станет первый элемент, а перебор начнётся со второго. Для пустого массива это бросит ошибку, поэтому начальное значение лучше указывать явно: \`0\` для суммы, \`{}\` для группировки, \`[]\` для сборки массива.`,
        },
        {
          type: 'warning',
          title: 'sort по умолчанию сортирует как строки',
          body: `\`[10, 2, 1].sort()\` вернёт \`[1, 10, 2]\`, потому что числа приводятся к строкам. Для чисел передай компаратор: \`(a, b) => a - b\`. И помни: \`sort\` мутирует исходный массив. Если порядок нужен в прежнем виде, сначала сделай копию: \`[...arr].sort(...)\`.`,
        },
        {
          type: 'compare',
          title: 'slice против splice',
          left: {
            title: 'slice',
            body: 'Не мутирует исходный массив. Возвращает копию от start до end, причём end не включается.',
            code: `const copy = arr.slice(1, 3)`,
          },
          right: {
            title: 'splice',
            body: 'Мутирует исходный массив. Удаляет или вставляет элементы и возвращает удалённые.',
            code: `const removed = arr.splice(1, 2)`,
          },
        },
        {
          type: 'demo',
          title: 'Демонстрация: каталог товаров',
          description: 'Фильтр и сортировка перерисовывают список при каждом изменении.',
          html: `<h3>Товары</h3>
<label><input type="checkbox" id="stock" checked /> Только в наличии</label>
<select id="sort">
  <option value="price">По цене</option>
  <option value="title">По названию</option>
</select>
<ul id="list"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
label { margin-right: 12px; }
li { margin: 4px 0; }`,
          js: `const products = [
  { title: 'Клавиатура', price: 3000, inStock: true },
  { title: 'Монитор', price: 12000, inStock: false },
  { title: 'Мышь', price: 1500, inStock: true },
]

const list = document.getElementById('list')

function render() {
  const onlyStock = document.getElementById('stock').checked
  const sortBy = document.getElementById('sort').value
  const visible = products
    .filter((product) => !onlyStock || product.inStock)
    .slice()
    .sort((a, b) => sortBy === 'price' ? a.price - b.price : a.title.localeCompare(b.title))

  list.innerHTML = ''
  visible.forEach((product) => {
    const li = document.createElement('li')
    li.textContent = product.title + ' — ' + product.price + ' ₽' + (product.inStock ? '' : ' (нет в наличии)')
    list.appendChild(li)
  })
}

document.getElementById('stock').addEventListener('change', render)
document.getElementById('sort').addEventListener('change', render)
render()`,
        },
        {
          type: 'text',
          title: 'Индекс, длина и порядок',
          body: `Массив — упорядоченный список значений. Каждый элемент стоит на своей позиции-**индексу**, и нумерация начинается с нуля: у первого элемента индекс 0, у второго 1. У массива из трёх элементов индексы 0, 1, 2, а \`length\` равно 3. Последний индекс всегда \`length - 1\`; современная запись \`items.at(-1)\` читает его с конца.

Обращение за границы не бросает ошибку: \`[1, 2][5]\` вернёт \`undefined\`. Именно поэтому цикл \`i <= array.length\` опасен — на последнем шаге он заглядывает за границу.

Массив — это объект особого вида: \`typeof []\` возвращает \`\'object\'\`, а отличить массив помогает \`Array.isArray(value)\`. Как и любой объект, массив передаётся по ссылке: две переменные могут указывать на один список.`,
        },
        {
          type: 'compare',
          title: 'map против forEach',
          left: {
            title: 'map',
            body: 'Возвращает новый массив той же длины: каждый элемент заменён результатом callback. Подходит для преобразования и цепочек.',
            code: `const prices = [100, 200]
const withVat = prices.map(
  (price) => price * 1.2
)
// [120, 240]`,
          },
          right: {
            title: 'forEach',
            body: 'Возвращает undefined и существует ради побочного эффекта: вывести, сохранить, изменить внешнюю коллекцию. Остановить его через break нельзя.',
            code: `const prices = [100, 200]
prices.forEach((price) => {
  console.log(price)
})
// печать, но не новый массив`,
          },
        },
        {
          type: 'warning',
          title: 'Callback без return в map',
          body: `\`[1, 2, 3].map((n) => { n * 2 })\` вернёт \`[undefined, undefined, undefined]\`: фигурные скобки открыли блок, а не выражение, поэтому результату нечего возвращать. Нужно либо \`(n) => n * 2\`, либо \`(n) => { return n * 2 }\`. Похожая ловушка: callback \`filter\` должен возвращать условие, а \`find\` возвращает сам элемент, тогда как \`findIndex\` — его индекс.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: цикл for...of и накопление',
          language: 'javascript',
          code: `const prices = [100, 250, 80]
let total = 0

for (const price of prices) {
  total += price
}

const average = total / prices.length
console.log(average)`,
          steps: [
            {
              title: 'Массив',
              lines: [1],
              variables: { prices: '[100, 250, 80]' },
              note: 'Три числа по индексам 0, 1 и 2. length равно 3.',
            },
            {
              title: 'Накопитель',
              lines: [2],
              variables: { prices: '[100, 250, 80]', total: 0 },
              note: 'Накопитель начинается с нуля: к нему будем прибавлять каждый элемент.',
            },
            {
              title: 'Первый элемент',
              lines: [4],
              variables: { total: 0, price: 100 },
              note: 'for...of берёт первый элемент массива и кладёт его в price. Индекс здесь не нужен.',
            },
            {
              title: 'Прибавление',
              lines: [5],
              variables: { total: 100, price: 100 },
              note: 'total = 0 + 100 = 100. Сокращённая запись += означает «прибавить и записать обратно».',
            },
            {
              title: 'Второй элемент',
              lines: [4],
              variables: { total: 100, price: 250 },
              note: 'Цикл автоматически переходит к следующему элементу.',
            },
            {
              title: 'Прибавление',
              lines: [5],
              variables: { total: 350, price: 250 },
              note: 'total = 100 + 250 = 350.',
            },
            {
              title: 'Третий элемент',
              lines: [4, 5],
              variables: { total: 430, price: 80 },
              note: 'total = 350 + 80 = 430. Внутри цикла две строки выполнились для последнего элемента.',
            },
            {
              title: 'Конец перебора',
              lines: [4],
              variables: { total: 430 },
              note: 'Элементы закончились, цикл завершается. price больше не существует за пределами блока.',
            },
            {
              title: 'Среднее',
              lines: [8],
              variables: { total: 430, average: 143.33333333333334 },
              note: '430 / 3. length возвращает количество элементов, а не последний индекс.',
            },
            {
              title: 'Вывод',
              lines: [9],
              variables: { average: 143.33333333333334 },
              output: '143.33333333333334',
              note: 'console.log печатает число. Для округления используют Math.round или toFixed, но toFixed возвращает строку.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи результат',
          variant: 'predict',
          prompt: 'Что выведет код?',
          code: `const nums = [1, 2, 3, 4]
const result = nums
  .filter((n) => n % 2 === 0)
  .map((n) => n * 10)
console.log(result)`,
          language: 'javascript',
          options: ['[20, 40]', '[10, 30]', '[2, 4]', '[1, 2, 3, 4]'],
          correct: 0,
          explanation: `filter оставляет чётные: [2, 4]. map умножает каждый на 10: [20, 40]. Цепочка идёт слева направо, каждый метод получает результат предыдущего и не меняет исходный nums.`,
        },
        {
          type: 'exercise',
          taskId: 'js-ex-array-sum',
        },
      ],
      quiz: [
        {
          id: 'js-arrays-q1',
          question: 'Что возвращает filter?',
          options: [
            'Новый массив элементов, подходящих под условие',
            'Первый подходящий элемент',
            'boolean',
            'Число удалённых элементов',
          ],
          correct: 0,
          explanation: 'filter всегда возвращает новый массив (возможно, пустой), не меняя исходный.',
        },
        {
          id: 'js-arrays-q2',
          question: 'Как отсортировать массив чисел по возрастанию?',
          options: ['arr.sort()', 'arr.sort((a, b) => a - b)', "arr.sort('asc')", 'Math.sort(arr)'],
          correct: 1,
          explanation: 'Без компаратора sort сравнивает строки: 10 окажется перед 2. Компаратор a - b задаёт числовой порядок.',
        },
        {
          id: 'js-arrays-q3',
          question: 'Для чего предназначен reduce?',
          options: [
            'Преобразовать каждый элемент',
            'Свернуть массив к одному значению',
            'Отфильтровать элементы',
            'Найти индекс элемента',
          ],
          correct: 1,
          explanation: 'reduce последовательно применяет callback и накапливает одно итоговое значение: сумму, объект, строку.',
        },
      ],
      skills: ['js-arrays-skill'],
      prerequisites: ['js-functions-scope'],
      xp: 50,
    },
    {
      id: 'js-objects',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Объекты, деструктуризация и замыкания',
      summary: 'Свойства и методы, spread/rest, деструктуризация, замыкания и кратко о контексте this.',
      duration: 28,
      goals: [
        'Создавать объекты и обращаться к их свойствам безопасно',
        'Разбирать входные данные деструктуризацией',
        'Копировать и объединять данные через spread',
        'Объяснять, как работают замыкания и откуда берётся this',
      ],
      sections: [
        {
          type: 'text',
          title: 'Объект — набор пар ключ-значение',
          body: `Объект описывает сущность: у пользователя есть имя и возраст, у товара — цена и остаток. Ключи обычно строки, значения — что угодно: число, массив, функция или другой объект.

Объекты почти всегда передаются **по ссылке**: две переменные могут указывать на один и тот же объект, и изменение через одну видно через другую.`,
        },
        {
          type: 'code',
          title: 'Свойства и методы',
          language: 'javascript',
          code: `const hero = {
  name: 'Аня',
  level: 3,
  skills: ['js', 'vue'],
  greet() {
    return 'Привет, я ' + this.name
  },
}

console.log(hero.name)
console.log(hero['level'])
console.log(hero.greet())
console.log(hero.missing?.deep) // undefined без ошибки`,
          caption: 'Точка удобнее, скобки нужны для динамического ключа. ?. защищает от обращения к undefined.',
        },
        {
          type: 'code',
          title: 'Деструктуризация',
          language: 'javascript',
          code: `const { name, level = 1, skills: [firstSkill] } = hero
const [a, , c] = [10, 20, 30]

function show({ name, level }) {
  return name + ': ' + level
}`,
          caption: 'Можно переименовывать, задавать значения по умолчанию и сразу разбирать вложенные структуры.',
        },
        {
          type: 'code',
          title: 'Spread и rest',
          language: 'javascript',
          code: `const base = { hp: 10, mp: 5 }
const upgraded = { ...base, hp: 20 }

const [first, ...others] = [1, 2, 3]

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0)
}`,
          caption: 'Spread разворачивает, rest собирает остаток. Это разные роли одного синтаксиса ...',
        },
        {
          type: 'text',
          title: 'Замыкание',
          body: `**Замыкание** (closure) — это функция вместе с окружением, в котором она была создана. Даже после завершения внешней функции внутренняя сохраняет доступ к её переменным. На этом построены счётчики, приватное состояние и многие паттерны Vue.

Важно: замыкание хранит **ссылку** на переменную, а не копию значения.`,
        },
        {
          type: 'code',
          title: 'Счётчик на замыкании',
          language: 'javascript',
          code: `function createCounter() {
  let count = 0
  return function () {
    count += 1
    return count
  }
}

const next = createCounter()
console.log(next()) // 1
console.log(next()) // 2`,
          caption: 'count недоступен снаружи, но живёт между вызовами next.',
        },
        {
          type: 'warning',
          title: 'Spread копирует поверхностно',
          body: `\`{ ...hero }\` копирует только верхний уровень. Вложенный массив или объект останется общим для копии и оригинала: изменишь его в одном месте — изменится и в другом. Для глубокой копии подойдёт \`structuredClone(hero)\`, если данные сериализуемы.`,
        },
        {
          type: 'text',
          title: 'This коротко',
          body: `\`this\` определяется тем, **как вызвана** функция, а не тем, где она объявлена. В методе \`hero.greet()\` this указывает на hero. Если вытащить метод в переменную и вызвать без объекта, this потеряется. У стрелочных функций своего this нет: они берут его из окружающего кода. Для явной привязки есть \`call\`, \`apply\` и \`bind\`.`,
        },
        {
          type: 'demo',
          title: 'Демонстрация: корзина',
          description: 'Объект хранит товары, геттер считает сумму, а замыкание render обновляет список.',
          html: `<div>
  <input id="title" placeholder="Товар" />
  <input id="price" type="number" placeholder="Цена" />
  <button id="add" type="button">Добавить</button>
</div>
<ul id="list"></ul>
<p id="total"></p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input { padding: 4px; margin-right: 4px; }
li { margin: 4px 0; }
#total { font-weight: 600; }`,
          js: `const cart = {
  items: [],
  add(title, price) {
    this.items.push({ title, price })
    render()
  },
  get total() {
    return this.items.reduce((sum, item) => sum + item.price, 0)
  },
}

const list = document.getElementById('list')

function render() {
  list.innerHTML = ''
  cart.items.forEach((item) => {
    const li = document.createElement('li')
    li.textContent = item.title + ' — ' + item.price + ' ₽'
    list.appendChild(li)
  })
  document.getElementById('total').textContent = 'Итого: ' + cart.total + ' ₽'
}

document.getElementById('add').addEventListener('click', () => {
  const title = document.getElementById('title').value.trim()
  const price = Number(document.getElementById('price').value)
  if (!title || !price) return
  cart.add(title, price)
})`,
        },
        {
          type: 'text',
          title: 'Ссылка против значения',
          body: `Примитивы копируются по значению: \`let b = a\` создаёт независимую копию числа или строки. Объекты устроены иначе: переменная хранит не сами данные, а **ссылку** — адрес объекта в памяти. Поэтому \`const b = a\` копирует адрес, и обе переменные видят один и тот же объект.

Аналогия: у тебя есть адрес дома. Вторая записка с тем же адресом не строит второй дом — оба указывают на один. Если \`b.hp = 10\`, это увидят и \`a\`, и \`b\`. И наоборот: \`{ hp: 5 } === { hp: 5 }\` вернёт \`false\`, потому что это два разных дома с одинаковой планировкой.

Отсюда правило: хочешь изменить данные, не трогая оригинал, создай копию (\`{ ...obj }\`, \`[...arr]\`) и меняй её. Но помни, что такая копия поверхностна.`,
        },
        {
          type: 'text',
          title: 'this: контекст определяет вызов',
          body: `\`this\` — ссылка на объект, относительно которого вызван код. Ключевое: он определяется **способом вызова**, а не местом объявления. \`hero.greet()\` — вызов через точку, значит внутри метода \`this === hero\`. Если вытащить метод в переменную (\`const say = hero.greet\`) и вызвать \`say()\`, объект потеряется: в строгом режиме и модулях \`this\` будет \`undefined\`, и \`this.name\` упадёт.

Стрелочные функции не создают собственный \`this\`: они берут его из окружающего кода. Поэтому обработчик \`() => this.items\` внутри метода сохранит this класса, а обычная \`function () {}\` уже нет. Для явного управления есть \`call\`, \`apply\` и \`bind\`.`,
        },
        {
          type: 'table',
          title: 'Уровни копирования',
          head: ['Способ', 'Что получается', 'Ограничения'],
          rows: [
            ['Присваивание =', 'Та же ссылка', 'Изменения видны через обе переменные.'],
            ['{ ...obj } или [...arr]', 'Поверхностная копия', 'Вложенные объекты остаются общими.'],
            ['structuredClone(obj)', 'Глубокая копия', 'Не копирует функции и DOM-узлы.'],
            ['JSON.parse(JSON.stringify(obj))', 'Глубокая копия', 'Теряет undefined и функции, Date превращает в строку.'],
          ],
        },
        {
          type: 'trace',
          title: 'Трассировка: замыкание сохраняет состояние',
          language: 'javascript',
          code: `function createCounter() {
  let count = 0
  return function () {
    count += 1
    return count
  }
}

const next = createCounter()
console.log(next())
console.log(next())`,
          steps: [
            {
              title: 'Объявление',
              lines: [1],
              variables: { next: 'ещё не создана' },
              note: 'Функция createCounter описана, но её тело пока не выполнялось.',
            },
            {
              title: 'Создание состояния',
              lines: [2, 3],
              variables: { count: 0, next: 'ещё не присвоена' },
              note: 'При вызове createCounter создаётся локальная count = 0 и возвращается внутренняя функция, которая помнит это окружение.',
            },
            {
              title: 'Сохранение функции',
              lines: [9],
              variables: { count: 0, next: 'function' },
              note: 'next указывает на внутреннюю функцию. Снаружи count недоступен, но функция держит на него ссылку.',
            },
            {
              title: 'Первый вызов',
              lines: [4],
              variables: { count: 1 },
              note: 'count += 1 → 1. Переменная живёт между вызовами, потому что замыкание не даёт ей исчезнуть.',
            },
            {
              title: 'Первый результат',
              lines: [5],
              variables: { count: 1 },
              output: '1',
              note: 'return отдаёт 1, console.log печатает его.',
            },
            {
              title: 'Второй вызов',
              lines: [4],
              variables: { count: 2 },
              note: 'Та же самая count всё ещё равна 1: получается 2. Новый вызов createCounter создал бы независимый счётчик.',
            },
            {
              title: 'Второй результат',
              lines: [5],
              variables: { count: 2 },
              output: '1\n2',
              note: 'Возвращается 2. В консоли накопились обе строки.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Сопоставь термин и смысл',
          variant: 'match',
          prompt: 'Соедини понятие с его определением.',
          pairs: [
            { left: 'spread', right: 'Разворачивает элементы объекта или массива на месте' },
            { left: 'rest', right: 'Собирает оставшиеся элементы в массив или объект' },
            { left: 'деструктуризация', right: 'Достаёт значения из объекта или массива в переменные' },
            { left: 'замыкание', right: 'Функция, которая помнит переменные своего окружения' },
            { left: 'this', right: 'Контекст, который определяется способом вызова функции' },
          ],
          explanation: `Один и тот же синтаксис \`...\` работает как spread при разворачивании и как rest при сборе. Деструктуризация разбирает структуру, замыкание удерживает окружение, а this зависит от вызова, а не от места объявления.`,
        },
        {
          type: 'exercise',
          taskId: 'js-ex-adult-names',
        },
      ],
      quiz: [
        {
          id: 'js-objects-q1',
          question: 'Как безопасно прочитать user.address.city, если address может отсутствовать?',
          options: ['user.address.city', 'user?.address?.city', 'user.address!.city', 'user["address"]["city"]'],
          correct: 1,
          explanation: 'Опциональная цепочка ?. возвращает undefined вместо ошибки, если очередное звено отсутствует.',
        },
        {
          id: 'js-objects-q2',
          question: 'Что вернёт выражение const { age = 18 } = { age: null }?',
          options: ['18', 'null', 'undefined', 'Ошибку'],
          correct: 1,
          explanation: 'Значение по умолчанию срабатывает только для undefined. null считается заданным значением.',
        },
        {
          id: 'js-objects-q3',
          question: 'Что такое замыкание?',
          options: [
            'Функция вместе с окружением, в котором она создана',
            'Копия объекта',
            'Привязка this к объекту',
            'Результат JSON.parse',
          ],
          correct: 0,
          explanation: 'Внутренняя функция сохраняет доступ к переменным внешней функции даже после её завершения.',
        },
        {
          id: 'js-objects-q4',
          question: 'На что указывает this в стрелочной функции?',
          options: [
            'На объект, у которого она вызвана',
            'На внешнее окружение, где функция создана',
            'Всегда на window',
            'На ничего: будет ошибка',
          ],
          correct: 1,
          explanation: 'Стрелочная функция не создаёт свой this и берёт его из окружающей области видимости.',
        },
      ],
      skills: ['js-objects-skill', 'js-closures-skill'],
      prerequisites: ['js-arrays'],
      xp: 60,
    },
    {
      id: 'js-dom-basics',
      moduleId: 'js-dom',
      territoryId: 'javascript',
      title: 'DOM: поиск и создание элементов',
      summary: 'querySelector, createElement, textContent и безопасное изменение страницы из кода.',
      duration: 24,
      goals: [
        'Находить элементы по селектору',
        'Создавать и вставлять новые узлы',
        'Различать textContent и innerHTML',
        'Не допускать XSS при выводе данных',
      ],
      sections: [
        {
          type: 'text',
          title: 'DOM как мост между кодом и страницей',
          body: `Браузер превращает HTML в дерево объектов — **DOM** (Document Object Model). JavaScript видит это дерево как обычные объекты: может найти узел, прочитать текст, добавить класс, создать новый элемент или удалить старый.

Изменение DOM сразу отражается на экране, поэтому каждое действие стоит делать осознанно: частая перерисовка сотен узлов заметно тормозит страницу.`,
        },
        {
          type: 'code',
          title: 'Поиск элементов',
          language: 'javascript',
          code: `const title = document.querySelector('h1')
const items = document.querySelectorAll('.item')

console.log(title.textContent)
items.forEach((item) => item.classList.add('active'))`,
          caption: 'querySelector возвращает первый подходящий элемент или null. querySelectorAll — список всех совпадений.',
        },
        {
          type: 'code',
          title: 'Создание и вставка',
          language: 'javascript',
          code: `const card = document.createElement('article')
card.className = 'card'
card.dataset.id = '42'

const heading = document.createElement('h2')
heading.textContent = 'Новая карточка'

card.append(heading)
document.querySelector('#list').prepend(card)`,
          caption: 'Создай элемент, настрой его, затем вставь в дерево. До вставки он нигде не отображается.',
        },
        {
          type: 'steps',
          title: 'Типичный сценарий работы с DOM',
          items: [
            { title: 'Найди контейнер', body: 'Один раз сохрани ссылку на родителя, а не ищи его в каждой итерации.' },
            { title: 'Создай элемент', body: 'document.createElement(tag) для нового узла.' },
            { title: 'Настрой содержимое', body: 'textContent для текста, classList для классов, setAttribute для атрибутов.' },
            { title: 'Вставь в нужное место', body: 'append, prepend, before, after или replaceWith.' },
            { title: 'Удали лишнее', body: 'element.remove() убирает узел из дерева.' },
          ],
        },
        {
          type: 'warning',
          title: 'innerHTML и пользовательские данные',
          body: `\`element.innerHTML = userInput\` заставляет браузер разобрать строку как HTML. Если в ней окажется \`<img src=x onerror="...">\`, выполнится чужой код. Это называется XSS. Для текста используй \`textContent\`, для атрибутов — \`setAttribute\`. Если HTML действительно нужен, очищай его доверенной библиотекой.`,
        },
        {
          type: 'table',
          title: 'Что использовать',
          head: ['Задача', 'Инструмент'],
          rows: [
            ['Текст без разметки', 'textContent'],
            ['Разметка из доверенного источника', 'innerHTML или insertAdjacentHTML'],
            ['Классы', 'classList.add / remove / toggle / contains'],
            ['Свои данные на элементе', 'dataset (data-атрибуты)'],
            ['Атрибуты', 'getAttribute / setAttribute / removeAttribute'],
            ['Вставка', 'append / prepend / before / after'],
            ['Удаление', 'remove()'],
          ],
        },
        {
          type: 'demo',
          title: 'Демонстрация: список заметок',
          description: 'Введи текст и добавь заметку. Клик по заметке перечёркивает её.',
          html: `<div>
  <input id="text" placeholder="Новая заметка" />
  <button id="add" type="button">Добавить</button>
</div>
<ul id="list"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input { padding: 6px; width: 220px; }
button { padding: 6px 10px; }
li { cursor: pointer; margin: 6px 0; padding: 4px 8px; background: #f1f5f9; border-radius: 6px; }
li.done { text-decoration: line-through; opacity: 0.6; }`,
          js: `const input = document.getElementById('text')
const list = document.getElementById('list')

document.getElementById('add').addEventListener('click', () => {
  const value = input.value.trim()
  if (!value) return

  const li = document.createElement('li')
  li.textContent = value
  li.addEventListener('click', () => li.classList.toggle('done'))

  list.append(li)
  input.value = ''
  input.focus()
})`,
        },
        {
          type: 'tip',
          title: 'Кэшируй ссылки',
          body: `Если элемент нужен несколько раз, найди его один раз и сохрани в переменную. Поиск по DOM в цикле на тысячи итераций обходится дорого. А изменения, которые можно объединить, лучше делать пачкой.`,
        },
        {
          type: 'text',
          title: 'Узел, элемент и дерево',
          body: `DOM (Document Object Model) — дерево объектов, которое браузер строит из HTML. В корне лежит \`document\`, внутри — \`html\`, затем \`head\` и \`body\`, а в них вложены теги. Каждый тег становится **элементом**, обычный текст между тегами — текстовым узлом, комментарий — узлом комментария.

У элементов есть родственники: \`parentElement\`, \`children\`, \`nextElementSibling\`. \`querySelector\` возвращает первый подходящий элемент или \`null\`, \`querySelectorAll\` — статический NodeList всех совпадений на момент вызова. NodeList похож на массив и поддерживает \`forEach\`, но у него нет \`map\` и \`filter\`; при необходимости преврати его в массив через \`[...nodes]\`.`,
        },
        {
          type: 'compare',
          title: 'textContent против innerHTML',
          left: {
            title: 'textContent',
            body: 'Работает с текстом: разметка покажется как есть, теги не исполнятся. Безопасно для данных пользователя и обычно быстрее.',
            code: `box.textContent = '<b>Привет</b>'
// на экране: <b>Привет</b>`,
          },
          right: {
            title: 'innerHTML',
            body: 'Заставляет браузер разобрать строку как HTML. Удобно для доверенной разметки, но открывает дорогу XSS, если строка пришла от пользователя.',
            code: `box.innerHTML = '<b>Привет</b>'
// на экране: жирное Привет`,
          },
        },
        {
          type: 'mistake',
          title: 'querySelector вернул null',
          body: `Классическая ошибка новичка: \`document.querySelector('.item').textContent = 'x'\` падает с \`Cannot read properties of null\`. Значит, элемент не найден: опечатка в селекторе, класс ещё не отрисован или скрипт выполнился раньше HTML. Проверяй результат (\`if (!el) return\`), используй \`?.\` для чтения и подключай скрипт с \`defer\` или в конце \`body\`.`,
        },
        {
          type: 'walkthrough',
          title: 'Разбор: создать, настроить, вставить',
          language: 'javascript',
          code: `const list = document.querySelector('#list')
const item = document.createElement('li')
item.className = 'task'
item.textContent = 'Новая задача'
list.append(item)`,
          steps: [
            {
              title: 'Найти контейнер',
              lines: [1],
              body: 'Ссылка на родителя сохраняется один раз. Если элемента с id list нет, получим null — следующая строка с `append` тогда упадёт.',
            },
            {
              title: 'Создать узел',
              lines: [2],
              body: '`createElement` создаёт элемент в памяти. Он ещё нигде не отображается: страница о нём не знает, пока его не вставят в дерево.',
            },
            {
              title: 'Настроить',
              lines: [3, 4],
              body: '`className` заменяет все классы сразу, `classList.add` добавляет один. `textContent` вставляет текст безопасно: даже строка с тегами останется текстом.',
            },
            {
              title: 'Вставить в документ',
              lines: [5],
              body: '`append` добавляет элемент последним ребёнком. Только теперь браузер отрисует его на странице. Для вставки в начало есть `prepend`, рядом — `before` и `after`.',
            },
          ],
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с DOM',
          language: 'js',
          html: `<input id="text" value="Новый пункт" />
<button id="add" type="button">Добавить</button>
<ul id="list"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input, button { padding: 6px; }
li { margin: 4px 0; cursor: pointer; }`,
          js: `const list = document.getElementById('list')
const input = document.getElementById('text')

document.getElementById('add').addEventListener('click', () => {
  const li = document.createElement('li')
  li.textContent = input.value
  li.addEventListener('click', () => li.remove())
  list.append(li)
})`,
          note: 'Меняй код: попробуй innerHTML вместо textContent, добавь класс через classList или удаление по клику. Превью обновится автоматически.',
        },
      ],
      quiz: [
        {
          id: 'js-dom-q1',
          question: 'Какой способ вывести пользовательский текст безопаснее?',
          options: ['element.innerHTML = text', 'element.textContent = text', 'document.write(text)', 'eval(text)'],
          correct: 1,
          explanation: 'textContent вставляет текст как текст и не разбирает HTML, поэтому XSS невозможен.',
        },
        {
          id: 'js-dom-q2',
          question: 'Что возвращает querySelectorAll?',
          options: [
            'Первый совпавший элемент',
            'Статический NodeList всех совпадений',
            'Массив строк',
            'HTML-строку',
          ],
          correct: 1,
          explanation: 'Это NodeList: он похож на массив и поддерживает forEach, но не является массивом.',
        },
        {
          id: 'js-dom-q3',
          question: 'Как добавить класс active элементу?',
          options: [
            "element.className.add('active')",
            "element.classList.add('active')",
            "element.style.add('active')",
            "element.setAttribute('classList', 'active')",
          ],
          correct: 1,
          explanation: 'classList предоставляет методы add, remove, toggle и contains.',
        },
      ],
      skills: ['js-dom-skill'],
      prerequisites: ['js-objects'],
      xp: 50,
    },
    {
      id: 'js-events-forms',
      moduleId: 'js-dom',
      territoryId: 'javascript',
      title: 'События, формы и модули',
      summary: 'addEventListener, всплытие, делегирование, отправка форм и разделение кода на модули.',
      duration: 26,
      goals: [
        'Подписываться на события и отписываться от них',
        'Понимать всплытие и применять делегирование',
        'Обрабатывать формы без перезагрузки страницы',
        'Выносить код в модули через import/export',
      ],
      sections: [
        {
          type: 'text',
          title: 'Событие — это сигнал',
          body: `Браузер замечает действия пользователя и создаёт события: клик, ввод, отправку формы, нажатие клавиши. Обработчик — функция, которую ты подписываешь на событие.

Событие несёт объект с данными: \`event.target\` (где именно произошло), \`event.currentTarget\` (где висит обработчик), \`event.key\` для клавиатуры и методы вроде \`preventDefault()\`.`,
        },
        {
          type: 'code',
          title: 'Подписка и отписка',
          language: 'javascript',
          code: `const button = document.querySelector('#save')

function handleSave(event) {
  event.preventDefault()
  console.log('Кнопка:', event.currentTarget)
}

button.addEventListener('click', handleSave)
// button.removeEventListener('click', handleSave)`,
          caption: 'Для отписки нужна та же самая ссылка на функцию. Анонимную стрелку так не убрать.',
        },
        {
          type: 'text',
          title: 'Всплытие и делегирование',
          body: `Событие сначала срабатывает на цели, а затем **всплывает** к родителям вплоть до document. Поэтому можно повесить один слушатель на контейнер и обрабатывать клики по всем его детям.

В обработчике смотри на \`event.target\` и поднимайся к нужному элементу через \`closest(selector)\`. Такой подход называется делегированием: он экономит слушатели и работает для элементов, добавленных позже.`,
        },
        {
          type: 'code',
          title: 'Делегирование',
          language: 'javascript',
          code: `document.querySelector('.list').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action="delete"]')
  if (!button) return
  button.closest('li').remove()
})`,
          caption: 'Слушатель один, а работает для любого количества пунктов.',
        },
        {
          type: 'compare',
          title: 'click на кнопке против submit на форме',
          left: {
            title: 'click',
            body: 'Сработает только по клику. Не поймает отправку формы по Enter и зависит от того, куда именно нажали.',
            code: `button.addEventListener('click', save)`,
          },
          right: {
            title: 'submit',
            body: 'Срабатывает и по кнопке, и по Enter. Лучшее место для проверки данных и единой обработки.',
            code: `form.addEventListener('submit', save)`,
          },
        },
        {
          type: 'code',
          title: 'Обработка формы',
          language: 'javascript',
          code: `const form = document.querySelector('#signup')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const data = new FormData(form)
  const email = String(data.get('email')).trim()

  if (!email.includes('@')) {
    form.querySelector('.error').textContent = 'Проверь email'
    return
  }

  console.log({ email })
  form.reset()
})`,
          caption: 'preventDefault останавливает перезагрузку страницы, FormData собирает значения по атрибутам name.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: задачи с делегированием',
          description: 'Форма добавляет пункт, а один слушатель на списке удаляет любой из них.',
          html: `<form id="form">
  <input id="task" placeholder="Задача" />
  <button type="submit">Добавить</button>
</form>
<ul id="list">
  <li>Разобрать события <button data-action="delete">×</button></li>
</ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input { padding: 6px; }
button { padding: 6px 10px; cursor: pointer; }
li { margin: 6px 0; }`,
          js: `const form = document.getElementById('form')
const list = document.getElementById('list')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const input = document.getElementById('task')
  const value = input.value.trim()
  if (!value) return

  const li = document.createElement('li')
  li.textContent = value + ' '
  const button = document.createElement('button')
  button.dataset.action = 'delete'
  button.textContent = '×'
  li.append(button)
  list.append(li)
  input.value = ''
})

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action="delete"]')
  if (!button) return
  button.closest('li').remove()
})`,
        },
        {
          type: 'warning',
          title: 'Слушатели не исчезают сами',
          body: `Слушатель держит ссылку на функцию и на элемент. Если подписываешься на \`window\` или \`document\` и удаляешь разметку, отпишись явно через \`removeEventListener\`. Для одноразовых событий используй опцию \`{ once: true }\`, для тяжёлых обработчиков прокрутки — \`{ passive: true }\`.`,
        },
        {
          type: 'code',
          title: 'Модули',
          language: 'javascript',
          code: `// math.js
export const PI = 3.14
export function square(x) {
  return x * x
}
export default function cube(x) {
  return x * x * x
}

// app.js
import cube, { PI, square } from './math.js'`,
          caption: 'Каждый модуль имеет свою область видимости. В браузере подключай входной файл с type="module".',
        },
        {
          type: 'table',
          title: 'Частые события',
          head: ['Событие', 'Когда срабатывает'],
          rows: [
            ['click', 'Клик мышью или нажатие на кнопку.'],
            ['submit', 'Отправка формы.'],
            ['input', 'Каждое изменение значения поля.'],
            ['change', 'Завершённое изменение (для select и checkbox).'],
            ['keydown', 'Нажатие клавиши.'],
            ['focus / blur', 'Получение и потеря фокуса.'],
            ['DOMContentLoaded', 'HTML разобран, DOM готов.'],
          ],
        },
        {
          type: 'text',
          title: 'Событие проходит три фазы',
          body: `Когда ты кликаешь по кнопке внутри списка, событие не возникает «только на кнопке». Оно идёт по дереву DOM в три этапа: **захват** (capture) сверху вниз от \`window\` к цели, **цель** (target), **всплытие** (bubble) от цели обратно вверх. \`addEventListener\` по умолчанию слушает всплытие; опция \`{ capture: true }\` переключает обработчик на захват.

Внутри обработчика важно различать \`event.target\` (фактический элемент, по которому кликнули) и \`event.currentTarget\` (элемент, на котором висит обработчик). Для обычной функции \`this\` внутри обработчика равен \`currentTarget\`; у стрелочной функции своего \`this\` нет.`,
        },
        {
          type: 'compare',
          title: 'preventDefault против stopPropagation',
          left: {
            title: 'preventDefault',
            body: 'Отменяет стандартное действие браузера: отправку формы, переход по ссылке, прокрутку. Само событие продолжает распространяться.',
            code: `form.addEventListener('submit', (e) => {
  e.preventDefault()
  // страница не перезагрузится
})`,
          },
          right: {
            title: 'stopPropagation',
            body: 'Останавливает передачу события другим элементам, но стандартное действие останется. Часто нужно оба вызова, если хочешь и отменить, и остановить.',
            code: `link.addEventListener('click', (e) => {
  e.stopPropagation()
  // переход по ссылке всё равно
  // случится без preventDefault
})`,
          },
        },
        {
          type: 'table',
          title: 'Полезные свойства события',
          head: ['Свойство или метод', 'Что даёт'],
          rows: [
            ['event.target', 'Элемент, на котором произошло событие.'],
            ['event.currentTarget', 'Элемент, к которому привязан обработчик.'],
            ['event.key', 'Символ клавиши для keydown (Enter, Escape, a).'],
            ['event.defaultPrevented', 'true, если действие уже отменено.'],
            ['event.preventDefault()', 'Отменить действие браузера по умолчанию.'],
            ['event.stopPropagation()', 'Остановить всплытие или захват.'],
          ],
        },
        {
          type: 'walkthrough',
          title: 'Разбор: делегирование кликов',
          language: 'javascript',
          code: `const list = document.querySelector('#list')

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action="delete"]')
  if (!button) return
  button.closest('li').remove()
})`,
          steps: [
            {
              title: 'Один контейнер',
              lines: [1],
              body: 'Ссылка на список сохраняется. Делегирование работает, пока контейнер существует в документе.',
            },
            {
              title: 'Один слушатель на всех',
              lines: [3],
              body: 'Обработчик вешается не на каждую кнопку, а на родителя. Он сработает для любого клика внутри списка, в том числе для элементов, добавленных позже.',
            },
            {
              title: 'Кто был целью',
              lines: [4],
              body: '`event.target` — самый глубокий элемент клика. `closest` поднимается от него вверх и ищет кнопку удаления: если кликнули по тексту или иконке внутри кнопки, она всё равно найдётся.',
            },
            {
              title: 'Защитная проверка',
              lines: [5],
              body: 'Если клик был не по кнопке удаления, `closest` вернул null. Guard clause выходит из обработчика и не трогает остальную разметку.',
            },
            {
              title: 'Удаление',
              lines: [6],
              body: 'Второй `closest` находит ближайший `li` и удаляет его из дерева. Слушатель на списке остаётся и продолжает работать для оставшихся пунктов.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Расставь шаги обработки формы',
          variant: 'order',
          prompt: 'Восстанови правильный порядок событий и действий при отправке формы без перезагрузки.',
          items: [
            'Пользователь нажимает «Отправить» или Enter в поле формы.',
            'Браузер создаёт событие submit и вызывает обработчик формы.',
            'Обработчик вызывает event.preventDefault() и отменяет перезагрузку.',
            'FormData собирает значения полей по их атрибутам name.',
            'Код проверяет данные и решает: показать ошибку или отправить запрос.',
            'Поля очищаются через form.reset() после успешной обработки.',
          ],
          explanation: `Сначала событие возникает и доходит до обработчика, затем отменяется стандартное поведение. Только после этого есть смысл читать данные через FormData, проверять их и очищать форму. Если вызвать reset() раньше, значения будут потеряны до чтения.`,
        },
      ],
      quiz: [
        {
          id: 'js-events-forms-q1',
          question: 'Зачем вызывать event.preventDefault() в обработчике submit?',
          options: [
            'Отменить стандартную отправку формы и перезагрузку страницы',
            'Остановить всплытие',
            'Удалить форму',
            'Очистить поля',
          ],
          correct: 0,
          explanation: 'Браузер по умолчанию отправляет форму и перезагружает страницу. preventDefault отменяет это поведение.',
        },
        {
          id: 'js-events-forms-q2',
          question: 'Как в делегированном обработчике понять, по какому элементу кликнули?',
          options: [
            'Через event.target и closest(selector)',
            'Через event.currentTarget, он всегда кнопка',
            'Через event.key',
            'Через event.timeStamp',
          ],
          correct: 0,
          explanation: 'event.target — фактическая цель клика. closest поднимается к нужному элементу.',
        },
        {
          id: 'js-events-forms-q3',
          question: 'Какой синтаксис экспортирует функцию по имени?',
          options: ['export default function', 'export function square(x) {}', 'module.exports = square', 'import function square'],
          correct: 1,
          explanation: 'export перед объявлением даёт именованный экспорт. default экспортирует одну сущность по умолчанию.',
        },
        {
          id: 'js-events-forms-q4',
          question: 'Куда распространяется событие после срабатывания на цели?',
          options: [
            'Вверх к родителям и документу (bubbling)',
            'Только к дочерним элементам',
            'Никуда, событие заканчивается на цели',
            'На сервер',
          ],
          correct: 0,
          explanation: 'Фаза всплытия идёт от цели к корню документа. На ней и построено делегирование.',
        },
      ],
      skills: ['js-events-skill', 'js-modules-skill'],
      prerequisites: ['js-dom-basics'],
      xp: 60,
    },
    {
      id: 'js-async-basics',
      moduleId: 'js-async',
      territoryId: 'javascript',
      title: 'Асинхронность: Promise, async/await и Fetch',
      summary: 'Как не блокировать страницу, работать с обещаниями, загружать данные и правильно обрабатывать ошибки.',
      duration: 30,
      goals: [
        'Понимать разницу между синхронным и асинхронным кодом',
        'Читать цепочки Promise и ошибки в них',
        'Писать async/await с try/catch',
        'Проверять HTTP-ответ и разбирать JSON',
      ],
      sections: [
        {
          type: 'text',
          title: 'Один поток, много ожиданий',
          body: `JavaScript выполняет код в одном потоке. Если бы запрос к серверу или таймер останавливали всё, страница замирала бы на каждое ожидание. Вместо этого долгие операции откладываются, а их результат возвращается позже через **Promise**.

Асинхронный код не делает браузер многопоточным: он просто позволяет не блокировать очередь задач, пока ждём ответ.`,
        },
        {
          type: 'tip',
          title: 'Promise — это обещание результата',
          body: `Promise (обещание) — объект-квитанция: сейчас результата нет, но он появится позже. Квитанция бывает в одном из трёх состояний: **pending** (ещё ждём), **fulfilled** (успех со значением) или **rejected** (ошибка). Состояние меняется один раз и навсегда.

\`.then(callback)\` подписывается на успех, \`.catch(callback)\` — на ошибку, \`.finally(callback)\` выполняется в любом случае. Каждый из них возвращает **новый** Promise, поэтому вызовы выстраиваются в цепочку. \`await\` делает то же ожидание, но записывает результат как обычное значение: \`const data = await promise\`.`,
        },
        {
          type: 'code',
          title: 'Promise и цепочка',
          language: 'javascript',
          code: `const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms)
})

wait(500)
  .then(() => console.log('прошло полсекунды'))
  .catch((error) => console.error('ошибка', error))
  .finally(() => console.log('конец'))`,
          caption: 'then получает результат, catch ловит ошибку, finally выполняется в любом случае.',
        },
        {
          type: 'compare',
          title: 'Callback против async/await',
          left: {
            title: 'Вложенные callback',
            body: 'Каждый следующий шаг живёт внутри предыдущего. Ошибки приходится обрабатывать на каждом уровне, а читать такую пирамиду тяжело.',
            code: `loadUser(id, (user) => {
  loadOrders(user, (orders) => {
    render(orders)
  })
})`,
          },
          right: {
            title: 'async/await',
            body: 'Код выглядит как обычная последовательность строк. Ошибки собираются одним try/catch.',
            code: `async function showOrders(id) {
  const user = await loadUser(id)
  const orders = await loadOrders(user)
  render(orders)
}`,
          },
        },
        {
          type: 'code',
          title: 'async/await и try/catch',
          language: 'javascript',
          code: `async function loadUser() {
  try {
    const response = await fetch('/api/user')
    if (!response.ok) {
      throw new Error('HTTP ' + response.status)
    }
    const user = await response.json()
    return user
  } catch (error) {
    console.error('Не удалось загрузить:', error.message)
    return null
  }
}`,
          caption: 'async-функция всегда возвращает Promise. await разворачивает результат другого промиса.',
        },
        {
          type: 'code',
          title: 'Fetch API',
          language: 'javascript',
          code: `fetch('/api/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Новая задача' }),
})
  .then((response) => {
    if (!response.ok) throw new Error('HTTP ' + response.status)
    return response.json()
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error))`,
          caption: 'response.json() тоже возвращает Promise: тело ответа читается асинхронно.',
        },
        {
          type: 'table',
          title: 'HTTP в двух словах',
          head: ['Понятие', 'Значение'],
          rows: [
            ['GET', 'Получить данные.'],
            ['POST', 'Создать ресурс или отправить данные.'],
            ['PUT / PATCH', 'Заменить целиком / обновить частично.'],
            ['DELETE', 'Удалить ресурс.'],
            ['200 / 201', 'Успех / ресурс создан.'],
            ['400', 'Некорректный запрос.'],
            ['401 / 403', 'Не авторизован / нет прав.'],
            ['404', 'Ресурс не найден.'],
            ['500', 'Ошибка на сервере.'],
          ],
        },
        {
          type: 'warning',
          title: 'fetch не падает на 404',
          body: `\`fetch\` отклоняет промис только при сетевой ошибке. Ответ 404 или 500 считается успешным завершением запроса, поэтому проверяй \`response.ok\` (статус 200–299) и только потом вызывай \`response.json()\`.`,
        },
        {
          type: 'text',
          title: 'JSON: общий язык обмена данными',
          body: `JSON (JavaScript Object Notation) — текстовый формат данных. Он похож на запись объектов и массивов в JavaScript, но строже: ключи всегда в двойных кавычках, а функций, \`undefined\`, комментариев и одиночных кавычек нет. \`JSON.stringify(value)\` превращает значение в строку, \`JSON.parse(text)\` разбирает строку обратно.

Формат понимают почти все языки и API, поэтому JSON — общий язык между сервером и браузером. На некорректной строке \`JSON.parse\` бросает \`SyntaxError\`, поэтому данные извне разбирай в \`try/catch\`.`,
        },
        {
          type: 'code',
          title: 'JSON',
          language: 'javascript',
          code: `const user = { name: 'Аня', skills: ['js'] }
const json = JSON.stringify(user)
const parsed = JSON.parse(json)

localStorage.setItem('user', json)
const saved = JSON.parse(localStorage.getItem('user') ?? 'null')`,
          caption: 'JSON.parse бросает SyntaxError на некорректной строке, поэтому внешние данные разбирай в try/catch.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: имитация запроса',
          description: 'Кнопка запускает Promise с задержкой и показывает состояние загрузки.',
          html: `<button id="load" type="button">Загрузить данные</button>
<p id="out">Нажми кнопку</p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
button { padding: 8px 12px; }
#out { margin-top: 12px; font-weight: 600; }`,
          js: `function fakeRequest() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ title: 'Данные с сервера', items: 3 }), 800)
  })
}

document.getElementById('load').addEventListener('click', async () => {
  const out = document.getElementById('out')
  out.textContent = 'Загрузка...'
  const data = await fakeRequest()
  out.textContent = data.title + ': ' + data.items + ' элемента'
})`,
        },
        {
          type: 'steps',
          title: 'Чек-лист асинхронного запроса',
          items: [
            { title: 'Покажи загрузку', body: 'Пользователь должен видеть, что запрос выполняется.' },
            { title: 'Оберни в try/catch', body: 'Сеть, JSON и собственные проверки могут бросить ошибку.' },
            { title: 'Проверь response.ok', body: '404 и 500 не являются отклонённым промисом.' },
            { title: 'Разбери ответ', body: 'await response.json() или response.text() в зависимости от формата.' },
            { title: 'Обработай пустой результат', body: 'Пустой массив и null нужно показывать по-разному.' },
            { title: 'Спрячь загрузку в finally', body: 'Индикатор должен исчезнуть и при ошибке тоже.' },
          ],
        },
        {
          type: 'text',
          title: 'Call stack, очередь задач и event loop',
          body: `JavaScript выполняет инструкции в одном потоке: на **стеке вызовов** (call stack) в каждый момент работает одна функция. Но сеть, таймеры и события обрабатываются браузером отдельно. Когда операция завершается, её callback попадает в очередь, а **event loop** передаёт его на стек, как только тот опустеет.

Очередей две: микрозадачи (\`Promise.then\`, продолжения \`await\`) и макрозадачи (\`setTimeout\`, события, сетевые ответы). Микрозадачи выполняются раньше: event loop опустошает их полностью, прежде чем взять следующую макрозадачу. Поэтому \`await\` не блокирует страницу: приостанавливается только текущая async-функция, а браузер успевает рисовать и реагировать на клики.

Promise всегда находится в одном из трёх состояний: **pending** (ждём), **fulfilled** (успех со значением) или **rejected** (ошибка). Состояние меняется один раз и навсегда; \`then\`, \`catch\` и \`finally\` возвращают новый Promise, что и позволяет строить цепочки.`,
        },
        {
          type: 'steps',
          title: 'Что происходит при await fetch',
          items: [
            { title: 'Запрос отправлен', body: 'fetch сразу возвращает Promise в состоянии pending; код не стоит на месте.' },
            { title: 'await приостанавливает функцию', body: 'Управление возвращается в event loop: страница продолжает реагировать на пользователя.' },
            { title: 'Ответ пришёл', body: 'Promise получает объект Response, await отдаёт его дальше.' },
            { title: 'Проверка статуса', body: 'response.ok истинно для 200–299. Для 404 и 500 нужно бросать ошибку самому.' },
            { title: 'Чтение тела', body: 'await response.json() — ещё одно асинхронное ожидание: тело ответа тоже приходит не сразу.' },
            { title: 'Использование или catch', body: 'Данные рендерятся, а ошибки сети, JSON и собственные throw ловит try/catch.' },
          ],
        },
        {
          type: 'mistake',
          title: 'Забытый await',
          body: `Без \`await\` в переменной лежит Promise, а не данные: \`const user = loadUser()\` даст \`Promise\`, и \`user.name\` будет \`undefined\`. То же с \`response.json()\`: \`const data = response.json()\` — это обещание, которое нужно дождаться. Ошибка коварна тем, что код не падает сразу, а \`console.log\` показывает \`Promise {<pending>}\`. Заодно \`try/catch\` не поймает отказ промиса, который никто не ждал.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: порядок вывода в event loop',
          language: 'javascript',
          code: `console.log('1')
setTimeout(() => console.log('2'), 0)
Promise.resolve().then(() => console.log('3'))
console.log('4')`,
          steps: [
            {
              title: 'Синхронная строка',
              lines: [1],
              output: '1',
              note: 'Код выполняется сверху вниз, пока стек занят синхронными инструкциями.',
            },
            {
              title: 'Таймер зарегистрирован',
              lines: [2],
              output: '1',
              note: 'setTimeout не выполняет callback сейчас: даже с задержкой 0 он ставится в очередь макрозадач.',
            },
            {
              title: 'Промис уже выполнен',
              lines: [3],
              output: '1',
              note: 'Promise.resolve() сразу даёт fulfilled-промис, поэтому then-колбэк попадает в очередь микрозадач.',
            },
            {
              title: 'Синхронный код закончился',
              lines: [4],
              output: '1\n4',
              note: 'Печатается 4. Стек опустел, теперь event loop разбирает очереди.',
            },
            {
              title: 'Микрозадачи',
              lines: [3],
              output: '1\n4\n3',
              note: 'Микрозадачи идут первыми: колбэк промиса печатает 3.',
            },
            {
              title: 'Макрозадачи',
              lines: [2],
              output: '1\n4\n3\n2',
              note: 'Только теперь таймер печатает 2. Итоговый порядок 1, 4, 3, 2 — классический пример для понимания event loop.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что напечатает консоль?',
          code: `async function getValue() {
  return 42
}

const result = getValue()
console.log(result)`,
          language: 'javascript',
          options: ['42', 'Promise { 42 }', 'undefined', 'Ошибка: async без await'],
          correct: 1,
          explanation: `async-функция всегда возвращает Promise: \`return 42\` упаковывается в успешный промис. В консоли будет объект Promise (браузер может показать его как Promise {<fulfilled>: 42}). Чтобы получить 42, нужно \`await getValue()\` или \`getValue().then(...)\`.`,
        },
      ],
      quiz: [
        {
          id: 'js-async-q1',
          question: 'Что делает fetch при ответе 404?',
          options: [
            'Отклоняет промис',
            'Успешно завершает промис с response, у которого ok = false',
            'Бросает исключение',
            'Возвращает null',
          ],
          correct: 1,
          explanation: 'fetch отклоняется только при сетевых ошибках. HTTP-статус нужно проверять вручную через response.ok.',
        },
        {
          id: 'js-async-q2',
          question: 'Что всегда возвращает async-функция?',
          options: ['Promise', 'Своё значение напрямую', 'undefined', 'Callback'],
          correct: 0,
          explanation: 'Даже если внутри есть return числа, снаружи async-функция отдаёт Promise с этим числом.',
        },
        {
          id: 'js-async-q3',
          question: 'Что делает await?',
          options: [
            'Блокирует весь браузер',
            'Приостанавливает текущую async-функцию до завершения промиса',
            'Запускает новый поток',
            'Преобразует значение в JSON',
          ],
          correct: 1,
          explanation: 'await ждёт только свою async-функцию. Остальной код и интерфейс продолжают работать.',
        },
        {
          id: 'js-async-q4',
          question: 'Что произойдёт при JSON.parse("не json")?',
          options: ['Вернёт null', 'Вернёт строку', 'Бросит SyntaxError', 'Тихо вернёт undefined'],
          correct: 2,
          explanation: 'JSON.parse требует корректный JSON и бросает исключение при ошибке разбора.',
        },
      ],
      skills: ['js-promises-skill', 'js-async-skill', 'js-errors-skill', 'js-http-skill'],
      prerequisites: ['js-functions-scope'],
      xp: 70,
    },
    {
      id: 'js-array-basics',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Массивы: основы',
      summary: 'Зачем нужны массивы, как работают индексы и length, что делают push/pop/shift/unshift и почему копия массива может изменить оригинал.',
      duration: 22,
      goals: [
        'Объяснять, зачем массив нужен вместо десятка отдельных переменных',
        'Создавать массивы и читать элементы по индексу',
        'Добавлять и удалять элементы с обоих концов массива',
        'Понимать, что присваивание копирует ссылку, а не содержимое',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем массив',
          body: `Представь, что нужно хранить оценки трёх игроков. Можно завести три переменные: \`score1\`, \`score2\`, \`score3\`. Но игроков может стать тридцать, а потом сто. Заводить сотню имён бессмысленно: нужна одна переменная, которая хранит **список значений** и умеет отвечать на вопрос «дай мне элемент номер i».

Массив (array) — это упорядоченный список. У него есть длина и пронумерованные позиции. Аналогия: вагонетки в составе поезда, идущие строго по порядку. Номер вагона — индекс, количество вагонов — \`length\`. Поезд можно удлинить с хвоста или головы, отцепить вагон, но нумерация всегда начинается с нуля: первый вагон имеет номер 0, а не 1.`,
        },
        {
          type: 'code',
          title: 'Создание, индекс и length',
          language: 'javascript',
          code: `const fruits = ['яблоко', 'груша', 'слива']
const empty = []
const mixed = ['текст', 42, true, null]

console.log(fruits[0])      // 'яблоко'
console.log(fruits[2])      // 'слива'
console.log(fruits[3])      // undefined — за границей
console.log(fruits.length)  // 3
console.log(fruits.at(-1))  // 'слива' — последний`,
          caption: 'Массив может хранить значения разных типов, но на практике лучше держать внутри однотипные данные. Квадратные скобки с индексом читают элемент, .length возвращает количество.',
        },
        {
          type: 'table',
          title: 'Операции с концами массива',
          head: ['Метод', 'Что делает', 'Что возвращает', 'Меняет массив?'],
          rows: [
            ['push(item)', 'Добавляет в конец', 'Новую длину', 'Да'],
            ['pop()', 'Удаляет последний', 'Удалённый элемент', 'Да'],
            ['unshift(item)', 'Добавляет в начало', 'Новую длину', 'Да'],
            ['shift()', 'Удаляет первый', 'Удалённый элемент', 'Да'],
            ['slice(start, end)', 'Копирует участок', 'Новый массив', 'Нет'],
          ],
        },
        {
          type: 'code',
          title: 'Четыре метода — две стороны',
          language: 'javascript',
          code: `const queue = ['Аня', 'Игорь']

queue.push('Лев')       // в конец
queue.unshift('Мира')    // в начало
console.log(queue)      // ['Мира', 'Аня', 'Игорь', 'Лев']

const last = queue.pop()    // 'Лев'
const first = queue.shift() // 'Мира'
console.log(first, last, queue)`,
          caption: 'push/pop работают с концом, unshift/shift — с началом. Все четыре мутируют исходный массив. Названия легко запомнить: push и pop звучат как «втолкнуть» и «вытолкнуть».',
        },
        {
          type: 'trace',
          title: 'Трассировка: как меняется массив',
          language: 'javascript',
          code: `const stack = ['html', 'css']
stack.push('js')
stack.pop()
stack.unshift('git')
console.log(stack.length)
console.log(stack[1])`,
          steps: [
            {
              title: 'Исходный массив',
              lines: [1],
              variables: { stack: "['html', 'css']" },
              note: 'Два элемента: html на индексе 0, css на индексе 1. length пока 2.',
            },
            {
              title: 'push',
              lines: [2],
              variables: { stack: "['html', 'css', 'js']" },
              note: 'js добавляется в конец. push возвращает новую длину 3, но результат здесь никто не сохраняет.',
            },
            {
              title: 'pop',
              lines: [3],
              variables: { stack: "['html', 'css']" },
              note: 'pop удаляет последний элемент js и возвращает его. Массив снова из двух элементов.',
            },
            {
              title: 'unshift',
              lines: [4],
              variables: { stack: "['git', 'html', 'css']" },
              note: 'git встаёт в начало, все остальные индексы сдвигаются вправо: html теперь на 1, css на 2.',
            },
            {
              title: 'length',
              lines: [5],
              variables: { stack: "['git', 'html', 'css']", result: 3 },
              output: '3',
              note: 'Длина снова 3, но состав другой: добавили git и убрали js.',
            },
            {
              title: 'Доступ по индексу',
              lines: [6],
              variables: { stack: "['git', 'html', 'css']" },
              output: '3\nhtml',
              note: 'Индекс 1 теперь указывает на html, а не на css: unshift сдвинул элементы. Поэтому сдвиги в начало массива дороже, чем в конец.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Присваивание копирует ссылку',
          body: `\`const a = [1, 2]\`\n\`const b = a\`\n\`b.push(3)\`\n\`console.log(a)\` // [1, 2, 3]\n\nПеременная хранит не сами элементы, а ссылку на массив в памяти. \`b = a\` копирует ссылку: обе переменные смотрят на один и тот же список. Если нужна независимая копия, создай её явно: \`const b = [...a]\` или \`const b = a.slice()\`. Сравнение массивов тоже проверяет ссылку: \`[1, 2] === [1, 2]\` даёт \`false\`, потому что это два разных массива с одинаковым содержимым.`,
        },
        {
          type: 'text',
          title: 'Вложенные массивы',
          body: `Массив может хранить другие массивы: так получаются таблицы, матрицы и игровые поля. Читать их нужно по цепочке индексов слева направо: \`board[1][0]\` означает «строка 1, столбец 0». Первый индекс выбирает внутренний массив (строку), второй — элемент внутри него.

Вложенные массивы тоже передаются по ссылке, причём \`[...board]\` скопирует только внешний уровень: внутренние строки останутся общими. Для полной независимой копии нужна копия и внешнего, и каждого внутреннего массива — например, \`board.map((row) => [...row])\`.`,
        },
        {
          type: 'code',
          title: 'Игровое поле как матрица',
          language: 'javascript',
          code: `const board = [
  ['x', 'o', ''],
  ['', 'x', 'o'],
]

console.log(board[1][0]) // ''
board[0][2] = 'x'
console.log(board[0])    // ['x', 'o', 'x']`,
          caption: 'board[1] — это второй внутренний массив, а board[1][0] — его первый элемент. Обратное к строке и столбцу легко перепутать: договорись о порядке и держись его.',
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что напечатает код?',
          code: `const nums = [10, 20, 30]
const copy = nums
copy.push(40)
nums[0] = 5
console.log(nums.length, copy[0])`,
          language: 'javascript',
          options: ['4 5', '4 10', '3 5', '3 10'],
          correct: 0,
          explanation: `copy и nums — две ссылки на один массив. push через copy добавляет 40 (длина 4), а nums[0] = 5 меняет первый элемент, видимый через обе переменные. Поэтому 4 и 5. Если бы копия создавалась через [...nums], получилось бы 3 10: оригинал остался бы нетронутым.`,
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с инвентарём',
          language: 'js',
          html: `<h3>Инвентарь</h3>
<p id="list"></p>
<p id="info"></p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
#list { font-size: 18px; }
#info { color: #64748b; }`,
          js: `const items = ['меч', 'щит']

items.push('зелье')
items.unshift('карта')
items.pop()

const list = document.getElementById('list')
list.textContent = items.join(' · ')
document.getElementById('info').textContent = 'Элементов: ' + items.length`,
          note: 'Поменяй порядок вызовов, добавь items.shift() или второй push. Обрати внимание, как меняются индексы после unshift/shift.',
        },
        {
          type: 'mistake',
          title: 'Дырки в массиве',
          body: `\`delete arr[1]\` выглядит как удаление, но не сдвигает элементы и не уменьшает \`length\`: на месте элемента остаётся пустая позиция, а \`arr.length\` не меняется. Присваивание \`arr[5] = 9\` короткому массиву тоже создаёт дырки. Для настоящего удаления используй \`arr.splice(index, 1)\` (с сохранением порядка) или \`arr.pop()\` для последнего элемента.`,
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Индексы начинаются с 0, последний индекс — \`length - 1\`, его же читает \`at(-1)\`.\n- \`push/pop\` работают с концом, \`unshift/shift\` — с началом; все четыре мутируют массив.\n- Присваивание массива копирует ссылку. Для копии используй \`[...arr]\` или \`arr.slice()\`.\n- Вложенные массивы требуют вложенной копии.\n- Обращение за границу даёт \`undefined\`, а не ошибку.`,
        },
      ],
      quiz: [
        {
          id: 'js-array-basics-q1',
          question: 'Какой индекс у первого элемента массива?',
          options: ['1', '0', '-1', 'Зависит от length'],
          correct: 1,
          explanation: 'Нумерация начинается с нуля: первый элемент имеет индекс 0, последний — length - 1.',
        },
        {
          id: 'js-array-basics-q2',
          question: 'Что возвращает метод push?',
          options: ['Добавленный элемент', 'Новую длину массива', 'Копию массива', 'undefined'],
          correct: 1,
          explanation: 'push возвращает новую длину массива, а не сам элемент. pop и shift, наоборот, возвращают удалённые элементы.',
        },
        {
          id: 'js-array-basics-q3',
          question: 'Что выведет код: const a = [1, 2]; const b = a; b.push(3); console.log(a.length)?',
          options: ['2', '3', 'undefined', 'Ошибку: a нельзя менять'],
          correct: 1,
          explanation: 'b хранит ту же ссылку, что и a. push через b изменил общий массив, поэтому длина a тоже стала 3.',
        },
      ],
      skills: ['js-array-basics-skill'],
      prerequisites: ['js-functions-scope'],
      xp: 40,
    },
    {
      id: 'js-array-iteration',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Перебор массивов',
      summary: 'for, for...of, forEach и map: чем перебор отличается от преобразования, зачем нужен index и как работают break и continue.',
      duration: 22,
      goals: [
        'Выбирать между классическим for, for...of и forEach',
        'Отличать перебор ради побочного эффекта от преобразования в новый массив',
        'Использовать индекс элемента там, где он действительно нужен',
        'Понимать, почему break не работает внутри forEach',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем перебирать массив',
          body: `Массив хранит много значений, но по одному обращаться к ним приходится редко. Обычно нужно **пройти по всем**: посчитать сумму, найти нужный элемент, вывести список на страницу. Перебор (iteration) — это повторяющееся действие для каждого элемента коллекции.

Сначала решай, зачем ты идёшь по массиву. Если нужно **что-то сделать** с каждым элементом (вывести, накопить, изменить DOM) — это перебор. Если нужно **получить новую коллекцию** или одно итоговое значение — это преобразование, и для него есть отдельные методы. Смешивать эти намерения в одном вызове не стоит.`,
        },
        {
          type: 'code',
          title: 'Классический for: индекс под контролем',
          language: 'javascript',
          code: `const scores = [80, 95, 60]

for (let i = 0; i < scores.length; i++) {
  console.log(i, scores[i])
}`,
          caption: 'Три части в скобках: начальное значение, условие продолжения, шаг после каждой итерации. i доступен внутри тела, поэтому можно вывести номер элемента.',
        },
        {
          type: 'code',
          title: 'for...of: только значения',
          language: 'javascript',
          code: `const scores = [80, 95, 60]

for (const score of scores) {
  console.log(score)
}`,
          caption: 'Короче и читаемее, когда индекс не нужен. Работает не только с массивами, но и со строками, Map и Set. break и continue доступны.',
        },
        {
          type: 'compare',
          title: 'for против for...of',
          left: {
            title: 'for',
            body: 'Нужен индекс, нестандартный шаг (например, каждое второе значение) или изменение массива во время прохода. Больше служебного шума.',
            code: `for (let i = 0; i < items.length; i += 2) {
  console.log(items[i])
}`,
          },
          right: {
            title: 'for...of',
            body: 'Нужны только значения и весь массив по порядку. Меньше шансов ошибиться с границей или бесконечным циклом.',
            code: `for (const item of items) {
  console.log(item)
}`,
          },
        },
        {
          type: 'code',
          title: 'forEach: callback для каждого элемента',
          language: 'javascript',
          code: `const scores = [80, 95, 60]

scores.forEach((score, index, array) => {
  console.log(index, score, 'из', array.length)
})`,
          caption: 'Первый аргумент callback — значение, второй — индекс, третий — сам массив. Порядок аргументов фиксирован, их можно взять частично: (score) => ...',
        },
        {
          type: 'table',
          title: 'Перебор или преобразование?',
          head: ['Инструмент', 'Что делает', 'Возвращает', 'Когда выбирать'],
          rows: [
            ['for', 'Повторяет блок, пока условие истинно', 'Ничего', 'Нужен индекс, break или нестандартный шаг'],
            ['for...of', 'Перебирает значения коллекции', 'Ничего', 'Простой проход, break доступен'],
            ['forEach', 'Вызывает callback для каждого элемента', 'undefined', 'Побочный эффект без прерывания'],
            ['map', 'Преобразует каждый элемент', 'Новый массив той же длины', 'Нужна новая коллекция'],
            ['filter', 'Отбирает элементы по условию', 'Новый массив подходящих', 'Нужно подмножество элементов'],
          ],
        },
        {
          type: 'warning',
          title: 'break не работает в forEach',
          body: `forEach создан для побочных эффектов и не умеет остановиться раньше времени: \`break\` внутри callback вызывает SyntaxError, а \`return\` пропускает только текущий элемент и работает как \`continue\`. Если нужен ранний выход, используй \`for...of\` с \`break\` или методы \`some\`/\`every\`/\`find\`, которые останавливаются сами, когда результат уже известен.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: map с индексом',
          language: 'javascript',
          code: `const prices = [100, 200]
const withTax = prices.map((price, index) => {
  const tax = index === 0 ? 0.1 : 0.2
  return Math.round(price * (1 + tax))
})
console.log(withTax)`,
          steps: [
            {
              title: 'Исходные данные',
              lines: [1],
              variables: { prices: '[100, 200]' },
              note: 'Два элемента. map вернёт новый массив, а prices останется прежним.',
            },
            {
              title: 'Первый элемент',
              lines: [2],
              variables: { prices: '[100, 200]', price: 100, index: 0 },
              note: 'callback вызывается для элемента 100 с индексом 0.',
            },
            {
              title: 'Выбор ставки',
              lines: [3],
              variables: { price: 100, index: 0, tax: 0.1 },
              note: 'index === 0 истинно, поэтому налог 10%.',
            },
            {
              title: 'Результат первого',
              lines: [4],
              variables: { price: 100, tax: 0.1, returned: 110 },
              note: '100 * 1.1 = 110. Возвращённое значение станет первым элементом нового массива.',
            },
            {
              title: 'Второй элемент',
              lines: [2],
              variables: { price: 200, index: 1 },
              note: 'Теперь цена 200, индекс 1.',
            },
            {
              title: 'Другая ставка',
              lines: [3],
              variables: { price: 200, index: 1, tax: 0.2 },
              note: 'Условие index === 0 ложно, значит налог 20%.',
            },
            {
              title: 'Результат второго',
              lines: [4],
              variables: { price: 200, tax: 0.2, returned: 240 },
              note: '200 * 1.2 = 240.',
            },
            {
              title: 'Новый массив',
              lines: [5],
              variables: { withTax: '[110, 240]' },
              note: 'map собрал оба возвращённых значения в массив той же длины, что и prices.',
            },
            {
              title: 'Вывод',
              lines: [6],
              variables: { withTax: '[110, 240]' },
              output: '[110, 240]',
              note: 'Печатается новый массив. Исходный prices не изменился.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что окажется в переменной result?',
          code: `const result = [1, 2, 3].forEach((n) => n * 2)
console.log(result)`,
          language: 'javascript',
          options: ['[2, 4, 6]', 'undefined', '[1, 2, 3]', 'NaN'],
          correct: 1,
          explanation: `forEach ничего не возвращает: его задача — выполнить действие для каждого элемента. Выражение n * 2 вычисляется и теряется. Для нового массива нужен map: [1, 2, 3].map((n) => n * 2) даст [2, 4, 6].`,
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с перебором команды',
          language: 'js',
          html: `<h3>Команда</h3>
<ul id="list"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
li { margin: 4px 0; }`,
          js: `const team = ['Аня', 'Игорь', 'Лев']
const list = document.getElementById('list')

team.forEach((name, index) => {
  const li = document.createElement('li')
  li.textContent = (index + 1) + '. ' + name
  list.append(li)
})`,
          note: 'Добавь имя в массив и посмотри, как forEach создаёт для него новый li. Попробуй заменить forEach на for...of и подумай, как тогда получить индекс.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- \`for\` — когда нужен индекс, шаг или ранний выход; \`for...of\` — для простого прохода по значениям.\n- \`forEach\` возвращает \`undefined\`: он для действия, а не для результата.\n- \`map\` возвращает новый массив той же длины, \`filter\` — новый массив подходящих.\n- \`break\` доступен в циклах, но не в \`forEach\`.\n- Callback получает значение, индекс и сам массив, но брать нужно только то, что реально используешь.`,
        },
      ],
      quiz: [
        {
          id: 'js-array-iteration-q1',
          question: 'Какой метод вернёт новый массив той же длины?',
          options: ['forEach', 'map', 'for...of', 'find'],
          correct: 1,
          explanation: 'map заменяет каждый элемент результатом callback и собирает их в новый массив. forEach и for...of ничего не возвращают, find даёт один элемент.',
        },
        {
          id: 'js-array-iteration-q2',
          question: 'Можно ли использовать break внутри forEach?',
          options: [
            'Да, он остановит перебор',
            'Нет: будет синтаксическая ошибка, для раннего выхода нужен for...of или some/every',
            'Да, но только в строгом режиме',
            'Да, если callback объявлен через function',
          ],
          correct: 1,
          explanation: 'forEach не является циклом в синтаксическом смысле. break там запрещён, а return лишь пропускает текущий элемент.',
        },
        {
          id: 'js-array-iteration-q3',
          question: 'Что возвращает forEach?',
          options: ['Исходный массив', 'Новый массив', 'undefined', 'Количество итераций'],
          correct: 2,
          explanation: 'forEach всегда возвращает undefined. Его результат — побочные эффекты, выполненные в callback.',
        },
        {
          id: 'js-array-iteration-q4',
          question: 'Что перебирает for...of?',
          options: ['Ключи объекта', 'Значения коллекции', 'Индексы массива', 'Только числа'],
          correct: 1,
          explanation: 'for...of идёт по значениям итерируемого объекта: элементов массива, символов строки, пар Map.',
        },
      ],
      skills: ['js-array-iteration-skill'],
      prerequisites: ['js-array-basics'],
      xp: 40,
    },
    {
      id: 'js-array-methods',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Методы преобразования',
      summary: 'filter, find, findIndex, some, every, reduce и flat: как выбирать метод по смыслу задачи, а не по привычке.',
      duration: 25,
      goals: [
        'Различать методы, которые возвращают массив, элемент, индекс и boolean',
        'Читать и писать цепочки map/filter/reduce',
        'Объяснять reduce через накопитель и начальное значение',
        'Сравнивать forEach, map, filter и reduce на одной задаче',
      ],
      sections: [
        {
          type: 'text',
          title: 'Конвейер вместо ручного цикла',
          body: `Методы массива принимают **callback** (функцию, которую вызовут для каждого элемента) и берут на себя всю механику цикла. Ты описываешь **что** сделать с элементом, а не **как** пройти по массиву.

Аналогия: сырьё едет по конвейеру. \`filter\` отбрасывает брак, \`map\` перекрашивает оставшееся, \`reduce\` упаковывает всё в один ящик. Важно: эти методы не меняют исходный массив, а возвращают новое значение. Именно поэтому их можно соединять в цепочку.`,
        },
        {
          type: 'table',
          title: 'Кто что возвращает',
          head: ['Метод', 'Возвращает', 'Для чего'],
          rows: [
            ['map', 'Новый массив той же длины', 'Преобразовать каждый элемент'],
            ['filter', 'Новый массив подходящих', 'Отобрать по условию'],
            ['find', 'Первый подходящий элемент или undefined', 'Найти один объект'],
            ['findIndex', 'Индекс первого подходящего или -1', 'Найти позицию'],
            ['some', 'boolean', 'Есть ли хотя бы один подходящий'],
            ['every', 'boolean', 'Подходят ли все'],
            ['reduce', 'Одно значение любого типа', 'Свернуть коллекцию'],
            ['flat', 'Новый массив без вложенности', 'Развернуть подмассивы'],
          ],
        },
        {
          type: 'code',
          title: 'Отбор и поиск',
          language: 'javascript',
          code: `const products = [
  { title: 'Клавиатура', price: 3000, inStock: true },
  { title: 'Монитор', price: 12000, inStock: false },
  { title: 'Мышь', price: 1500, inStock: true },
]

const available = products.filter((p) => p.inStock)
const monitor = products.find((p) => p.title === 'Монитор')
const mouseIndex = products.findIndex((p) => p.title === 'Мышь')

console.log(available.length) // 2
console.log(monitor.price)    // 12000
console.log(mouseIndex)       // 2
console.log(products.find((p) => p.title === 'Ноутбук')) // undefined`,
          caption: 'filter вернёт массив (даже если там 0 или 1 элемент), find — сам объект, findIndex — число. Если не найдено, find даёт undefined, а findIndex — -1.',
        },
        {
          type: 'code',
          title: 'Проверки: some и every',
          language: 'javascript',
          code: `const numbers = [2, 4, 6]

console.log(numbers.some((n) => n > 5))  // true
console.log(numbers.every((n) => n > 5)) // false
console.log(numbers.every((n) => n % 2 === 0)) // true

const empty = []
console.log(empty.some((n) => n > 0))  // false
console.log(empty.every((n) => n > 0)) // true (!)`,
          caption: 'some читается как «хотя бы один», every — «все». Для пустого массива some даёт false, а every — true: нет ни одного нарушителя.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор: reduce суммирует корзину',
          language: 'javascript',
          code: `const cart = [
  { title: 'Клавиатура', price: 3000, qty: 1 },
  { title: 'Мышь', price: 1500, qty: 2 },
]

const total = cart.reduce((sum, item) => {
  return sum + item.price * item.qty
}, 0)

console.log(total)`,
          steps: [
            {
              title: 'Данные',
              lines: [1, 2, 3, 4],
              body: 'Корзина из двух позиций. У каждой есть цена и количество, поэтому стоимость позиции — это `price * qty`.',
            },
            {
              title: 'Запуск reduce',
              lines: [6],
              body: 'Второй аргумент `0` задаёт начальное значение накопителя. Callback получит `sum = 0` и первый элемент, а его возвращённое значение станет новым `sum`.',
            },
            {
              title: 'Первая позиция',
              lines: [7],
              body: '0 + 3000 * 1 = 3000. Накопитель стал 3000. Если бы начальное значение не передали, накопителем стал бы первый объект, и сумма считалась бы неверно.',
            },
            {
              title: 'Вторая позиция',
              lines: [6, 7],
              body: 'Callback вызывается снова: 3000 + 1500 * 2 = 6000. reduce прошёл весь массив и запомнил последнее возвращённое значение.',
            },
            {
              title: 'Результат',
              lines: [8],
              body: 'После последнего элемента reduce возвращает накопитель: 6000. Это уже число, а не массив.',
            },
            {
              title: 'Вывод',
              lines: [10],
              body: '`console.log` печатает 6000. Обрати внимание: исходный `cart` не изменился, reduce ничего не мутировал.',
            },
          ],
        },
        {
          type: 'compare',
          title: 'Одна задача: названия товаров в наличии',
          left: {
            title: 'forEach + push',
            body: 'Императивный стиль: ты сам создаёшь результат и решаешь, когда добавить элемент. Гибко, но больше деталей и легко забыть условие.',
            code: `const names = []
products.forEach((p) => {
  if (p.inStock) names.push(p.title)
})`,
          },
          right: {
            title: 'filter + map',
            body: 'Декларативный стиль: сначала отбор, потом преобразование. Каждый шаг отвечает за одно действие, цепочка читается сверху вниз.',
            code: `const names = products
  .filter((p) => p.inStock)
  .map((p) => p.title)`,
          },
        },
        {
          type: 'table',
          title: 'map, filter, forEach и reduce на одной задаче',
          head: ['Метод', 'Код', 'Результат'],
          rows: [
            ['map', 'products.map((p) => p.title)', 'Все названия, включая отсутствующие'],
            ['filter', 'products.filter((p) => p.inStock)', 'Только объекты в наличии'],
            ['forEach', 'products.forEach((p) => names.push(p.title))', 'undefined; массив names заполняется сбоку'],
            ['reduce', 'products.reduce((acc, p) => p.inStock ? [...acc, p.title] : acc, [])', 'Названия в наличии одним итоговым значением'],
          ],
        },
        {
          type: 'code',
          title: 'flat и flatMap',
          language: 'javascript',
          code: `const nested = [[1, 2], [3], [4, 5]]
console.log(nested.flat()) // [1, 2, 3, 4, 5]

const groups = ['js vue', 'css html']
console.log(groups.flatMap((group) => group.split(' ')))
// ['js', 'vue', 'css', 'html']`,
          caption: 'flat убирает вложенные массивы на заданную глубину (по умолчанию 1). flatMap = map + flat(1): удобно, когда из одного элемента получается 0, 1 или несколько.',
        },
        {
          type: 'warning',
          title: 'Callback должен возвращать то, что ждёт метод',
          body: `\`[1, 2].map((n) => { n * 2 })\` вернёт \`[undefined, undefined]\`: фигурные скобки создали блок без \`return\`. Для \`filter\` callback обязан возвращать условие, иначе пустой массив или все элементы. \`find\` возвращает сам элемент, а \`findIndex\` — индекс: перепутать легко, если не смотреть на имя. И помни, что методы не мутируют массив, но callback может: \`items.forEach((item) => item.done = true)\` меняет объекты внутри.`,
        },
        {
          type: 'task',
          title: 'Сопоставь метод и результат',
          variant: 'match',
          prompt: 'Соедини метод с тем, что он делает.',
          pairs: [
            { left: 'map', right: 'Преобразует каждый элемент и возвращает массив той же длины' },
            { left: 'filter', right: 'Оставляет элементы, для которых callback вернул истину' },
            { left: 'find', right: 'Возвращает первый подходящий элемент или undefined' },
            { left: 'some', right: 'Отвечает, есть ли хотя бы один подходящий элемент' },
            { left: 'every', right: 'Отвечает, подходят ли все элементы' },
            { left: 'reduce', right: 'Сводит коллекцию к одному значению-накопителю' },
          ],
          explanation: `Названия подсказывают форму результата: map и filter возвращают массивы, find ищет элемент, some/every дают boolean, а reduce способен вернуть что угодно: число, объект, строку или другой массив.`,
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй со статистикой оценок',
          language: 'js',
          html: `<h3>Статистика</h3>
<pre id="out"></pre>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
pre { background: #0f172a; color: #fde047; padding: 12px; border-radius: 8px; }`,
          js: `const scores = [80, 95, 60, 70]
const passed = scores.filter((score) => score >= 70)
const average = scores.reduce((sum, score) => sum + score, 0) / scores.length

const out = document.getElementById('out')
out.textContent = [
  'Всего: ' + scores.length,
  'Сдали: ' + passed.length,
  'Средний балл: ' + average.toFixed(1),
].join('\\n')`,
          note: 'Поменяй порог сдачи, добавь оценку в массив или замени reduce на ручной цикл. Следи, что average считается по всем оценкам, а passed — только отобранные.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Сначала сформулируй вопрос: нужен массив, один элемент, индекс, boolean или одно значение?\n- Цепочки читаются слева направо: \`filter\` до \`map\`, если сначала нужно отобрать.\n- \`reduce\` всегда передавай начальное значение: это спасает пустой массив и фиксирует тип накопителя.\n- \`some\` и \`every\` останавливаются, как только ответ известен.\n- Методы не мутируют массив, но твой callback может.`,
        },
      ],
      quiz: [
        {
          id: 'js-array-methods-q1',
          question: 'Что вернёт find, если ни один элемент не подошёл?',
          options: ['null', 'Пустой массив', 'undefined', '-1'],
          correct: 2,
          explanation: 'find возвращает первый подходящий элемент, а при отсутствии такого — undefined. -1 возвращает findIndex.',
        },
        {
          id: 'js-array-methods-q2',
          question: 'Чем some отличается от every?',
          options: [
            'some возвращает массив, every — boolean',
            'some истинно при хотя бы одном подходящем, every — только если подходят все',
            'some работает только с числами',
            'Ничем, это синонимы',
          ],
          correct: 1,
          explanation: 'some — «существует хотя бы один», every — «для всех». Оба возвращают boolean и умеют останавливаться раньше.',
        },
        {
          id: 'js-array-methods-q3',
          question: 'Что вернёт [1, 2, 3].map((n) => { n * 2 })?',
          options: ['[2, 4, 6]', '[undefined, undefined, undefined]', '[1, 2, 3]', 'NaN'],
          correct: 1,
          explanation: 'Фигурные скобки создают блок без return. Нужно (n) => n * 2 или (n) => { return n * 2 }.',
        },
        {
          id: 'js-array-methods-q4',
          question: 'Зачем reduce передают начальное значение?',
          options: [
            'Иначе метод не запустится',
            'Чтобы пустой массив не бросил ошибку и накопитель имел предсказуемый тип',
            'Чтобы отсортировать результат',
            'Чтобы reduce вернул массив',
          ],
          correct: 1,
          explanation: 'Без начального значения накопителем становится первый элемент, а для пустого массива reduce бросает TypeError. Явное значение делает поведение предсказуемым.',
        },
      ],
      skills: ['js-array-methods-skill'],
      prerequisites: ['js-array-iteration'],
      xp: 50,
    },
    {
      id: 'js-array-sort',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Сортировка и поиск',
      summary: 'sort и его мутация, компаратор, сортировка объектов, toSorted/toReversed, includes/indexOf и ловушка лексикографического порядка.',
      duration: 24,
      goals: [
        'Объяснять, почему sort по умолчанию сравнивает числа как строки',
        'Писать компаратор для чисел, строк и объектов',
        'Помнить, какие методы мутируют массив, а какие возвращают копию',
        'Выбирать между includes, indexOf, find и findIndex',
      ],
      sections: [
        {
          type: 'text',
          title: 'Порядок имеет значение',
          body: `Отсортированный список нужен везде: товары по цене, пользователи по имени, сообщения по дате. Но у \`sort\` есть две особенности, на которых спотыкаются почти все новички: он **мутирует** исходный массив и по умолчанию сравнивает элементы **как строки**.

Прежде чем сортировать, ответь на два вопроса: «можно ли менять этот массив?» и «по какому правилу сравнивать элементы?». Ответ на первый подскажет, нужна ли копия, ответ на второй — нужен ли компаратор.`,
        },
        {
          type: 'code',
          title: 'Ловушка: числа сортируются как строки',
          language: 'javascript',
          code: `const nums = [10, 2, 1, 20]
nums.sort()
console.log(nums) // [1, 10, 2, 20]

const words = ['яблоко', 'груша', 'апельсин']
words.sort()
console.log(words) // ['апельсин', 'груша', 'яблоко']`,
          caption: 'Для строк лексикографический порядок ожидаем, для чисел — нет: 10 превращается в "10" и оказывается раньше "2", потому что символ "1" меньше "2".',
        },
        {
          type: 'warning',
          title: 'sort мутирует исходный массив',
          body: `\`sort\` меняет порядок прямо в исходном массиве и возвращает **тот же** массив, а не копию. Если оригинал ещё нужен, сначала скопируй: \`const sorted = [...nums].sort((a, b) => a - b)\`. Современная альтернатива — \`toSorted\`: она возвращает новый массив и не трогает старый. Та же история с \`reverse\` (мутирует) и \`toReversed\` (копирует), с \`splice\` (меняет на месте) и \`slice\` (копирует участок).`,
        },
        {
          type: 'text',
          title: 'Как читать компаратор',
          body: `Компаратор (comparator) — функция \`(a, b) => число\`, которую \`sort\` вызывает для пар элементов. Она отвечает на вопрос «как расположить a относительно b?»:

- отрицательное число — \`a\` идёт раньше \`b\`;
- положительное — \`a\` идёт позже \`b\`;
- ноль — порядок между ними не важен.

Для чисел хватает вычитания: \`a - b\` даёт знак разницы. Для строк используй \`a.localeCompare(b, 'ru')\`: он учитывает алфавит языка, регистр и букву ё.`,
        },
        {
          type: 'table',
          title: 'Компараторы на каждый день',
          head: ['Компаратор', 'Что задаёт'],
          rows: [
            ['(a, b) => a - b', 'Числа по возрастанию'],
            ['(a, b) => b - a', 'Числа по убыванию'],
            ["(a, b) => a.localeCompare(b, 'ru')", 'Строки по алфавиту'],
            ['(a, b) => a.price - b.price', 'Объекты по числовому полю'],
            ['() => 0', 'Ничего не меняет: так сортировать бессмысленно'],
          ],
        },
        {
          type: 'code',
          title: 'Сортировка объектов',
          language: 'javascript',
          code: `const users = [
  { name: 'Лев', age: 25 },
  { name: 'Аня', age: 32 },
  { name: 'Игорь', age: 19 },
]

const byAge = [...users].sort((a, b) => a.age - b.age)
const byName = [...users].sort((a, b) => a.name.localeCompare(b.name, 'ru'))

console.log(byAge.map((u) => u.name))  // ['Игорь', 'Лев', 'Аня']
console.log(byName.map((u) => u.name)) // ['Аня', 'Игорь', 'Лев']`,
          caption: 'Копия [...users] защищает исходный массив: сортируем копию, а не данные, из которых строятся другие экраны.',
        },
        {
          type: 'code',
          title: 'Поиск: includes, indexOf, find',
          language: 'javascript',
          code: `const skills = ['js', 'css', 'html']

console.log(skills.includes('css'))   // true
console.log(skills.indexOf('css'))    // 1
console.log(skills.indexOf('vue'))    // -1

const texts = ['JavaScript', 'TypeScript']
console.log(texts.find((t) => t.startsWith('Type'))) // 'TypeScript'`,
          caption: 'includes отвечает boolean, indexOf даёт индекс или -1, find возвращает сам элемент. Для объектов find надёжнее indexOf: indexOf сравнивает по ссылке.',
        },
        {
          type: 'text',
          title: 'Стабильность сортировки',
          body: `Современные движки JavaScript используют **стабильную** сортировку: элементы, которые компаратор считает равными, сохраняют исходный порядок. Это важно при сортировке по нескольким признакам. Сначала отсортируй по второстепенному ключу, затем по главному: вторая сортировка не перемешает равные элементы первой.

Например, список людей отсортирован по имени, а затем по возрасту. Внутри одного возраста имена останутся в алфавитном порядке. Если бы сортировка была нестабильной, этот порядок терялся бы случайным образом.`,
        },
        {
          type: 'trace',
          title: 'Трассировка: строки против чисел',
          language: 'javascript',
          code: `const nums = [10, 2, 1]
const asStrings = [...nums].sort()
const asNumbers = [...nums].sort((a, b) => a - b)
console.log(asStrings)
console.log(asNumbers)`,
          steps: [
            {
              title: 'Исходный массив',
              lines: [1],
              variables: { nums: '[10, 2, 1]' },
              note: 'Порядок как задан вручную: 10, 2, 1.',
            },
            {
              title: 'Сортировка по умолчанию',
              lines: [2],
              variables: { nums: '[10, 2, 1]', asStrings: '[1, 10, 2]' },
              note: 'Копия [...nums] сортируется как строки: "1" < "10" < "2". Исходный nums не тронут.',
            },
            {
              title: 'Сортировка с компаратором',
              lines: [3],
              variables: { nums: '[10, 2, 1]', asStrings: '[1, 10, 2]', asNumbers: '[1, 2, 10]' },
              note: 'Компаратор a - b возвращает числа: 10 - 2 = 8 (10 позже), 1 - 10 = -9 (1 раньше). Получается настоящий числовой порядок.',
            },
            {
              title: 'Первый вывод',
              lines: [4],
              variables: { asStrings: '[1, 10, 2]' },
              output: '[1, 10, 2]',
              note: 'Видно, что 10 оказалось между 1 и 2 — типичная ловушка строкового сравнения.',
            },
            {
              title: 'Второй вывод',
              lines: [5],
              variables: { asNumbers: '[1, 2, 10]' },
              output: '[1, 10, 2]\n[1, 2, 10]',
              note: 'С компаратором порядок ожидаемый. Разница между двумя строками вывода и есть суть урока.',
            },
          ],
        },
        {
          type: 'task',
          title: 'Найди ошибку в компараторе',
          variant: 'find-bug',
          prompt: 'Код пытается отсортировать товары по возрастанию цены, но порядок неверный. Укажи строку с ошибкой.',
          code: `const products = [{ price: 300 }, { price: 100 }]
const cheapFirst = products.sort((a, b) => a.price < b.price)
console.log(cheapFirst)`,
          language: 'javascript',
          buggyLine: 2,
          explanation: `Компаратор должен возвращать число, а \`a.price < b.price\` даёт boolean. При сравнении он превращается в 1 или 0, но никогда не становится отрицательным, поэтому sort не может понять, что 100 должно идти раньше 300. Правильно: \`(a, b) => a.price - b.price\`. И помни, что sort здесь ещё и мутирует products.`,
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с сортировкой',
          language: 'js',
          html: `<button id="sortDefault">sort()</button>
<button id="sortNums">по числам</button>
<pre id="out"></pre>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
button { padding: 6px 10px; margin-right: 8px; }
pre { background: #0f172a; color: #fde047; padding: 12px; border-radius: 8px; }`,
          js: `const numbers = [10, 2, 1, 20]
const out = document.getElementById('out')

document.getElementById('sortDefault').addEventListener('click', () => {
  out.textContent = [...numbers].sort().join(', ')
})

document.getElementById('sortNums').addEventListener('click', () => {
  out.textContent = [...numbers].sort((a, b) => a - b).join(', ')
})`,
          note: 'Нажми обе кнопки и сравни. Затем добавь в массив 100 и -5: лексикографическая ловушка станет ещё заметнее.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Без компаратора \`sort\` сравнивает строки: \`[10, 2].sort()\` даёт \`[10, 2]\`.\n- Компаратор возвращает число: отрицательное — \`a\` раньше, положительное — позже, ноль — равны.\n- \`sort\` и \`reverse\` мутируют; \`toSorted\`, \`toReversed\` и \`slice\` возвращают копию.\n- Строки сравнивай через \`localeCompare\`, числа — вычитанием.\n- Стабильная сортировка сохраняет порядок равных элементов: этим пользуются для сортировки по нескольким ключам.`,
        },
      ],
      quiz: [
        {
          id: 'js-array-sort-q1',
          question: 'Что вернёт [10, 2, 1].sort()?',
          options: ['[1, 2, 10]', '[1, 10, 2]', '[10, 2, 1]', 'Ошибку'],
          correct: 1,
          explanation: 'Без компаратора элементы приводятся к строкам: "1" < "10" < "2". Для чисел нужен (a, b) => a - b.',
        },
        {
          id: 'js-array-sort-q2',
          question: 'Что означает отрицательное значение, возвращённое компаратором?',
          options: ['b идёт раньше a', 'a идёт раньше b', 'Элементы равны', 'sort останавливается'],
          correct: 1,
          explanation: 'Отрицательное число означает, что первый аргумент должен оказаться раньше второго.',
        },
        {
          id: 'js-array-sort-q3',
          question: 'Чем toSorted отличается от sort?',
          options: [
            'Сортирует только строки',
            'Возвращает новый массив, не изменяя исходный',
            'Работает быстрее',
            'Не принимает компаратор',
          ],
          correct: 1,
          explanation: 'toSorted — копирующая версия sort. Исходный массив остаётся в прежнем порядке.',
        },
        {
          id: 'js-array-sort-q4',
          question: 'Что вернёт [1, 2, 3].includes(2)?',
          options: ['1', 'true', '2', 'false'],
          correct: 1,
          explanation: 'includes возвращает boolean: true, если элемент есть в массиве. Индекс возвращает indexOf.',
        },
      ],
      skills: ['js-array-sort-skill'],
      prerequisites: ['js-array-methods'],
      xp: 50,
    },
    {
      id: 'js-object-deep',
      moduleId: 'js-data',
      territoryId: 'javascript',
      title: 'Объекты: глубоко',
      summary: 'keys/values/entries, fromEntries, вложенная деструктуризация, поверхностное копирование, опциональная цепочка и пределы JSON-клонирования.',
      duration: 26,
      goals: [
        'Превращать объект в массив пар и обратно',
        'Безопасно читать вложенные свойства с умолчаниями',
        'Понимать, насколько глубоко копирует spread и Object.assign',
        'Обновлять вложенное состояние без мутации оригинала',
        'Знать, что теряет JSON-клонирование',
      ],
      sections: [
        {
          type: 'text',
          title: 'Объект как картотека',
          body: `Объект хранит данные по именам: у пользователя есть \`name\`, \`age\`, \`address\`. В отличие от массива, где доступ идёт по номеру, здесь доступ идёт по ключу. Ключи объектов в JavaScript всегда строки (или символы), даже если ты пишешь число.

Аналогия: картотека с подписанными ящиками. По подписи ты достаёшь нужный ящик, не зная, на какой он полке. Вложенный объект — это ящик, внутри которого стоит ещё одна картотека. Чем глубже вложенность, тем важнее уметь безопасно до неё добираться и осознанно копировать.`,
        },
        {
          type: 'code',
          title: 'keys, values, entries',
          language: 'javascript',
          code: `const user = { name: 'Аня', age: 20, role: 'mentor' }

console.log(Object.keys(user))   // ['name', 'age', 'role']
console.log(Object.values(user)) // ['Аня', 20, 'mentor']
console.log(Object.entries(user))
// [['name', 'Аня'], ['age', 20], ['role', 'mentor']]

for (const [key, value] of Object.entries(user)) {
  console.log(key, '=', value)
}`,
          caption: 'Object.entries даёт массив пар [ключ, значение] — идеальный вход для for...of, map, filter и reduce. Деструктуризация [key, value] сразу разбирает пару.',
        },
        {
          type: 'code',
          title: 'fromEntries: массив пар обратно в объект',
          language: 'javascript',
          code: `const pairs = [['name', 'Аня'], ['age', 20]]
const user = Object.fromEntries(pairs)
// { name: 'Аня', age: 20 }

const doubled = Object.fromEntries(
  Object.entries({ a: 1, b: 2 }).map(([key, value]) => [key, value * 2]),
)
// { a: 2, b: 4 }

const inverted = Object.fromEntries(
  Object.entries({ html: 1, css: 2 }).map(([key, value]) => [value, key]),
)
// { 1: 'html', 2: 'css' }`,
          caption: 'Связка entries → преобразование → fromEntries — стандартный способ пересобрать объект: поменять значения, инвертировать пары, отфильтровать ключи.',
        },
        {
          type: 'code',
          title: 'Деструктуризация с умолчаниями',
          language: 'javascript',
          code: `const profile = { name: 'Аня', address: { city: 'Казань' } }

const { name, address: { city } = {} } = profile
const { skills: [firstSkill] = [] } = profile

function greet({ name, role = 'гость' }) {
  return name + ' (' + role + ')'
}

console.log(city)         // 'Казань'
console.log(firstSkill)   // undefined
console.log(greet(profile)) // 'Аня (гость)'`,
          caption: 'Запись address: { city } = {} читается так: «достань address, разбери из него city; если address отсутствует, используй пустой объект». Без = {} деструктуризация отсутствующего address бросила бы TypeError.',
        },
        {
          type: 'code',
          title: 'Spread копирует только верхний уровень',
          language: 'javascript',
          code: `const original = { name: 'Аня', skills: ['js'] }
const copy = { ...original }

copy.name = 'Игорь'
console.log(original.name) // 'Аня' — примитив скопирован по значению

copy.skills.push('vue')
console.log(original.skills) // ['js', 'vue'] — вложенный массив общий!`,
          caption: 'Ключевая ловушка: у копии верхнего уровня вложенные объекты и массивы указывают на те же данные. Изменение вложенного значения видно из оригинала.',
        },
        {
          type: 'table',
          title: 'Способы копирования объекта',
          head: ['Способ', 'Глубина', 'Ограничения'],
          rows: [
            ['= (присваивание)', 'Не копия', 'Обе переменные указывают на один объект'],
            ['{ ...obj }', 'Один уровень', 'Вложенные объекты остаются общими'],
            ['Object.assign({}, obj)', 'Один уровень', 'То же, что spread; мутирует первый аргумент'],
            ['structuredClone(obj)', 'Глубокая', 'Не копирует функции и DOM-узлы'],
            ['JSON.parse(JSON.stringify(obj))', 'Глубокая', 'Теряет undefined и функции, Date превращает в строку, падает на циклах'],
          ],
        },
        {
          type: 'code',
          title: 'Опциональная цепочка и Object.assign',
          language: 'javascript',
          code: `const user = { name: 'Аня' }

const city = user?.address?.city ?? 'не указан'
// 'не указан': ?. останавливается на отсутствующем address

const defaults = { theme: 'light', lang: 'ru' }
const settings = { theme: 'dark' }

const merged = Object.assign({}, defaults, settings)
// { theme: 'dark', lang: 'ru' }
const merged2 = { ...defaults, ...settings } // то же значение`,
          caption: '?. защищает только от null и undefined: user?.address.city упадёт, если user есть, а address нет. Object.assign({}, a, b) не трогает a и b; без {} он мутировал бы первый объект. Оба способа копируют поверхностно.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор: обновление вложенного состояния без мутации',
          language: 'javascript',
          code: `const state = { user: { name: 'Аня', skills: ['js'] } }
const next = {
  ...state,
  user: {
    ...state.user,
    skills: [...state.user.skills, 'vue'],
  },
}
console.log(state.user.skills)
console.log(next.user.skills)`,
          steps: [
            {
              title: 'Исходное состояние',
              lines: [1],
              body: 'Один вложенный объект: user со своим массивом skills. Дальше мы не хотим менять его.',
            },
            {
              title: 'Новый объект верхнего уровня',
              lines: [2, 3],
              body: '`...state` копирует поля на верхний уровень, но `user` пока указывает на тот же вложенный объект.',
            },
            {
              title: 'Новый user',
              lines: [4, 5],
              body: 'Поле `user` перезаписывается новым объектом: `...state.user` копирует name, а skills пока общий массив. Это промежуточный шаг, а не финал.',
            },
            {
              title: 'Новый массив skills',
              lines: [6],
              body: '`[...state.user.skills, \'vue\']` создаёт новый массив из старых элементов и строки vue. Только теперь ни один уровень не разделён со старым состоянием.',
            },
            {
              title: 'Сборка',
              lines: [7, 8],
              body: 'Фигурные скобки закрыли вложенный объект и внешний. `next` — полностью новая структура: изменение next не затронет state.',
            },
            {
              title: 'Старое состояние',
              lines: [9],
              body: 'Печатается `[\'js\']`: оригинал не изменился. В этом смысл иммутабельного обновления.',
            },
            {
              title: 'Новое состояние',
              lines: [10],
              body: 'Печатается `[\'js\', \'vue\']`. Оба состояния существуют одновременно и независимы — на этом строятся история изменений и реактивность Vue.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'JSON-клонирование теряет данные',
          body: `\`JSON.parse(JSON.stringify(source))\` выглядит простым рецептом глубокой копии, но JSON умеет не всё: \`undefined\` и функции в объекте исчезают, \`Date\` превращается в строку, \`Map\`, \`Set\` и \`NaN\` теряют тип, а циклическая ссылка бросает \`TypeError: Converting circular structure to JSON\`. Для современных данных используй \`structuredClone(source)\`, который сохраняет Date, Map, Set и циклы, но по-прежнему не копирует функции.`,
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что напечатает код?',
          code: `const a = { x: 1, y: { z: 2 } }
const b = { ...a }
b.y.z = 3
console.log(a.y.z)`,
          language: 'javascript',
          options: ['2', '3', 'undefined', 'TypeError'],
          correct: 1,
          explanation: `b.y и a.y указывают на один вложенный объект: spread скопировал только ссылку на него. Поэтому b.y.z = 3 меняет и a.y.z. Если бы меняли b.x, оригинал остался бы прежним: число копируется по значению.`,
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с entries',
          language: 'js',
          html: `<h3>Профиль</h3>
<ul id="list"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
li { margin: 4px 0; }`,
          js: `const profile = { name: 'Аня', level: 3, skills: ['js', 'vue'] }
const list = document.getElementById('list')

Object.entries(profile).forEach(([key, value]) => {
  const li = document.createElement('li')
  const shown = Array.isArray(value) ? value.join(', ') : value
  li.textContent = key + ': ' + shown
  list.append(li)
})`,
          note: 'Добавь в profile новое поле или вложенный объект. Подумай, как отобразить вложенность через ещё один Object.entries.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- \`Object.entries\` превращает объект в пары, \`fromEntries\` собирает пары обратно.\n- Умолчание \`= {}\` при деструктуризации защищает от отсутствующего вложенного объекта.\n- Spread и \`Object.assign\` копируют только один уровень.\n- \`?.\` останавливает доступ при \`null\`/\`undefined\`, а \`??\` подставляет запасное значение.\n- Для глубокой копии предпочитай \`structuredClone\`, а JSON-клонирование помни с его ограничениями.`,
        },
      ],
      quiz: [
        {
          id: 'js-object-deep-q1',
          question: 'Что возвращает Object.entries({ a: 1, b: 2 })?',
          options: ['["a", "b"]', '[1, 2]', '[["a", 1], ["b", 2]]', '{ a: 1, b: 2 }'],
          correct: 2,
          explanation: 'entries возвращает массив пар [ключ, значение]. Его часто сразу разбирают деструктуризацией [key, value].',
        },
        {
          id: 'js-object-deep-q2',
          question: 'Насколько глубоко копирует { ...obj }?',
          options: ['На один уровень', 'Полностью, рекурсивно', 'Не копирует вовсе', 'Только массивы'],
          correct: 0,
          explanation: 'Spread создаёт поверхностную копию: вложенные объекты и массивы остаются общими ссылками.',
        },
        {
          id: 'js-object-deep-q3',
          question: 'Что теряется при JSON-клонировании объекта { date: new Date(), fn() {}, value: undefined }?',
          options: [
            'Ничего, копия полная',
            'Date станет строкой, fn и value исчезнут',
            'Только date',
            'Объект станет массивом',
          ],
          correct: 1,
          explanation: 'JSON поддерживает только строки, числа, boolean, null, массивы и объекты. Date сериализуется в строку, функции и undefined отбрасываются.',
        },
        {
          id: 'js-object-deep-q4',
          question: 'Что вернёт user?.address?.city, если user есть, а address отсутствует?',
          options: ['Ошибку TypeError', 'undefined', 'null', 'Пустую строку'],
          correct: 1,
          explanation: 'Опциональная цепочка на address останавливает вычисление и возвращает undefined. Ошибки не будет.',
        },
      ],
      skills: ['js-object-deep-skill'],
      prerequisites: ['js-objects'],
      xp: 50,
    },
    {
      id: 'js-promises',
      moduleId: 'js-async',
      territoryId: 'javascript',
      title: 'Промисы',
      summary: 'Состояния Promise, then/catch/finally, цепочки, комбинаторы all/allSettled/race, обработка ошибок и микрозадачи.',
      duration: 26,
      goals: [
        'Объяснять, что такое Promise и в каких состояниях он бывает',
        'Строить цепочки then/catch/finally и понимать, что они возвращают',
        'Выбирать между Promise.all, allSettled и race',
        'Отличать микрозадачи от макрозадач и не терять ошибки',
      ],
      sections: [
        {
          type: 'text',
          title: 'Обещание результата',
          body: `Сетевой запрос, чтение файла или таймер не могут вернуть результат мгновенно. Если бы код ждал их, страница застыла бы. Вместо этого операция возвращает **Promise** (промис, обещание) — объект-квитанцию: «результата пока нет, но он будет».

Аналогия: ты заказываешь книгу в магазине и получаешь номер заказа. Пока заказ в пути, ты можешь заняться другими делами. Через квитанцию ты узнаёшь либо «книга готова», либо «заказ отменён». \`then\` — это «что сделать, когда привезут», \`catch\` — «что сделать, если отменят», \`finally\` — «что сделать в любом случае».`,
        },
        {
          type: 'table',
          title: 'Три состояния Promise',
          head: ['Состояние', 'Смысл', 'Что делает then'],
          rows: [
            ['pending', 'Результата ещё нет', 'Ждёт и подписывается на будущее значение'],
            ['fulfilled', 'Успех, есть значение', 'Вызывает onFulfilled со значением'],
            ['rejected', 'Ошибка, есть причина', 'Переходит к onRejected или catch'],
          ],
        },
        {
          type: 'code',
          title: 'Создать Promise вручную',
          language: 'javascript',
          code: `const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms)
})

const fail = () => new Promise((_, reject) => {
  reject(new Error('Нет сети'))
})

wait(300).then(() => console.log('прошло 300 мс'))
fail().catch((error) => console.log(error.message))`,
          caption: 'Конструктор получает executor с двумя функциями: resolve переводит промис в fulfilled, reject — в rejected. Состояние меняется один раз и навсегда.',
        },
        {
          type: 'code',
          title: 'then, catch, finally',
          language: 'javascript',
          code: `Promise.resolve(1)
  .then((value) => value + 1)
  .then((value) => {
    console.log(value) // 2
    throw new Error('сбой')
  })
  .then(() => console.log('не выполнится'))
  .catch((error) => console.log('поймано:', error.message))
  .finally(() => console.log('конец'))`,
          caption: 'Каждый then/catch/finally возвращает новый Promise. Возвращённое значение передаётся дальше, брошенная ошибка перескакивает к ближайшему catch. finally не получает результат и не меняет его.',
        },
        {
          type: 'compare',
          title: 'Вложенность против цепочки',
          left: {
            title: 'Вложенные then',
            body: 'Второй запрос живёт внутри первого. Читать тяжело, ошибки нижнего уровня не попадут во внешний catch, если не добавить обработчик на каждом уровне.',
            code: `loadUser(id).then((user) => {
  loadOrders(user).then((orders) => {
    render(orders)
  })
})`,
          },
          right: {
            title: 'Плоская цепочка',
            body: 'Если then возвращает Promise, цепочка автоматически ждёт его и передаёт дальше готовое значение. Один catch в конце ловит ошибки всех шагов.',
            code: `loadUser(id)
  .then((user) => loadOrders(user))
  .then((orders) => render(orders))
  .catch((error) => showError(error))`,
          },
        },
        {
          type: 'code',
          title: 'Комбинаторы: all, allSettled, race',
          language: 'javascript',
          code: `const [user, orders] = await Promise.all([loadUser(), loadOrders()])
// отклоняется сразу, если хотя бы один промис отклонён

const results = await Promise.allSettled([loadUser(), loadOrders()])
// [{ status: 'fulfilled', value }, { status: 'rejected', reason }]
// ждёт все и никогда не отклоняется

const fastest = await Promise.race([loadUser(), loadOrders()])
// первое завершённое значение или первая ошибка`,
          caption: 'all хорош, когда нужны все результаты и ошибка любого означает провал. allSettled — когда важно обработать каждый исход. race — когда нужен первый ответ, например таймаут против запроса.',
        },
        {
          type: 'trace',
          title: 'Трассировка: микрозадачи выполняются после синхронного кода',
          language: 'javascript',
          code: `const p = Promise.resolve('старт')
p.then((value) => {
  console.log(value)
  return value + '!'
}).then((value) => console.log(value))
console.log('синхронный код')`,
          steps: [
            {
              title: 'Готовый промис',
              lines: [1],
              variables: { p: 'Promise fulfilled: старт' },
              note: 'Promise.resolve сразу создаёт успешный промис со значением старт.',
            },
            {
              title: 'Подписка',
              lines: [2],
              variables: { p: 'Promise fulfilled: старт' },
              note: 'then регистрирует callback, но не выполняет его немедленно: callback попадёт в очередь микрозадач.',
            },
            {
              title: 'Синхронный код',
              lines: [6],
              output: 'синхронный код',
              note: 'Стек ещё занят основным скриптом. Сначала выполняется всё синхронное, включая эту строку.',
            },
            {
              title: 'Первая микрозадача',
              lines: [3],
              output: 'синхронный код\nстарт',
              note: 'Только когда стек опустел, event loop берёт микрозадачу. Печатается старт.',
            },
            {
              title: 'Возврат значения',
              lines: [4],
              variables: { returned: 'старт!' },
              note: 'return value + "!" создаёт значение, которое станет входом следующего then.',
            },
            {
              title: 'Вторая микрозадача',
              lines: [5],
              output: 'синхронный код\nстарт\nстарт!',
              note: 'Следующий then выполняется после первого. Порядок всегда: синхронный код, затем микрозадачи по очереди.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Необработанный отказ',
          body: `Если промис отклонён, а \`catch\` нигде не подписан, браузер сообщит об \`Unhandled promise rejection\`. Это не всегда видно сразу: ошибка всплывает позже, когда микрозадачи обработаны. Особенно коварно внутри \`async\`-функции без \`try/catch\`: возвращённый промис просто никто не ждёт. Всегда либо жди промис, либо добавляй обработчик.`,
        },
        {
          type: 'mistake',
          title: 'Забытый return в then',
          body: `\`fetch('/api').then((response) => { response.json() })\` вернёт \`undefined\` в следующий then: фигурные скобки создали блок, а \`response.json()\` не вернулся. Нужно \`return response.json()\` или краткая запись \`(response) => response.json()\`. Возвращённый промис цепочка дождётся сама — это и есть flattening.`,
        },
        {
          type: 'task',
          title: 'Предскажи вывод',
          variant: 'predict',
          prompt: 'Что напечатает консоль?',
          code: `Promise.reject(new Error('boom'))
  .catch((error) => 'поймано: ' + error.message)
  .then((value) => console.log(value))`,
          language: 'javascript',
          options: ['boom', 'поймано: boom', 'Error: boom', 'Ничего не выведет'],
          correct: 1,
          explanation: `catch перехватил ошибку и вернул строку. Если обработчик catch не бросает новую ошибку, результатом становится успешный промис со значением 'поймано: boom', поэтому следующий then получает именно эту строку.`,
        },
        {
          type: 'playground',
          title: 'Поэкспериментируй с задержкой',
          language: 'js',
          html: `<button id="go">Загрузить</button>
<p id="out">Нажми кнопку</p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
button { padding: 8px 12px; }
#out { margin-top: 12px; font-weight: 600; }`,
          js: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

document.getElementById('go').addEventListener('click', async () => {
  const out = document.getElementById('out')
  out.textContent = 'Загрузка...'
  await wait(800)
  out.textContent = 'Данные получены'
})`,
          note: 'Поменяй задержку, добавь отклонение через Promise.reject и обработай его try/catch. Проверь, что индикатор меняется до и после ожидания.',
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Promise — это будущий результат, а не сам результат.\n- \`then\` возвращает новый промис: цепочка строится на возвращённых значениях.\n- Ошибка перескакивает к ближайшему \`catch\`; \`finally\` выполняется всегда.\n- \`all\` падает при первой ошибке, \`allSettled\` ждёт всех, \`race\` отдаёт первый исход.\n- Микрозадачи (\`then\`, продолжения \`await\`) выполняются раньше \`setTimeout\` и событий.\n- Не теряй промисы без обработчика.`,
        },
      ],
      quiz: [
        {
          id: 'js-promises-q1',
          question: 'Что возвращает метод then?',
          options: ['Значение callback', 'Новый Promise', 'undefined', 'Исходный Promise'],
          correct: 1,
          explanation: 'then всегда возвращает новый промис, что и позволяет строить цепочки. Значение callback становится результатом этого промиса.',
        },
        {
          id: 'js-promises-q2',
          question: 'Чем Promise.allSettled отличается от Promise.all?',
          options: [
            'Возвращает только успешные результаты',
            'Ждёт все промисы и не отклоняется, даже если часть упала',
            'Работает только с двумя промисами',
            'Отменяет остальные запросы при ошибке',
          ],
          correct: 1,
          explanation: 'allSettled всегда дожидается всех и отдаёт массив объектов со status и value/reason. all отклоняется сразу при первой ошибке.',
        },
        {
          id: 'js-promises-q3',
          question: 'Что станет результатом catch, который вернул строку?',
          options: [
            'Отклонённый промис с той же ошибкой',
            'Успешный промис со строкой',
            'undefined',
            'Ошибка сохранится до конца цепочки',
          ],
          correct: 1,
          explanation: 'Обработчик catch «лечит» ошибку: если он не бросает новую, цепочка продолжается как fulfilled со значением обработчика.',
        },
        {
          id: 'js-promises-q4',
          question: 'Что выполнится раньше: then-callback или setTimeout(..., 0)?',
          options: ['setTimeout', 'then: микрозадачи идут раньше макрозадач', 'Одновременно', 'Зависит от браузера'],
          correct: 1,
          explanation: 'Продолжения промисов попадают в очередь микрозадач, которая опустошается до следующей макрозадачи таймера.',
        },
      ],
      skills: ['js-promise-deep-skill'],
      prerequisites: ['js-async-basics'],
      xp: 50,
    },
    {
      id: 'js-fetch-api',
      moduleId: 'js-async',
      territoryId: 'javascript',
      title: 'Fetch и работа с API',
      summary: 'Запросы через fetch, объект Response, проверка ok, разбор JSON, обработка ошибок, отмена через AbortController и кратко о CORS.',
      duration: 28,
      goals: [
        'Делать GET и POST-запросы через fetch',
        'Читать статус и тело ответа осознанно',
        'Не забывать проверять response.ok',
        'Отменять запрос и показывать состояние загрузки',
        'Понимать, откуда берётся ошибка CORS',
      ],
      sections: [
        {
          type: 'text',
          title: 'API и два этапа ответа',
          body: `**API** (Application Programming Interface) в вебе — это набор адресов, по которым сервер отдаёт данные и принимает команды. Ты отправляешь HTTP-запрос на URL, сервер отвечает статусом, заголовками и телом.

\`fetch(url)\` возвращает Promise, который выполняется объектом **Response**. Важно: это ещё не данные. Заголовки приходят сразу, а тело ответа читается отдельно и тоже асинхронно: \`await response.json()\` разбирает его как JSON. То есть типичный запрос — это два ожидания: сначала ответ, потом тело.`,
        },
        {
          type: 'code',
          title: 'Минимальный GET с проверкой статуса',
          language: 'javascript',
          code: `const response = await fetch('/api/tasks')
if (!response.ok) {
  throw new Error('HTTP ' + response.status)
}
const tasks = await response.json()
console.log(tasks)`,
          caption: 'Проверка ok стоит между двумя await: бессмысленно разбирать JSON ответа, который сервер вернул со статусом 500.',
        },
        {
          type: 'table',
          title: 'Что внутри Response',
          head: ['Свойство или метод', 'Что даёт'],
          rows: [
            ['response.ok', 'true для статусов 200–299'],
            ['response.status', 'Числовой код: 200, 404, 500'],
            ['response.statusText', 'Текстовое описание статуса'],
            ['response.headers', 'Заголовки ответа, например Content-Type'],
            ['response.url', 'Итоговый адрес ответа'],
            ['await response.json()', 'Разбирает тело как JSON'],
            ['await response.text()', 'Тело как строка'],
            ['await response.blob()', 'Файл или изображение'],
          ],
        },
        {
          type: 'walkthrough',
          title: 'Разбор: загрузка списка задач',
          language: 'javascript',
          code: `async function loadTasks() {
  const response = await fetch('/api/tasks')
  if (!response.ok) {
    throw new Error('HTTP ' + response.status)
  }
  return response.json()
}

loadTasks()
  .then((tasks) => console.log(tasks))
  .catch((error) => console.error(error.message))`,
          steps: [
            {
              title: 'Объявление',
              lines: [1],
              body: 'Функция описана, но не выполнена. `async` означает, что она всегда вернёт Promise.',
            },
            {
              title: 'Запрос',
              lines: [2],
              body: '`fetch` отправляет запрос и возвращает промис. `await` приостанавливает только эту функцию: страница продолжает работать, пока ответ в пути. После ответа `response` — объект Response.',
            },
            {
              title: 'Проверка статуса',
              lines: [3, 4, 5],
              body: 'Для 404 или 500 `ok` равно false, и мы сами бросаем ошибку. Это принципиально: `fetch` не сделает этого за нас. `throw` внутри async-функции превращается в отклонённый промис.',
            },
            {
              title: 'Чтение тела',
              lines: [6, 7],
              body: '`response.json()` возвращает промис. Благодаря `return` async-функция дождётся его и отдаст уже разобранные данные, а не промис внутри промиса.',
            },
            {
              title: 'Запуск',
              lines: [9],
              body: 'Вызов возвращает промис. Цепочка подпишется на результат или на ошибку.',
            },
            {
              title: 'Успех',
              lines: [10],
              body: 'Когда JSON разобран, `tasks` попадает в `console.log`. Здесь можно отрисовать список.',
            },
            {
              title: 'Ошибка',
              lines: [11],
              body: 'Один `catch` ловит и сетевую ошибку, и наш `throw` про статус, и сбой разбора JSON. Индикатор загрузки лучше убирать в `finally`.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'fetch не падает на 404',
          body: `Промис \`fetch\` отклоняется только при сетевой ошибке: нет соединения, запрос заблокирован, неверный протокол. Ответ 404, 500 или 401 — это **успешно полученный ответ**, просто с плохим статусом. Поэтому проверяй \`response.ok\` вручную. Кроме того, \`response.json()\` бросит \`SyntaxError\`, если сервер вернул HTML-страницу ошибки вместо JSON: разбирай тело в \`try/catch\`.`,
        },
        {
          type: 'code',
          title: 'POST: отправить JSON',
          language: 'javascript',
          code: `const response = await fetch('/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Новая задача' }),
})

if (!response.ok) throw new Error('HTTP ' + response.status)
const created = await response.json()`,
          caption: 'Заголовок Content-Type сообщает серверу формат тела. JSON.stringify превращает объект в строку: fetch не делает этого автоматически.',
        },
        {
          type: 'code',
          title: 'Отмена запроса через AbortController',
          language: 'javascript',
          code: `const controller = new AbortController()
const timer = setTimeout(() => controller.abort(), 5000)

try {
  const response = await fetch('/api/slow', { signal: controller.signal })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  const data = await response.json()
  console.log(data)
} catch (error) {
  if (error.name === 'AbortError') {
    console.log('Запрос отменён')
  } else {
    console.error(error.message)
  }
} finally {
  clearTimeout(timer)
}`,
          caption: 'controller.signal передаётся в fetch. Вызов abort() приводит к AbortError, который нужно отличать от настоящей сетевой ошибки. Таймер очищается в finally.',
        },
        {
          type: 'demo',
          title: 'Демонстрация: разбор ответа API',
          description: 'Сервер уже ответил JSON-строкой. Нажми кнопку, чтобы разобрать её и вывести незавершённые задачи.',
          html: `<h3>Ответ API</h3>
<pre id="raw">{"status": 200, "data": {"tasks": [{"id": 1, "title": "Разобрать fetch", "done": true}, {"id": 2, "title": "Проверить response.ok", "done": false}, {"id": 3, "title": "Отменить запрос", "done": false}]}}</pre>
<button id="parse" type="button">Разобрать</button>
<ul id="out"></ul>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
pre { background: #0f172a; color: #fde047; padding: 12px; border-radius: 8px; overflow-x: auto; }
button { padding: 6px 10px; margin: 8px 0; }
li { margin: 4px 0; }`,
          js: `document.getElementById('parse').addEventListener('click', () => {
  const raw = document.getElementById('raw').textContent
  const payload = JSON.parse(raw)
  const list = document.getElementById('out')
  list.innerHTML = ''

  payload.data.tasks
    .filter((task) => !task.done)
    .forEach((task) => {
      const li = document.createElement('li')
      li.textContent = task.title
      list.append(li)
    })
})`,
        },
        {
          type: 'mistake',
          title: 'Тело ответа можно прочитать один раз',
          body: `\`response.json()\` и \`response.text()\` читают поток тела. После первого чтения он израсходован, и повторный вызов отклонится с \`TypeError: Body has already been read\`. Если данные нужны в двух местах, сохрани результат в переменную или сделай \`const copy = response.clone()\` до чтения.`,
        },
        {
          type: 'text',
          title: 'CORS: почему запрос иногда «не проходит»',
          body: `Браузер разрешает странице читать ответы только с того же **origin** (протокол + домен + порт), с которого она загружена, либо если сервер явно разрешил это заголовком \`Access-Control-Allow-Origin\`. Это политика same-origin, защищающая данные других сайтов.

При запросе с другим origin браузер отправляет запрос, но может заблокировать чтение ответа, если сервер не прислал разрешающие заголовки. Для «непростых» запросов (например, с \`Content-Type: application/json\`) он сначала шлёт предварительный \`OPTIONS\`-запрос (preflight). В консоли это выглядит как сетевая ошибка, хотя сервер мог ответить нормально. Решение почти всегда серверное: настроить CORS. На этапе разработки помогает прокси dev-сервера, например в Vite.`,
        },
        {
          type: 'task',
          title: 'Расставь обработку запроса по порядку',
          variant: 'order',
          prompt: 'Восстанови последовательность шагов в функции загрузки данных.',
          items: [
            'Вызвать fetch и получить промис ответа.',
            'Дождаться Response через await.',
            'Проверить response.ok и при плохом статусе бросить ошибку.',
            'Прочитать тело: await response.json().',
            'Использовать данные или показать сообщение об ошибке в catch.',
            'В finally убрать индикатор загрузки.',
          ],
          explanation: `Тело имеет смысл читать только после проверки статуса, а индикатор убирать в finally, чтобы он исчез и при успехе, и при ошибке. Если разбирать JSON до проверки ok, можно получить SyntaxError вместо понятного сообщения про HTTP-статус.`,
        },
        {
          type: 'tip',
          title: 'Чек-лист запроса',
          body: `1. Покажи загрузку до \`await\`.\n2. Проверь \`response.ok\`, а не только факт ответа.\n3. Читай тело один раз и в нужном формате.\n4. Лови сеть, статус и ошибку разбора JSON.\n5. Отменяй долгие запросы через \`AbortController\`.\n6. Убирай индикатор в \`finally\`.\n7. CORS настраивается на сервере, а не обходным трюком в клиенте.`,
        },
      ],
      quiz: [
        {
          id: 'js-fetch-api-q1',
          question: 'Что произойдёт с fetch при ответе 404?',
          options: [
            'Промис отклонится',
            'Промис выполнится с response, у которого ok = false',
            'fetch вернёт null',
            'Запрос повторится автоматически',
          ],
          correct: 1,
          explanation: 'HTTP-статус ошибки не является сетевой ошибкой. Проверяй response.ok вручную.',
        },
        {
          id: 'js-fetch-api-q2',
          question: 'Для каких статусов response.ok истинно?',
          options: ['Только 200', '200–299', 'Любые, кроме 500', '100–399'],
          correct: 1,
          explanation: 'ok истинно для успешных статусов 200–299. Редиректы 3xx обрабатываются браузером отдельно.',
        },
        {
          id: 'js-fetch-api-q3',
          question: 'Что возвращает response.json()?',
          options: ['Готовый объект', 'Promise с разобранными данными', 'Строку JSON', 'boolean'],
          correct: 1,
          explanation: 'Тело читается асинхронно, поэтому json() возвращает промис, который нужно дождаться через await.',
        },
        {
          id: 'js-fetch-api-q4',
          question: 'Как отменить выполняющийся fetch?',
          options: [
            'Вызвать response.cancel()',
            'Передать signal от AbortController в опции fetch и вызвать abort()',
            'Использовать return внутри then',
            'Просто проигнорировать промис',
          ],
          correct: 1,
          explanation: 'AbortController создаёт signal; fetch слушает его, а abort() приводит к AbortError.',
        },
      ],
      skills: ['js-fetch-skill'],
      prerequisites: ['js-async-basics', 'js-promises'],
      xp: 60,
    },
    {
      id: 'js-modules',
      moduleId: 'js-basics',
      territoryId: 'javascript',
      title: 'Модули',
      summary: 'Зачем делить код на файлы, import/export, default и named, переименование, barrel-файлы, динамический импорт и связь со сборщиками и Vue.',
      duration: 24,
      goals: [
        'Объяснять, зачем код делят на модули',
        'Писать именованные и default-экспорты, импортировать их',
        'Переименовывать импорты и собирать пространство имён',
        'Понимать, зачем нужен динамический import',
        'Видеть, как модули работают в проекте Vue с Vite',
      ],
      sections: [
        {
          type: 'text',
          title: 'Зачем модули',
          body: `Пока программа маленькая, один файл удобен. Но через сотню строк в нём уже сложно найти нужную функцию, а имена начинают конфликтовать. **Модуль** — это отдельный файл со своей областью видимости: всё, что в нём объявлено, по умолчанию скрыто от других файлов, пока его явно не экспортируют.

Аналогия: модуль — это инструмент в мастерской. Он лежит в своём ящике, а другие могут взять его, только если он выставлен на общую полку (\`export\`) и кто-то попросил его со склада (\`import\`). Три выгоды: код можно переиспользовать, изменения изолированы, а зависимости видны в начале файла.`,
        },
        {
          type: 'code',
          title: 'Именованные экспорт и импорт',
          language: 'javascript',
          code: `// math.js
export const PI = 3.14

export function square(x) {
  return x * x
}

// app.js
import { PI, square } from './math.js'
console.log(square(PI))`,
          caption: 'Имя при именованном импорте должно совпасть с экспортом (или быть переименованным). Путь относительный, с расширением .js для нативного ESM в браузере.',
        },
        {
          type: 'code',
          title: 'Default-экспорт',
          language: 'javascript',
          code: `// math.js
export default function cube(x) {
  return x * x * x
}

// app.js
import cube from './math.js'
import anyName from './math.js' // то же самое

console.log(cube(2)) // 8`,
          caption: 'Default может быть один на модуль, и импортирующий выбирает имя сам. Именованных экспортов может быть сколько угодно.',
        },
        {
          type: 'table',
          title: 'Все основные формы',
          head: ['Синтаксис', 'Смысл'],
          rows: [
            ['export const PI = 3.14', 'Именованный экспорт значения'],
            ['export function square() {}', 'Именованный экспорт функции'],
            ['export default function cube() {}', 'Один экспорт по умолчанию'],
            ['import { PI, square } from "./math.js"', 'Импорт по именам'],
            ['import cube from "./math.js"', 'Импорт default, имя любое'],
            ['import * as math from "./math.js"', 'Весь модуль как объект'],
            ['import { square as sq } from "./math.js"', 'Переименование при импорте'],
            ['export { square as area } from "./math.js"', 'Реэкспорт из другого модуля'],
            ['const mod = await import("./modal.js")', 'Динамический импорт'],
          ],
        },
        {
          type: 'code',
          title: 'Переименование и пространство имён',
          language: 'javascript',
          code: `import { square as sq } from './math.js'
import * as math from './math.js'

console.log(sq(3))          // 9
console.log(math.PI)        // 3.14
console.log(math.square(4)) // 16`,
          caption: 'Переименование спасает от конфликтов (два модуля экспортируют format). Пространство имён * as math удобно, когда нужно много функций одного модуля, но тогда видно, откуда каждая.',
        },
        {
          type: 'code',
          title: 'Barrel-файл: одна точка входа',
          language: 'javascript',
          code: `// utils/index.js
export { formatDate } from './date.js'
export { slugify } from './text.js'

// app.js
import { formatDate, slugify } from './utils/index.js'`,
          caption: 'Barrel реэкспортирует всё из папки через index, чтобы импорт был короче. Минус: легко случайно подключить лишнее и усложнить tree-shaking, поэтому не прячь за ним слишком много.',
        },
        {
          type: 'code',
          title: 'Динамический импорт',
          language: 'javascript',
          code: `button.addEventListener('click', async () => {
  const { openModal } = await import('./modal.js')
  openModal()
})`,
          caption: 'import() возвращает Promise с объектом модуля. В отличие от статического импорта, он может стоять внутри кода и выполняться по условию. Сборщик выносит такой модуль в отдельный chunk и загружает по требованию.',
        },
        {
          type: 'walkthrough',
          title: 'Разбор: как разрешается граф импортов',
          language: 'javascript',
          code: `import { createApp } from 'vue'
import App from './App.vue'
import { sum } from './utils/math.js'

const total = sum(2, 3)
createApp(App).mount('#app')`,
          steps: [
            {
              title: 'Именованный импорт пакета',
              lines: [1],
              body: 'Строка `\'vue\'` без точки — bare specifier: это имя пакета из `node_modules`, а не файл рядом. Сборщик (Vite) или import map браузера решает, куда оно ведёт. Из модуля vue достаётся именно экспорт createApp.',
            },
            {
              title: 'Default-импорт файла',
              lines: [2],
              body: '`App` — любое локальное имя для default-экспорта из `App.vue`. Файл .vue обрабатывает плагин Vite: он превращает компонент в JavaScript-модуль.',
            },
            {
              title: 'Именованный импорт своего модуля',
              lines: [3],
              body: 'Из `utils/math.js` берётся функция sum. Путь относительный, начинается с `./`, и указывает на конкретный файл.',
            },
            {
              title: 'Сначала зависимости',
              lines: [1, 2, 3],
              body: 'Статические импорты разрешаются до выполнения тела: движок строит граф модулей, загружает и вычисляет зависимости, и только потом запускает этот файл. Поэтому импорты принято писать сверху.',
            },
            {
              title: 'Код выполняется',
              lines: [5],
              body: 'Теперь доступны createApp, App и sum. Вызов sum(2, 3) возвращает 5 и сохраняется в total.',
            },
            {
              title: 'Монтирование',
              lines: [6],
              body: 'createApp(App) создаёт приложение Vue, mount(\'#app\') вставляет его в элемент с id app в index.html. Это точка входа типичного Vue-проекта.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Модули в Vue и сборщики',
          body: `Vue-проект целиком построен на модулях. \`import { ref, computed } from 'vue'\` подключает функции реактивности, \`import HelloWorld from './components/HelloWorld.vue'\` — компонент, а \`import { useCounter } from '@/composables/useCounter'\` — собственный composable. Алиас \`@\` обычно указывает на папку \`src\`, его настраивает Vite.

Сборщик (bundler) читает граф импортов, разрешает пути, подключает нужные файлы и собирает итоговые бандлы. Vite в разработке отдаёт модули браузеру почти как есть через нативный ESM, а для продакшена собирает оптимизированные файлы. Маршрутизатор Vue часто использует динамический импорт: \`() => import('./views/About.vue')\` загружает страницу только при переходе на неё.`,
        },
        {
          type: 'warning',
          title: 'Типичные ошибки с модулями',
          body: `- В браузере нужен \`<script type="module" src="main.js">\`, иначе \`import\` вызовет SyntaxError. Модули работают в строгом режиме и загружаются отложенно (deferred).\n- Нативный ESM требует расширение \`.js\` в относительном пути и HTTP-сервер: с \`file://\` модули блокируются из-за CORS.\n- Путь импорта — статическая строка: \`import \'./\' + name\` не компилируется, для условий нужен \`import()\`.\n- Default-импорт можно назвать как угодно, а именованный должен совпасть (или быть переименован через \`as\`).\n- Циклические импорты (A импортирует B, B импортирует A) не всегда падают, но на этапе вычисления одно из значений может оказаться \`undefined\`.\n- Отсутствующий именованный экспорт даёт ошибку при загрузке модуля, а не \`undefined\` в месте использования.`,
        },
        {
          type: 'task',
          title: 'Сопоставь синтаксис и смысл',
          variant: 'match',
          prompt: 'Соедини форму модульного кода с её назначением.',
          pairs: [
            { left: 'export default', right: 'Одна сущность по умолчанию; имя при импорте выбирает импортирующий' },
            { left: 'export { x }', right: 'Именованный экспорт; импорт строго по имени или с переименованием' },
            { left: 'import * as ns', right: 'Объект-пространство имён со всеми экспортами модуля' },
            { left: 'import("./x.js")', right: 'Динамический импорт, возвращает Promise с модулем' },
            { left: 'barrel-файл', right: 'Реэкспорт через index, чтобы импортировать из одной точки' },
            { left: 'type="module"', right: 'Как браузер подключает ES-модуль на странице' },
          ],
          explanation: `Статические import/export образуют граф зависимостей до выполнения кода, import() грузит модуль по требованию, а barrel-файл просто собирает реэкспорты в одном месте.`,
        },
        {
          type: 'tip',
          title: 'Что запомнить',
          body: `- Модуль даёт свою область видимости; наружу видно только экспортированное.\n- \`export\`/\`import\` бывают именованными и default; default один, именованных много.\n- \`as\` переименовывает, \`* as\` собирает пространство имён.\n- \`import()\` возвращает Promise и включает ленивую загрузку.\n- В браузере нужен \`type="module"\` и HTTP-сервер.\n- В Vue модули связывают компоненты, composables и страницы маршрутов.`,
        },
      ],
      quiz: [
        {
          id: 'js-modules-q1',
          question: 'Сколько default-экспортов может быть в одном модуле?',
          options: ['Ни одного', 'Один', 'Два', 'Сколько угодно'],
          correct: 1,
          explanation: 'Default-экспорт один на модуль. Именованных экспортов можно объявить много.',
        },
        {
          id: 'js-modules-q2',
          question: 'Что возвращает выражение import("./modal.js")?',
          options: ['Сразу объект модуля', 'Promise с объектом модуля', 'Строку пути', 'undefined'],
          correct: 1,
          explanation: 'Динамический импорт асинхронный: он возвращает промис, поэтому используется с await или then.',
        },
        {
          id: 'js-modules-q3',
          question: 'Чем именованный импорт отличается от default?',
          options: [
            'Именованный должен совпасть с именем экспорта (или быть переименован через as)',
            'Именованный можно называть как угодно',
            'Default импортируется только через *',
            'Ничем, это одно и то же',
          ],
          correct: 0,
          explanation: 'При default имя выбирает импортирующий, при именованном оно фиксировано, если не использовать as.',
        },
        {
          id: 'js-modules-q4',
          question: 'Зачем браузеру атрибут type="module" у script?',
          options: [
            'Чтобы включить ES-модули, строгий режим и отложенную загрузку',
            'Чтобы подключить CSS',
            'Чтобы код выполнился дважды',
            'Чтобы отключить импорты',
          ],
          correct: 0,
          explanation: 'type="module" переключает script в режим модуля: появляются import/export, строгий режим и defer-поведение.',
        },
      ],
      skills: ['js-module-system-skill'],
      prerequisites: ['js-functions-scope'],
      xp: 50,
    },
  ],
  skills: [
    {
      id: 'js-variables-skill',
      name: 'Переменные и типы',
      tech: 'javascript',
      description: 'let и const, примитивные типы, typeof и приведение значений.',
      dependsOn: [],
      relatedLessons: ['js-variables-types'],
    },
    {
      id: 'js-operators-skill',
      name: 'Операторы и условия',
      tech: 'javascript',
      description: 'Арифметика, сравнение, логические операторы, if/else и switch.',
      dependsOn: ['js-variables-skill'],
      relatedLessons: ['js-control-flow'],
    },
    {
      id: 'js-loops-skill',
      name: 'Циклы',
      tech: 'javascript',
      description: 'for, while, for...of и for...in, а также выход из цикла.',
      dependsOn: ['js-operators-skill'],
      relatedLessons: ['js-control-flow'],
    },
    {
      id: 'js-functions-skill',
      name: 'Функции',
      tech: 'javascript',
      description: 'Объявления, выражения, стрелочные функции, параметры и возвращаемые значения.',
      dependsOn: ['js-variables-skill'],
      relatedLessons: ['js-functions-scope'],
    },
    {
      id: 'js-scope-skill',
      name: 'Области видимости и hoisting',
      tech: 'javascript',
      description: 'Лексическая область видимости, блочный scope, поднятие объявлений и TDZ.',
      dependsOn: ['js-functions-skill'],
      relatedLessons: ['js-functions-scope'],
    },
    {
      id: 'js-arrays-skill',
      name: 'Массивы и методы',
      tech: 'javascript',
      description: 'map, filter, reduce, find, some, every, sort и мутирующие операции.',
      dependsOn: ['js-functions-skill'],
      relatedLessons: ['js-arrays'],
    },
    {
      id: 'js-objects-skill',
      name: 'Объекты и деструктуризация',
      tech: 'javascript',
      description: 'Свойства, методы, деструктуризация, spread и rest.',
      dependsOn: ['js-arrays-skill'],
      relatedLessons: ['js-objects'],
    },
    {
      id: 'js-closures-skill',
      name: 'Замыкания и this',
      tech: 'javascript',
      description: 'Запоминание окружения функцией и правила определения контекста вызова.',
      dependsOn: ['js-scope-skill'],
      relatedLessons: ['js-objects'],
    },
    {
      id: 'js-dom-skill',
      name: 'DOM',
      tech: 'javascript',
      description: 'Поиск, создание, изменение и удаление элементов документа.',
      dependsOn: ['js-objects-skill'],
      relatedLessons: ['js-dom-basics'],
    },
    {
      id: 'js-events-skill',
      name: 'События и формы',
      tech: 'javascript',
      description: 'addEventListener, всплытие, делегирование и обработка форм.',
      dependsOn: ['js-dom-skill'],
      relatedLessons: ['js-events-forms'],
    },
    {
      id: 'js-modules-skill',
      name: 'Модули',
      tech: 'javascript',
      description: 'import и export, разделение кода на файлы и область видимости модуля.',
      dependsOn: ['js-functions-skill'],
      relatedLessons: ['js-events-forms'],
    },
    {
      id: 'js-promises-skill',
      name: 'Promise',
      tech: 'javascript',
      description: 'Состояния обещания, then/catch/finally и цепочки вызовов.',
      dependsOn: ['js-functions-skill'],
      relatedLessons: ['js-async-basics'],
    },
    {
      id: 'js-async-skill',
      name: 'async/await и Fetch',
      tech: 'javascript',
      description: 'Асинхронные функции, await и работа с сетевыми запросами.',
      dependsOn: ['js-promises-skill'],
      relatedLessons: ['js-async-basics'],
    },
    {
      id: 'js-errors-skill',
      name: 'Ошибки и JSON',
      tech: 'javascript',
      description: 'try/catch, собственные ошибки, JSON.stringify и JSON.parse.',
      dependsOn: ['js-promises-skill'],
      relatedLessons: ['js-async-basics'],
    },
    {
      id: 'js-http-skill',
      name: 'HTTP-основы',
      tech: 'javascript',
      description: 'Методы запросов, статусы ответов и заголовки на уровне пользователя API.',
      dependsOn: ['js-async-skill'],
      relatedLessons: ['js-async-basics'],
    },
    {
      id: 'js-array-basics-skill',
      name: 'Массивы: индексы и мутация',
      tech: 'javascript',
      description: 'Создание массивов, доступ по индексу, length, операции с концами и ссылочная природа.',
      dependsOn: ['js-variables-skill'],
      relatedLessons: ['js-array-basics'],
    },
    {
      id: 'js-array-iteration-skill',
      name: 'Перебор массивов',
      tech: 'javascript',
      description: 'for, for...of, forEach и map; различие перебора и преобразования, индекс, break и continue.',
      dependsOn: ['js-array-basics-skill', 'js-loops-skill', 'js-functions-skill'],
      relatedLessons: ['js-array-iteration'],
    },
    {
      id: 'js-array-methods-skill',
      name: 'Методы преобразования',
      tech: 'javascript',
      description: 'filter, find, findIndex, some, every, reduce и flat; чтение цепочек методов.',
      dependsOn: ['js-array-iteration-skill', 'js-functions-skill'],
      relatedLessons: ['js-array-methods'],
    },
    {
      id: 'js-array-sort-skill',
      name: 'Сортировка и поиск',
      tech: 'javascript',
      description: 'sort и компараторы, мутация против toSorted, includes/indexOf и стабильность.',
      dependsOn: ['js-array-methods-skill'],
      relatedLessons: ['js-array-sort'],
    },
    {
      id: 'js-object-deep-skill',
      name: 'Объекты: ключи и копии',
      tech: 'javascript',
      description: 'keys/values/entries, fromEntries, вложенная деструктуризация, поверхностные и глубокие копии.',
      dependsOn: ['js-objects-skill', 'js-array-methods-skill'],
      relatedLessons: ['js-object-deep'],
    },
    {
      id: 'js-promise-deep-skill',
      name: 'Промисы и цепочки',
      tech: 'javascript',
      description: 'Состояния Promise, then/catch/finally, комбинаторы и очередь микрозадач.',
      dependsOn: ['js-promises-skill', 'js-functions-skill'],
      relatedLessons: ['js-promises'],
    },
    {
      id: 'js-fetch-skill',
      name: 'Fetch и ответы API',
      tech: 'javascript',
      description: 'HTTP-запросы, Response, проверка ok, разбор JSON, отмена и CORS.',
      dependsOn: ['js-promise-deep-skill', 'js-http-skill'],
      relatedLessons: ['js-fetch-api'],
    },
    {
      id: 'js-module-system-skill',
      name: 'Модульная система',
      tech: 'javascript',
      description: 'import/export, default и named, реэкспорт, динамический импорт и роль сборщика.',
      dependsOn: ['js-functions-skill', 'js-scope-skill'],
      relatedLessons: ['js-modules'],
    },
  ],
  exercises: [
    {
      id: 'js-ex-array-sum',
      title: 'Сумма чисел массива',
      tech: 'javascript',
      difficulty: 1,
      summary: 'Напиши функцию, которая складывает числа массива и возвращает сумму.',
      brief:
        'Определи глобальную функцию `sumNumbers(nums)`. Она принимает массив чисел и возвращает их сумму. Для пустого массива результатом должен быть `0`. Исходный массив менять нельзя.',
      requirements: [
        'Функция называется sumNumbers и доступна глобально',
        'Принимает один аргумент — массив чисел',
        'Возвращает число: сумму элементов',
        'Для пустого массива возвращает 0',
        'Не изменяет переданный массив',
        'Корректно работает с одним элементом и дробными числами',
      ],
      skills: ['js-arrays-skill'],
      hints: [
        'Начни с переменной-накопителя, значение которой равно 0.',
        'Можно пройти по массиву циклом и добавлять каждый элемент к накопителю.',
        'Метод reduce специально создан для сведения коллекции к одному значению.',
        'Передай reduce начальное значение 0, чтобы пустой массив тоже давал корректный результат.',
      ],
      starter: {
        html: '',
        css: '',
        js: '// Определи глобальную функцию sumNumbers(nums)\n',
      },
      tests: [
        {
          id: 't1',
          description: 'Сумма [1, 2, 3, 4] равна 10',
          check: {
            type: 'js-call',
            functionName: 'sumNumbers',
            args: [[1, 2, 3, 4]],
            expected: 10,
            description: 'sumNumbers([1, 2, 3, 4]) → 10',
          },
        },
        {
          id: 't2',
          description: 'Сумма [-2, 5, 0] равна 3',
          check: {
            type: 'js-call',
            functionName: 'sumNumbers',
            args: [[-2, 5, 0]],
            expected: 3,
            description: 'sumNumbers([-2, 5, 0]) → 3',
          },
        },
        {
          id: 't3',
          description: 'Пустой массив даёт 0',
          check: {
            type: 'js-call',
            functionName: 'sumNumbers',
            args: [[]],
            expected: 0,
            description: 'sumNumbers([]) → 0',
          },
        },
        {
          id: 't4',
          description: 'Один элемент возвращается как есть',
          check: {
            type: 'js-call',
            functionName: 'sumNumbers',
            args: [[7]],
            expected: 7,
            description: 'sumNumbers([7]) → 7',
          },
        },
        {
          id: 't5',
          description: 'Дробные числа складываются без потери точности',
          check: {
            type: 'js-call',
            functionName: 'sumNumbers',
            args: [[1.5, 2.5]],
            expected: 4,
            description: 'sumNumbers([1.5, 2.5]) → 4',
          },
        },
      ],
      xp: 60,
      relatedLessonId: 'js-arrays',
    },
    {
      id: 'js-ex-adult-names',
      title: 'Имена совершеннолетних',
      tech: 'javascript',
      difficulty: 2,
      summary: 'Отфильтруй массив пользователей и верни имена тех, кому 18 и больше.',
      brief:
        'Определи глобальную функцию `getAdultNames(users)`. Аргумент `users` — массив объектов вида `{ name: "Аня", age: 17 }`. Верни массив имён тех пользователей, чей возраст больше или равен 18, сохраняя исходный порядок. Если подходящих пользователей нет, верни пустой массив.',
      requirements: [
        'Функция называется getAdultNames и доступна глобально',
        'Принимает массив объектов с полями name и age',
        'Возвращает массив строк — имён пользователей от 18 лет',
        'Порядок имён совпадает с порядком в исходном массиве',
        'Для пустого результата возвращает []',
        'Пустой входной массив даёт []',
        'Лишние поля пользователя не мешают отбору',
      ],
      skills: ['js-objects-skill', 'js-arrays-skill'],
      hints: [
        'Сначала подумай, какой метод массива умеет отбирать элементы по условию.',
        'filter вернёт новый массив объектов, подходящих под условие.',
        'После фильтрации нужен только name, поэтому понадобится map.',
        'Порядок элементов сохраняется, если не сортировать результат.',
      ],
      starter: {
        html: '',
        css: '',
        js: '// Определи глобальную функцию getAdultNames(users)\n',
      },
      tests: [
        {
          id: 't1',
          description: 'Из смешанного списка остаются только совершеннолетние',
          check: {
            type: 'js-call',
            functionName: 'getAdultNames',
            args: [
              [
                { name: 'Аня', age: 17 },
                { name: 'Игорь', age: 20 },
                { name: 'Лев', age: 18 },
              ],
            ],
            expected: ['Игорь', 'Лев'],
            description: 'getAdultNames([...]) → ["Игорь", "Лев"]',
          },
        },
        {
          id: 't2',
          description: 'Все пользователи совершеннолетние',
          check: {
            type: 'js-call',
            functionName: 'getAdultNames',
            args: [[{ name: 'Мира', age: 30 }, { name: 'Олег', age: 18 }]],
            expected: ['Мира', 'Олег'],
            description: 'getAdultNames([...]) → ["Мира", "Олег"]',
          },
        },
        {
          id: 't3',
          description: 'Нет совершеннолетних — пустой массив',
          check: {
            type: 'js-call',
            functionName: 'getAdultNames',
            args: [[{ name: 'Тимур', age: 12 }]],
            expected: [],
            description: 'getAdultNames([{ name: "Тимур", age: 12 }]) → []',
          },
        },
        {
          id: 't4',
          description: 'Пустой входной массив',
          check: {
            type: 'js-call',
            functionName: 'getAdultNames',
            args: [[]],
            expected: [],
            description: 'getAdultNames([]) → []',
          },
        },
        {
          id: 't5',
          description: 'Дополнительные поля не мешают',
          check: {
            type: 'js-call',
            functionName: 'getAdultNames',
            args: [[{ name: 'Яна', age: 18, role: 'admin' }]],
            expected: ['Яна'],
            description: 'getAdultNames([{ name: "Яна", age: 18, role: "admin" }]) → ["Яна"]',
          },
        },
      ],
      xp: 80,
      relatedLessonId: 'js-objects',
    },
    {
      id: 'js-ex-chunk',
      title: 'Разбить массив на части',
      tech: 'javascript',
      difficulty: 2,
      summary: 'Напиши функцию, которая делит массив на подмассивы заданной длины.',
      brief:
        'Определи глобальную функцию `chunkArray(items, size)`. Она принимает массив `items` и положительное целое число `size` и возвращает новый массив, состоящий из подмассивов длины `size`. Последний подмассив может быть короче. Если `items` пуст, верни `[]`. Исходный массив и его элементы менять нельзя.',
      requirements: [
        'Функция называется chunkArray и доступна глобально',
        'Принимает массив и положительное число size',
        'Возвращает массив подмассивов длины не больше size',
        'Пустой вход даёт пустой массив',
        'Исходный массив не изменяется',
        'Размер 1 даёт массив из отдельных элементов',
        'Возвращает новые подмассивы, а не ссылки на исходный',
      ],
      skills: ['js-arrays-skill', 'js-functions-skill'],
      hints: [
        'Создай пустой массив для результата.',
        'Тебе понадобится цикл, который прыгает не по одному элементу, а на size.',
        'slice(start, end) возвращает часть массива, не меняя исходный.',
        'Границы: start = i, end = i + size; slice сам обрежет лишнее в конце.',
      ],
      starter: {
        html: '',
        css: '',
        js: '// Определи глобальную функцию chunkArray(items, size)\n',
      },
      tests: [
        {
          id: 't1',
          description: 'Пятёрка чисел делится по два',
          check: {
            type: 'js-call',
            functionName: 'chunkArray',
            args: [[1, 2, 3, 4, 5], 2],
            expected: [[1, 2], [3, 4], [5]],
            description: 'chunkArray([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]',
          },
        },
        {
          id: 't2',
          description: 'Размер больше длины массива',
          check: {
            type: 'js-call',
            functionName: 'chunkArray',
            args: [['a', 'b', 'c'], 3],
            expected: [['a', 'b', 'c']],
            description: 'chunkArray(["a", "b", "c"], 3) → [["a", "b", "c"]]',
          },
        },
        {
          id: 't3',
          description: 'Пустой массив остаётся пустым',
          check: {
            type: 'js-call',
            functionName: 'chunkArray',
            args: [[], 2],
            expected: [],
            description: 'chunkArray([], 2) → []',
          },
        },
        {
          id: 't4',
          description: 'Последний блок может быть короче',
          check: {
            type: 'js-call',
            functionName: 'chunkArray',
            args: [[1, 2], 5],
            expected: [[1, 2]],
            description: 'chunkArray([1, 2], 5) → [[1, 2]]',
          },
        },
        {
          id: 't5',
          description: 'Размер 1 даёт отдельные элементы',
          check: {
            type: 'js-call',
            functionName: 'chunkArray',
            args: [[1, 2, 3], 1],
            expected: [[1], [2], [3]],
            description: 'chunkArray([1, 2, 3], 1) → [[1], [2], [3]]',
          },
        },
        {
          id: 't6',
          description: 'Деление без остатка',
          check: {
            type: 'js-call',
            functionName: 'chunkArray',
            args: [[1, 2, 3, 4], 2],
            expected: [[1, 2], [3, 4]],
            description: 'chunkArray([1, 2, 3, 4], 2) → [[1, 2], [3, 4]]',
          },
        },
      ],
      xp: 80,
      relatedLessonId: 'js-functions-scope',
    },
    {
      id: 'js-ex-catalog-report',
      title: 'Отчёт по каталогу',
      tech: 'javascript',
      difficulty: 2,
      summary: 'Собери отчёт о товарах в наличии: названия, сумма цен и количество через map, filter и reduce.',
      brief:
        'Определи глобальную функцию `buildCatalogReport(products)`. Каждый товар выглядит так: `{ title: "Мышь", price: 1500, inStock: true }`. Верни объект `{ available, total, count }`: `available` — массив названий товаров в наличии в исходном порядке, `total` — сумма их цен, `count` — их количество. Если каталог пуст или ничего нет в наличии, верни `{ available: [], total: 0, count: 0 }`. Исходный массив и объекты товаров менять нельзя.',
      requirements: [
        'Функция называется buildCatalogReport и доступна глобально',
        'Принимает массив объектов { title, price, inStock }',
        'available содержит только названия товаров с inStock === true',
        'total складывает цены только товаров в наличии',
        'count равен числу товаров в наличии',
        'Порядок названий совпадает с порядком каталога',
        'Для пустого входа возвращается { available: [], total: 0, count: 0 }',
      ],
      skills: ['js-array-basics-skill', 'js-array-methods-skill'],
      hints: [
        'Сначала отбери товары в наличии одним методом — дальше работай только с ними.',
        'Названия удобно получить преобразованием отобранных объектов.',
        'Сумму и количество можно накопить одним проходом reduce с начальным объектом.',
        'Начальное значение reduce должно сразу иметь все три поля, чтобы пустой массив тоже давал корректный отчёт.',
      ],
      starter: {
        html: '',
        css: '',
        js: '// Определи глобальную функцию buildCatalogReport(products)\n',
      },
      tests: [
        {
          id: 't1',
          description: 'Смешанный каталог: в наличии два товара',
          check: {
            type: 'js-call',
            functionName: 'buildCatalogReport',
            args: [
              [
                { title: 'Клавиатура', price: 3000, inStock: true },
                { title: 'Монитор', price: 12000, inStock: false },
                { title: 'Мышь', price: 1500, inStock: true },
              ],
            ],
            expected: { available: ['Клавиатура', 'Мышь'], total: 4500, count: 2 },
            description: 'buildCatalogReport([...]) → { available: ["Клавиатура", "Мышь"], total: 4500, count: 2 }',
          },
        },
        {
          id: 't2',
          description: 'Ничего нет в наличии',
          check: {
            type: 'js-call',
            functionName: 'buildCatalogReport',
            args: [[{ title: 'Монитор', price: 12000, inStock: false }]],
            expected: { available: [], total: 0, count: 0 },
            description: 'buildCatalogReport([{ ... inStock: false }]) → { available: [], total: 0, count: 0 }',
          },
        },
        {
          id: 't3',
          description: 'Пустой каталог',
          check: {
            type: 'js-call',
            functionName: 'buildCatalogReport',
            args: [[]],
            expected: { available: [], total: 0, count: 0 },
            description: 'buildCatalogReport([]) → { available: [], total: 0, count: 0 }',
          },
        },
        {
          id: 't4',
          description: 'Порядок названий сохраняется',
          check: {
            type: 'js-call',
            functionName: 'buildCatalogReport',
            args: [
              [
                { title: 'Блокнот', price: 200, inStock: true },
                { title: 'Ручка', price: 100, inStock: false },
                { title: 'Маркер', price: 50, inStock: true },
              ],
            ],
            expected: { available: ['Блокнот', 'Маркер'], total: 250, count: 2 },
            description: 'buildCatalogReport([...]) сохраняет порядок: ["Блокнот", "Маркер"]',
          },
        },
        {
          id: 't5',
          description: 'Товар с ценой 0 всё равно считается',
          check: {
            type: 'js-call',
            functionName: 'buildCatalogReport',
            args: [[{ title: 'Пробник', price: 0, inStock: true }]],
            expected: { available: ['Пробник'], total: 0, count: 1 },
            description: 'buildCatalogReport([{ title: "Пробник", price: 0, inStock: true }]) → { available: ["Пробник"], total: 0, count: 1 }',
          },
        },
      ],
      xp: 70,
      relatedLessonId: 'js-array-methods',
    },
    {
      id: 'js-ex-cart-summary',
      title: 'Сводка корзины',
      tech: 'javascript',
      difficulty: 3,
      summary: 'Посчитай количество, сумму и самую дорогую позицию корзины через объекты и reduce.',
      brief:
        'Определи глобальную функцию `getCartSummary(items)`. Каждая позиция: `{ title: "Мышь", price: 1500, qty: 2 }`. Верни `{ count, total, topTitle }`: `count` — сумма всех `qty`, `total` — сумма `price * qty`, `topTitle` — название позиции с наибольшей стоимостью (`price * qty`), при равенстве побеждает первая встретившаяся. Для пустой корзины верни `{ count: 0, total: 0, topTitle: null }`. Исходный массив не изменяй.',
      requirements: [
        'Функция называется getCartSummary и доступна глобально',
        'count суммирует количество всех позиций',
        'total суммирует стоимость каждой позиции: price * qty',
        'topTitle выбирает позицию по максимальной стоимости price * qty, а не по цене за единицу',
        'При равенстве стоимости остаётся первая позиция',
        'Пустая корзина даёт { count: 0, total: 0, topTitle: null }',
      ],
      skills: ['js-object-deep-skill', 'js-array-methods-skill'],
      hints: [
        'Стоимость одной позиции считается как price * qty — вычисли её до сравнения.',
        'reduce подходит и для суммы, и для поиска максимума: накопитель может быть объектом.',
        'В накопителе храни не только максимум, но и title лучшей позиции.',
        'Начинай с { count: 0, total: 0, topTitle: null } и обрабатывай каждую позицию за один проход.',
      ],
      starter: {
        html: '',
        css: '',
        js: '// Определи глобальную функцию getCartSummary(items)\n',
      },
      tests: [
        {
          id: 't1',
          description: 'Две разные позиции',
          check: {
            type: 'js-call',
            functionName: 'getCartSummary',
            args: [
              [
                { title: 'Мышь', price: 1500, qty: 2 },
                { title: 'Монитор', price: 12000, qty: 1 },
              ],
            ],
            expected: { count: 3, total: 15000, topTitle: 'Монитор' },
            description: 'getCartSummary([...]) → { count: 3, total: 15000, topTitle: "Монитор" }',
          },
        },
        {
          id: 't2',
          description: 'Пустая корзина',
          check: {
            type: 'js-call',
            functionName: 'getCartSummary',
            args: [[]],
            expected: { count: 0, total: 0, topTitle: null },
            description: 'getCartSummary([]) → { count: 0, total: 0, topTitle: null }',
          },
        },
        {
          id: 't3',
          description: 'Равная стоимость: побеждает первая позиция',
          check: {
            type: 'js-call',
            functionName: 'getCartSummary',
            args: [[{ title: 'А', price: 100, qty: 1 }, { title: 'Б', price: 50, qty: 2 }]],
            expected: { count: 3, total: 200, topTitle: 'А' },
            description: 'getCartSummary([...]) → { count: 3, total: 200, topTitle: "А" }',
          },
        },
        {
          id: 't4',
          description: 'Одна позиция',
          check: {
            type: 'js-call',
            functionName: 'getCartSummary',
            args: [[{ title: 'Кабель', price: 500, qty: 3 }]],
            expected: { count: 3, total: 1500, topTitle: 'Кабель' },
            description: 'getCartSummary([{ title: "Кабель", price: 500, qty: 3 }]) → { count: 3, total: 1500, topTitle: "Кабель" }',
          },
        },
        {
          id: 't5',
          description: 'Максимум считается по стоимости позиции, а не по цене единицы',
          check: {
            type: 'js-call',
            functionName: 'getCartSummary',
            args: [[{ title: 'Дешёвый', price: 10, qty: 100 }, { title: 'Дорогой', price: 500, qty: 1 }]],
            expected: { count: 101, total: 1500, topTitle: 'Дешёвый' },
            description: 'getCartSummary([...]) → topTitle "Дешёвый", потому что 10 * 100 больше 500 * 1',
          },
        },
      ],
      xp: 90,
      relatedLessonId: 'js-object-deep',
    },
    {
      id: 'js-ex-api-users',
      title: 'Пользователи из ответов API',
      tech: 'javascript',
      difficulty: 3,
      summary: 'Обработай массив ответов API: пропусти ошибки и собери активных пользователей.',
      brief:
        'Определи глобальную функцию `collectActiveUsers(responses)`. Аргумент — массив ответов вида `{ ok: true, status: 200, data: { users: [{ name: "Аня", active: true }] } }`. Пропускай ответы, где `ok !== true`, а также ответы без `data` или `users`. Собери имена пользователей с `active === true` в порядке ответов, а внутри ответа — в порядке пользователей. Один плохой ответ не должен ломать обработку остальных: функция не бросает исключений и всегда возвращает массив.',
      requirements: [
        'Функция называется collectActiveUsers и доступна глобально',
        'Принимает массив ответов, каждый может содержать data.users',
        'Игнорирует ответы с ok !== true',
        'Безопасно обрабатывает отсутствие data или users',
        'Возвращает имена только пользователей с active === true',
        'Сохраняет порядок ответов и пользователей',
        'Для пустого массива или всех неудачных ответов возвращает []',
      ],
      skills: ['js-fetch-skill', 'js-object-deep-skill'],
      hints: [
        'Сначала отбрось неуспешные ответы, затем достань пользователей каждого оставшегося.',
        'data и users могут отсутствовать: защитись опциональной цепочкой или значением по умолчанию.',
        'flatMap удобен, когда из одного ответа получается несколько пользователей.',
        'Имя нужно только активным: отбери пользователей по active === true и преобразуй в строку.',
      ],
      starter: {
        html: '',
        css: '',
        js: '// Определи глобальную функцию collectActiveUsers(responses)\n',
      },
      tests: [
        {
          id: 't1',
          description: 'Успешные ответы дают имена, неуспешный пропускается',
          check: {
            type: 'js-call',
            functionName: 'collectActiveUsers',
            args: [
              [
                { ok: true, status: 200, data: { users: [{ name: 'Аня', active: true }, { name: 'Игорь', active: false }] } },
                { ok: false, status: 500, data: null },
                { ok: true, status: 200, data: { users: [{ name: 'Лев', active: true }] } },
              ],
            ],
            expected: ['Аня', 'Лев'],
            description: 'collectActiveUsers([...]) → ["Аня", "Лев"]',
          },
        },
        {
          id: 't2',
          description: 'Все ответы неуспешные',
          check: {
            type: 'js-call',
            functionName: 'collectActiveUsers',
            args: [[{ ok: false, status: 404 }, { ok: false, status: 500 }]],
            expected: [],
            description: 'collectActiveUsers([{ ok: false }, { ok: false }]) → []',
          },
        },
        {
          id: 't3',
          description: 'Пустой массив ответов',
          check: {
            type: 'js-call',
            functionName: 'collectActiveUsers',
            args: [[]],
            expected: [],
            description: 'collectActiveUsers([]) → []',
          },
        },
        {
          id: 't4',
          description: 'Успешный ответ без data не ломает функцию',
          check: {
            type: 'js-call',
            functionName: 'collectActiveUsers',
            args: [[{ ok: true, status: 200 }, { ok: true, status: 200, data: {} }]],
            expected: [],
            description: 'collectActiveUsers([{ ok: true }, { ok: true, data: {} }]) → []',
          },
        },
        {
          id: 't5',
          description: 'Порядок ответов и пользователей сохраняется',
          check: {
            type: 'js-call',
            functionName: 'collectActiveUsers',
            args: [
              [
                { ok: true, status: 200, data: { users: [{ name: 'B', active: true }, { name: 'A', active: true }] } },
                { ok: true, status: 200, data: { users: [{ name: 'C', active: false }] } },
                { ok: false, status: 401, data: { users: [{ name: 'D', active: true }] } },
                { ok: true, status: 201, data: { users: [{ name: 'E', active: true }] } },
              ],
            ],
            expected: ['B', 'A', 'E'],
            description: 'collectActiveUsers([...]) → ["B", "A", "E"]',
          },
        },
      ],
      xp: 90,
      relatedLessonId: 'js-fetch-api',
    },
  ],
}
