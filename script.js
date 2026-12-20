const DATA_URL = "data.json?v=6";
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
if (!Array.isArray(favourites)) favourites = [];
if (!Array.isArray(submissions)) submissions = [];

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
    return true;
  } catch (error) {
    console.error("Could not save browser data:", error);
    elements.status.textContent = "Your browser could not save changes. Check storage settings.";
    return false;
  }
}

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function loadRecords() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("data.json must contain an array.");
    records = [...data, ...submissions];
    elements.status.textContent = `Loaded ${data.length} distinct published monitoring points across Golbazar Municipality. Personal browser submissions are shown separately on this device.`;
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
    const searchable = [record.name, record.area, record.details, record.category, record.date, record.ward, record.source].join(" ").toLowerCase();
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
  const sourceLink = typeof record.sourceUrl === "string" && /^https:\/\/nrm\.com\.np\//i.test(record.sourceUrl)
    ? `<a class="table-source" href="${escapeHTML(record.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open source ↗</a>`
    : `<span class="table-source missing">Local entry</span>`;
  return `
    <tr>
      <td><span class="point-name">${escapeHTML(record.name)}</span><span class="point-area">${escapeHTML(record.area)}</span></td>
      <td>Ward ${escapeHTML(record.ward ?? "—")}</td>
      <td class="numeric"><span class="depth-value">${Number.isFinite(depth) ? depth.toFixed(2) : "—"} m</span></td>
      <td>${formatDate(record.date)}</td>
      <td>${sourceLink}</td>
      <td class="favourite-cell"><button class="save-button" type="button" data-action="favourite" data-id="${escapeHTML(record.id)}" aria-label="${isSaved ? "Remove from" : "Add to"} saved records" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button></td>
    </tr>`;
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
  const uniqueAreas = new Set(visibleRecords.map(record => `${String(record.name).trim().toLowerCase()}|${record.ward}`));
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
  renderDepthChart(visibleRecords);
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
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(values.date)
    && !Number.isNaN(new Date(`${values.date}T00:00:00`).getTime())
    && getLocalDateString(new Date(`${values.date}T00:00:00`)) === values.date
    && values.date <= getLocalDateString();
  const checks = {
    name: values.name.trim() ? "" : "Enter a monitoring point or location name.",
    area: values.area.trim() ? "" : "Enter the tole or area.",
    ward: Number.isInteger(Number(values.ward)) && Number(values.ward) >= 1 && Number(values.ward) <= 14 ? "" : "Choose a valid ward number.",
    category: values.category ? "" : "Choose a record type.",
    score: Number.isFinite(depth) && depth >= 0 && depth <= 100 ? "" : "Enter a depth between 0 and 100 metres.",
    date: validDate ? "" : "Choose a valid date today or earlier.",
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
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: values.name.trim(),
    area: values.area.trim(),
    ward: Number(values.ward),
    category: values.category,
    score: depth,
    depth_m: depth,
    date: values.date,
    details: values.details.trim(),
    source: values.source.trim(),
    verifiedBySubmitter: true
  };
  const nextSubmissions = [...submissions, newRecord];
  const saved = saveStorage(STORAGE_KEYS.submissions, nextSubmissions);
  submissions = nextSubmissions;
  records = [...records, newRecord];
  elements.form.reset();
  elements.feedback.textContent = saved
    ? "Measurement added on this device only. Verify it and document its source before including it in the shared dataset."
    : "This entry is visible for this session, but your browser could not save it. It may disappear when you reload.";
  clearFilters();
  document.querySelector("#explore").scrollIntoView({ behavior: "smooth" });
}

const THEME_NAMES = ["light","dark","ocean","forest","sunset","lavender","rose","high-contrast"];

function setupTheme() {
  const picker = document.querySelector("#theme-picker");
  if (!picker) return;
  const savedTheme = readStorage(STORAGE_KEYS.theme, "light");
  const initialTheme = THEME_NAMES.includes(savedTheme) ? savedTheme : "light";
  document.documentElement.setAttribute("data-theme", initialTheme);
  document.body.setAttribute("data-theme", initialTheme);
  picker.value = initialTheme;
  picker.addEventListener("change", () => {
    const nextTheme = THEME_NAMES.includes(picker.value) ? picker.value : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    document.body.setAttribute("data-theme", nextTheme);
    saveStorage(STORAGE_KEYS.theme, nextTheme);
  });
}

