/* ============================================================
   Диванный зал — данные, поиск, список «Посмотрим», панель.
   Массив — единственный источник истины: меняем массив и
   целиком перерисовываем нужный список.
   ============================================================ */

/* Настройки вынесены наверх и названы по смыслу */
const API_URL = "https://api.tvmaze.com/search/shows?q=";
const STORAGE_KEY = "divanny-zal.watchlist.v1";
const PREFS_KEY = "divanny-zal.prefs.v1";
const DEFAULT_QUERY = "маяк";
const MIN_QUERY_LENGTH = 2;
const SKELETON_COUNT = 6;
const CHART_LIMIT = 8;
const HUE_COUNT = 8;
const TOAST_MS = 6000;
const DRAWER_MS = 280;
const ALL_GENRES = "Все жанры";

/* Словари: чужие английские значения превращаем в понятные русские */
const GENRE_RU = {
  "Drama": "Драма", "Comedy": "Комедия", "Crime": "Криминал", "Thriller": "Триллер",
  "Action": "Боевик", "Adventure": "Приключения", "Science-Fiction": "Фантастика",
  "Fantasy": "Фэнтези", "Mystery": "Детектив", "Horror": "Ужасы", "Romance": "Мелодрама",
  "Family": "Семейный", "Animation": "Анимация", "Anime": "Аниме", "Documentary": "Документальный",
  "History": "История", "Music": "Музыка", "Sports": "Спорт", "War": "Военный",
  "Western": "Вестерн", "Espionage": "Шпионский", "Supernatural": "Сверхъестественное",
  "Medical": "Медицинский", "Legal": "Юридический", "Travel": "Путешествия",
  "Food": "Кулинария", "Nature": "Природа", "Children": "Детский", "Science": "Наука"
};
const TYPE_RU = {
  "Scripted": "Сериал", "Animation": "Анимация", "Reality": "Реалити",
  "Documentary": "Документальный", "Talk Show": "Ток-шоу", "Variety": "Шоу",
  "News": "Новости", "Sports": "Спорт"
};
const STATUS_RU = {
  "Running": "Выходит", "Ended": "Завершён", "To Be Determined": "Судьба не решена",
  "In Development": "В разработке"
};

/* Локальный каталог (фолбэк JSON): та же форма, что возвращает normalize.
   Показываем его сразу при открытии и при любом сбое сети. */
const FALLBACK = [
  { id: "tv-9001", title: "Вымышленный маяк", year: "2019", summary: "Смотритель маяка на пустом острове находит журнал, в котором записаны события следующей недели.", poster: "", genres: ["Драма", "Детектив"], rating: 8.1, type: "Сериал", runtime: 48, network: "Северное ТВ", status: "Завершён", url: "" },
  { id: "tv-9002", title: "Тихая гавань", year: "2021", summary: "Большая семья возвращается в приморский городок и заново учится жить под одной крышей.", poster: "", genres: ["Мелодрама", "Драма", "Семейный"], rating: 7.6, type: "Сериал", runtime: 44, network: "Домашний канал", status: "Выходит", url: "" },
  { id: "tv-9003", title: "Ночная смена", year: "2018", summary: "Диспетчер скорой помощи за одну смену связывает три несвязанных на первый взгляд вызова.", poster: "", genres: ["Криминал", "Триллер"], rating: 8.4, type: "Сериал", runtime: 52, network: "Первый контур", status: "Завершён", url: "" },
  { id: "tv-9004", title: "Свет на воде", year: "2022", summary: "Документальный цикл о маяках, смотрителях и о том, как устроен свет вдоль побережья.", poster: "", genres: ["Документальный", "Природа"], rating: 7.9, type: "Документальный", runtime: 39, network: "Планета+", status: "Выходит", url: "" },
  { id: "tv-9005", title: "Последний рейс", year: "2020", summary: "Автобус застревает на перевале в снегопад, и пассажиры рассказывают друг другу то, что молчали годами.", poster: "", genres: ["Драма", "Приключения"], rating: 7.2, type: "Сериал", runtime: 46, network: "Дорога ТВ", status: "Завершён", url: "" },
  { id: "tv-9006", title: "Кухня на двоих", year: "2023", summary: "Отец и дочь открывают маленькую пекарню и спорят о каждом рецепте, пока не находят общий.", poster: "", genres: ["Комедия", "Семейный", "Кулинария"], rating: 7.4, type: "Сериал", runtime: 26, network: "Уютный канал", status: "Выходит", url: "" },
  { id: "tv-9007", title: "Орбита 12", year: "2017", summary: "Экипаж станции теряет связь с Землёй на трое суток и решает, кому сказать об этом остальным.", poster: "", genres: ["Фантастика", "Приключения", "Драма"], rating: 8.0, type: "Сериал", runtime: 50, network: "Космос-1", status: "Завершён", url: "" },
  { id: "tv-9008", title: "Сад за домом", year: "2024", summary: "Городская семья переезжает в деревню и за один сезон превращает пустырь в общий сад.", poster: "", genres: ["Семейный", "Природа"], rating: 7.1, type: "Реалити", runtime: 32, network: "Дача ТВ", status: "Выходит", url: "" },
  { id: "tv-9009", title: "Сигнал из тумана", year: "2016", summary: "Радиолюбитель ловит повторяющийся сигнал и понимает, что передача идёт из его собственного города.", poster: "", genres: ["Детектив", "Триллер", "Сверхъестественное"], rating: 8.3, type: "Сериал", runtime: 47, network: "Северное ТВ", status: "Завершён", url: "" }
];

