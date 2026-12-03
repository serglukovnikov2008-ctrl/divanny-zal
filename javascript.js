// Массив с тремя выдуманными фильмами для отрисовки
const ITEMS = [
  { id: "tv-101", title: "Вымышленный маяк", year: "2019", summary: "История смотрителя маяка на отдалённом острове" },
  { id: "tv-102", title: "Городские огни", year: "2021", summary: "Документальный сериал о ночной жизни мегаполисов" },
  { id: "tv-103", title: "Последний поезд", year: "2020", summary: "Драма о пассажирах поезда, застрявшего в снегу" }
];

// Находим пустой список результатов в HTML
const list = document.querySelector("#list");

// Функция отрисовки карточек фильмов в список
function renderItems(items) {
  // Если массив пустой, показываем сообщение и выходим
  if (items.length === 0) {
    list.innerHTML = '<li class="empty">Ничего не найдено. Попробуй другое название.</li>';
    return;
  }
  
  // Находим форму, поле ввода и элемент для текста подсказки
const form = document.querySelector(".search-form");
const input = document.querySelector("#movie-search");
const errorText = document.querySelector("#search-error");

// 1. Вешаем обработчик на отправку формы, а не на клик по кнопке
form.addEventListener("submit", function(event) {
  // 2. Отменяем стандартную перезагрузку страницы браузером
  event.preventDefault();

  // 3. Получаем значение из поля ввода и убираем пробелы по краям
  const title = input.value.trim();

  // 4. Если значение пустое, показываем подсказку к действию и выходим
  if (title === "") {
    errorText.textContent = "Введите название фильма или сериала";
    return;
  }

  // Если всё верно, убираем текст подсказки
  errorText.textContent = "";

  // 5. Создаём объект записи с уникальным id и добавляем его в массив
  const newItem = {
    id: String(Date.now()),
    title: title,
    year: "2024",
    summary: "Добавлено вручную в список «Посмотрим»"
  };
  watchlist.push(newItem);

  // 6. Вызываем функцию перерисовки, чтобы обновить список на странице
  renderResults();

  // 7. Очищаем поля формы и возвращаем курсор в поле ввода
  form.reset();
  input.focus();
});
  
  // Преобразуем каждый объект в HTML-строку карточки и объединяем их
  list.innerHTML = items.map(item => {
    return `
      <li class="card" data-id="${item.id}">
        <div class="poster-placeholder"></div>
        <h3>${item.title}</h3>
        <p class="year">${item.year}</p>
      </li>
    `;
  }).join("");
}

// Вызываем функцию отрисовки с нашими данными
renderItems(ITEMS);
// Находим форму, поле ввода и абзац для подсказки под полем
const form = document.querySelector(".search-form");
const input = document.querySelector("#movie-search");
const errorText = document.querySelector("#search-error");

// 1. Слушаем отправку формы, а не клик по кнопке
form.addEventListener("submit", function (event) {
  // 2. Отменяем перезагрузку страницы браузером
  event.preventDefault();

  // 3. Берём текст из поля и убираем пробелы по краям
  const title = input.value.trim();

  // 4. Поле пустое: говорим, что сделать, и выходим из функции
  if (title === "") {
    errorText.textContent = "Введите название фильма или сериала.";
    return;
  }

  // Название есть — убираем прошлую подсказку
  errorText.textContent = "";

  // 5. Собираем запись; id из времени в миллисекундах, чтобы не повторялся
  const item = {
    id: String(Date.now()),
    title: title,
    year: "—", // год пока неизвестен, позже придёт из API
    summary: "Добавлено вручную в список «Посмотрим»"
  };
  watchlist.push(item);

  // 6. Перерисовываем список целиком из массива
  renderResults();

  // 7. Очищаем форму и возвращаем курсор в поле ввода
  form.reset();
  input.focus();
});
function renderResults() {
  // Находим контейнер для списка карточек
  const list = document.querySelector("#list");
  
  // Если массив пустой, показываем сообщение и выходим
  if (watchlist.length === 0) {
    list.innerHTML = '<p class="empty">Список пуст. Добавьте первый фильм через поиск.</p>';
    return;
  }
  
  // Создаём временный контейнер для безопасной сборки карточек
  const temp = document.createElement("div");
  temp.innerHTML = "";
  
  // Проходим по массиву и собираем каждую карточку
  watchlist.forEach(function(item) {
    // Создаём элемент карточки с классом и атрибутом data-id
    const card = document.createElement("li");
    card.className = "card";
    card.setAttribute("data-id", item.id);
    
    // Создаём заголовок и заполняем его через textContent (безопасно)
    const title = document.createElement("h3");
    title.textContent = item.title;
    
    // Создаём абзац с годом и заполняем через textContent
    const year = document.createElement("p");
    year.className = "year";
    year.textContent = item.year;
    
    // Создаём абзац с описанием и заполняем через textContent
    const summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = item.summary;
    
    // Собираем карточку целиком
    card.appendChild(title);
    card.appendChild(year);
    card.appendChild(summary);
    
    // Добавляем готовую карточку во временный контейнер
    temp.appendChild(card);
  });
  
  // Одно присваивание innerHTML: вставляем все карточки на страницу
  list.innerHTML = temp.innerHTML;
}
/* Нормализация: чужие имена полей живут только здесь */
function normalize(raw) {
  return {
    title: String(raw.docs[0].title).trim(),
    year: Number(raw.docs[0].first_publish_year),
    summary: Number(raw.docs[0].cover_width)
  };
}

/* Дальше весь код работает только со своими именами:
   title, year, summary. Чужих путей в отрисовке быть не должно. */
const FALLBACK = [{ id: "fb-1", title: "Вымышленный маяк", year: "2019", summary: "Учебная копия данных" }];

async function loadShows(query) {
  const list = document.querySelector("#list");
  const btn = document.querySelector(".search-button");
  
  // 1. Отправили: показать состояние загрузки и заблокировать кнопку
  btn.disabled = true;
  list.innerHTML = "<p>Ищем фильмы, подождите...</p>";

  try {
    // 2. Дождались: await внутри async-функции для получения ответа
    const url = "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(query);
    const response = await fetch(url);
    
    // 3. Проверили ответ: если response.ok ложно — бросить ошибку с текстом кода
    if (!response.ok) {
      throw new Error("Код ошибки: " + response.status);
    }
    
    const rawData = await response.json();
    
    // 4. Разобрали ответ и проверили, что данные не пустые: спокойное сообщение
    if (rawData.length === 0
