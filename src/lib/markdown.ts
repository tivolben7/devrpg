export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|\s)\*([^*]+)\*/g, '$1<em>$2</em>')
}

/**
 * Минимальный безопасный markdown-рендер для учебных текстов.
 * HTML экранируется, поддерживаются абзацы, списки, **жирный**, *курсив* и `код`.
 */
export function renderRichText(source: string): string {
  const escaped = escapeHtml(source)
  const blocks = escaped.split(/\n{2,}/)
  return blocks
    .map((block) => {
      const lines = block.split('\n').filter((line) => line.trim().length > 0)
      if (lines.length === 0) return ''
      if (lines.every((line) => line.trim().startsWith('- '))) {
        const items = lines
          .map((line) => `<li>${renderInline(line.trim().slice(2))}</li>`)
          .join('')
        return `<ul>${items}</ul>`
      }
      if (lines.every((line) => /^\d+\.\s/.test(line.trim()))) {
        const items = lines
          .map((line) => `<li>${renderInline(line.trim().replace(/^\d+\.\s/, ''))}</li>`)
          .join('')
        return `<ol>${items}</ol>`
      }
      return `<p>${lines.map(renderInline).join('<br />')}</p>`
    })
    .join('')
}
