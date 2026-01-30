// Product data with color and size options
const products = [
  {
    id: 1,
    name: "Running Pro Sneakers",
    price: 100.99,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2025&q=80",
    ],
    colors: [
      { name: "Black", code: "#1a1a1a" },
      { name: "White", code: "#ffffff" },
      { name: "Blue", code: "#3a6ee8" },
      { name: "Red", code: "#e83a3a" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    category: "footwear",
    description:
      "Lightweight running sneakers with advanced cushioning technology for maximum comfort during workouts. Features breathable mesh upper and durable rubber outsole.",
    featured: true,
  },
  {
    id: 2,
    name: "Leather Casual Loafers",
    price: 75.5,
    rating: 4.2,
    images: [
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2079&q=80",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80",
    ],
    colors: [
      { name: "Brown", code: "#8b4513" },
      { name: "Black", code: "#1a1a1a" },
      { name: "Tan", code: "#d2b48c" },
    ],
    sizes: ["7", "8", "9", "10", "11"],
    category: "footwear",
    description:
      "Premium leather loafers perfect for casual outings and office wear with superior comfort. Handcrafted with attention to detail.",
    featured: true,
  },
  {
    id: 3,
    name: "Hiking Boots",
    price: 120.0,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2025&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2012&q=80",
    ],
    colors: [
      { name: "Brown", code: "#8b4513" },
      { name: "Green", code: "#2e8b57" },
      { name: "Gray", code: "#808080" },
    ],
    sizes: ["8", "9", "10", "11", "12", "13"],
    category: "footwear",
    description:
      "Durable hiking boots with waterproof membrane and ankle support for rough terrains. Perfect for outdoor adventures.",
    featured: true,
  },
  {
    id: 4,
    name: "Designer Handbag",
    price: 149.99,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2035&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2035&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    ],
    colors: [
      { name: "Black", code: "#1a1a1a" },
      { name: "Brown", code: "#8b4513" },
      { name: "Beige", code: "#f5f5dc" },
    ],
    sizes: ["One Size"],
    category: "accessories",
    description:
      "Elegant designer handbag with multiple compartments and premium finish. Made from high-quality genuine leather.",
    featured: true,
  },
  {
    id: 5,
    name: "Sport Sunglasses",
    price: 45.99,
    rating: 4.3,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
    ],
    colors: [
      { name: "Black", code: "#1a1a1a" },
      { name: "Blue", code: "#3a6ee8" },
      { name: "Red", code: "#e83a3a" },
    ],
    sizes: ["One Size"],
    category: "accessories",
    description:
      "UV-protected sport sunglasses with polarized lenses and comfortable fit. Perfect for outdoor activities.",
    featured: false,
  },
  {
    id: 6,
    name: "Classic Wristwatch",
    price: 199.99,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
    ],
    colors: [
      { name: "Silver", code: "#c0c0c0" },
      { name: "Gold", code: "#ffd700" },
      { name: "Black", code: "#1a1a1a" },
    ],
    sizes: ["One Size"],
    category: "accessories",
    description:
      "Elegant classic wristwatch with leather strap and water-resistant features. Precision movement with date display.",
    featured: true,
  },
  {
    id: 7,
    name: "Casual Slip-ons",
    price: 65.0,
    rating: 4.4,
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1964&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
    ],
    colors: [
      { name: "Gray", code: "#808080" },
      { name: "Blue", code: "#3a6ee8" },
      { name: "Green", code: "#2e8b57" },
    ],
    sizes: ["7", "8", "9", "10", "11"],
    category: "footwear",
    description:
      "Comfortable slip-on shoes with memory foam insoles for all-day wear. Perfect for casual occasions.",
    featured: false,
  },
  {
    id: 8,
    name: "Fashion Scarf",
    price: 32.5,
    rating: 4.1,
    images: [
      "https://images.unsplash.com/photo-1551854741-7b41c9c62af1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2011&q=80",
      "https://images.unsplash.com/photo-1577877777556-6e7e613752b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    colors: [
      { name: "Red", code: "#e83a3a" },
      { name: "Blue", code: "#3a6ee8" },
      { name: "Green", code: "#2e8b57" },
      { name: "Purple", code: "#9370db" },
    ],
    sizes: ["One Size"],
    category: "accessories",
    description:
      "Soft fashion scarf made from premium material, perfect for all seasons. Adds style to any outfit.",
    featured: false,
  },
];

// Cart data
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentProductDetails = null;
let selectedColor = null;
let selectedSize = null;

