function RecipeCard({ recipe, onClick }) {
  return (
    <div
      className="recipe-card"
      onClick={onClick}
    >
      <h3>{recipe.title}</h3>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-image"
      />

      <div className="recipe-ingredients">
        <p>
          <strong>You have:</strong>{' '}
          {recipe.usedIngredients.join(', ') || 'None'}
        </p>

        <p>
          <strong>You need:</strong>{' '}
          {recipe.missedIngredients.length > 0
            ? recipe.missedIngredients.join(', ')
            : 'Nothing! You have everything.'}
        </p>
      </div>
    </div>
  )
}

export default RecipeCard
