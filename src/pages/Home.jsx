/**
 * File: src/pages/Home.jsx
 * Purpose: Main page with hero intro, SearchBar, Breakfast/Lunch/Dinner filter,
 *          and responsive grid of RecipeCards.
 * Props: favorites, onToggleFavorite, onAddToPlan
 */

import { useState, useEffect } from "react";
import { Link } from "react-router";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeCard from "../components/RecipeCard";
import { useAuth } from "../contexts/AuthContext";
import {
  FILTER_CATEGORIES,
  fetchAllRecipes,
  searchRecipes,
} from "../utils/mealHelpers";

function Home({ favorites, onToggleFavorite, onAddToPlan }) {
  const { user } = useAuth();

  const [allRecipes, setAllRecipes] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadFeatured() {
    setLoading(true);
    setError("");
    try {
      const meals = await fetchAllRecipes();
      setAllRecipes(meals);
    } catch (err) {
      setError(err.message || "Could not load recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFeatured();
  }, []);

  async function handleSearch(term) {
    setLoading(true);
    setError("");
    setSelectedCategory("All");
    try {
      const results = await searchRecipes(term);
      setSearchResults({ term, meals: results });
    } catch (err) {
      setError(err.message || "Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleClearSearch() {
    setSearchQuery("");
    setSearchResults(null);
    setError("");
  }

  function handleSelectCategory(cat) {
    setSelectedCategory(cat);
    setSearchQuery("");
    setSearchResults(null);
  }

  // Decide which recipes to show right now
  const displayedMeals = searchResults
    ? searchResults.meals
    : selectedCategory === "All"
    ? allRecipes
    : allRecipes.filter((meal) => meal.mealType === selectedCategory);

  const heading = searchResults
    ? `Search results for "${searchResults.term}"`
    : selectedCategory === "All"
    ? "Featured Breakfast, Lunch & Dinner"
    : `${selectedCategory} Recipes`;

  return (
    <main className="page-main">
      <section className="hero-section">
        <div className="container hero-layout">
          <div>
            <p className="hero-kicker">Simple Weekly Meal Planner</p>
            <h1 className="hero-title">Plan your week. Skip the takeout.</h1>
            <p className="hero-description">
              Browse real Breakfast, Lunch, and Dinner dishes—including authentic
              Saudi &amp; Jeddah favorites—assign them to your week, and get an
              automatic shopping list.
            </p>
            <div className="hero-actions">
              <a href="#recipes" className="btn btn-primary">
                Browse Dishes
              </a>
              <Link to={user ? "/planner" : "/signup"} className="btn btn-outline">
                {user ? "Open My Planner" : "Create Free Account"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div id="recipes" className="container page-section">
        <div className="controls-panel">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onSearch={handleSearch}
            onClear={handleClearSearch}
          />
          <CategoryFilter
            categories={FILTER_CATEGORIES}
            selected={selectedCategory}
            onSelect={handleSelectCategory}
          />
        </div>

        <section className="results-section" aria-live="polite">
          <div className="results-header">
            <h2 className="section-heading">{heading}</h2>
            {!loading && !error && (
              <p className="results-count">
                {displayedMeals.length}{" "}
                {displayedMeals.length === 1 ? "dish" : "dishes"}
              </p>
            )}
          </div>

          {loading && <div className="status-box">Loading recipes...</div>}

          {!loading && error && (
            <div className="status-box status-error" role="alert">
              <p>{error}</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={loadFeatured}>
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && displayedMeals.length === 0 && (
            <div className="status-box">
              <p>No dishes found. Try searching "Kabsah", "Chicken", or "Salmon".</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleClearSearch}
              >
                Show All Dishes
              </button>
            </div>
          )}

          {!loading && !error && displayedMeals.length > 0 && (
            <div className="recipe-grid">
              {displayedMeals.map((meal) => (
                <RecipeCard
                  key={meal.idMeal}
                  meal={meal}
                  isFavorite={favorites.some((fav) => fav.idMeal === meal.idMeal)}
                  onToggleFavorite={onToggleFavorite}
                  onAddToPlan={onAddToPlan}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Home;
