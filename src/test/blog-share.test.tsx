import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BlogShareButton } from '../components/BlogShareButton'

describe('sharing a blog post', () => {
  it('copies the public article URL when activated by keyboard', async () => {
    const user = userEvent.setup()
    render(<BlogShareButton slug="what-is-a-button-and-does-it-matter"/>)
    await user.tab()
    await user.keyboard('{Enter}')
    expect(await navigator.clipboard.readText()).toBe('https://timsen.me/blog/?post=what-is-a-button-and-does-it-matter')
    expect(screen.getByRole('button', { name: 'Copied!' })).toHaveFocus()
  })

  it('offers the selected link for manual copying when clipboard access fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Clipboard unavailable'))
    render(<BlogShareButton slug="youre-too-late"/>)
    await user.click(screen.getByRole('button', { name: 'Share link' }))
    const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Copy this link manually' })
    expect(input).toHaveValue('https://timsen.me/blog/?post=youre-too-late')
    expect(input).toHaveFocus()
    expect(input.selectionStart).toBe(0)
    expect(input.selectionEnd).toBe(input.value.length)
  })
})
