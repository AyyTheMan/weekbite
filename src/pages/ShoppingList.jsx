/**
 * File: src/pages/ShoppingList.jsx
 * Purpose: Protected auto-generated grocery list from all planned meals, with
 *          checkmarks, Clear Checked, and a validated form to add extra items.
 * Props: weeklyPlan, checkedItems, customItems, onToggleChecked,
 *        onAddCustomItem, onRemoveCustomItem, onClearChecked
 */

import { useState } from "react";
import { Link } from "react-router";
import { buildShoppingList, countPlannedMeals } from "../utils/mealHelpers";

function ShoppingList({
  weeklyPlan,
  checkedItems,
  customItems,
  onToggleChecked,
  onAddCustomItem,
  onRemoveCustomItem,
  onClearChecked,
}) {
  const [name, setName] = useState("");
  const [measure, setMeasure] = useState("");
  const [formError, setFormError] = useState("");

  const recipeItems = buildShoppingList(weeklyPlan);
  const totalPlanned = countPlannedMeals(weeklyPlan);

  const totalChecked =
    recipeItems.filter((i) => checkedItems[`r:${i.key}`]).length +
    customItems.filter((i) => checkedItems[`c:${i.id}`]).length;

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setFormError("Please enter an item name.");
      return;
    }
    onAddCustomItem(name.trim(), measure.trim());
    setName("");
    setMeasure("");
    setFormError("");
  }

  return (
    <main className="container page-section">
      <header className="page-header">
        <div>
          <h1 className="page-title">Shopping List</h1>
          <p className="page-subtitle">
            Automatically built from your weekly Breakfast, Lunch &amp; Dinner plan.
          </p>
        </div>

        <div className="header-actions">
          <Link to="/planner" className="btn btn-outline">Edit Plan</Link>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearChecked}
            disabled={totalChecked === 0}
          >
            Clear Checked ({totalChecked})
          </button>
        </div>
      </header>

      <div className="shopping-layout">
        <section className="detail-card">
          <h2 className="section-heading">Ingredients from your plan</h2>

          {totalPlanned === 0 ? (
            <div className="status-box">
              <p>No meals planned yet. Add dishes in your Meal Planner first.</p>
              <Link to="/planner" className="btn btn-primary btn-sm">Go to Meal Planner</Link>
            </div>
          ) : (
            <ul className="checklist">
              {recipeItems.map((item) => {
                const key = `r:${item.key}`;
                const checked = Boolean(checkedItems[key]);
                return (
                  <li key={item.key} className={`checklist-item ${checked ? "is-checked" : ""}`}>
                    <label className="checklist-label">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleChecked(key)}
                      />
                      <span className="checklist-name">{item.name}</span>
                      {item.displayMeasure && (
                        <span className="checklist-measure">{item.displayMeasure}</span>
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          )}

          {customItems.length > 0 && (
            <div className="custom-section">
              <h2 className="section-heading">Extra Items</h2>
              <ul className="checklist">
                {customItems.map((item) => {
                  const key = `c:${item.id}`;
                  const checked = Boolean(checkedItems[key]);
                  return (
                    <li key={item.id} className={`checklist-item ${checked ? "is-checked" : ""}`}>
                      <label className="checklist-label">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleChecked(key)}
                        />
                        <span className="checklist-name">{item.name}</span>
                        {item.measure && (
                          <span className="checklist-measure">{item.measure}</span>
                        )}
                      </label>
                      <button
                        type="button"
                        className="btn-remove"
                        onClick={() => onRemoveCustomItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        &times;
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        <aside className="detail-card">
          <h2 className="section-heading">Add Extra Item</h2>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="extra-name" className="form-label">Item Name</label>
              <input
                id="extra-name"
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formError) setFormError("");
                }}
                placeholder="e.g., Milk, Tamees, Dates"
              />
              {formError && <p className="field-error" role="alert">{formError}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="extra-measure" className="form-label">Amount (optional)</label>
              <input
                id="extra-measure"
                type="text"
                className="form-input"
                value={measure}
                onChange={(e) => setMeasure(e.target.value)}
                placeholder="e.g., 2 packs"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Add Item
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}

export default ShoppingList;
