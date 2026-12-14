const DATA_URL = "data.json";
const STORAGE_KEYS = { favourites: "golbazarWard11Favourites", submissions: "golbazarWard11Submissions", theme: "golbazarWard11Theme" };
const CATEGORY_LABELS = { groundwater: "Groundwater monitoring" };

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
    elements.status.textContent = `Loaded ${data.length} published monitoring readings for Balkawa TW-01. Personal browser submissions are shown separately on this device.`;
  } catch (error) {
    console.error("Unable to load data.json:", error);
    records = [...submissions];
    elements.status.textContent = "The groundwater dataset could not be loaded. Check data.json and use Live Server or GitHub Pages.";
  }
  elements.container.setAttribute("aria-busy", "false");
  render();
}

function getVisibleRecords() {
  const searchTerm = elements.search.value.trim().toLowerCase();
  const category = elements.category.value;
  const savedOnly = elements.favouritesOnly.checked;
  const filtered = records.filter(record => {
    const searchable = [record.name, record.area, record.details, record.category, record.date].join(" ").toLowerCase();
    return searchable.includes(searchTerm)
      && (category === "all" || record.category === category)
      && (!savedOnly || favourites.includes(record.id));
  });
  const sortMode = elements.sort.value;
  return filtered.sort((a, b) => {
    if (sortMode === "depth-high") return Number(b.depth_m ?? b.score) - Number(a.depth_m ?? a.score);
    if (sortMode === "depth-low") return Number(a.depth_m ?? a.score) - Number(b.depth_m ?? b.score);
    if (sortMode === "name") return a.name.localeCompare(b.name);
    return new Date(b.date) - new Date(a.date);
  });
}

function renderCard(record) {
  const isSaved = favourites.includes(record.id);
  const depth = Number(record.depth_m ?? record.score);
  const sourceLabel = record.verifiedBySubmitter === false ? "Published monitoring data" : "Community submission";
  return `
    <article class="record-card">
      <div class="card-top">
        <span class="category-tag">${CATEGORY_LABELS[record.category] || "Groundwater"}</span>
        <button class="save-button" type="button" data-action="favourite" data-id="${escapeHTML(record.id)}" aria-label="${isSaved ? "Remove from" : "Add to"} favourites" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <h3>${escapeHTML(record.name)}</h3>
      <span class="card-area">⌖ ${escapeHTML(record.area)} · Ward 11</span>
      <p class="card-details">${escapeHTML(record.details)}</p>
      <div class="water-depth"><strong>${Number.isFinite(depth) ? depth.toFixed(2) : "—"} m</strong><span>Ground to water</span></div>
      <div class="card-footer"><span>Measured: ${formatDate(record.date)}</span><span class="score">${sourceLabel}</span></div>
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
  const uniqueAreas = new Set(visibleRecords.map(record => String(record.area).toLowerCase()));
  const depths = visibleRecords.map(record => Number(record.depth_m ?? record.score)).filter(Number.isFinite);
  const average = depths.length ? (depths.reduce((total, depth) => total + depth, 0) / depths.length).toFixed(2) : "—";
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
  elements.resultDescription.textContent = `Showing ${visibleRecords.length} of ${records.length} monitoring readings`;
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
  document.querySelector(`[name="${field}"]`)?.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateForm(formData) {
  const values = Object.fromEntries(formData.entries());
  const depth = Number(values.score);
  const checks = {
    name: values.name.trim() ? "" : "Enter a monitoring point or location name.",
    area: values.area.trim() ? "" : "Enter the tole or area.",
    category: values.category ? "" : "Choose a record type.",
    score: Number.isFinite(depth) && depth >= 0 && depth <= 100 ? "" : "Enter a depth between 0 and 100 metres.",
    date: values.date && values.date <= new Date().toISOString().slice(0, 10) ? "" : "Choose today or an earlier date.",
    details: values.details.trim().length >= 10 ? "" : "Add at least 10 characters about the measurement.",
    source: values.source.trim().length >= 3 ? "" : "Describe the source of this measurement."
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
  const depth = Number(values.score);
  const newRecord = {
    id: `local-${Date.now()}`,
    name: values.name.trim(),
    area: values.area.trim(),
    ward: 11,
    category: values.category,
    score: depth,
    depth_m: depth,
    date: values.date,
    details: values.details.trim(),
    source: values.source.trim(),
    verifiedBySubmitter: true
  };
  submissions = [...submissions, newRecord];
  records = [...records, newRecord];
  saveStorage(STORAGE_KEYS.submissions, submissions);
  elements.form.reset();
  elements.feedback.textContent = "Measurement added on this device only. Verify it and document its source before including it in the shared dataset.";
  clearFilters();
  document.querySelector("#explore").scrollIntoView({ behavior: "smooth" });
}

function setupTheme() {
  const toggle = document.querySelector("#theme-toggle");
  const savedTheme = readStorage(STORAGE_KEYS.theme, "light");
  document.documentElement.dataset.theme = savedTheme;
  toggle.setAttribute("aria-pressed", String(savedTheme === "dark"));
  toggle.innerHTML = savedTheme === "dark" ? "☀ <span>Theme</span>" : "☾ <span>Theme</span>";
  toggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    toggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
    toggle.innerHTML = nextTheme === "dark" ? "☀ <span>Theme</span>" : "☾ <span>Theme</span>";
    saveStorage(STORAGE_KEYS.theme, nextTheme);
  });
}

function initialise() {
  setupTheme();
  elements.search.addEventListener("input", render);
  elements.category.addEventListener("change", render);
  elements.sort.addEventListener("change", render);
  elements.favouritesOnly.addEventListener("change", render);
  elements.container.addEventListener("click", handleCardClick);
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);
  elements.form.addEventListener("submit", handleFormSubmit);
  loadRecords();
}

initialise();
