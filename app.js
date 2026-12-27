const searchInput = document.querySelector("#searchInput");
const filterButtons = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".guide-card")];
const noResults = document.querySelector("#noResults");
let activeFilter = "todos";

function updateGuides() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === "todos" || card.dataset.category === activeFilter;
    const matchesText = card.textContent.toLocaleLowerCase("es").includes(query);
    const show = matchesCategory && matchesText;
    card.hidden = !show;
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}

searchInput.addEventListener("input", updateGuides);
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    updateGuides();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
document.querySelector("#year").textContent = new Date().getFullYear();
