const products = [
    {
        id: 1, name: "MacBook Pro 14", category: "Laptop", price: 1899,
        description: "A powerful laptop for demanding creative and professional work.",
        emoji: "💻", badge: "Popular",
        specs: { Processor: "Apple M-series", Memory: "16 GB", Storage: "512 GB SSD", Display: "14-inch" }
    },
    {
        id: 2, name: "Dell XPS 15", category: "Laptop", price: 1599,
        description: "A premium laptop with a crisp display and strong performance.",
        emoji: "💻", badge: "Premium",
        specs: { Processor: "Intel Core i7", Memory: "16 GB", Storage: "1 TB SSD", Display: "15-inch" }
    },
    {
        id: 3, name: "HP EliteBook 840", category: "Laptop", price: 1299,
        description: "A practical business laptop for everyday office work.",
        emoji: "🖥️", badge: "",
        specs: { Processor: "Intel Core i5", Memory: "16 GB", Storage: "512 GB SSD", Display: "14-inch" }
    },
    {
        id: 4, name: "Lenovo ThinkPad E14", category: "Laptop", price: 999,
        description: "A reliable work laptop with a comfortable keyboard.",
        emoji: "💻", badge: "Value",
        specs: { Processor: "AMD Ryzen 5", Memory: "16 GB", Storage: "512 GB SSD", Display: "14-inch" }
    },
    {
        id: 5, name: "Gaming Desktop Pro", category: "Desktop", price: 1999,
        description: "A high-performance desktop for gaming and demanding tasks.",
        emoji: "🖥️", badge: "Gaming",
        specs: { Processor: "AMD Ryzen 7", Memory: "32 GB", Storage: "1 TB SSD", Graphics: "Dedicated GPU" }
    },
    {
        id: 6, name: "Office Desktop", category: "Desktop", price: 899,
        description: "A straightforward desktop computer for home and office.",
        emoji: "🖥️", badge: "",
        specs: { Processor: "Intel Core i5", Memory: "16 GB", Storage: "512 GB SSD", Graphics: "Integrated" }
    },
    {
        id: 7, name: "Mechanical Keyboard", category: "Accessory", price: 119,
        description: "A comfortable mechanical keyboard for work and gaming.",
        emoji: "⌨️", badge: "",
        specs: { Connection: "USB-C", Layout: "Full size", Lighting: "Backlit" }
    },
    {
        id: 8, name: "Wireless Mouse", category: "Accessory", price: 59,
        description: "A precise wireless mouse for your everyday setup.",
        emoji: "🖱️", badge: "",
        specs: { Connection: "Wireless", Battery: "Rechargeable", Buttons: "6" }
    },
    {
        id: 9, name: "27-inch Monitor", category: "Accessory", price: 279,
        description: "A large monitor for comfortable work and entertainment.",
        emoji: "🖥️", badge: "New",
        specs: { Display: "27-inch", Resolution: "QHD", Refresh: "100 Hz" }
    }
];

const cart = new Map();
let activeCategory = "All";
let toastTimeout;

const elements = {
    grid: document.getElementById("productsGrid"),
    search: document.getElementById("searchInput"),
    sort: document.getElementById("sortSelect"),
    categories: document.getElementById("categoryList"),
    resultCount: document.getElementById("resultCount"),
    emptyState: document.getElementById("emptyState"),
    cartCount: document.getElementById("cartCount"),
    cartDrawer: document.getElementById("cartDrawer"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    cartItems: document.getElementById("cartItems"),
    cartEmpty: document.getElementById("cartEmpty"),
    cartFooter: document.getElementById("cartFooter"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    productDialog: document.getElementById("productDialog"),
    productDialogContent: document.getElementById("productDialogContent"),
    checkoutDialog: document.getElementById("checkoutDialog"),
    checkoutTotal: document.getElementById("checkoutTotal"),
    toast: document.getElementById("toast")
};

function formatPrice(amount) {
    return new Intl.NumberFormat("de-CH", {
        style: "currency",
        currency: "CHF"
    }).format(amount);
}

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("computerStoreCart") || "[]");
        savedCart.forEach(([id, quantity]) => {
            if (products.some(product => product.id === Number(id)) && Number(quantity) > 0) {
                cart.set(Number(id), Number(quantity));
            }
        });
    } catch (error) {
        console.warn("Could not restore the saved cart.", error);
    }
}

function saveCart() {
    localStorage.setItem("computerStoreCart", JSON.stringify([...cart.entries()]));
}

function renderProducts() {
    const query = elements.search.value.trim().toLowerCase();
    let visibleProducts = products.filter(product => {
        const matchesCategory = activeCategory === "All" || product.category === activeCategory;
        const searchableText = `${product.name} ${product.category} ${product.description}`.toLowerCase();
        return matchesCategory && searchableText.includes(query);
    });

    switch (elements.sort.value) {
        case "price-low":
            visibleProducts.sort((a, b) => a.price - b.price);
            break;
        case "price-high":
            visibleProducts.sort((a, b) => b.price - a.price);
            break;
        case "name":
            visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    elements.resultCount.textContent = `${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"}`;
    elements.grid.replaceChildren();
    elements.emptyState.classList.toggle("hidden", visibleProducts.length > 0);

    visibleProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const visual = document.createElement("div");
        visual.className = "product-visual";
        const emoji = document.createElement("span");
        emoji.className = "product-emoji";
        emoji.textContent = product.emoji;
        visual.appendChild(emoji);

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.badge || product.category;
        visual.appendChild(category);

        const info = document.createElement("div");
        info.className = "product-info";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const detailsButton = document.createElement("button");
        detailsButton.className = "details-button";
        detailsButton.type = "button";
        detailsButton.textContent = "Details";
        detailsButton.addEventListener("click", () => showProductDetails(product.id));

        const addButton = document.createElement("button");
        addButton.className = "add-button";
        addButton.type = "button";
        addButton.textContent = "Add +";
        addButton.addEventListener("click", () => addToCart(product.id));

        actions.append(detailsButton, addButton);
        bottom.append(price, actions);
        info.append(title, description, bottom);
        card.append(visual, info);
        elements.grid.appendChild(card);
    });
}

