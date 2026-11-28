// ===== Light/dark mode toggle =====
const root = document.documentElement;
const button = document.getElementById("theme-toggle");

// Which theme is showing right now?
function currentTheme() {
  const picked = root.getAttribute("data-theme");
  if (picked) return picked;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Label the button with the theme you'd switch TO
function updateButton() {
  button.textContent = currentTheme() === "dark" ? "☀️" : "🌙";
}

// Use the visitor's saved choice, if any
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
} catch (e) {}
updateButton();

// Flip the theme on click and remember it
button.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  updateButton();
});

// ===== Highlight the current page in the menu =====
const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach((link) => {
  if (link.getAttribute("href") === page) link.classList.add("active");
});

// ===== Keep the footer year current =====
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
