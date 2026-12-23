const RECIPES = [
  { name: "Tomato Omelette", servings: 2, time: 10, level: "Easy", diet: ["vegetarian", "gluten-free"],
    ingredients: ["eggs", "tomato", "onion", "butter"],
    steps: ["Dice the tomato and onion.", "Fry them in butter for 3 minutes.", "Pour in beaten eggs and cook until set, then fold."] },
  { name: "Garlic Butter Pasta", servings: 2, time: 20, level: "Easy", diet: ["vegetarian"],
    ingredients: ["pasta", "garlic", "butter", "parsley", "cheese"],
    steps: ["Boil the pasta until tender.", "Melt butter and fry minced garlic for 1 minute.", "Toss the pasta in, top with parsley and cheese."] }
];
const STAPLES = ["salt", "pepper", "oil", "olive oil", "water", "sugar"];
for (var i = 0; i < RECIPES.length; i++) {
  RECIPES[i].id = RECIPES[i].name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
