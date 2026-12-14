// Контент сайта: услуги, цены, отзывы, FAQ. Каждое текстовое поле — { ru, et }.
// Отзывы и цифры вымышленные (демо).

// ── Услуги ──────────────────────────────────────────────────────────────────
export const services = [
  {
    id: 'tires',
    tag: { ru: 'Шины', et: 'Rehvid' },
    icon: 'tire',
    photo: 'tiresWide',
    price: 25,
    minutes: 40,
    quick: { ru: 'Шины', et: 'Rehvid' },
    name: { ru: 'Шиномонтаж и смена колёс', et: 'Rehvitööd ja rehvivahetus' },
    short: {
      ru: 'Сезонная смена, монтаж, балансировка и ремонт проколов — от 25 минут.',
      et: 'Hooajaline vahetus, montaaž, tasakaalustamine ja aukude parandus — alates 25 minutist.',
    },
    text: {
      ru: 'Сезонная смена колёс и шиномонтаж R13–R21 для легковых, SUV и бусов. Балансируем на стенде с точностью до грамма и затягиваем болты динамометрическим ключом по норме производителя — колесо не бьёт и не открутится.',
      et: 'Hooajaline rehvivahetus ja rehvitööd R13–R21 sõiduautodele, maasturitele ja kaubikutele. Tasakaalustame grammi täpsusega ning pingutame poldid momentvõtmega tootja normi järgi — ratas ei vibreeri ega tule lahti.',
    },
    includes: {
      ru: ['Снятие и установка колёс', 'Демонтаж и монтаж шин', 'Балансировка на стенде', 'Проверка давления и датчиков TPMS', 'Затяжка динамометрическим ключом', 'Ремонт проколов'],
      et: ['Rataste mahavõtmine ja paigaldus', 'Rehvide montaaž velgedele', 'Tasakaalustamine stendil', 'Rehvirõhu ja TPMS-andurite kontroll', 'Poltide pingutamine momentvõtmega', 'Rehviaukude parandus'],
    },
    duration: { ru: '25–50 мин', et: '25–50 min' },
    priceTab: 'tires',
  },
  {
    id: 'storage',
    tag: { ru: 'Хранение', et: 'Rehvihotell' },
    icon: 'stack',
    photo: 'storageWide',
    price: 30,
    minutes: 15,
    unit: { ru: 'за сезон', et: 'hooaeg' },
    name: { ru: 'Хранение шин', et: 'Rehvihotell' },
    short: {
      ru: 'Тёплый сухой склад, мойка и фотоотчёт перед хранением. Напомним о сезоне по SMS.',
      et: 'Soe ja kuiv ladu, pesu ja fotoaruanne enne hoiustamist. Hooaja algusest anname SMS-iga teada.',
    },
    text: {
      ru: 'Не нужно возить колёса в багажнике и занимать балкон. Принимаем комплект при смене шин, моем, проверяем протектор и диски, фотографируем и храним до следующего сезона.',
      et: 'Pole vaja rattaid pagasiruumis vedada ega rõdul hoida. Võtame komplekti vastu rehvivahetuse käigus, peseme, kontrollime mustrit ja velgi, pildistame ning hoiame järgmise hooajani.',
    },
    includes: {
      ru: ['Мойка и сушка колёс', 'Проверка протектора и дисков', 'Фотоотчёт состояния', 'Маркировка и чехлы', 'Склад +5…+20 °C', 'Страховка комплекта'],
      et: ['Rataste pesu ja kuivatamine', 'Mustri ja velgede kontroll', 'Fotoaruanne seisukorrast', 'Märgistus ja kotid', 'Ladu +5…+20 °C', 'Komplekti kindlustus'],
    },
    duration: { ru: '10 мин на приёмку', et: 'vastuvõtt 10 min' },
    priceTab: 'tires',
  },
  {
    id: 'diagnostics',
    tag: { ru: 'Диагностика', et: 'Diagnostika' },
    icon: 'scan',
    photo: 'diagnostics',
    price: 29,
    minutes: 45,
    quick: { ru: 'Диагностика', et: 'Diagnostika' },
    name: { ru: 'Компьютерная диагностика', et: 'Arvutidiagnostika' },
    short: {
      ru: 'Читаем ошибки всех блоков, смотрим параметры в движении и объясняем, что срочно, а что подождёт.',
      et: 'Loeme kõigi juhtplokkide vead, vaatame parameetreid sõidu ajal ja selgitame, mis on kiire ja mis võib oodata.',
    },
    text: {
      ru: 'Горит Check Engine, машина дёргается или растёт температура — подключаем дилерские и мультимарочные сканеры, смотрим живые данные и проверяем механику. На руки — понятный отчёт с приоритетами и ценой ремонта.',
      et: 'Põleb Check Engine, auto jõnksutab või temperatuur tõuseb — ühendame margi- ja multimargiskännerid, vaatame reaalajas andmeid ja kontrollime mehaanikat. Kaasa saate selge aruande prioriteetide ja remondi hinnaga.',
    },
    includes: {
      ru: ['Чтение и расшифровка ошибок', 'Живые параметры двигателя и АКПП', 'Проверка АКБ, стартера и генератора', 'Тест-драйв с мастером', 'Отчёт с приоритетами и сметой'],
      et: ['Veakoodide lugemine ja selgitus', 'Mootori ja automaatkasti parameetrid', 'Aku, starteri ja generaatori kontroll', 'Proovisõit koos meistriga', 'Aruanne prioriteetide ja hinnapakkumisega'],
    },
    duration: { ru: '30–60 мин', et: '30–60 min' },
    priceTab: 'diagnostics',
  },
  {
    id: 'maintenance',
    tag: { ru: 'ТО', et: 'Hooldus' },
    icon: 'drop',
    photo: 'maintenance',
    price: 25,
    minutes: 60,
    quick: { ru: 'ТО', et: 'Hooldus' },
    name: { ru: 'ТО и замена масла', et: 'Hooldus ja õlivahetus' },
    short: {
      ru: 'Масло с допуском производителя, фильтры, жидкости и проверка по чек-листу из 30 пунктов.',
      et: 'Tootja heakskiiduga õli, filtrid, vedelikud ja kontroll 30-punktilise kontrollnimekirja järgi.',
    },
    text: {
      ru: 'Обслуживаем по регламенту производителя и сохраняем гарантию на новые авто: масла с нужным допуском, оригинальные или OEM-фильтры. Делаем отметку в сервисной книжке или в электронной истории.',
      et: 'Hooldame tootja hooldusgraafiku järgi ja säilitame uue auto garantii: nõutud heakskiiduga õlid, originaal- või OEM-filtrid. Teeme märke hooldusraamatusse või elektroonilisse hooldusajalukku.',
    },
    includes: {
      ru: ['Замена масла и масляного фильтра', 'Воздушный и салонный фильтры', 'Проверка и долив жидкостей', 'Чек-лист из 30 пунктов', 'Сброс сервисного интервала', 'Отметка в сервисной книжке'],
      et: ['Õli ja õlifiltri vahetus', 'Õhu- ja salongifilter', 'Vedelike kontroll ja lisamine', '30-punktiline kontrollnimekiri', 'Hooldusintervalli nullimine', 'Märge hooldusraamatusse'],
    },
    duration: { ru: '45–90 мин', et: '45–90 min' },
    priceTab: 'maintenance',
  },
  {
    id: 'repair',
    tag: { ru: 'Ремонт', et: 'Remont' },
    icon: 'wrench',
    photo: 'repair',
    price: 45,
    minutes: 60,
    unit: { ru: 'нормо-час', et: 'normtund' },
    quick: { ru: 'Ремонт', et: 'Remont' },
    name: { ru: 'Слесарный ремонт', et: 'Remonditööd' },
    short: {
      ru: 'Ходовая, тормоза, сцепление, выхлоп и навесное двигателя. Смета — до начала работ.',
      et: 'Veermik, pidurid, sidur, väljalase ja mootori lisaseadmed. Hinnapakkumine enne töö algust.',
    },
    text: {
      ru: 'Сначала диагностика и смета, потом ремонт — только после вашего «да» в SMS. Старые детали показываем или отдаём, на все работы даём гарантию 12 месяцев.',
      et: 'Kõigepealt diagnostika ja hinnapakkumine, seejärel remont — alles pärast teie kinnitust SMS-iga. Vanad detailid näitame ette või anname kaasa, kõigile töödele kehtib 12-kuuline garantii.',
    },
    includes: {
      ru: ['Тормоза: колодки, диски, суппорты', 'Подвеска: амортизаторы, рычаги', 'Ступичные подшипники и ШРУСы', 'Сцепление и маховик', 'Выхлопная система', 'Ремни, ролики, помпа'],
      et: ['Pidurid: klotsid, kettad, sadulad', 'Vedrustus: amortisaatorid, õõtshoovad', 'Rummulaagrid ja veovõlli liigendid', 'Sidur ja hooratas', 'Väljalaskesüsteem', 'Rihmad, rullikud, veepump'],
    },
    duration: { ru: 'от 1 часа', et: 'alates 1 tunnist' },
    priceTab: 'repair',
  },
  {
    id: 'inspection',
    tag: { ru: 'Техосмотр', et: 'Ülevaatus' },
    icon: 'clipboard',
    photo: 'inspection',
    price: 39,
    minutes: 50,
    name: { ru: 'Подготовка к техосмотру', et: 'Ülevaatuseks ettevalmistus' },
    short: {
      ru: 'Проверяем по 40 пунктам, устраняем замечания и при желании сами отвезём на техосмотр.',
      et: 'Kontrollime 40 punkti järgi, kõrvaldame puudused ja soovi korral viime auto ise ülevaatusele.',
    },
    text: {
      ru: 'Пройдите техосмотр с первого раза. Проверяем всё, на что смотрит инспектор: свет и регулировку фар, тормоза, люфты подвески, выхлоп, стёкла и номерные знаки. Нашли замечания — сразу называем цену.',
      et: 'Läbige ülevaatus esimese korraga. Kontrollime kõike, mida ülevaataja vaatab: tuled ja esitulede reguleerimine, pidurid, vedrustuse lõtkud, väljalase, klaasid ja numbrimärgid. Kui leiame puudusi, ütleme kohe hinna.',
    },
    includes: {
      ru: ['Проверка по 40 пунктам', 'Регулировка света фар', 'Тормоза и стояночный тормоз', 'Люфты подвески и рулевого', 'Выхлоп и утечки', 'Отвезём на техосмотр — по желанию'],
      et: ['Kontroll 40 punkti järgi', 'Esitulede reguleerimine', 'Pidurid ja seisupidur', 'Vedrustuse ja rooliseadme lõtkud', 'Väljalase ja lekked', 'Viime ülevaatusele — soovi korral'],
    },
    duration: { ru: '40–60 мин', et: '40–60 min' },
    priceTab: 'diagnostics',
  },
];

