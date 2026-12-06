/* Диванный зал — спринт 2: данные и API.
   Источник: ПоискКино (api.poiskkino.dev/v1.5). Без ключа работает встроенный каталог.
   Каталог и ответ API имеют одинаковую форму, их обрабатывает одна normalizeApi.
   Массив — источник истины: меняем массив и целиком перерисовываем список. */

/* Настройки вынесены наверх и названы по смыслу */
const API_BASE = "https://api.poiskkino.dev/v1.5";
const API_LIMIT = 30;
const TOP_PAGES = 4;
const TOP_PAGE_SIZE = 250;
const SEARCH_DELAY = 220;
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
const SEED_IDS = ["258687", "447301", "loc-35"];

/* Пары цветов для рисованных постеров по жанру */
const GENRE_HUES = {
  "Драма":["#6d3fd6","#0e7490"], "Комедия":["#b4530a","#c81e4f"],
  "Фантастика":["#0e7490","#6d3fd6"], "Боевик":["#c81e4f","#b4530a"],
  "Триллер":["#c2410c","#c81e4f"], "Криминал":["#c81e4f","#6d3fd6"],
  "Фэнтези":["#6d3fd6","#4d7c0f"], "Мелодрама":["#c81e4f","#e08a2e"],
  "Аниме":["#0e7490","#4d7c0f"], "Мультфильм":["#4d7c0f","#0e7490"],
  "Семейный":["#e08a2e","#0f7a4d"], "Приключения":["#c2410c","#0e7490"],
  "Детектив":["#1d4ed8","#6d3fd6"], "История":["#b4530a","#1d4ed8"],
  "Документальный":["#0f7a4d","#0e7490"], "Музыка":["#4d7c0f","#c81e4f"],
  "Мюзикл":["#e08a2e","#6d3fd6"], "Спорт":["#0f7a4d","#b4530a"],
  "Военный":["#c2410c","#1d4ed8"], "Ужасы":["#c02640","#241f19"],
  "Биография":["#b4530a","#6d3fd6"]
};

/* Готовые подборки: наборы фильтров на время сеанса */
const VIEWS = {
  family:{ genres:["Семейный","Мультфильм","Комедия"], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:7, maxDuration:120, country:ALL, sort:"rating" },
  short:{ genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:7, maxDuration:100, country:ALL, sort:"duration" },
  ussr:{ genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:0, maxDuration:DURATION_MAX, country:"СССР", sort:"rating" },
  top:{ genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:8, maxDuration:DURATION_MAX, country:ALL, sort:"rating" }
};

/* Ключ живёт только в памяти вкладки: в коде и в репозитории его нет */
let apiKey = "";
let apiReady = false;
let apiCalls = 0;
let extraFilms = [];
let allFilms = CATALOG.map(normalizeApi);

let tokens = [];
let matches = [];
let visible = [];
let watchlist = [];
let selected = [];
let filters = { genres:[], yearFrom:YEAR_MIN, yearTo:YEAR_MAX, minRating:0, maxDuration:DURATION_MAX, country:ALL, onlySaved:false };
let sortMode = "relevance";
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
let lastMs = 0;
let lastQuery = "";

/* Поисковый индекс строится из allFilms */
const INDEX = [];

/* Ссылки на элементы страницы */
const form = document.querySelector("#search-form");
const input = document.querySelector("#q");
const qError = document.querySelector("#q-error");
const suggest = document.querySelector("#suggest");
const searchBtn = document.querySelector("#search-btn");
const quickChips = document.querySelector("#quick-chips");
const heroFound = document.querySelector("#hero-found");
const heroTotal = document.querySelector("#hero-total");
const heroTime = document.querySelector("#hero-time");
const sourceBadge = document.querySelector("#source-badge");
const resultsCount = document.querySelector("#results-count");
const resultsStatus = document.querySelector("#results-status");
const notice = document.querySelector("#notice");
const noticeText = document.querySelector("#notice-text");
const retryBtn = document.querySelector("#retry-btn");
const apiKeyInput = document.querySelector("#api-key");
const apiCheckBtn = document.querySelector("#api-check");
const apiTopBtn = document.querySelector("#api-top");
const apiStatus = document.querySelector("#api-status");
const apiCount = document.querySelector("#api-count");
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
const themeBtn = document.querySelector("#theme-btn");
const navLinks = document.querySelectorAll(".nav-link");

/* ---------- Работа с текстом ---------- */

/* Чужой текст не должен стать разметкой: заменяем символы кодами */
function escapeText(value) {
  return String(value)
    .split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;")
    .split('"').join("&quot;").split("'").join("&#39;");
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
    if (isLatin || isCyrillic || isDigit) { out = out + symbol; } else { out = out + " "; }
  }
  return out;
}

