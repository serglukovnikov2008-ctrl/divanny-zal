/* ============================================================
   Диванный зал — спринт 2: данные и API.
   Массив — единственный источник истины: меняем массив и
   целиком перерисовываем список. Сохранения в браузере пока нет.
   ============================================================ */

/* Настройки вынесены наверх и названы по смыслу */
const API_URL = "https://api.tvmaze.com/search/shows?q=";
const SEARCH_DELAY = 130;
const SUGGEST_LIMIT = 6;
const CHART_LIMIT = 8;
const HUE_COUNT = 8;
const SKELETON_COUNT = 6;
const TOAST_MS = 6000;
const DRAWER_MS = 280;
const ROULETTE_MS = 1250;
const ROULETTE_TICK = 70;
const TYPO_MIN = 4;
const TYPO_LONG = 7;
const YEAR_MIN = 1950;
const YEAR_MAX = 2026;
const DURATION_MAX = 240;
const ALL = "Все";
const SEED_IDS = ["f07", "f39", "f17"];

/* Переводы значений онлайн-источника */
const GENRE_RU = {
  "Drama":"Драма","Comedy":"Комедия","Crime":"Криминал","Thriller":"Триллер","Action":"Боевик",
  "Adventure":"Приключения","Science-Fiction":"Фантастика","Fantasy":"Фэнтези","Mystery":"Детектив",
  "Horror":"Ужасы","Romance":"Мелодрама","Family":"Семейный","Animation":"Анимация","Anime":"Аниме",
  "Documentary":"Документальный","History":"История","Music":"Музыка","Sports":"Спорт","War":"Военный",
  "Espionage":"Шпионский","Supernatural":"Сверхъестественное","Medical":"Медицинский","Legal":"Юридический",
  "Travel":"Путешествия","Food":"Кулинария","Nature":"Природа","Children":"Детский","Science":"Наука"
};
const TYPE_RU = {
  "Scripted":"Сериал","Animation":"Анимация","Reality":"Реалити","Documentary":"Документальный",
  "Talk Show":"Ток-шоу","Variety":"Шоу","News":"Новости","Sports":"Спорт"
};

/* Пары оттенков для постеров-заглушек по жанру */
const GENRE_HUES = {
  "Драма":["#9d6bff","#35d6ff"], "Комедия":["#ffb02e","#ff3d68"],
  "Фантастика":["#35d6ff","#9d6bff"], "Боевик":["#ff3d68","#ffb02e"],
  "Триллер":["#ff8a3d","#ff3d68"], "Криминал":["#ff3d68","#9d6bff"],
  "Фэнтези":["#9d6bff","#c6f24e"], "Мелодрама":["#ff3d68","#ffd166"],
  "Аниме":["#35d6ff","#c6f24e"], "Мультфильм":["#c6f24e","#35d6ff"],
  "Семейный":["#ffd166","#34d399"], "Приключения":["#ff8a3d","#35d6ff"],
  "Детектив":["#58a6ff","#9d6bff"], "История":["#ffb02e","#58a6ff"],
  "Документальный":["#34d399","#35d6ff"], "Музыка":["#c6f24e","#ff3d68"],
  "Мюзикл":["#ffd166","#9d6bff"], "Спорт":["#34d399","#ffb02e"],
  "Военный":["#ff8a3d","#58a6ff"], "Сверхъестественное":["#9d6bff","#ff3d68"]
};

/* Готовые подборки — сохранённые наборы фильтров на время сеанса */
const VIEWS = {
  family: { genres:["Семейный","Мультфильм","Комедия"], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:7.5, maxDuration:120, country:ALL, sort:"rating" },
  short:  { genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:7.5, maxDuration:100, country:ALL, sort:"duration" },
  ussr:   { genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:0, maxDuration:DURATION_MAX, country:"СССР", sort:"rating" },
  top:    { genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:8.4, maxDuration:DURATION_MAX, country:ALL, sort:"rating" }
};

/* Состояние приложения */
let source = "catalog";
let query = "";
let tokens = [];
let matches = [];
let visible = [];
let watchlist = [];
let selected = [];
let filters = { genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:0, maxDuration:DURATION_MAX, country:ALL, onlySaved:false };
let sortMode = "relevance";
let viewMode = "grid";
let suggestIndex = -1;
let drawerId = "";
let lastFocused = null;
let drawerTimer = null;
let toastTimer = null;
let undoAction = null;
let searchTimer = null;
let rouletteTimer = null;
let rouletteTick = null;
let dragId = null;
let posterSeq = 0;
let soundOn = false;
let audioCtx = null;
let lastMs = 0;

