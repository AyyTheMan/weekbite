/**
 * File: src/data/saudiRecipes.js
 * Purpose: Authentic Saudi Arabian & Jeddah (Hijazi) dishes with researched
 *          ingredients and proper naming.
 *
 * HOW TO ADD A NEW DISH (for live demo / DR quiz):
 * 1. Copy one recipe object below and paste it inside SAUDI_RECIPES.
 * 2. Give it a unique idMeal (e.g., "saudi-bukhari").
 * 3. Set mealType to "Breakfast", "Lunch", or "Dinner".
 * 4. Add its ingredients array and instructions, then save!
 */

const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const SAUDI_RECIPES = [
  // ===================== BREAKFAST =====================
  {
    idMeal: "saudi-masoub",
    strMeal: "Masoub",
    mealType: "Breakfast",
    strCategory: "Breakfast",
    strArea: "Saudi Arabian (Jeddah)",
    strMealThumb: img("masoub.jpg"),
    ingredients: [
      { name: "Ripe Bananas", measure: "3 large" },
      { name: "Whole-Wheat Flatbread", measure: "2 pieces" },
      { name: "Thick Cream (Qishta)", measure: "1/2 cup" },
      { name: "Natural Honey", measure: "3 tbsp" },
      { name: "Ghee", measure: "2 tbsp" },
      { name: "Crushed Roasted Nuts", measure: "2 tbsp" },
    ],
    strInstructions:
      "Finely chop or grind the whole-wheat flatbread and warm it briefly in a pan with melted ghee.\n" +
      "Mash the ripe bananas smoothly in a bowl, then fold in the warm toasted bread until well combined.\n" +
      "Transfer to a serving bowl, top with thick cream (qishta), drizzle generously with honey, and sprinkle crushed nuts on top.",
  },
  {
    idMeal: "saudi-foul-qilabah",
    strMeal: "Hijazi Foul Qilabah",
    mealType: "Breakfast",
    strCategory: "Breakfast",
    strArea: "Saudi Arabian (Jeddah)",
    strMealThumb: img("foul-qilabah.jpg"),
    ingredients: [
      { name: "Fava Beans (Canned)", measure: "2 cans" },
      { name: "Onion", measure: "1 medium, diced" },
      { name: "Garlic", measure: "2 cloves, minced" },
      { name: "Tomatoes", measure: "2 ripe, chopped" },
      { name: "Ground Cumin", measure: "1 tsp" },
      { name: "Olive Oil", measure: "2 tbsp" },
      { name: "Fresh Cilantro", measure: "2 tbsp, chopped" },
      { name: "Lemon Juice", measure: "1 tbsp" },
      { name: "Tamees Bread", measure: "1 loaf (for serving)" },
    ],
    strInstructions:
      "Heat olive oil in a pan over medium heat and saute the diced onion and minced garlic until soft and golden.\n" +
      "Add the chopped tomatoes and cook for 5 minutes until thickened, then stir in ground cumin, salt, and black pepper.\n" +
      "Add the rinsed fava beans with a splash of water, simmer for 6 minutes, and lightly mash with a spoon.\n" +
      "Serve hot topped with fresh cilantro, lemon juice, and a drizzle of olive oil alongside warm Tamees bread.",
  },

  // ===================== LUNCH =====================
  {
    idMeal: "saudi-chicken-kabsah",
    strMeal: "Chicken Kabsah",
    mealType: "Lunch",
    strCategory: "Lunch",
    strArea: "Saudi Arabian",
    strMealThumb: img("kabsah.jpg"),
    ingredients: [
      { name: "Whole Chicken", measure: "1 kg, cut into pieces" },
      { name: "Basmati Rice", measure: "3 cups, soaked" },
      { name: "Onions", measure: "2 large, chopped" },
      { name: "Tomatoes", measure: "3 medium, chopped" },
      { name: "Tomato Paste", measure: "2 tbsp" },
      { name: "Garlic", measure: "4 cloves, minced" },
      { name: "Dried Black Lime (Loomi)", measure: "2 whole" },
      { name: "Cinnamon Sticks", measure: "2 sticks" },
      { name: "Green Cardamom Pods", measure: "5 pods" },
      { name: "Whole Cloves", measure: "4 cloves" },
      { name: "Ground Cumin", measure: "1 tsp" },
      { name: "Ground Coriander", measure: "1 tsp" },
      { name: "Turmeric", measure: "1 tsp" },
      { name: "Ghee", measure: "3 tbsp" },
      { name: "Slivered Almonds", measure: "1/4 cup" },
      { name: "Raisins", measure: "1/4 cup" },
    ],
    strInstructions:
      "Heat ghee in a heavy pot and saute onions until golden brown. Add garlic, cinnamon sticks, cardamom, cloves, and bay leaves for 1 minute.\n" +
      "Stir in chopped tomatoes, tomato paste, cumin, coriander, turmeric, salt, and black pepper. Cook 4 minutes until rich.\n" +
      "Add chicken pieces, sear briefly, pour in 4.5 cups hot water with pierced loomi, and simmer covered for 25 to 30 minutes.\n" +
      "Remove cooked chicken and broil for 8 minutes until golden. Add drained basmati rice to the boiling broth, cover tightly, and steam on low for 20 minutes.\n" +
      "Serve the fluffy Kabsah rice topped with roasted chicken, pan-toasted almonds, raisins, and spicy tomato Daqoos.",
  },
  {
    idMeal: "saudi-sayadiyah",
    strMeal: "Jeddah Sayadiyah",
    mealType: "Lunch",
    strCategory: "Lunch",
    strArea: "Saudi Arabian (Jeddah)",
    strMealThumb: img("sayadiyah.jpg"),
    ingredients: [
      { name: "White Fish Fillets (Hamour)", measure: "800 g" },
      { name: "Basmati Rice", measure: "3 cups, soaked" },
      { name: "Onions", measure: "4 large, thinly sliced" },
      { name: "Cooking Oil", measure: "1/3 cup" },
      { name: "Ginger-Garlic Paste", measure: "1 tbsp" },
      { name: "Tomato Paste", measure: "1 tbsp" },
      { name: "Ground Cumin", measure: "1 tbsp" },
      { name: "Ground Coriander", measure: "1 tsp" },
      { name: "Ground Cinnamon", measure: "1 tsp" },
      { name: "Green Cardamom Pods", measure: "4 pods" },
      { name: "Pine Nuts", measure: "2 tbsp, toasted" },
      { name: "Lemon", measure: "1 (for serving)" },
    ],
    strInstructions:
      "Fry the sliced onions in oil over medium-high heat, stirring continuously until deeply caramelized dark brown (do not burn). Set a handful aside for garnish.\n" +
      "Add ginger-garlic paste, tomato paste, cumin, coriander, cinnamon, cardamom, and 4 cups water to the dark onions. Simmer 12 minutes to create rich brown broth, then strain.\n" +
      "Season the fish fillets with cumin, salt, and pepper, then pan-fry until golden and cooked through.\n" +
      "Cook the soaked basmati rice in the strained spiced onion broth on low heat for 18 to 20 minutes until tender.\n" +
      "Plate the amber Sayadiyah rice topped with the crispy fish, fried onion rings, toasted pine nuts, and tahini sauce.",
  },

  // ===================== DINNER =====================
  {
    idMeal: "saudi-saleeg",
    strMeal: "Hijazi Saleeg",
    mealType: "Dinner",
    strCategory: "Dinner",
    strArea: "Saudi Arabian (Jeddah)",
    strMealThumb: img("saleeg.jpg"),
    ingredients: [
      { name: "Whole Chicken", measure: "1 kg, quartered" },
      { name: "Short-Grain Egyptian Rice", measure: "2 cups, soaked" },
      { name: "Full-Fat Warm Milk", measure: "2 cups" },
      { name: "Ghee", measure: "3 tbsp" },
      { name: "Onion", measure: "1 medium, halved" },
      { name: "Green Cardamom Pods", measure: "5 pods" },
      { name: "Cinnamon Stick", measure: "1 stick" },
      { name: "Whole Cloves", measure: "3 cloves" },
      { name: "Mastic (Miski)", measure: "3 tiny pieces" },
      { name: "Bay Leaves", measure: "2 leaves" },
    ],
    strInstructions:
      "Simmer the chicken quarters in 8 cups of water with halved onion, cardamom, cinnamon stick, cloves, bay leaves, and salt for 40 minutes until tender.\n" +
      "Remove the chicken, brush with melted ghee and spices, and broil in the oven until golden and crisp.\n" +
      "Strain 5 to 6 cups of the hot broth into a pot, add the soaked short-grain rice, and simmer on medium-low for 20 to 25 minutes, stirring often until very soft.\n" +
      "Pour in the warm milk, ghee, and crushed mastic. Stir on low heat until creamy and velvety.\n" +
      "Spread onto a platter, top with the roasted chicken and a drizzle of hot ghee, and serve with fresh tomato Daqoos.",
  },
  {
    idMeal: "saudi-mutabbaq",
    strMeal: "Hijazi Mutabbaq",
    mealType: "Dinner",
    strCategory: "Dinner",
    strArea: "Saudi Arabian (Jeddah)",
    strMealThumb: img("mutabbaq.jpg"),
    ingredients: [
      { name: "Mutabbaq Pastry Sheets", measure: "6 sheets" },
      { name: "Minced Beef", measure: "250 g, cooked" },
      { name: "Eggs", measure: "3 large" },
      { name: "Leeks (Kurrat)", measure: "1 cup, finely chopped" },
      { name: "Tomato", measure: "1 small, finely diced" },
      { name: "Ground Cumin", measure: "1/2 tsp" },
      { name: "Ghee", measure: "2 tbsp (for pan-frying)" },
      { name: "Lemon", measure: "1 (cut into wedges)" },
    ],
    strInstructions:
      "In a bowl, beat the eggs and mix in the cooked minced beef, chopped leeks (kurrat), diced tomato, ground cumin, salt, and black pepper.\n" +
      "Lay out a thin pastry sheet, place a scoop of filling in the center, and fold all four edges inward to form a neat sealed square.\n" +
      "Heat a flat skillet over medium heat with a little ghee and place the mutabbaq seam-side down.\n" +
      "Pan-fry 3 to 4 minutes per side until golden and crispy. Slice into squares and serve hot with fresh lemon wedges.",
  },
];
