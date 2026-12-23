import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function registerServer(app: express.Express) {
  // API mock routes or static file servings for PickyPantry
  app.get('/api/recipes.php', (req, res) => {
    // Return sample recipes for preview
    res.json([
      {
        id: 1,
        title: "Authentic Egyptian Koshari",
        category: "Main Course",
        difficulty: "Medium",
        prepTime: "45 mins",
        servings: 4,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
        description: "Egypt's beloved national dish featuring layers of rice, brown lentils, pasta, crispy fried onions, chickpeas, and spicy tomato-vinegar sauce.",
        ingredients: ["1 cup brown lentils", "1 cup short-grain rice", "1 cup elbow macaroni", "1 can chickpeas", "2 onions"],
        instructions: ["Fry sliced onions.", "Boil lentils and rice.", "Simmer tomato sauce and assemble."],
        isUserAdded: false
      },
      {
        id: 2,
        title: "Creamy Garlic Tuscan Chicken",
        category: "Main Course",
        difficulty: "Easy",
        prepTime: "30 mins",
        servings: 4,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
        description: "Golden pan-seared chicken breasts simmered in a rich parmesan cream sauce with sun-dried tomatoes and fresh baby spinach.",
        ingredients: ["4 chicken breasts", "1 cup heavy cream", "Parmesan cheese", "Garlic", "Spinach"],
        instructions: ["Sear chicken.", "Make garlic cream sauce.", "Simmer chicken in sauce."],
        isUserAdded: false
      },
      {
        id: 3,
        title: "Mediterranean Quinoa Bowl",
        category: "Healthy",
        difficulty: "Easy",
        prepTime: "20 mins",
        servings: 2,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        description: "A refreshing, protein-packed bowl with fluffy quinoa, cucumber, cherry tomatoes, kalamata olives, feta, and lemon-herb dressing.",
        ingredients: ["Quinoa", "Cucumber", "Cherry tomatoes", "Olives", "Feta cheese"],
        instructions: ["Cook quinoa.", "Chop vegetables.", "Toss with dressing and feta."],
        isUserAdded: false
      }
    ]);
  });

  app.post('/api/contact.php', (req, res) => {
    res.status(201).json({ ok: true, message: 'Message saved successfully.' });
  });

  app.use(express.static(path.resolve(__dirname)));
}

// If run directly via tsx server.ts
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const app = express();
  app.use(express.json());
  registerServer(app);
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`PickyPantry server running on port ${PORT}`);
  });
}
