# WeekBite — Weekly Meal Planner & Shopping List

A simple, beginner-friendly React web app built for **CPIT-405** to help university students and busy workers plan **Breakfast, Lunch, and Dinner** across the week and automatically generate a shopping list.

## Problem & Solution
- **Problem:** Many students and employees don't know what to cook during the week, so they rely on fast food and buy excess ingredients.
- **Solution:** WeekBite lets users browse real Breakfast, Lunch, and Dinner dishes (authentic Saudi & Jeddah recipes + live recipes from TheMealDB API), save favorites, assign meals to a 7-day 3-meal planner, and automatically build a grocery checklist.

## Key Features
- **3 Meal Categories:** Filter by `All`, `Breakfast`, `Lunch`, and `Dinner`.
- **Authentic Saudi & Jeddah Dishes + TheMealDB API:** Includes Masoub, Hijazi Foul Qilabah, Chicken Kabsah, Jeddah Sayadiyah, Hijazi Saleeg, and Hijazi Mutabbaq alongside live dishes fetched from TheMealDB API (with automatic filtering of unwanted dishes).
- **7-Day × 3-Meal Weekly Planner:** Plan Breakfast, Lunch, and Dinner from Sunday to Saturday with configurable meal limits (`MAX_MEALS_PER_SLOT` and `MAX_MEALS_PER_WEEK` in `src/utils/mealHelpers.js`).
- **Auto-Generated Shopping List:** Combines duplicate ingredients from all planned meals into a checkable list with custom extra items.
- **Firebase Auth & Protected Routes:** Email/Password Sign Up & Login via Firebase Authentication, protecting `/favorites`, `/planner`, and `/shopping-list`.

## Easy Modifications Guide (For Presentation / DR Questions)
- **Add a new dish:** Open `src/data/saudiRecipes.js`, copy one recipe object, give it a unique `idMeal`, set `mealType` (`"Breakfast"`, `"Lunch"`, or `"Dinner"`), and save.
- **Change planner meal limits:** Open `src/utils/mealHelpers.js` and edit `MAX_MEALS_PER_SLOT` or `MAX_MEALS_PER_WEEK` at the top of the file.
- **Change days order or meal categories:** Edit `DAYS_OF_WEEK` or `MEAL_TYPES` in `src/utils/mealHelpers.js`.
- **Change theme colors:** Edit the CSS variables in `src/index.css`.

## Local Setup & Run
```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages
1. In `vite.config.js`, set `base: "/your-repo-name/"`.
2. Add your GitHub Pages domain (`username.github.io`) in Firebase Console → Authentication → Settings → Authorized domains.
3. Run:
```bash
npm run build
npm run deploy
```

## Team Members
- Member 1 — Role
- Member 2 — Role
- Member 3 — Role

## Screenshots
- Home Page: `![Home](docs/home.png)`
- Weekly Meal Planner: `![Planner](docs/planner.png)`
- Shopping List: `![Shopping List](docs/shopping-list.png)`
