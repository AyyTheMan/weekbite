/**
 * File: src/components/SearchBar.jsx
 * Purpose: Recipe search input with empty-input validation plus keyboard events
 *          (Enter to search, Escape to clear).
 * Props: query, onQueryChange, onSearch, onClear
 */

import { useState } from "react";

function SearchBar({ query, onQueryChange, onSearch, onClear }) {
  const [error, setError] = useState("");

  function submitSearch() {
    const trimmed = query.trim();
    if (!trimmed) {
      setError("Please type a dish name (like Kabsah, Masoub, or Pasta).");
      return;
    }
    setError("");
    onSearch(trimmed);
  }

  // Keyboard event handler: Enter searches, Escape clears
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      submitSearch();
    } else if (event.key === "Escape") {
      setError("");
      onClear();
    }
  }

  return (
    <section className="search-section" aria-label="Search recipes">
      <form
        className="search-form"
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch();
        }}
        noValidate
      >
        <label htmlFor="recipe-search" className="sr-only">
          Search recipes by name
        </label>

        <input
          id="recipe-search"
          type="text"
          className="form-input search-input"
          value={query}
          onChange={(e) => {
            onQueryChange(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search dishes (Kabsah, Sayadiyah, Salmon, Pancakes)..."
        />

        {query && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setError("");
              onClear();
            }}
          >
            Clear
          </button>
        )}

        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {error ? (
        <p className="field-error" role="alert">{error}</p>
      ) : (
        <p className="search-hint">Press Enter to search, or Esc to reset.</p>
      )}
    </section>
  );
}

export default SearchBar;
