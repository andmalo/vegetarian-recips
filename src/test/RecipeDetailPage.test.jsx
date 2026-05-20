import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import RecipeDetailPage from '../pages/Recipedetailpage'
import * as api from '../services/api'

const renderPage = (id = '1') =>
  render(
    <MemoryRouter initialEntries={[`/recipe/${id}`]}>
      <Routes>
        <Route path="/recipe/:id" element={<RecipeDetailPage />} />
      </Routes>
    </MemoryRouter>
  )

describe('RecipeDetailPage', () => {
  it('mostra lo spinner durante il caricamento', () => {
    vi.spyOn(api, 'getRecipeById').mockReturnValue(new Promise(() => {}))

    renderPage()

    expect(screen.getByText(/caricamento ricetta/i)).toBeInTheDocument()
  })

  it('mostra la ricetta quando i dati arrivano', async () => {
    vi.spyOn(api, 'getRecipeById').mockResolvedValue({
      id: 1,
      title: 'Pasta al pesto',
      image: 'img.jpg',
      readyInMinutes: 20,
      servings: 2,
      instructions: '<p>Cuoci la pasta.</p>',
    })

    renderPage()

    await waitFor(() => expect(screen.getByText('Pasta al pesto')).toBeInTheDocument())
  })

  it('mostra "Ricetta non presente" in caso di errore', async () => {
    vi.spyOn(api, 'getRecipeById').mockRejectedValue(new Error('not found'))

    renderPage('999')

    await waitFor(() => expect(screen.getByText(/ricetta non presente/i)).toBeInTheDocument())
  })

  it('mostra fallback se instructions è null', async () => {
    vi.spyOn(api, 'getRecipeById').mockResolvedValue({
      id: 1,
      title: 'Zuppa',
      image: 'img.jpg',
      readyInMinutes: 10,
      servings: 1,
      instructions: null,
    })

    renderPage()

    await waitFor(() =>
      expect(screen.getByText(/istruzioni non disponibili/i)).toBeInTheDocument()
    )
  })
})
