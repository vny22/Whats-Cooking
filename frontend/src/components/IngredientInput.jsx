function IngredientInput({ ingredient, onIngredientChange, onAddIngredient }) {
  return (
    <section className="ingredient-section">
      <h2>What ingredients do you have?</h2>

      <p>
        Enter what's in your kitchen and let's find something delicious.
      </p>

      <div className="ingredient-input">
        <input
          type="text"
          placeholder="e.g. Tomatoes, potatoes..."
          value={ingredient}
          onChange={(e) => onIngredientChange(e.target.value)}
        />

        <button onClick={onAddIngredient}>
          Add Ingredient
        </button>
      </div>
    </section>
  )
}

export default IngredientInput