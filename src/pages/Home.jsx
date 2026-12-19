/**
 * File: src/pages/Home.jsx
 * Purpose: Compact Workspace Home — starts straight with Search, Breakfast/Lunch/Dinner
 *          tabs, Surprise Me button, Spotlight tabs (Popular & Country Recommendations),
 *          and horizontal menu-row dish cards.
 * Props: favorites, popularStats, onToggleFavorite, onAddToPlan
 */

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeCard from "../components/RecipeCard";
import { useAuth } from "../contexts/AuthContext";
import {
  FILTER_CATEGORIES,
  fetchAllRecipes,
  searchRecipes,
  fetchRandomRecipe,
  getRecommendedRecipes,
} from "../utils/mealHelpers";

function Home({ favorites, popularStats, onToggleFavorite, onAddToPlan }) {
  const { user, userCountry } = useAuth();
  const navigate = useNavigate();

  const [allRecipes, setAllRecipes] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [spotlightTab, setSpotlightTab] = useState("recommended");
  const [loading, setLoading] = useState(true);
  const [surprising, setSurprising] = useState(false);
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

  // Calls TheMealDB random.php endpoint and opens a surprise dish
  async function handleSurpriseMe() {
    setSurprising(true);
    try {
      const randomMeal = await fetchRandomRecipe();
      if (randomMeal?.idMeal) {
        navigate(`/recipe/${randomMeal.idMeal}`);
      }
    } catch {
      setError("Could not pick a surprise dish right now.");
    } finally {
      setSurprising(false);
    }
  }

  const recommendedMeals =
    user && userCountry ? getRecommendedRecipes(allRecipes, userCountry) : [];

  const popularDishes = popularStats?.dishes || [];
  const totalPlannedAcrossUsers = popularStats?.totalAdded || 0;
  const maxPopularCount = popularDishes[0]?.count || 1;

  // Decide which spotlight panel is active (auto-show Popular if guest)
  const hasRecs = recommendedMeals.length > 0;
  const activeTab = hasRecs ? spotlightTab : "popular";

  const displayedMeals = searchResults
    ? searchResults.meals
    : selectedCategory === "All"
    ? allRecipes
    : allRecipes.filter((meal) => meal.mealType === selectedCategory);

  const heading = searchResults
    ? `Results for "${searchResults.term}"`
    : selectedCategory === "All"
    ? "All Menu Dishes"
    : `${selectedCategory} Menu`;

  return (
    <main className="workspace-container page-section">
      {/* Compact Workspace Command Bar (no bloated hero banner!) */}
      <header className="command-header">
        <div>
          <h1 className="page-title">Discover &amp; Plan Meals</h1>
          <p className="page-subtitle">
            Pick Breakfast, Lunch &amp; Dinner dishes, drop them into your timetable, and auto-build your receipt.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleSurpriseMe}
            disabled={surprising}
          >
            {surprising ? "Picking..." : "Surprise Me"}
          </button>
          <Link to={user ? "/planner" : "/signup"} className="btn btn-primary btn-sm">
            {user ? "Open Timetable" : "Sign Up Free"}
          </Link>
        </div>
      </header>

      {/* Search + Segmented Meal Tabs */}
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

      {/* Compact Spotlight Box: Toggle between Country Recommendations & Popular Stats */}
      {!searchResults && !loading && !error && (
        <section className="spotlight-card" aria-label="Spotlight dishes">
          <div className="spotlight-header">
            <div className="spotlight-tabs" role="tablist">
              {hasRecs && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "recommended"}
                  className={`spotlight-tab ${activeTab === "recommended" ? "is-active" : ""}`}
                  onClick={() => setSpotlightTab("recommended")}
                >
                  Recommended ({userCountry})
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "popular"}
                className={`spotlight-tab ${activeTab === "popular" ? "is-active" : ""}`}
                onClick={() => setSpotlightTab("popular")}
              >
                Most Popular {totalPlannedAcrossUsers > 0 && `(${totalPlannedAcrossUsers})`}
              </button>
            </div>

            {!user && (
              <Link to="/signup" className="text-link small-link">
                Sign up with your country for personal picks &rarr;
              </Link>
            )}
          </div>

          {activeTab === "recommended" && hasRecs ? (
            <div className="rec-strip">
              {recommendedMeals.map((meal) => (
                <div key={`rec-${meal.idMeal}`} className="rec-mini-card">
                  <Link to={`/recipe/${meal.idMeal}`} className="rec-mini-link">
                    <img src={meal.strMealThumb} alt={meal.strMeal} className="rec-mini-thumb" />
                    <div>
                      <strong>{meal.strMeal}</strong>
                      <span>{meal.mealType}</span>
                    </div>
                  </Link>
                  <button
                    type="button"
                    className="btn btn-outline btn-xs"
                    onClick={() => onAddToPlan(meal, "Sunday", meal.mealType || "Lunch")}
                  >
                    + Sun
                  </button>
                </div>
              ))}
            </div>
          ) : popularDishes.length === 0 ? (
            <p className="muted-line">
              No meals planned yet. Click <strong>+ Plan</strong> on any dish below to see live popularity bars!
            </p>
          ) : (
            <ol className="popular-list">
              {popularDishes.map((dish, index) => {
                const barWidth = Math.round((dish.count / maxPopularCount) * 100);
                return (
                  <li key={dish.idMeal} className="popular-item">
                    <span className="popular-rank mono-num">0{index + 1}</span>
                    {dish.strMealThumb && (
                      <img src={dish.strMealThumb} alt={dish.strMeal} className="popular-thumb" />
                    )}
                    <div className="popular-info">
                      <div className="popular-row">
                        <Link to={`/recipe/${dish.idMeal}`} className="popular-name">
                          {dish.strMeal}
                        </Link>
                        <span className="popular-count mono-num">
                          {dish.count}x
                        </span>
                      </div>
                      <div className="popular-bar-track" aria-hidden="true">
                        <div className="popular-bar-fill" style={{ width: `${barWidth}%` }} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}

      {/* Main Horizontal Menu Grid */}
      <section className="results-section" aria-live="polite">
        <div className="results-header">
          <h2 className="section-heading">{heading}</h2>
          {!loading && !error && (
            <span className="results-count mono-num">
              {displayedMeals.length} {displayedMeals.length === 1 ? "dish" : "dishes"}
            </span>
          )}
        </div>

        {loading && <div className="status-box">Loading dishes...</div>}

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
            <button type="button" className="btn btn-outline btn-sm" onClick={handleClearSearch}>
              Show All Dishes
            </button>
          </div>
        )}

        {!loading && !error && displayedMeals.length > 0 && (
          <div className="recipe-row-grid">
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
    </main>
  );
}

export default Home;
