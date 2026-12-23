/**
 * PickyPantry - Shared Utilities, Layout, Toast & Add-Recipe Modal
 * CNC111 Phase II - Modular JavaScript
 */

let recipeList = [];

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

async function api(url, options) {
    const res = await fetch(url, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
}

async function loadRecipes() {
    try {
        recipeList = await api("api/recipes.php");
    } catch (e) {
        // Fallback for static preview without PHP server running
        recipeList = [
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
            }
        ];
    }
}

function getAllRecipes() {
    return recipeList;
}

function showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

function renderHeader(activePage) {
    const header = document.getElementById("site-header");
    if (!header) return;
    header.innerHTML = `
        <div class="container nav-wrapper">
            <a href="index.html" class="brand">🍲 Picky<span>Pantry</span></a>
            <nav aria-label="Main Navigation">
                <ul id="nav-links">
                    <li><a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a></li>
                    <li><a href="recipe.html" class="${activePage === 'recipes' ? 'active' : ''}">Browse Recipes</a></li>
                    <li><a href="data_view.html" class="${activePage === 'data' ? 'active' : ''}">JSON &amp; XML</a></li>
                    <li><a href="about.html" class="${activePage === 'about' ? 'active' : ''}">About</a></li>
                    <li><a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
                    <li><button type="button" class="btn btn-primary" onclick="openAddRecipeModal()">+ Add Recipe</button></li>
                </ul>
            </nav>
        </div>
    `;
}

function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML = `
        <div class="container">
            <p>&copy; 2026 PickyPantry &mdash; E-JUST University | CNC111 Network and Web Programming Project (Phase II)</p>
        </div>
    `;
}

function injectAddRecipeModal() {
    if (document.getElementById("add-recipe-modal")) return;
    const modal = document.createElement("div");
    modal.id = "add-recipe-modal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
        <div class="modal-content">
            <button type="button" class="modal-close" onclick="closeAddRecipeModal()" aria-label="Close modal">&times;</button>
            <h2 style="margin-bottom: 1rem; color: var(--secondary);">Add a New Recipe</h2>
            <form id="add-recipe-form" novalidate="novalidate">
                <div class="form-group">
                    <label for="rec-title">Recipe Title *</label>
                    <input type="text" id="rec-title" placeholder="e.g. Garlic Butter Pasta" />
                    <span class="error-msg" id="err-rec-title">Title must be at least 3 characters (letters, numbers, spaces).</span>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="rec-category">Category *</label>
                        <select id="rec-category">
                            <option value="Main Course">Main Course</option>
                            <option value="Healthy">Healthy</option>
                            <option value="Quick & Easy">Quick &amp; Easy</option>
                            <option value="Breakfast">Breakfast</option>
                            <option value="Dessert">Dessert</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="rec-difficulty">Difficulty *</label>
                        <select id="rec-difficulty">
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="rec-time">Prep Time *</label>
                        <input type="text" id="rec-time" placeholder="e.g. 25 mins" />
                        <span class="error-msg" id="err-rec-time">Enter prep time like "25 mins" or "1 hour".</span>
                    </div>
                    <div class="form-group">
                        <label for="rec-servings">Servings *</label>
                        <input type="number" id="rec-servings" min="1" max="50" value="2" />
                        <span class="error-msg" id="err-rec-servings">Servings must be between 1 and 50.</span>
                    </div>
                </div>
                <div class="form-group">
                    <label for="rec-image">Image URL (optional)</label>
                    <input type="url" id="rec-image" placeholder="https://example.com/photo.jpg" />
                    <span class="error-msg" id="err-rec-image">Please enter a valid http/https image URL.</span>
                </div>
                <div class="form-group">
                    <label for="rec-desc">Short Description *</label>
                    <textarea id="rec-desc" rows="2" placeholder="Describe your dish..."></textarea>
                    <span class="error-msg" id="err-rec-desc">Description must be at least 10 characters.</span>
                </div>
                <div class="form-group">
                    <label for="rec-ingredients">Ingredients (one per line) *</label>
                    <textarea id="rec-ingredients" rows="4" placeholder="2 cups pasta&#10;3 cloves garlic&#10;2 tbsp butter"></textarea>
                    <span class="error-msg" id="err-rec-ingredients">Please list at least 2 ingredients.</span>
                </div>
                <div class="form-group">
                    <label for="rec-instructions">Instructions (one step per line) *</label>
                    <textarea id="rec-instructions" rows="4" placeholder="Boil pasta in salted water.&#10;Melt butter and sauté garlic."></textarea>
                    <span class="error-msg" id="err-rec-instructions">Please provide at least 2 instruction steps.</span>
                </div>
                <div style="display: flex; gap: 0.75rem; justify-content: flex-end;">
                    <button type="button" class="btn btn-outline" onclick="closeAddRecipeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Recipe</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("add-recipe-form").addEventListener("submit", handleAddRecipeSubmit);
}

