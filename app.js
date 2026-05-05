const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.onclick = function () {
  mobileMenu.classList.toggle("hidden");
};
