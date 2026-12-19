/**
 * File: src/pages/MealPlanner.jsx
 * Purpose: Protected 7x3 Weekly Timetable Matrix (Rows = Days, Columns = Breakfast,
 *          Lunch, Dinner) with Auto-Fill Week, Export JSON, and Import JSON.
 * Props: weeklyPlan, onRemoveFromPlan, onClearWeek, onAutoFillWeek, onImportPlan
 */

import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import {
  DAYS_OF_WEEK,
  MEAL_TYPES,
  MAX_MEALS_PER_WEEK,
  countPlannedMeals,
} from "../utils/mealHelpers";

function MealPlanner({
  weeklyPlan,
  onRemoveFromPlan,
  onClearWeek,
  onAutoFillWeek,
  onImportPlan,
}) {
  const { userCountry } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [filling, setFilling] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const totalMeals = countPlannedMeals(weeklyPlan);

  function handleClear() {
    if (totalMeals === 0) return;
    if (window.confirm("Clear all meals from this week?")) {
      onClearWeek();
      setStatusMsg("Weekly timetable cleared.");
    }
  }

  // Option B feature: Auto-fill empty slots prioritizing user's country
  async function handleAutoFill() {
    setFilling(true);
    setStatusMsg("");
    try {
      await onAutoFillWeek();
      setStatusMsg(
        userCountry
          ? `Auto-filled empty slots prioritizing ${userCountry} dishes!`
          : "Auto-filled empty weekly slots!"
      );
    } catch {
      setStatusMsg("Could not auto-fill right now. Try again.");
    } finally {
      setFilling(false);
    }
  }

  // Option B feature: Export weekly plan to a downloadable JSON file
  function handleExportJSON() {
    const blob = new Blob([JSON.stringify(weeklyPlan, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "weekbite-plan.json";
    link.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Exported plan to weekbite-plan.json.");
  }

  // Option B feature: Import a previously exported JSON plan
  function handleImportFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        onImportPlan(parsed);
        setStatusMsg("Imported weekly plan from JSON!");
      } catch {
        setStatusMsg("Invalid JSON file. Please pick a valid WeekBite plan.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  return (
    <main className="workspace-container page-section">
      <header className="command-header">
        <div>
          <h1 className="page-title">Weekly Timetable</h1>
          <p className="page-subtitle">
            <span className="mono-num">{totalMeals} / {MAX_MEALS_PER_WEEK}</span> meals planned across Sunday to Saturday.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleAutoFill}
            disabled={filling || totalMeals >= MAX_MEALS_PER_WEEK}
          >
            {filling ? "Filling..." : "Auto-Fill Week"}
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleExportJSON}
            disabled={totalMeals === 0}
          >
            Export JSON
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="sr-only"
            aria-label="Import meal plan JSON"
          />

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleClear}
            disabled={totalMeals === 0}
          >
            Clear
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => navigate("/shopping-list")}
          >
            Open Grocery Receipt
          </button>
        </div>
      </header>

      {statusMsg && (
        <p className="banner-notice" role="status">{statusMsg}</p>
      )}

      {/* Real 7x3 Semantic HTML Timetable */}
      <div className="timetable-wrap">
        <table className="timetable">
          <thead>
            <tr>
              <th scope="col" className="day-col-head">Day</th>
              {MEAL_TYPES.map((slot) => (
                <th key={slot} scope="col">{slot}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS_OF_WEEK.map((day) => (
              <tr key={day}>
                <th scope="row" className="day-row-head">{day}</th>
                {MEAL_TYPES.map((slot) => {
                  const slotMeals = weeklyPlan[day]?.[slot] || [];
                  return (
                    <td key={slot} data-label={slot} className="timetable-cell">
                      {slotMeals.length === 0 ? (
                        <Link to="/" className="cell-empty-link">+ Add {slot.toLowerCase()}</Link>
                      ) : (
                        <ul className="cell-meal-list">
                          {slotMeals.map((meal) => (
                            <li key={meal.idMeal} className="cell-meal-chip">
                              <img
                                src={meal.strMealThumb}
                                alt={meal.strMeal}
                                className="cell-meal-thumb"
                              />
                              <Link to={`/recipe/${meal.idMeal}`} className="cell-meal-name">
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
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default MealPlanner;
