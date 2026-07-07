// Menú hamburguesa
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navMenu");

function closeMenu() {
  menu.classList.remove("is-open");
  toggle.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menú");
}

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

// Cerrar al hacer clic en un enlace
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Cerrar con tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

// Año dinámico en el footer
document.getElementById("year").textContent = new Date().getFullYear();
