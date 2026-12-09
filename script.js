
// AAROH - PRODUCT DATA

const products = [
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    price: 1899,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
  },
  {
    id: 2,
    name: "Essential Beige Blazer",
    category: "Women",
    price: 3299,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=700"
  },
  {
    id: 3,
    name: "Minimalist Watch",
    category: "Accessories",
    price: 2499,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"
  },
  {
    id: 4,
    name: "Premium White Shirt",
    category: "Men",
    price: 1599,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700"
  },
  {
    id: 5,
    name: "Elegant Summer Dress",
    category: "Women",
    price: 2799,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700"
  },
  {
    id: 6,
    name: "Leather Handbag",
    category: "Accessories",
    price: 2999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
  },
  {
    id: 7,
    name: "Classic Black Trousers",
    category: "Men",
    price: 2199,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700"
  },
  {
    id: 8,
    name: "Luxury Neutral Outfit",
    category: "Women",
    price: 3599,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"
  }
];

// CART AND WISHLIST

let cart = [];
let wishlist = [];
let activeFilter = "All";
let searchTerm = "";

// ELEMENTS

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

// DISPLAY PRODUCTS

function displayProducts() {

  const filteredProducts = products.filter(product => {

    const matchesCategory =
      activeFilter === "All" ||
      product.category === activeFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesWishlist =
      !showWishlistOnly || wishlist.includes(product.id);

    return matchesCategory && matchesSearch && matchesWishlist;
  });

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  productGrid.innerHTML = filteredProducts.map(product => {

    const isWishlisted = wishlist.includes(product.id);

    return `
      <div class="product-card">

        <div class="product-image">

          <img src="${product.image}"
               alt="${product.name}"
               loading="lazy">

          <button
            class="wishlist-heart ${isWishlisted ? "active" : ""}"
            onclick="toggleWishlist(${product.id})"
            aria-label="Toggle wishlist">
            ${isWishlisted ? "♥" : "♡"}
          </button>

        </div>

        <div class="product-info">

          <h3>${product.name}</h3>

          <p>${product.category}</p>

          <div class="product-bottom">

            <span class="price">
              ₹${product.price.toLocaleString("en-IN")}
            </span>

            <button class="add-btn"
              onclick="addToCart(${product.id})">
              ADD TO BAG +
            </button>

          </div>

        </div>

      </div>
    `;

  }).join("");
}

// WISHLIST FILTER

let showWishlistOnly = false;

function toggleWishlist(id) {

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist");
  }

  displayProducts();
}

// CATEGORY FILTER

document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    activeFilter = button.dataset.filter;
    showWishlistOnly = false;

    displayProducts();

  });

});

// CATEGORY CARDS

document.querySelectorAll(".category-card").forEach(card => {

  card.addEventListener("click", () => {

    activeFilter = card.dataset.category;
    showWishlistOnly = false;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeFilter
      );
    });

    displayProducts();

  });

});

// ADD TO CART

function addToCart(id) {

  const existingProduct = cart.find(item => item.id === id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  updateCart();
  showToast("Added to your shopping bag!");
}

// UPDATE CART

function updateCart() {

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = totalItems;

  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your bag is currently empty.</p>";
  } else {

    cartItems.innerHTML = cart.map(item => {

      const product = products.find(p => p.id === item.id);

      return `
        <div class="cart-item">

          <img src="${product.image}" alt="${product.name}">

          <div>
            <p><strong>${product.name}</strong></p>
            <p>₹${product.price.toLocaleString("en-IN")}</p>
            <p>Quantity: ${item.quantity}</p>

            <button onclick="removeFromCart(${product.id})">
              REMOVE
            </button>
          </div>

        </div>
      `;

    }).join("");
  }

  const total = cart.reduce((sum, item) => {

    const product = products.find(p => p.id === item.id);

    return sum + product.price * item.quantity;

  }, 0);

  document.getElementById("cartTotal").textContent =
    "₹" + total.toLocaleString("en-IN");
}

// REMOVE FROM CART

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();
  showToast("Product removed");
}

// OPEN CART

function openCart() {
  cartDrawer.classList.add("show");
  overlay.classList.add("show");
}

// CLOSE CART

function closeCart() {
  cartDrawer.classList.remove("show");
  overlay.classList.remove("show");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// WISHLIST BUTTON

document.getElementById("wishlistBtn").addEventListener("click", () => {

  showWishlistOnly = !showWishlistOnly;
  activeFilter = "All";

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.filter === "All"
    );
  });

  document.getElementById("products").scrollIntoView();

  displayProducts();

  if (showWishlistOnly) {
    showToast("Showing your wishlist");
  }

});

// SEARCH

document.getElementById("searchBtn").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.toggle("show");
  document.getElementById("searchInput").focus();
});

document.getElementById("closeSearch").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.remove("show");
});

document.getElementById("searchInput").addEventListener("input", event => {

  searchTerm = event.target.value;
  activeFilter = "All";
  showWishlistOnly = false;

  displayProducts();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });

});

// MOBILE MENU

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("show");
  });
});

// NEWSLETTER

document.getElementById("newsletterForm").addEventListener("submit", event => {

  event.preventDefault();

  const email = document.getElementById("emailInput").value;

  document.getElementById("newsletterMessage").textContent =
    "Thank you! You're on the AAROH list.";

  event.target.reset();

});

// CHECKOUT PLACEHOLDER

document.getElementById("checkoutBtn").addEventListener("click", () => {

  if (cart.length === 0) {
    showToast("Your shopping bag is empty!");
  } else {
    showToast("Checkout will be available in the next phase.");
  }

});

// NOTIFICATION

let toastTimer;

function showToast(message) {

  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);

}

// INITIALIZE WEBSITE

displayProducts();
updateCart();
