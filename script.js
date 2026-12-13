
// Sri Crackers - Product Details

const products = [
    { id: 1, name: "Color Sparklers", category: "Sparklers", price: 120, icon: "✨" },
    { id: 2, name: "Flower Pots", category: "Flower Pots", price: 250, icon: "🎆" },
    { id: 3, name: "Ground Chakkar", category: "Fountains", price: 180, icon: "🌀" },
    { id: 4, name: "Sky Shots", category: "Fountains", price: 450, icon: "🎇" },
    { id: 5, name: "Gift Box", category: "Gift Boxes", price: 999, icon: "🎁" },
    { id: 6, name: "Mini Sparklers", category: "Sparklers", price: 80, icon: "🌟" },
    { id: 7, name: "Special Flower Pots", category: "Flower Pots", price: 350, icon: "💥" },
    { id: 8, name: "Festival Gift Pack", category: "Gift Boxes", price: 1499, icon: "🎊" }
];

let cart = [];
let currentCategory = "All";

// Display products
function displayProducts(items) {
    const productList = document.getElementById("product-list");

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = items.map(product => `
        <div class="product-card">
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="price">₹${product.price}</div>
            <button class="add-btn" onclick="addToCart(${product.id})">
                Add to Cart +
            </button>
        </div>
    `).join("");
}

// Filter products
function filterProducts(category) {
    currentCategory = category;

    const filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

// Search products
function searchProducts() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filtered = products.filter(product => {
        const matchesName = product.name.toLowerCase().includes(searchValue);
        const matchesCategory = product.category.toLowerCase().includes(searchValue);
        const matchesFilter = currentCategory === "All" ||
            product.category === currentCategory;

        return (matchesName || matchesCategory) && matchesFilter;
    });

    displayProducts(filtered);
}

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    alert(product.name + " added to cart!");
}

// Remove product
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Update cart details
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").innerText = totalQuantity;

    document.getElementById("cart-total").innerText =
        "Total: ₹" + totalPrice;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.icon} ${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>
            <button class="remove-btn"
                onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join("");
}

// Open and close cart
function toggleCart() {
    document.getElementById("cart-panel")
        .classList.toggle("active");
}

// WhatsApp order
function orderOnWhatsApp() {
    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    // Add your WhatsApp number here later.
    const whatsappNumber = "";

    if (!whatsappNumber) {
        alert("WhatsApp ordering will be available soon! Please contact Sri Crackers.");
        return;
    }

    let message = "Hello Sri Crackers! I would like to enquire about these products:\n\n";

    cart.forEach(item => {
        message += `${item.name} - ${item.quantity} x ₹${item.price}\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `\nTotal: ₹${total}`;
    message += "\nPlease confirm availability and applicable delivery details.";

    const url = "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// Initial display
displayProducts(products);
updateCart();