function renderDepthChart(visibleRecords) {
  const chart = document.querySelector("#depth-chart");
  const validRecords = visibleRecords
    .map(record => ({ name: record.name, depth: Number(record.depth_m ?? record.score) }))
    .filter(record => Number.isFinite(record.depth) && record.depth >= 0)
    .sort((a, b) => b.depth - a.depth);
  document.querySelector("#chart-total").textContent = `${validRecords.length} reading${validRecords.length === 1 ? "" : "s"}`;
  chart.setAttribute("aria-label", validRecords.length
    ? `Horizontal bar chart comparing water depth: ${validRecords.map(record => `${record.name}, ${record.depth.toFixed(2)} metres`).join("; ")}`
    : "No measurements available for this selection");
  if (!validRecords.length) {
    chart.innerHTML = '<p class="chart-empty">No measurements to compare. Reset the filters to show the full dataset.</p>';
    return;
  }
  chart.innerHTML = validRecords.map(record => {
    const width = Math.min(100, (record.depth / 35) * 100);
    return `<div class="depth-row">
      <span class="depth-label" title="${escapeHTML(record.name)}">${escapeHTML(record.name)}</span>
      <div class="depth-track" aria-hidden="true"><div class="depth-bar" style="width:${width.toFixed(2)}%"></div></div>
      <span class="depth-number">${record.depth.toFixed(2)} m</span>
    </div>`;
  }).join("");
}

function setupChatbot() {
  const panel = document.querySelector("#chat-panel");
  const launcher = document.querySelector("#chat-launcher");
  const messages = document.querySelector("#chat-messages");
  const input = document.querySelector("#chat-input");
  const addMessage = (message, sender) => {
    const bubble = document.createElement("p");
    bubble.className = sender === "user" ? "user-message" : "bot-message";
    bubble.textContent = message;
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  };
  const answer = question => {
    const q = question.toLowerCase();
    if (q.includes("depth") || q.includes("metre") || q.includes("meter")) return "Ground-to-water depth is the distance from the ground surface to the water level inside the monitored well. A larger number means the water surface is deeper below ground at that monitoring point.";
    if (q.includes("safe") || q.includes("drink") || q.includes("quality")) return "This dataset measures water level only. It does not test bacteria, chemicals, or drinking-water quality. Do not use these readings to decide whether water is safe to drink; use a certified water-quality test.";
    if (q.includes("source") || q.includes("data") || q.includes("record") || q.includes("location") || q.includes("well")) return "The dataset contains nine separately identified monitoring wells across Golbazar Municipality, including Balkawa, Jaruwa, Choharwa, Nipane Magartol, Janta School, Danda Tol, Kashipur and Salhes Temple. Each record includes its own monitoring-point source link. These are secondary published measurements, not measurements collected by this website or its student author.";
    if (q.includes("theme") || q.includes("colour") || q.includes("color")) return "Use the Theme selector in the top navigation. There are eight choices: Light, Dark, Ocean, Forest, Sunset, Lavender, Rose and High contrast. Your choice is saved on this device.";
    if (q.includes("chart") || q.includes("bar")) return "The horizontal bar chart compares ground-to-water depth for the currently visible monitoring wells. Longer bars represent greater depth below ground.";
    if (q.includes("contact") || q.includes("phone") || q.includes("email") || q.includes("support")) return "For official local enquiries, contact Golbazar Ward 11 at +977 9852837013 or golbazarmun11@gmail.com. The municipality office lists +977 9852837117 and info@golbazarmun.gov.np. These are municipal contacts, not a website helpdesk.";
    if (q.includes("favourite") || q.includes("save")) return "Select the heart on a record to save it. Use the Saved only filter to see favourites. Saved items are stored in this browser on this device.";
    if (q === "hi" || q === "hello" || q === "hey" || q.startsWith("hello ") || q.startsWith("hey ")) return "Hello! Ask me about water depth, the dataset source, the chart, themes, favourites, or official municipal contacts.";
    return "I can help with water-depth meaning, drinking-water safety, data sources, the pie chart, themes, favourites and official municipal contacts. Try one of those topics.";
  };
  const ask = question => {
    const clean = question.trim().slice(0, 240);
    if (!clean) return;
    addMessage(clean, "user");
    addMessage(answer(clean), "bot");
  };
  launcher.addEventListener("click", () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    launcher.setAttribute("aria-expanded", String(opening));
    if (opening) input.focus();
  });
  document.querySelector("#chat-close").addEventListener("click", () => {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  });
  document.querySelector("#chat-form").addEventListener("submit", event => {
    event.preventDefault();
    ask(input.value);
    input.value = "";
    input.focus();
  });
  document.querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", () => ask(button.dataset.question));
  });
}

function setupContributionForm() {
  const details = document.querySelector("#record-details");
  const counter = document.querySelector("#details-count");
  const date = document.querySelector("#checked-date");
  if (date) date.max = getLocalDateString();
  if (details && counter) {
    const updateCount = () => {
      counter.textContent = `${details.value.length} / 300`;
      counter.classList.toggle("near-limit", details.value.length >= 270);
    };
    details.addEventListener("input", updateCount);
    updateCount();
  }
}

function initialise() {
  setupTheme();
  setupChatbot();
  setupContributionForm();
  elements.search.addEventListener("input", render);
  elements.category.addEventListener("change", render);
  elements.sort.addEventListener("change", render);
  elements.favouritesOnly.addEventListener("change", render);
  elements.container.addEventListener("click", handleCardClick);
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);
  document.querySelector("#empty-reset")?.addEventListener("click", clearFilters);
  elements.form.addEventListener("submit", handleFormSubmit);
  loadRecords();
}

initialise();
