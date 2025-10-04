import axios from './axios'

export const createRecipeApi = async ({ token, data, images = [] }) => {
  const form = new FormData()

  // Clean data to remove any conflicting fields
  const cleanData = { ...data }
  delete cleanData.id // Remove id field to prevent MongoDB duplicate key error
  delete cleanData._id // Remove _id field as well
  delete cleanData.image // Remove base64 image data as we'll send the actual file

  // Append individual fields as expected by backend
  form.append('title', cleanData.title)
  form.append('time', cleanData.time)
  form.append('calories', cleanData.calories)
  form.append('difficulty', cleanData.difficulty)
  form.append('filters', JSON.stringify(cleanData.filters))
  form.append('ingredients', JSON.stringify(cleanData.ingredients))
  form.append('recipeSteps', JSON.stringify(cleanData.recipeSteps))
  form.append('nutrients', JSON.stringify(cleanData.nutrients))

  // Handle image file upload
  if (images.length > 0 && images[0]) {
    form.append('image', images[0]) // Send the actual file
  }

  const res = await axios.post('/food/food', form, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  })
  return res.data
}

export const getAllRecipesApi = async (page = 1, limit = 20) => {
  const res = await axios.get(`/food/food?page=${page}&limit=${limit}`)
  return res.data
}

export const getRecipeByIdApi = async (id) => {
  const res = await axios.get(`/food/food/${id}`)
  return res.data
}

// export const getDashboardStatsApi = async () => {
//   const res = await axios.get('/dashboard/stats')
//   return res.data
// }

export const getUsersApi = async () => {
  const res = await axios.get('/auth/users')
  return res.data
}

export const updateRecipeApi = async (id, data) => {
  // If data is FormData, send as multipart, else JSON
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData
  const res = await axios.put(`/food/food/${id}`, data, {
    headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined
  })
  return res.data
}

export const deleteRecipeApi = async (recipeId) => {
  const res = await axios.delete(`/food/food/${recipeId}`)
  return res.data
}

export const deleteMultipleRecipesApi = async (recipeIds) => {
  const res = await axios.delete('/food/food/bulk', {
    data: { recipeIds }
  })
  return res.data
}