// Три быстрые кнопки в hero
export const quickServices = ['tires', 'diagnostics', 'repair'];
// Услуги в виджете записи на главной
export const widgetServices = ['tires', 'diagnostics', 'maintenance', 'repair'];

// ── Калькулятор шиномонтажа ─────────────────────────────────────────────────
// Цена за 4 колеса с НДС. Индексы совпадают с radii.
export const tirePrices = {
  radii: [13, 14, 15, 16, 17, 18, 19, 20, 21],
  full: {
    car: [35, 37, 40, 44, 49, 55, 62, 69, 77],
    suv: [42, 44, 48, 53, 59, 66, 74, 82, 91],
    van: [46, 49, 53, 59, 66, 73, 81, 90, 99],
  },
  swap: {
    car: [25, 25, 27, 29, 32, 35, 39, 43, 47],
    suv: [29, 30, 32, 35, 38, 42, 46, 50, 55],
    van: [32, 33, 35, 38, 42, 46, 51, 56, 61],
  },
  // за 1 колесо
  extras: { lowprofile: 4, wash: 2, disposal: 2.5 },
  // хранение за сезон, группы: R13–R16, R17–R18, R19–R21
  storage: { tires: [30, 35, 40], wheels: [35, 40, 45], bigCarAdd: 5 },
};

