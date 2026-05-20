import { useState } from 'react'
import { useRecipes } from '../context/RecipeContext'
import styles from './SearchBar.module.css'

export function SearchBar() {
  const [input, setInput] = useState('')
  const { handleSearch } = useRecipes()

  const search = () => {
    if (!input.trim()) return
    handleSearch(input.trim())
  }

  return (
    <div className={styles.bar}>
      <input
        className={styles.input}
        type="text"
        placeholder="Cerca una ricetta..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && search()}
      />
      <button className={styles.button} onClick={search}>
        Cerca
      </button>
    </div>
  )
}
