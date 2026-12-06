/* Локальный каталог: 60 фильмов. Поле tags — смысловые слова, по которым
   человек реально ищет: космос, любовь, война, роботы, новый год.
   Рейтинги и число оценок — приближённый учебный снимок. */
const CATALOG = [
  { id:"f01", title:"Побег из Шоушенка", original:"The Shawshank Redemption", year:1994, director:"Фрэнк Дарабонт", cast:["Тим Роббинс","Морган Фримен","Боб Гантон"], countries:["США"], genres:["Драма"], duration:142, rating:9.1, votes:820000, tags:["тюрьма","побег","дружба","надежда","несправедливость","классика"], description:"Банкир получает пожизненный срок за преступление, которого не совершал, и двадцать лет методично готовит невозможное." },
  { id:"f02", title:"Зелёная миля", original:"The Green Mile", year:1999, director:"Фрэнк Дарабонт", cast:["Том Хэнкс","Майкл Кларк Дункан","Дэвид Морс"], countries:["США"], genres:["Драма","Фэнтези","Криминал"], duration:189, rating:9.1, votes:790000, tags:["тюрьма","чудо","исцеление","добро","смерть","классика"], description:"Надзиратель блока смертников встречает заключённого с необъяснимым даром исцеления." },
  { id:"f03", title:"Форрест Гамп", original:"Forrest Gump", year:1994, director:"Роберт Земекис", cast:["Том Хэнкс","Робин Райт","Гэри Синиз"], countries:["США"], genres:["Драма","Мелодрама"], duration:142, rating:8.9, votes:750000, tags:["история","любовь","судьба","бег","доброта","сша"], description:"Простодушный человек из Алабамы невольно оказывается в центре главных событий американской истории." },
  { id:"f04", title:"Список Шиндлера", original:"Schindler's List", year:1993, director:"Стивен Спилберг", cast:["Лиам Нисон","Бен Кингсли","Рэйф Файнс"], countries:["США"], genres:["Драма","История"], duration:195, rating:8.8, votes:480000, tags:["война","холокост","спасение","история","подвиг"], description:"Промышленник спасает больше тысячи человек, составляя список работников своей фабрики." },
  { id:"f05", title:"1+1", original:"Intouchables", year:2011, director:"Оливье Накаш", cast:["Франсуа Клюзе","Омар Си","Анн Ле Ни"], countries:["Франция"], genres:["Комедия","Драма"], duration:112, rating:8.8, votes:900000, tags:["дружба","юмор","доброта","франция","вечер","невероятное"], description:"Аристократ в инвалидном кресле нанимает помощником парня с улицы, и оба меняются до неузнаваемости." },
  { id:"f06", title:"Начало", original:"Inception", year:2010, director:"Кристофер Нолан", cast:["Леонардо ДиКаприо","Джозеф Гордон-Левитт","Эллиот Пейдж"], countries:["США","Великобритания"], genres:["Фантастика","Боевик","Триллер"], duration:148, rating:8.7, votes:880000, tags:["сон","разум","ограбление","головоломка","будущее"], description:"Команда специалистов проникает в чужие сны, чтобы внедрить мысль, а не украсть её." },
  { id:"f07", title:"Интерстеллар", original:"Interstellar", year:2014, director:"Кристофер Нолан", cast:["Мэттью Макконахи","Энн Хэтэуэй","Джессика Честейн"], countries:["США","Великобритания"], genres:["Фантастика","Драма","Приключения"], duration:169, rating:8.6, votes:940000, tags:["космос","время","дочь","отец","наука","будущее","планеты","семья"], description:"Пилот оставляет дочь и уходит через червоточину искать новый дом для человечества." },
  { id:"f08", title:"Тёмный рыцарь", original:"The Dark Knight", year:2008, director:"Кристофер Нолан", cast:["Кристиан Бэйл","Хит Леджер","Аарон Экхарт"], countries:["США","Великобритания"], genres:["Боевик","Триллер","Криминал"], duration:152, rating:8.5, votes:810000, tags:["комикс","герой","злодей","город","хаос"], description:"Готэм сталкивается с преступником, у которого нет ни цели, ни правил, ни страха." },
  { id:"f09", title:"Криминальное чтиво", original:"Pulp Fiction", year:1994, director:"Квентин Тарантино", cast:["Джон Траволта","Сэмюэл Л. Джексон","Ума Турман"], countries:["США"], genres:["Криминал","Драма"], duration:154, rating:8.6, votes:670000, tags:["бандиты","диалоги","культовый","юмор","лос-анджелес"], description:"Несколько историй о бандитах, боксёре и чемоданчике переплетаются в нелинейный узор." },
  { id:"f10", title:"Бойцовский клуб", original:"Fight Club", year:1999, director:"Дэвид Финчер", cast:["Брэд Питт","Эдвард Нортон","Хелена Бонем Картер"], countries:["США","Германия"], genres:["Триллер","Драма"], duration:139, rating:8.6, votes:720000, tags:["бунт","личность","общество","философия","драки"], description:"Скучающий клерк заводит знакомство с продавцом мыла и создаёт подпольный клуб." },
  { id:"f11", title:"Матрица", original:"The Matrix", year:1999, director:"Лана Вачовски", cast:["Киану Ривз","Лоренс Фишбёрн","Кэрри-Энн Мосс"], countries:["США"], genres:["Фантастика","Боевик"], duration:136, rating:8.5, votes:700000, tags:["симуляция","реальность","избранный","киберпанк","роботы","будущее"], description:"Программист узнаёт, что реальность — симуляция, и получает выбор между двумя таблетками." },
  { id:"f12", title:"Властелин колец: Братство кольца", original:"The Fellowship of the Ring", year:2001, director:"Питер Джексон", cast:["Элайджа Вуд","Иэн Маккеллен","Вигго Мортенсен"], countries:["Новая Зеландия","США"], genres:["Фэнтези","Приключения"], duration:178, rating:8.6, votes:690000, tags:["кольцо","средиземье","магия","дружба","поход","эпос"], description:"Хоббит покидает дом, чтобы отнести кольцо туда, где его можно уничтожить." },
  { id:"f13", title:"Властелин колец: Возвращение короля", original:"The Return of the King", year:2003, director:"Питер Джексон", cast:["Элайджа Вуд","Вигго Мортенсен","Иэн Маккеллен"], countries:["Новая Зеландия","США"], genres:["Фэнтези","Приключения"], duration:201, rating:8.6, votes:660000, tags:["кольцо","средиземье","магия","битва","дружба","эпос"], description:"Последняя битва за Средиземье и самый трудный участок пути к Роковой горе." },
  { id:"f14", title:"Гладиатор", original:"Gladiator", year:2000, director:"Ридли Скотт", cast:["Расселл Кроу","Хоакин Феникс","Конни Нильсен"], countries:["США","Великобритания"], genres:["Боевик","Драма"], duration:155, rating:8.6, votes:640000, tags:["рим","месть","арена","честь","бой","история"], description:"Преданный полководец становится рабом-гладиатором и возвращается в Рим за справедливостью." },
  { id:"f15", title:"Титаник", original:"Titanic", year:1997, director:"Джеймс Кэмерон", cast:["Леонардо ДиКаприо","Кейт Уинслет","Билли Зейн"], countries:["США"], genres:["Мелодрама","Драма"], duration:194, rating:8.4, votes:620000, tags:["корабль","катастрофа","любовь","море","слёзы"], description:"История любви на борту лайнера, у которого впереди только одна ночь и один айсберг." },
  { id:"f16", title:"Аватар", original:"Avatar", year:2009, director:"Джеймс Кэмерон", cast:["Сэм Уортингтон","Зои Салдана","Сигурни Уивер"], countries:["США"], genres:["Фантастика","Приключения"], duration:162, rating:8.0, votes:600000, tags:["планета","природа","война","инопланетяне","джунгли","космос"], description:"Морпех в теле инопланетянина выбирает сторону леса, а не корпорации." },
  { id:"f17", title:"Джентльмены", original:"The Gentlemen", year:2019, director:"Гай Ричи", cast:["Мэттью Макконахи","Чарли Ханнэм","Хью Грант"], countries:["Великобритания","США"], genres:["Криминал","Комедия"], duration:113, rating:8.5, votes:730000, tags:["бизнес","англия","юмор","стиль","криминал"], description:"Американец хочет продать свою британскую империю, но покупатели оказываются слишком разговорчивыми." },
  { id:"f18", title:"Большой куш", original:"Snatch", year:2000, director:"Гай Ричи", cast:["Джейсон Стэйтем","Брэд Питт","Бенисио дель Торо"], countries:["Великобритания","США"], genres:["Криминал","Комедия"], duration:104, rating:8.5, votes:560000, tags:["алмаз","бокс","юмор","лондон","криминал"], description:"Алмаз, боксёрский ринг и цыганский табор сходятся в одной очень быстрой истории." },
  { id:"f19", title:"Отступники", original:"The Departed", year:2006, director:"Мартин Скорсезе", cast:["Леонардо ДиКаприо","Мэтт Дэймон","Джек Николсон"], countries:["США"], genres:["Триллер","Криминал"], duration:151, rating:8.5, votes:580000, tags:["полиция","мафия","предательство","напряжение","бостон"], description:"Полицейский под прикрытием и крот мафии ищут друг друга, не зная лиц." },
  { id:"f20", title:"Остров проклятых", original:"Shutter Island", year:2010, director:"Мартин Скорсезе", cast:["Леонардо ДиКаприо","Марк Руффало","Бен Кингсли"], countries:["США"], genres:["Триллер","Детектив"], duration:138, rating:8.5, votes:700000, tags:["клиника","остров","тайна","безумие","финал","детектив"], description:"Маршал расследует исчезновение пациентки клиники на острове, откуда не уходят." },
  { id:"f21", title:"Волк с Уолл-стрит", original:"The Wolf of Wall Street", year:2013, director:"Мартин Скорсезе", cast:["Леонардо ДиКаприо","Джона Хилл","Марго Робби"], countries:["США"], genres:["Драма","Криминал","Комедия"], duration:180, rating:8.0, votes:690000, tags:["деньги","биржа","жадность","вечеринки","бизнес"], description:"Брокер строит империю на чужой доверчивости и не умеет вовремя остановиться." },
  { id:"f22", title:"Паразиты", original:"Parasite", year:2019, director:"Пон Джун-хо", cast:["Сон Кан-хо","Ли Сон-гюн","Чо Ё-джон"], countries:["Южная Корея"], genres:["Триллер","Драма","Комедия"], duration:131, rating:8.0, votes:640000, tags:["семья","богатство","бедность","подвал","корея","неравенство"], description:"Бедная семья по одному устраивается в богатый дом, пока в подвале не открывается дверь." },
  { id:"f23", title:"Джокер", original:"Joker", year:2019, director:"Тодд Филлипс", cast:["Хоакин Феникс","Роберт Де Ниро","Зази Битц"], countries:["США"], genres:["Драма","Триллер","Криминал"], duration:122, rating:8.0, votes:660000, tags:["одиночество","безумие","город","комикс","злодей"], description:"Неудачливый комик теряет последнюю опору и находит новую, очень страшную роль." },
  { id:"f24", title:"Дюна", original:"Dune", year:2021, director:"Дени Вильнёв", cast:["Тимоти Шаламе","Ребекка Фергюсон","Оскар Айзек"], countries:["США","Канада"], genres:["Фантастика","Приключения"], duration:155, rating:7.7, votes:520000, tags:["пустыня","планета","пророчество","песок","космос","будущее"], description:"Наследник дома Атрейдесов прибывает на пустынную планету, где добывают самое ценное вещество." },
  { id:"f25", title:"Дюна: Часть вторая", original:"Dune: Part Two", year:2024, director:"Дени Вильнёв", cast:["Тимоти Шаламе","Зендея","Ребекка Фергюсон"], countries:["США","Канада"], genres:["Фантастика","Приключения"], duration:166, rating:8.2, votes:430000, tags:["пустыня","планета","пророчество","война","космос","песок"], description:"Пол объединяется с фременами и превращается в того, кого сам боялся стать." },
  { id:"f26", title:"Бегущий по лезвию 2049", original:"Blade Runner 2049", year:2017, director:"Дени Вильнёв", cast:["Райан Гослинг","Харрисон Форд","Ана де Армас"], countries:["США","Канада"], genres:["Фантастика","Триллер"], duration:164, rating:7.8, votes:450000, tags:["репликанты","будущее","дождь","неон","личность","роботы"], description:"Репликант-полицейский находит тайну, способную сломать хрупкий порядок мира." },
  { id:"f27", title:"Прибытие", original:"Arrival", year:2016, director:"Дени Вильнёв", cast:["Эми Адамс","Джереми Реннер","Форест Уитакер"], countries:["США","Канада"], genres:["Фантастика","Драма"], duration:116, rating:7.8, votes:470000, tags:["пришельцы","язык","время","контакт","космос","наука"], description:"Лингвист учит язык пришельцев и вместе с ним меняет собственное восприятие времени." },
  { id:"f28", title:"Оппенгеймер", original:"Oppenheimer", year:2023, director:"Кристофер Нолан", cast:["Киллиан Мёрфи","Эмили Блант","Роберт Дауни-младший"], countries:["США","Великобритания"], genres:["Драма","История"], duration:180, rating:8.1, votes:520000, tags:["наука","бомба","война","ответственность","биография","история"], description:"Физик создаёт то, что нельзя развидеть, и потом всю жизнь отвечает за это." },
  { id:"f29", title:"Всё везде и сразу", original:"Everything Everywhere All at Once", year:2022, director:"Дэниел Кван", cast:["Мишель Йео","Ке Хюи Куан","Джейми Ли Кёртис"], countries:["США"], genres:["Фантастика","Комедия","Боевик"], duration:139, rating:7.5, votes:380000, tags:["мультивселенная","семья","дочь","хаос","юмор"], description:"Владелица прачечной спасает мультивселенную, разбираясь с налогами и дочерью." },
  { id:"f30", title:"Ла-Ла Ленд", original:"La La Land", year:2016, director:"Дамьен Шазелл", cast:["Райан Гослинг","Эмма Стоун","Джон Ледженд"], countries:["США"], genres:["Мюзикл","Мелодрама","Драма"], duration:128, rating:7.9, votes:480000, tags:["музыка","джаз","любовь","мечта","лос-анджелес","танцы"], description:"Джазовый пианист и начинающая актриса любят друг друга и свои мечты примерно одинаково." },
  { id:"f31", title:"Одержимость", original:"Whiplash", year:2014, director:"Дамьен Шазелл", cast:["Майлз Теллер","Дж. К. Симмонс","Пол Райзер"], countries:["США"], genres:["Драма","Музыка"], duration:106, rating:8.3, votes:520000, tags:["музыка","барабаны","наставник","давление","джаз"], description:"Барабанщик и дирижёр выясняют, где заканчивается требовательность и начинается жестокость." },
  { id:"f32", title:"Отель «Гранд Будапешт»", original:"The Grand Budapest Hotel", year:2014, director:"Уэс Андерсон", cast:["Рэйф Файнс","Тони Револори","Эдриен Броуди"], countries:["США","Германия"], genres:["Комедия","Приключения"], duration:99, rating:7.9, votes:430000, tags:["отель","кража","стиль","юмор","приключение","европа"], description:"Консьерж легендарного отеля и его коридорный попадают в историю о краже картины." },
  { id:"f33", title:"Королевство полной луны", original:"Moonrise Kingdom", year:2012, director:"Уэс Андерсон", cast:["Брюс Уиллис","Эдвард Нортон","Джаред Гилман"], countries:["США"], genres:["Комедия","Мелодрама"], duration:94, rating:7.7, votes:280000, tags:["подростки","побег","лето","любовь","остров","скауты"], description:"Двое подростков сбегают в бухту, а весь остров отправляется их искать." },
  { id:"f34", title:"Унесённые призраками", original:"Spirited Away", year:2001, director:"Хаяо Миядзаки", cast:["Руми Хиираги","Мию Ирино","Мару Натоки"], countries:["Япония"], genres:["Аниме","Фэнтези","Приключения"], duration:125, rating:8.5, votes:610000, tags:["духи","девочка","магия","япония","семья","взросление"], description:"Девочка попадает в мир духов и устраивается работать в купальни, чтобы вернуть родителей." },
  { id:"f35", title:"Ходячий замок", original:"Howl's Moving Castle", year:2004, director:"Хаяо Миядзаки", cast:["Тиэко Байсё","Такуя Кимура","Акихиро Мива"], countries:["Япония"], genres:["Аниме","Фэнтези"], duration:119, rating:8.3, votes:520000, tags:["магия","проклятие","замок","любовь","война","япония"], description:"Проклятие превращает девушку в старушку, и она уходит жить в шагающий замок волшебника." },
  { id:"f36", title:"Мой сосед Тоторо", original:"My Neighbor Totoro", year:1988, director:"Хаяо Миядзаки", cast:["Норико Хидака","Тика Сакамото","Сигэсато Итои"], countries:["Япония"], genres:["Аниме","Фэнтези","Семейный"], duration:86, rating:8.2, votes:430000, tags:["лес","дети","лето","доброта","духи","семья","деревня"], description:"Две сестры переезжают в деревню и знакомятся с хранителем леса." },
  { id:"f37", title:"Твоё имя", original:"Your Name", year:2016, director:"Макото Синкай", cast:["Рюноскэ Камики","Монэ Камисираси","Рё Нарита"], countries:["Япония"], genres:["Аниме","Мелодрама","Фэнтези"], duration:106, rating:8.3, votes:480000, tags:["любовь","комета","судьба","япония","подростки","время"], description:"Парень из Токио и девушка из провинции просыпаются в телах друг друга." },
  { id:"f38", title:"Человек-паук: Через вселенные", original:"Into the Spider-Verse", year:2018, director:"Боб Персичетти", cast:["Шамеик Мур","Джейк Джонсон","Хейли Стайнфелд"], countries:["США"], genres:["Мультфильм","Боевик","Приключения"], duration:117, rating:8.1, votes:520000, tags:["комикс","мультивселенная","подросток","герой","семья"], description:"Подросток получает укус паука и встречает пять других Человеков-пауков из иных миров." },
  { id:"f39", title:"Тайна Коко", original:"Coco", year:2017, director:"Ли Анкрич", cast:["Энтони Гонсалес","Гаэль Гарсиа Берналь","Бенджамин Брэтт"], countries:["США"], genres:["Мультфильм","Семейный","Музыка"], duration:105, rating:8.6, votes:640000, tags:["семья","память","музыка","мексика","смерть","мечта"], description:"Мальчик уходит в Страну мёртвых, чтобы найти своего музыканта и вернуть семейную память." },
  { id:"f40", title:"Головоломка", original:"Inside Out", year:2015, director:"Пит Доктер", cast:["Эми Полер","Филлис Смит","Билл Хейдер"], countries:["США"], genres:["Мультфильм","Семейный","Комедия"], duration:95, rating:8.1, votes:490000, tags:["эмоции","дети","психология","семья","переезд","грусть"], description:"Пять эмоций в голове девочки пытаются справиться с переездом в новый город." },
  { id:"f41", title:"ВАЛЛ·И", original:"WALL-E", year:2008, director:"Эндрю Стэнтон", cast:["Бен Бертт","Элисса Найт","Джефф Гарлин"], countries:["США"], genres:["Мультфильм","Фантастика","Семейный"], duration:98, rating:8.3, votes:520000, tags:["робот","космос","экология","любовь","будущее","одиночество"], description:"Робот-уборщик семьсот лет чистит пустую Землю и однажды встречает летающий зонд." },
  { id:"f42", title:"Достучаться до небес", original:"Knockin' on Heaven's Door", year:1997, director:"Томас Ян", cast:["Тиль Швайгер","Ян Йозеф Лиферс","Тьерри ван Вервеке"], countries:["Германия"], genres:["Драма","Комедия"], duration:87, rating:8.6, votes:480000, tags:["море","дружба","болезнь","дорога","мечта","юмор"], description:"Двое неизлечимо больных угоняют машину с деньгами и едут к морю, которого никогда не видели." },
  { id:"f43", title:"Жизнь прекрасна", original:"Life Is Beautiful", year:1997, director:"Роберто Бениньи", cast:["Роберто Бениньи","Николетта Браски","Джорджо Кантарини"], countries:["Италия"], genres:["Драма","Комедия","Мелодрама"], duration:116, rating:8.2, votes:390000, tags:["война","отец","сын","игра","надежда","семья"], description:"Отец превращает лагерь в игру, чтобы сын не узнал правду." },
  { id:"f44", title:"Амели", original:"Amelie", year:2001, director:"Жан-Пьер Жёне", cast:["Одри Тоту","Матьё Кассовиц","Рюфюс"], countries:["Франция","Германия"], genres:["Мелодрама","Комедия"], duration:122, rating:8.0, votes:450000, tags:["париж","доброта","одиночество","любовь","чудачество","франция"], description:"Официантка с Монмартра тайно устраивает счастье окружающих и решается на своё." },
  { id:"f45", title:"Пианист", original:"The Pianist", year:2002, director:"Роман Полански", cast:["Эдриен Броуди","Томас Кречман","Фрэнк Финлей"]
     /* ============================================================
   Диванный зал — поиск встроен в страницу.
   Одно поле, одна выдача. Слова ищутся по названию, людям,
   жанру, году, описанию и смысловым словам фильма (tags).
   Массив — единственный источник истины.
   ============================================================ */

const API_URL = "https://api.tvmaze.com/search/shows?q=";
const SEARCH_DELAY = 120;
const SUGGEST_LIMIT = 6;
const CHART_LIMIT = 8;
const HUE_COUNT = 8;
const TOAST_MS = 6000;
const DRAWER_MS = 280;
const ROULETTE_MS = 1250;
const ROULETTE_TICK = 70;
const TYPO_MIN = 4;
const TYPO_LONG = 7;
const YEAR_MIN = 1950;
const YEAR_MAX = 2026;
const DURATION_MAX = 240;
const FALLBACK_COUNT = 9;
const ALL = "Все";
const SEED_IDS = ["f07", "f39", "f17"];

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
const GENRE_HUES = {
  "Драма":["#9d6bff","#35d6ff"], "Комедия":["#ffb02e","#ff3d68"],
  "Фантастика":["#35d6ff","#9d6bff"], "Боевик":["#ff3d68","#ffb02e"],
  "Триллер":["#ff8a3d","#ff3d68"], "Криминал":["#ff3d68","#9d6bff"],
  "Фэнтези":["#9d6bff","#c6f24e"], "Мелодрама":["#ff3d68","#ffd166"],
  "Аниме":["#35d6ff","#c6f24e"], "Анимация":["#35d6ff","#c6f24e"],
  "Мультфильм":["#c6f24e","#35d6ff"], "Семейный":["#ffd166","#34d399"],
  "Приключения":["#ff8a3d","#35d6ff"], "Детектив":["#58a6ff","#9d6bff"],
  "История":["#ffb02e","#58a6ff"], "Документальный":["#34d399","#35d6ff"],
  "Музыка":["#c6f24e","#ff3d68"], "Мюзикл":["#ffd166","#9d6bff"],
  "Спорт":["#34d399","#ffb02e"], "Военный":["#ff8a3d","#58a6ff"],
  "Сверхъестественное":["#9d6bff","#ff3d68"], "Сериал":["#58a6ff","#35d6ff"]
};
const VIEWS = {
  family: { genres:["Семейный","Мультфильм","Комедия"], minRating:7.5, maxDuration:120, country:ALL, sort:"rating" },
  short:  { genres:[], minRating:7.5, maxDuration:100, country:ALL, sort:"duration" },
  ussr:   { genres:[], minRating:0, maxDuration:DURATION_MAX, country:"СССР", sort:"rating" },
  top:    { genres:[], minRating:8.4, maxDuration:DURATION_MAX, country:ALL, sort:"rating" }
};
/* Русские буквы → латиница: нужна только для запроса к TVMaze */
const TRANSLIT = {
  "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ж":"zh","з":"z","и":"i","й":"y",
  "к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u",
  "ф":"f","х":"h","ц":"ts","ч":"ch","ш":"sh","щ":"sch","ъ":"","ы":"y","ь":"","э":"e",
  "ю":"yu","я":"ya"
};

/* Состояние */
let query = "";
let tokens = [];
let matches = [];
let visible = [];
let matchMode = "all";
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
let soundOn = false;
let audioCtx = null;
let lastMs = 0;
let lastLatin = "";

const INDEX = [];

/* Элементы */
const form = document.querySelector("#search-form");
const input = document.querySelector("#q");
const qError = document.querySelector("#q-error");
const suggest = document.querySelector("#suggest");
const searchBtn = document.querySelector("#search-btn");
const searchCount = document.querySelector("#search-count");
const quickChips = document.querySelector("#quick-chips");
const heroFound = document.querySelector("#hero-found");
const heroTotal = document.querySelector("#hero-total");
const heroTime = document.querySelector("#hero-time");
const matchBadge = document.querySelector("#match-badge");
const resultsCount = document.querySelector("#results-count");
const resultsStatus = document.querySelector("#results-status");
const enrichBtn = document.querySelector("#enrich-btn");
const onlineStrip = document.querySelector("#online-strip");
const stripText = document.querySelector("#strip-text");
const stripExamples = document.querySelector("#strip-examples");
const stripRetry = document.querySelector("#strip-retry");
const stripClose = document.querySelector("#strip-close");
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

/* ---------- Текст ---------- */

function escapeText(value) {
  return String(value)
    .split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;")
    .split('"').join("&quot;").split("'").join("&#39;");
}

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
  for (const part of parts) { if (part !== "") { words.push(part); } }
  return words;
}

function translit(value) {
  const text = String(value).toLowerCase();
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const symbol = text[i];
    if (typeof TRANSLIT[symbol] === "string") { out = out + TRANSLIT[symbol]; }
    else { out = out + symbol; }
  }
  return out.trim();
}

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
  if (rest === 0) { return