function tokenize(value) {
  const parts = normalizeText(value).split(" ");
  const words = [];
  for (const part of parts) { if (part !== "") { words.push(part); } }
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

function capFirst(value) {
  const text = String(value);
  if (text === "") { return text; }
  return text.charAt(0).toUpperCase() + text.slice(1);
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

/* ---------- Нормализация: все чужие поля только здесь ---------- */

function normalizeApi(doc) {
  let id = "film-0";
  if (doc && doc.id !== undefined && doc.id !== null) { id = String(doc.id); }

  let title = "Без названия";
  if (doc && typeof doc.name === "string" && doc.name.trim() !== "") { title = doc.name.trim(); }
  else if (doc && typeof doc.alternativeName === "string" && doc.alternativeName.trim() !== "") { title = doc.alternativeName.trim(); }

  let original = title;
  if (doc && typeof doc.alternativeName === "string" && doc.alternativeName !== "") { original = doc.alternativeName; }

  let year = 0;
  if (doc && typeof doc.year === "number") { year = Number(doc.year); }

  let rating = 0;
  if (doc && doc.rating && typeof doc.rating.kp === "number") { rating = Math.round(Number(doc.rating.kp) * 10) / 10; }
  else if (doc && doc.rating && typeof doc.rating.imdb === "number") { rating = Math.round(Number(doc.rating.imdb) * 10) / 10; }

  let votes = 0;
  if (doc && doc.votes && typeof doc.votes.kp === "number") { votes = Number(doc.votes.kp); }

  let duration = 0;
  if (doc && typeof doc.movieLength === "number") { duration = Number(doc.movieLength); }

  const genres = [];
  if (doc && Array.isArray(doc.genres)) {
    for (const genre of doc.genres) {
      if (genre && typeof genre.name === "string") { genres.push(capFirst(genre.name)); }
    }
  }
  if (genres.length === 0) { genres.push("Без жанра"); }

  const countries = [];
  if (doc && Array.isArray(doc.countries)) {
    for (const country of doc.countries) {
      if (country && typeof country.name === "string") { countries.push(country.name); }
    }
  }
  if (countries.length === 0) { countries.push("Не указана"); }

  let director = "Не указан";
  const cast = [];
  if (doc && Array.isArray(doc.persons)) {
    for (const person of doc.persons) {
      if (!person || typeof person.name !== "string") { continue; }
      if (person.enProfession === "director" && director === "Не указан") { director = person.name; }
      if (person.enProfession === "actor" && cast.length < 6) { cast.push(person.name); }
    }
  }

  let description = "Описания пока нет.";
  if (doc && typeof doc.description === "string" && doc.description.trim() !== "") { description = doc.description.trim(); }
  else if (doc && typeof doc.shortDescription === "string" && doc.shortDescription.trim() !== "") { description = doc.shortDescription.trim(); }

  let poster = "";
  if (doc && doc.poster && typeof doc.poster.url === "string") { poster = doc.poster.url; }
  else if (doc && doc.poster && typeof doc.poster.previewUrl === "string") { poster = doc.poster.previewUrl; }

  let type = "Фильм";
  if (doc && doc.isSeries === true) { type = "Сериал"; }

  /* Прямая ссылка возможна только для настоящего числового id Кинопоиска */
  let url = "";
  if (doc && typeof doc.id === "number") { url = "https://www.kinopoisk.ru/film/" + String(doc.id) + "/"; }

  return {
    id:id, title:title, original:original, year:year, director:director, cast:cast,
    countries:countries, genres:genres, duration:duration, rating:rating, votes:votes,
    description:description, poster:poster, type:type, url:url
  };
}

/* ---------- Индекс и локальный поиск ---------- */

function buildIndex() {
  INDEX.length = 0;
  for (const film of allFilms) {
    INDEX.push({
      film: film,
      title: normalizeText(film.title),
      titleWords: tokenize(film.title),
      original: normalizeText(film.original),
      people: normalizeText(film.director + " " + film.cast.join(" ")),
      genres: normalizeText(film.genres.join(" ")),
      country: normalizeText(film.countries.join(" ")),
      desc: normalizeText(film.description),
      year: String(film.year)
    });
  }
}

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

/* Каждое слово запроса должно где-то найтись, иначе запись не подходит */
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

function searchLocal(words) {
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
  return found;
}

function highlight(text, words) {
  const lower = String(text).toLowerCase();
  let at = -1;
  let length = 0;
  for (const word of words) {
    const position = lower.indexOf(word);
    if (position !== -1 && (at === -1 || position < at)) { at = position; length = word.length; }
  }
  if (at === -1) { return escapeText(text); }
  return escapeText(text.slice(0, at)) + "<mark>" + escapeText(text.slice(at, at + length)) + "</mark>" + escapeText(text.slice(at + length));
}

/* ---------- Запросы к API ---------- */

function apiGet(path) {
  apiCalls = apiCalls + 1;
  apiCount.textContent = String(apiCalls);
  return fetch(API_BASE + path, { headers: { "X-API-KEY": apiKey, "accept": "application/json" } });
}

function explainStatus(code) {
  if (code === 401) { return "ключ не принят (401) — проверьте, что скопировали его целиком"; }
  if (code === 403) { return "доступ запрещён (403) — тариф не даёт этот метод"; }
  if (code === 429) { return "лимит исчерпан (429) — бесплатно 200 запросов в сутки"; }
  if (code === 404) { return "метод не найден (404)"; }
  return "код ответа " + code;
}

async function checkKey() {
  const value = apiKeyInput.value.trim();
  if (value === "") {
    apiStatus.textContent = "Вставьте ключ в поле выше.";
    apiStatus.className = "api-status is-bad";
    return;
  }
  apiKey = value;
  apiCheckBtn.disabled = true;
  apiStatus.textContent = "Проверяем ключ…";
  apiStatus.className = "api-status";
  try {
    const response = await apiGet("/movie?page=1&limit=1");
    if (!response.ok) { throw new Error(explainStatus(response.status)); }
    await response.json();
    apiReady = true;
    apiTopBtn.disabled = false;
    apiStatus.textContent = "Ключ принят. Поиск идёт по базе ПоискКино.";
    apiStatus.className = "api-status is-ok";
    sourceBadge.textContent = "ПоискКино API";
    showToast("Ключ принят — можно искать по всей базе", null);
  } catch (error) {
    apiReady = false;
    apiTopBtn.disabled = true;
    apiStatus.textContent = "Не вышло: " + error.message + ". Работает встроенный каталог.";
    apiStatus.className = "api-status is-bad";
  } finally {
    apiCheckBtn.disabled = false;
  }
}

/* Топ-1000: четыре страницы по 250 самых популярных фильмов в память */
async function loadTop() {
  if (apiReady === false) { return; }
  apiTopBtn.disabled = true;
  apiStatus.textContent = "Загружаем топ-1000…";
  apiStatus.className = "api-status";
  const collected = [];
  try {
    for (let page = 1; page <= TOP_PAGES; page++) {
      const response = await apiGet("/movie?page=" + page + "&limit=" + TOP_PAGE_SIZE + "&sortField=votes.kp&sortType=-1");
      if (!response.ok) { throw new Error(explainStatus(response.status)); }
      const raw = await response.json();
      if (!raw || Array.isArray(raw.docs) === false) { throw new Error("неизвестный формат ответа"); }
      for (const doc of raw.docs) { collected.push(normalizeApi(doc)); }
      apiStatus.textContent = "Загружено " + collected.length + " фильмов…";
    }
    extraFilms = collected;
    allFilms = CATALOG.map(normalizeApi).concat(extraFilms);
    buildIndex();
    apiStatus.textContent = "В памяти " + allFilms.length + " фильмов. Поиск по ним идёт без новых запросов.";
    apiStatus.className = "api-status is-ok";
    runLocal(input.value);
    showToast("Загружено " + collected.length + " популярных фильмов", null);
  } catch (error) {
    apiStatus.textContent = "Топ не загрузился: " + error.message;
    apiStatus.className = "api-status is-bad";
  } finally {
    apiTopBtn.disabled = false;
  }
}

async function searchApi(text) {
  lastQuery = text;
  searchBtn.disabled = true;
  searchBtn.classList.add("is-busy");
  notice.hidden = true;
  list.innerHTML = skeletonHTML();
  setStatus("Ищем «" + text + "» в базе ПоискКино…");
  try {
    if (navigator.onLine === false) { throw new Error("нет соединения"); }
    const started = performance.now();
    const response = await apiGet("/movie/search?page=1&limit=" + API_LIMIT + "&query=" + encodeURIComponent(text));
    if (!response.ok) { throw new Error(explainStatus(response.status)); }
    const raw = await response.json();
    if (!raw || Array.isArray(raw.docs) === false) { throw new Error("неизвестный формат ответа"); }
    lastMs = Math.round((performance.now() - started) * 10) / 10;

    matches = [];
    for (let i = 0; i < raw.docs.length; i++) {
      matches.push({ film: normalizeApi(raw.docs[i]), score: 1000 - i });
    }
    tokens = tokenize(text);
    pruneGenres();
    renderGenreChips();
    renderCountries();
    renderResults();
    sourceBadge.textContent = "ПоискКино API";
    if (matches.length === 0) {
      setStatus("ПоискКино ничего не нашёл по запросу «" + text + "».");
    } else {
      setStatus("Найдено " + matches.length + " " + plural(matches.length, "фильм", "фильма", "фильмов") + " за " + lastMs + " мс.");
    }
  } catch (error) {
    tokens = tokenize(text);
    matches = searchLocal(tokens);
    pruneGenres();
    renderGenreChips();
    renderCountries();
    renderResults();
    sourceBadge.textContent = "встроенный каталог";
    noticeText.textContent = "ПоискКино недоступен: " + error.message + ". Показан встроенный каталог — фильтры и список работают.";
    notice.hidden = false;
    setStatus("Показан встроенный каталог.");
  } finally {
    searchBtn.disabled = false;
    searchBtn.classList.remove("is-busy");
  }
}

function runLocal(text) {
  lastQuery = text;
  const started = performance.now();
  tokens = tokenize(text);
  matches = searchLocal(tokens);
  lastMs = Math.round((performance.now() - started) * 10) / 10;
  pruneGenres();
  renderGenreChips();
  renderCountries();
  renderResults();
  sourceBadge.textContent = "встроенный каталог";
  if (tokens.length === 0) {
    setStatus("Показан каталог: " + matches.length + " " + plural(matches.length, "фильм", "фильма", "фильмов") + ".");
  } else if (matches.length === 0) {
    setStatus("По запросу «" + text + "» в каталоге ничего нет. Введите ключ API для поиска по всей базе.");
  } else {
    setStatus("Найдено " + matches.length + " " + plural(matches.length, "совпадение", "совпадения", "совпадений") + " за " + lastMs + " мс.");
  }
}

function runSearch(text) {
  const value = text.trim();
  if (apiReady && value !== "") { searchApi(value); return; }
  runLocal(value);
}

/* ---------- Фильтры и сортировка ---------- */

function passesFilters(film) {
  if (film.year > 0 && (film.year < filters.yearFrom || film.year > filters.yearTo)) { return false; }
  if (film.rating < filters.minRating) { return false; }
  if (film.duration > 0 && film.duration > filters.maxDuration) { return false; }
  if (filters.country !== ALL && film.countries.indexOf(filters.country) === -1) { return false; }
  if (filters.onlySaved && indexOfId(watchlist, film.id) === -1) { return false; }
  if (filters.genres.length > 0) {
    let found = false;
    for (const genre of filters.genres) { if (film.genres.indexOf(genre) !== -1) { found = true; } }
    if (found === false) { return false; }
  }
  return true;
}

function applyView() {
  visible = [];
  for (const match of matches) { if (passesFilters(match.film)) { visible.push(match); } }
  if (sortMode === "rating") { visible.sort(function (a, b) { return b.film.rating - a.film.rating; }); }
  else if (sortMode === "year-desc") { visible.sort(function (a, b) { return b.film.year - a.film.year; }); }
  else if (sortMode === "year-asc") { visible.sort(function (a, b) { return a.film.year - b.film.year; }); }
  else if (sortMode === "title") { visible.sort(function (a, b) { return a.film.title.localeCompare(b.film.title, "ru"); }); }
  else if (sortMode === "duration") { visible.sort(function (a, b) { return a.film.duration - b.film.duration; }); }
  else { visible.sort(function (a, b) { return b.score - a.score; }); }
}

function filmsOf(items) {
  const films = [];
  for (const item of items) { films.push(item.film); }
  return films;
}

/* Убираем выбранные жанры, которых нет в новой выдаче */
function pruneGenres() {
  if (filters.genres.length === 0) { return; }
  const rows = countGenres(filmsOf(matches));
  const names = [];
  for (const row of rows) { names.push(row.name); }
  filters.genres = filters.genres.filter(function (genre) { return names.indexOf(genre) !== -1; });
}

/* Считаем жанры двумя параллельными массивами — без reduce */
function countGenres(films) {
  const names = [];
  const counts = [];
  for (const film of films) {
    for (const genre of film.genres) {
      const at = names.indexOf(genre);
      if (at === -1) { names.push(genre); counts.push(1); } else { counts[at] = counts[at] + 1; }
    }
  }
  const rows = [];
  for (let i = 0; i < names.length; i++) { rows.push({ name: names[i], count: counts[i] }); }
  rows.sort(function (a, b) { return b.count - a.count; });
  return rows;
}

function countCountries(films) {
  const names = [];
  for (const film of films) {
    for (const country of film.countries) { if (names.indexOf(country) === -1) { names.push(country); } }
  }
  names.sort(function (a, b) { return a.localeCompare(b, "ru"); });
  return names;
}

function countDecades(films) {
  const names = [];
  const counts = [];
  for (const film of films) {
    if (film.year <= 0) { continue; }
    const label = Math.floor(film.year / 10) * 10 + "-е";
    const at = names.indexOf(label);
    if (at === -1) { names.push(label); counts.push(1); } else { counts[at] = counts[at] + 1; }
  }
  const rows = [];
  for (let i = 0; i < names.length; i++) { rows.push({ name: names[i], count: counts[i], decade: Number(names[i].slice(0, 4)) }); }
  rows.sort(function (a, b) { return a.decade - b.decade; });
  return rows;
}

/* ---------- Рисованные постеры ---------- */

function wrapTitle(text, limit) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  let used = 0;
  for (const word of words) {
    if (lines.length === 3) { break; }
    if (line === "") { line = word; used = used + 1; }
    else if ((line + " " + word).length <= limit) { line = line + " " + word; used = used + 1; }
    else { lines.push(line); line = word; used = used + 1; }
  }
  if (lines.length < 3 && line !== "") { lines.push(line); }
  if (used < words.length && lines.length > 0) { lines[lines.length - 1] = lines[lines.length - 1] + "…"; }
  return lines;
}

function posterSVG(film) {
  posterSeq = posterSeq + 1;
  const gradientId = "pg-" + posterSeq;
  const seed = hashText(film.id);
  let pair = GENRE_HUES[film.genres[0]];
  if (!pair) { pair = ["#6d3fd6", "#0e7490"]; }
  const first = pair[0];
  const second = pair[1];
  const motif = seed % 4;

  let shapes = "";
  if (motif === 0) {
    shapes = '<circle cx="150" cy="150" r="86" fill="' + second + '" opacity=".55"/>' +
      '<path d="M0 250h300v200H0z" fill="#ffffff" opacity=".18"/>';
  } else if (motif === 1) {
    shapes = '<rect x="52" y="60" width="34" height="230" rx="17" fill="' + second + '" opacity=".6"/>' +
      '<rect x="112" y="96" width="34" height="194" rx="17" fill="#ffffff" opacity=".25"/>' +
      '<rect x="172" y="42" width="34" height="248" rx="17" fill="' + second + '" opacity=".45"/>';
  } else if (motif === 2) {
    shapes = '<circle cx="150" cy="180" r="120" fill="none" stroke="' + second + '" stroke-width="10" stroke-opacity=".5"/>' +
      '<circle cx="150" cy="180" r="52" fill="' + second + '" opacity=".6"/>';
  } else {
    shapes = '<path d="M0 300L96 150l70 96 54-70 80 124z" fill="' + second + '" opacity=".55"/>' +
      '<circle cx="228" cy="86" r="34" fill="#ffffff" opacity=".3"/>';
  }

  const lines = wrapTitle(film.title, 16);
  let titleText = "";
  for (let i = 0; i < lines.length; i++) {
    titleText = titleText + '<text x="24" y="' + (352 + i * 30) + '" fill="#ffffff" font-family="Georgia, serif" font-size="26">' + escapeText(lines[i]) + "</text>";
  }
  const yearLabel = film.year > 0 ? String(film.year) : "—";
  let holes = "";
  for (let i = 0; i < 9; i++) {
    holes = holes + '<rect x="6" y="' + (26 + i * 48) + '" width="12" height="22" rx="3" fill="#000000" opacity=".28"/>';
  }

  return '<svg viewBox="0 0 300 450" role="img" aria-label="Постер: ' + escapeText(film.title) + '">' +
    '<defs><linearGradient id="' + gradientId + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="' + first + '"/><stop offset="100%" stop-color="' + second + '"/>' +
    "</linearGradient></defs>" +
    '<rect width="300" height="450" fill="url(#' + gradientId + ')"/>' + shapes + holes +
    '<rect x="0" y="300" width="300" height="150" fill="#000000" opacity=".45"/>' + titleText +
    '<text x="24" y="426" fill="#ffffff" font-family="monospace" font-size="18">' + escapeText(yearLabel) + "</text></svg>";
}

function posterHTML(film) {
  let image = "";
  if (typeof film.poster === "string" && film.poster !== "") {
    image = '<img class="poster-img" src="' + escapeText(film.poster) + '" alt="" loading="lazy" decoding="async">';
  }
  return posterSVG(film) + image;
}

/* ---------- Разметка карточек ---------- */

function ratingLabel(film) {
  if (film.rating > 0) { return film.rating.toFixed(1); }
  return "—";
}

function metaHTML(film) {
  const year = film.year > 0 ? String(film.year) : "—";
  const length = film.duration > 0 ? film.duration + " мин" : "—";
  return '<p class="card-meta"><span>' + escapeText(year) + '</span><span class="dot"></span>' +
    '<span>' + escapeText(length) + '</span><span class="dot"></span><span>' + escapeText(film.countries[0]) + "</span></p>";
}

function saveButtonHTML(film, small) {
  const saved = indexOfId(watchlist, film.id) !== -1;
  const cls = saved ? "btn btn-saved" : "btn btn-accent";
  const size = small ? " btn-sm" : "";
  const icon = saved ? "#i-check" : "#i-plus";
  const label = saved ? "В списке" : "Посмотрим";
  return '<button class="' + cls + size + '" type="button" data-action="toggle-save" aria-pressed="' + saved + '">' +
    '<svg class="icon" aria-hidden="true"><use href="' + icon + '"></use></svg><span>' + label + "</span></button>";
}

function resultCardHTML(match) {
  const film = match.film;
  return '<li class="card" data-id="' + escapeText(film.id) + '">' +
    '<button class="card-open" type="button" data-action="details" aria-label="Подробности: ' + escapeText(film.title) + '">' +
      '<span class="poster">' + posterHTML(film) + '<span class="stamp">★ ' + escapeText(ratingLabel(film)) + "</span></span>" +
    "</button>" +
    '<div class="card-body">' +
      '<h3 class="card-title">' + highlight(film.title, tokens) + "</h3>" + metaHTML(film) +
      '<p class="card-genres">' + escapeText(film.genres.slice(0, 3).join(" · ")) + "</p>" +
      '<div class="card-actions">' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="details">Подробнее</button>' +
        saveButtonHTML(film, true) +
      "</div></div></li>";
}

function watchCardHTML(film, index) {
  const checked = selected.indexOf(film.id) !== -1 ? "checked" : "";
  const upDisabled = index === 0 ? "disabled" : "";
  const downDisabled = index === watchlist.length - 1 ? "disabled" : "";
  const inputId = "sel-" + escapeText(film.id);
  return '<li class="card card-watch" data-id="' + escapeText(film.id) + '" draggable="true">' +
    '<div class="watch-top">' +
      '<input class="pick" type="checkbox" id="' + inputId + '" data-action="select" ' + checked + ">" +
      '<label class="sr-only" for="' + inputId + '">Выбрать «' + escapeText(film.title) + "»</label>" +
      '<span class="order">' + (index + 1) + "</span>" +
      '<span class="grip" aria-hidden="true"><svg class="icon"><use href="#i-grip"></use></svg></span>' +
    "</div>" +
    '<button class="card-open" type="button" data-action="details" aria-label="Подробности: ' + escapeText(film.title) + '">' +
      '<span class="poster">' + posterHTML(film) + "</span></button>" +
    '<div class="card-body">' +
      '<h3 class="card-title">' + escapeText(film.title) + "</h3>" + metaHTML(film) +
      '<div class="card-actions"><span class="move-btns">' +
        '<button class="icon-btn icon-btn-sm" type="button" data-action="up" ' + upDisabled + ' aria-label="Поднять выше"><svg class="icon" aria-hidden="true"><use href="#i-up"></use></svg></button>' +
        '<button class="icon-btn icon-btn-sm" type="button" data-action="down" ' + downDisabled + ' aria-label="Опустить ниже"><svg class="icon" aria-hidden="true"><use href="#i-down"></use></svg></button>' +
      "</span>" +
      '<button class="btn btn-danger btn-sm" type="button" data-action="remove"><svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg><span>Убрать</span></button>' +
      "</div></div></li>";
}

function emptyHTML(title, text) {
  return '<li class="empty"><svg class="icon icon-lg" aria-hidden="true"><use href="#i-film"></use></svg>' +
    '<p class="empty-title">' + escapeText(title) + '</p><p class="empty-text">' + escapeText(text) + "</p></li>";
}

function skeletonHTML() {
  let html = "";
  for (let i = 0; i < SKELETON_COUNT; i++) {
    html = html + '<li class="sk-card" aria-hidden="true"><div class="sk sk-poster"></div><div class="sk sk-line"></div><div class="sk sk-line short"></div></li>';
  }
  return html;
}

/* ---------- Отрисовка ---------- */

function renderResults() {
  applyView();
  resultsCount.textContent = String(visible.length);
  heroFound.textContent = String(visible.length);
  heroTotal.textContent = String(allFilms.length);
  heroTime.textContent = String(lastMs);
  if (matches.length === 0) {
    list.innerHTML = emptyHTML("Ничего не найдено", "Попробуйте другое название: интерстеллар, нолан, комедия, 1994.");
  } else if (visible.length === 0) {
    list.innerHTML = emptyHTML("Под эти фильтры ничего не подходит", "Ослабьте условия или нажмите «Сбросить всё».");
  } else {
    list.innerHTML = visible.map(resultCardHTML).join("");
  }
  renderStats();
}

function renderWatchlist() {
  watchCount.textContent = String(watchlist.length);
  topCount.textContent = String(watchlist.length);
  let minutes = 0;
  for (const film of watchlist) { minutes = minutes + film.duration; }
  watchHours.textContent = hoursText(minutes);
  if (watchlist.length === 0) {
    list2.innerHTML = emptyHTML("Список «Посмотрим» пуст", "Добавьте фильм кнопкой «Посмотрим» или нажмите «Мне повезёт».");
  } else {
    list2.innerHTML = watchlist.map(watchCardHTML).join("");
  }
  updateToolbar();
  renderStats();
}

function updateToolbar() {
  const allChosen = watchlist.length > 0 && selected.length === watchlist.length;
  selectAllBtn.textContent = allChosen ? "Снять выбор" : "Выбрать все";
  selectAllBtn.disabled = watchlist.length === 0;
  deleteSelectedBtn.disabled = selected.length === 0;
  clearBtn.disabled = watchlist.length === 0;
  exportBtn.disabled = watchlist.length === 0;
  copyBtn.disabled = watchlist.length === 0;
  selectedInfo.textContent = selected.length > 0 ? "Выбрано: " + selected.length : "";
}

function renderGenreChips() {
  const rows = countGenres(filmsOf(matches)).slice(0, CHART_LIMIT + 4);
  let html = "";
  for (const row of rows) {
    const pressed = filters.genres.indexOf(row.name) !== -1;
    html = html + '<button class="chip" type="button" data-genre="' + escapeText(row.name) + '" aria-pressed="' + pressed + '">' +
      escapeText(row.name) + " · " + row.count + "</button>";
  }
  if (html === "") { html = '<span class="chart-empty">Жанры появятся после поиска.</span>'; }
  genreChips.innerHTML = html;
}

function renderCountries() {
  const names = countCountries(filmsOf(matches));
  let html = '<option value="' + ALL + '">Все страны</option>';
  for (const name of names) { html = html + '<option value="' + escapeText(name) + '">' + escapeText(name) + "</option>"; }
  countrySelect.innerHTML = html;
  if (names.indexOf(filters.country) !== -1 || filters.country === ALL) { countrySelect.value = filters.country; }
  else { filters.country = ALL; countrySelect.value = ALL; }
}

function setStat(element, value) {
  if (element.textContent === value) { return; }
  element.textContent = value;
  element.classList.remove("bump");
  requestAnimationFrame(function () { element.classList.add("bump"); });
}

function renderStats() {
  const films = filmsOf(visible);
  setStat(statFound, String(films.length));
  setStat(statSaved, String(watchlist.length));
  let minutes = 0;
  for (const film of watchlist) { minutes = minutes + film.duration; }
  setStat(statHours, String(Math.round(minutes / 60)));
  let sum = 0;
  let count = 0;
  for (const film of films) { if (film.rating > 0) { sum = sum + film.rating; count = count + 1; } }
  setStat(statRating, count > 0 ? (sum / count).toFixed(1) : "—");
  drawChart(chartGenres, countGenres(films).slice(0, CHART_LIMIT), "Нет данных для диаграммы.");
  drawChart(chartDecades, countDecades(films), "Нет фильмов с указанным годом.");
}

/* Столбики строим через DOM: подписи — textContent, ширина — стиль элемента */
function drawChart(container, rows, emptyMessage) {
  container.innerHTML = "";
  if (rows.length === 0) {
    const note = document.createElement("p");
    note.className = "chart-empty";
    note.textContent = emptyMessage;
    container.appendChild(note);
    return;
  }
  let max = 1;
  for (const row of rows) { if (row.count > max) { max = row.count; } }
  for (let i = 0; i < rows.length; i++) {
    const row = document.createElement("div");
    row.className = "chart-row";
    const label = document.createElement("span");
    label.className = "chart-label";
    label.textContent = rows[i].name;
    const track = document.createElement("div");
    track.className = "chart-track";
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.dataset.hue = String(i % HUE_COUNT);
    bar.style.width = Math.round(rows[i].count / max * 100) + "%";
    const value = document.createElement("span");
    value.className = "chart-value";
    value.textContent = String(rows[i].count);
    track.appendChild(bar);
    row.appendChild(label);
    row.appendChild(track);
    row.appendChild(value);
    container.appendChild(row);
  }
}

function setStatus(text) { resultsStatus.textContent = text; }

/* ---------- Ползунки: значение обновляется сразу при движении ---------- */

function paintRange(element) {
  const min = Number(element.min);
  const max = Number(element.max);
  const value = Number(element.value);
  const percent = Math.round((value - min) / (max - min) * 100);
  element.style.setProperty("--fill", percent + "%");
}

function bindRange(element, label, key, mode) {
  function update() {
    const value = Number(element.value);
    filters[key] = value;
    label.textContent = mode === "rating" ? value.toFixed(1) : String(value);
    paintRange(element);
    if (key === "yearFrom" && filters.yearFrom > filters.yearTo) {
      filters.yearTo = filters.yearFrom;
      yearTo.value = String(filters.yearTo);
      yearToVal.textContent = String(filters.yearTo);
      paintRange(yearTo);
    }
    if (key === "yearTo" && filters.yearTo < filters.yearFrom) {
      filters.yearFrom = filters.yearTo;
      yearFrom.value = String(filters.yearFrom);
      yearFromVal.textContent = String(filters.yearFrom);
      paintRange(yearFrom);
    }
    renderResults();
  }
  element.addEventListener("input", update);
  element.addEventListener("change", update);
}

function syncControls() {
  yearFrom.value = String(filters.yearFrom);
  yearTo.value = String(filters.yearTo);
  minRating.value = String(filters.minRating);
  maxDuration.value = String(filters.maxDuration);
  yearFromVal.textContent = String(filters.yearFrom);
  yearToVal.textContent = String(filters.yearTo);
  minRatingVal.textContent = filters.minRating.toFixed(1);
  maxDurationVal.textContent = String(filters.maxDuration);
  paintRange(yearFrom);
  paintRange(yearTo);
  paintRange(minRating);
  paintRange(maxDuration);
  countrySelect.value = filters.country;
  onlySaved.checked = filters.onlySaved;
  sortSelect.value = sortMode;
}

/* ---------- Подсказки ---------- */

function renderSuggest() {
  if (input.value.trim() === "" || visible.length === 0) { closeSuggest(); return; }
  const items = visible.slice(0, SUGGEST_LIMIT);
  let html = "";
  for (let i = 0; i < items.length; i++) {
    const film = items[i].film;
    const active = i === suggestIndex ? " is-active" : "";
    const year = film.year > 0 ? String(film.year) : "—";
    html = html + '<li role="option" id="sg-' + i + '" class="' + active + '" data-id="' + escapeText(film.id) + '" aria-selected="' + (i === suggestIndex) + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-film"></use></svg>' +
      '<span class="suggest-title">' + highlight(film.title, tokens) + "</span>" +
      '<span class="suggest-meta">' + escapeText(year) + " · ★" + escapeText(ratingLabel(film)) + "</span></li>";
  }
  suggest.innerHTML = html;
  suggest.hidden = false;
  input.setAttribute("aria-expanded", "true");
  if (suggestIndex >= 0) { input.setAttribute("aria-activedescendant", "sg-" + suggestIndex); }
  else { input.removeAttribute("aria-activedescendant"); }
}

function closeSuggest() {
  suggest.hidden = true;
  suggest.innerHTML = "";
  suggestIndex = -1;
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
}

/* ---------- Список «Посмотрим» ---------- */

function indexOfId(items, id) {
  for (let i = 0; i < items.length; i++) { if (items[i].id === id) { return i; } }
  return -1;
}

function findFilm(id) {
  for (const match of matches) { if (match.film.id === id) { return match.film; } }
  const at = indexOfId(watchlist, id);
  if (at !== -1) { return watchlist[at]; }
  for (const film of allFilms) { if (film.id === id) { return film; } }
  return null;
}

function copyFilm(film) {
  return {
    id:film.id, title:film.title, original:film.original, year:film.year, director:film.director,
    cast:film.cast.slice(), countries:film.countries.slice(), genres:film.genres.slice(),
    duration:film.duration, rating:film.rating, votes:film.votes, description:film.description,
    poster:film.poster, type:film.type, url:film.url
  };
}

function addFilm(id) {
  const film = findFilm(id);
  if (!film || indexOfId(watchlist, id) !== -1) { return; }
  watchlist.push(copyFilm(film));
  renderWatchlist();
  renderResults();
  showToast("«" + film.title + "» в списке «Посмотрим»", function () {
    const at = indexOfId(watchlist, id);
    if (at !== -1) { watchlist.splice(at, 1); }
    renderWatchlist();
    renderResults();
    showToast("Добавление отменено", null);
  });
}

function removeFilm(id) {
  const at = indexOfId(watchlist, id);
  if (at === -1) { return; }
  const snapshot = watchlist.slice();
  const title = watchlist[at].title;
  watchlist.splice(at, 1);
  selected = selected.filter(function (value) { return value !== id; });
  renderWatchlist();
  renderResults();
  showToast("«" + title + "» убран из списка", function () { restore(snapshot); });
}

function restore(snapshot) {
  watchlist = snapshot.slice();
  selected = [];
  renderWatchlist();
  renderResults();
  showToast("Список восстановлен", null);
}

function toggleSave(id) {
  if (indexOfId(watchlist, id) !== -1) { removeFilm(id); } else { addFilm(id); }
  if (drawerId === id && drawer.hidden === false) {
    const film = findFilm(id);
    if (film) { drawerActions.innerHTML = drawerActionsHTML(film); }
  }
}

function moveFilm(id, step) {
  const from = indexOfId(watchlist, id);
  if (from === -1) { return; }
  const to = from + step;
  if (to < 0 || to >= watchlist.length) { return; }
  const film = watchlist[from];
  watchlist.splice(from, 1);
  watchlist.splice(to, 0, film);
  renderWatchlist();
  watchLive.textContent = "«" + film.title + "» теперь на позиции " + (to + 1);
}

function reorder(fromId, toId) {
  const from = indexOfId(watchlist, fromId);
  const to = indexOfId(watchlist, toId);
  if (from === -1 || to === -1 || from === to) { return; }
  const film = watchlist[from];
  watchlist.splice(from, 1);
  watchlist.splice(to, 0, film);
  renderWatchlist();
  watchLive.textContent = "«" + film.title + "» перемещён на позицию " + (to + 1);
}

/* ---------- Панель подробностей ---------- */

function factHTML(name, value) {
  return '<div class="fact"><dt>' + escapeText(name) + "</dt><dd>" + escapeText(value) + "</dd></div>";
}

function similarFilms(film) {
  const rows = [];
  for (const other of allFilms) {
    if (other.id === film.id) { continue; }
    let shared = 0;
    for (const genre of film.genres) { if (other.genres.indexOf(genre) !== -1) { shared = shared + 1; } }
    if (shared > 0) { rows.push({ film: other, shared: shared }); }
  }
  rows.sort(function (a, b) {
    if (b.shared !== a.shared) { return b.shared - a.shared; }
    return b.film.rating - a.film.rating;
  });
  return rows.slice(0, 5);
}

function drawerBodyHTML(film) {
  const rating = film.rating > 0 ? film.rating.toFixed(1) + " / 10" : "нет оценок";
  const length = film.duration > 0 ? film.duration + " мин" : "не указана";
  const year = film.year > 0 ? String(film.year) : "—";
  const people = film.cast.length > 0 ? film.cast.join(", ") : "Состав не указан";
  let similar = "";
  const rows = similarFilms(film);
  if (rows.length > 0) {
    similar = '<h3 class="drawer-sub">Похожее по жанру</h3><div class="similar">';
    for (const row of rows) {
      similar = similar + '<button class="chip" type="button" data-action="open-similar" data-id="' + escapeText(row.film.id) + '">' + escapeText(row.film.title) + "</button>";
    }
    similar = similar + "</div>";
  }
  return '<div class="drawer-poster">' + posterHTML(film) + "</div>" +
    '<dl class="facts">' + factHTML("Год", year) + factHTML("Длительность", length) +
      factHTML("Рейтинг", rating) + factHTML("Страна", film.countries.join(", ")) +
      factHTML("Режиссёр", film.director) + factHTML("Тип", film.type) + "</dl>" +
    '<p class="drawer-genres">' + escapeText(film.genres.join(" · ")) + "</p>" +
    '<h3 class="drawer-sub">Описание</h3><p class="drawer-summary" id="drawer-summary"></p>' +
    '<h3 class="drawer-sub">В ролях</h3><p class="drawer-cast">' + escapeText(people) + "</p>" + similar;
}

function drawerActionsHTML(film) {
  let html = saveButtonHTML(film, false);
  let link = "https://www.kinopoisk.ru/index.php?kp_query=" + encodeURIComponent(film.title);
  if (typeof film.url === "string" && film.url !== "") { link = film.url; }
  html = html + '<a class="btn btn-ghost" href="' + escapeText(link) + '" target="_blank" rel="noopener noreferrer">' +
    '<svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg><span>Открыть на Кинопоиске</span></a>';
  return html;
}

function openDrawer(id) {
  const film = findFilm(id);
  if (!film) { return; }
  clearTimeout(drawerTimer);
  drawerId = id;
  lastFocused = document.activeElement;
  drawerTitle.textContent = film.title;
  drawerBody.innerHTML = drawerBodyHTML(film);
  const summary = drawerBody.querySelector("#drawer-summary");
  if (summary) { summary.textContent = film.description; }
  drawerActions.innerHTML = drawerActionsHTML(film);
  drawer.hidden = false;
  scrim.hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(function () { drawer.classList.add("is-open"); scrim.classList.add("is-open"); });
  drawerClose.focus();
}

function closeDrawer() {
  if (drawer.hidden) { return; }
  drawer.classList.remove("is-open");
  scrim.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  drawerId = "";
  drawerTimer = setTimeout(function () { drawer.hidden = true; scrim.hidden = true; }, DRAWER_MS);
  if (lastFocused && typeof lastFocused.focus === "function") { lastFocused.focus(); }
}

/* ---------- Сообщение с отменой ---------- */

function showToast(text, action) {
  toastText.textContent = text;
  undoAction = action;
  toastUndo.hidden = action === null;
  toast.hidden = false;
  requestAnimationFrame(function () { toast.classList.add("is-open"); });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, TOAST_MS);
}

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove("is-open");
  undoAction = null;
  setTimeout(function () { if (toast.classList.contains("is-open") === false) { toast.hidden = true; } }, 240);
}

