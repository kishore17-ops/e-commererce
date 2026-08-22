/* ==========================================================================
   ShopEase — product-details.js
   Reads ?id= from the URL and renders product.html: gallery, price,
   description, stock, quantity selector, Add to Cart / Buy Now, and a
   related-products rail from the same category.
   ========================================================================== */

let currentProduct = null;
let selectedQty = 1;

function getQueryId() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderProductDetail() {
  const container = document.getElementById("pdContainer");
  if (!container) return;

  const id = getQueryId();
  currentProduct = getProductById(id);

  if (!currentProduct) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>We couldn't find that product</h3>
        <p>It may have been removed or the link is incorrect.</p>
        <a href="products.html" class="btn btn-primary mt-40">Back to Products</a>
      </div>`;
    return;
  }

  const p = currentProduct;
  const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);

  document.title = `${p.name} — ShopEase`;
  document.getElementById("crumbName").textContent = p.name;

  const inStock = p.stock > 0;
  const stockLabel = !inStock ? "Out of stock" : p.stock <= 5 ? `Only ${p.stock} left` : "In stock";

  container.innerHTML = `
    <div class="pd-image">
      <img src="${p.image}" alt="${p.name}" id="pdMainImage">
    </div>
    <div class="pd-info">
      <span class="product-cat">${p.category}</span>
      <h1>${p.name}</h1>
      <div class="rating-row"><span class="stars">${renderStars(p.rating)}</span><span>${p.rating} rating</span></div>

      <div class="pd-price-row">
        <span class="price-now">${formatINR(p.price)}</span>
        <span class="price-old">${formatINR(p.oldPrice)}</span>
        ${discount > 0 ? `<span class="price-off">Save ${discount}%</span>` : ""}
      </div>

      <p class="pd-desc">${p.description}</p>

      <div class="pd-meta">
        <div><span>Availability</span><strong class="${inStock ? (p.stock <= 5 ? "stock-low" : "stock-ok") : "stock-low"}">${stockLabel}</strong></div>
        <div><span>Category</span><strong>${p.category}</strong></div>
        <div><span>Delivery</span><strong>2–5 business days</strong></div>
      </div>

      <div class="field-group" style="max-width:160px;">
        <label>Quantity</label>
        <div class="qty-selector">
          <button type="button" onclick="stepQty(-1)" aria-label="Decrease quantity">−</button>
          <input type="text" id="pdQtyInput" readonly value="1" aria-label="Quantity">
          <button type="button" onclick="stepQty(1)" aria-label="Increase quantity">+</button>
        </div>
      </div>

      <div class="pd-actions">
        <button class="btn btn-primary" id="pdAddBtn" ${!inStock ? "disabled" : ""} onclick="handleAddToCart()">Add to Cart</button>
        <button class="btn btn-dark" id="pdBuyBtn" ${!inStock ? "disabled" : ""} onclick="handleBuyNow()">Buy Now</button>
      </div>

      <div class="pd-trust">
        <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Secure checkout</div>
        <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Easy 7-day returns</div>
        <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Cash on Delivery available</div>
      </div>
    </div>`;

  renderRelatedProducts(p);
}

function stepQty(delta) {
  const input = document.getElementById("pdQtyInput");
  const max = currentProduct ? currentProduct.stock : 99;
  selectedQty = Math.max(1, Math.min(selectedQty + delta, max));
  input.value = selectedQty;
}

function handleAddToCart() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, selectedQty);
}

function handleBuyNow() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, selectedQty);
  window.location.href = "checkout.html";
}

function renderRelatedProducts(p) {
  const grid = document.getElementById("relatedGrid");
  if (!grid) return;
  const related = products.filter((item) => item.category === p.category && item.id !== p.id).slice(0, 4);
  grid.innerHTML = related.length
    ? related.map(productCardHTML).join("")
    : `<p style="color:var(--muted)">No related products yet.</p>`;
}

document.addEventListener("DOMContentLoaded", renderProductDetail);