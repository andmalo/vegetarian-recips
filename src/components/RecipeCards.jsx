import { Link } from 'react-router-dom'
import styles from './RecipeCards.module.css'

export function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipe/${recipe.id}`} className={styles.card}>
      <img src={recipe.image} alt={recipe.title} />
      <div className={styles.body}>
        <h2 className={styles.cardTitle}>{recipe.title}</h2>
        <div className={styles.footer}>
          {recipe.readyInMinutes && (
            <span className={styles.badge}>⏱ {recipe.readyInMinutes} min</span>
          )}
          {recipe.servings && (
            <span className={styles.badge}>🍽 {recipe.servings} porz.</span>
          )}
        </div>
      </div>
    </Link>
  )
}