/* ---------- Рулетка, экспорт, подборки ---------- */

function pickRandom() {
  applyView();
  if (visible.length === 0) { showToast("Под текущие фильтры ничего не подходит.", null); return; }
  const pool = filmsOf(visible);
  roulette.hidden = false;
  document.body.classList.add("no-scroll");
  clearInterval(rouletteTick);
  clearTimeout(rouletteTimer);
  rouletteTick = setInterval(function () {
    rouletteTitle.textContent = pool[Math.floor(Math.random() * pool.length)].title;
  }, ROULETTE_TICK);
  rouletteTimer = setTimeout(function () {
    clearInterval(rouletteTick);
    roulette.hidden = true;
    document.body.classList.remove("no-scroll");
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    openDrawer(chosen.id);
    showToast("На вечер выбран «" + chosen.title + "»", null);
  }, ROULETTE_MS);
}

function exportList() {
  if (watchlist.length === 0) { return; }
  const blob = new Blob([JSON.stringify(watchlist, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "posmotrim.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast("Файл posmotrim.json скачан", null);
}

async function copyList() {
  if (watchlist.length === 0) { return; }
  let text = "Посмотрим:\n";
  for (let i = 0; i < watchlist.length; i++) {
    const film = watchlist[i];
    const year = film.year > 0 ? " (" + film.year + ")" : "";
    text = text + (i + 1) + ". " + film.title + year + " — " + film.duration + " мин\n";
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("Список скопирован", null);
  } catch (error) {
    showToast("Буфер недоступен. Используйте «Скачать JSON».", null);
  }
}

function applyPreset(name) {
  const preset = VIEWS[name];
  if (!preset) { return; }
  filters.genres = preset.genres.slice();
  filters.yearFrom = preset.yearFrom;
  filters.yearTo = preset.yearTo;
  filters.minRating = preset.minRating;
  filters.maxDuration = preset.maxDuration;
  filters.country = preset.country;
  filters.onlySaved = false;
  sortMode = preset.sort;
  syncControls();
  pruneGenres();
  renderGenreChips();
  renderResults();
  showToast("Подборка применена: " + visible.length + " " + plural(visible.length, "фильм", "фильма", "фильмов"), null);
}

function resetFilters() {
  filters.genres = [];
  filters.yearFrom = YEAR_MIN;
  filters.yearTo = YEAR_MAX;
  filters.minRating = 0;
  filters.maxDuration = DURATION_MAX;
  filters.country = ALL;
  filters.onlySaved = false;
  sortMode = "relevance";
  syncControls();
  renderGenreChips();
  renderResults();
  showToast("Фильтры сброшены", null);
}

/* ---------- Тема ---------- */

function setTheme(name) {
  document.documentElement.setAttribute("data-theme", name);
  const dark = name === "dark";
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
  themeBtn.querySelector("use").setAttribute("href", dark ? "#i-sun" : "#i-moon");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) { meta.setAttribute("content", dark ? "#0b0a12" : "#f7f4ef"); }
}

/* ---------- События ---------- */

form.addEventListener("submit", function (event) {
  event.preventDefault();
  closeSuggest();
  runSearch(input.value);
});

input.addEventListener("input", function () {
  qError.textContent = "";
  clearTimeout(searchTimer);
  const value = input.value;
  searchTimer = setTimeout(async function () {
    if (apiReady && value.trim().length >= 3) { await searchApi(value.trim()); }
    else { runLocal(value); }
    suggestIndex = -1;
    renderSuggest();
  }, SEARCH_DELAY);
});

input.addEventListener("keydown", function (event) {
  if (suggest.hidden) { return; }
  const items = suggest.querySelectorAll("li");
  if (items.length === 0) { return; }
  if (event.key === "ArrowDown") {
    event.preventDefault();
    suggestIndex = suggestIndex + 1;
    if (suggestIndex >= items.length) { suggestIndex = 0; }
    renderSuggest();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    suggestIndex = suggestIndex - 1;
    if (suggestIndex < 0) { suggestIndex = items.length - 1; }
    renderSuggest();
  } else if (event.key === "Enter" && suggestIndex >= 0) {
    event.preventDefault();
    const chosen = items[suggestIndex];
    closeSuggest();
    openDrawer(chosen.dataset.id);
  } else if (event.key === "Escape") { closeSuggest(); }
});

suggest.addEventListener("click", function (event) {
  const item = event.target.closest("li");
  if (!item) { return; }
  closeSuggest();
  openDrawer(item.dataset.id);
});

document.addEventListener("click", function (event) {
  if (suggest.hidden) { return; }
  if (event.target.closest("#search-form")) { return; }
  closeSuggest();
});

quickChips.addEventListener("click", function (event) {
  const chip = event.target.closest("[data-preset]");
  if (!chip) { return; }
  input.value = chip.dataset.preset;
  closeSuggest();
  runSearch(chip.dataset.preset);
});

apiCheckBtn.addEventListener("click", checkKey);
apiTopBtn.addEventListener("click", loadTop);
retryBtn.addEventListener("click", function () { runSearch(input.value); });

genreChips.addEventListener("click", function (event) {
  const chip = event.target.closest("[data-genre]");
  if (!chip) { return; }
  const genre = chip.dataset.genre;
  const at = filters.genres.indexOf(genre);
  if (at === -1) { filters.genres.push(genre); } else { filters.genres.splice(at, 1); }
  renderGenreChips();
  renderResults();
});

bindRange(yearFrom, yearFromVal, "yearFrom", "year");
bindRange(yearTo, yearToVal, "yearTo", "year");
bindRange(minRating, minRatingVal, "minRating", "rating");
bindRange(maxDuration, maxDurationVal, "maxDuration", "minutes");

countrySelect.addEventListener("change", function () { filters.country = countrySelect.value; renderResults(); });
onlySaved.addEventListener("change", function () { filters.onlySaved = onlySaved.checked; renderResults(); });
sortSelect.addEventListener("change", function () { sortMode = sortSelect.value; renderResults(); });
resetBtn.addEventListener("click", resetFilters);
randomBtn.addEventListener("click", pickRandom);

document.querySelector(".views").addEventListener("click", function (event) {
  const button = event.target.closest("[data-view]");
  if (!button) { return; }
  applyPreset(button.dataset.view);
});

viewGrid.addEventListener("click", function () {
  list.classList.remove("is-rows");
  list2.classList.remove("is-rows");
  viewGrid.classList.add("is-active");
  viewList.classList.remove("is-active");
  viewGrid.setAttribute("aria-pressed", "true");
  viewList.setAttribute("aria-pressed", "false");
});
viewList.addEventListener("click", function () {
  list.classList.add("is-rows");
  list2.classList.add("is-rows");
  viewList.classList.add("is-active");
  viewGrid.classList.remove("is-active");
  viewList.setAttribute("aria-pressed", "true");
  viewGrid.setAttribute("aria-pressed", "false");
});

list.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  const card = event.target.closest(".card");
  if (!button || !card) { return; }
  if (button.dataset.action === "details") { openDrawer(card.dataset.id); }
  if (button.dataset.action === "toggle-save") { toggleSave(card.dataset.id); }
});

