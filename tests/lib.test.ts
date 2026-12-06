import { describe, expect, it } from 'vitest'
import { renderRichText } from '@/lib/markdown'
import { buildSandboxDocument } from '@/lib/sandbox'
import { highlightLines, highlightVueSfc } from '@/lib/highlight'

describe('markdown', () => {
  it('СЌРєСЂР°РЅРёСЂСѓРµС‚ РїРѕР»СЊР·РѕРІР°С‚РµР»СЊСЃРєРёР№ HTML', () => {
    const html = renderRichText('РћРїР°СЃРЅРѕ <script>alert(1)</script>')
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })

  it('РїРѕРґРґРµСЂР¶РёРІР°РµС‚ Р¶РёСЂРЅС‹Р№ С‚РµРєСЃС‚, РєРѕРґ Рё СЃРїРёСЃРєРё', () => {
    expect(renderRichText('**РІР°Р¶РЅРѕ**')).toContain('<strong>РІР°Р¶РЅРѕ</strong>')
    expect(renderRichText('`ref`')).toContain('<code>ref</code>')
    const list = renderRichText('- РѕРґРёРЅ\n- РґРІР°')
    expect(list).toContain('<ul>')
    expect(list.match(/<li>/g)).toHaveLength(2)
  })
})

describe('sandbox document', () => {  it('СЃРѕР±РёСЂР°РµС‚ РёР·РѕР»РёСЂРѕРІР°РЅРЅС‹Р№ РґРѕРєСѓРјРµРЅС‚ СЃ CSP Рё harness', () => {
    const doc = buildSandboxDocument({
      html: '<main id="root"></main>',
      css: 'main { color: red; }',
      js: 'console.log("hi")',
      tech: 'html',
      tests: [
        { id: 't1', description: 'Р•СЃС‚СЊ main', check: { type: 'exists', selector: 'main', description: 'main' } },
      ],
    })
    expect(doc).toContain('Content-Security-Policy')
    expect(doc).toContain('connect-src \'none\'')
    expect(doc).toContain('<main id="root"></main>')
    expect(doc).toContain('dra-sandbox-result')
    expect(doc).toContain('"t1"')
  })

  it('РЅРµ РїРѕР·РІРѕР»СЏРµС‚ Р·Р°РєСЂС‹С‚СЊ style РїРѕР»СЊР·РѕРІР°С‚РµР»СЊСЃРєРёРј РєРѕРґРѕРј', () => {
    const doc = buildSandboxDocument({
      html: '<p>x</p>',
      css: 'p { color: red; } </style><script>evil()</script>',
      js: '',
      tech: 'html',
    })
    expect(doc).not.toContain('</style><script>evil()')
  })
})

describe('highlight', () => {
  it('делит код на строки и сохраняет незакрытые токены', () => {
    const lines = highlightLines('/* многострочный\nкомментарий */\nconst a = 1', 'javascript')
    expect(lines).toHaveLength(3)
    expect(lines[0].number).toBe(1)
    expect(lines[0].html).toContain('hljs-comment')
    expect(lines[1].html).toContain('hljs-comment')
    expect(lines[1].html).toContain('</span>')
    expect(lines[2].html).toContain('hljs-keyword')
  })

  it('подсвечивает секции Vue SFC разными языками', () => {
    const blocks = highlightVueSfc('<template><div class="x" /></template>\n<script setup>\nconst a = 1\n</script>\n<style>\n.x { color: red; }\n</style>')
    expect(blocks.map((block) => block.label)).toEqual(['template', 'script', 'style'])
    expect(blocks[2].language).toBe('css')
  })
})
