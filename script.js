const DATA_URL = "data.json";
const STORAGE_KEYS = { favourites: "golbazarWard11Favourites", submissions: "golbazarWard11Submissions", theme: "golbazarWard11Theme" };
const CATEGORY_LABELS = { waste: "Waste collection", litter: "Litter / dumping", "public-bin": "Public bins", drainage: "Drainage / sanitation", other: "Other" };

const elements = {
  container: document.querySelector("#records-container"),
  empty: document.querySelector("#empty-state"),
  search: document.querySelector("#search-input"),
  category: document.querySelector("#category-filter"),
  sort: document.querySelector("#sort-select"),
  favouritesOnly: document.querySelector("#favourites-only"),
  resultCount: document.querySelector("#result-count"),
  resultDescription: document.querySelector("#results-description"),
  status: document.querySelector("#data-status"),
  form: document.querySelector("#record-form"),
  feedback: document.querySelector("#form-feedback")
};

let records = [];
let favourites = readStorage(STORAGE_KEYS.favourites, []);
let submissions = readStorage(STORAGE_KEYS.submissions, []);

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.warn("Could not read saved browser data:", error);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Could not save browser data:", error);
    elements.status.textContent = "Your browser could not save changes. Check storage settings.";
  }
}

async function loadRecords() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("data.json must contain an array.");
    records = [...data, ...submissions];
    elements.status.textContent = "Local dataset loaded. Add verified field observations to build the ward snapshot.";
  } catch (error) {
    console.error("Unable to load data.json:", error);
    records = [...submissions];
    elements.status.textContent = "The local data file could not be loaded. Check data.json and use Live Server or GitHub Pages.";
  }
  elements.container.setAttribute("aria-busy", "false");
  render();
}

function getVisibleRecords() {
  const searchTerm = elements.search.value.trim().toLowerCase();
  const category = elements.category.value;
  const savedOnly = elements.favouritesOnly.checked;
  const filtered = records.filter(record => {
    const searchable = [record.name, record.area, record.details, record.category].join(" ").toLowerCase();
    return searchable.includes(searchTerm)
      && (category === "all" || record.category === category)
      && (!savedOnly || favourites.includes(record.id));
  });
  const sortMode = elements.sort.value;
  return filtered.sort((a, b) => {
    if (sortMode === "score-high") return Number(b.score) - Number(a.score);
    if (sortMode === "score-low") return Number(a.score) - Number(b.score);
    if (sortMode === "name") return a.name.localeCompare(b.name);
    return new Date(b.date) - new Date(a.date);
  });
}

