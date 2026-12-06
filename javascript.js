/* Диванный зал. Поиск всегда показывает каталог мгновенно,
   а база ПоискКино только дополняет выдачу и никогда её не блокирует. */

const CATALOG = [
  { id:258687, name:"Интерстеллар", alternativeName:"Interstellar", year:2014, movieLength:169, rating:{kp:8.685,imdb:8.7},
    genres:[{name:"фантастика"},{name:"драма"},{name:"приключения"}], countries:[{name:"США"},{name:"Великобритания"},{name:"Канада"}],
    persons:[{name:"Кристофер Нолан",enProfession:"director"},{name:"Мэттью Макконахи",enProfession:"actor"},{name:"Энн Хэтэуэй",enProfession:"actor"},{name:"Джессика Честейн",enProfession:"actor"}],
    description:"Земля умирает от пыльных бурь. Бывший пилот Купер уходит через туннель у Сатурна искать планету, где смогут жить его дети." },
  { id:447301, name:"Начало", alternativeName:"Inception", year:2010, movieLength:148, rating:{kp:8.672,imdb:8.8},
    genres:[{name:"фантастика"},{name:"боевик"},{name:"триллер"}], countries:[{name:"США"},{name:"Великобритания"}],
    persons:[{name:"Кристофер Нолан",enProfession:"director"},{name:"Леонардо ДиКаприо",enProfession:"actor"},{name:"Джозеф Гордон-Левитт",enProfession:"actor"}],
    description:"Кобб крадёт секреты из подсознания. Новое задание требует обратного: посадить идею в голову наследника корпорации." },
  { id:718811, name:"Прибытие", alternativeName:"Arrival", year:2016, movieLength:116, rating:{kp:7.646,imdb:7.9},
    genres:[{name:"фантастика"},{name:"драма"},{name:"детектив"}], countries:[{name:"США"},{name:"Канада"}],
    persons:[{name:"Дени Вильнёв",enProfession:"director"},{name:"Эми Адамс",enProfession:"actor"},{name:"Джереми Реннер",enProfession:"actor"}],
    description:"Лингвист Луиза Бэнкс учит язык гостей, пока военные не начали стрелять. Язык меняет и то, как она видит свою жизнь." },
  { id:841700, name:"Марсианин", alternativeName:"The Martian", year:2015, movieLength:144, rating:{kp:7.774,imdb:8.0},
    genres:[{name:"фантастика"},{name:"приключения"},{name:"драма"}], countries:[{name:"США"},{name:"Великобритания"}],
    persons:[{name:"Ридли Скотт",enProfession:"director"},{name:"Мэтт Дэймон",enProfession:"actor"},{name:"Джессика Честейн",enProfession:"actor"}],
    description:"Экипаж считает Марка Уотни погибшим. Он выжил и превращает Марс в огород, чтобы дождаться спасателей." },
  { id:468466, name:"Гравитация", alternativeName:"Gravity", year:2013, movieLength:91, rating:{kp:7.446,imdb:7.7},
    genres:[{name:"фантастика"},{name:"триллер"},{name:"драма"}], countries:[{name:"Великобритания"},{name:"США"}],
    persons:[{name:"Альфонсо Куарон",enProfession:"director"},{name:"Сандра Буллок",enProfession:"actor"},{name:"Джордж Клуни",enProfession:"actor"}],
    description:"Облако обломков сносит всё на орбите. Двое выживших идут к станции, у которой кончается кислород." },
  { id:380, name:"2001 год: Космическая одиссея", alternativeName:"2001: A Space Odyssey", year:1968, movieLength:149, rating:{kp:7.887,imdb:8.3},
    genres:[{name:"фантастика"},{name:"приключения"},{name:"детектив"}], countries:[{name:"Великобритания"},{name:"США"}],
    persons:[{name:"Стэнли Кубрик",enProfession:"director"},{name:"Кир Дулли",enProfession:"actor"},{name:"Гэри Локвуд",enProfession:"actor"}],
    description:"Чёрный монолит ведёт человечество от кости к звёздам. На борту «Дискавери» HAL 9000 считает экипаж помехой." },
  { id:1950, name:"Контакт", alternativeName:"Contact", year:1997, movieLength:150, rating:{kp:7.92,imdb:7.5},
    genres:[{name:"фантастика"},{name:"драма"},{name:"детектив"}], countries:[{name:"США"}],
    persons:[{name:"Роберт Земекис",enProfession:"director"},{name:"Джоди Фостер",enProfession:"actor"},{name:"Мэттью Макконахи",enProfession:"actor"}],
    description:"Элли Эрроуэй ловит сигнал с Веги и находит в нём чертёж машины, о назначении которой никто не может договориться." },
  { id:467099, name:"Прометей", alternativeName:"Prometheus", year:2012, movieLength:124, rating:{kp:7.022,imdb:7.0},
    genres:[{name:"фантастика"},{name:"ужасы"},{name:"приключения"}], countries:[{name:"США"},{name:"Великобритания"}],
    persons:[{name:"Ридли Скотт",enProfession:"director"},{name:"Нуми Рапас",enProfession:"actor"},{name:"Майкл Фассбендер",enProfession:"actor"}],
    description:"Экспедиция летит за ответом о происхождении людей и находит в чужих ангарах очень живые образцы." },
  { id:406671, name:"Луна 2112", alternativeName:"Moon", year:2009, movieLength:97, rating:{kp:7.558,imdb:7.8},
    genres:[{name:"фантастика"},{name:"драма"},{name:"детектив"}], countries:[{name:"Великобритания"}],
    persons:[{name:"Дункан Джонс",enProfession:"director"},{name:"Сэм Рокуэлл",enProfession:"actor"},{name:"Кевин Спейси",enProfession:"actor"}],
    description:"Сэм Белл три года работает на Луне один. После аварии он находит в шлюзе человека с собственным лицом." },
  { id:102245, name:"Пекло", alternativeName:"Sunshine", year:2007, movieLength:107, rating:{kp:7.264,imdb:7.2},
    genres:[{name:"фантастика"},{name:"триллер"},{name:"приключения"}], countries:[{name:"Великобритания"},{name:"США"}],
    persons:[{name:"Дэнни Бойл",enProfession:"director"},{name:"Киллиан Мёрфи",enProfession:"actor"},{name:"Крис Эванс",enProfession:"actor"}],
    description:"Солнце гаснет. Миссия несёт к нему бомбу и ловит сигнал корабля, который считался потерянным." },
  { id:2941, name:"Армагеддон", alternativeName:"Armageddon", year:1998, movieLength:151, rating:{kp:7.78,imdb:6.7},
    genres:[{name:"фантастика"},{name:"боевик"},{name:"приключения"}], countries:[{name:"США"}],
    persons:[{name:"Майкл Бэй",enProfession:"director"},{name:"Брюс Уиллис",enProfession:"actor"},{name:"Бен Аффлек",enProfession:"actor"}],
    description:"Астероид идёт на Землю. Бурильщиков отправляют в космос пробурить шахту под ядерный заряд." },
  { id:"loc-01", name:"Побег из Шоушенка", alternativeName:"The Shawshank Redemption", year:1994, movieLength:142, rating:{kp:9.1,imdb:9.3},
    genres:[{name:"драма"}], countries:[{name:"США"}],
    persons:[{name:"Фрэнк Дарабонт",enProfession:"director"},{name:"Тим Роббинс",enProfession:"actor"},{name:"Морган Фримен",enProfession:"actor"}],
    description:"Энди Дюфрейн получает пожизненный срок за то, чего не делал, и двадцать лет готовит невозможное." },
  { id:"loc-02", name:"Зелёная миля", alternativeName:"The Green Mile", year:1999, movieLength:189, rating:{kp:9.1,imdb:8.6},
    genres:[{name:"драма"},{name:"фэнтези"},{name:"криминал"}], countries:[{name:"США"}],
    persons:[{name:"Фрэнк Дарабонт",enProfession:"director"},{name:"Том Хэнкс",enProfession:"actor"},{name:"Майкл Кларк Дункан",enProfession:"actor"}],
    description:"В блок смертников привозят тихого Джона Коффи, который умеет забирать чужую боль руками." },
  { id:"loc-03", name:"Форрест Гамп", alternativeName:"Forrest Gump", year:1994, movieLength:142, rating:{kp:8.9,imdb:8.8},
    genres:[{name:"драма"},{name:"мелодрама"},{name:"комедия"}], countries:[{name:"США"}],
    persons:[{name:"Роберт Земекис",enProfession:"director"},{name:"Том Хэнкс",enProfession:"actor"},{name:"Робин Райт",enProfession:"actor"}],
    description:"Форрест просто бежит, ловит креветок и любит Дженни, а вокруг сменяются войны и президенты." },
  { id:"loc-04", name:"Список Шиндлера", alternativeName:"Schindler's List", year:1993, movieLength:195, rating:{kp:8.8,imdb:9.0},
    genres:[{name:"драма"},{name:"история"},{name:"военный"}], countries:[{name:"США"}],
    persons:[{name:"Стивен Спилберг",enProfession:"director"},{name:"Лиам Нисон",enProfession:"actor"},{name:"Бен Кингсли",enProfession:"actor"}],
    description:"Фабрика становится убежищем, а список её работников — единственным шансом выжить." },
  { id:"loc-05", name:"1+1", alternativeName:"Intouchables", year:2011, movieLength:112, rating:{kp:8.8,imdb:8.5},
    genres:[{name:"комедия"},{name:"драма"}], countries:[{name:"Франция"}],
    persons:[{name:"Оливье Накаш",enProfession:"director"},{name:"Франсуа Клюзе",enProfession:"actor"},{name:"Омар Си",enProfession:"actor"}],
    description:"Филиппу нужен тот, кто не будет его жалеть. Дрисс не умеет жалеть вообще." },
  { id:"loc-06", name:"Тёмный рыцарь", alternativeName:"The Dark Knight", year:2008, movieLength:152, rating:{kp:8.5,imdb:9.0},
    genres:[{name:"боевик"},{name:"триллер"},{name:"криминал"}], countries:[{name:"США"},{name:"Великобритания"}],
    persons:[{name:"Кристофер Нолан",enProfession:"director"},{name:"Кристиан Бэйл",enProfession:"actor"},{name:"Хит Леджер",enProfession:"actor"}],
    description:"Джокеру не нужны деньги. Ему нужно доказать, что любой человек ломается." },
  { id:"loc-07", name:"Криминальное чтиво", alternativeName:"Pulp Fiction", year:1994, movieLength:154, rating:{kp:8.6,imdb:8.9},
    genres:[{name:"криминал"},{name:"драма"}], countries:[{name:"США"}],
    persons:[{name:"Квентин Тарантино",enProfession:"director"},{name:"Джон Траволта",enProfession:"actor"},{name:"Сэмюэл Л. Джексон",enProfession:"actor"},{name:"Ума Турман",enProfession:"actor"}],
    description:"Наёмники, боксёр и чемоданчик — один вечер, рассказанный не по порядку." },
  { id:"loc-08", name:"Бойцовский клуб", alternativeName:"Fight Club", year:1999, movieLength:139, rating:{kp:8.6,imdb:8.8},
    genres:[{name:"триллер"},{name:"драма"}], countries:[{name:"США"},{name:"Германия"}],
    persons:[{name:"Дэвид Финчер",enProfession:"director"},{name:"Брэд Питт",enProfession:"actor"},{name:"Эдвард Нортон",enProfession:"actor"}],
    description:"Знакомство с продавцом мыла превращает жизнь клерка в подпольный клуб, а клуб — в нечто большее." },
  { id:"loc-09", name:"Матрица", alternativeName:"The Matrix", year:1999, movieLength:136, rating:{kp:8.5,imdb:8.7},
    genres:[{name:"фантастика"},{name:"боевик"}], countries:[{name:"США"}],
    persons:[{name:"Лана Вачовски",enProfession:"director"},{name:"Киану Ривз",enProfession:"actor"},{name:"Лоренс Фишбёрн",enProfession:"actor"}],
    description:"Нео получает выбор между двумя таблетками и узнаёт, что людей выращивают как батарейки." },
  { id:"loc-10", name:"Властелин колец: Братство кольца", alternativeName:"The Fellowship of the Ring", year:2001, movieLength:178, rating:{kp:8.6,imdb:8.9},
    genres:[{name:"фэнтези"},{name:"приключения"},{name:"драма"}], countries:[{name:"Новая Зеландия"},{name:"США"}],
    persons:[{name:"Питер Джексон",enProfession:"director"},{name:"Элайджа Вуд",enProfession:"actor"},{name:"Иэн Маккеллен",enProfession:"actor"},{name:"Вигго Мортенсен",enProfession:"actor"}],
    description:"Фродо уходит из дома, чтобы отнести кольцо туда, где его можно уничтожить." },
  { id:"loc-11", name:"Властелин колец: Возвращение короля", alternativeName:"The Return of the King", year:2003, movieLength:201, rating:{kp:8.6,imdb:9.0},
    genres:[{name:"фэнтези"},{name:"приключения"},{name:"драма"}], countries:[{name:"Новая Зеландия"},{name:"США"}],
    persons:[{name:"Питер Джексон",enProfession:"director"},{name:"Элайджа Вуд",enProfession:"actor"},{name:"Вигго Мортенсен",enProfession:"actor"}],
    description:"Гондор держит осаду, а Фродо с Сэмом идут по пеплу Мордора. Кольцо тяжелеет с каждым шагом." },
  { id:"loc-12", name:"Гладиатор", alternativeName:"Gladiator", year:2000, movieLength:155, rating:{kp:8.6,imdb:8.5},
    genres:[{name:"боевик"},{name:"драма"},{name:"история"}], countries:[{name:"США"},{name:"Великобритания"}],
    persons:[{name:"Ридли Скотт",enProfession:"director"},{name:"Расселл Кроу",enProfession:"actor"},{name:"Хоакин Феникс",enProfession:"actor"}],
    description:"Полководец теряет семью и попадает на арену, где толпа любит сильнее, чем сенат." },
  { id:"loc-13", name:"Титаник", alternativeName:"Titanic", year:1997, movieLength:194, rating:{kp:8.4,imdb:7.9},
    genres:[{name:"мелодрама"},{name:"драма"}], countries:[{name:"США"}],
    persons:[{name:"Джеймс Кэмерон",enProfession:"director"},{name:"Леонардо ДиКаприо",enProfession:"actor"},{name:"Кейт Уинслет",enProfession:"actor"}],
    description:"Четыре дня на лайнере, которые Роза помнит восемьдесят лет." },
  { id:"loc-14", name:"Аватар", alternativeName:"Avatar", year:2009, movieLength:162, rating:{kp:8.0,imdb:7.9},
    genres:[{name:"фантастика"},{name:"приключения"},{name:"боевик"}], countries:[{name:"США"}],
    persons:[{name:"Джеймс Кэмерон",enProfession:"director"},{name:"Сэм Уортингтон",enProfession:"actor"},{name:"Зои Салдана",enProfession:"actor"}],
    description:"Морпех в теле инопланетянина всё меньше хочет возвращаться к своим." },
  { id:"loc-15", name:"Джентльмены", alternativeName:"The Gentlemen", year:2019, movieLength:113, rating:{kp:8.5,imdb:7.8},
    genres:[{name:"криминал"},{name:"комедия"},{name:"боевик"}], countries:[{name:"Великобритания"},{name:"США"}],
    persons:[{name:"Гай Ричи",enProfession:"director"},{name:"Мэттью Макконахи",enProfession:"actor"},{name:"Чарли Ханнэм",enProfession:"actor"},{name:"Хью Грант",enProfession:"actor"}],
    description:"Микки Пирсон продаёт империю, и каждый покупатель считает себя умнее продавца." },
  { id:"loc-16", name:"Большой куш", alternativeName:"Snatch", year:2000, movieLength:104, rating:{kp:8.5,imdb:8.2},
    genres:[{name:"криминал"},{name:"комедия"}], countries:[{name:"Великобритания"},{name:"США"}],
    persons:[{name:"Гай Ричи",enProfession:"director"},{name:"Джейсон Стэйтем",enProfession:"actor"},{name:"Брэд Питт",enProfession:"actor"}],
    description:"Алмаз, ринг и цыганский табор сходятся в одной очень быстрой истории." },
  { id:"loc-17", name:"Отступники", alternativeName:"The Departed", year:2006, movieLength:151, rating:{kp:8.5,imdb:8.5},
    genres:[{name:"триллер"},{name:"криминал"},{name:"драма"}], countries:[{name:"США"}],
    persons:[{name:"Мартин Скорсезе",enProfession:"director"},{name:"Леонардо ДиКаприо",enProfession:"actor"},{name:"Мэтт Дэймон",enProfession:"actor"},{name:"Джек Николсон",enProfession:"actor"}],
    description:"Крот в полиции и полицейский в банде ищут друг друга, не зная лиц." },
  { id:"loc-18", name:"Остров проклятых", alternativeName:"Shutter Island", year:2010, movieLength:138, rating:{kp:8.5,imdb:8.2},
    genres:[{name:"триллер"},{name:"детектив"},{name:"драма"}], countries:[{name:"США"}],
    persons:[{name:"Мартин Скорсезе",enProfession:"director"},{name:"Леонардо ДиКаприо",enProfession:"actor"},{name:"Марк Руффало",enProfession:"actor"}],
    description:"Шторм отрезал остров, персонал врёт, а мигрени маршала становятся всё сильнее." },
  { id:"loc-19", name:"Волк с Уолл-стрит", alternativeName:"The Wolf of Wall Street", year:2013, movieLength:180, rating:{kp:8.0,imdb:8.2},
    genres:[{name:"драма"},{name:"криминал"},{name:"комедия"}], countries:[{name:"США"}],
    persons:[{name:"Мартин Скорсезе",enProfession:"director"},{name:"Леонардо ДиКаприо",enProfession:"actor"},{name:"Джона Хилл",enProfession:"actor"}],
    description:"Брокер строит империю на чужой доверчивости и не умеет остановиться." },
  { id:"loc-20", name:"Паразиты", alternativeName:"Parasite", year:2019, movieLength:131, rating:{kp:8.0,imdb:8.5},
    genres:[{name:"триллер"},{name:"драма"},{name:"комедия"}], countries:[{name:"Южная Корея"}],
    persons:[{name:"Пон Джун-хо",enProfession:"director"},{name:"Сон Кан-хо",enProfession:"actor"},{name:"Ли Сон-гюн",enProfession:"actor"}],
    description:"Бедная семья устраивается в богатый дом. Схема работает, пока в подвале не открывается дверь." },
  { id:"loc-21", name:"Джокер", alternativeName:"Joker", year:2019, movieLength:122, rating:{kp:8.0,imdb:8.4},
    genres:[{name:"драма"},{name:"триллер"},{name:"криминал"}], countries:[{name:"США"}],
    persons:[{name:"Тодд Филлипс",enProfession:"director"},{name:"Хоакин Феникс",enProfession:"actor"},{name:"Роберт Де Ниро",enProfession:"actor"}],
    description:"Город отбирает у Артура лекарства, работу и веру в то, что его вообще замечают." },
  { id:"loc-22", name:"Дюна", alternativeName:"Dune", year:2021, movieLength:155, rating:{kp:7.7,imdb:8.0},
    genres:[{name:"фантастика"},{name:"приключения"},{name:"драма"}], countries:[{name:"США"},{name:"Канада"}],
    persons:[{name:"Дени Вильнёв",enProfession:"director"},{name:"Тимоти Шаламе",enProfession:"actor"},{name:"Ребекка Фергюсон",enProfession:"actor"}],
    description:"Дом Атрейдесов получает Арракис в управление и почти сразу понимает, что это ловушка." },
  { id:"loc-23", name:"Дюна: Часть вторая", alternativeName:"Dune: Part Two", year:2024, movieLength:166, rating:{kp:8.2,imdb:8.5},
    genres:[{name:"фантастика"},{name:"приключения"},{name:"драма"}], countries:[{name:"США"},{name:"Канада"}],
    persons:[{name:"Дени Вильнёв",enProfession:"director"},{name:"Тимоти Шаламе",enProfession:"actor"},{name:"Зендея",enProfession:"actor"}],
    description:"Пол принимает роль мессии и становится тем, кем сам боялся стать." },
  { id:"loc-24", name:"Бегущий по лезвию 2049", alternativeName:"Blade Runner 2049", year:2017, movieLength:164, rating:{kp:7.8,imdb:8.0},
    genres:[{name:"фантастика"},{name:"триллер"},{name:"драма"}], countries:[{name:"США"},{name:"Канада"}],
    persons:[{name:"Дени Вильнёв",enProfession:"director"},{name:"Райан Гослинг",enProfession:"actor"},{name:"Харрисон Форд",enProfession:"actor"}],
    description:"Репликант-полицейский находит тайну, способную сломать хрупкий порядок мира." },
  { id:"loc-25", name:"Оппенгеймер", alternativeName:"Oppenheimer", year:2023, movieLength:180, rating:{kp:8.1,imdb:8.3},
    genres:[{name:"драма"},{name:"история"},{name:"биография"}], countries:[{name:"США"},{name:"Великобритания"}],
    persons:[{name:"Кристофер Нолан",enProfession:"director"},{name:"Киллиан Мёрфи",enProfession:"actor"},{name:"Эмили Блант",enProfession:"actor"},{name:"Роберт Дауни-младший",enProfession:"actor"}],
    description:"Лос-Аламос строит бомбу за три года. Потом начинаются слушания о том, что он думал вслух." },
  { id:"loc-26", name:"Всё везде и сразу", alternativeName:"Everything Everywhere All at Once", year:2022, movieLength:139, rating:{kp:7.5,imdb:7.8},
    genres:[{name:"фантастика"},{name:"комедия"},{name:"боевик"}], countries:[{name:"США"}],
    persons:[{name:"Дэниел Кван",enProfession:"director"},{name:"Мишель Йео",enProfession:"actor"},{name:"Ке Хюи Куан",enProfession:"actor"}],
    description:"Владелица прачечной спасает мультивселенную, разбираясь с налогами и дочерью." },
  { id:"loc-27", name:"Ла-Ла Ленд", alternativeName:"La La Land", year:2016, movieLength:128, rating:{kp:7.9,imdb:8.0},
    genres:[{name:"мюзикл"},{name:"мелодрама"},{name:"драма"}], countries:[{name:"США"}],
    persons:[{name:"Дамьен Шазелл",enProfession:"director"},{name:"Райан Гослинг",enProfession:"actor"},{name:"Эмма Стоун",enProfession:"actor"}],
    description:"Лос-Анджелес даёт им обоим шанс, но не одновременно." },
  { id:"loc-28", name:"Одержимость", alternativeName:"Whiplash", year:2014, movieLength:106, rating:{kp:8.3,imdb:8.5},
    genres:[{name:"драма"},{name:"музыка"}], countries:[{name:"США"}],
    persons:[{name:"Дамьен Шазелл",enProfession:"director"},{name:"Майлз Теллер",enProfession:"actor"},{name:"Дж. К. Симмонс",enProfession:"actor"}],
    description:"Барабанщик и дирижёр выясняют, где кончается требовательность и начинается жестокость." },
  { id:"loc-29", name:"Отель «Гранд Будапешт»", alternativeName:"The Grand Budapest Hotel", year:2014, movieLength:99, rating:{kp:7.9,imdb:8.1},
    genres:[{name:"комедия"},{name:"приключения"},{name:"детектив"}], countries:[{name:"США"},{name:"Германия"}],
    persons:[{name:"Уэс Андерсон",enProfession:"director"},{name:"Рэйф Файнс",enProfession:"actor"},{name:"Тони Револори",enProfession:"actor"}],
    description:"Консьерж наследует картину, и родственники покойной с этим не согласны." },
  { id:"loc-30", name:"Унесённые призраками", alternativeName:"Spirited Away", year:2001, movieLength:125, rating:{kp:8.5,imdb:8.6},
    genres:[{name:"аниме"},{name:"фэнтези"},{name:"приключения"}], countries:[{name:"Япония"}],
    persons:[{name:"Хаяо Миядзаки",enProfession:"director"},{name:"Руми Хиираги",enProfession:"actor"},{name:"Мию Ирино",enProfession:"actor"}],
    description:"Чтобы вернуть родителей, Тихиро устраивается в купальни и не должна забыть своё имя." },
  { id:"loc-31", name:"Ходячий замок", alternativeName:"Howl's Moving Castle", year:2004, movieLength:119, rating:{kp:8.3,imdb:8.2},
    genres:[{name:"аниме"},{name:"фэнтези"},{name:"приключения"}], countries:[{name:"Япония"}],
    persons:[{name:"Хаяо Миядзаки",enProfession:"director"},{name:"Тиэко Байсё",enProfession:"actor"},{name:"Такуя Кимура",enProfession:"actor"}],
    description:"Софи девятнадцать, пока ведьма не делает ей девяносто. Она уходит жить в шагающий замок." },
  { id:"loc-32", name:"Мой сосед Тоторо", alternativeName:"My Neighbor Totoro", year:1988, movieLength:86, rating:{kp:8.2,imdb:8.1},
    genres:[{name:"аниме"},{name:"фэнтези"},{name:"семейный"}], countries:[{name:"Япония"}],
    persons:[{name:"Хаяо Миядзаки",enProfession:"director"},{name:"Норико Хидака",enProfession:"actor"},{name:"Тика Сакамото",enProfession:"actor"}],
    description:"Сёстры находят в камфорном дереве того, кто умеет ждать автобус под дождём." },
  { id:"loc-33", name:"Твоё имя", alternativeName:"Your Name", year:2016, movieLength:106, rating:{kp:8.3,imdb:8.4},
    genres:[{name:"аниме"},{name:"мелодрама"},{name:"фэнтези"}], countries:[{name:"Япония"}],
    persons:[{name:"Макото Синкай",enProfession:"director"},{name:"Рюноскэ Камики",enProfession:"actor"},{name:"Монэ Камисираси",enProfession:"actor"}],
    description:"Обмены телами прекращаются, и Таки ищет деревню, которой может уже не быть." },
  { id:"loc-34", name:"Человек-паук: Через вселенные", alternativeName:"Into the Spider-Verse", year:2018, movieLength:117, rating:{kp:8.1,imdb:8.4},
    genres:[{name:"мультфильм"},{name:"боевик"},{name:"приключения"}], countries:[{name:"США"}],
    persons:[{name:"Боб Персичетти",enProfession:"director"},{name:"Шамеик Мур",enProfession:"actor"},{name:"Джейк Джонсон",enProfession:"actor"}],
    description:"Майлз ещё не умеет пользоваться силой, а коллайдер уже открыл двери в другие миры." },
  { id:"loc-35", name:"Тайна Коко", alternativeName:"Coco", year:2017, movieLength:105, rating:{kp:8.6,imdb:8.4},
    genres:[{name:"мультфильм"},{name:"семейный"},{name:"музыка"}], countries:[{name:"США"}],
    persons:[{name:"Ли Анкрич",enProfession:"director"},{name:"Энтони Гонсалес",enProfession:"actor"},{name:"Гаэль Гарсиа Берналь",enProfession:"actor"}],
    description:"Мигель попадает туда, где помнят только тех, о ком ещё рассказывают." },
  { id:"loc-36", name:"Головоломка", alternativeName:"Inside Out", year:2015, movieLength:95, rating:{kp:8.1,imdb:8.1},
    genres:[{name:"мультфильм"},{name:"семейный"},{name:"комедия"}], countries:[{name:"США"}],
    persons:[{name:"Пит Доктер",enProfession:"director"},{name:"Эми Полер",enProfession:"actor"},{name:"Филлис Смит",enProfession:"actor"}],
    description:"Радость и Печаль вылетают из центра управления, и личность Райли начинает рушиться." },
  { id:"loc-37", name:"ВАЛЛ·И", alternativeName:"WALL-E", year:2008, movieLength:98, rating:{kp:8.3,imdb:8.4},
    genres:[{name:"мультфильм"},{name:"фантастика"},{name:"семейный"}], countries:[{name:"США"}],
    persons:[{name:"Эндрю Стэнтон",enProfession:"director"},{name:"Бен Бертт",enProfession:"actor"},{name:"Элисса Найт",enProfession:"actor"}],
    description:"Робот-уборщик семьсот лет чистит пустую Землю и однажды встречает зонд ЕВА." },
  { id:"loc-38", name:"Достучаться до небес", alternativeName:"Knockin on Heavens Door", year:1997, movieLength:87, rating:{kp:8.6,imdb:7.9},
    genres:[{name:"драма"},{name:"комедия"},{name:"криминал"}], countries:[{name:"Германия"}],
    persons:[{name:"Томас Ян",enProfession:"director"},{name:"Тиль Швайгер",enProfession:"actor"},{name:"Ян Йозеф Лиферс",enProfession:"actor"}],
    description:"Двое неизлечимо больных угоняют машину с чемоданом денег и едут к морю." },
  { id:"loc-39", name:"Жизнь прекрасна", alternativeName:"Life Is Beautiful", year:1997, movieLength:116, rating:{kp:8.2,imdb:8.6},
    genres:[{name:"драма"},{name:"комедия"},{name:"мелодрама"}], countries:[{name:"Италия"}],
    persons:[{name:"Роберто Бениньи",enProfession:"director"},{name:"Роберто Бениньи",enProfession:"actor"},{name:"Николетта Браски",enProfession:"actor"}],
    description:"Отец объявляет сыну, что лагерь — соревнование, где главный приз танк." },
  { id:"loc-40", name:"Амели", alternativeName:"Amelie", year:2001, movieLength:122, rating:{kp:8.0,imdb:8.3},
    genres:[{name:"мелодрама"},{name:"комедия"}], countries:[{name:"Франция"},{name:"Германия"}],
    persons:[{name:"Жан-Пьер Жёне",enProfession:"director"},{name:"Одри Тоту",enProfession:"actor"},{name:"Матьё Кассовиц",enProfession:"actor"}],
    description:"Амели тайно устраивает счастье окружающих и наконец решается на своё." },
  { id:"loc-41", name:"Брат", alternativeName:"Brat", year:1997, movieLength:100, rating:{kp:8.3,imdb:7.8},
    genres:[{name:"криминал"},{name:"драма"},{name:"боевик"}], countries:[{name:"Россия"}],
    persons:[{name:"Алексей Балабанов",enProfession:"director"},{name:"Сергей Бодров-младший",enProfession:"actor"},{name:"Виктор Сухоруков",enProfession:"actor"}],
    description:"Данила приезжает в Петербург к брату и находит работу, о которой дома лучше не рассказывать." },
  { id:"loc-42", name:"Иван Васильевич меняет профессию", alternativeName:"Ivan Vasilievich Changes Profession", year:1973, movieLength:88, rating:{kp:8.8,imdb:7.9},
    genres:[{name:"комедия"},{name:"фантастика"}], countries:[{name:"СССР"}],
    persons:[{name:"Леонид Гайдай",enProfession:"director"},{name:"Александр Демьяненко",enProfession:"actor"},{name:"Юрий Яковлев",enProfession:"actor"},{name:"Леонид Куравлёв",enProfession:"actor"}],
    description:"Машина времени меняет местами управдома и царя, а милиция ничего не понимает." },
  { id:"loc-43", name:"Операция Ы и другие приключения Шурика", alternativeName:"Operation Y", year:1965, movieLength:95, rating:{kp:8.7,imdb:7.9},
    genres:[{name:"комедия"}], countries:[{name:"СССР"}],
    persons:[{name:"Леонид Гайдай",enProfession:"director"},{name:"Александр Демьяненко",enProfession:"actor"},{name:"Георгий Вицин",enProfession:"actor"},{name:"Юрий Никулин",enProfession:"actor"}],
    description:"Стройка, экзамен и склад с тремя расхитителями — везде побеждает здравый смысл." },
  { id:"loc-44", name:"Кавказская пленница", alternativeName:"Kidnapping Caucasian Style", year:1966, movieLength:82, rating:{kp:8.6,imdb:7.8},
    genres:[{name:"комедия"},{name:"мелодрама"},{name:"приключения"}], countries:[{name:"СССР"}],
    persons:[{name:"Леонид Гайдай",enProfession:"director"},{name:"Александр Демьяненко",enProfession:"actor"},{name:"Наталья Варлей",enProfession:"actor"},{name:"Юрий Никулин",enProfession:"actor"}],
    description:"Обычай гор оказывается похищением невесты, а невеста — комсомолкой и спортсменкой." },
  { id:"loc-45", name:"Джентльмены удачи", alternativeName:"Gentlemen of Fortune", year:1971, movieLength:84, rating:{kp:8.5,imdb:7.7},
    genres:[{name:"комедия"},{name:"криминал"}], countries:[{name:"СССР"}],
    persons:[{name:"Александр Серый",enProfession:"director"},{name:"Евгений Леонов",enProfession:"actor"},{name:"Георгий Вицин",enProfession:"actor"},{name:"Савелий Крамаров",enProfession:"actor"}],
    description:"Заведующий детсадом изображает вора в законе, чтобы найти шлем Александра Македонского." },
  { id:"loc-46", name:"Служебный роман", alternativeName:"Office Romance", year:1977, movieLength:159, rating:{kp:8.3,imdb:7.8},
    genres:[{name:"мелодрама"},{name:"комедия"}], countries:[{name:"СССР"}],
    persons:[{name:"Эльдар Рязанов",enProfession:"director"},{name:"Андрей Мягков",enProfession:"actor"},{name:"Алиса Фрейндлих",enProfession:"actor"}],
    description:"Робкий статистик ухаживает за строгой начальницей ради повышения. План работает иначе." },
  { id:"loc-47", name:"Ирония судьбы или С лёгким паром", alternativeName:"The Irony of Fate", year:1975, movieLength:184, rating:{kp:8.2,imdb:7.9},
    genres:[{name:"мелодрама"},{name:"комедия"}], countries:[{name:"СССР"}],
    persons:[{name:"Эльдар Рязанов",enProfession:"director"},{name:"Андрей Мягков",enProfession:"actor"},{name:"Барбара Брыльска",enProfession:"actor"}],
    description:"Адрес, ключ и мебель совпадают, только город другой. Надя не спешит его выгонять." },
  { id:"loc-48", name:"Москва слезам не верит", alternativeName:"Moscow Does Not Believe in Tears", year:1979, movieLength:150, rating:{kp:8.4,imdb:8.0},
    genres:[{name:"драма"},{name:"мелодрама"}], countries:[{name:"СССР"}],
    persons:[{name:"Владимир Меньшов",enProfession:"director"},{name:"Вера Алентова",enProfession:"actor"},{name:"Ирина Муравьёва",enProfession:"actor"},{name:"Алексей Баталов",enProfession:"actor"}],
    description:"Три подруги приезжают покорять Москву, и жизнь каждой складывается по-своему." },
  { id:"loc-49", name:"Сталкер", alternativeName:"Stalker", year:1979, movieLength:163, rating:{kp:8.1,imdb:8.1},
    genres:[{name:"фантастика"},{name:"драма"},{name:"детектив"}], countries:[{name:"СССР"}],
    persons:[{name:"Андрей Тарковский",enProfession:"director"},{name:"Александр Кайдановский",enProfession:"actor"},{name:"Анатолий Солоницын",enProfession:"actor"}],
    description:"В Зоне есть комната, где исполняется настоящее желание. Идти можно только по правилам проводника." }
];