/* Состояние приложения: всё живёт в этих переменных */
let results = [];
let watchlist = [];
let selected = [];
let activeGenre = ALL_GENRES;
let sortMode = "relevance";
let lastQuery = DEFAULT_QUERY;
let usingFallback = true;
let drawerItemId = "";
let lastFocused = null;
let drawerTimer = null;
let toastTimer = null;
let undoAction = null;
let dragId = null;

/* Ссылки на элементы страницы */
const form = document.querySelector("#search-form");
const input = document.querySelector("#query");
const queryError = document.querySelector("#query-error");
const searchBtn = document.querySelector("#search-btn");
const sortSelect = document.querySelector("#sort");
const genreChips = document.querySelector("#genre-chips");
const resultsStatus = document.querySelector("#results-status");
const resultsCount = document.querySelector("#results-count");
const sourceBadge = document.querySelector("#source-badge");
const offlineBox = document.querySelector("#offline");
const offlineText = document.querySelector("#offline-text");
const retryBtn = document.querySelector("#retry-btn");
const list = document.querySelector("#list");
const list2 = document.querySelector("#list2");
const watchCount = document.querySelector("#watch-count");
const topCount = document.querySelector("#top-count");
const watchLive = document.querySelector("#watch-live");
const selectAllBtn = document.querySelector("#select-all");
const deleteSelectedBtn = document.querySelector("#delete-selected");
const clearBtn = document.querySelector("#clear-watch");
const selectedInfo = document.querySelector("#selected-info");
const statSaved = document.querySelector("#stat-saved");
const statFound = document.querySelector("#stat-found");
const statGenres = document.querySelector("#stat-genres");
const statRating = document.querySelector("#stat-rating");
const chart = document.querySelector("#chart");
const chartNote = document.querySelector("#chart-note");
const drawer = document.querySelector("#drawer");
const drawerTitle = document.querySelector("#drawer-title");
const drawerBody = document.querySelector("#drawer-body");
const drawerActions = document.querySelector("#drawer-actions");
const drawerClose = document.querySelector("#drawer-close");
const scrim = document.querySelector("#scrim");
const toast = document.querySelector("#toast");
const toastText = document.querySelector("#toast-text");
const toastUndo = document.querySelector("#toast-undo");
const toastClose = document.querySelector("#toast-close");
const navLinks = document.querySelectorAll(".nav-link");

/* ---------- Безопасная работа с текстом ---------- */

/* Превращаем спецсимволы в безопасные коды, чтобы чужой текст
   не стал разметкой. Без регулярных выражений: split + join. */
function escapeText(value) {
  return String(value)
    .split("&").join("&amp;")
    .split("<").join("&lt;")
    .split(">").join("&gt;")
    .split('"').join("&quot;")
    .split("'").join("&#39;");
}

/* Убираем теги из описания TVMaze посимвольно: всё между < и > пропускаем */
function stripTags(html) {
  const source = String(html);
  let out = "";
  let insideTag = false;
  for (let i = 0; i < source.length; i++) {
    const symbol = source[i];
    if (symbol === "<") {
      insideTag = true;
    } else if (symbol === ">") {
      insideTag = false;
    } else if (insideTag === false) {
      out = out + symbol;
    }
  }
  return out
    .split("&amp;").join("&")
    .split("&lt;").join("<")
    .split("&gt;").join(">")
    .split("&quot;").join('"')
    .split("&#39;").join("'")
    .split("&nbsp;").join(" ")
    .trim();
}

/* Берём перевод из словаря, а если его нет — оставляем как пришло */
function translate(dictionary, value) {
  if (typeof dictionary[value] === "string") {
    return dictionary[value];
  }
  return value;
}

