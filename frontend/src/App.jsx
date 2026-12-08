import { useState, useEffect } from 'react'
import './App.css'
import { getGuestId } from './guest'

import Navbar from './components/Navbar'
import IngredientInput from './components/IngredientInput'
import IngredientList from './components/IngredientList'
import RecipeCard from './components/RecipeCard'
import RecipeDetails from './components/RecipeDetails'
import SavedRecipesModal from './components/SavedRecipesModal'

import recipes from './data/recipes'
import {
  findRecipes as searchRecipes,
  getRecipeDetails,
  saveRecipe,
  getSavedRecipes,
  deleteSavedRecipe
} from './api'

function App() {
  const [ingredient, setIngredient] = useState('')
  const [ingredients, setIngredients] = useState([])
  const [results, setResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [savedRecipes, setSavedRecipes] = useState([])
  const [showSavedRecipes, setShowSavedRecipes] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [guestId] = useState(getGuestId)
  const [savedError, setSavedError] = useState('')
  useEffect(() => {
    async function loadSavedRecipes() {
        try {
            const data = await getSavedRecipes(guestId)

            const formattedRecipes = data.map((recipe) => ({
                id: recipe.recipe_id,
                recipe_id: recipe.recipe_id,
                source: recipe.source,
                isSample: recipe.source === 'local',
                title: recipe.title,
                image: recipe.image_url
            }))

            setSavedRecipes(formattedRecipes)

        } catch (err) {
            setSavedError(err.message)
        }
    }

    loadSavedRecipes()
}, [guestId])
useEffect(() => {
    if (savedError) {
        const timer = setTimeout(() => {
            setSavedError('')
        }, 4000)

        return () => clearTimeout(timer)
    }
}, [savedError])

  function addIngredient() {
    const newIngredient = ingredient.trim()

    if (newIngredient === '') return

    const alreadyExists = ingredients.some(
      (item) => item.toLowerCase() === newIngredient.toLowerCase()
    )

    if (alreadyExists) {
      alert('Ingredient already added!')
      return
    }

    setIngredients([...ingredients, newIngredient])
    setIngredient('')
  }

  function removeIngredient(indexToRemove) {
    setIngredients(
      ingredients.filter((item, index) => index !== indexToRemove)
    )
  }

async function findRecipes() {
    if (ingredients.length === 0) {
        alert('Please add at least one ingredient!')
        return
    }

    setIsLoading(true)
    setError('')
    setHasSearched(true)
    setSelectedRecipe(null)

    try {
        const data = await searchRecipes(ingredients)

        setResults(data)

    } catch (err) {
        setError(err.message)
        setResults([])

    } finally {
        setIsLoading(false)
    }
}

async function openRecipeDetails(recipe) {
  if (recipe.isSample) {
    setSelectedRecipe(recipe)
    return
  }
    setSelectedRecipe(null)
    setDetailError('')
    setIsDetailLoading(true)

    try {
        const details = await getRecipeDetails(recipe.id)
        setSelectedRecipe(details)

    } catch (err) {
        setDetailError(err.message)

    } finally {
        setIsDetailLoading(false)
    }
}

function showAllRecipes() {
    const allRecipes = recipes.map((recipe, index) => ({
        id: `sample-${index}`,
        isSample: true,
        title: recipe.name,
        description: recipe.description,
        image: recipe.image,
        usedIngredients: [],
        missedIngredients: recipe.ingredients,
        cookingTime: recipe.cookingTime,
        servings: recipe.servings,
        ingredients: recipe.detailedIngredients,
        instructions: recipe.instructions,
        nutrition: recipe.nutrition
    }))

    setResults(allRecipes)
    setHasSearched(true)
    setSelectedRecipe(null)

    requestAnimationFrame(() => {
        document.getElementById('recipes')?.scrollIntoView({
            behavior: 'smooth'
        })
    })
}
  
async function toggleSaveRecipe(recipe) {
    const source = recipe.isSample ? 'local' : 'spoonacular'
    const recipeId = String(recipe.id)

    const alreadySaved = savedRecipes.some(
        (item) =>
            item.source === source &&
            String(item.recipe_id) === recipeId
    )

    setSavedError('')

    try {
        if (alreadySaved) {
            await deleteSavedRecipe(guestId, {
                source: source,
                recipe_id: recipeId
            })

            setSavedRecipes((current) =>
                current.filter(
                    (item) =>
                        !(item.source === source &&
                          String(item.recipe_id) === recipeId)
                )
            )

        } else {
            await saveRecipe(guestId, recipe)

            setSavedRecipes((current) => [
                ...current,
                {
                    id: recipeId,
                    recipe_id: recipeId,
                    source: source,
                    isSample: source === 'local',
                    title: recipe.title,
                    image: recipe.image
                }
            ])
        }

    } catch (err) {
        setSavedError(err.message)
    }
}

async function viewSavedRecipe(recipe) {
    setShowSavedRecipes(false)
    setSelectedRecipe(null)
    setDetailError('')
    setIsDetailLoading(true)

    try {
        if (recipe.source === 'local') {
            const index = Number(
                recipe.recipe_id.replace('sample-', '')
            )

            const localRecipe = recipes[index]

            if (!localRecipe) {
                throw new Error('Local recipe not found.')
            }

            setSelectedRecipe({
                id: recipe.recipe_id,
                isSample: true,
                title: localRecipe.name,
                description: localRecipe.description,
                image: localRecipe.image,
                usedIngredients: [],
                missedIngredients: localRecipe.ingredients,
                cookingTime: localRecipe.cookingTime,
                servings: localRecipe.servings,
                ingredients: localRecipe.detailedIngredients,
                instructions: localRecipe.instructions,
                nutrition: localRecipe.nutrition
            })

        } else {
            const details = await getRecipeDetails(recipe.recipe_id)
            setSelectedRecipe(details)
        }

    } catch (err) {
        setDetailError(err.message)

    } finally {
        setIsDetailLoading(false)
    }
}

  return (
    <div className="app">

      <Navbar
        onDiscover={showAllRecipes}
        onSaved={() => setShowSavedRecipes(true)}
        savedCount={savedRecipes.length}
      />

      <h1>What's Cooking?</h1>
      <p className="subtitle">
        Your ingredients. Your next delicious meal.
      </p>

      <IngredientInput
        ingredient={ingredient}
        onIngredientChange={setIngredient}
        onAddIngredient={addIngredient}
      />

      <IngredientList
        ingredients={ingredients}
        onRemoveIngredient={removeIngredient}
      />

      <button onClick={findRecipes}>
        Find Recipes
      </button> 

      {isDetailLoading && <p>Loading recipe details...</p>}
      {detailError && (
        <p className="error-message">{detailError}</p>
      )}

      {isLoading && <p>Finding delicious recipes...</p>}
      {error && <p className="error-message">{error}</p>}
      {savedError && (
        <div className="saved-error-toast" role="alert">
          <span>{savedError}</span>
        </div>
      )}

      {selectedRecipe && (
        <RecipeDetails
          recipe={selectedRecipe}
          onBack={() => setSelectedRecipe(null)}
          isSaved={savedRecipes.some(
            (item) =>
              item.source === (selectedRecipe.isSample ? 'local' : 'spoonacular') &&
            String(item.recipe_id) === String(selectedRecipe.id)
          )}
          onToggleSave={() => toggleSaveRecipe(selectedRecipe)}
        />
      )}

      {hasSearched && !selectedRecipe && (
        <div className="recipe-results" id="recipes">
          <h2>Recipe Suggestions</h2>

          {!isLoading && !error && results.length > 0 ? (
            results.map((recipe, index) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={() => openRecipeDetails(recipe)}
          />
    ))
) : !isLoading && !error && results.length === 0 ? (
    <p>
        No matching recipes found. Try adding more ingredients!
    </p>
) : null}
        </div>
      )}

      <SavedRecipesModal
        isOpen={showSavedRecipes}
        recipes={savedRecipes}
        onClose={() => setShowSavedRecipes(false)}
        onViewRecipe={viewSavedRecipe}
        onRemoveRecipe={toggleSaveRecipe}
      />

    </div>
  )
}

export default App
