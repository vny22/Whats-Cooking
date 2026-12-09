const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export async function findRecipes(ingredients) {
    const ingredientString = ingredients.join(',')

    const response = await fetch(
        `${API_BASE_URL}/recipes/?ingredients=${encodeURIComponent(ingredientString)}`
    )

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Unable to fetch recipes.')
    }

    return await response.json()
}

export async function getRecipeDetails(recipeId) {
    const response = await fetch(
        `${API_BASE_URL}/recipes/${recipeId}/`
    )

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Unable to fetch recipe details.')
    }

    return await response.json()
}


export async function saveRecipe(guestId, recipe) {
    const response = await fetch(`${API_BASE_URL}/saved-recipes/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            guest_id: guestId,
            source: recipe.isSample ? 'local' : 'spoonacular',
            recipe_id: recipe.id,
            title: recipe.title,
            image_url: recipe.image
        })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Unable to save recipe.')
    }

    return data
}


export async function getSavedRecipes(guestId) {
    const response = await fetch(
        `${API_BASE_URL}/saved-recipes/list/?guest_id=${encodeURIComponent(guestId)}`
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Unable to retrieve saved recipes.')
    }

    return data
}


export async function deleteSavedRecipe(guestId, recipe) {
    const response = await fetch(`${API_BASE_URL}/saved-recipes/delete/`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            guest_id: guestId,
            source: recipe.source,
            recipe_id: recipe.recipe_id
        })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Unable to remove recipe.')
    }

    return data
}