// ── Прайс-лист (вкладки) ────────────────────────────────────────────────────
// [название, время, цена, «от»?, единица?]
const P = (ru, et, time, price, from = false, unit = null) => ({ name: { ru, et }, time, price, from, unit });
const T = (ru, et = ru) => ({ ru, et });

export const priceTabs = [
  {
    id: 'tires',
    icon: 'tire',
    label: T('Шины', 'Rehvid'),
    rows: [
      P('Смена колёс на дисках, легковой', 'Rataste vahetus velgedel, sõiduauto', T('25 мин', '25 min'), 25, true, T('4 шт.', '4 tk')),
      P('Шиномонтаж с балансировкой, легковой', 'Rehvitöö koos tasakaalustamisega, sõiduauto', T('40 мин', '40 min'), 35, true, T('4 шт.', '4 tk')),
      P('Шиномонтаж с балансировкой, SUV', 'Rehvitöö koos tasakaalustamisega, maastur', T('50 мин', '50 min'), 42, true, T('4 шт.', '4 tk')),
      P('Шиномонтаж с балансировкой, бус', 'Rehvitöö koos tasakaalustamisega, kaubik', T('55 мин', '55 min'), 46, true, T('4 шт.', '4 tk')),
      P('Балансировка колеса', 'Ratta tasakaalustamine', T('5 мин', '5 min'), 6, false, T('1 шт.', '1 tk')),
      P('Ремонт прокола', 'Rehviaugu parandus', T('20 мин', '20 min'), 15, true),
      P('Правка литого диска', 'Valuvelje õgvendamine', T('60 мин', '60 min'), 35, true),
      P('Программирование датчиков TPMS', 'TPMS-andurite programmeerimine', T('15 мин', '15 min'), 15, true),
      P('Хранение шин, сезон', 'Rehvihotell, hooaeg', T('—', '—'), 30, true, T('4 шт.', '4 tk')),
      P('Утилизация шины', 'Rehvi utiliseerimine', T('—', '—'), 2.5, false, T('1 шт.', '1 tk')),
    ],
  },
  {
    id: 'maintenance',
    icon: 'drop',
    label: T('ТО', 'Hooldus'),
    rows: [
      P('Замена масла и масляного фильтра', 'Õli ja õlifiltri vahetus', T('30 мин', '30 min'), 25),
      P('Замена воздушного фильтра', 'Õhufiltri vahetus', T('10 мин', '10 min'), 8),
      P('Замена салонного фильтра', 'Salongifiltri vahetus', T('15 мин', '15 min'), 10),
      P('Замена тормозной жидкости', 'Pidurivedeliku vahetus', T('40 мин', '40 min'), 35),
      P('Замена охлаждающей жидкости', 'Jahutusvedeliku vahetus', T('45 мин', '45 min'), 40, true),
      P('Замена свечей зажигания', 'Süüteküünalde vahetus', T('30 мин', '30 min'), 30, true),
      P('Замена масла в АКПП (частичная)', 'Automaatkasti õlivahetus (osaline)', T('60 мин', '60 min'), 55, true),
      P('ТО по регламенту производителя', 'Hooldus tootja graafiku järgi', T('1,5 ч', '1,5 h'), 79, true),
      P('Замена ремня ГРМ с роликами', 'Hammasrihma vahetus koos rullikutega', T('3 ч', '3 h'), 190, true),
    ],
  },
  {
    id: 'repair',
    icon: 'wrench',
    label: T('Ремонт', 'Remont'),
    rows: [
      P('Нормо-час слесарного ремонта', 'Remonditöö normtund', T('1 ч', '1 h'), 45),
      P('Замена тормозных колодок, ось', 'Piduriklotside vahetus, sild', T('40 мин', '40 min'), 35, true),
      P('Замена дисков и колодок, ось', 'Piduriketaste ja -klotside vahetus, sild', T('1,5 ч', '1,5 h'), 65, true),
      P('Замена амортизатора', 'Amortisaatori vahetus', T('1 ч', '1 h'), 45, true, T('1 шт.', '1 tk')),
      P('Замена рычага подвески', 'Õõtshoova vahetus', T('1 ч', '1 h'), 40, true),
      P('Замена ступичного подшипника', 'Rummulaagri vahetus', T('1,5 ч', '1,5 h'), 60, true),
      P('Развал-схождение', 'Rataste reguleerimine (sillastend)', T('45 мин', '45 min'), 49),
      P('Ремонт выхлопной системы', 'Väljalaskesüsteemi remont', T('1 ч', '1 h'), 40, true),
      P('Замена сцепления', 'Siduri vahetus', T('4–6 ч', '4–6 h'), 280, true),
      P('Замена аккумулятора', 'Aku vahetus', T('15 мин', '15 min'), 10),
    ],
  },
  {
    id: 'diagnostics',
    icon: 'scan',
    label: T('Диагностика', 'Diagnostika'),
    rows: [
      P('Компьютерная диагностика', 'Arvutidiagnostika', T('30 мин', '30 min'), 29),
      P('Расширенная диагностика двигателя', 'Mootori laiendatud diagnostika', T('1–2 ч', '1–2 h'), 59, true),
      P('Диагностика ходовой', 'Veermiku diagnostika', T('30 мин', '30 min'), 19),
      P('Подготовка к техосмотру, 40 пунктов', 'Ülevaatuseks ettevalmistus, 40 punkti', T('45 мин', '45 min'), 39),
      P('Проверка авто перед покупкой', 'Auto kontroll enne ostu', T('1 ч', '1 h'), 59),
      P('Проверка и заправка кондиционера', 'Kliimaseadme kontroll ja täitmine', T('45 мин', '45 min'), 49, true),
      P('Проверка аккумулятора и зарядки', 'Aku ja laadimissüsteemi kontroll', T('10 мин', '10 min'), 0),
    ],
  },
];

