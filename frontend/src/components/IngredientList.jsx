function IngredientList({ ingredients, onRemoveIngredient }) {
  return (
    <>
      <h3>Your Ingredients:</h3>

      <div className="ingredient-list">
        {ingredients.map((item, index) => (
          <div className="ingredient-tag" key={index}>
            <span>{item}</span>

            <button onClick={() => onRemoveIngredient(index)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default IngredientList