list2.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  const card = event.target.closest(".card");
  if (!button || !card) { return; }
  const id = card.dataset.id;
  if (button.dataset.action === "details") { openDrawer(id); }
  if (button.dataset.action === "remove") { removeFilm(id); }
  if (button.dataset.action === "up") { moveFilm(id, -1); }
  if (button.dataset.action === "down") { moveFilm(id, 1); }
});

list2.addEventListener("change", function (event) {
  const box = event.target.closest('[data-action="select"]');
  const card = event.target.closest(".card");
  if (!box || !card) { return; }
  const id = card.dataset.id;
  const at = selected.indexOf(id);
  if (box.checked && at === -1) { selected.push(id); }
  if (box.checked === false && at !== -1) { selected.splice(at, 1); }
  updateToolbar();
});

list2.addEventListener("dragstart", function (event) {
  const card = event.target.closest(".card");
  if (!card) { return; }
  dragId = card.dataset.id;
  card.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", dragId);
});
list2.addEventListener("dragover", function (event) {
  if (dragId === null) { return; }
  event.preventDefault();
  const card = event.target.closest(".card");
  if (!card || card.dataset.id === dragId) { return; }
  card.classList.add("is-over");
});
list2.addEventListener("dragleave", function (event) {
  const card = event.target.closest(".card");
  if (card) { card.classList.remove("is-over"); }
});
list2.addEventListener("drop", function (event) {
  event.preventDefault();
  const card = event.target.closest(".card");
  if (!card || dragId === null) { return; }
  reorder(dragId, card.dataset.id);
  dragId = null;
});
list2.addEventListener("dragend", function () { dragId = null; renderWatchlist(); });

