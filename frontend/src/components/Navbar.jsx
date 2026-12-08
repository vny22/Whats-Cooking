function Navbar({ onDiscover, onSaved, savedCount }) {
  return (
    <nav className="navbar">
      <h2>Menu today?</h2>

      <div>
        <button
          className="discover-button"
          onClick={onDiscover}
        >
          Discover Recipes
        </button>

        <button
          className="saved-button"
          onClick={onSaved}
        >
          ♥ Saved Recipes ({savedCount})
        </button>
      </div>
    </nav>
  )
}

export default Navbar