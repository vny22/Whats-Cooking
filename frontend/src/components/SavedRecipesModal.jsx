
function SavedRecipesModal({
  isOpen,
  recipes,
  onClose,
  onViewRecipe,
  onRemoveRecipe
}) {
  if (!isOpen) return null

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="saved-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>♥ My Saved Recipes</h2>

          <button onClick={onClose}>×</button>
        </div>

        {recipes.length > 0 ? (
          <div className="saved-list">
            {recipes.map((recipe) => (
              <div className="saved-card" key={recipe.id}>
                <img src={recipe.image} alt={recipe.title} />

                <div>
                  <h3>{recipe.title}</h3>

                  <button onClick={() => onViewRecipe(recipe)}>
                    View Recipe
                  </button>

                  <button onClick={() => onRemoveRecipe(recipe)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>You haven't saved any recipes yet!</p>
        )}
      </div>
    </div>
  )
}

export default SavedRecipesModal