selectAllBtn.addEventListener("click", function () {
  if (selected.length === watchlist.length) { selected = []; }
  else { selected = []; for (const film of watchlist) { selected.push(film.id); } }
  renderWatchlist();
});

deleteSelectedBtn.addEventListener("click", function () {
  if (selected.length === 0) { return; }
  const snapshot = watchlist.slice();
  const removed = selected.length;
  watchlist = watchlist.filter(function (film) { return selected.indexOf(film.id) === -1; });
  selected = [];
  renderWatchlist();
  renderResults();
  showToast("Удалено " + removed + " " + plural(removed, "запись", "записи", "записей"), function () { restore(snapshot); });
});

clearBtn.addEventListener("click", function () {
  if (watchlist.length === 0) { return; }
  const snapshot = watchlist.slice();
  watchlist = [];
  selected = [];
  renderWatchlist();
  renderResults();
  showToast("Список очищен", function () { restore(snapshot); });
});

exportBtn.addEventListener("click", exportList);
copyBtn.addEventListener("click", copyList);
drawerClose.addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);

drawerBody.addEventListener("click", function (event) {
  const button = event.target.closest('[data-action="open-similar"]');
  if (!button) { return; }
  openDrawer(button.dataset.id);
});

drawerActions.addEventListener("click", function (event) {
  const button = event.target.closest('[data-action="toggle-save"]');
  if (!button || drawerId === "") { return; }
  toggleSave(drawerId);
});