// ── Отзывы (вымышленные) ────────────────────────────────────────────────────
export const reviews = [
  {
    name: 'Андрей К.',
    car: 'Škoda Octavia',
    service: 'tires',
    when: { ru: '2 недели назад', et: '2 nädalat tagasi' },
    text: {
      ru: 'Записался вечером через сайт на 8 утра. Приехал — бокс свободен, через 35 минут уехал на зимней резине. Цена как на сайте, без сюрпризов.',
      et: 'Broneerisin õhtul veebis aja kella kaheksaks. Kohale jõudes oli boks vaba ja 35 minuti pärast sõitsin juba talverehvidega minema. Hind sama mis kodulehel, üllatusteta.',
    },
  },
  {
    name: 'Marika T.',
    car: 'Toyota RAV4',
    service: 'diagnostics',
    when: { ru: 'месяц назад', et: 'kuu aega tagasi' },
    text: {
      ru: 'Горел Check Engine, в другом сервисе предложили менять катализатор за 900 €. Здесь нашли треснувший патрубок и заменили за 60 €. Теперь только сюда.',
      et: 'Põles Check Engine ja teises töökojas pakuti katalüsaatori vahetust 900 € eest. Siin leiti mõranenud voolik ja vahetati 60 € eest. Nüüd käin ainult siin.',
    },
  },
  {
    name: 'Сергей В.',
    car: 'Ford Transit',
    service: 'repair',
    when: { ru: '3 недели назад', et: '3 nädalat tagasi' },
    text: {
      ru: 'Обслуживаем здесь два рабочих буса. Счёт на фирму, смета в SMS до начала работ, машины не простаивают. Удобно, что можно записаться на 8:00.',
      et: 'Hooldame siin kahte töökaubikut. Arve firmale, hinnapakkumine SMS-iga enne töö algust ja autod ei seisa. Mugav, et saab broneerida kella kaheksaks.',
    },
  },
  {
    name: 'Olga S.',
    car: 'Volkswagen Touran',
    service: 'storage',
    when: { ru: '2 месяца назад', et: '2 kuud tagasi' },
    text: {
      ru: 'Второй год храню колёса здесь. Сами напоминают по SMS, когда пора менять, колёса возвращают чистыми и с фото протектора.',
      et: 'Hoian rattaid siin teist aastat. Ise tuletavad SMS-iga meelde, millal on vahetuse aeg, ja rattad tulevad tagasi puhtana koos mustri fotoga.',
    },
  },
  {
    name: 'Kristjan M.',
    car: 'BMW 320d',
    service: 'inspection',
    when: { ru: 'неделю назад', et: 'nädal tagasi' },
    text: {
      ru: 'Подготовили к техосмотру — прошёл с первого раза. Честно сказали, что менять сейчас, а что может подождать до весны.',
      et: 'Valmistasid auto ülevaatuseks ette ja see läks esimese korraga läbi. Öeldi ausalt, mida vahetada kohe ja mis võib kevadeni oodata.',
    },
  },
  {
    name: 'Наталья Ж.',
    car: 'Kia Ceed',
    service: 'maintenance',
    when: { ru: '5 дней назад', et: '5 päeva tagasi' },
    text: {
      ru: 'Удобно, что сразу видно свободные окна и цену. Пока меняли масло — кофе и Wi-Fi в зоне ожидания. Всё заняло 40 минут.',
      et: 'Mugav, et vabad ajad ja hind on kohe näha. Õlivahetuse ajal sain ooteruumis kohvi juua ja WiFi-t kasutada. Kõik võttis 40 minutit.',
    },
  },
];

