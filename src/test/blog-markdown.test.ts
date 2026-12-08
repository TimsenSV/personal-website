import { describe, expect, it } from 'vitest'
import { renderBlogMarkdown } from '../lib/blogMarkdown'

describe('blog Markdown', () => {
  it('keeps heading labels readable and gives repeated sections distinct link targets', () => {
    const { html, points } = renderBlogMarkdown('## Café **notes**\n\n### Café notes\n\n### Café notes 2')
    expect(points).toEqual([
      { id: 'read-cafe-notes', label: 'Café notes', level: 2 },
      { id: 'read-cafe-notes-2', label: 'Café notes', level: 3 },
      { id: 'read-cafe-notes-2-2', label: 'Café notes 2', level: 3 },
    ])
    const article = document.createElement('article')
    article.innerHTML = html
    expect([...article.querySelectorAll('h2, h3')].map(heading => heading.id)).toEqual(points.map(point => point.id))
  })

  it('renders a note with formatted content and preserves neighboring and nested quotes', () => {
    const source = [
      '> [!NOTE]', '> **Quick note on scope**', '>', '> Body with a [link](/blog/).', '>',
      '> > A quote inside the note.', '', 'Outside the note.', '', '> A regular quote.',
    ].join('\n')
    const article = document.createElement('article')
    article.innerHTML = renderBlogMarkdown(source).html

    const note = article.querySelector('aside[role="note"]')
    expect(note?.querySelector('strong')).toHaveTextContent('Quick note on scope')
    expect(note?.querySelector('a')).toHaveAttribute('href', '/blog/')
    expect(note?.querySelector('blockquote')).toHaveTextContent('A quote inside the note.')
    expect(note?.nextElementSibling).toHaveTextContent('Outside the note.')
    expect(article.querySelector(':scope > blockquote')).toHaveTextContent('A regular quote.')
    expect(article).not.toHaveTextContent('[!NOTE]')
  })

  it('handles a separate marker paragraph and leaves example code literal', () => {
    const article = document.createElement('article')
    article.innerHTML = renderBlogMarkdown('> [!NOTE]\n>\n> - One item\n\n```md\n> [!NOTE]\n```').html
    const note = article.querySelector('[role="note"]')
    expect(note?.firstElementChild?.tagName).toBe('UL')
    expect(note?.querySelector('li')).toHaveTextContent('One item')
    expect(article.querySelector('pre code')).toHaveTextContent('> [!NOTE]')
  })

  it('renders Markdown quotes and treats raw HTML and unsafe links as text', () => {
    const { html } = renderBlogMarkdown('> A quote\n\n<script>alert(1)</script>\n\n[unsafe](javascript:alert%281%29)')
    const article = document.createElement('article')
    article.innerHTML = html
    expect(article.querySelector('blockquote')).toHaveTextContent('A quote')
    expect(article.querySelector('script, a')).toBeNull()
  })
})