const API_HOSTS = ["https://api.poiskkino.dev", "https://api.kinopoisk.dev"];
const API_VERSIONS = ["v1.5", "v1.4"];
const API_LIMIT = 30;
const TOP_PAGES = 4;
const TOP_PAGE_SIZE = 250;
const SEARCH_DELAY = 180;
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
const ALL = "Все";
const SEED_IDS = ["258687", "447301", "loc-35"];

const GENRE_HUES = {
  "Драма":["#6d3fd6","#0e7490"], "Комедия":["#b4530a","#c81e4f"],
  "Фантастика":["#0e7490","#6d3fd6"], "Боевик":["#c81e4f","#b4530a"],
  "Триллер":["#c2410c","#c81e4f"], "Криминал":["#c81e4f","#6d3fd6"],
  "Фэнтези":["#6d3fd6","#4d7c0f"], "Мелодрама":["#c81e4f","#e08a2e"],
  "Аниме":["#0e7490","#4d7c0f"], "Мультфильм":["#4d7c0f","#0e7490"],
  "Семейный":["#e08a2e","#0f7a4d"], "Приключения":["#c2410c","#0e7490"],
  "Детектив":["#1d4ed8","#6d3fd6"], "История":["#b4530a","#1d4ed8"],
  "Музыка":["#4d7c0f","#c81e4f"], "Мюзикл":["#e08a2e","#6d3fd6"],
  "Военный":["#c2410c","#1d4ed8"], "Ужасы":["#c02640","#241f19"],
  "Биография":["#b4530a","#6d3fd6"]
};