export const brands = [
  'Toyota', 'Volkswagen', 'Škoda', 'Audi', 'BMW', 'Mercedes-Benz', 'Volvo', 'Ford',
  'Opel', 'Renault', 'Peugeot', 'Citroën', 'Nissan', 'Hyundai', 'Kia', 'Mazda',
  'Honda', 'Lexus', 'Subaru', 'Mitsubishi', 'Seat', 'Dacia', 'Suzuki', 'Lada',
];

// ── Почему мы ───────────────────────────────────────────────────────────────
export const whyUs = [
  {
    icon: 'euro',
    title: { ru: 'Цена — до начала работ', et: 'Hind enne töö algust' },
    text: {
      ru: 'Смета в SMS, ремонтируем только после вашего «да». Никаких «а ещё мы нашли…» на кассе.',
      et: 'Hinnapakkumine SMS-iga, remondime alles pärast teie nõusolekut. Kassas üllatusi ei ole.',
    },
  },
  {
    icon: 'shield',
    title: { ru: 'Гарантия 12 месяцев', et: '12-kuuline garantii' },
    text: {
      ru: 'На все работы — 12 месяцев или 20 000 км. На запчасти — гарантия производителя.',
      et: 'Kõigile töödele 12 kuud või 20 000 km. Varuosadele kehtib tootja garantii.',
    },
  },
  {
    icon: 'camera',
    title: { ru: 'Фото заменённых деталей', et: 'Vahetatud detailide fotod' },
    text: {
      ru: 'Показываем, что заменили и почему. Старые детали по желанию отдаём.',
      et: 'Näitame, mida vahetasime ja miks. Vanad detailid anname soovi korral kaasa.',
    },
  },
  {
    icon: 'coffee',
    title: { ru: '4 бокса — без очередей', et: '4 boksi — järjekorrata' },
    text: {
      ru: 'Запись на точное время, а не «приезжайте к обеду». В зоне ожидания — кофе и Wi-Fi.',
      et: 'Broneering kindlaks kellaajaks, mitte „tulge lõuna paiku“. Ooteruumis on kohv ja WiFi.',
    },
  },
];

