const form = document.querySelector("#specForm");
const list = document.querySelector("#specList");
const emptyState = document.querySelector("#emptyState");
const clearAllButton = document.querySelector("#clearAll");

const STORAGE_KEY = "specBaseItems";

const loadSpecs = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveSpecs = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const renderSpecs = () => {
  const items = loadSpecs();
  list.innerHTML = "";

  if (items.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  items.forEach((item) => {
    const card = document.createElement("li");
    card.className = "spec-card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const details = document.createElement("p");
    details.textContent = item.details;

    card.append(title, details);
    list.append(card);
  });
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = form.title.value.trim();
  const details = form.details.value.trim();

  if (!title || !details) {
    return;
  }

  const items = loadSpecs();
  items.unshift({ title, details, createdAt: Date.now() });
  saveSpecs(items);

  form.reset();
  renderSpecs();
});

clearAllButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderSpecs();
});

renderSpecs();
