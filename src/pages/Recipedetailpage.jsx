import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getRecipeById } from '../services/api'
import styles from './RecipeDetailPage.module.css'

function RecipeDetailPage() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    getRecipeById(id)
      .then(data => setRecipe(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className={styles.centered}>
      <div className={styles.spinner} />
      <p className={styles.loadingText}>Caricamento ricetta...</p>
    </div>
  )

  if (error || !recipe) return (
    <div className={styles.centered}>
      <span className={styles.errorIcon}>🥦</span>
      <h2 className={styles.errorTitle}>Ricetta non presente</h2>
      <p className={styles.errorMessage}>Non abbiamo trovato questa ricetta.</p>
      <Link to="/" className={styles.backLink}>Torna alla homepage</Link>
    </div>
  )

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{recipe.title}</h1>
      <img className={styles.image} src={recipe.image} alt={recipe.title} />
      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <span className={styles.metaLabel}>Tempo:</span>
          {recipe.readyInMinutes} minuti
        </span>
        <span className={styles.metaItem}>
          <span className={styles.metaLabel}>Porzioni:</span>
          {recipe.servings}
        </span>
      </div>
      <h2 className={styles.instructionsTitle}>Istruzioni</h2>
      {recipe.instructions
        ? <div className={styles.instructions} dangerouslySetInnerHTML={{ __html: recipe.instructions }} />
        : <p className={styles.noInstructions}>Istruzioni non disponibili per questa ricetta.</p>
      }
    </div>
  )
}

export default RecipeDetailPage
