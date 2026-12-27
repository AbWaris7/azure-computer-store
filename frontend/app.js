
const API_URL = "https://azure-computer-store-api-fzbphkfedjgpcvdn.westus3-01.azurewebsites.net/api/getComputer";

let allProducts = [];
let activeCategory = "All";

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const productsGrid = document.getElementById("productsGrid");
const categoryList = document.getElementById("categoryList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

// Load products from Azure Functions
async function loadProducts() {
    productsGrid.innerHTML = "<p>Loading products...</p>";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        allProducts = await response.json();

        renderCategories();
        displayProducts();

    } catch (error) {
        console.error("Error loading products:", error);
        productsGrid.innerHTML =
            "<p class='empty-state'>Unable to load products. Please try again.</p>";
    }
}

// Create category buttons from the actual database categories
function renderCategories() {
    categoryList.innerHTML = "";

    const categories = [
        "All",
        ...new Set(allProducts.map(product => product.category).filter(Boolean))
    ];

    categories.forEach(category => {
        const button = document.createElement("button");

        button.type = "button";
        button.className =
            category === activeCategory
                ? "category-button active"
                : "category-button";

        button.dataset.category = category;
        button.textContent =
            category === "All" ? "All products" : category;

        button.addEventListener("click", () => {
            activeCategory = category;
            renderCategories();
            displayProducts();
        });

        categoryList.appendChild(button);
    });
}

// Search, filter and sort products
function displayProducts() {
    const query = searchInput.value.toLowerCase().trim();

    let filtered = allProducts.filter(product => {
        const matchesSearch = [
            product.name,
            product.brand,
            product.category,
            product.description
        ].some(value => value?.toLowerCase().includes(query));

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    // Sorting
    switch (sortSelect.value) {
        case "price-low":
            filtered.sort((a, b) => a.price - b.price);
            break;

        case "price-high":
            filtered.sort((a, b) => b.price - a.price);
            break;

        case "name":
            filtered.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
            break;
    }

    productsGrid.innerHTML = "";

    resultCount.textContent =
        `${filtered.length} product${filtered.length === 1 ? "" : "s"} found`;

    emptyState.classList.toggle("hidden", filtered.length > 0);

    if (filtered.length === 0) {
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image || "";
        image.alt = product.name;
        image.loading = "lazy";

        const details = document.createElement("div");
        details.className = "product-info";

        const brand = document.createElement("p");
        brand.className = "product-brand";
        brand.textContent = product.brand || "";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description || "";

        const price = document.createElement("strong");
        price.textContent =
            `CHF ${Number(product.price).toFixed(2)}`;

        details.append(brand, name, description, price);
        card.append(image, details);

        productsGrid.appendChild(card);
    });
}

// Search when the user types
searchInput.addEventListener("input", displayProducts);

// Sort when the selection changes
sortSelect.addEventListener("change", displayProducts);

// Clear filters
document.getElementById("clearFiltersButton")
    .addEventListener("click", () => {
        searchInput.value = "";
        activeCategory = "All";
        sortSelect.value = "featured";

        renderCategories();
        displayProducts();
    });

// Start the application
loadProducts();
