document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.querySelector('.products-container');
    const loadingMessage = '<div style="width:100%; text-align:center; padding:40px; font-weight:700; color:#535766;">Loading products...</div>';
    const errorMessage = '<div style="width:100%; text-align:center; padding:40px; color:red;">Failed to load products. Please ensure the backend server is running.</div>';

    // Show loading initially
    if (productsContainer) {
        productsContainer.innerHTML = loadingMessage;
    }

    // Function to fetch and render products
    async function fetchProducts() {
        try {
            // Try fetching from the backend
            const response = await fetch('http://localhost:3000/api/products');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            renderProducts(data);
        } catch (error) {
            console.log('Backend not available, falling back to static data');
            // Fallback to local data from data.js
            if (typeof products !== 'undefined') {
                renderProducts(products);
            } else {
                if (productsContainer) productsContainer.innerHTML = errorMessage;
            }
        }
    }

    function renderProducts(products) {
        if (!productsContainer) return;

        if (products.length === 0) {
            productsContainer.innerHTML = '<div style="text-align:center; width:100%;">No products found.</div>';
            return;
        }

        let innerHTML = '';

        products.forEach(product => {
            innerHTML += `
                <div class="product-card" data-id="${product.id}">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        <div class="rating-container">
                            <span>${product.rating}</span>
                            <span class="material-symbols-outlined" style="font-size: 12px; color: #14958f;">star</span>
                            <span style="border-left: 1px solid #ccc; padding-left: 4px; margin-left: 4px; font-weight: 400; color: #535766;">${formatCount(product.reviews)}</span>
                        </div>
                        <button class="wishlist-btn">
                            <span class="material-symbols-outlined">favorite</span> WISHLIST
                        </button>
                    </div>
                    <div class="product-info">
                        <h3 class="brand-name">${product.brand}</h3>
                        <h4 class="product-desc">${product.name}</h4>
                        <div class="price-container">
                            <span class="price">Rs. ${product.price}</span>
                            <span class="original-price">Rs. ${product.original_price}</span>
                            <span class="discount">(${product.discount}% OFF)</span>
                        </div>
                    </div>
                </div>
            `;
        });

        productsContainer.innerHTML = innerHTML;
    }

    // Helper to format review counts
    function formatCount(count) {
        if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'k';
        }
        return count;
    }

    // Event Delegation
    productsContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const wishlistBtn = e.target.closest('.wishlist-btn');

        if (wishlistBtn) {
            e.stopPropagation();
            alert('Added to Wishlist (Backend integration needed)');
            return;
        }

        if (card) {
            // console.log('Navigate to product:', card.dataset.id);
        }
    });

    // Start fetching
    fetchProducts();
});
