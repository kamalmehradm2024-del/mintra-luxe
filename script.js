const countdownEl = document.getElementById("countdown");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

let totalSeconds = 8 * 3600 + 14 * 60 + 27;

function renderCountdown() {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  if (countdownEl) {
    countdownEl.textContent = `${hours}:${minutes}:${seconds}`;
  }

  totalSeconds = totalSeconds > 0 ? totalSeconds - 1 : 8 * 3600 + 14 * 60 + 27;
}

renderCountdown();
setInterval(renderCountdown, 1000);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    productCards.forEach((card) => {
      const categories = card.dataset.category || "";
      const showCard = selectedFilter === "all" || categories.includes(selectedFilter);
      card.classList.toggle("hidden", !showCard);
    });
  });
});
