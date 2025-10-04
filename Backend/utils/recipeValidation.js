const isNonEmptyString = (v) => typeof v === 'string' && v.trim().length > 0
const isNumber = (v) => typeof v === 'number' && !Number.isNaN(v)

export const validateRecipePayload = (payload, { partial } = {}) => {
  try {
    const errors = []
    const value = {}

    const requireField = (key, validator, msg) => {
      if (payload[key] === undefined) {
        if (!partial) errors.push(`${key} is required`)
        return
      }
      if (!validator(payload[key])) errors.push(msg)
      else value[key] = payload[key]
    }

    requireField('title', isNonEmptyString, 'title must be a non-empty string')
    requireField('image', isNonEmptyString, 'image must be a non-empty string')
    requireField('time', isNonEmptyString, 'time must be a non-empty string')
    requireField('calories', isNumber, 'calories must be a number')
    if (payload.difficulty !== undefined) {
      const ok = ['Easy', 'Medium', 'Hard'].includes(payload.difficulty)
      if (!ok) errors.push('difficulty must be one of Easy, Medium, Hard')
      else value.difficulty = payload.difficulty
    } else if (!partial) errors.push('difficulty is required')

    if (payload.filters !== undefined) {
      if (!Array.isArray(payload.filters)) errors.push('filters must be an array of strings')
      else value.filters = payload.filters
    } else if (!partial) value.filters = []

    const validIngredients = (arr) => Array.isArray(arr) && arr.every(it => isNonEmptyString(it?.name) && isNonEmptyString(it?.quantity))
    if (payload.ingredients !== undefined) {
      if (!validIngredients(payload.ingredients)) errors.push('ingredients must be array of {name, quantity} strings')
      else value.ingredients = payload.ingredients
    } else if (!partial) errors.push('ingredients is required')

    if (payload.recipeSteps !== undefined) {
      if (!Array.isArray(payload.recipeSteps) || payload.recipeSteps.some(s => !isNonEmptyString(s))) errors.push('recipeSteps must be array of non-empty strings')
      else value.recipeSteps = payload.recipeSteps
    } else if (!partial) errors.push('recipeSteps is required')

    if (payload.nutrients !== undefined) {
      const n = payload.nutrients
      const ok = n && isNumber(n.calories) && isNumber(n.proteins) && isNumber(n.fats) && isNumber(n.carbohydrates)
      if (!ok) errors.push('nutrients must include numeric calories, proteins, fats, carbohydrates')
      else value.nutrients = n
    } else if (!partial) errors.push('nutrients is required')

    return { error: errors.length ? errors.join(', ') : null, value }
  } catch (e) {
    return { error: e.message }
  }
}