function openAddRecipeModal() {
    injectAddRecipeModal();
    const modal = document.getElementById("add-recipe-modal");
    if (modal) modal.classList.add("open");
}

function closeAddRecipeModal() {
    const modal = document.getElementById("add-recipe-modal");
    if (modal) modal.classList.remove("open");
}

function toggleError(id, show) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("show", show);
}

async function handleAddRecipeSubmit(e) {
    e.preventDefault();
    const title = document.getElementById("rec-title").value.trim();
    const category = document.getElementById("rec-category").value;
    const difficulty = document.getElementById("rec-difficulty").value;
    const prepTime = document.getElementById("rec-time").value.trim();
    const servings = parseInt(document.getElementById("rec-servings").value, 10);
    const image = document.getElementById("rec-image").value.trim();
    const desc = document.getElementById("rec-desc").value.trim();
    const ingredientsRaw = document.getElementById("rec-ingredients").value.split("\n").map(s => s.trim()).filter(Boolean);
    const instructionsRaw = document.getElementById("rec-instructions").value.split("\n").map(s => s.trim()).filter(Boolean);

    const titleRegex = /^[a-zA-Z0-9\s,&'\-]{3,80}$/;
    const timeRegex = /^\d+\s*(min|mins|minute|minutes|hr|hrs|hour|hours)$/i;
    const urlRegex = /^https?:\/\/.+/i;

    let valid = true;
    const titleBad = !titleRegex.test(title);
    const timeBad = !timeRegex.test(prepTime);
    const servingsBad = isNaN(servings) || servings < 1 || servings > 50;
    const urlBad = image !== "" && !urlRegex.test(image);
    const descBad = desc.length < 10;
    const ingBad = ingredientsRaw.length < 2;
    const instBad = instructionsRaw.length < 2;

    toggleError("err-rec-title", titleBad);
    toggleError("err-rec-time", timeBad);
    toggleError("err-rec-servings", servingsBad);
    toggleError("err-rec-image", urlBad);
    toggleError("err-rec-desc", descBad);
    toggleError("err-rec-ingredients", ingBad);
    toggleError("err-rec-instructions", instBad);

    if (titleBad || timeBad || servingsBad || urlBad || descBad || ingBad || instBad) {
        valid = false;
    }

    if (!valid) {
        showToast("Please fix the highlighted validation errors.", "error");
        return;
    }

    try {
        await api("api/recipes.php", {
            method: "POST",
            body: JSON.stringify({ title, category, difficulty, prepTime, servings, image,
                description: desc, ingredients: ingredientsRaw, instructions: instructionsRaw })
        });
    } catch (err) {
        // Fallback local addition if PHP endpoint is not reachable in static preview
        recipeList.unshift({
            id: Date.now(),
            title, category, difficulty, prepTime, servings, rating: 5.0,
            image: image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
            description: desc, ingredients: ingredientsRaw, instructions: instructionsRaw, isUserAdded: true
        });
    }
    await loadRecipes();

    const form = document.getElementById("add-recipe-form");
    if (form) form.reset();
    closeAddRecipeModal();
    showToast(`"${title}" added successfully!`);

    if (typeof window.onRecipeAdded === "function") {
        window.onRecipeAdded();
    }
}

function createRecipeCardHTML(recipe) {
    const deleteBtn = recipe.isUserAdded
        ? `<button type="button" class="btn btn-danger" onclick="deleteUserRecipe(${recipe.id})">Delete</button>`
        : "";
    return `
        <article class="recipe-card">
            <img src="${escapeHTML(recipe.image)}" alt="${escapeHTML(recipe.title)}" loading="lazy" />
            <div class="recipe-body">
                <div class="recipe-meta">
                    <span class="badge ${recipe.isUserAdded ? 'user-badge' : ''}">${recipe.isUserAdded ? 'User Added' : escapeHTML(recipe.category)}</span>
                    <span>⏱ ${escapeHTML(recipe.prepTime)} &bull; ${escapeHTML(recipe.difficulty)}</span>
                </div>
                <h3>${escapeHTML(recipe.title)}</h3>
                <p>${escapeHTML(recipe.description)}</p>
                <div class="card-actions">
                    <a href="recipe.html?id=${recipe.id}" class="btn btn-primary" style="flex:1;">View Recipe</a>
                    ${deleteBtn}
                </div>
            </div>
        </article>
    `;
}

async function deleteUserRecipe(id) {
    if (!confirm("Are you sure you want to delete this recipe?")) return;
    try {
        await api(`api/recipes.php?id=${id}`, { method: "DELETE" });
        await loadRecipes();
        showToast("Recipe removed.");
        if (window.onRecipeAdded) window.onRecipeAdded();
    } catch (err) {
        recipeList = recipeList.filter(r => r.id !== id);
        showToast("Recipe removed.");
        if (window.onRecipeAdded) window.onRecipeAdded();
    }
}
