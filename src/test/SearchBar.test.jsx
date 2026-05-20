import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { SearchBar } from '../components/SearchBar'
import { RecipeContext } from '../context/RecipeContext'

const renderWithContext = (handleSearch) =>
  render(
    <RecipeContext.Provider value={{ handleSearch }}>
      <SearchBar />
    </RecipeContext.Provider>
  )

describe('SearchBar', () => {
  it('non chiama handleSearch con input vuoto', async () => {
    const handleSearch = vi.fn()
    renderWithContext(handleSearch)

    await userEvent.click(screen.getByRole('button', { name: /cerca/i }))

    expect(handleSearch).not.toHaveBeenCalled()
  })

  it('non chiama handleSearch con solo spazi', async () => {
    const handleSearch = vi.fn()
    renderWithContext(handleSearch)

    await userEvent.type(screen.getByPlaceholderText(/cerca una ricetta/i), '   ')
    await userEvent.click(screen.getByRole('button', { name: /cerca/i }))

    expect(handleSearch).not.toHaveBeenCalled()
  })

  it('chiama handleSearch con il testo inserito', async () => {
    const handleSearch = vi.fn()
    renderWithContext(handleSearch)

    await userEvent.type(screen.getByPlaceholderText(/cerca una ricetta/i), 'pasta')
    await userEvent.click(screen.getByRole('button', { name: /cerca/i }))

    expect(handleSearch).toHaveBeenCalledWith('pasta')
  })

  it('chiama handleSearch premendo Invio', async () => {
    const handleSearch = vi.fn()
    renderWithContext(handleSearch)

    await userEvent.type(screen.getByPlaceholderText(/cerca una ricetta/i), 'pizza{Enter}')

    expect(handleSearch).toHaveBeenCalledWith('pizza')
  })
})
