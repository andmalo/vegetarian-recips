import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/Homepage"
import RecipeDetailPage from "./pages/Recipedetailpage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/recipe/:id" element={<RecipeDetailPage />} />
    </Routes>
  )
}

export default App