/* ---------- Нормализация: все чужие пути только здесь ---------- */

function normalize(raw) {
  let show = raw;
  if (raw && raw.show) { show = raw.show; }

  let id = "tv-0";
  if (show && show.id !== undefined) { id = "tv-" + String(show.id); }

  let title = "Без названия";
  if (show && typeof show.name === "string" && show.name.trim() !== "") { title = show.name.trim(); }

  let year = "—";
  if (show && typeof show.premiered === "string" && show.premiered.length >= 4) {
    const parsed = Number(show.premiered.slice(0, 4));
    if (parsed > 0) { year = String(parsed); }
  }

  let summary = "Описания пока нет.";
  if (show && typeof show.summary === "string") {
    const clean = stripTags(show.summary);
    if (clean !== "") { summary = clean; }
  }

  let poster = "";
  if (show && show.image && typeof show.image.medium === "string") { poster = show.image.medium; }

  const genres = [];
  if (show && Array.isArray(show.genres)) {
    for (const genre of show.genres) { genres.push(translate(GENRE_RU, genre)); }
  }

  let rating = 0;
  if (show && show.rating && typeof show.rating.average === "number") { rating = Number(show.rating.average); }

  let type = "Сериал";
  if (show && typeof show.type === "string") { type = translate(TYPE_RU, show.type); }

  let runtime = 0;
  if (show && typeof show.runtime === "number") { runtime = Number(show.runtime); }

  let network = "—";
  if (show && show.network && typeof show.network.name === "string") {
    network = show.network.name;
  } else if (show && show.webChannel && typeof show.webChannel.name === "string") {
    network = show.webChannel.name;
  }

  let status = "—";
  if (show && typeof show.status === "string") { status = translate(STATUS_RU, show.status); }

  let url = "";
  if (show && typeof show.url === "string") { url = show.url; }

  return {
    id: id, title: title, year: year, summary: summary, poster: poster,
    genres: genres, rating: rating, type: type, runtime: runtime,
    network: network, status: status, url: url
  };
}

/* Копия записи с защитой от отсутствующих полей (для localStorage и добавления) */
function copyItem(item) {
  return {
    id: String(item.id),
    title: String(item.title),
    year: typeof item.year === "string" ? item.year : "—",
    summary: typeof item.summary === "string" ? item.summary : "Описания пока нет.",
    poster: typeof item.poster === "string" ? item.poster : "",
    genres: Array.isArray(item.genres) ? item.genres.slice() : [],
    rating: typeof item.rating === "number" ? item.rating : 0,
    type: typeof item.type === "string" ? item.type : "Сериал",
    runtime: typeof item.runtime === "number" ? item.runtime : 0,
    network: typeof item.network === "string" ? item.network : "—",
    status: typeof item.status === "string" ? item.status : "—",
    url: typeof item.url === "string" ? item.url : ""
  };
}

/* ---------- Хранилище браузера ---------- */

function saveWatchlist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  } catch (error) {
    /* Приватный режим может запрещать запись — приложение продолжает работать */
  }
}

function loadWatchlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { return []; }
    const data = JSON.parse(raw);
    if (Array.isArray(data) === false) { return []; }
    const clean = [];
    for (const item of data) {
      if (item && typeof item.id === "string" && typeof item.title === "string") {
        clean.push(copyItem(item));
      }
    }
    return clean;
  } catch (error) {
    return [];
  }
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ sort: sortMode, genre: activeGenre }));
  } catch (error) {
    /* Настройки не критичны — просто не сохранятся */
  }
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) { return; }
    const data = JSON.parse(raw);
    if (data && typeof data.sort === "string") { sortMode = data.sort; }
    if (data && typeof data.genre === "string") { activeGenre = data.genre; }
  } catch (error) {
    /* Останутся значения по умолчанию */
  }
}

/* ---------- Небольшие помощники по массивам ---------- */

function indexOfId(items, id) {
  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) { return i; }
  }
  return -1;
}

function isSaved(id) {
  return indexOfId(watchlist, id) !== -1;
}

function findItem(id) {
  let item = results.find(function (entry) { return entry.id === id; });
  if (!item) { item = watchlist.find(function (entry) { return entry.id === id; }); }
  if (!item) { item = FALLBACK.find(function (entry) { return entry.id === id; }); }
  return item;
}

function yearNumber(item) {
  const value = Number(item.year);
  if (value > 0) { return value; }
  return 0;
}

