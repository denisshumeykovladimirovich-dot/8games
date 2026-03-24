export interface Word {
  id: string;
  ru: string;
  en: string;
  uz: string;
}

export interface Category {
  title: { ru: string; en: string; uz: string };
  words: Word[];
}

export interface I18NEntry {
  title: string; list: string; train: string; cat: string; words: string;
  trainh: string; hint: string; enter: string; check: string;
  terrors: string; clr: string; status: string; corr: string;
  err: string; tot: string; errw: string;
}

export const I18N: Record<string, I18NEntry> = {
  ru: { title: "Тренажер слов", list: "Язык списка", train: "Тренировать", cat: "Категория", words: "Слова", trainh: "Тренировка", hint: "Переведите:", enter: "Введите перевод…", check: "Проверить", terrors: "Тренировать ошибки", clr: "Очистить", status: "Статус", corr: "Верно: ", err: "Ошибки: ", tot: "Всего: ", errw: "Ошибочные слова" },
  en: { title: "Word Trainer", list: "List language", train: "Train", cat: "Category", words: "Words", trainh: "Training", hint: "Translate:", enter: "Enter translation…", check: "Check", terrors: "Train errors", clr: "Clear", status: "Status", corr: "Correct: ", err: "Errors: ", tot: "Total: ", errw: "Error words" },
  uz: { title: "So'z trenajeri", list: "Ro'yxat tili", train: "Mashq", cat: "Kategoriya", words: "So'zlar", trainh: "Mashq", hint: "Tarjima qiling:", enter: "Tarjimani kiriting…", check: "Tekshirish", terrors: "Xatolarni mashq qilish", clr: "Tozalash", status: "Holat", corr: "To'g'ri: ", err: "Xatolar: ", tot: "Jami: ", errw: "Xato so'zlar" },
};

let _id = 0;
const w = (ru: string, en: string, uz: string): Word => ({ id: `w${_id++}`, ru, en, uz });

