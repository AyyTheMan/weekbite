# WeekBite — 3-Meal Weekly Planner & Grocery Receipt

**Live Application:** https://ayytheman.github.io/weekbite/  
**GitHub Repository:** https://github.com/AyyTheMan/weekbite  
**Course:** CPIT-405 — Internet Applications (React Single Page Application)

---

## Problem Statement & Target Audience
- **Problem:** Many university students and busy workers do not know what to cook during the week, leading to expensive last-minute fast food orders and buying excess groceries that go to waste.
- **Target Users:** University students, young professionals, and busy households who want a fast, structured way to organize weekly Breakfast, Lunch, and Dinner meals around their preferred cuisine.
- **Solution:** **WeekBite** lets users discover real Breakfast, Lunch, and Dinner dishes (authentic Saudi & Jeddah recipes + live dishes fetched from **TheMealDB API**), receive country-based recommendations (`Saudi`, `Egyptian`, `American`), organize a **7×3 Weekly Timetable**, and automatically generate a merged **Grocery Receipt** checklist.

---

## Key Features
- **Firebase Authentication & Country Preferences:** Split-screen Login and Registration with custom client-side JavaScript validation (email format, 6+ character password, password match, and required country selection stored via Firebase Auth + `localStorage`).
- **Protected Routes:** `/favorites`, `/planner`, and `/shopping-list` are guarded by `<ProtectedRoute>` and redirect unauthenticated visitors to `/login`.
- **Discover Dishes & TheMealDB API Integration:**
  - Live API fetching via `fetch()` + `async/await` (`lookup.php`, `search.php`, and `random.php` for the **Surprise Me** button) with loading, empty, and error states.
  - Clean 3-meal filtering (`All`, `Breakfast`, `Lunch`, `Dinner`) and keyboard-accessible search (`Enter` to search, `Escape` to reset).
  - **Spotlight Tabs:** Toggle between **Recommended (`{Country}`)** personalized picks and the **Most Popular Dishes** ranked leaderboard.
- **7×3 Weekly Timetable Matrix (`/planner`):**
  - Semantic HTML `<table>` mapping Sunday–Saturday against Breakfast, Lunch, and Dinner slots with configurable limits (`MAX_MEALS_PER_SLOT` and `MAX_MEALS_PER_WEEK` in `src/utils/mealHelpers.js`).
  - **Auto-Fill Week:** One-click planner generator that fills empty slots prioritizing the user's chosen country.
  - **Export & Import JSON:** Download your weekly plan as `weekbite-plan.json` or restore a saved plan anytime.
- **Auto-Generated Grocery Receipt (`/shopping-list`):**
  - Automatically combines all ingredients across every planned meal, merges duplicate items case-insensitively, tracks cart completion progress, supports adding/removing extra household items, and offers a one-click **Copy List** button.
- **Responsive Dark-Sidebar + Light-Workspace UI:** Built with plain semantic HTML5 and modular CSS3 (Flexbox, CSS Grid, CSS custom properties, `@media` queries) with full keyboard focus indicators and image `alt` text.

---

## Screenshots

### Home Workspace & Country Recommendations
![WeekBite Home Workspace](docs/home.png)

### Discover Dishes Menu
![WeekBite Horizontal Dish Cards](docs/home-dishes.png)

### Recipe Details & Planner Controls
![WeekBite Recipe Details](docs/recipe-details.png)

### 7×3 Weekly Timetable Matrix
![WeekBite Weekly Timetable](docs/planner.png)

### Auto-Generated Grocery Receipt
![WeekBite Grocery Receipt](docs/shopping-list.png)

### Split-Screen Login & Saved Favorites
![WeekBite Login](docs/login.png)
![WeekBite Favorites](docs/favorites.png)

---

## Tech Stack
- **Frontend:** React 19, Vite 6, JavaScript (ES6+), Semantic HTML5, Plain CSS3
- **Routing:** React Router v7 (`HashRouter`, `Routes`, `Route`, `Link`, `Navigate`, `useNavigate`, `useParams`, `useLocation`)
- **Authentication:** Firebase Authentication (Email/Password + `updateProfile`)
- **External API:** [TheMealDB REST API](https://www.themealdb.com/api.php)
- **Persistence:** Per-user browser `localStorage` + JSON Export/Import
- **Deployment:** GitHub Pages (`gh-pages`)

---

## Local Setup & Build Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AyyTheMan/weekbite.git
   cd weekbite
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the local development server:**
   ```bash
   npm run dev
   ```
4. **Create a production build:**
   ```bash
   npm run build
   ```
5. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```

---

## Project Structure
```text
weekbite/
├── docs/                       # Live screenshots embedded in README & report
├── public/images/              # Local dish photos for authentic Saudi recipes
├── src/
│   ├── components/             # Navbar (sidebar), RecipeCard, SearchBar, CategoryFilter, ProtectedRoute
│   ├── contexts/               # AuthContext.jsx (Firebase Auth + userCountry)
│   ├── data/                   # saudiRecipes.js (easy-to-edit dish list)
│   ├── pages/                  # Home, RecipeDetails, Favorites, MealPlanner, ShoppingList, Login, Signup, NotFound
│   ├── utils/                  # mealHelpers.js (API calls, Auto-Fill, Shopping List merger, limits)
│   ├── App.jsx                 # Global state, routes, localStorage sync
│   ├── App.css / index.css     # Responsive styles & CSS variables
│   └── firebase.js             # Firebase app & auth initialization
└── vite.config.js              # Vite config (base: "/weekbite/")
```

---

## Team Members
- **Ayman Khalid** — Frontend Architecture, React Components, GitHub Pages Deployment
- **Team Member 2** — Country Recommendations, Popularity Leaderboard & Testing
- **Team Member 3** — UI/UX Design, Documentation & Proposal Prototype
