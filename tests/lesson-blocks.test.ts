// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import TracePlayer from '@/components/lesson/TracePlayer.vue'
import InteractiveTask from '@/components/lesson/InteractiveTask.vue'

describe('TracePlayer', () => {
  it('показывает шаги и значения переменных', async () => {
    const wrapper = mount(TracePlayer, {
      props: {
        code: 'let sum = 0\nsum += 2',
        language: 'javascript',
        steps: [
          { title: 'Старт', lines: [1], variables: { sum: 0 }, note: 'Создали переменную.' },
          { title: 'Сложение', lines: [2], variables: { sum: 2 }, output: '2', note: 'Прибавили два.' },
        ],
      },
    })
    expect(wrapper.text()).toContain('Создали переменную')
    await wrapper.findAll('button').find((button) => button.text().includes('Выполнить шаг'))!.trigger('click')
    expect(wrapper.text()).toContain('Прибавили два')
    expect(wrapper.text()).toContain('sum')
    expect(wrapper.text()).toContain('2')
  })
})

describe('InteractiveTask', () => {
  it('проверяет верный вариант predict', async () => {
    const wrapper = mount(InteractiveTask, {
      props: {
        variant: 'predict',
        prompt: 'Что выведет код?',
        code: 'console.log(1 + 1)',
        language: 'javascript',
        options: ['1', '2', '11'],
        correct: 1,
        explanation: 'Сложение чисел даёт 2.',
      },
    })
    await wrapper.findAll('button').find((button) => button.text().includes('2'))!.trigger('click')
    await wrapper.findAll('button').find((button) => button.text().includes('Проверить'))!.trigger('click')
    expect(wrapper.text()).toContain('Верно')
    expect(wrapper.text()).toContain('Сложение чисел даёт 2')
  })

  it('находит ошибочную строку после проверки', async () => {
    const wrapper = mount(InteractiveTask, {
      props: {
        variant: 'find-bug',
        prompt: 'Где ошибка?',
        code: 'const a = 1\nconst b = a +\nconsole.log(b)',
        language: 'javascript',
        buggyLine: 2,
        explanation: 'Незаконченное выражение.',
      },
    })
    const lineButtons = wrapper.findAll('button').filter((button) => button.text().includes('const b'))
    await lineButtons[0].trigger('click')
    await wrapper.findAll('button').find((button) => button.text().includes('Проверить'))!.trigger('click')
    expect(wrapper.text()).toContain('Верно')
  })

  it('проверяет сопоставление понятий', async () => {
    const wrapper = mount(InteractiveTask, {
      props: {
        variant: 'match',
        prompt: 'Сопоставь.',
        pairs: [
          { left: 'ref', right: 'Реактивная ссылка на значение' },
          { left: 'computed', right: 'Вычисляемое значение' },
        ],
        explanation: 'ref хранит значение, computed вычисляет.',
      },
    })
    const selects = wrapper.findAll('select')
    await selects[0].setValue('Реактивная ссылка на значение')
    await selects[1].setValue('Вычисляемое значение')
    await wrapper.findAll('button').find((button) => button.text().includes('Проверить'))!.trigger('click')
    expect(wrapper.text()).toContain('Верно')
  })

  it('не раскрывает правильный вариант до проверки', () => {
    const wrapper = mount(InteractiveTask, {
      props: {
        variant: 'predict',
        prompt: 'Что выведет код?',
        options: ['1', '2', '3'],
        correct: 1,
        explanation: 'Верный ответ 2.',
      },
    })
    const hasCorrectMark = wrapper
      .findAll('button')
      .some((button) => button.classes().some((name) => name.includes('border-ok')))
    expect(hasCorrectMark).toBe(false)
    expect(wrapper.text()).not.toContain('Верно')
    expect(wrapper.text()).not.toContain('Верный ответ 2')
  })

  it('не помечает ошибочную строку до проверки', () => {
    const wrapper = mount(InteractiveTask, {
      props: {
        variant: 'find-bug',
        prompt: 'Где ошибка?',
        code: 'const a = 1\nconst b = a +\nconsole.log(b)',
        language: 'javascript',
        buggyLine: 2,
        explanation: 'Незаконченное выражение.',
      },
    })
    const hasBugMark = wrapper
      .findAll('button')
      .some((button) => button.classes().some((name) => name.includes('bg-ok')))
    expect(hasBugMark).toBe(false)
  })
})
