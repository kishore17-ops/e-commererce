/* ==========================================================================
   ShopEase — cart.js
   Renders the shopping cart page: line items, quantity controls, and the
   order summary. Depends on app.js (cart storage utilities) + products.js.
   ========================================================================== */

function renderCartPage() {
  const wrap = document.getElementById("cartLayout");
  const emptyWrap = document.getElementById("emptyCart");
  const itemsList = document.getElementById("cartItemsList");
  if (!wrap || !itemsList) return;

  const cart = getCart();

  if (cart.length === 0) {
    wrap.style.display = "none";
    emptyWrap.style.display = "block";
    return;
  }
  wrap.style.display = "grid";
  emptyWrap.style.display = "none";

  itemsList.innerHTML = cart
    .map((item) => {
      const p = getProductById(item.id);
      if (!p) return "";
      return `
      <div class="cart-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-cat">${p.category}</div>
        </div>
        <div class="qty-selector">
          <button type="button" aria-label="Decrease quantity" onclick="changeQty(${p.id}, -1)">−</button>
          <input type="text" readonly value="${item.qty}" aria-label="Quantity">
          <button type="button" aria-label="Increase quantity" onclick="changeQty(${p.id}, 1)">+</button>
        </div>
        <div class="cart-item-price">${formatINR(p.price * item.qty)}</div>
        <button class="remove-btn" onclick="removeItem(${p.id})">Remove</button>
      </div>`;
    })
    .join("");

  renderCartSummary();
}

function renderCartSummary() {
  const subtotalEl = document.getElementById("cartSubtotal");
  const deliveryEl = document.getElementById("cartDelivery");
  const totalEl = document.getElementById("cartTotal");
  if (!subtotalEl) return;

  const subtotal = cartSubtotal();
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  const total = subtotal + delivery;

  subtotalEl.textContent = formatINR(subtotal);
  deliveryEl.textContent = delivery === 0 ? "FREE" : formatINR(delivery);
  totalEl.textContent = formatINR(total);
}

function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  const newQty = item.qty + delta;
  if (newQty < 1) {
    removeItem(productId);
    return;
  }
  updateCartQty(productId, newQty);
  renderCartPage();
}

function removeItem(productId) {
  const p = getProductById(productId);
  removeFromCart(productId);
  if (p) showToast(`${p.name} removed from cart`);
  renderCartPage();
}

document.addEventListener("DOMContentLoaded", renderCartPage);