/**
 * File: src/pages/MealPlanner.jsx
 * Purpose: Protected 7-day planner with 3 meal slots per day (Breakfast, Lunch, Dinner).
 * Props: weeklyPlan, onRemoveFromPlan, onClearWeek
 */

import { Link, useNavigate } from "react-router";
import {
  DAYS_OF_WEEK,
  MEAL_TYPES,
  MAX_MEALS_PER_WEEK,
  countPlannedMeals,
} from "../utils/mealHelpers";

function MealPlanner({ weeklyPlan, onRemoveFromPlan, onClearWeek }) {
  const navigate = useNavigate();
  const totalMeals = countPlannedMeals(weeklyPlan);

  function handleClear() {
    if (totalMeals === 0) return;
    if (window.confirm("Clear all meals from this week?")) {
      onClearWeek();
    }
  }

  return (
    <main className="container page-section">
      <header className="page-header">
        <div>
          <p className="hero-kicker">Breakfast &bull; Lunch &bull; Dinner</p>
          <h1 className="page-title">Weekly Meal Planner</h1>
          <p className="page-subtitle">
            {totalMeals} / {MAX_MEALS_PER_WEEK} meals planned this week.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleClear}
            disabled={totalMeals === 0}
          >
            Clear Week
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/shopping-list")}
          >
            Generate Shopping List
          </button>
        </div>
      </header>

      <section className="planner-grid" aria-label="Seven-day 3-meal planner">
        {DAYS_OF_WEEK.map((day) => (
          <article key={day} className="day-column">
            <h2 className="day-title">{day}</h2>

            {MEAL_TYPES.map((slot) => {
              const slotMeals = weeklyPlan[day]?.[slot] || [];
              return (
                <div key={slot} className="meal-slot">
                  <h3 className="meal-slot-label">{slot}</h3>

                  {slotMeals.length === 0 ? (
                    <p className="slot-empty">
                      Empty &mdash; <Link to="/" className="text-link">Add dish</Link>
                    </p>
                  ) : (
                    <ul className="day-meal-list">
                      {slotMeals.map((meal) => (
                        <li key={meal.idMeal} className="planner-meal-item">
                          <img
                            src={meal.strMealThumb}
                            alt={meal.strMeal}
                            className="planner-meal-thumb"
                          />
                          <Link to={`/recipe/${meal.idMeal}`} className="planner-meal-link">
                            {meal.strMeal}
                          </Link>
                          <button
                            type="button"
                            className="btn-remove"
                            onClick={() => onRemoveFromPlan(day, slot, meal.idMeal)}
                            aria-label={`Remove ${meal.strMeal} from ${day} ${slot}`}
                          >
                            &times;
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </article>
        ))}
      </section>
    </main>
  );
}

export default MealPlanner;
