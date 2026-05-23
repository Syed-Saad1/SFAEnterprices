const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.onclick = () => {
  mobileMenu.classList.toggle("hidden");
};

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const cards = document.querySelectorAll(".product-card");
  let first = null;

  cards.forEach((card) => {
    const name =
      card.querySelector(".product-name")?.innerText.toLowerCase() || "";

    if (name.includes(value)) {
      card.style.display = "block";
      if (!first) first = card;
    } else {
      card.style.display = "none";
    }
  });

  if (first && value !== "") {
    setTimeout(() => {
      window.scrollTo({
        top: first.offsetTop - 120,
        behavior: "smooth",
      });
    }, 150);
  }
});