// ── Как это работает ────────────────────────────────────────────────────────
export const howSteps = [
  {
    icon: 'calendar',
    title: { ru: 'Запишитесь онлайн', et: 'Broneerige veebis' },
    text: {
      ru: 'Выберите услугу и свободное время — это займёт минуту. Звонить не нужно.',
      et: 'Valige teenus ja vaba aeg — see võtab minuti. Helistada pole vaja.',
    },
  },
  {
    icon: 'sms',
    title: { ru: 'Получите SMS', et: 'Saate SMS-i' },
    text: {
      ru: 'Подтверждение придёт сразу, напоминание — за день до визита.',
      et: 'Kinnitus tuleb kohe, meeldetuletus päev enne külastust.',
    },
  },
  {
    icon: 'wrench',
    title: { ru: 'Приезжайте — бокс ждёт', et: 'Tulge — boks ootab' },
    text: {
      ru: 'Без очереди. Если нужны дополнительные работы, сначала согласуем цену.',
      et: 'Ilma järjekorrata. Kui on vaja lisatöid, lepime enne hinna kokku.',
    },
  },
  {
    icon: 'shield',
    title: { ru: 'Заберите авто', et: 'Võtke auto vastu' },
    text: {
      ru: 'Оплата картой или наличными, гарантия 12 месяцев на все работы.',
      et: 'Tasumine kaardi või sularahaga, kõigile töödele 12-kuuline garantii.',
    },
  },
];

