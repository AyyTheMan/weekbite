/**
 * File: src/pages/Favorites.jsx
 * Purpose: Protected page displaying all recipes the user saved as favorites.
 * Props: favorites, onToggleFavorite, onAddToPlan
 */

import { Link } from "react-router";
import RecipeCard from "../components/RecipeCard";

function Favorites({ favorites, onToggleFavorite, onAddToPlan }) {
  return (
    <main className="workspace-container page-section">
      <header className="command-header">
        <div>
          <h1 className="page-title">Saved Favorites</h1>
          <p className="page-subtitle">Your go-to dishes ready to drop into any timetable slot.</p>
        </div>
        <Link to="/" className="btn btn-outline btn-sm">Browse Dishes</Link>
      </header>

      {favorites.length === 0 ? (
        <section className="status-box">
          <h2>No favorites saved yet</h2>
          <p>Click "Save" on any dish to keep it in your personal box.</p>
          <Link to="/" className="btn btn-primary btn-sm">Explore Dishes</Link>
        </section>
      ) : (
        <div className="recipe-row-grid">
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
