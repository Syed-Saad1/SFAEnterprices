const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.onclick = function () {
  mobileMenu.classList.toggle("hidden");
};

// SEARCH FUNCTION
function setupSearch(inputId) {
  const searchInput = document.getElementById(inputId);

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

    // AUTO SCROLL
    if (firstVisibleCard && searchValue !== "") {
      setTimeout(() => {
        window.scrollTo({
          top: firstVisibleCard.offsetTop - 100,
          behavior: "smooth",
        });
      }, 200);
    }
  });
}

// Desktop + Mobile Search
setupSearch("desktopSearch");
setupSearch("mobileSearch");