export const categories: Category[] = [
  {
    title: { ru: "Привет и Пока", en: "Hello and Goodbye", uz: "Salom va xayr" },
    words: [
      w("Здравствуйте / Привет","Hello / Hi","Salom / Salom"),
      w("До свидания","Goodbye","Xayr"),
      w("Привет","Hello","Salom"),
      w("Пока","Bye","Xayr"),
      w("Доброе утро","Good morning","Xayrli tong"),
      w("Добрый день","Good afternoon","Xayrli kun"),
      w("Добрый вечер","Good evening","Xayrli oqshom"),
      w("Спокойной ночи","Good night","Xayrli tun"),
      w("Спасибо","Thank you","Rahmat"),
      w("Пожалуйста","Please","Iltimos"),
      w("Хорошо / Окей","Okay","Xo'p"),
      w("Да","Yes","Ha"),
      w("Нет","No","Yo'q"),
      w("Извините","Sorry","Kechirasiz"),
      w("Добро пожаловать","Welcome","Xush kelibsiz"),
    ],
  },
  {
    title: { ru: "Люди", en: "People", uz: "Odamlar" },
    words: [
      w("Мужчина","Man","Erkak"), w("Женщина","Woman","Ayol"), w("Мальчик","Boy","Yigit"),
      w("Девочка","Girl","Qiz"), w("Друг / Подруга","Friend","Do'st"),
      w("Парень","Boyfriend","Yigit"), w("Девушка","Girlfriend","Qiz do'st"),
      w("Человек","Person","Shaxs"), w("Люди","People","Odamlar"),
      w("Взрослый","Adult","Kattalar"), w("Младенец","Baby","Chaqaloq"),
      w("Господин","Mr.","Janob"), w("Госпожа","Mrs.","Xonim"), w("Мисс","Ms.","Xonim"),
    ],
  },
  {
    title: { ru: "Числа 0–100", en: "Numbers 0–100", uz: "0–100 sonlar" },
    words: [
      w("Ноль","Zero","Nol"), w("Один","One","Bir"), w("Два","Two","Ikki"),
      w("Три","Three","Uch"), w("Четыре","Four","To'rt"), w("Пять","Five","Besh"),
      w("Шесть","Six","Olti"), w("Семь","Seven","Yetti"), w("Восемь","Eight","Sakkiz"),
      w("Девять","Nine","To'qqiz"), w("Десять","Ten","O'n"),
      w("Одиннадцать","Eleven","O'n bir"), w("Двенадцать","Twelve","O'n ikki"),
      w("Тринадцать","Thirteen","O'n uch"), w("Четырнадцать","Fourteen","O'n to'rt"),
      w("Пятнадцать","Fifteen","O'n besh"), w("Шестнадцать","Sixteen","O'n olti"),
      w("Семнадцать","Seventeen","O'n yetti"), w("Восемнадцать","Eighteen","O'n sakkiz"),
      w("Девятнадцать","Nineteen","O'n to'qqiz"), w("Двадцать","Twenty","Yigirma"),
      w("Тридцать","Thirty","O'ttiz"), w("Сорок","Forty","Qirq"),
      w("Пятьдесят","Fifty","Ellik"), w("Шестьдесят","Sixty","Olmish"),
      w("Семьдесят","Seventy","Yetmish"), w("Восемьдесят","Eighty","Sakson"),
      w("Девяносто","Ninety","To'qson"), w("Сто","One hundred","Yuz"),
    ],
  },
  {
    title: { ru: "Семья", en: "Family", uz: "Oila" },
    words: [
      w("Родитель","Parent","Ota-ona"), w("Отец","Father","Ota"), w("Мать","Mother","Ona"),
      w("Папа","Dad","Ota"), w("Мама","Mom","Ona"), w("Жена","Wife","Xotin"),
      w("Муж","Husband","Er"), w("Ребёнок","Child","Bola"), w("Сын","Son","O'g'il"),
      w("Дочь","Daughter","Qiz"), w("Сестра","Sister","Opa"), w("Брат","Brother","Aka"),
      w("Семья","Family","Oila"), w("Бабушка","Grandmother","Buvi"),
      w("Дедушка","Grandfather","Bobo"), w("Внук / Внучка","Grandson","Nabira"),
      w("Тётя","Aunt","Xola"), w("Дядя","Uncle","Amaki"),
      w("Племянница","Niece","Jiyan"), w("Племянник","Nephew","Jiyani"),
      w("Двоюродный брат / сестра","Cousin","Amakivachcha"),
    ],
  },
  {
    title: { ru: "Цвета", en: "Colors", uz: "Ranglar" },
    words: [
      w("Чёрный","Black","Qora"), w("Белый","White","Oq"), w("Синий","Blue","Moviy"),
      w("Зелёный","Green","Yashil"), w("Жёлтый","Yellow","Sariq"), w("Красный","Red","Qizil"),
      w("Розовый","Pink","Pushti"), w("Оранжевый","Orange","To'q sariq"),
      w("Фиолетовый","Purple","Binafsha"), w("Серый","Gray","Kulrang"),
      w("Коричневый","Brown","Jigarrang"), w("Тёмный","Dark","To'q"),
      w("Светлый","Light","Och"), w("Цвет","Color","Rang"),
    ],
  },
  {
    title: { ru: "Месяцы и Времена года", en: "Months and Seasons", uz: "Oylar va fasllar" },
    words: [
      w("Месяц","Month","Oy"), w("Январь","January","Yanvar"), w("Февраль","February","Fevral"),
      w("Март","March","Mart"), w("Апрель","April","Aprel"), w("Май","May","May"),
      w("Июнь","June","Iyun"), w("Июль","July","Iyul"), w("Август","August","Avgust"),
      w("Сентябрь","September","Sentyabr"), w("Октябрь","October","Oktyabr"),
      w("Ноябрь","November","Noyabr"), w("Декабрь","December","Dekabr"),
      w("Весна","Spring","Bahor"), w("Лето","Summer","Yoz"),
      w("Осень","Fall","Kuz"), w("Зима","Winter","Qish"),
    ],
  },
  {
    title: { ru: "Время и Дата", en: "Time and Date", uz: "Vaqt va sana" },
    words: [
      w("Часы","Clock","Soat"), w("Год","Year","Yil"), w("Время","Time","Vaqt"),
      w("Дата","Date","Sana"), w("День","Day","Kun"), w("Час","Hour","Soat"),
      w("Минута","Minute","Daqiqa"), w("Секунда","Second","Ikkinchi"),
      w("Утро","Morning","Ertalab"), w("Вечер","Evening","Kechqurun"),
      w("Ночь","Night","Tun"), w("Неделя","Week","Hafta"),
      w("Воскресенье","Sunday","Yakshanba"), w("Понедельник","Monday","Dushanba"),
      w("Вторник","Tuesday","Seshanba"), w("Среда","Wednesday","Chorshanba"),
      w("Четверг","Thursday","Payshanba"), w("Пятница","Friday","Juma"),
      w("Суббота","Saturday","Shanba"), w("Выходные","Weekend","Dam olish kunlari"),
    ],
  },
  {
    title: { ru: "Личная информация", en: "Personal Information", uz: "Shaxsiy ma'lumotlar" },
    words: [
      w("Имя","First Name","Ism"), w("Фамилия","Last Name","Familiya"),
      w("Возраст","Age","Yosh"), w("Адрес","Address","Manzil"),
      w("День рождения","Birthday","Tug'ilgan kun"), w("Дата рождения","Date of Birth","Tug'ilgan sana"),
      w("Холост / Не замужем","Single","Turmush qurmagan"),
      w("Женат / Замужем","Married","Uylangan"), w("Паспорт","Passport","Pasport"),
      w("Номер телефона","Phone Number","Telefon raqami"),
      w("Вопрос","Question","Savol"), w("Ответ","Answer","Javob"),
    ],
  },
  {
    title: { ru: "Тело", en: "Body", uz: "Tana" },
    words: [
      w("Тело","Body","Tana"), w("Рука (кисть)","Arm","Qo'l"),
      w("Ступня","Foot","Oyoq"), w("Голова","Head","Bosh"),
      w("Нога","Leg","Oyoq"), w("Колено","Knee","Tizza"),
      w("Спина","Back","Bel"), w("Желудок / Живот","Stomach","Qorin"),
    ],
  },
  {
    title: { ru: "Голова и Лицо", en: "Head and Face", uz: "Bosh va yuz" },
    words: [
      w("Волосы","Hair","Soch"), w("Шея","Neck","Bo'yin"), w("Лицо","Face","Yuz"),
      w("Глаз","Eye","Ko'z"), w("Нос","Nose","Burun"), w("Ухо","Ear","Quloq"),
      w("Щека","Cheek","Yonoq"), w("Подбородок","Chin","Iyak"),
      w("Рот","Mouth","Og'iz"), w("Зуб","Tooth","Tish"), w("Губа","Lip","Lab"),
    ],
  },
  {
    title: { ru: "Противоположные прилагательные", en: "Opposite Adjectives", uz: "Qarama-qarshi sifatlar" },
    words: [
      w("Хороший","Good","Yaxshi"), w("Плохой","Bad","Yomon"),
      w("Высокий","Tall","Baland"), w("Низкий","Low","Past"),
      w("Большой","Big","Katta"), w("Маленький","Small","Kichik"),
      w("Тяжёлый","Heavy","Og'ir"), w("Лёгкий","Easy","Oson"),
      w("Дорогой","Expensive","Qimmat"), w("Дешёвый","Cheap","Arzon"),
      w("Старый","Old","Eski"), w("Новый","New","Yangi"),
      w("Красивый","Beautiful","Go'zal"), w("Уродливый","Ugly","Xunuk"),
      w("Чистый","Clean","Toza"), w("Грязный","Dirty","Iflos"),
      w("Трудный","Difficult","Qiyin"), w("Быстрый","Fast","Tez"),
      w("Медленный","Slow","Sekin"), w("Разный","Different","Turli"),
      w("Тот же","Same","Bir xil"), w("Правильный","Correct","To'g'ri"),
      w("Неправильный","Incorrect","Noto'g'ri"), w("Открытый","Open","Ochiq"),
      w("Закрытый","Closed","Yopiq"), w("Богатый","Rich","Boy"),
      w("Бедный","Poor","Kambag'al"),
    ],
  },
  {
    title: { ru: "Дом и Квартира", en: "House and Apartment", uz: "Uy va kvartira" },
    words: [
      w("Здание","Building","Bino"), w("Дом","House","Uy"), w("Квартира","Apartment","Kvartira"),
      w("Дверь","Door","Eshik"), w("Окно","Window","Deraza"), w("Стена","Wall","Devor"),
      w("Комната","Room","Xona"), w("Крыша","Roof","Tom"), w("Потолок","Ceiling","Shift"),
      w("Гостиная","Living Room","Mehmonxona"), w("Кухня","Kitchen","Oshxona"),
      w("Спальня","Bedroom","Yotoqxona"), w("Ванная","Bathroom","Hammom"),
      w("Сад","Garden","Bog'"), w("Шкаф","Wardrobe","Shkaf"), w("Лифт","Elevator","Lift"),
      w("Двор","Yard","Hovli"),
    ],
  },
  {
    title: { ru: "Мебель и Техника", en: "Furniture and Appliances", uz: "Mebel va maishiy texnika" },
    words: [
      w("Письменный стол","Desk","Stol"), w("Стул","Chair","Stul"),
      w("Стол","Table","Stol"), w("Диван","Sofa","Divan"), w("Кровать","Bed","Krovat"),
      w("Холодильник","Refrigerator","Sovutgich"), w("Телевизор","TV","Televizor"),
      w("Плита","Stove","Plita"),
    ],
  },
  {
    title: { ru: "Профессии", en: "Jobs", uz: "Kasblar" },
    words: [
      w("Деньги","Money","Pul"), w("Работа","Job","Ish"), w("Врач","Doctor","Shifokor"),
      w("Стоматолог","Dentist","Tish shifokori"), w("Медсестра","Nurse","Hamshira"),
      w("Учитель","Teacher","O'qituvchi"), w("Инженер","Engineer","Muhandis"),
      w("Актёр","Actor","Aktyor"), w("Полицейский","Policeman","Politsiyachi"),
      w("Официант","Waiter","Ofitsiant"), w("Водитель","Driver","Haydovchi"),
    ],
  },
  {
    title: { ru: "Одежда и Обувь", en: "Clothes and Shoes", uz: "Kiyim va poyabzal" },
    words: [
      w("Одежда","Clothing","Kiyim-kechak"), w("Рубашка","Shirt","Ko'ylak"),
      w("Футболка","T-shirt","Futbolka"), w("Брюки","Trousers","Shimlar"),
      w("Платье","Dress","Ko'ylak"), w("Юбка","Skirt","Yubka"),
      w("Пальто","Coat","Palto"), w("Куртка","Jacket","Kurtka"),
      w("Джинсы","Jeans","Jinsi shimlar"), w("Свитер","Sweater","Sviter"),
      w("Костюм","Suit","Kostyum"), w("Галстук","Tie","Galstuk"),
      w("Шляпа","Hat","Shlyapa"), w("Обувь","Shoes","Poyabzal"),
    ],
  },
  {
    title: { ru: "Животные", en: "Animals", uz: "Hayvonlar" },
    words: [
      w("Животное","Animal","Hayvon"), w("Кот / Кошка","Cat","Mushuk"),
      w("Собака","Dog","It"), w("Лошадь","Horse","Ot"), w("Овца","Sheep","Qo'y"),
      w("Корова","Cow","Sigir"), w("Свинья","Pig","Cho'chqa"), w("Лев","Lion","Arslon"),
      w("Кролик","Rabbit","Quyon"), w("Мышь","Mouse","Sichqon"),
      w("Змея","Snake","Ilon"), w("Рыба","Fish","Baliq"),
      w("Слон","Elephant","Fil"), w("Птица","Bird","Qush"), w("Курица","Chicken","Tovuq"),
    ],
  },
  {
    title: { ru: "Основные глаголы", en: "Basic Verbs", uz: "Asosiy fe'llar" },
    words: [
      w("Быть","Be","Bo'lish"), w("Просыпаться","Wake up","Uyg'onish"),
      w("Спать","Sleep","Uxlash"), w("Работать","Work","Ishlash"),
      w("Водить","Drive","Haydash"), w("Покупать","Buy","Sotib olish"),
      w("Продавать","Sell","Sotish"), w("Читать","Read","O'qish"),
      w("Писать","Write","Yozish"), w("Играть","Play","O'ynash"),
      w("Платить","Pay","To'lash"), w("Отдыхать","Rest","Dam olish"),
      w("Мыть","Wash","Yuvish"), w("Пить","Drink","Ichish"),
      w("Готовить","Cook","Pishirish"), w("Есть","Eat","Yeyish"),
      w("Иметь","Have","Bo'lish"), w("Носить","Wear","Kiyish"),
      w("Думать","Think","O'ylash"), w("Брать","Take","Olish"),
      w("Стоять","Stand","Turish"), w("Говорить","Speak","Gapirish"),
    ],
  },
  {
    title: { ru: "Бытовые предметы", en: "Household Items", uz: "Uy anjomlari" },
    words: [
      w("Тарелка","Plate","Tarmoq"), w("Ложка","Spoon","Qoshiq"),
      w("Вилка","Fork","Vilka"), w("Нож","Knife","Pichoq"),
      w("Стакан","Glass","Shisha"), w("Бутылка","Bottle","Shisha"),
      w("Чашка","Cup","China"), w("Мыло","Soap","Sovun"),
      w("Щётка","Brush","Cho'tka"), w("Зубная щётка","Toothbrush","Tish cho'tkasi"),
      w("Подушка","Pillow","Yostiq"), w("Коробка","Box","Quti"),
      w("Мяч","Ball","To'p"), w("Кукла","Doll","Qo'g'irchoq"),
    ],
  },
  {
    title: { ru: "Еда и Ингредиенты", en: "Food and Ingredients", uz: "Oziq-ovqat va masalliqlar" },
    words: [
      w("Еда","Food","Oziq-ovqat"), w("Мясо","Meat","Go'sht"), w("Рыба","Fish","Baliq"),
      w("Курица","Chicken","Tovuq"), w("Овощ","Vegetable","Sabzavot"),
      w("Огурец","Cucumber","Bodring"), w("Картофель","Potato","Kartoshka"),
      w("Лук","Onion","Piyoz"), w("Помидор","Tomato","Pomidor"),
      w("Морковь","Carrot","Sabzi"), w("Перец","Pepper","Qalampir"),
      w("Фрукт","Fruit","Meva"), w("Яблоко","Apple","Olma"),
      w("Апельсин","Orange","Apelsin"), w("Виноград","Grapes","Uzum"),
      w("Банан","Banana","Banan"), w("Лимон","Lemon","Limon"),
      w("Молоко","Milk","Sut"), w("Сыр","Cheese","Pishloq"),
      w("Масло","Butter","Sariyog'"), w("Яйцо","Egg","Tuxum"),
    ],
  },
  {
    title: { ru: "Еда и напитки", en: "Food and Drinks", uz: "Oziq-ovqat va ichimliklar" },
    words: [
      w("Завтрак","Breakfast","Nonushta"), w("Обед","Lunch","Tushlik"),
      w("Ужин","Dinner","Kechki ovqat"), w("Чай","Tea","Choy"),
      w("Кофе","Coffee","Qahva"), w("Торт","Cake","Kek"),
      w("Печенье","Cookies","Pechenye"), w("Хлеб","Bread","Non"),
      w("Мед","Honey","Asal"), w("Сок","Juice","Sharbat"),
      w("Мороженое","Ice Cream","Muzqaymoq"), w("Вода","Water","Suv"),
      w("Рис","Rice","Guruch"), w("Суп","Soup","Sho'rva"),
      w("Салат","Salad","Salat"), w("Пицца","Pizza","Pitsa"),
      w("Сахар","Sugar","Shakar"), w("Соль","Salt","Tuz"),
    ],
  },
  {
    title: { ru: "Описание людей", en: "Describing People", uz: "Odamlarni tasvirlash" },
    words: [
      w("Молодой","Young","Yosh"), w("Старый","Old","Qari"),
      w("Толстый","Fat","Semiz"), w("Худой","Thin","Ozg'in"),
      w("Высокий","Tall","Uzun bo'yli"), w("Умный","Smart","Aqlli"),
      w("Злой","Angry","G'azablangan"), w("Грустный","Sad","G'amgin"),
      w("Счастливый","Happy","Xursand"), w("Голодный","Hungry","Och"),
      w("Готовый","Ready","Tayyor"),
    ],
  },
  {
    title: { ru: "Погода и природа", en: "Weather & Nature", uz: "Ob-havo va tabiat" },
    words: [
      w("Погода","Weather","Ob-havo"), w("Жаркий","Hot","Issiq"),
      w("Холодный","Cold","Sovuq"), w("Солнечный","Sunny","Quyoshli"),
      w("Облачный","Cloudy","Bulutli"), w("Дождь","Rain","Yomg'ir"),
      w("Снежный","Snowy","Qorli"), w("Лёд","Ice","Muz"),
      w("Солнце","Sun","Quyosh"), w("Луна","Moon","Oy"),
      w("Небо","Sky","Osmon"), w("Река","River","Daryo"),
      w("Море","Sea","Dengiz"), w("Гора","Mountain","Tog'"),
      w("Лес","Forest","O'rmon"), w("Звезда","Star","Yulduz"),
      w("Дерево","Tree","Daraxt"), w("Цветок","Flower","Gul"),
    ],
  },
  {
    title: { ru: "Полезные глаголы", en: "Useful Verbs", uz: "Foydali fe'llar" },
    words: [
      w("Слышать","Hear","Eshitish"), w("Слушать","Listen","Tinglash"),
      w("Видеть","See","Ko'rish"), w("Смотреть","Watch","Kuzatish"),
      w("Трогать","Touch","Tegish"), w("Чувствовать","Feel","His qilish"),
      w("Разговаривать","Talk","Gapirish"), w("Нравиться","Like","Yoqtirish"),
      w("Любить","Love","Sevish"), w("Ненавидеть","Hate","Nafratlanish"),
      w("Знать","Know","Bilish"), w("Учить","Learn","O'rganish"),
      w("Спрашивать","Ask","So'rash"), w("Обучать","Teach","O'rgatish"),
      w("Нуждаться","Need","Kerakli"), w("Хотеть","Want","Xohish"),
      w("Делиться","Share","Ulashish"), w("Планировать","Plan","Rejalashtirish"),
      w("Объяснять","Explain","Tushuntirish"), w("Летать","Fly","Uchish"),
    ],
  },
  {
    title: { ru: "Школа", en: "School", uz: "Maktab" },
    words: [
      w("Школа","School","Maktab"), w("Колледж","College","Kollej"),
      w("Университет","University","Universitet"), w("Детский сад","Kindergarten","Bolalar bog'chasi"),
      w("Класс","Class","Sinf"), w("Студент","Student","O'quvchi"),
      w("Книга","Book","Kitob"), w("Тетрадь","Notebook","Daftar"),
      w("Ручка","Pen","Qalam"), w("Карандаш","Pencil","Qalam"),
      w("Ластик","Eraser","O'chirg'ich"), w("Домашнее задание","Homework","Uy vazifasi"),
      w("История","History","Tarix"), w("Язык","Language","Til"),
      w("Наука","Science","Fan"), w("Занятие","Lesson","Dars"),
    ],
  },
  {
    title: { ru: "Город", en: "City", uz: "Shahar" },
    words: [
      w("Город","City","Shahar"), w("Улица","Street","Ko'cha"),
      w("Банк","Bank","Bank"), w("Больница","Hospital","Kasalxona"),
      w("Ресторан","Restaurant","Restoran"), w("Кинотеатр","Movie Theater","Kinoteatr"),
      w("Супермаркет","Supermarket","Supermarket"), w("Почта","Post Office","Pochta bo'limi"),
      w("Музей","Museum","Muzey"), w("Парк","Park","Park"),
      w("Отель","Hotel","Mehmonxona"), w("Полиция","Police","Politsiya"),
      w("Карта","Map","Xarita"),
    ],
  },
  {
    title: { ru: "Времяпрепровождение", en: "Free Time Activities", uz: "Bo'sh vaqt mashg'ulotlari" },
    words: [
      w("Хобби","Hobbies","Xobbilar"), w("Фильм","Movie","Kino"),
      w("Музыка","Music","Musiqa"), w("Гитара","Guitar","Gitara"),
      w("Пианино","Piano","Pianino"), w("Плавание","Swimming","Suzish"),
      w("Футбол","Football","Futbol"), w("Волейбол","Volleyball","Voleybol"),
      w("Теннис","Tennis","Tennis"), w("Велосипед","Bicycle","Velosiped"),
      w("Спорт","Sports","Sport"), w("Игра","Game","O'yin"),
      w("Газета","Newspaper","Gazeta"), w("Журнал","Magazine","Jurnal"),
    ],
  },
  {
    title: { ru: "Страны и национальности", en: "Countries & Nationalities", uz: "Mamlakatlar va millatlar" },
    words: [
      w("Страна","Country","Mamlakat"), w("Соединённые Штаты","United States","Amerika Qo'shma Shtatlari"),
      w("Американский","American","Amerika"), w("Канада","Canada","Kanada"),
      w("Великобритания","United Kingdom","Buyuk Britaniya"),
      w("Германия","Germany","Germaniya"), w("Франция","France","Fransiya"),
      w("Испания","Spain","Ispaniya"), w("Италия","Italy","Italiya"),
    ],
  },
  {
    title: { ru: "Простые глаголы", en: "Simple Verbs", uz: "Oddiy fe'llar" },
    words: [
      w("Гулять","Walk","Yurish"), w("Бежать","Run","Yugurish"),
      w("Идти","Go","Bormoq"), w("Приходить","Come","Kelmoq"),
      w("Сидеть","Sit","O'tirmoq"), w("Падать","Fall","Yiqilmoq"),
      w("Прыгать","Jump","Sakramoq"), w("Приносить","Bring","Olib kelmoq"),
      w("Давать","Give","Berish"), w("Находить","Find","Topmoq"),
      w("Открывать","Open","Ochish"), w("Закрывать","Close","Yopish"),
      w("Начинать","Start","Boshlamoq"), w("Останавливаться","Stop","To'xtamoq"),
      w("Заканчивать","Finish","Tugatirmoq"), w("Строить","Build","Qurish"),
      w("Путешествовать","Travel","Sayohat qilmoq"), w("Помогать","Help","Yordam bermoq"),
      w("Плавать","Swim","Suzmoq"),
    ],
  },
  {
    title: { ru: "Транспорт", en: "Transportation", uz: "Transport" },
    words: [
      w("Машина","Car","Avtomobil"), w("Мотоцикл","Motorcycle","Mototsikl"),
      w("Автобус","Bus","Avtobus"), w("Грузовик","Truck","Yuk mashinasi"),
      w("Поезд","Train","Poyezd"), w("Такси","Taxi","Taksi"),
      w("Метро","Metro","Metro"), w("Самолёт","Plane","Samolyot"),
      w("Вертолёт","Helicopter","Vertolyot"), w("Корабль","Ship","Kema"),
      w("Лодка","Boat","Qayiq"), w("Билет","Ticket","Chipta"),
      w("Станция","Station","Vokzal"), w("Аэропорт","Airport","Aeroport"),
    ],
  },
  {
    title: { ru: "Направления и континенты", en: "Directions & Continents", uz: "Yo'nalishlar va qit'alar" },
    words: [
      w("Место","Place","Joy"), w("Север","North","Shimol"),
      w("Юг","South","Janub"), w("Восток","East","Sharq"),
      w("Запад","West","G'arb"), w("Назад","Back","Orqaga"),
      w("Справа","Right","O'ngga"), w("Слева","Left","Chapga"),
      w("Далеко","Far","Uzoqga"), w("Континент","Continent","Qit'a"),
      w("Азия","Asia","Osiyo"), w("Европа","Europe","Yevropa"),
      w("Африка","Africa","Afrika"),
    ],
  },
  {
    title: { ru: "Наречия и местоимения", en: "Adverbs & Pronouns", uz: "Ravishlar va olmoshlar" },
    words: [
      w("Всегда","Always","Har doim"), w("Никогда","Never","Hech qachon"),
      w("Обычно","Usually","Odatda"), w("Часто","Often","Ko'pincha"),
      w("Иногда","Sometimes","Ba'zan"), w("Сейчас","Now","Hozir"),
      w("Скоро","Soon","Tez orada"), w("Здесь","Here","Bu yerda"),
      w("Там","There","U yerda"), w("Опять","Again","Yana"),
      w("Конечно","Of course","Albatta"), w("Почему","Why","Nima uchun"),
      w("Где","Where","Qayerda"), w("Когда","When","Qachon"),
      w("Что","What","Nima"), w("Кто","Who","Kim"), w("Как","How","Qanday qilib"),
    ],
  },
  {
    title: { ru: "Предлоги и определители", en: "Prepositions & Determiners", uz: "Predloglar va aniqlovchilar" },
    words: [
      w("До","Before","Oldin"), w("После","After","Keyin"),
      w("Внутри","Inside","Ichkarida"), w("На","On","Yoqilgan"),
      w("Ниже / Под","Below / Under","Pastda / Ostida"),
      w("Выше / Над","Above / Over","Yuqorida / Ustida"),
      w("Рядом","Next to","Yonida"), w("Между","Between","Orasida"),
      w("Позади","Behind","Orqasida"), w("С","With","Bilan"),
      w("Этот","This","Bu"), w("Тот","That","Bu"), w("Оба","Both","Ikkala"),
    ],
  },
];
