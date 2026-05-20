import { useRecipes } from '../context/RecipeContext'
import { SearchBar } from '../components/SearchBar'
import { RecipeCard } from '../components/RecipeCards'
import styles from './Homepage.module.css'

function HomePage() {
  const { recipes, loading, hasSearched, searchError } = useRecipes()

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.title}>🥦 Ricette Vegetariane</h1>
        <p className={styles.subtitle}>Scopri piatti sani, gustosi e 100% vegetali</p>
        <SearchBar />
      </div>
      {loading && (
        <div className={styles.centered}>
          <div className={styles.spinner} />
          <p className={styles.loadingText}>Ricerca in corso...</p>
        </div>
      )}
      {!loading && searchError && (
        <div className={styles.centered}>
          <p className={styles.emptyText}>Errore di rete o limite API raggiunto. Riprova più tardi.</p>
        </div>
      )}
      {!loading && !searchError && hasSearched && recipes.length === 0 && (
        <div className={styles.centered}>
          <p className={styles.emptyText}>Nessuna ricetta trovata.</p>
        </div>
      )}
      {!loading && (
        <div className={styles.cardsContainer}>
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  )
}

export default HomePage