// ── Хранение шин ────────────────────────────────────────────────────────────
export const storageFeatures = [
  {
    icon: 'thermo',
    title: { ru: '+5…+20 °C круглый год', et: '+5…+20 °C aasta ringi' },
    text: {
      ru: 'Отапливаемый сухой склад без прямого солнца и озона — резина не дубеет и не трескается.',
      et: 'Köetav kuiv ladu ilma otsese päikese ja osoonita — kumm ei kõvene ega pragune.',
    },
  },
  {
    icon: 'wash',
    title: { ru: 'Мойка и сушка', et: 'Pesu ja kuivatamine' },
    text: {
      ru: 'Моем колёса перед хранением — соль и грязь не разъедают резину и диски.',
      et: 'Peseme rattad enne hoiustamist — sool ja muda ei kahjusta kummi ega velgi.',
    },
  },
  {
    icon: 'camera',
    title: { ru: 'Фото и проверка', et: 'Foto ja kontroll' },
    text: {
      ru: 'Измеряем протектор, фотографируем состояние и присылаем отчёт в SMS.',
      et: 'Mõõdame mustri sügavuse, pildistame seisukorra ja saadame aruande SMS-iga.',
    },
  },
  {
    icon: 'tag',
    title: { ru: 'Маркировка', et: 'Märgistus' },
    text: {
      ru: 'Каждое колесо в чехле с биркой: номер авто, позиция на машине, дата.',
      et: 'Iga ratas on kotis sildiga: auto number, asukoht autol ja kuupäev.',
    },
  },
  {
    icon: 'shield',
    title: { ru: 'Страховка', et: 'Kindlustus' },
    text: {
      ru: 'Комплект застрахован на всё время хранения — до 2 000 €.',
      et: 'Komplekt on kogu hoiustamise ajaks kindlustatud kuni 2000 € ulatuses.',
    },
  },
  {
    icon: 'sms',
    title: { ru: 'Напомним о сезоне', et: 'Tuletame hooaega meelde' },
    text: {
      ru: 'Пришлём SMS, когда пора менять шины, и предложим свободное время.',
      et: 'Saadame SMS-i, kui on aeg rehve vahetada, ja pakume vaba aega.',
    },
  },
];

export const storageSteps = [
  {
    title: { ru: 'Оставьте заявку', et: 'Jätke päring' },
    text: {
      ru: 'Онлайн или по телефону. Подберём время для смены шин.',
      et: 'Veebis või telefoni teel. Leiame rehvivahetuseks sobiva aja.',
    },
  },
  {
    title: { ru: 'Приезжайте на смену', et: 'Tulge rehvivahetusele' },
    text: {
      ru: 'Снимем сезонный комплект, помоем, проверим и упакуем.',
      et: 'Võtame hooajakomplekti maha, peseme, kontrollime ja pakime.',
    },
  },
  {
    title: { ru: 'Новый сезон — колёса готовы', et: 'Uus hooaeg — rattad on valmis' },
    text: {
      ru: 'Напомним по SMS и подготовим комплект к вашему приезду.',
      et: 'Tuletame SMS-iga meelde ja paneme komplekti teie tulekuks valmis.',
    },
  },
];

export const storageFaq = [
  {
    q: { ru: 'Что будет, если колёса повредятся на складе?', et: 'Mis saab, kui rattad laos kahjustuvad?' },
    a: {
      ru: 'Каждый комплект застрахован на сумму до 2 000 €. Состояние фиксируем на фото при приёмке, так что спорных ситуаций не бывает.',
      et: 'Iga komplekt on kindlustatud kuni 2000 € ulatuses. Seisukorra fikseerime vastuvõtul fotodega, nii et vaidlusi ei teki.',
    },
  },
  {
    q: { ru: 'Можно забрать колёса раньше?', et: 'Kas rattad saab varem kätte?' },
    a: {
      ru: 'Да, в любой рабочий день. Предупредите за сутки — подготовим комплект, чтобы вы не ждали.',
      et: 'Jah, igal tööpäeval. Andke ööpäev ette teada — paneme komplekti valmis, et te ei peaks ootama.',
    },
  },
  {
    q: { ru: 'Есть скидка, если менять шины у вас?', et: 'Kas teil rehve vahetades on soodustus?' },
    a: {
      ru: 'Да: при смене шин в AutoPunkt хранение на сезон дешевле на 10 %. Скидка считается автоматически.',
      et: 'Jah: kui vahetate rehvid AutoPunktis, on hooaja hoiustamine 10 % soodsam. Soodustus arvestatakse automaatselt.',
    },
  },
];

