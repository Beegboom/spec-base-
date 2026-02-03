const form = document.querySelector("#specForm");
const list = document.querySelector("#specList");

// Массив для хранения спецификаций в памяти
let specs = [];

const STORAGE_KEY = "specBaseItems";

// Загружаем данные из LocalStorage при старте
const loadSpecs = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  specs = saved ? JSON.parse(saved) : [];
};

// Сохраняем данные в LocalStorage
const saveSpecs = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(specs));
};

// Отрисовываем список на странице
const renderSpecs = () => {
  list.innerHTML = "";

  specs.forEach((spec) => {
    const item = document.createElement("div");
    item.className = "spec-card";

    const title = document.createElement("h3");
    title.textContent = spec.title;

    const details = document.createElement("p");
    details.textContent = spec.details;

    item.append(title, details);
    list.append(item);
  });
};

// Добавляем новую спецификацию из формы
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = form.title.value.trim();
  const details = form.details.value.trim();

  if (!title || !details) {
    return;
  }

  specs.push({ title, details });
  saveSpecs();
  renderSpecs();
  form.reset();
});

loadSpecs();
renderSpecs();
