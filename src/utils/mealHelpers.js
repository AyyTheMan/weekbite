/**
 * File: src/utils/mealHelpers.js
 * Purpose: Simple app settings, TheMealDB API calls, banned-name filtering,
 *          3-meal weekly planner helpers, and shopping list builder.
 *
 * EASY SETTINGS FOR LIVE DEMO / DR MODIFICATIONS:
 *   - Change MAX_MEALS_PER_SLOT or MAX_MEALS_PER_WEEK below to set planner limits.
 *   - Change MEAL_TYPES or DAYS_OF_WEEK to customize planner slots or day order.
 */

import { SAUDI_RECIPES } from "../data/saudiRecipes";

// ==================== EASY SETTINGS ====================
export const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner"];
export const FILTER_CATEGORIES = ["All", ...MEAL_TYPES];

// Supported countries for signup & dish recommendations
export const COUNTRIES = ["Saudi", "Egyptian", "American"];

// Planner limits — change these numbers anytime to enforce stricter limits!
export const MAX_MEALS_PER_SLOT = 1; // e.g., 1 dish per Breakfast/Lunch/Dinner slot
export const MAX_MEALS_PER_WEEK = 21; // e.g., 21 total meals max across the whole week

// ==================== FILTERING BAD / SLOP NAMES ====================
// Any TheMealDB dish matching these names is automatically hidden.
const BANNED_DISH_NAMES = [
  "flan",
  "ezme",
  "jajek",
  "asado",
  "migas",
  "cacik",
  "locro",
  "grits",
  "arepa",
  "firni",
  "corba",
  "borsch",
  "borscht",
  "kumpir",
  "bistek",
  "seswaa",
  "faina",
];

// Curated everyday halal-friendly dishes fetched LIVE from TheMealDB API
const CURATED_API_MEALS = [
  // Breakfast
  { id: "53215", mealType: "Breakfast" }, // Shakshouka
  { id: "52854", mealType: "Breakfast" }, // Pancakes
  { id: "53331", mealType: "Breakfast" }, // Oatmeal Pancakes
  { id: "53076", mealType: "Breakfast" }, // Bread Omelette
  { id: "53026", mealType: "Breakfast" }, // Tamiya (Egyptian)
  // Lunch
  { id: "53064", mealType: "Lunch" }, // Fettuccine Alfredo
  { id: "52959", mealType: "Lunch" }, // Baked Salmon with Fennel & Tomatoes
  { id: "52850", mealType: "Lunch" }, // Chicken Couscous
  { id: "53085", mealType: "Lunch" }, // 15-Minute Chicken & Halloumi Burgers
  { id: "53027", mealType: "Lunch" }, // Koshari (Egyptian)
  // Dinner
  { id: "53218", mealType: "Dinner" }, // Chicken Shawarma with Garlic Yoghurt Sauce
  { id: "52819", mealType: "Dinner" }, // Cajun Spiced Fish Tacos
  { id: "52960", mealType: "Dinner" }, // Salmon Avocado Salad
  { id: "52818", mealType: "Dinner" }, // Chicken Fajita Mac and Cheese
  { id: "53029", mealType: "Dinner" }, // Mulukhiyah (Egyptian)
];

/**
 * Checks whether a meal from TheMealDB should be kept (not on the banned list).
 */
export function isAllowedMeal(meal) {
  if (!meal || !meal.strMeal) return false;
  const lower = meal.strMeal.toLowerCase();

  // Hide TheMealDB's inaccurate "kabse" since we include authentic Chicken Kabsah
  if (lower === "kabse") return false;

  return !BANNED_DISH_NAMES.some((bad) => lower.includes(bad));
}

// Clean short display names for overly wordy TheMealDB dish titles
const CLEAN_API_NAMES = {
  53085: "Chicken & Halloumi Burgers",
  53218: "Chicken Shawarma",
  52959: "Baked Salmon",
  53331: "Oatmeal Pancakes",
  53076: "Bread Omelette",
  52819: "Cajun Fish Tacos",
};

/**
 * Maps TheMealDB area names (e.g. "Saudi Arabian", "United States", "Egyptian")
 * to our simple country names ("Saudi", "Egyptian", "American").
 */
export function normalizeOrigin(area = "") {
  const lower = area.trim().toLowerCase();
  if (lower.includes("saudi")) return "Saudi";
  if (lower.includes("egypt")) return "Egyptian";
  if (lower === "american" || lower === "united states") return "American";
  return area.trim();
}

/**
 * Returns recipes whose origin matches the user's chosen country.
 */
export function getRecommendedRecipes(meals, country) {
  if (!country) return [];
  const target = normalizeOrigin(country);
  return meals.filter((meal) => normalizeOrigin(meal.strArea) === target);
}

/**
 * Normalizes a meal object from TheMealDB so it always has a clean name and a
 * Breakfast / Lunch / Dinner mealType.
 */
