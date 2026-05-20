import { useState } from 'react'
import { useRecipes } from '../context/RecipeContext'
import styles from './SearchBar.module.css'

const ALLERGENS = [
  { label: 'Glutine', value: 'gluten' },
  { label: 'Lattosio', value: 'dairy' },
  { label: 'Uova', value: 'egg' },
  { label: 'Arachidi', value: 'peanut' },
  { label: 'Frutta a guscio', value: 'tree nut' },
  { label: 'Soia', value: 'soy' },
  { label: 'Sesamo', value: 'sesame' },
]

export function SearchBar() {
  const [input, setInput] = useState('')
  const { handleSearch, intolerances, toggleIntolerance } = useRecipes()

  const search = () => {
    if (!input.trim()) return
    handleSearch(input.trim())
  }

  return (
    <div className={styles.wrapper}>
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
      <div className={styles.filters}>
        <span className={styles.filtersLabel}>Senza:</span>
        {ALLERGENS.map(({ label, value }) => (
          <button
            key={value}
            className={`${styles.chip} ${intolerances.includes(value) ? styles.chipActive : ''}`}
            onClick={() => toggleIntolerance(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
