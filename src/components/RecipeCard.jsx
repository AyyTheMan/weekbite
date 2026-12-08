/**
 * File: src/components/RecipeCard.jsx
 * Purpose: Reusable recipe card showing dish image, title, meal type badge,
 *          Favorite button, and Day + Meal (Breakfast/Lunch/Dinner) planner selector.
 * Props: meal, isFavorite, onToggleFavorite, onAddToPlan
 */

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { DAYS_OF_WEEK, MEAL_TYPES } from "../utils/mealHelpers";

function RecipeCard({ meal, isFavorite, onToggleFavorite, onAddToPlan }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [day, setDay] = useState("Sunday");
  const [slot, setSlot] = useState(
    MEAL_TYPES.includes(meal.mealType) ? meal.mealType : "Lunch"
  );
  const [feedback, setFeedback] = useState("");
  const [adding, setAdding] = useState(false);

  function handleFavoriteClick() {
    if (!user) return navigate("/login");
    onToggleFavorite(meal);
  }

  async function handleAddClick() {
    if (!user) return navigate("/login");

    setAdding(true);
    setFeedback("");
    try {
      const result = await onAddToPlan(meal, day, slot);
      setFeedback(result.message);
    } catch {
      setFeedback("Could not add meal. Try again.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className="recipe-card">
      <div className="recipe-card-media">
        <Link to={`/recipe/${meal.idMeal}`}>
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="recipe-card-image"
            loading="lazy"
          />
        </Link>
        {meal.mealType && <span className="category-badge">{meal.mealType}</span>}
      </div>

      <div className="recipe-card-body">
        <h3 className="recipe-card-title">
          <Link to={`/recipe/${meal.idMeal}`}>{meal.strMeal}</Link>
        </h3>
        {meal.strArea && <p className="recipe-origin">{meal.strArea}</p>}

        <div className="recipe-card-actions">
          <Link to={`/recipe/${meal.idMeal}`} className="btn btn-outline btn-sm">
            View Recipe
          </Link>
          <button
            type="button"
            className={`btn btn-sm ${isFavorite ? "btn-saved" : "btn-ghost"}`}
            onClick={handleFavoriteClick}
          >
            {isFavorite ? "Saved" : "Favorite"}
          </button>
        </div>

        <div className="recipe-card-planner">
          <select
            aria-label={`Day for ${meal.strMeal}`}
            className="select-input"
            value={day}
            onChange={(e) => {
              setDay(e.target.value);
              setFeedback("");
            }}
          >
            {DAYS_OF_WEEK.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <select
            aria-label={`Meal time for ${meal.strMeal}`}
            className="select-input"
            value={slot}
            onChange={(e) => {
              setSlot(e.target.value);
              setFeedback("");
            }}
          >
            {MEAL_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleAddClick}
            disabled={adding}
          >
            {adding ? "..." : "Add"}
          </button>
        </div>

        {feedback && <p className="card-feedback" role="status">{feedback}</p>}
      </div>
    </article>
  );
}

export default RecipeCard;