export function normalizeApiMeal(meal, forcedMealType = "") {
  let cleanName = CLEAN_API_NAMES[meal.idMeal] || (meal.strMeal || "").trim();
  if (cleanName.toLowerCase() === "kabse") {
    cleanName = "Kabsah";
  }

  let mealType = forcedMealType || meal.mealType;
  if (!mealType) {
    const cat = (meal.strCategory || "").toLowerCase();
    if (cat === "breakfast") mealType = "Breakfast";
    else if (cat === "seafood" || cat === "vegetarian" || cat === "side")
      mealType = "Dinner";
    else mealType = "Lunch";
  }

  return {
    ...meal,
    strMeal: cleanName,
    strArea: normalizeOrigin(meal.strArea),
    mealType,
  };
}

// ==================== API FETCHING (THEMEALDB) ====================
/**
 * Fetches our curated everyday recipes live from TheMealDB and combines them
 * with our authentic Saudi & Jeddah recipes.
 */
export async function fetchAllRecipes() {
  const requests = CURATED_API_MEALS.map(async ({ id, mealType }) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data.meals && data.meals[0];
    return raw && isAllowedMeal(raw) ? normalizeApiMeal(raw, mealType) : null;
  });

  const apiMeals = (await Promise.all(requests)).filter(Boolean);
  return [...SAUDI_RECIPES, ...apiMeals];
}

/**
 * Searches both our local Saudi/Jeddah recipes and TheMealDB live API.
 */
export async function searchRecipes(query) {
  const lower = query.trim().toLowerCase();

  // 1. Match authentic Saudi/Jeddah recipes first
  const localMatches = SAUDI_RECIPES.filter(
    (meal) =>
      meal.strMeal.toLowerCase().includes(lower) ||
      meal.mealType.toLowerCase().includes(lower)
  );

  // 2. Search TheMealDB live API and remove any banned slop dishes
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
      query.trim()
    )}`
  );
  if (!res.ok) {
    throw new Error("Could not reach TheMealDB right now. Please try again.");
  }

  const data = await res.json();
  const apiMatches = (data.meals || [])
    .filter(isAllowedMeal)
    .map((meal) => normalizeApiMeal(meal));

  return [...localMatches, ...apiMatches];
}

/**
 * Finds a single recipe by ID (checks local Saudi/Jeddah recipes first, then TheMealDB).
 */
export async function fetchRecipeById(id) {
  const local = SAUDI_RECIPES.find((meal) => meal.idMeal === id);
  if (local) return local;

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(
      id
    )}`
  );
  if (!res.ok) {
    throw new Error("Could not load recipe details from TheMealDB.");
  }

  const data = await res.json();
  const raw = data.meals && data.meals[0];
  return raw ? normalizeApiMeal(raw) : null;
}

/**
 * Fetches one random allowed meal live from TheMealDB (for the "Surprise Me" button).
 */
export async function fetchRandomRecipe() {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
    if (!res.ok) throw new Error("Could not fetch a random dish right now.");
    const data = await res.json();
    const raw = data.meals && data.meals[0];
    if (raw && isAllowedMeal(raw)) {
      return normalizeApiMeal(raw);
    }
  }
  return SAUDI_RECIPES[0];
}

/**
 * Smartly fills empty Breakfast, Lunch, and Dinner slots across the week,
 * prioritizing dishes from the user's chosen country first while respecting limits.
 */
export function autoFillWeeklyPlan(currentPlan, allRecipes, userCountry = "") {
  const next = normalizeWeeklyPlan(currentPlan);
  let total = countPlannedMeals(next);

  const countryTarget = normalizeOrigin(userCountry);
  const pools = {};

  MEAL_TYPES.forEach((slot) => {
    const slotRecipes = allRecipes.filter((m) => m.mealType === slot);
    const matching = countryTarget
      ? slotRecipes.filter((m) => normalizeOrigin(m.strArea) === countryTarget)
      : [];
    const others = slotRecipes.filter(
      (m) => !matching.some((x) => x.idMeal === m.idMeal)
    );
    pools[slot] = [...matching, ...others];
  });

  const cursors = { Breakfast: 0, Lunch: 0, Dinner: 0 };

  DAYS_OF_WEEK.forEach((day) => {
    MEAL_TYPES.forEach((slot) => {
      if (total >= MAX_MEALS_PER_WEEK) return;
      if (next[day][slot].length >= MAX_MEALS_PER_SLOT) return;

      const list = pools[slot];
      if (!list || list.length === 0) return;

      const pick = list[cursors[slot] % list.length];
      cursors[slot] += 1;

      next[day][slot] = [...next[day][slot], pick];
      total += 1;
    });
  });

  return next;
}

// ==================== 3-MEAL WEEKLY PLANNER HELPERS ====================
/**
 * Creates an empty 7-day plan where each day has Breakfast, Lunch, and Dinner arrays.
 */
export function createEmptyWeeklyPlan() {
  const plan = {};
  DAYS_OF_WEEK.forEach((day) => {
    plan[day] = { Breakfast: [], Lunch: [], Dinner: [] };
  });
  return plan;
}

