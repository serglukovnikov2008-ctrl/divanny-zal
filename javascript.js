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
// Находим оба контейнера списков
const resultsList = document.querySelector("#list");
const watchlistContainer = document.querySelector("#list2");

// Обработчик на списке результатов: добавление в «Посмотрим»
resultsList.addEventListener("click", function(event) {
  // Находим ближайшую карточку к месту клика
  const card = event.target.closest(".card");
  if (!card) return;
  // Находим кнопку с действием "добавить"
  const button = event.target.closest("[data-action='add']");
  if (!button) return;
  // Получаем id записи из атрибута data-id
  const id = card.dataset.id;
  // Ищем запись в массиве результатов
  const item = results.find(function(e) { return e.id === id; });
  if (!item) return;
  // Проверяем, нет ли уже такой записи в «Посмотрим»
  const exists = watchlist.find(function(e) { return e.id === id; });
  if (exists) return;
  // Добавляем копию записи в массив «Посмотрим»
  watchlist.push({ id: item.id, title: item.title, year: item.year, summary: item.summary });
  // Перерисовываем список
  renderResults();
});

// Обработчик на списке «Посмотрим»: удаление записи
watchlistContainer.addEventListener("click", function(event) {
  // Находим ближайшую карточку
  const card = event.target.closest(".card");
  if (!card) return;
  // Находим кнопку с действием "удалить"
  const button = event.target.closest("[data-action='remove']");
  if (!button) return;
  // Получаем id записи
  const id = card.dataset.id;
  // Запрашиваем подтверждение перед удалением
  const confirmed = confirm("
