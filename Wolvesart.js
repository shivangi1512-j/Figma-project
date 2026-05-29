// MENU BUTTON
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", () => {
  alert("Menu Opened 🚀");
});

// EXPLORE BUTTON
const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", () => {
  alert("Exploring Projects 🎨");
});

// CARD HOVER EFFECT
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 15px 35px rgba(255,91,31,0.3)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "none";
  });
});