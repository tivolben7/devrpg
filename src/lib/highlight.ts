import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import cssLang from 'highlight.js/lib/languages/css'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
import markdown from 'highlight.js/lib/languages/markdown'

hljs.registerLanguage('xml', xml)
hljs.registerLanguage('css', cssLang)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('vue', xml)
hljs.registerLanguage('tailwind', xml)

const ALIASES: Record<string, string> = {
  html: 'html',
  xml: 'xml',
  css: 'css',
  js: 'javascript',
  javascript: 'javascript',
  ts: 'typescript',
  typescript: 'typescript',
  json: 'json',
  bash: 'bash',
  shell: 'bash',
  sh: 'bash',
  md: 'markdown',
  markdown: 'markdown',
  vue: 'vue',
  tailwind: 'tailwind',
  sfc: 'vue',
}

const LANGUAGE_LABELS: Record<string, string> = {
  html: 'HTML',
  xml: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  json: 'JSON',
  bash: 'Terminal',
  shell: 'Terminal',
  md: 'Markdown',
  markdown: 'Markdown',
  vue: 'Vue SFC',
  tailwind: 'HTML + Tailwind',
  plain: 'Текст',
}

export function languageLabel(language: string): string {
  return LANGUAGE_LABELS[language.toLowerCase()] ?? language.toUpperCase()
}

export function normalizeLanguage(language: string): string {
  const key = language.toLowerCase()
  return ALIASES[key] ?? key
}

const cache = new Map<string, string>()

function highlightRaw(code: string, language: string): string {
  const cacheKey = `${language}\u0000${code}`
  const cached = cache.get(cacheKey)
  if (cached !== undefined) return cached
  const normalized = normalizeLanguage(language)
  let result: string
  if (normalized === 'vue' && /<\/?(template|script|style)[\s>]/.test(code)) {
    result = highlightVueSfc(code).map((block) => block.html).join('\n')
  } else if (hljs.getLanguage(normalized)) {
    result = hljs.highlight(code, { language: normalized, ignoreIllegals: true }).value
  } else {
    result = escapeHtml(code)
  }
  if (cache.size > 600) cache.clear()
  cache.set(cacheKey, result)
  return result
}

export interface HighlightedLine {
  number: number
  html: string
}

/**
 * Подсвечивает код и делит его на строки, сохраняя незакрытые теги между строками.
 * Так многострочные строки и комментарии остаются корректно раскрашенными.
 */
export function highlightLines(code: string, language: string): HighlightedLine[] {
  const highlighted = highlightRaw(code, language)
  const rawLines = highlighted.split('\n')
  const stack: string[] = []
  const result: HighlightedLine[] = []

  const tagRe = /<span\b[^>]*>|<\/span>/g

  rawLines.forEach((line, index) => {
    const openPrefix = stack.map((tag) => tag).join('')
    const tagsInLine: string[] = []
    let match: RegExpExecArray | null
    tagRe.lastIndex = 0
    while ((match = tagRe.exec(line)) !== null) {
      if (match[0].startsWith('</')) {
        if (tagsInLine.length > 0) tagsInLine.pop()
        else stack.pop()
      } else {
        tagsInLine.push(match[0])
      }
    }
    const closers = tagsInLine
      .slice()
      .reverse()
      .map(() => '</span>')
      .join('')
    result.push({
      number: index + 1,
      html: `${openPrefix}${line}${closers}` || '&nbsp;',
    })
    stack.push(...tagsInLine)
  })

  return result
}

export interface VueBlock {
  language: string
  label: string
  html: string
}

/** Разбирает Vue SFC на template/script/style и подсвечивает каждый блок своим языком. */
export function highlightVueSfc(code: string): VueBlock[] {
  const blocks: VueBlock[] = []
  const blockRe = /<(template|script|style)\b([^>]*)>([\s\S]*?)<\/\1>/g
  let match: RegExpExecArray | null
  let lastIndex = 0
  while ((match = blockRe.exec(code)) !== null) {
    if (match.index > lastIndex) {
      const between = code.slice(lastIndex, match.index).trim()
      if (between) {
        blocks.push({ language: 'vue', label: 'SFC', html: hljs.highlight(between, { language: 'xml', ignoreIllegals: true }).value })
      }
    }
    const tag = match[1]
    const attrs = match[2]
    const inner = match[3]
    if (tag === 'template') {
      const open = `<template${attrs}>`
      const close = '</template>'
      blocks.push({
        language: 'html',
        label: 'template',
        html:
          hljs.highlight(open, { language: 'xml', ignoreIllegals: true }).value +
          hljs.highlight(inner, { language: 'xml', ignoreIllegals: true }).value +
          hljs.highlight(close, { language: 'xml', ignoreIllegals: true }).value,
      })
    } else if (tag === 'script') {
      const isTs = /lang\s*=\s*["']ts["']/.test(attrs)
      const open = `<script${attrs}>`
      const close = '</script>'
      blocks.push({
        language: isTs ? 'typescript' : 'javascript',
        label: isTs ? 'script · TypeScript' : 'script',
        html:
          hljs.highlight(open, { language: 'xml', ignoreIllegals: true }).value +
          hljs.highlight(inner, { language: isTs ? 'typescript' : 'javascript', ignoreIllegals: true }).value +
          hljs.highlight(close, { language: 'xml', ignoreIllegals: true }).value,
      })
    } else {
      const open = `<style${attrs}>`
      const close = '</style>'
      blocks.push({
        language: 'css',
        label: 'style',
        html:
          hljs.highlight(open, { language: 'xml', ignoreIllegals: true }).value +
          hljs.highlight(inner, { language: 'css', ignoreIllegals: true }).value +
          hljs.highlight(close, { language: 'xml', ignoreIllegals: true }).value,
      })
    }
    lastIndex = blockRe.lastIndex
  }
  if (!blocks.length) {
    blocks.push({ language: 'vue', label: 'Vue', html: hljs.highlight(code, { language: 'xml', ignoreIllegals: true }).value })
  } else if (lastIndex < code.length) {
    const rest = code.slice(lastIndex).trim()
    if (rest) blocks.push({ language: 'vue', label: 'SFC', html: hljs.highlight(rest, { language: 'xml', ignoreIllegals: true }).value })
  }
  return blocks
}

function escapeHtml(input: string): string {
  return input.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Подсветка однострочного фрагмента (например, инлайн-кода в тексте). */
export function highlightInline(code: string, language = 'javascript'): string {
  return highlightRaw(code, language)
}