document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") { return; }
  if (roulette.hidden === false) {
    clearInterval(rouletteTick);
    clearTimeout(rouletteTimer);
    roulette.hidden = true;
    document.body.classList.remove("no-scroll");
    return;
  }
  if (drawer.hidden === false) { closeDrawer(); }
});

drawer.addEventListener("keydown", function (event) {
  if (event.key !== "Tab") { return; }
  const focusable = drawer.querySelectorAll('button, a[href], input, select, [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) { return; }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (event.shiftKey === false && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

toastUndo.addEventListener("click", function () {
  const action = undoAction;
  hideToast();
  if (typeof action === "function") { action(); }
});
toastClose.addEventListener("click", hideToast);

themeBtn.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

window.addEventListener("offline", function () {
  noticeText.textContent = "Соединение пропало. Встроенный каталог и список «Посмотрим» работают без сети.";
  notice.hidden = false;
});
window.addEventListener("online", function () { notice.hidden = true; });

function updateNav() {
  const line = window.scrollY + 140;
  let current = "";
  for (const link of navLinks) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.offsetTop <= line) { current = link.getAttribute("href"); }
  }
  for (const link of navLinks) {
    if (link.getAttribute("href") === current) { link.classList.add("is-current"); link.setAttribute("aria-current", "true"); }
    else { link.classList.remove("is-current"); link.removeAttribute("aria-current"); }
  }
}
window.addEventListener("scroll", updateNav);

/* ---------- Запуск ---------- */

function init() {
  buildIndex();
  document.querySelector("#year").textContent = String(new Date().getFullYear());

  for (const id of SEED_IDS) {
    for (const film of allFilms) { if (film.id === id) { watchlist.push(copyFilm(film)); } }
  }

  setTheme("light");
  syncControls();
  runLocal("");
  renderWatchlist();
  updateNav();
}

init();
