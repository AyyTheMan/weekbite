/**
 * File: src/components/RecipeCard.jsx
 * Purpose: Compact horizontal menu-row dish card (photo on left, info + quick
 *          Day/Meal planner controls on right).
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
    <article className="recipe-row-card">
      <Link to={`/recipe/${meal.idMeal}`} className="recipe-row-thumb-link">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="recipe-row-thumb"
          loading="lazy"
        />
      </Link>

      <div className="recipe-row-content">
        <div className="recipe-row-top">
          <div className="recipe-row-meta">
            {meal.mealType && (
              <span className={`meal-chip chip-${meal.mealType.toLowerCase()}`}>
                {meal.mealType}
              </span>
            )}
            {meal.strArea && <span className="origin-chip">{meal.strArea}</span>}
          </div>

          <button
            type="button"
            className={`fav-toggle ${isFavorite ? "is-saved" : ""}`}
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? `Remove ${meal.strMeal} from favorites` : `Save ${meal.strMeal} to favorites`}
          >
            {isFavorite ? "Saved" : "Save"}
          </button>
        </div>

        <h3 className="recipe-card-title">
          <Link to={`/recipe/${meal.idMeal}`}>{meal.strMeal}</Link>
        </h3>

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
              <option key={d} value={d}>{d.slice(0, 3)}</option>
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
            className="btn btn-primary btn-sm"
            onClick={handleAddClick}
            disabled={adding}
          >
            {adding ? "..." : "+ Plan"}
          </button>
        </div>

        <div className="recipe-row-bottom">
          <Link to={`/recipe/${meal.idMeal}`} className="text-link small-link">
            Ingredients &amp; steps &rarr;
          </Link>
          {feedback && <span className="card-feedback" role="status">{feedback}</span>}
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;