/* Считаем жанры двумя параллельными массивами — без reduce */
function countGenres(items) {
  const names = [];
  const counts = [];
  for (const item of items) {
    for (const genre of item.genres) {
      const at = names.indexOf(genre);
      if (at === -1) {
        names.push(genre);
        counts.push(1);
      } else {
        counts[at] = counts[at] + 1;
      }
    }
  }
  const rows = [];
  for (let i = 0; i < names.length; i++) {
    rows.push({ name: names[i], count: counts[i] });
  }
  rows.sort(function (a, b) { return b.count - a.count; });
  return rows;
}

/* Номер оттенка из палитры: одинаковая запись всегда одного цвета */
function hueOf(id) {
  const text = String(id);
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum = sum + text.charCodeAt(i);
  }
  return sum % HUE_COUNT;
}

/* ---------- Разметка карточек ---------- */

function posterHTML(item) {
  let image = "";
  if (item.poster !== "") {
    image = '<img class="poster-img" src="' + escapeText(item.poster) + '" alt="" loading="lazy" decoding="async">';
  }
  const mark = escapeText(item.title.slice(0, 2).toUpperCase());
  return '<div class="poster" data-hue="' + hueOf(item.id) + '">' +
    '<span class="poster-mark" aria-hidden="true">' + mark + '</span>' + image + '</div>';
}

function ratingText(item) {
  if (item.rating > 0) { return item.rating.toFixed(1); }
  return "—";
}

function resultCardHTML(item) {
  const saved = isSaved(item.id);
  const genres = item.genres.length > 0 ? item.genres.slice(0, 3).join(" · ") : "Жанры не указаны";
  const buttonClass = saved ? "btn btn-saved" : "btn btn-accent";
  const icon = saved ? "#i-check" : "#i-plus";
  const label = saved ? "В списке" : "Посмотрим";

  return '<li class="card" data-id="' + escapeText(item.id) + '">' +
    '<button class="card-open" type="button" data-action="details" aria-label="Подробности: ' + escapeText(item.title) + '">' +
      posterHTML(item) +
    '</button>' +
    '<div class="card-body">' +
      '<h3 class="card-title">' + escapeText(item.title) + '</h3>' +
      '<p class="card-meta"><span>' + escapeText(item.year) + '</span><span class="dot"></span>' +
        '<span>' + escapeText(item.type) + '</span><span class="dot"></span>' +
        '<span class="rate">★ ' + escapeText(ratingText(item)) + '</span></p>' +
      '<p class="card-genres">' + escapeText(genres) + '</p>' +
      '<div class="card-actions">' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="details">Подробнее</button>' +
        '<button class="' + buttonClass + ' btn-sm" type="button" data-action="toggle-save" aria-pressed="' + saved + '">' +
          '<svg class="icon" aria-hidden="true"><use href="' + icon + '"></use></svg><span>' + label + '</span>' +
        '</button>' +
      '</div>' +
    '</div>' +
  '</li>';
}

function watchCardHTML(item, index) {
  const checked = selected.indexOf(item.id) !== -1 ? "checked" : "";
  const upDisabled = index === 0 ? "disabled" : "";
  const downDisabled = index === watchlist.length - 1 ? "disabled" : "";
  const inputId = "sel-" + escapeText(item.id);

  return '<li class="card card-watch" data-id="' + escapeText(item.id) + '" draggable="true">' +
    '<div class="watch-top">' +
      '<input class="pick" type="checkbox" id="' + inputId + '" data-action="select" ' + checked + '>' +
      '<label class="sr-only" for="' + inputId + '">Выбрать «' + escapeText(item.title) + '»</label>' +
      '<span class="order">' + (index + 1) + '</span>' +
      '<span class="grip" aria-hidden="true"><svg class="icon"><use href="#i-grip"></use></svg></span>' +
    '</div>' +
    '<button class="card-open" type="button" data-action="details" aria-label="Подробности: ' + escapeText(item.title) + '">' +
      posterHTML(item) +
    '</button>' +
    '<div class="card-body">' +
      '<h3 class="card-title">' + escapeText(item.title) + '</h3>' +
      '<p class="card-meta"><span>' + escapeText(item.year) + '</span><span class="dot"></span>' +
        '<span class="rate">★ ' + escapeText(ratingText(item)) + '</span></p>' +
      '<div class="card-actions">' +
        '<span class="move-btns">' +
          '<button class="icon-btn icon-btn-sm" type="button" data-action="up" ' + upDisabled + ' aria-label="Поднять выше: ' + escapeText(item.title) + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-up"></use></svg></button>' +
          '<button class="icon-btn icon-btn-sm" type="button" data-action="down" ' + downDisabled + ' aria-label="Опустить ниже: ' + escapeText(item.title) + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-down"></use></svg></button>' +
        '</span>' +
        '<button class="btn btn-danger btn-sm" type="button" data-action="remove">' +
          '<svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg><span>Убрать</span></button>' +
      '</div>' +
    '</div>' +
  '</li>';
}

