import axios from 'axios'

const API_KEY = import.meta.env.VITE_SPOONACULAR_KEY
const BASE_URL = 'https://api.spoonacular.com'
console.log('API KEY:', API_KEY)

export const searchRecipes = async (query, intolerances = []) => {
  const response = await axios.get(`${BASE_URL}/recipes/complexSearch`, {
    params: {
      query: query,
      diet: 'vegetarian',
      apiKey: API_KEY,
      number: 12,
      addRecipeInformation: true,
      ...(intolerances.length > 0 && { intolerances: intolerances.join(',') }),
    }
  })
  return response.data.results
}

export const getRecipeById = async (id) => {
  const response = await axios.get(`${BASE_URL}/recipes/${id}/information`, {
    params: { apiKey: API_KEY }
  })
  if (!response.data?.id || response.data.status === 'failure') {
    throw new Error('Recipe not found')
  }
  return response.data
}