/* Поисковый индекс строится один раз */
const INDEX = [];

/* Ссылки на элементы */
const form = document.querySelector("#search-form");
const input = document.querySelector("#q");
const qError = document.querySelector("#q-error");
const suggest = document.querySelector("#suggest");
const searchBtn = document.querySelector("#search-btn");
const srcCatalog = document.querySelector("#src-catalog");
const srcOnline = document.querySelector("#src-online");
const quickChips = document.querySelector("#quick-chips");
const heroFound = document.querySelector("#hero-found");
const heroTotal = document.querySelector("#hero-total");
const heroTime = document.querySelector("#hero-time");
const sourceBadge = document.querySelector("#source-badge");
const resultsCount = document.querySelector("#results-count");
const resultsStatus = document.querySelector("#results-status");
const offlineBox = document.querySelector("#offline");
const offlineText = document.querySelector("#offline-text");
const retryBtn = document.querySelector("#retry-btn");
const genreChips = document.querySelector("#genre-chips");
const yearFrom = document.querySelector("#year-from");
const yearTo = document.querySelector("#year-to");
const yearFromVal = document.querySelector("#year-from-val");
const yearToVal = document.querySelector("#year-to-val");
const minRating = document.querySelector("#min-rating");
const minRatingVal = document.querySelector("#min-rating-val");
const maxDuration = document.querySelector("#max-duration");
const maxDurationVal = document.querySelector("#max-duration-val");
const countrySelect = document.querySelector("#country");
const onlySaved = document.querySelector("#only-saved");
const resetBtn = document.querySelector("#reset-filters");
const randomBtn = document.querySelector("#random-btn");
const sortSelect = document.querySelector("#sort");
const viewGrid = document.querySelector("#view-grid");
const viewList = document.querySelector("#view-list");
const list = document.querySelector("#list");
const list2 = document.querySelector("#list2");
const watchCount = document.querySelector("#watch-count");
const watchHours = document.querySelector("#watch-hours");
const topCount = document.querySelector("#top-count");
const watchLive = document.querySelector("#watch-live");
const selectAllBtn = document.querySelector("#select-all");
const deleteSelectedBtn = document.querySelector("#delete-selected");
const clearBtn = document.querySelector("#clear-watch");
const exportBtn = document.querySelector("#export-btn");
const copyBtn = document.querySelector("#copy-btn");
const selectedInfo = document.querySelector("#selected-info");
const statFound = document.querySelector("#stat-found");
const statSaved = document.querySelector("#stat-saved");
const statHours = document.querySelector("#stat-hours");
const statRating = document.querySelector("#stat-rating");
const chartGenres = document.querySelector("#chart-genres");
const chartDecades = document.querySelector("#chart-decades");
const drawer = document.querySelector("#drawer");
const drawerTitle = document.querySelector("#drawer-title");
const drawerBody = document.querySelector("#drawer-body");
const drawerActions = document.querySelector("#drawer-actions");
const drawerClose = document.querySelector("#drawer-close");
const scrim = document.querySelector("#scrim");
const roulette = document.querySelector("#roulette");
const rouletteTitle = document.querySelector("#roulette-title");
const toast = document.querySelector("#toast");
const toastText = document.querySelector("#toast-text");
const toastUndo = document.querySelector("#toast-undo");
const toastClose = document.querySelector("#toast-close");
const soundBtn = document.querySelector("#sound-btn");
const navLinks = document.querySelectorAll(".nav-link");

/* ---------- Текст и числа ---------- */

/* Чужой текст не должен стать разметкой: заменяем символы кодами */
function escapeText(value) {
  return String(value)
    .split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;")
    .split('"').join("&quot;").split("'").join("&#39;");
}

/* Убираем теги из описания посимвольно, без регулярных выражений */
function stripTags(html) {
  const text = String(html);
  let out = "";
  let inside = false;
  for (let i = 0; i < text.length; i++) {
    const symbol = text[i];
    if (symbol === "<") { inside = true; }
    else if (symbol === ">") { inside = false; }
    else if (inside === false) { out = out + symbol; }
  }
  return out.split("&amp;").join("&").split("&lt;").join("<").split("&gt;").join(">")
    .split("&quot;").join('"').split("&#39;").join("'").split("&nbsp;").join(" ").trim();
}

/* Приводим текст к поисковому виду: нижний регистр, ё→е, только буквы и цифры */
function normalizeText(value) {
  const text = String(value).toLowerCase();
  let out = "";
  for (let i = 0; i < text.length; i++) {
    let symbol = text[i];
    if (symbol === "ё") { symbol = "е"; }
    const isLatin = symbol >= "a" && symbol <= "z";
    const isCyrillic = symbol >= "а" && symbol <= "я";
    const isDigit = symbol >= "0" && symbol <= "9";
    if (isLatin || isCyrillic || isDigit) { out = out + symbol; }
    else { out = out + " "; }
  }
  return out;
}

