let h1 = document.querySelector(".dobro");
h1.addEventListener("click", function () {
  h1.style.color = "blue";
});
let burger = document.querySelector(".burger-menu");
let nav = document.querySelector("nav");
burger.addEventListener("click", function () {
  nav.classList.toggle("active");
});
