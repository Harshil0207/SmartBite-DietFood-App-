import { useState, useEffect } from 'react'
import { getAllRecipesApi } from '../api/recipesApi'
import axios from '../api/axios'
import toast from 'react-hot-toast'

export const useDashboard = () => {
    const [stats, setStats] = useState({
        totalRecipes: 0,
        totalCustomers: 0,
        totalCategories: 0,
        totalOrders: 0,
        recentRecipes: [],
        popularRecipes: []
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchDashboardStats = async () => {
        try {
            setLoading(true)
            setError(null)

            // Fetch recipes count
            const recipesResponse = await getAllRecipesApi()
            const recipesData = recipesResponse.data || recipesResponse
            const totalRecipes = recipesData.total || recipesData.length || 0

            // Fetch users count
            let totalCustomers = 0
            try {
                const usersResponse = await axios.get('/auth/users')
                totalCustomers = usersResponse.data.totalUsers || 0
            } catch (userError) {
                console.warn('Could not fetch users:', userError)
                totalCustomers = 0
            }

            // Get unique categories from recipes
            const recipes = recipesData.recipes || recipesData
            const categories = [...new Set(recipes.flatMap(recipe => recipe.filters || []))]

            // Mock recent and popular recipes (you can replace with real API calls)
            const recentRecipes = recipes.slice(0, 3).map(recipe => ({
                id: recipe._id,
                title: recipe.title,
                category: recipe.filters?.[0] || 'General',
                rating: 4.5 + Math.random() * 0.5 // Mock rating
            }))

            const popularRecipes = recipes.slice(0, 3).map(recipe => ({
                id: recipe._id,
                title: recipe.title,
                views: Math.floor(Math.random() * 1000) + 500,
                likes: Math.floor(Math.random() * 100) + 20
            }))

            setStats({
                totalRecipes,
                totalCustomers,
                totalCategories: categories.length,
                totalOrders: Math.floor(Math.random() * 5000) + 1000, // Mock data
                recentRecipes,
                popularRecipes
            })

        } catch (error) {
            console.error('Error fetching dashboard stats:', error)
            setError(error.message)
            toast.error('Failed to load dashboard data')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDashboardStats()
    }, [])

    return {
        stats,
        loading,
        error,
        refetch: fetchDashboardStats
    }
}