// DOM elements
const homePage = document.getElementById("homePage");
const searchResultsPage = document.getElementById("searchResultsPage");
const productDetailsPage = document.getElementById("productDetailsPage");
const productsContainer = document.getElementById("productsContainer");
const searchResultsContainer = document.getElementById(
  "searchResultsContainer",
);
const searchResultsCount = document.getElementById("searchResultsCount");
const cartIcon = document.getElementById("cartIcon");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const backToHome = document.getElementById("backToHome");
const detailMainImage = document.getElementById("detailMainImage");
const thumbnailContainer = document.getElementById("thumbnailContainer");
const detailTitle = document.getElementById("detailTitle");
const detailPrice = document.getElementById("detailPrice");
const detailRating = document.getElementById("detailRating");
const detailDescription = document.getElementById("detailDescription");
const colorSelector = document.getElementById("colorSelector");
const sizeOptionsContainer = document.getElementById("sizeOptionsContainer");
const decreaseQty = document.getElementById("decreaseQty");
const increaseQty = document.getElementById("increaseQty");
const quantityInput = document.getElementById("quantityInput");
const addToCartDetail = document.getElementById("addToCartDetail");
const buyNowBtn = document.getElementById("buyNowBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const shopNowBtn = document.getElementById("shopNowBtn");
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");
const closeMobileNav = document.getElementById("closeMobileNav");

// Mobile navigation links
const mobileHomeLink = document.getElementById("mobileHomeLink");
const mobileFootwearLink = document.getElementById("mobileFootwearLink");
const mobileAccessoriesLink = document.getElementById("mobileAccessoriesLink");
const mobileNewArrivalsLink = document.getElementById("mobileNewArrivalsLink");
const mobileBrandsLink = document.getElementById("mobileBrandsLink");
const mobileSaleLink = document.getElementById("mobileSaleLink");

// Navigation links
const homeLink = document.getElementById("homeLink");
const footwearLink = document.getElementById("footwearLink");
const accessoriesLink = document.getElementById("accessoriesLink");
const newArrivalsLink = document.getElementById("newArrivalsLink");
const brandsLink = document.getElementById("brandsLink");
const saleLink = document.getElementById("saleLink");
const footerNavLinks = document.querySelectorAll(".footer-nav");

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  displayFeaturedProducts();
  updateCartUI();

  // Set active page
  showPage("home");

  // Check initial screen size and setup navigation
  checkScreenSize();

  // Add resize listener
  window.addEventListener("resize", checkScreenSize);
});

// Check screen size and adjust navigation
function checkScreenSize() {
  if (window.innerWidth <= 768) {
    // Mobile view
    hamburger.style.display = "flex";
    document.querySelector(".nav-links").style.display = "none";
  } else {
    // Desktop view
    hamburger.style.display = "none";
    document.querySelector(".nav-links").style.display = "flex";
    closeMobileMenu();
  }
}

// Display featured products on home page
function displayFeaturedProducts() {
  productsContainer.innerHTML = "";

  const featuredProducts = products.filter((product) => product.featured);

  featuredProducts.forEach((product) => {
    createProductCard(product, productsContainer);
  });
}

// Display all products for a category
function displayProductsByCategory(category) {
  productsContainer.innerHTML = "";

  let filteredProducts = [];

  if (category === "all") {
    filteredProducts = products;
  } else if (category === "footwear" || category === "accessories") {
    filteredProducts = products.filter(
      (product) => product.category === category,
    );
  } else if (category === "new-arrivals") {
    // For demo, show last 4 products as new arrivals
    filteredProducts = products.slice(-4);
  } else if (category === "sale") {
    // For demo, show products with id 2, 5, and 8 as on sale
    filteredProducts = products.filter((product) =>
      [2, 5, 8].includes(product.id),
    );
  } else {
    filteredProducts = products;
  }

  filteredProducts.forEach((product) => {
    createProductCard(product, productsContainer);
  });
}

// Create product card element
function createProductCard(product, container) {
  const productCard = document.createElement("div");
  productCard.className = "product-card";

  // Generate star rating HTML
  const stars = generateStarRating(product.rating);

  productCard.innerHTML = `
                <img src="${product.images[0]}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-rating">${stars}</div>
                    <p class="product-description">${product.description.substring(0, 80)}...</p>
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                    <button class="view-details-btn" data-id="${product.id}">View Details</button>
                </div>
            `;

  container.appendChild(productCard);

  // Add event listeners to buttons
  const addToCartBtn = productCard.querySelector(".add-to-cart-btn");
  const viewDetailsBtn = productCard.querySelector(".view-details-btn");

  addToCartBtn.addEventListener("click", function () {
    const productId = parseInt(this.getAttribute("data-id"));
    addToCart(productId);
    closeMobileMenu();
  });

  viewDetailsBtn.addEventListener("click", function () {
    const productId = parseInt(this.getAttribute("data-id"));
    showProductDetails(productId);
    closeMobileMenu();
  });
}

