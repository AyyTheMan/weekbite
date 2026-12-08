/**
 * File: src/pages/Favorites.jsx
 * Purpose: Protected page displaying all recipes the user saved as favorites.
 * Props: favorites, onToggleFavorite, onAddToPlan
 */

import { Link } from "react-router";
import RecipeCard from "../components/RecipeCard";

function Favorites({ favorites, onToggleFavorite, onAddToPlan }) {
  return (
    <main className="container page-section">
      <header className="page-header">
        <div>
          <h1 className="page-title">Saved Favorites</h1>
          <p className="page-subtitle">Your go-to dishes ready to add to any day.</p>
        </div>
        <Link to="/" className="btn btn-outline">Browse Dishes</Link>
      </header>

      {favorites.length === 0 ? (
        <section className="status-box">
          <h2>No favorites saved yet</h2>
          <p>Click "Favorite" on any dish on the Home page to keep it here.</p>
          <Link to="/" className="btn btn-primary btn-sm">Explore Dishes</Link>
        </section>
      ) : (
        <div className="recipe-grid">
          {favorites.map((meal) => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onAddToPlan={onAddToPlan}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Favorites;
