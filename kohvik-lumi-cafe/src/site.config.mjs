// ─────────────────────────────────────────────────────────────
//  Kohvik Lumi — главные настройки сайта.
//  Меняйте данные здесь, затем запускайте `npm run build`.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Kohvik Lumi',
  // Боевой домен: используется в canonical, hreflang, sitemap и schema.org
  url: 'https://kohviklumi.ee',
  langs: ['ru', 'et', 'en'],
  defaultLang: 'ru',
  // true → <meta name="robots" content="noindex"> и Disallow в robots.txt
  // (удобно для публичного демо-хостинга). Включается флагом `npm run build:noindex`.
  noindex: process.argv.includes('--noindex') || process.env.LUMI_NOINDEX === '1',

  phone: '+372 5550 1234',
  phoneHref: '+37255501234',
  email: 'hello@example.com',
  address: {
    street: 'Puškini 10',
    postal: '20308',
    city: 'Narva',
    region: 'Ida-Viru maakond',
    country: 'EE',
  },
  geo: { lat: 59.3776, lng: 28.1937 },
  mapsQuery: 'Puškini 10, 20308 Narva, Estonia',
  social: {
    instagram: '#',
    facebook: '#',
  },
  priceRange: '€€',
  timezone: 'Europe/Tallinn',

  // Часы работы. Дни: 0 = понедельник … 6 = воскресенье
  hours: [
    { days: [0, 1, 2, 3, 4], open: '08:00', close: '20:00' },
    { days: [5], open: '09:00', close: '20:00' },
    { days: [6], open: '09:00', close: '18:00' },
  ],
  // Праздничный график (показывается, пока дата не прошла; учитывается в «Сейчас открыто»)
  special: [
    { date: '2026-12-24', open: '09:00', close: '15:00', label: { ru: 'Сочельник', et: 'Jõululaupäev', en: 'Christmas Eve' } },
    { date: '2026-12-25', closed: true, label: { ru: 'Рождество', et: 'Esimene jõulupüha', en: 'Christmas Day' } },
    { date: '2026-12-26', open: '10:00', close: '18:00', label: { ru: '2-й день Рождества', et: 'Teine jõulupüha', en: 'Boxing Day' } },
    { date: '2026-12-31', open: '09:00', close: '16:00', label: { ru: 'Новогодний вечер', et: 'Vana-aasta õhtu', en: 'New Year’s Eve' } },
    { date: '2027-01-01', closed: true, label: { ru: 'Новый год', et: 'Uusaasta', en: 'New Year’s Day' } },
  ],

  // Бизнес-ланч
  lunch: {
    days: [0, 1, 2, 3, 4],
    from: '11:00',
    to: '15:00',
    prices: { combo: 7.9, main: 6.4, soup: 3.2 },
  },

  // Бронь столика
  booking: {
    maxGuests: 12,
    slotStepMin: 30,
    lastSlotBeforeCloseMin: 60,
    daysAhead: 60,
  },
};