// Generate star rating HTML
function generateStarRating(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return (
    stars + ` <span style="color:#666; font-size:0.9rem;">(${rating})</span>`
  );
}

// Show product details page
function showProductDetails(productId) {
  const product = products.find((p) => p.id === productId);
  currentProductDetails = product;

  // Reset selections
  selectedColor = null;
  selectedSize = null;

  // Update main image
  detailMainImage.src = product.images[0];
  detailTitle.textContent = product.name;
  detailPrice.textContent = `$${product.price.toFixed(2)}`;
  detailRating.innerHTML = generateStarRating(product.rating);
  detailDescription.textContent = product.description;

  // Update thumbnails
  thumbnailContainer.innerHTML = "";
  product.images.forEach((image, index) => {
    const thumbnail = document.createElement("img");
    thumbnail.src = image;
    thumbnail.alt = `${product.name} - View ${index + 1}`;
    thumbnail.className = `thumbnail ${index === 0 ? "active" : ""}`;
    thumbnail.addEventListener("click", () => {
      // Update main image
      detailMainImage.src = image;

      // Update active thumbnail
      document.querySelectorAll(".thumbnail").forEach((thumb) => {
        thumb.classList.remove("active");
      });
      thumbnail.classList.add("active");
    });
    thumbnailContainer.appendChild(thumbnail);
  });

  // Update color options
  colorSelector.innerHTML = "";
  product.colors.forEach((color, index) => {
    const colorOption = document.createElement("div");
    colorOption.className = `color-option ${index === 0 ? "selected" : ""}`;
    colorOption.style.backgroundColor = color.code;
    colorOption.title = color.name;
    colorOption.setAttribute("data-color", color.name);

    colorOption.addEventListener("click", () => {
      // Update selected color
      document.querySelectorAll(".color-option").forEach((option) => {
        option.classList.remove("selected");
      });
      colorOption.classList.add("selected");
      selectedColor = color.name;
    });

    colorSelector.appendChild(colorOption);
  });

  // Set default selected color
  if (product.colors.length > 0) {
    selectedColor = product.colors[0].name;
  }

  // Update size options
  sizeOptionsContainer.innerHTML = "";
  if (product.sizes.length > 0 && product.sizes[0] !== "One Size") {
    sizeOptionsContainer.innerHTML = `
                    <h3>Size</h3>
                    <div class="size-selector" id="sizeSelector"></div>
                `;

    const sizeSelector = document.getElementById("sizeSelector");
    product.sizes.forEach((size, index) => {
      const sizeOption = document.createElement("div");
      sizeOption.className = `size-option ${index === 0 ? "selected" : ""}`;
      sizeOption.textContent = size;
      sizeOption.setAttribute("data-size", size);

      sizeOption.addEventListener("click", () => {
        // Update selected size
        document.querySelectorAll(".size-option").forEach((option) => {
          option.classList.remove("selected");
        });
        sizeOption.classList.add("selected");
        selectedSize = size;
      });

      sizeSelector.appendChild(sizeOption);
    });

    // Set default selected size
    if (product.sizes.length > 0) {
      selectedSize = product.sizes[0];
    }
  } else {
    sizeOptionsContainer.innerHTML = "<p>One Size</p>";
    selectedSize = "One Size";
  }

  // Reset quantity
  quantityInput.value = 1;

  // Show product details page
  showPage("product-details");
  closeMobileMenu();
}

