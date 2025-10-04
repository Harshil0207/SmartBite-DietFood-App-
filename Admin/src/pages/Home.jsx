import React from 'react'
import Card from '../components/Card'
import { useDashboard } from '../hooks/useDashboard'
import {
    Users,
    UtensilsCrossed,
    Clock,
    TrendingUp,
    ChefHat,
    Star,
    Heart,
    Calendar,
    Eye
} from 'lucide-react'

function Home() {
    const { stats, loading, error } = useDashboard()

    const StatCard = ({ title, value, icon: Icon, color, trend }) => (
        <Card className="animate-slideIn hover:scale-105 transition-transform duration-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-slate-800">{loadingx ? '...' : value}</p>
                    {trend && (
                        <p className={`text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'} flex items-center mt-1`}>
                            <TrendingUp className="w-4 h-4 mr-1" />
                            {trend > 0 ? '+' : ''}{trend}% from last month
                        </p>
                    )}
                </div>
                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon className="h-8 w-8 text-white" />
                </div>
            </div>
        </Card>
    )

    const RecipeCard = ({ recipe, type }) => (
        <Card className="animate-slideIn hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <h4 className="font-semibold text-slate-800 mb-1">{recipe.title}</h4>
                    <p className="text-sm text-slate-600 mb-2">{recipe.category}</p>
                    {type === 'recent' ? (
                        <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 mr-1" />
                            <span className="text-sm text-slate-600">{recipe.rating}</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center">
                                <Eye className="w-4 h-4 text-blue-500 mr-1" />
                                <span className="text-sm text-slate-600">{recipe.views}</span>
                            </div>
                            <div className="flex items-center">
                                <Heart className="w-4 h-4 text-red-500 mr-1" />
                                <span className="text-sm text-slate-600">{recipe.likes}</span>
                            </div>
                        </div>
                    )}
                </div>
                <ChefHat className="h-6 w-6 text-slate-400" />
            </div>
        </Card>
    )

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-slideIn">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                        Dashboard
                    </h1>
                    <p className="text-slate-600">Welcome back! Here's what's happening with your recipes.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Recipes"
                        value={stats.totalRecipes}
                        icon={UtensilsCrossed}
                        color="bg-gradient-to-r from-blue-500 to-blue-600"
                        trend={12}
                    />

                    <StatCard
                        title="Categories"
                        value={stats.totalCategories}
                        icon={ChefHat}
                        color="bg-gradient-to-r from-purple-500 to-purple-600"
                        trend={3}
                    />

                </div>

                {/* Recent Activity */}
                <div className="w-full">
                    {/* Recent Recipes */}
                    <Card className="animate-slideIn">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                                <Clock className="h-6 w-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-semibold text-slate-800">Recent Recipes</h2>
                        </div>
                        <div className="space-y-4">
                            {stats.recentRecipes.map((recipe, index) => (
                                <RecipeCard key={recipe.id} recipe={recipe} type="recent" />
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card className="mt-8 animate-slideIn">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-lg">
                            <Star className="h-6 w-6 text-white" />
                        </div>
                        <h2 className="text-2xl font-semibold text-slate-800">Quick Actions</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all duration-200 text-left group">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500 rounded-lg group-hover:scale-110 transition-transform">
                                    <UtensilsCrossed className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-800">Add Recipe</h3>
                                    <p className="text-sm text-slate-600">Create a new recipe</p>
                                </div>
                            </div>
                        </button>
                        <button className="p-4 bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-200 text-left group">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-500 rounded-lg group-hover:scale-110 transition-transform">
                                    <Users className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-800">View Customers</h3>
                                    <p className="text-sm text-slate-600">Manage customer data</p>
                                </div>
                            </div>
                        </button>
                        <button className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all duration-200 text-left group">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-500 rounded-lg group-hover:scale-110 transition-transform">
                                    <TrendingUp className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-800">Analytics</h3>
                                    <p className="text-sm text-slate-600">View performance metrics</p>
                                </div>
                            </div>
                        </button>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default Home