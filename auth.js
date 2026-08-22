/* ==========================================================================
   ShopEase — auth.js
   Frontend-only demo authentication. Registered users are stored in
   localStorage as an array of {name, email, password}. Not secure,
   for demonstration purposes only — no real backend involved.
   ========================================================================== */

const USERS_KEY = "shopease_users";
const SESSION_KEY = "shopease_session";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function setFieldErrorAuth(inputId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(inputId + "Error");
  if (!input) return true;
  if (message) {
    input.classList.add("error");
    if (errorEl) { errorEl.textContent = message; errorEl.classList.add("show"); }
    return false;
  }
  input.classList.remove("error");
  if (errorEl) errorEl.classList.remove("show");
  return true;
}

function showAlert(id, message, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.className = "form-alert show " + type;
}

/* ---------------- Register ---------------- */

function initRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;

    let valid = true;
    valid = setFieldErrorAuth("regName", name.length < 2 ? "Please enter your name" : "") && valid;
    valid = setFieldErrorAuth("regEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address" : "") && valid;
    valid = setFieldErrorAuth("regPassword", password.length < 6 ? "Password must be at least 6 characters" : "") && valid;
    valid = setFieldErrorAuth("regConfirm", confirm !== password ? "Passwords do not match" : "") && valid;

    if (!valid) return;

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      showAlert("registerAlert", "An account with this email already exists.", "error");
      return;
    }

    users.push({ name, email, password });
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }));

    showAlert("registerAlert", "Account created! Redirecting to your account...", "success");
    setTimeout(() => (window.location.href = "index.html"), 1200);
  });

  ["regName", "regEmail", "regPassword", "regConfirm"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener("input", () => setFieldErrorAuth(id, ""));
  });
}

/* ---------------- Login ---------------- */

function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let valid = true;
    valid = setFieldErrorAuth("loginEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address" : "") && valid;
    valid = setFieldErrorAuth("loginPassword", password.length < 1 ? "Please enter your password" : "") && valid;
    if (!valid) return;

    const users = getUsers();
    const match = users.find((u) => u.email === email && u.password === password);

    if (!match) {
      showAlert("loginAlert", "Incorrect email or password. Please try again, or register a new account.", "error");
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: match.name, email: match.email }));
    showAlert("loginAlert", `Welcome back, ${match.name}! Redirecting...`, "success");
    setTimeout(() => (window.location.href = "index.html"), 1000);
  });

  ["loginEmail", "loginPassword"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener("input", () => setFieldErrorAuth(id, ""));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initRegisterForm();
  initLoginForm();
});