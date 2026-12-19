/**
 * File: src/App.jsx
 * Purpose: Main app component with routes, Firebase AuthProvider, shared state
 *          (favorites, 3-meal weekly plan, shopping list), Auto-Fill, Import/Export,
 *          and localStorage saving.
 */

import { useState, useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router";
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
  getPopularDishes,
  extractIngredients,
  fetchRecipeById,
  fetchAllRecipes,
  autoFillWeeklyPlan,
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
  const { user, userCountry } = useAuth();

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

    if (slotMeals.length >= MAX_MEALS_PER_SLOT) {
      return {
        ok: false,
        message: `${day} ${slot} is full (max ${MAX_MEALS_PER_SLOT}). Remove it first.`,
      };
    }

    if (countPlannedMeals(weeklyPlan) >= MAX_MEALS_PER_WEEK) {
      return {
        ok: false,
        message: `Weekly limit reached (max ${MAX_MEALS_PER_WEEK} meals).`,
      };
    }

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

  // Auto-fill empty weekly slots prioritizing the user's chosen country
  async function handleAutoFillWeek() {
    const recipes = await fetchAllRecipes();
    setWeeklyPlan((prev) => autoFillWeeklyPlan(prev, recipes, userCountry));
  }

  // Replace weekly plan from an imported JSON backup file
  function handleImportPlan(parsedPlan) {
    setWeeklyPlan(normalizeWeeklyPlan(parsedPlan));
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
  const popularStats = getPopularDishes(
    user && loadedUid === user.uid ? user.uid : null,
    user && loadedUid === user.uid ? weeklyPlan : null,
    5
  );

  return (
    <div className="app-shell">
      <Navbar favoritesCount={favorites.length} plannedCount={plannedCount} />

      <div className="app-workspace">
        <div className="app-body">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  favorites={favorites}
                  popularStats={popularStats}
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
                    onAutoFillWeek={handleAutoFillWeek}
                    onImportPlan={handleImportPlan}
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
          <div className="workspace-container footer-inner">
            <strong>WeekBite</strong>
            <span>3-Meal Weekly Planner &amp; Grocery Receipt &bull; Powered by TheMealDB</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