function tokenize(value) {
  const parts = normalizeText(value).split(" ");
  const words = [];
  for (const part of parts) {
    if (part !== "") { words.push(part); }
  }
  return words;
}

/* Расстояние Левенштейна: сколько правок отделяет одно слово от другого */
function editDistance(a, b) {
  let previous = [];
  let current = [];
  for (let j = 0; j <= b.length; j++) { previous.push(j); }
  for (let i = 1; i <= a.length; i++) {
    current = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let best = previous[j] + 1;
      if (current[j - 1] + 1 < best) { best = current[j - 1] + 1; }
      if (previous[j - 1] + cost < best) { best = previous[j - 1] + cost; }
      current.push(best);
    }
    previous = current;
  }
  return previous[b.length];
}

function hashText(value) {
  const text = String(value);
  let sum = 0;
  for (let i = 0; i < text.length; i++) { sum = sum + text.charCodeAt(i) * (i + 7); }
  return sum;
}

function plural(count, one, few, many) {
  const last = count % 10;
  const lastTwo = count % 100;
  if (last === 1 && lastTwo !== 11) { return one; }
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) { return few; }
  return many;
}

function hoursText(minutes) {
  if (minutes <= 0) { return "0 ч"; }
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) { return rest + " мин"; }
  if (rest === 0) { return hours + " ч"; }
  return hours + " ч " + rest + " мин";
}

function translate(dictionary, value) {
  if (typeof dictionary[value] === "string") { return dictionary[value]; }
  return value;
}

/* ---------- Индекс и поиск ---------- */

function buildIndex() {
  for (const film of CATALOG) {
    INDEX.push(makeEntry(film));
  }
}

function makeEntry(film) {
  return {
    film: film,
    title: normalizeText(film.title),
    titleWords: tokenize(film.title),
    original: normalizeText(film.original),
    people: normalizeText(film.director + " " + film.cast.join(" ")),
    genres: normalizeText(film.genres.join(" ")),
    country: normalizeText(film.countries.join(" ")),
    desc: normalizeText(film.description),
    year: String(film.year)
  };
}

/* Насколько слово похоже на одно из слов названия */
function typoScore(words, token) {
  if (token.length < TYPO_MIN) { return 0; }
  let best = 0;
  for (const word of words) {
    if (word.length < TYPO_MIN) { continue; }
    const diff = word.length - token.length;
    if (diff > 2 || diff < -2) { continue; }
    const distance = editDistance(word, token);
    if (distance === 1 && 58 > best) { best = 58; }
    if (distance === 2 && token.length >= TYPO_LONG && 38 > best) { best = 38; }
  }
  return best;
}

/* Оценка одной записи: каждое слово запроса должно где-то найтись */
function scoreEntry(entry, words) {
  let total = 0;
  for (const token of words) {
    let best = 0;
    if (entry.year === token) { best = 150; }
    if (entry.title.indexOf(token) !== -1) {
      let value = 100;
      if (entry.title.indexOf(token) === 0) { value = 148; }
      if (value > best) { best = value; }
    }
    if (entry.original.indexOf(token) !== -1 && 78 > best) { best = 78; }
    if (entry.people.indexOf(token) !== -1 && 54 > best) { best = 54; }
    if (entry.genres.indexOf(token) !== -1 && 42 > best) { best = 42; }
    if (entry.country.indexOf(token) !== -1 && 32 > best) { best = 32; }
    if (entry.desc.indexOf(token) !== -1 && 18 > best) { best = 18; }
    if (best === 0) { best = typoScore(entry.titleWords, token); }
    if (best === 0) { return 0; }
    total = total + best;
  }
  return total + entry.film.rating;
}

function searchCatalog(words) {
  const started = performance.now();
  const found = [];
  if (words.length === 0) {
    for (const entry of INDEX) { found.push({ film: entry.film, score: entry.film.rating }); }
  } else {
    for (const entry of INDEX) {
      const score = scoreEntry(entry, words);
      if (score > 0) { found.push({ film: entry.film, score: score }); }
    }
  }
  found.sort(function (a, b) { return b.score - a.score; });
  lastMs = Math.round((performance.now() - started) * 10) / 10;
  return found;
}

/* Подсветка найденного куска в названии */
function highlight(text, words) {
  const lower = String(text).toLowerCase();
  let at = -1;
  let length = 0;
  for (const word of words) {
    const position = lower.indexOf(word);
