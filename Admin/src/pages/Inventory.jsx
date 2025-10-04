import React, { useMemo, useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Edit3, Trash2, Clock, Flame, Tag, X, Plus, Minus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
// bespoke food card used locally; not reusing base Card component
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import { useRecipes } from '../hooks/useRecipes'
import toast from 'react-hot-toast'
import { deleteRecipeApi, updateRecipeApi } from '../api/recipesApi'

function Inventory() {
    const [currentPage, setCurrentPage] = useState(1)
    const { recipes, loading, error, pagination, refetch, goToPage } = useRecipes(currentPage, 20)
    const [selected, setSelected] = useState(null)
    const [submitting, setSubmitting] = useState(false)
    const [newImageFile, setNewImageFile] = useState(null)
    const imageInputRef = useRef(null)
    const navigate = useNavigate()

    // Normalize selected data to match backend schema when opening the modal
    useEffect(() => {
        if (!selected) return
        setSelected(prev => {
            const next = { ...prev }
            // Ensure filters is array of strings
            next.filters = Array.isArray(prev?.filters) ? prev.filters : []
            // Ensure recipeSteps is array of strings
            next.recipeSteps = Array.isArray(prev?.recipeSteps) ? prev.recipeSteps.map(String) : []
            // Ensure ingredients is array of { name, quantity }
            const rawIngredients = Array.isArray(prev?.ingredients) ? prev.ingredients : []
            next.ingredients = rawIngredients.map((ing) => {
                if (typeof ing === 'string') return { name: ing, quantity: '' }
                const name = typeof ing?.name === 'string' ? ing.name : ''
                const quantity = typeof ing?.quantity === 'string' ? ing.quantity : ''
                return { name, quantity }
            })
            // Ensure nutrients has expected keys
            const n = prev?.nutrients || {}
            next.nutrients = {
                calories: Number.isFinite(Number(n.calories)) ? Number(n.calories) : '',
                proteins: Number.isFinite(Number(n.proteins)) ? Number(n.proteins) : '',
                fats: Number.isFinite(Number(n.fats)) ? Number(n.fats) : '',
                carbohydrates: Number.isFinite(Number(n.carbohydrates)) ? Number(n.carbohydrates) : '',
            }
            // Ensure top-level calories numeric/empty
            next.calories = prev?.calories === '' ? '' : (prev?.calories ?? '')
            return next
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [Boolean(selected)])

    const sortedRecipes = useMemo(() => {
        if (!Array.isArray(recipes)) return []
        return [...recipes].sort((a, b) => (a.title || '').localeCompare(b.title || ''))
    }, [recipes])

    // Fixed filter options (same as AddRecipe)
    const filterOptions = ['Lunch', 'Dinner', 'Snack', 'Low Fat']

    const allFilters = useMemo(() => {
        const set = new Set()
        for (const r of Array.isArray(recipes) ? recipes : []) {
            for (const f of Array.isArray(r?.filters) ? r.filters : []) set.add(String(f))
        }
        return Array.from(set).sort((a, b) => a.localeCompare(b))
    }, [recipes])

    const handleDelete = async (id) => {
        try {
            setSubmitting(true)
            await deleteRecipeApi(id)
            toast.success('Recipe deleted')
            setSelected(null)
            refetch()
            setCurrentPage(1) // Reset to first page after delete
        } catch (e) {
            toast.error('Delete failed')
        } finally {
            setSubmitting(false)
        }
    }


    const handleUpdate = async () => {
        if (!selected) return
        try {
            setSubmitting(true)
            const basePayload = {
                title: String(selected.title || ''),
                time: String(selected.time || ''),
                calories: selected.calories === '' ? '' : Number(selected.calories),
                difficulty: String(selected.difficulty || 'Easy'),
                filters: Array.isArray(selected.filters) ? selected.filters.filter(Boolean) : [],
                ingredients: Array.isArray(selected.ingredients)
                    ? selected.ingredients.map((ing) => ({ name: String(ing?.name || ''), quantity: String(ing?.quantity || '') }))
                    : [],
                recipeSteps: Array.isArray(selected.recipeSteps) ? selected.recipeSteps.map((s) => String(s || '')).filter(Boolean) : [],
                nutrients: {
                    calories: selected?.nutrients?.calories === '' ? '' : Number(selected?.nutrients?.calories ?? 0),
                    proteins: selected?.nutrients?.proteins === '' ? '' : Number(selected?.nutrients?.proteins ?? 0),
                    fats: selected?.nutrients?.fats === '' ? '' : Number(selected?.nutrients?.fats ?? 0),
                    carbohydrates: selected?.nutrients?.carbohydrates === '' ? '' : Number(selected?.nutrients?.carbohydrates ?? 0),
                },
            }

            if (newImageFile) {
                const form = new FormData()
                form.append('title', basePayload.title)
                form.append('time', basePayload.time)
                if (basePayload.calories !== '') form.append('calories', String(basePayload.calories))
                form.append('difficulty', basePayload.difficulty)
                form.append('filters', JSON.stringify(basePayload.filters))
                form.append('ingredients', JSON.stringify(basePayload.ingredients))
                form.append('recipeSteps', JSON.stringify(basePayload.recipeSteps))
                form.append('nutrients', JSON.stringify(basePayload.nutrients))
                form.append('image', newImageFile)
                await updateRecipeApi(selected._id || selected.id, form)
            } else {
                await updateRecipeApi(selected._id || selected.id, basePayload)
            }
            toast.success('Recipe updated')
            setSelected(null)
            setNewImageFile(null)
            refetch()
            setCurrentPage(1) // Reset to first page after update
        } catch (e) {
            toast.error('Update failed')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen relative bg-gradient-to-br from-slate-50 via-white to-slate-100 py-10 px-4">
            {/* background accents */}
            <div className="pointer-events-none absolute -z-10 inset-0 overflow-hidden">
                <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
                <div className="absolute bottom-0 -left-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
            </div>
            <div className="max-w-[90rem] mx-auto">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 bg-clip-text text-transparent">
                            Inventory
                        </h1>
                        <p className="text-slate-600 mt-1">Manage your recipe catalog</p>
                    </div>
                    <div>
                        <Button
                            text="Add Recipe"
                            onClick={() => navigate('/add-recipe')}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        />
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                        <p className="text-red-700 font-medium">{String(error)}</p>
                    </div>
                )}

                {/* Premium container */}
                <div className="rounded-[2rem] border border-slate-200/70 bg-white/70 supports-[backdrop-filter]:bg-white/60 backdrop-blur-md shadow-[0_10px_40px_-15px_rgba(0,0,0,0.25)] p-6 md:p-10 xl:p-14">
                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 md:gap-6 xl:gap-7">
                        {(loading ? Array.from({ length: 8 }) : sortedRecipes).map((recipe, idx) => (
                            <motion.div
                                key={recipe?._id || recipe?.id || idx}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: idx * 0.02 }}
                            >
                                {/* Custom Food Card */}
                                <div
                                    onClick={() => !loading && setSelected({ ...recipe })}
                                    className="group relative cursor-pointer rounded-3xl overflow-hidden border border-slate-100/80 bg-white/80 supports-[backdrop-filter]:bg-white/70 ring-1 ring-black/5 hover:ring-emerald-300/40 shadow-[0_18px_45px_-18px_rgba(0,0,0,0.35)] hover:shadow-[0_25px_55px_-20px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-1.5 will-change-transform"
                                >
                                    <div className="relative h-64 md:h-72 xl:h-80 w-full">
                                        {loading ? (
                                            <div className="h-full w-full animate-pulse bg-slate-200" />
                                        ) : (
                                            <img
                                                src={recipe?.image}
                                                alt={recipe?.title}
                                                className="h-full w-full object-cover transform group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                                                onError={(e) => {
                                                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='
                                                }}
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/20 to-black/70" />

                                        {/* Title at bottom, hides on hover */}
                                        <div className="absolute left-0 right-0 bottom-0 z-20 p-4 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2">
                                            <div className="inline-flex max-w-full items-center gap-2 rounded-xl bg-black/55 backdrop-blur-sm px-3 py-2 shadow-lg ring-1 ring-white/20">
                                                <h3 className="text-white text-base font-semibold tracking-tight truncate">
                                                    {loading ? (
                                                        <span className="inline-block h-5 w-40 bg-white/40 animate-pulse rounded" />
                                                    ) : (recipe?.title || 'Untitled')}
                                                </h3>
                                            </div>
                                        </div>

                                        {/* Details on hover */}
                                        {!loading && (
                                            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                                                <div className="flex items-center gap-4 text-sm text-slate-100">
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        <span>{recipe?.time || '—'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Flame className="w-4 h-4" />
                                                        <span>{recipe?.calories ? `${recipe.calories} cal` : '—'}</span>
                                                    </div>
                                                </div>
                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {(recipe?.filters || []).slice(0, 3).map((chip, i) => (
                                                        <span key={i} className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 text-white border border-white/30">
                                                            {chip}
                                                        </span>
                                                    ))}
                                                    {(recipe?.difficulty) && (
                                                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/30 text-white border border-emerald-300/40 flex items-center gap-1">
                                                            <Tag className="w-3.5 h-3.5" /> {recipe.difficulty}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mt-3 flex gap-2">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); setSelected(recipe) }}
                                                        className="px-3 py-2 rounded-lg bg-white/90 hover:bg-white shadow text-slate-800 text-xs font-medium"
                                                        title="Edit"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleDelete(recipe?._id || recipe?.id) }}
                                                        className="px-3 py-2 rounded-lg bg-red-500/90 hover:bg-red-600 text-white shadow text-xs font-medium"
                                                        title="Delete"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Pagination */}
                <div className="mt-8">
                    <Pagination
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        onPageChange={(page) => {
                            setCurrentPage(page)
                            goToPage(page)
                        }}
                        loading={loading}
                        totalItems={pagination.totalItems}
                        itemsPerPage={pagination.itemsPerPage}
                    />
                </div>
            </div>

            {/* Edit Slide-over */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="fixed inset-0 z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {/* Animated overlay */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-[2px]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => !submitting && setSelected(null)}
                        />

                        {/* Slide-over panel with enhanced glassmorphism and accent */}
                        <motion.div
                            className="absolute right-0 top-0 h-full w-full sm:w-[520px] bg-white/85 supports-[backdrop-filter]:bg-white/70 backdrop-blur-2xl shadow-2xl rounded-l-[2rem] border-l-4 border-emerald-400/80 overflow-hidden"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        >
                            {/* Animated accent blob */}
                            <motion.div
                                className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-blue-300 via-blue-200 to-emerald-100 opacity-40 rounded-full blur-3xl pointer-events-none z-0"
                                initial={{ scale: 0.8, opacity: 0.2 }}
                                animate={{ scale: 1, opacity: 0.4 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                            />

                            <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur rounded-l-[2rem]">
                                <h3 className="text-xl font-semibold text-slate-800 tracking-tight">Edit Recipe</h3>
                                <button className="p-2 rounded-lg hover:bg-slate-100 transition active:scale-95" onClick={() => !submitting && setSelected(null)}>
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="relative z-10 p-6 space-y-7 overflow-y-auto h-[calc(100%-148px)]">
                                {/* Example of floating label input */}
                                <div className="relative">
                                    <input
                                        value={selected?.title || ''}
                                        onChange={(e) => setSelected(prev => ({ ...prev, title: e.target.value }))}
                                        className="peer w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition placeholder-transparent"
                                        placeholder=" "
                                        id="edit-title"
                                    />
                                    <label
                                        htmlFor="edit-title"
                                        className="block text-sm font-medium text-slate-700 mb-2"
                                    >
                                        Title
                                    </label>
                                </div>

                                {/* Image URL with preview */}
                                <div>
                                    {/* <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
                                    <input
                                        value={selected?.image || ''}
                                        onChange={(e) => setSelected(prev => ({ ...prev, image: e.target.value }))}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                        placeholder="https://..."
                                    /> */}
                                    {selected?.image && (
                                        <div className="mt-3">
                                            <label className="block text-sm font-medium text-slate-700 mb-2">Image Preview</label>
                                            <div
                                                className="relative w-full h-48 rounded-xl overflow-hidden border border-slate-200 shadow-lg group cursor-pointer"
                                                onClick={() => imageInputRef.current?.click()}
                                                title="Click to upload a new image"
                                            >
                                                <img
                                                    src={selected.image}
                                                    alt="Recipe preview"
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    onError={(e) => {
                                                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1zbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                                {/* <div className="absolute bottom-2 right-2 text-xs bg-white/90 px-2 py-1 rounded shadow">Click to change</div> */}
                                            </div>
                                            <input
                                                ref={imageInputRef}
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (!file) return
                                                    setNewImageFile(file)
                                                    const previewUrl = URL.createObjectURL(file)
                                                    setSelected(prev => ({ ...prev, image: previewUrl }))
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                                        <input
                                            value={selected?.time || ''}
                                            onChange={(e) => setSelected(prev => ({ ...prev, time: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                            placeholder="30 mins"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Calories</label>
                                        <input
                                            type="number"
                                            value={selected?.calories === '' ? '' : (selected?.calories ?? '')}
                                            onChange={(e) => setSelected(prev => ({ ...prev, calories: e.target.value === '' ? '' : Number(e.target.value) }))}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                            placeholder="250"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Difficulty</label>
                                    <select
                                        value={selected?.difficulty || 'Easy'}
                                        onChange={(e) => setSelected(prev => ({ ...prev, difficulty: e.target.value }))}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                    >
                                        {['Easy', 'Medium', 'Hard'].map(d => (
                                            <option key={d} value={d}>{d}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filters (same as AddRecipe options) */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Filters</label>
                                    <div className="flex flex-wrap gap-2">
                                        {filterOptions.map((filter) => {
                                            const isActive = (selected?.filters || []).includes(filter)
                                            return (
                                                <button
                                                    key={filter}
                                                    type="button"
                                                    onClick={() => setSelected(prev => {
                                                        const current = prev?.filters || []
                                                        return isActive
                                                            ? { ...prev, filters: current.filter(f => f !== filter) }
                                                            : { ...prev, filters: [...current, filter] }
                                                    })}
                                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isActive ? 'bg-gradient-to-r from-blue-500 to-blue-500 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                                                >
                                                    {filter}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>

                                {/* Ingredients */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="block text-sm font-medium text-slate-700">Ingredients</label>
                                        <button
                                            type="button"
                                            className="px-2 py-1 text-sm rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 flex items-center gap-1"
                                            onClick={() => setSelected(prev => ({ ...prev, ingredients: [...(prev.ingredients || []), { name: '', quantity: '' }] }))}
                                        >
                                            <Plus className="w-4 h-4" /> Add
                                        </button>
                                    </div>
                                    <div className="space-y-2">
                                        {(selected?.ingredients || []).map((ing, idx) => (
                                            <div key={idx} className="grid grid-cols-7 gap-2">
                                                <input
                                                    value={ing?.name || ''}
                                                    onChange={(e) => setSelected(prev => {
                                                        const next = [...(prev.ingredients || [])]
                                                        next[idx] = { ...next[idx], name: e.target.value }
                                                        return { ...prev, ingredients: next }
                                                    })}
                                                    className="col-span-4 px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                                    placeholder={`Ingredient ${idx + 1}`}
                                                />
                                                <input
                                                    value={ing?.quantity || ''}
                                                    onChange={(e) => setSelected(prev => {
                                                        const next = [...(prev.ingredients || [])]
                                                        next[idx] = { ...next[idx], quantity: e.target.value }
                                                        return { ...prev, ingredients: next }
                                                    })}
                                                    className="col-span-2 px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                                    placeholder="Qty"
                                                />
                                                <button
                                                    type="button"
                                                    className="col-span-1 p-2 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200"
                                                    onClick={() => setSelected(prev => ({ ...prev, ingredients: (prev.ingredients || []).filter((_, i) => i !== idx) }))}
                                                >
                                                    <Minus className="w-10 h-4 text-red-600" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Steps */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="block text-sm font-medium text-slate-700">Steps</label>
                                        <button
                                            type="button"
                                            className="px-2 py-1 text-sm rounded-lg bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 flex items-center gap-1"
                                            onClick={() => setSelected(prev => ({ ...prev, recipeSteps: [...(prev.recipeSteps || []), ''] }))}
                                        >
                                            <Plus className="w-4 h-4" /> Add
                                        </button>
                                    </div>
                                    <div className="space-y-2">
                                        {(selected?.recipeSteps || []).map((step, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <input
                                                    value={step}
                                                    onChange={(e) => setSelected(prev => {
                                                        const next = [...(prev.recipeSteps || [])]
                                                        next[idx] = e.target.value
                                                        return { ...prev, recipeSteps: next }
                                                    })}
                                                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                                    placeholder={`Step ${idx + 1}`}
                                                />
                                                <button
                                                    type="button"
                                                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200"
                                                    onClick={() => setSelected(prev => ({ ...prev, recipeSteps: (prev.recipeSteps || []).filter((_, i) => i !== idx) }))}
                                                >
                                                    <Minus className="w-4 h-4 text-red-600" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Nutrients */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Nutrients</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['calories', 'proteins', 'fats', 'carbohydrates'].map((key) => (
                                            <div key={key}>
                                                <label className="block text-xs font-medium text-slate-600 mb-1 capitalize">{key}</label>
                                                <input
                                                    type="number"
                                                    value={Number.isFinite(Number((selected?.nutrients || {})[key])) ? (selected?.nutrients || {})[key] : ''}
                                                    onChange={(e) => setSelected(prev => ({
                                                        ...prev,
                                                        nutrients: {
                                                            ...(prev.nutrients || {}),
                                                            [key]: e.target.value === '' ? '' : Number(e.target.value)
                                                        }
                                                    }))}
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition"
                                                    placeholder="0"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="relative z-10 p-6 border-t border-slate-200/60 flex items-center justify-between gap-3 bg-white/70 backdrop-blur">
                                <Button
                                    text="Delete"
                                    onClick={() => handleDelete(selected._id || selected.id)}
                                    disabled={submitting}
                                    className="bg-red-600 hover:bg-red-700 text-white shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95"
                                />
                                <div className="flex gap-3">
                                    <Button text="Cancel" variant="subtle" onClick={() => setSelected(null)} disabled={submitting} className="active:scale-95" />
                                    <Button
                                        text={submitting ? 'Saving...' : 'Save Changes'}
                                        onClick={handleUpdate}
                                        disabled={submitting}
                                        loading={submitting}
                                        className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default Inventory