function emptyHTML(title, text) {
  return '<li class="empty">' +
    '<svg class="icon icon-lg" aria-hidden="true"><use href="#i-film"></use></svg>' +
    '<p class="empty-title">' + escapeText(title) + '</p>' +
    '<p class="empty-text">' + escapeText(text) + '</p>' +
  '</li>';
}

function skeletonHTML() {
  let html = "";
  for (let i = 0; i < SKELETON_COUNT; i++) {
    html += '<li class="sk-card" aria-hidden="true"><div class="sk sk-poster"></div>' +
      '<div class="sk sk-line"></div><div class="sk sk-line short"></div></li>';
  }
  return html;
}

/* ---------- Отрисовка ---------- */

/* Результаты с учётом фильтра и сортировки; исходный массив не портим */
function visibleResults() {
  let items = results.slice();
  if (activeGenre !== ALL_GENRES) {
    items = items.filter(function (item) { return item.genres.indexOf(activeGenre) !== -1; });
  }
  if (sortMode === "rating") {
    items.sort(function (a, b) { return b.rating - a.rating; });
  } else if (sortMode === "year-desc") {
    items.sort(function (a, b) { return yearNumber(b) - yearNumber(a); });
  } else if (sortMode === "year-asc") {
    items.sort(function (a, b) { return yearNumber(a) - yearNumber(b); });
  } else if (sortMode === "title") {
    items.sort(function (a, b) { return a.title.localeCompare(b.title, "ru"); });
  }
  return items;
}

function renderResults() {
  const visible = visibleResults();
  resultsCount.textContent = String(visible.length);

  if (results.length === 0) {
    list.innerHTML = emptyHTML("Ничего не найдено", "Попробуйте другое название — например, «маяк», «город» или «космос».");
    return;
  }
  if (visible.length === 0) {
    list.innerHTML = emptyHTML("Под этот жанр ничего не подходит", "Выберите «Все жанры» или измените запрос.");
    return;
  }
  list.innerHTML = visible.map(resultCardHTML).join("");
}

function renderWatchlist() {
  watchCount.textContent = String(watchlist.length);
  topCount.textContent = String(watchlist.length);

  if (watchlist.length === 0) {
    list2.innerHTML = emptyHTML("Список «Посмотрим» пуст", "Добавьте первый тайтл из результатов — он сохранится в браузере и переживёт перезагрузку.");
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
  selectedInfo.textContent = selected.length > 0 ? "Выбрано: " + selected.length : "";
}

function renderGenreChips() {
  const rows = countGenres(results).slice(0, CHART_LIMIT);
  let html = chipHTML(ALL_GENRES);
  for (const row of rows) { html += chipHTML(row.name); }
  genreChips.innerHTML = html;
}

function chipHTML(name) {
  const pressed = name === activeGenre;
  return '<button class="chip" type="button" data-genre="' + escapeText(name) + '" aria-pressed="' + pressed + '">' +
    escapeText(name) + '</button>';
}

function keepGenreValid() {
  if (activeGenre === ALL_GENRES) { return; }
  const rows = countGenres(results);
  let found = false;
  for (const row of rows) {
    if (row.name === activeGenre) { found = true; }
  }
  if (found === false) { activeGenre = ALL_GENRES; }
}

function setStat(element, value) {
  if (element.textContent === value) { return; }
  element.textContent = value;
  element.classList.remove("bump");
  requestAnimationFrame(function () { element.classList.add("bump"); });
}

function renderStats() {
  setStat(statSaved, String(watchlist.length));
  setStat(statFound, String(results.length));
  setStat(statGenres, String(countGenres(watchlist).length));

  let sum = 0;
  let count = 0;
  const source = watchlist.length > 0 ? watchlist : results;
  for (const item of source) {
    if (item.rating > 0) {
      sum = sum + item.rating;
      count = count + 1;
    }
  }
  setStat(statRating, count > 0 ? (sum / count).toFixed(1) : "—");
  renderChart();
}

/* Диаграмма строится через DOM: подписи — textContent, ширина — стиль элемента */
function renderChart() {
  const source = watchlist.length > 0 ? watchlist : results;
  chartNote.textContent = watchlist.length > 0 ? "Жанры в списке «Посмотрим»" : "Жанры в результатах поиска";
  chart.innerHTML = "";

  const rows = countGenres(source).slice(0, CHART_LIMIT);
  if (rows.length === 0) {
    const note = document.createElement("p");
    note.className = "chart-empty";
    note.textContent = "Данных пока нет — добавьте тайтл в список.";
    chart.appendChild(note);
    return;
  }

  const max = rows[0].count;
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
    chart.appendChild(row);
  }
}

