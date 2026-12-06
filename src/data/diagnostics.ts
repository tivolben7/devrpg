import type { TechId } from '@/types'

export interface DiagnosticQuestion {
  id: string
  question: string
  options: string[]
  correct: number
}

export interface DiagnosticSet {
  tech: TechId
  title: string
  description: string
  questions: DiagnosticQuestion[]
}

export const GOALS = [
  { id: 'from-zero', label: 'Фронтенд с нуля', description: 'Хочу пройти весь путь последовательно.' },
  { id: 'vue', label: 'Vue 3 + Tailwind', description: 'Хочу быстро дойти до разработки на Vue.' },
  { id: 'css', label: 'Углубить вёрстку', description: 'Хочу сильнее прокачать CSS и адаптивность.' },
  { id: 'job', label: 'Подготовка к работе', description: 'Хочу портфолио и уверенную практику.' },
]

export const DIAGNOSTICS: DiagnosticSet[] = [
  {
    tech: 'html',
    title: 'HTML',
    description: 'Структура, семантика и формы.',
    questions: [
      {
        id: 'diag-html-1',
        question: 'Где должен располагаться видимый контент страницы?',
        options: ['В <head>', 'В <body>', 'В <title>', 'В <meta>'],
        correct: 1,
      },
      {
        id: 'diag-html-2',
        question: 'Какой элемент лучше всего подходит для основного содержимого страницы?',
        options: ['<div class="main">', '<main>', '<section>', '<content>'],
        correct: 1,
      },
      {
        id: 'diag-html-3',
        question: 'Что нужно, чтобы клик по подписи фокусировал поле формы?',
        options: [
          'Связать label и input через for/id',
          'Добавить placeholder',
          'Поставить label рядом через CSS',
          'Задать input атрибут name',
        ],
        correct: 0,
      },
    ],
  },
  {
    tech: 'css',
    title: 'CSS',
    description: 'Каскад, модель коробки, раскладка.',
    questions: [
      {
        id: 'diag-css-1',
        question: 'Какой селектор имеет более высокую специфичность?',
        options: ['.card', 'div', '#main', 'div.card'],
        correct: 2,
      },
      {
        id: 'diag-css-2',
        question: 'Что делает box-sizing: border-box?',
        options: [
          'Убирает отступы',
          'Включает padding и border в заданную ширину элемента',
          'Задаёт рамку',
          'Меняет модель отображения',
        ],
        correct: 1,
      },
      {
        id: 'diag-css-3',
        question: 'Какое свойство выравнивает элементы по главной оси во Flexbox?',
        options: ['align-items', 'justify-content', 'flex-wrap', 'place-self'],
        correct: 1,
      },
    ],
  },
  {
    tech: 'javascript',
    title: 'JavaScript',
    description: 'Типы, функции, массивы, асинхронность.',
    questions: [
      {
        id: 'diag-js-1',
        question: 'Что возвращает [1, 2, 3].map((n) => n * 2)?',
        options: ['[1, 2, 3]', '[2, 4, 6]', '6', 'undefined'],
        correct: 1,
      },
      {
        id: 'diag-js-2',
        question: 'Что делает оператор ?? ?',
        options: [
          'Сравнивает по типам',
          'Возвращает правый операнд, если левый null или undefined',
          'Возвращает правый операнд, если левый ложный',
          'Приводит к строке',
        ],
        correct: 1,
      },
      {
        id: 'diag-js-3',
        question: 'Как правильно дождаться результата асинхронной функции fetchData()?',
        options: [
          'const data = fetchData()',
          'const data = await fetchData()',
          'await const data = fetchData()',
          'fetchData().then',
        ],
        correct: 1,
      },
    ],
  },
]
