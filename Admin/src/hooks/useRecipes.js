import { useState, useEffect } from 'react'
import { getAllRecipesApi, getRecipeByIdApi } from '../api/recipesApi'
import toast from 'react-hot-toast'

export const useRecipes = (page = 1, limit = 20) => {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 20,
        hasNextPage: false,
        hasPrevPage: false
    })

    const fetchRecipes = async (pageNum = page) => {
        try {
            setLoading(true)
            setError(null)
            const response = await getAllRecipesApi(pageNum, limit)

            if (response.data && response.pagination) {
                setRecipes(response.data)
                setPagination(response.pagination)
            } else {
                // Fallback for old API format
                setRecipes(Array.isArray(response) ? response : [])
                setPagination({
                    currentPage: 1,
                    totalPages: 1,
                    totalItems: Array.isArray(response) ? response.length : 0,
                    itemsPerPage: limit,
                    hasNextPage: false,
                    hasPrevPage: false
                })
            }
        } catch (error) {
            console.error('Error fetching recipes:', error)
            setError(error.message)
            toast.error('Failed to load recipes')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchRecipes(page)
    }, [page, limit])

    const goToPage = (newPage) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            fetchRecipes(newPage)
        }
    }

    return {
        recipes,
        loading,
        error,
        pagination,
        refetch: fetchRecipes,
        goToPage
    }
}

export const useRecipeDetails = () => {
    const [selectedRecipe, setSelectedRecipe] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchRecipeDetails = async (recipeId) => {
        try {
            setLoading(true)
            setError(null)
            const response = await getRecipeByIdApi(recipeId)
            setSelectedRecipe(response.data || response)
            return response.data || response
        } catch (error) {
            console.error('Error fetching recipe details:', error)
            setError(error.message)
            toast.error('Failed to load recipe details')
            throw error
        } finally {
            setLoading(false)
        }
    }

    const clearSelectedRecipe = () => {
        setSelectedRecipe(null)
        setError(null)
    }

    return {
        selectedRecipe,
        loading,
        error,
        fetchRecipeDetails,
        clearSelectedRecipe
    }
}
