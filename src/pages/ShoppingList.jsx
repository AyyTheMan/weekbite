/**
 * File: src/pages/ShoppingList.jsx
 * Purpose: Protected grocery checklist styled like a crisp supermarket receipt,
 *          auto-generated from the 7x3 weekly timetable, with progress bar,
 *          one-click Copy List button, and validated extra-item form.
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
  const [copied, setCopied] = useState(false);

  const recipeItems = buildShoppingList(weeklyPlan);
  const totalPlanned = countPlannedMeals(weeklyPlan);

  const totalCount = recipeItems.length + customItems.length;
  const totalChecked =
    recipeItems.filter((i) => checkedItems[`r:${i.key}`]).length +
    customItems.filter((i) => checkedItems[`c:${i.id}`]).length;
  const progressPct = totalCount > 0 ? Math.round((totalChecked / totalCount) * 100) : 0;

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

  // Copy remaining grocery items cleanly to clipboard for WhatsApp / Notes
  async function handleCopyReceipt() {
    const lines = ["WeekBite Grocery List:"];
    recipeItems.forEach((item) => {
      const mark = checkedItems[`r:${item.key}`] ? "[x]" : "[ ]";
      lines.push(`${mark} ${item.name}${item.displayMeasure ? ` - ${item.displayMeasure}` : ""}`);
    });
    customItems.forEach((item) => {
      const mark = checkedItems[`c:${item.id}`] ? "[x]" : "[ ]";
      lines.push(`${mark} ${item.name}${item.measure ? ` - ${item.measure}` : ""}`);
    });

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="workspace-container page-section">
      <header className="command-header">
        <div>
          <h1 className="page-title">Grocery Receipt</h1>
          <p className="page-subtitle">
            Auto-merged ingredients from your <span className="mono-num">{totalPlanned}</span> planned meals.
          </p>
        </div>

        <div className="header-actions">
          <Link to="/planner" className="btn btn-outline btn-sm">Edit Timetable</Link>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleCopyReceipt}
            disabled={totalCount === 0}
          >
            {copied ? "Copied!" : "Copy List"}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onClearChecked}
            disabled={totalChecked === 0}
          >
            Reset Checks ({totalChecked})
          </button>
        </div>
      </header>

      <div className="shopping-layout">
        {/* Thermal Receipt Card */}
        <section className="receipt-card" aria-label="Grocery receipt">
          <div className="receipt-top">
            <div>
              <p className="receipt-brand mono-num">WEEKBITE GROCERY TICKET</p>
              <p className="receipt-sub mono-num">
                {totalChecked} OF {totalCount} ITEMS IN CART ({progressPct}%)
              </p>
            </div>
            <div className="receipt-progress-track" aria-hidden="true">
              <div className="receipt-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {totalPlanned === 0 && customItems.length === 0 ? (
            <div className="receipt-empty">
              <p>Your receipt is empty. Plan at least one dish or use Auto-Fill Week first.</p>
              <Link to="/planner" className="btn btn-primary btn-sm">Go to Weekly Timetable</Link>
            </div>
          ) : (
            <>
              {recipeItems.length > 0 && (
                <>
                  <p className="receipt-divider mono-num">--- FROM WEEKLY PLAN ({recipeItems.length}) ---</p>
                  <ul className="receipt-list">
                    {recipeItems.map((item) => {
                      const key = `r:${item.key}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={item.key} className={`receipt-row ${checked ? "is-checked" : ""}`}>
                          <label className="checklist-label">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleChecked(key)}
                            />
                            <span className="checklist-name">{item.name}</span>
                            {item.displayMeasure && (
                              <span className="checklist-measure mono-num">{item.displayMeasure}</span>
                            )}
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}

              {customItems.length > 0 && (
                <>
                  <p className="receipt-divider mono-num">--- EXTRA ITEMS ({customItems.length}) ---</p>
                  <ul className="receipt-list">
                    {customItems.map((item) => {
                      const key = `c:${item.id}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={item.id} className={`receipt-row ${checked ? "is-checked" : ""}`}>
                          <label className="checklist-label">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleChecked(key)}
                            />
                            <span className="checklist-name">{item.name}</span>
                            {item.measure && (
                              <span className="checklist-measure mono-num">{item.measure}</span>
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
                </>
              )}
            </>
          )}
        </section>

        {/* Add Extra Item Side Form */}
        <aside className="detail-card">
          <h2 className="section-heading">Add Extra Item</h2>
          <p className="page-subtitle">Add drinks, bread, or snacks not tied to a recipe.</p>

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
                placeholder="e.g., Tamees bread, Milk, Dates"
              />
              {formError && <p className="field-error" role="alert">{formError}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="extra-measure" className="form-label">Quantity (optional)</label>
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
              Add to Receipt
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}

export default ShoppingList;
