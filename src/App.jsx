/**
 * File: src/App.jsx
 * Purpose: Main app component with routes, Firebase AuthProvider, shared state
 *          (favorites, 3-meal weekly plan, shopping list), and localStorage saving.
 */

import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";
import MealPlanner from "./pages/MealPlanner";
import ShoppingList from "./pages/ShoppingList";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import {
  MAX_MEALS_PER_SLOT,
  MAX_MEALS_PER_WEEK,
  createEmptyWeeklyPlan,
  normalizeWeeklyPlan,
  countPlannedMeals,
  extractIngredients,
  fetchRecipeById,
} from "./utils/mealHelpers";
import "./App.css";

// Small helper to safely load JSON from localStorage
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function AppContent() {
  const { user } = useAuth();

  const [favorites, setFavorites] = useState([]);
  const [weeklyPlan, setWeeklyPlan] = useState(createEmptyWeeklyPlan);
  const [checkedItems, setCheckedItems] = useState({});
  const [customItems, setCustomItems] = useState([]);
  const [loadedUid, setLoadedUid] = useState(null);

  // Load the logged-in user's saved data from localStorage
  useEffect(() => {
    if (!user) {
      setFavorites([]);
      setWeeklyPlan(createEmptyWeeklyPlan());
      setCheckedItems({});
      setCustomItems([]);
      setLoadedUid(null);
      return;
    }

    const uid = user.uid;
    setFavorites(loadJSON(`wb_favorites_${uid}`, []));
    setWeeklyPlan(normalizeWeeklyPlan(loadJSON(`wb_plan_v2_${uid}`, null)));
    setCheckedItems(loadJSON(`wb_checked_${uid}`, {}));
    setCustomItems(loadJSON(`wb_custom_${uid}`, []));
    setLoadedUid(uid);
  }, [user]);

  // Save data whenever it changes for the active user
  useEffect(() => {
    if (!user || loadedUid !== user.uid) return;
    const uid = user.uid;
    localStorage.setItem(`wb_favorites_${uid}`, JSON.stringify(favorites));
    localStorage.setItem(`wb_plan_v2_${uid}`, JSON.stringify(weeklyPlan));
    localStorage.setItem(`wb_checked_${uid}`, JSON.stringify(checkedItems));
    localStorage.setItem(`wb_custom_${uid}`, JSON.stringify(customItems));
  }, [favorites, weeklyPlan, checkedItems, customItems, user, loadedUid]);

  // Add or remove a recipe from Favorites
  function handleToggleFavorite(meal) {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.idMeal === meal.idMeal);
      return exists
        ? prev.filter((item) => item.idMeal !== meal.idMeal)
        : [meal, ...prev];
    });
  }

  // Assign a recipe to a specific Day + Meal Slot (Breakfast / Lunch / Dinner)
  async function handleAddToPlan(meal, day, slot) {
    const slotMeals = weeklyPlan[day]?.[slot] || [];

    if (slotMeals.some((item) => item.idMeal === meal.idMeal)) {
      return { ok: false, message: `Already in ${day} ${slot}.` };
    }

    // Check slot limit (change MAX_MEALS_PER_SLOT in mealHelpers.js)
    if (slotMeals.length >= MAX_MEALS_PER_SLOT) {
      return {
        ok: false,
        message: `${day} ${slot} is full (max ${MAX_MEALS_PER_SLOT}). Remove it first.`,
      };
    }

    // Check weekly limit (change MAX_MEALS_PER_WEEK in mealHelpers.js)
    if (countPlannedMeals(weeklyPlan) >= MAX_MEALS_PER_WEEK) {
      return {
        ok: false,
        message: `Weekly limit reached (max ${MAX_MEALS_PER_WEEK} meals).`,
      };
    }

    // Make sure full ingredients are present before saving to planner
    let fullMeal = meal;
    if (extractIngredients(meal).length === 0) {
      const fetched = await fetchRecipeById(meal.idMeal);
      if (fetched) fullMeal = fetched;
    }

    setWeeklyPlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: [...prev[day][slot], fullMeal],
      },
    }));

    return { ok: true, message: `Added to ${day} ${slot}!` };
  }

  // Remove a single recipe from a Day + Meal Slot
  function handleRemoveFromPlan(day, slot, mealId) {
    setWeeklyPlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: prev[day][slot].filter((m) => m.idMeal !== mealId),
      },
    }));
  }

  function handleClearWeek() {
    setWeeklyPlan(createEmptyWeeklyPlan());
  }

  function handleToggleChecked(key) {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleAddCustomItem(name, measure) {
    setCustomItems((prev) => [...prev, { id: String(Date.now()), name, measure }]);
  }

  function handleRemoveCustomItem(id) {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
  }

  const plannedCount = countPlannedMeals(weeklyPlan);

  return (
    <div className="app-shell">
      <Navbar favoritesCount={favorites.length} plannedCount={plannedCount} />

      <div className="app-body">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onAddToPlan={handleAddToPlan}
              />
            }
          />
          <Route
            path="/recipe/:id"
            element={
              <RecipeDetails
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onAddToPlan={handleAddToPlan}
              />
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToPlan={handleAddToPlan}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/planner"
            element={
              <ProtectedRoute>
                <MealPlanner
                  weeklyPlan={weeklyPlan}
                  onRemoveFromPlan={handleRemoveFromPlan}
                  onClearWeek={handleClearWeek}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/shopping-list"
            element={
              <ProtectedRoute>
                <ShoppingList
                  weeklyPlan={weeklyPlan}
                  checkedItems={checkedItems}
                  customItems={customItems}
                  onToggleChecked={handleToggleChecked}
                  onAddCustomItem={handleAddCustomItem}
                  onRemoveCustomItem={handleRemoveCustomItem}
                  onClearChecked={() => setCheckedItems({})}
                />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <footer className="site-footer">
        <div className="container footer-inner">
          <strong>WeekBite</strong>
          <span>Weekly meal planner for students &amp; busy weeks. Recipes powered by TheMealDB &amp; authentic Hijazi dishes.</span>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