// Add product to cart
function addToCart(productId, color = null, size = null, quantity = 1) {
  const product = products.find((p) => p.id === productId);

  // Use selected color/size if not provided
  if (!color && selectedColor) color = selectedColor;
  if (!size && selectedSize) size = selectedSize;

  // Check if product is already in cart with same color and size
  const existingItem = cart.find(
    (item) =>
      item.id === productId && item.color === color && item.size === size,
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: color || product.colors[0].name,
      size:
        size ||
        (product.sizes[0] === "One Size" ? "One Size" : product.sizes[0]),
      quantity: quantity,
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update UI
  updateCartUI();

  // Show feedback
  showNotification(`${product.name} added to cart!`);
}

// Remove product from cart
function removeFromCart(productId, color, size) {
  cart = cart.filter(
    (item) =>
      !(item.id === productId && item.color === color && item.size === size),
  );

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update UI
  updateCartUI();

  // Show feedback
  showNotification("Item removed from cart!");
}

// Update cart quantity
function updateCartQuantity(productId, color, size, change) {
  const item = cart.find(
    (item) =>
      item.id === productId && item.color === color && item.size === size,
  );

  if (item) {
    item.quantity += change;

    if (item.quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }

    // Save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update UI
    updateCartUI();
  }
}

// Update cart UI
function updateCartUI() {
  // Update cart count
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Update cart modal
  updateCartModal();
}

// Update cart modal content
function updateCartModal() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align:center; color:#666;">Your cart is empty</p>';
    cartTotal.textContent = "$0.00";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div style="font-size:0.9rem; color:#666;">${item.color} | ${item.size}</div>
                        <div class="cart-item-actions">
                            <button class="cart-item-quantity-btn decrease-btn" data-id="${item.id}" data-color="${item.color}" data-size="${item.size}">-</button>
                            <span>${item.quantity}</span>
                            <button class="cart-item-quantity-btn increase-btn" data-id="${item.id}" data-color="${item.color}" data-size="${item.size}">+</button>
                            <button class="remove-btn" data-id="${item.id}" data-color="${item.color}" data-size="${item.size}" style="margin-left:auto; background:none; border:none; color:#f95959; cursor:pointer;">Remove</button>
                        </div>
                    </div>
                `;

    cartItems.appendChild(cartItem);
  });

  // Update total
  cartTotal.textContent = `$${total.toFixed(2)}`;

  // Add event listeners to cart buttons
  const decreaseButtons = document.querySelectorAll(".decrease-btn");
  const increaseButtons = document.querySelectorAll(".increase-btn");
  const removeButtons = document.querySelectorAll(".remove-btn");

  decreaseButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      const color = this.getAttribute("data-color");
      const size = this.getAttribute("data-size");
      updateCartQuantity(productId, color, size, -1);
    });
  });

  increaseButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      const color = this.getAttribute("data-color");
      const size = this.getAttribute("data-size");
      updateCartQuantity(productId, color, size, 1);
    });
  });

  removeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      const color = this.getAttribute("data-color");
      const size = this.getAttribute("data-size");
      removeFromCart(productId, color, size);
    });
  });
}

// Show search results
function showSearchResults(query) {
  const searchTerm = query.toLowerCase().trim();

  if (!searchTerm) {
    showPage("home");
    return;
  }

  // Filter products
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm),
  );

  // Update search results container
  searchResultsContainer.innerHTML = "";

  if (filteredProducts.length === 0) {
    searchResultsContainer.innerHTML = `
                    <div style="text-align:center; grid-column:1/-1; padding:40px;">
                        <h3 style="color:#666; margin-bottom:20px;">No products found for "${query}"</h3>
                        <p>Try searching with different keywords</p>
                    </div>
                `;
  } else {
    filteredProducts.forEach((product) => {
      createProductCard(product, searchResultsContainer);
    });
  }

  // Update results count
  searchResultsCount.textContent = `${filteredProducts.length} product${filteredProducts.length !== 1 ? "s" : ""} found`;

  // Show search results page
  showPage("search-results");
  closeMobileMenu();
}

// Show page function
function showPage(page) {
  // Hide all pages
  homePage.style.display = "none";
  searchResultsPage.style.display = "none";
  productDetailsPage.style.display = "none";

  // Show selected page
  if (page === "home") {
    homePage.style.display = "block";
    updateActiveNavLink("home");
  } else if (page === "search-results") {
    searchResultsPage.style.display = "block";
    updateActiveNavLink("");
  } else if (page === "product-details") {
    productDetailsPage.style.display = "block";
    updateActiveNavLink("");
  }

  // Close mobile menu
  closeMobileMenu();
}

// Update active navigation link
function updateActiveNavLink(activePage) {
  // Remove active class from all nav links
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.remove("active");
  });

  // Add active class to the correct link
  if (activePage === "home") {
    homeLink.classList.add("active");
  } else if (activePage === "footwear") {
    footwearLink.classList.add("active");
  } else if (activePage === "accessories") {
    accessoriesLink.classList.add("active");
  } else if (activePage === "new-arrivals") {
    newArrivalsLink.classList.add("active");
  } else if (activePage === "sale") {
    saleLink.classList.add("active");
  }
}

// Mobile menu functions
function openMobileMenu() {
  mobileNav.classList.add("active");
  document.body.classList.add("menu-open");
}

function closeMobileMenu() {
  mobileNav.classList.remove("active");
  document.body.classList.remove("menu-open");
}

// Show notification
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background-color: #1a1a2e;
                color: white;
                padding: 15px 25px;
                border-radius: 5px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 3000;
                font-weight: 600;
                animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
            `;

  document.body.appendChild(notification);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Event Listeners
cartIcon.addEventListener("click", () => {
  cartModal.classList.add("active");
  closeMobileMenu();
});

closeCart.addEventListener("click", () => {
  cartModal.classList.remove("active");
});

searchBtn.addEventListener("click", () => {
  showSearchResults(searchInput.value);
});

searchInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    showSearchResults(searchInput.value);
  }
});