function renderCard(record) {
  const isSaved = favourites.includes(record.id);
  const score = Number(record.score);
  return `
    <article class="record-card">
      <div class="card-top">
        <span class="category-tag">${CATEGORY_LABELS[record.category] || "Other"}</span>
        <button class="save-button" type="button" data-action="favourite" data-id="${escapeHTML(record.id)}" aria-label="${isSaved ? "Remove from" : "Add to"} favourites" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <h3>${escapeHTML(record.name)}</h3>
      <span class="card-area">⌖ ${escapeHTML(record.area)} · Ward 11</span>
      <p class="card-details">${escapeHTML(record.details)}</p>
      <div class="card-footer"><span>Checked: ${formatDate(record.date)}</span><span class="score">Cleanliness: ${Number.isFinite(score) ? score + "/5" : "Not rated"}</span></div>
    </article>`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function formatDate(value) {
  if (!value) return "Date not given";
  const date = new Date(value + "T00:00:00");
  return Number.isNaN(date.getTime()) ? "Date not given" : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function renderSummary(visibleRecords) {
  const areas = visibleRecords.map(record => record.area.toLowerCase());
  const uniqueAreas = new Set(areas);
  const rated = visibleRecords.filter(record => Number.isFinite(Number(record.score)) && record.score !== "");
  const scoreTotal = rated.reduce((total, record) => total + Number(record.score), 0);
  const average = rated.length ? (scoreTotal / rated.length).toFixed(1) : "—";
  document.querySelector("#total-records").textContent = visibleRecords.length;
  document.querySelector("#area-count").textContent = uniqueAreas.size;
  document.querySelector("#average-score").textContent = average;
  document.querySelector("#favourite-count").textContent = favourites.length;
}

function render() {
  const visibleRecords = getVisibleRecords();
  elements.container.innerHTML = visibleRecords.map(renderCard).join("");
  elements.empty.hidden = visibleRecords.length !== 0;
  elements.resultCount.textContent = `${visibleRecords.length} RECORD${visibleRecords.length === 1 ? "" : "S"}`;
  elements.resultDescription.textContent = `Showing ${visibleRecords.length} of ${records.length} observations`;
  renderSummary(visibleRecords);
}

function handleCardClick(event) {
  const button = event.target.closest('[data-action="favourite"]');
  if (!button) return;
  const { id } = button.dataset;
  favourites = favourites.includes(id) ? favourites.filter(item => item !== id) : [...favourites, id];
  saveStorage(STORAGE_KEYS.favourites, favourites);
  render();
}

function clearFilters() {
  elements.search.value = "";
  elements.category.value = "all";
  elements.sort.value = "newest";
  elements.favouritesOnly.checked = false;
  render();
}

function showError(field, message) {
  document.querySelector(`#${field}-error`).textContent = message;
  document.querySelector(`#${field}`).setAttribute("aria-invalid", message ? "true" : "false");
}

function validateForm(formData) {
  const values = Object.fromEntries(formData.entries());
  const checks = {
    name: values.name.trim() ? "" : "Enter a place or location name.",
    area: values.area.trim() ? "" : "Enter the tole or area.",
    category: values.category ? "" : "Choose a category.",
    score: /^[1-5]$/.test(values.score) ? "" : "Choose a score from 1 to 5.",
    date: values.date && values.date <= new Date().toISOString().slice(0, 10) ? "" : "Choose today or an earlier date.",
    details: values.details.trim().length >= 10 ? "" : "Add at least 10 characters about what you observed.",
    source: values.source ? "" : "Tell us how you verified this."
  };
  Object.entries(checks).forEach(([field, message]) => showError(field, message));
  return Object.values(checks).every(message => !message);
}

function handleFormSubmit(event) {
  event.preventDefault();
  const formData = new FormData(elements.form);
  if (!validateForm(formData)) {
    elements.feedback.textContent = "Please correct the highlighted fields.";
    return;
  }
  const values = Object.fromEntries(formData.entries());
  const newRecord = {
    id: `local-${Date.now()}`,
    name: values.name.trim(),
    area: values.area.trim(),
    ward: 11,
    category: values.category,
    score: Number(values.score),
    date: values.date,
    details: values.details.trim(),
    source: values.source,
    verifiedBySubmitter: true
  };
  submissions = [...submissions, newRecord];
  records = [...records, newRecord];
  saveStorage(STORAGE_KEYS.submissions, submissions);
  elements.form.reset();
  elements.feedback.textContent = "Observation added on this device. Remember to record its source in sources.md before submission.";
  clearFilters();
  document.querySelector("#explore").scrollIntoView({ behavior: "smooth" });
}

function setupTheme() {\n  const toggle = document.querySelector("#theme-toggle");\n  const savedTheme = readStorage(STORAGE_KEYS.theme, "light");\n  document.documentElement.dataset.theme = savedTheme;\n  toggle.setAttribute("aria-pressed", String(savedTheme === "dark"));\n  toggle.innerHTML = savedTheme === "dark" ? "☀ <span>Theme</span>" : "☾ <span>Theme</span>";\n  toggle.addEventListener("click", () => {\n    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";\n    document.documentElement.dataset.theme = nextTheme;\n    toggle.setAttribute("aria-pressed", String(nextTheme === "dark"));\n    toggle.innerHTML = nextTheme === "dark" ? "☀ <span>Theme</span>" : "☾ <span>Theme</span>";\n    saveStorage(STORAGE_KEYS.theme, nextTheme);\n  });\n}\n\nfunction initialise() {
  setupTheme();\n  elements.search.addEventListener("input", render);
  elements.category.addEventListener("change", render);
  elements.sort.addEventListener("change", render);
  elements.favouritesOnly.addEventListener("change", render);
  elements.container.addEventListener("click", handleCardClick);
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);
  elements.form.addEventListener("submit", handleFormSubmit);
  loadRecords();
}

initialise();