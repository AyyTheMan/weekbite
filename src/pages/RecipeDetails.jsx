/**
 * File: src/pages/RecipeDetails.jsx
 * Purpose: Shows full details for a single dish (ingredients, cooking steps,
 *          Favorite button, and Day + Meal Slot planner form).
 * Props: favorites, onToggleFavorite, onAddToPlan
 */

import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import {
  DAYS_OF_WEEK,
  MEAL_TYPES,
  extractIngredients,
  fetchRecipeById,
} from "../utils/mealHelpers";

function RecipeDetails({ favorites, onToggleFavorite, onAddToPlan }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [day, setDay] = useState("Sunday");
  const [slot, setSlot] = useState("Lunch");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const found = await fetchRecipeById(id);
        setMeal(found);
        if (found?.mealType && MEAL_TYPES.includes(found.mealType)) {
          setSlot(found.mealType);
        }
      } catch (err) {
        setError(err.message || "Could not load this recipe.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <main className="workspace-container page-section">
        <div className="status-box">Loading recipe...</div>
      </main>
    );
  }

  if (error || !meal) {
    return (
      <main className="workspace-container page-section">
        <div className="status-box status-error">
          <p>{error || "Recipe not found."}</p>
          <Link to="/" className="btn btn-outline btn-sm">Back to Home</Link>
        </div>
      </main>
    );
  }

  const isFavorite = favorites.some((f) => f.idMeal === meal.idMeal);
  const ingredients = extractIngredients(meal);
  const steps = (meal.strInstructions || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  async function handleAssign(e) {
    e.preventDefault();
    if (!user) return navigate("/login");
    const result = await onAddToPlan(meal, day, slot);
    setMessage(result.message);
  }

  return (
    <main className="workspace-container page-section">
      <Link to="/" className="back-link">&larr; Back to recipes</Link>

      <article className="detail-card-shell">
        <header className="detail-hero">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-image" />

          <div className="detail-summary">
            <div className="detail-tags">
              {meal.mealType && <span className="pill-tag">{meal.mealType}</span>}
              {meal.strArea && <span className="pill-tag pill-muted">{meal.strArea}</span>}
            </div>

            <h1 className="page-title">{meal.strMeal}</h1>

            <button
              type="button"
              className={`btn ${isFavorite ? "btn-saved" : "btn-outline"}`}
              onClick={() => (user ? onToggleFavorite(meal) : navigate("/login"))}
            >
              {isFavorite ? "Saved in Favorites" : "Save to Favorites"}
            </button>

            <form className="detail-planner-form" onSubmit={handleAssign}>
              <label htmlFor="detail-day" className="form-label">
                Add to Weekly Planner
              </label>
              <div className="detail-planner-controls">
                <select
                  id="detail-day"
                  className="select-input"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>

                <select
                  aria-label="Meal time"
                  className="select-input"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                >
                  {MEAL_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>

                <button type="submit" className="btn btn-primary">
                  Add to Plan
                </button>
              </div>
              {message && (
                <p className="card-feedback" role="status">
                  {message} <Link to="/planner" className="text-link">View Planner</Link>
                </p>
              )}
            </form>
          </div>
        </header>

        <div className="detail-content-grid">
          <section className="detail-card">
            <h2 className="section-heading">Ingredients ({ingredients.length})</h2>
            <ul className="ingredients-list">
              {ingredients.map((item, idx) => (
                <li key={idx} className="ingredient-row">
                  <span>{item.name}</span>
                  <span className="ingredient-measure">{item.measure || "To taste"}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="detail-card">
            <h2 className="section-heading">Instructions</h2>
            <div className="instructions-body">
              {steps.map((step, idx) => (
                <p key={idx}>{step}</p>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}

export default RecipeDetails;