function addToCart(productId) {
    cart.set(productId, (cart.get(productId) || 0) + 1);
    saveCart();
    renderCart();
    showToast("Product added to your cart.");
}

function changeQuantity(productId, change) {
    const nextQuantity = (cart.get(productId) || 0) + change;
    if (nextQuantity <= 0) {
        cart.delete(productId);
    } else {
        cart.set(productId, nextQuantity);
    }
    saveCart();
    renderCart();
}

function removeFromCart(productId) {
    cart.delete(productId);
    saveCart();
    renderCart();
}

function renderCart() {
    const totalItems = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
    const subtotal = [...cart.entries()].reduce((sum, [id, quantity]) => {
        const product = products.find(item => item.id === id);
        return sum + (product ? product.price * quantity : 0);
    }, 0);

    elements.cartCount.textContent = totalItems;
    elements.cartSubtotal.textContent = formatPrice(subtotal);
    elements.cartItems.replaceChildren();

    const isEmpty = cart.size === 0;
    elements.cartEmpty.classList.toggle("hidden", !isEmpty);
    elements.cartFooter.classList.toggle("hidden", isEmpty);

    cart.forEach((quantity, id) => {
        const product = products.find(item => item.id === id);
        if (!product) return;

        const item = document.createElement("div");
        item.className = "cart-item";

        const visual = document.createElement("div");
        visual.className = "cart-item-visual";
        visual.textContent = product.emoji;

        const info = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = product.name;
        const price = document.createElement("div");
        price.className = "cart-item-price";
        price.textContent = formatPrice(product.price * quantity);

        const controls = document.createElement("div");
        controls.className = "quantity-control";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
        decrease.addEventListener("click", () => changeQuantity(id, -1));

        const count = document.createElement("span");
        count.textContent = quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
        increase.addEventListener("click", () => changeQuantity(id, 1));

        controls.append(decrease, count, increase);
        info.append(title, price, controls);

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute("aria-label", `Remove ${product.name}`);
        remove.addEventListener("click", () => removeFromCart(id));

        item.append(visual, info, remove);
        elements.cartItems.appendChild(item);
    });

    elements.checkoutTotal.textContent = formatPrice(subtotal);
}

function openCart() {
    elements.cartDrawer.classList.add("open");
    elements.drawerBackdrop.classList.add("open");
    elements.cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    elements.cartDrawer.classList.remove("open");
    elements.drawerBackdrop.classList.remove("open");
    elements.cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function showProductDetails(productId) {
    const product = products.find(item => item.id === productId);
    if (!product) return;

    elements.productDialogContent.replaceChildren();

    const visual = document.createElement("div");
    visual.className = "dialog-product-visual";
    visual.textContent = product.emoji;

    const category = document.createElement("p");
    category.className = "dialog-product-category";
    category.textContent = product.category;

    const title = document.createElement("h2");
    title.className = "dialog-product-title";
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "dialog-product-description";
    description.textContent = product.description;

    const specs = document.createElement("ul");
    specs.className = "spec-list";
    Object.entries(product.specs).forEach(([label, value]) => {
        const row = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = label;
        const detail = document.createElement("strong");
        detail.textContent = value;
        row.append(name, detail);
        specs.appendChild(row);
    });

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "checkout-button";
    addButton.type = "button";
    addButton.textContent = "Add to cart";
    addButton.addEventListener("click", () => {
        addToCart(product.id);
        elements.productDialog.close();
    });

    elements.productDialogContent.append(visual, category, title, description, specs, price, addButton);
    elements.productDialog.showModal();
}

function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => elements.toast.classList.remove("show"), 2400);
}

function clearFilters() {
    elements.search.value = "";
    elements.sort.value = "featured";
    activeCategory = "All";
    updateCategoryButtons();
    renderProducts();
}

function updateCategoryButtons() {
    elements.categories.querySelectorAll("button").forEach(button => {
        const isActive = button.dataset.category === activeCategory;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

elements.search.addEventListener("input", renderProducts);
elements.sort.addEventListener("change", renderProducts);

elements.categories.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    updateCategoryButtons();
    renderProducts();
});

document.getElementById("clearFiltersButton").addEventListener("click", clearFilters);
document.getElementById("openCartButton").addEventListener("click", openCart);
document.getElementById("closeCartButton").addEventListener("click", closeCart);
elements.drawerBackdrop.addEventListener("click", closeCart);
document.getElementById("clearCartButton").addEventListener("click", () => {
    cart.clear();
    saveCart();
    renderCart();
    showToast("Your cart has been cleared.");
});

document.getElementById("closeProductDialog").addEventListener("click", () => elements.productDialog.close());
document.getElementById("closeCheckoutDialog").addEventListener("click", () => elements.checkoutDialog.close());

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.size === 0) return;
    closeCart();
    elements.checkoutDialog.showModal();
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    cart.clear();
    saveCart();
    renderCart();
    elements.checkoutDialog.close();
    form.reset();
    showToast("Demo order completed. No payment was processed.");
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
    }
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

loadCart();
updateCategoryButtons();
renderProducts();
renderCart();
