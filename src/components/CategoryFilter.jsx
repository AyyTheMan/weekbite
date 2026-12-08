/**
 * File: src/components/CategoryFilter.jsx
 * Purpose: Simple filter buttons for All, Breakfast, Lunch, and Dinner.
 * Props: categories (string[]), selected (string), onSelect (function)
 */

function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <section className="category-section" aria-label="Filter by meal time">
      <div className="category-pills" role="group" aria-label="Meal categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-pill ${selected === cat ? "is-active" : ""}`}
            aria-pressed={selected === cat}
            onClick={() => onSelect(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryFilter;
