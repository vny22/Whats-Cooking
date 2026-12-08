function RecipeDetails({ recipe, onBack, isSaved, onToggleSave }) {
  return (
    <div className="recipe-details">
      <button onClick={onBack}>
        ← Back to Recipes
      </button>

      <h1>{recipe.title}</h1>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-image"
      />

      <p>Cooking time: {recipe.cookingTime} minutes</p>
      <p>Servings: {recipe.servings}</p>

      <button onClick={onToggleSave}>
        {isSaved ? '♥ Saved' : '♡ Save Recipe'}
      </button>

      <h2>Ingredients</h2>

      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>
            {ingredient.original}
          </li>
        ))}
      </ul>

      <h2>Instructions</h2>
      {Array.isArray(recipe.instructions) ? (
        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
) : (
    <p>{recipe.instructions || 'Instructions unavailable.'}</p>
)}

      <h2>Nutrition</h2>

      <p>Calories: {recipe.nutrition.calories ?? 'N/A'}</p>
      <p>Protein: {recipe.nutrition.protein ?? 'N/A'} g</p>
      <p>Carbohydrates: {recipe.nutrition.carbs ?? 'N/A'} g</p>
      <p>Fat: {recipe.nutrition.fat ?? 'N/A'} g</p>
    </div>
  )
}

export default RecipeDetails
