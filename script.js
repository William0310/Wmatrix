const yearElement = document.getElementById("year");
const toolCards = [...document.querySelectorAll("#tool-grid .tool-card, #tool-grid .tool-card-link")];
const searchForm = document.getElementById("tool-search");
const searchInput = document.getElementById("search-input");
const clearButton = document.getElementById("search-clear");
const emptyState = document.getElementById("search-empty");
const homeButton = document.getElementById("nav-home");
const toolboxButton = document.getElementById("nav-toolbox");
const toolboxElement = document.getElementById("toolbox");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

function normalizeText(value) {
  return value.trim().toLowerCase();
}

function filterTools(query) {
  const normalizedQuery = normalizeText(query);
  let visibleCount = 0;

  for (const card of toolCards) {
    const searchableText = normalizeText(card.textContent || "");
    const isMatch = normalizedQuery === "" || searchableText.includes(normalizedQuery);

    card.classList.toggle("is-hidden", !isMatch);
    visibleCount += isMatch ? 1 : 0;
  }

  if (emptyState) {
    emptyState.hidden = visibleCount !== 0;
  }

  if (clearButton) {
    clearButton.hidden = normalizedQuery === "";
  }
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    filterTools(event.target.value);
  });
}

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchInput?.focus();
  });
}

if (clearButton) {
  clearButton.addEventListener("click", () => {
    if (!searchInput) {
      return;
    }

    searchInput.value = "";
    filterTools("");
    searchInput.focus();
  });
}

if (homeButton) {
  homeButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (toolboxButton && toolboxElement) {
  toolboxButton.addEventListener("click", () => {
    toolboxElement.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

filterTools("");
