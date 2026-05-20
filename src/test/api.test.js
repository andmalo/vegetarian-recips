import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import { getRecipeById } from '../services/api'

vi.mock('axios')

describe('getRecipeById', () => {
  beforeEach(() => vi.clearAllMocks())

  it('restituisce i dati se la ricetta esiste', async () => {
    axios.get.mockResolvedValue({ data: { id: 1, title: 'Pasta al pesto' } })

    const result = await getRecipeById(1)

    expect(result.title).toBe('Pasta al pesto')
  })

  it('lancia errore se status è failure', async () => {
    axios.get.mockResolvedValue({ data: { status: 'failure', message: 'not found' } })

    await expect(getRecipeById(999)).rejects.toThrow('Recipe not found')
  })

  it('lancia errore se la risposta non ha id', async () => {
    axios.get.mockResolvedValue({ data: {} })

    await expect(getRecipeById(999)).rejects.toThrow('Recipe not found')
  })

  it('lancia errore in caso di errore di rete', async () => {
    axios.get.mockRejectedValue(new Error('Network Error'))

    await expect(getRecipeById(1)).rejects.toThrow('Network Error')
  })
})