function setStatus(text) {
  resultsStatus.textContent = text;
}

/* ---------- Загрузка данных: четыре состояния ---------- */

function useFallback(message) {
  results = FALLBACK.slice();
  usingFallback = true;
  keepGenreValid();
  renderGenreChips();
  renderResults();
  sourceBadge.hidden = false;
  offlineText.textContent = message;
  offlineBox.hidden = false;
  setStatus(message);
}

async function loadShows(query, keepVisible) {
  lastQuery = query;
  searchBtn.disabled = true;
  searchBtn.classList.add("is-busy");
  offlineBox.hidden = true;

  if (keepVisible === true) {
    setStatus("Обновляем каталог…");
  } else {
    list.innerHTML = skeletonHTML();
    setStatus("Ищем «" + query + "»…");
  }

  try {
    if (navigator.onLine === false) {
      useFallback("Нет соединения с сетью. Работаем с локальным каталогом.");
      return;
    }

    const response = await fetch(API_URL + encodeURIComponent(query));
    if (!response.ok) {
      throw new Error("код " + response.status);
    }

    const raw = await response.json();
    if (Array.isArray(raw) === false) {
      throw new Error("неизвестный формат ответа");
    }

    if (raw.length === 0) {
      results = [];
      usingFallback = false;
      activeGenre = ALL_GENRES;
      sourceBadge.hidden = true;
      renderGenreChips();
      renderResults();
      setStatus("По запросу «" + query + "» ничего не найдено.");
      return;
    }

    results = raw.map(normalize);
    usingFallback = false;
    keepGenreValid();
    sourceBadge.hidden = true;
    renderGenreChips();
    renderResults();
    setStatus("Найдено: " + results.length + " по запросу «" + query + "». Данные TVMaze.");
  } catch (error) {
    useFallback("Сервис недоступен (" + error.message + "). Показана локальная копия каталога.");
  } finally {
    searchBtn.disabled = false;
    searchBtn.classList.remove("is-busy");
    savePrefs();
    renderStats();
  }
}

/* ---------- Действия со списком ---------- */

function addItem(id) {
  const item = findItem(id);
  if (!item || isSaved(id)) { return; }
  watchlist.push(copyItem(item));
  saveWatchlist();
  renderWatchlist();
  renderResults();
  showToast("«" + item.title + "» добавлен в «Посмотрим»", function () {
    const at = indexOfId(watchlist, id);
    if (at !== -1) { watchlist.splice(at, 1); }
    saveWatchlist();
    renderWatchlist();
    renderResults();
    showToast("Добавление отменено", null);
  });
}

function removeItem(id) {
  const at = indexOfId(watchlist, id);
  if (at === -1) { return; }
  const snapshot = watchlist.slice();
  const title = watchlist[at].title;
  watchlist.splice(at, 1);
  selected = selected.filter(function (value) { return value !== id; });
  saveWatchlist();
  renderWatchlist();
  renderResults();
  showToast("«" + title + "» убран из списка", function () { restore(snapshot); });
}

function restore(snapshot) {
  watchlist = snapshot.slice();
  selected = [];
  saveWatchlist();
  renderWatchlist();
  renderResults();
  showToast("Список восстановлен", null);
}

function toggleSave(id) {
  if (isSaved(id)) { removeItem(id); } else { addItem(id); }
  if (drawerItemId === id && drawer.hidden === false) {
    const item = findItem(id);
    if (item) { drawerActions.innerHTML = drawerActionsHTML(item); }
  }
}

function moveItem(id, step) {
  const from = indexOfId(watchlist, id);
  if (from === -1) { return; }
  const to = from + step;
  if (to < 0 || to >= watchlist.length) { return; }
  const item = watchlist[from];
  watchlist.splice(from, 1);
  watchlist.splice(to, 0, item);
  saveWatchlist();
  renderWatchlist();
  watchLive.textContent = "«" + item.title + "» теперь на позиции " + (to + 1);
}

function reorder(fromId, toId) {
  const from = indexOfId(watchlist, fromId);
  const to = indexOfId(watchlist, toId);
  if (from === -1 || to === -1 || from === to) { return; }
  const item = watchlist[from];
  watchlist.splice(from, 1);
  watchlist.splice(to, 0, item);
  saveWatchlist();
  renderWatchlist();
  watchLive.textContent = "«" + item.title + "» перемещён на позицию " + (to + 1);
}

