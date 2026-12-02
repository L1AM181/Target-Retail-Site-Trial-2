document.addEventListener("DOMContentLoaded", () => {
    const featuredGrid = document.getElementById("featured-grid");
    const categoryGrid = document.getElementById("category-grid");

    if (featuredGrid) {
        featuredGrid.innerHTML = PRODUCTS.
        filter(product => product.featured)
        .map(productCard)
        .join("");
    }

    if (categoryGrid) {
        categoryGrid.innerHTML = CATEGORIES.map(category => {
            const products = PRODUCTS.filter(product => product.category === category);
            return `
            <a class="category" href="shop.html?category=${encodeURIComponent(category)}"
                style="--h:${products[0].hue}">
                <span class="category-name">${category}</span>
                <span class="category-count">${products.length} items</span>
            </a>`;
    }).join("");
}
});