const VIEWS = {
  family:{ genres:["Семейный","Мультфильм","Комедия"], minRating:7, maxDuration:120, country:ALL, sort:"rating" },
  short:{ genres:[], minRating:7, maxDuration:100, country:ALL, sort:"duration" },
  ussr:{ genres:[], minRating:0, maxDuration:DURATION_MAX, country:"СССР", sort:"rating" },
  top:{ genres:[], minRating:8, maxDuration:DURATION_MAX, country:ALL, sort:"rating" }
};

let apiKey = "";
let apiReady = false;
let apiRoute = null;
let apiCalls = 0;
let apiBusy = false;
let requestId = 0;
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
const INDEX = [];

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
const apiState = document.querySelector("#api-state");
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

function escapeText(value) {
  return String(value)
    .split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;")
    .split('"').join("&quot;").split("'").join("&#39;");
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

  let url = "";
  if (doc && typeof doc.id === "number") { url = "https://www.kinopoisk.ru/film/" + String(doc.id) + "/"; }

  return { id:id, title:title, original:original, year:year, director:director, cast:cast,
    countries:countries, genres:genres, duration:duration, rating:rating,
    description:description, poster:poster, type:type, url:url };
}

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

function filmKey(film) {
  return normalizeText(film.title).split(" ").join("") + "|" + String(film.year);
}

