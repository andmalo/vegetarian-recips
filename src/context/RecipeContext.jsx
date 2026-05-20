import { createContext, useContext, useState } from 'react'
import { searchRecipes } from '../services/api'

export const RecipeContext = createContext()

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [searchError, setSearchError] = useState(false)
  const [intolerances, setIntolerances] = useState([])

  const toggleIntolerance = (value) => {
    setIntolerances(prev =>
      prev.includes(value) ? prev.filter(i => i !== value) : [...prev, value]
    )
  }

  const handleSearch = async (query) => {
    setLoading(true)
    setHasSearched(true)
    setSearchError(false)
    try {
      const results = await searchRecipes(query, intolerances)
      setRecipes(results)
    } catch {
      setRecipes([])
      setSearchError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <RecipeContext.Provider value={{ recipes, loading, hasSearched, searchError, handleSearch, intolerances, toggleIntolerance }}>
      {children}
    </RecipeContext.Provider>
  )
}

export function useRecipes() {
  return useContext(RecipeContext)
}