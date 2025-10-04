import { useState, useCallback } from 'react'
import { createRecipeApi } from '../api/recipesApi'
import useAuth from '../hooks/useAuth'

export default function useCreateRecipe() {
  const { token } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const submit = useCallback(async ({ values, images }) => {
    setLoading(true)
    setError(null)
    setSuccess(null)
    try {
      const payload = {
        title: values.title,
        image: values.image,
        time: values.time,
        calories: Number(values.calories),
        difficulty: values.difficulty,
        filters: values.filters,
        ingredients: values.ingredients,
        recipeSteps: values.recipeSteps,
        nutrients: {
          calories: Number(values.nutrients.calories),
          proteins: Number(values.nutrients.proteins),
          fats: Number(values.nutrients.fats),
          carbohydrates: Number(values.nutrients.carbohydrates),
        },
      }
      const res = await createRecipeApi({ token, data: payload, images })
      setSuccess(res)
      return res
    } catch (e) {
      setError(e?.response?.data?.message || e.message)
      throw e
    } finally {
      setLoading(false)
    }
  }, [token])

  return { submit, loading, error, success }
}


