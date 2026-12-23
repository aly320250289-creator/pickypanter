/** PickyPantry - AJAX with JSON and XML from the PHP server */
document.addEventListener("DOMContentLoaded", () => {
    renderHeader("data");
    renderFooter();
    refreshDataViews();
    window.onRecipeAdded = refreshDataViews;
});

function show(type, text, count) {
    const el = document.getElementById(`${type}-preview`);
    const status = document.getElementById(`${type}-status`);
    if (el) el.textContent = text;
    if (status) status.textContent = `Parsed ${count} recipes from the server`;
}

async function refreshDataViews() {
    try {
        const json = await (await fetch("api/recipes.php")).text();
        show("json", json, JSON.parse(json).length);
        const xml = await (await fetch("api/recipes.php?format=xml")).text();
        const doc = new DOMParser().parseFromString(xml, "application/xml");
        show("xml", xml, doc.getElementsByTagName("recipe").length);
    } catch (e) {
        showToast("Could not load data from the server.", "error");
    }
}

function downloadFile(filename, type) {
    const previewEl = document.getElementById(`${type}-preview`);
    if (!previewEl) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([previewEl.textContent]));
    a.download = filename;
    a.click();
}

function downloadJSON() { downloadFile("recipes.json", "json"); }
function downloadXML() { downloadFile("recipes.xml", "xml"); }
