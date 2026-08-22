/* ==========================================================================
   ShopEase — checkout.js
   Renders the order summary from the cart, validates the checkout form,
   and shows a success modal (then clears the cart) on Place Order.
   ========================================================================== */

function renderOrderSummary() {
  const list = document.getElementById("orderLines");
  const subtotalEl = document.getElementById("coSubtotal");
  const deliveryEl = document.getElementById("coDelivery");
  const totalEl = document.getElementById("coTotal");
  const placeBtn = document.getElementById("placeOrderBtn");
  if (!list) return;

  const cart = getCart();

  if (cart.length === 0) {
    list.innerHTML = `<p style="color:var(--muted)">Your cart is empty. <a href="products.html" style="color:var(--primary);font-weight:600;">Go shopping</a></p>`;
    if (placeBtn) placeBtn.disabled = true;
    subtotalEl.textContent = deliveryEl.textContent = totalEl.textContent = formatINR(0);
    return;
  }

  list.innerHTML = cart
    .map((item) => {
      const p = getProductById(item.id);
      if (!p) return "";
      return `<div class="order-line"><span class="name">${p.name} × ${item.qty}</span><span>${formatINR(p.price * item.qty)}</span></div>`;
    })
    .join("");

  const subtotal = cartSubtotal();
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  const total = subtotal + delivery;

  subtotalEl.textContent = formatINR(subtotal);
  deliveryEl.textContent = delivery === 0 ? "FREE" : formatINR(delivery);
  totalEl.textContent = formatINR(total);
}

/* ---------------- Validation ---------------- */

function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(inputId + "Error");
  if (!input) return;
  if (message) {
    input.classList.add("error");
    if (errorEl) { errorEl.textContent = message; errorEl.classList.add("show"); }
  } else {
    input.classList.remove("error");
    if (errorEl) errorEl.classList.remove("show");
  }
  return !message;
}

function validateCheckoutForm() {
  let valid = true;
  const name = document.getElementById("coName").value.trim();
  const email = document.getElementById("coEmail").value.trim();
  const phone = document.getElementById("coPhone").value.trim();
  const address = document.getElementById("coAddress").value.trim();
  const city = document.getElementById("coCity").value.trim();
  const state = document.getElementById("coState").value.trim();
  const pincode = document.getElementById("coPincode").value.trim();

  valid = setFieldError("coName", name.length < 2 ? "Please enter your full name" : "") && valid;
  valid = setFieldError("coEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address" : "") && valid;
  valid = setFieldError("coPhone", !/^[0-9]{10}$/.test(phone) ? "Enter a valid 10-digit mobile number" : "") && valid;
  valid = setFieldError("coAddress", address.length < 5 ? "Please enter your full address" : "") && valid;
  valid = setFieldError("coCity", city.length < 2 ? "Please enter your city" : "") && valid;
  valid = setFieldError("coState", state.length < 2 ? "Please enter your state" : "") && valid;
  valid = setFieldError("coPincode", !/^[0-9]{6}$/.test(pincode) ? "Enter a valid 6-digit pincode" : "") && valid;

  return valid;
}

function generateOrderId() {
  return "SE" + Math.floor(100000 + Math.random() * 900000);
}

function placeOrder(e) {
  e.preventDefault();
  if (getCart().length === 0) return;
  if (!validateCheckoutForm()) {
    showToast("Please fix the highlighted fields");
    return;
  }

  const orderId = generateOrderId();
  document.getElementById("orderIdText").textContent = "Order ID: " + orderId;
  document.getElementById("successOverlay").classList.add("show");

  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function closeSuccessModal() {
  document.getElementById("successOverlay").classList.remove("show");
  window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrderSummary();
  const form = document.getElementById("checkoutForm");
  if (form) form.addEventListener("submit", placeOrder);

  ["coName", "coEmail", "coPhone", "coAddress", "coCity", "coState", "coPincode"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener("input", () => setFieldError(id, ""));
  });
});