/* ---------- Панель подробностей ---------- */

function factHTML(name, value) {
  return '<div class="fact"><dt>' + escapeText(name) + '</dt><dd>' + escapeText(value) + '</dd></div>';
}

function drawerBodyHTML(item) {
  const genres = item.genres.length > 0 ? item.genres.join(" · ") : "Жанры не указаны";
  const rating = item.rating > 0 ? item.rating.toFixed(1) + " / 10" : "нет оценок";
  const runtime = item.runtime > 0 ? item.runtime + " мин" : "не указана";

  return posterHTML(item) +
    '<dl class="facts">' +
      factHTML("Год", item.year) +
      factHTML("Тип", item.type) +
      factHTML("Длительность", runtime) +
      factHTML("Канал", item.network) +
      factHTML("Статус", item.status) +
      factHTML("Рейтинг", rating) +
    '</dl>' +
    '<p class="drawer-genres">' + escapeText(genres) + '</p>' +
    '<h3 class="drawer-sub">Описание</h3>' +
    '<p class="drawer-summary" id="drawer-summary"></p>';
}

function drawerActionsHTML(item) {
  const saved = isSaved(item.id);
  const cls = saved ? "btn btn-saved" : "btn btn-accent";
  const icon = saved ? "#i-check" : "#i-plus";
  const label = saved ? "Убрать из «Посмотрим»" : "Добавить в «Посмотрим»";

  let html = '<button class="' + cls + '" type="button" data-action="toggle-save" data-id="' + escapeText(item.id) + '">' +
    '<svg class="icon" aria-hidden="true"><use href="' + icon + '"></use></svg><span>' + label + '</span></button>';

  if (item.url !== "") {
    html += '<a class="btn btn-ghost" href="' + escapeText(item.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg><span>Открыть на TVMaze</span></a>';
  }
  return html;
}

function openDrawer(id) {
  const item = findItem(id);
  if (!item) { return; }

  clearTimeout(drawerTimer);
  drawerItemId = id;
  lastFocused = document.activeElement;
  drawerTitle.textContent = item.title;
  drawerBody.innerHTML = drawerBodyHTML(item);

  const summaryNode = drawerBody.querySelector("#drawer-summary");
  if (summaryNode) { summaryNode.textContent = item.summary; }

  drawerActions.innerHTML = drawerActionsHTML(item);
  drawer.hidden = false;
  scrim.hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(function () {
    drawer.classList.add("is-open");
    scrim.classList.add("is-open");
  });
  drawerClose.focus();
}

function closeDrawer() {
  if (drawer.hidden) { return; }
  drawer.classList.remove("is-open");
  scrim.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  drawerItemId = "";
  drawerTimer = setTimeout(function () {
    drawer.hidden = true;
    scrim.hidden = true;
  }, DRAWER_MS);
  if (lastFocused && typeof lastFocused.focus === "function") { lastFocused.focus(); }
}

/* ---------- Всплывающее сообщение с отменой ---------- */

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
  setTimeout(function () {
    if (toast.classList.contains("is-open") === false) { toast.hidden = true; }
  }, 240);
}

/* ---------- Валидация формы ---------- */

function showFieldError(message) {
  queryError.textContent = message;
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

function clearFieldError() {
  queryError.textContent = "";
  input.setAttribute("aria-invalid", "false");
}

/* ---------- События ---------- */

/* Отправка формы: пустой запрос не уходит на сервер */
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const value = input.value.trim();

  if (value === "") {
    showFieldError("Введите название фильма или сериала — например, «маяк».");
    return;
  }
  if (value.length < MIN_QUERY_LENGTH) {
    showFieldError("Введите хотя бы два символа, чтобы поиск был осмысленным.");
    return;
  }
  clearFieldError();
  loadShows(value, false);
});

input.addEventListener("input", function () {
  if (input.value.trim() !== "") { clearFieldError(); }
});

/* Быстрые запросы из заставки */
document.querySelector(".presets").addEventListener("click", function (event) {
  const chip = event.target.closest("[data-preset]");
  if (!chip) { return; }
  input.value = chip.dataset.preset;
  clearFieldError();
  loadShows(chip.dataset.preset, false);
});

/* Сортировка */
sortSelect.addEventListener("change", function () {
  sortMode = sortSelect.value;
  savePrefs();
  renderResults();
});

