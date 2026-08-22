/* ==========================================================================
   ShopEase — app.js
   Shared across every page: navbar behavior, cart storage utilities,
   product-card rendering, toast notifications, and small page-detection
   initializers (home hero grid, products listing/filtering).
   Loaded AFTER js/products.js and BEFORE any page-specific script.
   ========================================================================== */

const CART_KEY = "shopease_cart";
const DELIVERY_CHARGE = 49;
const FREE_DELIVERY_THRESHOLD = 1999;

/* ---------------- Formatting helpers ---------------- */

function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let html = "";
  for (let i = 0; i < full; i++) html += "★";
  if (half) html += "✬";
  for (let i = full + (half ? 1 : 0); i < 5; i++) html += "☆";
  return html;
}

function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}

/* ---------------- Cart storage ---------------- */

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === Number(productId));
  const product = getProductById(productId);
  if (!product) return;

  const maxQty = product.stock;
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, maxQty);
  } else {
    cart.push({ id: Number(productId), qty: Math.min(qty, maxQty) });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== Number(productId));
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find((i) => i.id === Number(productId));
  if (!item) return;
  const product = getProductById(productId);
  const maxQty = product ? product.stock : 99;
  item.qty = Math.max(1, Math.min(qty, maxQty));
  saveCart(cart);
}

function cartItemCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  return getCart().reduce((sum, item) => {
    const product = getProductById(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}

function updateCartBadge() {
  const count = cartItemCount();
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* ---------------- Toast ---------------- */

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------------- Product card markup ---------------- */

function productCardHTML(p) {
  const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-thumb">
        <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
        ${discount > 0 ? `<span class="tag-sticker">${discount}% OFF</span>` : ""}
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="rating-row"><span class="stars">${renderStars(p.rating)}</span><span>${p.rating}</span></div>
        <div class="price-row">
          <span class="price-now">${formatINR(p.price)}</span>
          <span class="price-old">${formatINR(p.oldPrice)}</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
          <a class="btn btn-outline btn-sm" href="product.html?id=${p.id}">View Details</a>
        </div>
      </div>
    </div>`;
}

/* ---------------- Navbar: mobile menu + active link ---------------- */

function initNavbar() {
  const hamburger = document.getElementById("hamburgerBtn");
  const panel = document.getElementById("mobilePanel");
  if (hamburger && panel) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      panel.classList.toggle("open");
    });
  }

  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-panel a").forEach((a) => {
    const href = a.getAttribute("href").split("?")[0];
    if (href === page) a.classList.add("active");
  });

  const searchInputs = document.querySelectorAll(".nav-search input");
  searchInputs.forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        window.location.href = "products.html?search=" + encodeURIComponent(input.value.trim());
      }
    });
  });
}

/* ---------------- Home page: featured products ---------------- */

function initFeaturedGrid() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const featured = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
  grid.innerHTML = featured.map(productCardHTML).join("");
}

/* ---------------- Products listing page ---------------- */

function initProductsPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const searchInput = document.getElementById("searchInput");
  const categorySelect = document.getElementById("categoryFilter");
  const sortSelect = document.getElementById("sortSelect");
  const resultsCount = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");
  const chipRow = document.getElementById("categoryChips");

  const params = new URLSearchParams(window.location.search);
  const state = {
    search: params.get("search") || "",
    category: params.get("category") || "All",
    sort: "featured"
  };

  // Build category chips dynamically
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  if (chipRow) {
    chipRow.innerHTML = categories
      .map((c) => `<button class="chip${c === state.category ? " active" : ""}" data-cat="${c}">${c}</button>`)
      .join("");
    chipRow.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.category = chip.dataset.cat;
        chipRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        if (categorySelect) categorySelect.value = state.category;
        render();
      });
    });
  }

  if (searchInput) {
    searchInput.value = state.search;
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      render();
    });
  }
  if (categorySelect) {
    categorySelect.innerHTML = categories.map((c) => `<option value="${c}">${c}</option>`).join("");
    categorySelect.value = state.category;
    categorySelect.addEventListener("change", () => {
      state.category = categorySelect.value;
      if (chipRow) {
        chipRow.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === state.category));
      }
      render();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      render();
    });
  }

  function render() {
    let list = products.filter((p) => {
      const matchesCategory = state.category === "All" || p.category === state.category;
      const matchesSearch = p.name.toLowerCase().includes(state.search.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    switch (state.sort) {
      case "price-low":
        list = list.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list = list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break; // featured / natural order
    }

    if (resultsCount) resultsCount.textContent = `${list.length} product${list.length !== 1 ? "s" : ""}`;

    if (list.length === 0) {
      grid.style.display = "none";
      if (emptyState) emptyState.style.display = "block";
    } else {
      grid.style.display = "grid";
      if (emptyState) emptyState.style.display = "none";
      grid.innerHTML = list.map(productCardHTML).join("");
    }
  }

  render();
}

/* ---------------- Init on every page ---------------- */

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  initNavbar();
  initFeaturedGrid();
  initProductsPage();
});