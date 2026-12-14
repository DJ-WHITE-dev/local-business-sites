// ─────────────────────────────────────────────────────────────────────────────
//  AutoPunkt — настройки демо-сайта.
//  Всё, что меняется под конкретного клиента (название, телефон, адрес, часы,
//  фирменный цвет), — здесь. После правки: `node build.mjs` → папка dist/.
// ─────────────────────────────────────────────────────────────────────────────

export default {
  name: 'AutoPunkt',
  legalName: 'AutoPunkt OÜ',      // вымышленное
  regCode: '16012345',            // вымышленный рег. код
  vatNumber: 'EE102345678',       // вымышленный KMKR

  // Адрес сайта без слэша в конце. Нужен для canonical, Open Graph и sitemap.
  // После деплоя на Netlify поменяйте на свой адрес и пересоберите.
  siteUrl: 'https://autopunkt-demo.netlify.app',

  // ВНИМАНИЕ: номер вымышленный. Перед показом клиенту поставьте свой.
  phone: '+37255501234',
  phoneDisplay: '+372 5550 1234',
  email: 'hello@example.com',

  address: {
    street: 'Tallinna mnt 41',
    city: 'Narva',
    zip: '20304',
    country: 'EE',
  },
  geo: { lat: 59.3801, lng: 28.1612 },

  founded: 2009,
  bays: 4,
  carsPerYear: 7500,
  rating: 4.9,
  reviewsCount: 612,
  avgTireChange: 35, // минут

  // Часы работы (по Таллину)
  hours: {
    weekdays: ['08:00', '19:00'], // Пн–Пт
    saturday: ['09:00', '16:00'], // Сб; воскресенье — выходной
  },
  // Начало первого и последнего слота онлайн-записи (часы, шаг 1 час)
  slots: {
    weekdays: [8, 18],
    saturday: [9, 15],
  },

  // Фирменный (сигнальный) цвет и цвет текста на нём
  brandColor: '#FFD60A',
  brandInk: '#0B0C0E',

  // Сезонный баннер. Поменяйте id — и баннер снова покажется тем, кто его закрыл.
  season: { show: true, id: 'tires-2026-autumn' },

  // true → <meta name="robots" content="noindex">, чтобы демо не попало в Google.
  // Lighthouse SEO при этом покажет ошибку «Page is blocked from indexing».
  noindex: true,
};
