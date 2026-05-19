const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.onclick = function () {
  mobileMenu.classList.toggle("hidden");
};

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  const productCards = document.querySelectorAll(".product-card");

  let firstVisibleCard = null;

  productCards.forEach(function (card) {
    const productName = card
      .querySelector(".product-name")
      .innerText.toLowerCase();

    if (productName.includes(searchValue)) {
      card.style.display = "block";

      if (!firstVisibleCard) {
        firstVisibleCard = card;
      }
    } else {
      card.style.display = "none";
    }
  });

  // Auto Scroll Mobile + Desktop
  if (firstVisibleCard && searchValue !== "") {
    setTimeout(() => {
      window.scrollTo({
        top: firstVisibleCard.offsetTop - 100,
        behavior: "smooth",
      });
    }, 200);
  }
});
