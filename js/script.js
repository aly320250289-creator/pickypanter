/**
 * PickyPantry - Home Page Behavior
 */
document.addEventListener("DOMContentLoaded", async () => {
    renderHeader("home");
    renderFooter();
    await loadRecipes();
    renderTrendingRecipes();

    const searchForm = document.getElementById("hero-search-form");
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const qInput = document.getElementById("hero-search-input");
            const q = qInput ? qInput.value.trim() : "";
            window.location.href = `recipe.html?q=${encodeURIComponent(q)}`;
        });
    }

    window.onRecipeAdded = renderTrendingRecipes;
});

function renderTrendingRecipes() {
    const grid = document.getElementById("trending-grid");
    if (!grid) return;
    const recipes = getAllRecipes().slice(0, 6);
    grid.innerHTML = recipes.map(createRecipeCardHTML).join("");
}

function goToCategory(category) {
    window.location.href = `recipe.html?category=${encodeURIComponent(category)}`;
}