backToHome.addEventListener("click", () => {
  showPage("home");
});

decreaseQty.addEventListener("click", () => {
  let currentQty = parseInt(quantityInput.value);
  if (currentQty > 1) {
    quantityInput.value = currentQty - 1;
  }
});

increaseQty.addEventListener("click", () => {
  let currentQty = parseInt(quantityInput.value);
  if (currentQty < 10) {
    quantityInput.value = currentQty + 1;
  }
});

addToCartDetail.addEventListener("click", () => {
  if (currentProductDetails) {
    const quantity = parseInt(quantityInput.value);
    addToCart(currentProductDetails.id, selectedColor, selectedSize, quantity);
  }
});

buyNowBtn.addEventListener("click", () => {
  if (currentProductDetails) {
    const quantity = parseInt(quantityInput.value);
    addToCart(currentProductDetails.id, selectedColor, selectedSize, quantity);

    // Show cart and scroll to top
    cartModal.classList.add("active");
    showNotification("Added to cart! Proceed to checkout");
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showNotification("Your cart is empty!");
  } else {
    showNotification("Proceeding to checkout...");
    // In a real application, this would redirect to checkout page
    setTimeout(() => {
      alert(
        "Checkout functionality would be implemented here. Total: " +
          cartTotal.textContent,
      );
    }, 500);
  }
});

shopNowBtn.addEventListener("click", () => {
  showPage("home");
});

// Hamburger menu event listeners
hamburger.addEventListener("click", openMobileMenu);
closeMobileNav.addEventListener("click", closeMobileMenu);

// Mobile navigation event listeners
mobileHomeLink.addEventListener("click", (e) => {
  e.preventDefault();
  showPage("home");
  closeMobileMenu();
});

mobileFootwearLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("footwear");
  showPage("home");
  updateActiveNavLink("footwear");
  closeMobileMenu();
});

mobileAccessoriesLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("accessories");
  showPage("home");
  updateActiveNavLink("accessories");
  closeMobileMenu();
});

mobileNewArrivalsLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("new-arrivals");
  showPage("home");
  updateActiveNavLink("new-arrivals");
  closeMobileMenu();
});

mobileBrandsLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("all");
  showPage("home");
  updateActiveNavLink("");
  showNotification("All brands displayed");
  closeMobileMenu();
});

mobileSaleLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("sale");
  showPage("home");
  updateActiveNavLink("sale");
  closeMobileMenu();
});

// Desktop navigation event listeners
homeLink.addEventListener("click", (e) => {
  e.preventDefault();
  showPage("home");
});

footwearLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("footwear");
  showPage("home");
  updateActiveNavLink("footwear");
});

accessoriesLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("accessories");
  showPage("home");
  updateActiveNavLink("accessories");
});

newArrivalsLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("new-arrivals");
  showPage("home");
  updateActiveNavLink("new-arrivals");
});

brandsLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("all");
  showPage("home");
  updateActiveNavLink("");
  showNotification("All brands displayed");
});

saleLink.addEventListener("click", (e) => {
  e.preventDefault();
  displayProductsByCategory("sale");
  showPage("home");
  updateActiveNavLink("sale");
});

// Footer navigation
footerNavLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.getAttribute("data-page");

    if (page === "home") {
      showPage("home");
    } else if (page === "footwear") {
      displayProductsByCategory("footwear");
      showPage("home");
      updateActiveNavLink("footwear");
    } else if (page === "accessories") {
      displayProductsByCategory("accessories");
      showPage("home");
      updateActiveNavLink("accessories");
    } else if (page === "new-arrivals") {
      displayProductsByCategory("new-arrivals");
      showPage("home");
      updateActiveNavLink("new-arrivals");
    }

    closeMobileMenu();
  });
});

// Close modals when clicking outside
window.addEventListener("click", (event) => {
  if (event.target === cartModal) {
    cartModal.classList.remove("active");
  }
  if (event.target === mobileNav) {
    closeMobileMenu();
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".mobile-nav-links a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Add CSS for notification animation
const style = document.createElement("style");
style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            
            /* Prevent horizontal scrolling on mobile */
            html, body {
                max-width: 100%;
                overflow-x: hidden;
            }
        `;
document.head.appendChild(style);