function mergeMatches(primary, secondary) {
  const seen = [];
  const out = [];
  for (const item of primary) {
    const key = filmKey(item.film);
    if (seen.indexOf(key) === -1) { seen.push(key); out.push(item); }
  }
  for (const item of secondary) {
    const key = filmKey(item.film);
    if (seen.indexOf(key) === -1) { seen.push(key); out.push(item); }
  }
  return out;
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

function apiFetch(route, path) {
  apiCalls = apiCalls + 1;
  apiCount.textContent = String(apiCalls);
  return fetch(route.host + "/" + route.version + path, { headers: { "X-API-KEY": apiKey, "accept": "application/json" } });
}

function routeList() {
  const routes = [];
  if (apiRoute) { routes.push(apiRoute); }
  for (const host of API_HOSTS) {
    for (const version of API_VERSIONS) {
      let same = false;
      if (apiRoute && apiRoute.host === host && apiRoute.version === version) { same = true; }
      if (same === false) { routes.push({ host: host, version: version }); }
    }
  }
  return routes;
}

function explainStatus(code) {
  if (code === 401) { return "ключ не принят (401)"; }
  if (code === 403) { return "тариф не даёт этот метод (403)"; }
  if (code === 429) { return "лимит 200 запросов в сутки исчерпан (429)"; }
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
  let lastError = "нет ответа";
  let found = false;
  for (const route of routeList()) {
    try {
      const response = await apiFetch(route, "/movie?page=1&limit=1");
      if (response.ok) {
        await response.json();
        apiRoute = route;
        found = true;
        break;
      }
      lastError = explainStatus(response.status);
      if (response.status === 401 || response.status === 429) { break; }
    } catch (error) {
      lastError = "браузер не пустил запрос (CORS или сеть)";
    }
  }
  apiReady = found;
  apiTopBtn.disabled = found === false;
  if (found) {
    apiStatus.textContent = "Ключ принят: " + apiRoute.host + "/" + apiRoute.version;
    apiStatus.className = "api-status is-ok";
    showToast("Ключ принят — поиск дополняется базой", null);
    runSearch(input.value);
  } else {
    apiStatus.textContent = "Не вышло: " + lastError + ". Поиск по каталогу работает.";
    apiStatus.className = "api-status is-bad";
  }
  apiCheckBtn.disabled = false;
  updateBadges();
}

async function apiSearchDocs(text) {
  const path = "/movie/search?page=1&limit=" + API_LIMIT + "&query=" + encodeURIComponent(text);
  let lastError = "нет ответа";
  for (const route of routeList()) {
    try {
      const response = await apiFetch(route, path);
      if (!response.ok) {
        lastError = explainStatus(response.status);
        if (response.status === 401 || response.status === 429) { break; }
        continue;
      }
      const raw = await response.json();
      if (raw && Array.isArray(raw.docs)) { apiRoute = route; return raw.docs; }
      lastError = "неизвестный формат ответа";
    } catch (error) {
      lastError = "браузер не пустил запрос (CORS или сеть)";
    }
  }
  throw new Error(lastError);
}

async function askApi(value) {
  requestId = requestId + 1;
  const mine = requestId;
  apiBusy = true;
  searchBtn.classList.add("is-busy");
  updateBadges();
  try {
    const docs = await apiSearchDocs(value);
    if (mine !== requestId) { return; }
    const apiMatches = [];
    for (let i = 0; i < docs.length; i++) {
      apiMatches.push({ film: normalizeApi(docs[i]), score: 3000 - i });
    }
    const localMatches = searchLocal(tokenize(value));
    matches = mergeMatches(apiMatches, localMatches);
    renderAll();
    notice.hidden = true;
    setStatus("База: " + apiMatches.length + " · каталог: " + localMatches.length + " · всего " + matches.length + ".");
  } catch (error) {
    if (mine !== requestId) { return; }
    noticeText.textContent = "База ПоискКино не ответила: " + error.message + ". Ниже — совпадения из встроенного каталога, они работают всегда.";
    notice.hidden = false;
  } finally {
    if (mine === requestId) {
      apiBusy = false;
      searchBtn.classList.remove("is-busy");
      updateBadges();
    }
  }
}

async function loadTop() {
  if (apiReady === false) { return; }
  apiTopBtn.disabled = true;
  apiStatus.textContent = "Загружаем топ-1000…";
  apiStatus.className = "api-status";
  const collected = [];
  try {
    for (let page = 1; page <= TOP_PAGES; page++) {
      const response = await apiFetch(apiRoute, "/movie?page=" + page + "&limit=" + TOP_PAGE_SIZE + "&sortField=votes.kp&sortType=-1");
      if (!response.ok) { throw new Error(explainStatus(response.status)); }
      const raw = await response.json();
      if (!raw || Array.isArray(raw.docs) === false) { throw new Error("неизвестный формат ответа"); }
      for (const doc of raw.docs) { collected.push(normalizeApi(doc)); }
      apiStatus.textContent = "Загружено " + collected.length + " фильмов…";
    }
    extraFilms = collected;
    allFilms = CATALOG.map(normalizeApi).concat(extraFilms);
    buildIndex();
    apiStatus.textContent = "В памяти " + allFilms.length + " фильмов.";
    apiStatus.className = "api-status is-ok";
    runSearch(input.value);
    showToast("Загружено " + collected.length + " популярных фильмов", null);
  } catch (error) {
    apiStatus.textContent = "Топ не загрузился: " + error.message;
    apiStatus.className = "api-status is-bad";
  } finally {
    apiTopBtn.disabled = false;
  }
}

/* Поиск: каталог показываем сразу, база только дополняет */
function runSearch(text) {
  const value = String(text).trim();
  lastQuery = value;
  const started = performance.now();
  tokens = tokenize(value);
  matches = searchLocal(tokens);
  lastMs = Math.round((performance.now() - started) * 10) / 10;
  renderAll();
  if (value === "") {
    setStatus("Показан весь каталог: " + matches.length + " " + plural(matches.length, "фильм", "фильма", "фильмов") + ".");
    notice.hidden = true;
  } else if (matches.length === 0) {
    setStatus("В каталоге по запросу «" + value + "» ничего нет.");
  } else {
    setStatus("Каталог: " + matches.length + " " + plural(matches.length, "совпадение", "совпадения", "совпадений") + " за " + lastMs + " мс.");
  }
  if (apiReady && value.length >= 2) { askApi(value); }
}

function passesFilters(film) {
  if (film.year > 0 && (film.year < filters.yearFrom || film.year > filters.yearTo)) { return false; }
  if (film.rating < filters.minRating) { return false; }
  if (film.duration > 0 && film.duration > filters.maxDuration) { return false; }
  if (filters.country !== ALL && film.countries.indexOf(filters.country) === -1)