/* Фильтр по жанру — делегирование на контейнер чипов */
genreChips.addEventListener("click", function (event) {
  const chip = event.target.closest("[data-genre]");
  if (!chip) { return; }
  activeGenre = chip.dataset.genre;
  savePrefs();
  renderGenreChips();
  renderResults();
});

/* Клики по карточкам результатов */
list.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  const card = event.target.closest(".card");
  if (!button || !card) { return; }
  const id = card.dataset.id;
  if (button.dataset.action === "details") { openDrawer(id); }
  if (button.dataset.action === "toggle-save") { toggleSave(id); }
});

/* Клики по карточкам списка «Посмотрим» */
list2.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  const card = event.target.closest(".card");
  if (!button || !card) { return; }
  const id = card.dataset.id;
  const action = button.dataset.action;
  if (action === "details") { openDrawer(id); }
  if (action === "remove") { removeItem(id); }
  if (action === "up") { moveItem(id, -1); }
  if (action === "down") { moveItem(id, 1); }
});

/* Отметки выбора */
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

/* Перетаскивание: порядок меняется в массиве, потом список перерисовывается */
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

list2.addEventListener("dragend", function () {
  dragId = null;
  renderWatchlist();
});

/* Массовые действия */
selectAllBtn.addEventListener("click", function () {
  if (selected.length === watchlist.length) {
    selected = [];
  } else {
    selected = [];
    for (const item of watchlist) { selected.push(item.id); }
  }
  renderWatchlist();
});

deleteSelectedBtn.addEventListener("click", function () {
  if (selected.length === 0) { return; }
  const snapshot = watchlist.slice();
  const removed = selected.length;
  watchlist = watchlist.filter(function (item) { return selected.indexOf(item.id) === -1; });
  selected = [];
  saveWatchlist();
  renderWatchlist();
  renderResults();
  showToast("Удалено записей: " + removed, function () { restore(snapshot); });
});

clearBtn.addEventListener("click", function () {
  if (watchlist.length === 0) { return; }
  const snapshot = watchlist.slice();
  watchlist = [];
  selected = [];
  saveWatchlist();
  renderWatchlist();
  renderResults();
  showToast("Список «Посмотрим» очищен", function () { restore(snapshot); });
});

/* Панель подробностей */
drawerClose.addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);

drawerActions.addEventListener("click", function (event) {
  const button = event.target.closest('[data-action="toggle-save"]');
  if (!button) { return; }
  toggleSave(button.dataset.id);
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && drawer.hidden === false) { closeDrawer(); }
});

/* Ловушка фокуса: Tab не уходит из открытой панели */
drawer.addEventListener("keydown", function (event) {
  if (event.key !== "Tab") { return; }
  const focusable = drawer.querySelectorAll('button, a[href], input, select, [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) { return; }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (event.shiftKey === false && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* Сообщение и отмена */
toastUndo.addEventListener("click", function () {
  const action = undoAction;
  hideToast();
  if (typeof action === "function") { action(); }
});
toastClose.addEventListener("click", hideToast);

/* Повтор запроса после сбоя */
retryBtn.addEventListener("click", function () {
  loadShows(lastQuery, false);
});

/* Реакция на пропажу и появление сети */
window.addEventListener("offline", function () {
  useFallback("Соединение пропало. Показан локальный каталог — список «Посмотрим» доступен.");
});
window.addEventListener("online", function () {
  offlineBox.hidden = true;
  setStatus("Сеть вернулась. Нажмите «Повторить запрос», чтобы обновить результаты.");
});

/* Подсветка текущего раздела в шапке */
function updateNav() {
  const line = window.scrollY + 140;
  let current = "";
  for (const link of navLinks) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.offsetTop <= line) { current = link.getAttribute("href"); }
  }
  for (const link of navLinks) {
    if (link.getAttribute("href") === current) {
      link.classList.add("is-current");
      link.setAttribute("aria-current", "true");
    } else {
      link.classList.remove("is-current");
      link.removeAttribute("aria-current");
    }
  }
}
window.addEventListener("scroll", updateNav);

/* ---------- Запуск ---------- */

function init() {
  loadPrefs();
  sortSelect.value = sortMode;
  watchlist = loadWatchlist();

  /* Каталог виден сразу, ещё до ответа сети */
  results = FALLBACK.slice();
  usingFallback = true;
  sourceBadge.hidden = false;

  input.value = DEFAULT_QUERY;
  document.querySelector("#year").textContent = String(new Date().getFullYear());

  renderGenreChips();
  renderResults();
  renderWatchlist();
  updateNav();

  /* Тихо обновляем каталог живыми данными, не убирая карточки с экрана */
  loadShows(DEFAULT_QUERY, true);
}

init();