/**
 * Safely normalizes saved localStorage data into the 7-day x 3-meal format.
 */
export function normalizeWeeklyPlan(saved) {
  const plan = createEmptyWeeklyPlan();
  if (!saved || typeof saved !== "object") return plan;

  DAYS_OF_WEEK.forEach((day) => {
    const dayData = saved[day];
    if (dayData && typeof dayData === "object" && !Array.isArray(dayData)) {
      MEAL_TYPES.forEach((slot) => {
        if (Array.isArray(dayData[slot])) {
          plan[day][slot] = dayData[slot];
        }
      });
    }
  });

  return plan;
}

/**
 * Counts total planned meals across all 7 days and 3 meal slots.
 */
export function countPlannedMeals(weeklyPlan) {
  let total = 0;
  DAYS_OF_WEEK.forEach((day) => {
    MEAL_TYPES.forEach((slot) => {
      total += weeklyPlan[day]?.[slot]?.length || 0;
    });
  });
  return total;
}

/**
 * Computes the most popular dishes based on what users added to their meal planners.
 * Reads all saved `wb_plan_v2_*` plans in localStorage and uses the active user's
 * live `currentPlan` so the statistics update immediately.
 */
export function getPopularDishes(currentUid = null, currentPlan = null, limit = 5) {
  const counts = {};
  let totalAdded = 0;

  function tallyPlan(plan) {
    if (!plan || typeof plan !== "object") return;
    DAYS_OF_WEEK.forEach((day) => {
      MEAL_TYPES.forEach((slot) => {
        const meals = plan[day]?.[slot];
        if (!Array.isArray(meals)) return;
        meals.forEach((meal) => {
          if (!meal || !meal.idMeal) return;
          totalAdded += 1;
          if (!counts[meal.idMeal]) {
            counts[meal.idMeal] = {
              idMeal: meal.idMeal,
              strMeal: meal.strMeal || "Untitled Dish",
              strMealThumb: meal.strMealThumb || "",
              count: 0,
            };
          }
          counts[meal.idMeal].count += 1;
        });
      });
    });
  }

  const activeKey = currentUid ? `wb_plan_v2_${currentUid}` : null;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith("wb_plan_v2_")) continue;
    if (activeKey && key === activeKey) continue;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      tallyPlan(saved);
    } catch {
      // Ignore invalid localStorage entries
    }
  }

  if (currentUid && currentPlan) {
    tallyPlan(currentPlan);
  }

  const dishes = Object.values(counts)
    .sort((a, b) => b.count - a.count || a.strMeal.localeCompare(b.strMeal))
    .slice(0, limit);

  return { dishes, totalAdded };
}

// ==================== INGREDIENTS & SHOPPING LIST ====================
/**
 * Extracts ingredients from either a local Saudi recipe (`meal.ingredients`)
 * or a TheMealDB API recipe (`strIngredient1..20` / `strMeasure1..20`).
 */
export function extractIngredients(meal) {
  if (!meal) return [];

  if (Array.isArray(meal.ingredients)) {
    return meal.ingredients;
  }

  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = (meal[`strIngredient${i}`] || "").trim();
    const measure = (meal[`strMeasure${i}`] || "").trim();
    if (name) {
      list.push({ name, measure });
    }
  }
  return list;
}

/**
 * Combines all ingredients across every planned meal in the 7-day x 3-meal planner.
 * Duplicate ingredients are merged case-insensitively.
 */
export function buildShoppingList(weeklyPlan) {
  const map = {};

  DAYS_OF_WEEK.forEach((day) => {
    MEAL_TYPES.forEach((slot) => {
      const meals = weeklyPlan[day]?.[slot] || [];
      meals.forEach((meal) => {
        extractIngredients(meal).forEach(({ name, measure }) => {
          const key = name.toLowerCase();
          if (!map[key]) {
            map[key] = {
              key,
              name: name.charAt(0).toUpperCase() + name.slice(1),
              measures: [],
            };
          }
          if (measure) map[key].measures.push(measure);
        });
      });
    });
  });

  return Object.values(map)
    .map((item) => ({
      key: item.key,
      name: item.name,
      displayMeasure: item.measures.join(" + "),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// ==================== FIREBASE AUTH ERROR HELPER ====================
export function formatAuthError(error) {
  const code = error?.code || "";
  if (code === "auth/invalid-email") return "Please enter a valid email address.";
  if (code === "auth/email-already-in-use")
    return "An account with this email already exists.";
  if (code === "auth/weak-password")
    return "Password must be at least 6 characters.";
  if (
    code === "auth/user-not-found" ||
    code === "auth/wrong-password" ||
    code === "auth/invalid-credential"
  ) {
    return "Incorrect email or password.";
  }
  if (code === "auth/network-request-failed")
    return "Network error. Check your internet connection.";
  return "Authentication failed. Please try again.";
}
