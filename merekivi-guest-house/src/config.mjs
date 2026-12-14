// Site configuration: everything that is not text. Text lives in src/i18n/*.mjs.
// To reuse the template for a real client: change siteUrl, contact, rooms, prices and images.
export default {
  siteUrl: 'https://merekivi-demo.netlify.app', // production URL (canonical, hreflang, sitemap, Open Graph)
  defaultLang: 'ru', // served at the site root; other languages live in /et/ and /en/
  langs: ['ru', 'et', 'en'],
  lastmod: '2026-11-18',
  founded: 1934,

  contact: {
    phone: '+372 5555 0123',
    phoneHref: 'tel:+37255550123',
    email: 'hello@example.com',
    street: 'Luige tn 9',
    city: 'Narva-Jõesuu',
    zip: '29023',
    region: 'Ida-Viru maakond',
    country: 'EE',
    geo: { lat: 59.4597, lng: 28.0383 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Narva-J%C3%B5esuu',
    instagram: 'merekivi.stay',
    instagramUrl: 'https://www.instagram.com/',
    facebookUrl: 'https://www.facebook.com/'
  },
  checkIn: '15:00',
  checkOut: '12:00',
  rating: 4.9,
  reviewsCount: 214,

  // Pricing model (used by the build for "from" prices and by the browser for quotes)
  pricing: {
    weekendNights: [5, 6], // Friday and Saturday nights
    seasons: [
      { from: '06-01', to: '08-31', k: 1.25 }, // summer
      { from: '12-23', to: '12-31', k: 1.2 }, // Christmas & New Year
      { from: '01-01', to: '01-01', k: 1.2 }
    ],
    otaMarkup: 1.17, // what aggregators typically add (commission passed on to the guest)
    currency: 'EUR'
  },

  rooms: [
    { id: 'pine', page: 'room-pine.html', units: 3, size: 18, guests: 2, rate: { weekday: 69, weekend: 85 }, occupancy: 0.22,
      bed: { type: 'Queen', width: 160, count: 1 }, tags: ['couple'], view: 'forest',
      amenities: ['wifi', 'pine', 'shower', 'coffee', 'tv', 'desk', 'paw'],
      images: ['pine_1', 'pine_2', 'pine_3', 'pine_4'] },
    { id: 'wave', page: 'room-wave.html', units: 2, size: 24, guests: 3, rate: { weekday: 89, weekend: 105 }, occupancy: 0.26,
      bed: { type: 'King', width: 180, count: 1 }, tags: ['couple', 'sea'], view: 'sea',
      amenities: ['wifi', 'door', 'wave', 'bath', 'coffee', 'tv', 'robe', 'paw'],
      images: ['wave_1', 'wave_2', 'wave_3', 'wave_4'] },
    { id: 'dune', page: 'room-dune.html', units: 2, size: 34, guests: 4, rate: { weekday: 119, weekend: 139 }, occupancy: 0.2,
      bed: { type: 'Queen', width: 160, count: 1, extra: 2 }, tags: ['family'], view: 'garden',
      amenities: ['wifi', 'kitchen', 'kids', 'shower', 'tv', 'bike', 'paw'],
      images: ['dune_1', 'dune_2', 'dune_3', 'dune_4'] },
    { id: 'suite', page: 'room-suite.html', units: 1, size: 42, guests: 2, rate: { weekday: 149, weekend: 169 }, occupancy: 0.3,
      bed: { type: 'King', width: 180, count: 1 }, tags: ['couple', 'sauna', 'sea'], view: 'sea',
      amenities: ['wifi', 'sauna', 'bath', 'flame', 'door', 'wave', 'coffee', 'robe'],
      images: ['suite_1', 'suite_2', 'suite_3', 'suite_4', 'suite_5'] }
  ],

  // Extras on the booking form. unit: stay | night | item-night | item
  extras: [
    { id: 'breakfast', price: 0, included: true, icon: 'breakfast' },
    { id: 'roomBreakfast', price: 9, unit: 'night', kind: 'toggle', icon: 'tray' },
    { id: 'sauna', price: 35, unit: 'item', kind: 'stepper', max: 'nights', icon: 'sauna' },
    { id: 'lateCheckout', price: 25, unit: 'stay', kind: 'toggle', icon: 'clock' },
    { id: 'pet', price: 15, unit: 'item-night', kind: 'stepper', max: 2, icon: 'paw' },
    { id: 'flowers', price: 45, unit: 'stay', kind: 'toggle', icon: 'gift' },
    { id: 'bikes', price: 12, unit: 'item-night', kind: 'stepper', max: 4, icon: 'bike' }
  ],

  offers: [
    { id: 'romantic', room: 'suite', minNights: 2, include: ['roomBreakfast', 'flowers', 'lateCheckout'], roomDiscount: 0.1, image: 'offer_romantic', icon: 'heart' },
    { id: 'family', room: 'dune', minNights: 3, freeNightEvery: 4, include: ['bikes'], image: 'offer_family', icon: 'kids' },
    { id: 'early', minDaysAhead: 60, roomDiscount: 0.15, image: 'offer_early', icon: 'calendar' }
  ],

  // Direct-booking example on the home page
  directExample: { room: 'wave', nights: 3 }
};
