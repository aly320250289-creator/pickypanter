# PickyPantry — CNC111 Network and Web Programming Project (Unified Phase I & Phase II)

## Overview
PickyPantry is a responsive recipe discovery and management web application built for **E-JUST University — CNC111**. This unified repository includes both Phase I (client-side static architecture) and Phase II (XHTML 1.0 Strict, PHP backend, SQLite database, modular JavaScript, and data interchange).

## Project Structure
- `index.html`: Home page with search, categories, and trending recipes.
- `recipe.html`: Browse recipes with advanced multi-ingredient search and detail modal.
- `data_view.html`: Live JSON & XML data interchange and exports.
- `about.html`: Team information and project background.
- `contact.html`: Validated contact form.
- `css/style.css`: Unified external stylesheet with CSS variables and responsive rules.
- `js/`: Modular JavaScript files (`shared.js`, `script.js`, `recipe.js`, `contact.js`, `about.js`, `data_view.js`).
- `api/`: PHP backend endpoints (`db.php`, `recipes.php`, `contact.php`).
- `data/`: Seed data (`recipes.json`) and SQLite database (`pickypantry.db`).
- `docs/`: Project documentation and UML diagrams.

## How to Run
### Option 1: PHP Server (Phase II Recommended)
```bash
php -S localhost:8000
```
Then open `http://localhost:8000`.

### Option 2: XAMPP
Copy the project folder into `htdocs`, start Apache, and open `http://localhost/PickyPantry`.

### Option 3: Unified React & Web App Hub (AI Studio Preview)
Run `npm run dev` or view the integrated AI Studio preview at `http://localhost:3000` which provides a complete interactive management hub, code preview, and test runner.