// ── FAQ (контакты) ──────────────────────────────────────────────────────────
export const faq = [
  {
    q: { ru: 'Какая гарантия на работы?', et: 'Milline garantii töödele kehtib?' },
    a: {
      ru: 'На все работы — 12 месяцев или 20 000 км, что наступит раньше. На запчасти действует гарантия производителя, обычно 1–2 года. Если что-то пошло не так, просто позвоните — разберёмся без бюрократии.',
      et: 'Kõigile töödele kehtib 12 kuud või 20 000 km — kumb saabub varem. Varuosadele kehtib tootja garantii, tavaliselt 1–2 aastat. Kui midagi läks valesti, helistage — lahendame asja ilma bürokraatiata.',
    },
  },
  {
    q: { ru: 'Можно приехать со своими запчастями?', et: 'Kas võin tulla oma varuosadega?' },
    a: {
      ru: 'Да, установим запчасти клиента. В этом случае гарантия распространяется только на работу, а не на сами детали. Если сомневаетесь в качестве — подскажем, что купить, или подберём сами.',
      et: 'Jah, paigaldame kliendi varuosad. Sel juhul kehtib garantii ainult tööle, mitte detailidele. Kui kahtlete kvaliteedis, anname nõu, mida osta, või hangime osad ise.',
    },
  },
  {
    q: { ru: 'Как можно оплатить?', et: 'Kuidas saab tasuda?' },
    a: {
      ru: 'Банковской картой, Apple Pay и Google Pay, наличными или переводом по счёту. Для фирм — счёт с отсрочкой платежа по договору.',
      et: 'Pangakaardiga, Apple Pay ja Google Pay kaudu, sularahas või arvega ülekandega. Ettevõtetele lepingu alusel arve maksetähtajaga.',
    },
  },
  {
    q: { ru: 'Сколько длится смена шин?', et: 'Kui kaua rehvivahetus kestab?' },
    a: {
      ru: 'Смена колёс на дисках — около 25 минут, шиномонтаж с балансировкой — 40–50 минут. По записи — без ожидания в очереди.',
      et: 'Rataste vahetus velgedel võtab umbes 25 minutit, rehvitöö koos tasakaalustamisega 40–50 minutit. Broneeringuga ilma järjekorras ootamata.',
    },
  },
  {
    q: { ru: 'Нужно ли записываться заранее?', et: 'Kas aeg tuleb ette broneerida?' },
    a: {
      ru: 'В сезон смены шин (октябрь–ноябрь и март–апрель) лучше за 3–7 дней. В остальное время часто есть окна на сегодня или завтра. Без записи примем, если есть свободный бокс.',
      et: 'Rehvivahetuse hooajal (oktoober–november ja märts–aprill) soovitame broneerida 3–7 päeva ette. Muul ajal on sageli vabu aegu samaks või järgmiseks päevaks. Ilma broneeringuta võtame vastu, kui boks on vaba.',
    },
  },
  {
    q: { ru: 'Можно оставить машину на день?', et: 'Kas auto saab päevaks jätta?' },
    a: {
      ru: 'Да. Есть охраняемая стоянка, ключи принимаем в рабочее время. Пришлём SMS, когда авто будет готово.',
      et: 'Jah. Meil on valvega parkla ja võtmed võtame vastu tööajal. Saadame SMS-i, kui auto on valmis.',
    },
  },
  {
    q: { ru: 'Работаете с юридическими лицами?', et: 'Kas teenindate ettevõtteid?' },
    a: {
      ru: 'Да: договор, счёт с отсрочкой, обслуживание автопарка без очереди и единая история по каждой машине.',
      et: 'Jah: leping, arve maksetähtajaga, autopargi teenindamine eelisjärjekorras ja iga auto ühtne hooldusajalugu.',
    },
  },
];
