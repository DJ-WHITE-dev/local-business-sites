// schema.org structured data
import { imgUrl, strip } from '../lib.mjs';

export function hotelJsonLd(ctx) {
  const { cfg, t } = ctx;
  const c = cfg.contact;
  return {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LodgingBusiness'],
    '@id': `${cfg.siteUrl}/#hotel`,
    name: 'Merekivi',
    alternateName: t.meta.hotelName,
    description: strip(t.meta.home.description),
    url: ctx.abs('index.html'),
    image: ['hero_sea', 'hero_room', 'hero_sauna'].map((s) => imgUrl(s, 1200, 800, { fm: 'jpg', q: 75 })),
    logo: `${cfg.siteUrl}/icon-512.png`,
    telephone: c.phone,
    email: c.email,
    address: { '@type': 'PostalAddress', streetAddress: c.street, addressLocality: c.city, postalCode: c.zip, addressRegion: c.region, addressCountry: c.country },
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.lat, longitude: c.geo.lng },
    hasMap: c.mapsUrl,
    checkinTime: cfg.checkIn,
    checkoutTime: cfg.checkOut,
    petsAllowed: true,
    numberOfRooms: cfg.rooms.reduce((s, r) => s + r.units, 0),
    priceRange: `€${Math.min(...cfg.rooms.map((r) => r.rate.weekday))}–€${Math.max(...cfg.rooms.map((r) => r.rate.weekend))}`,
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card',
    availableLanguage: ['ru', 'et', 'en'],
    amenityFeature: t.meta.amenityFeatures.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    containsPlace: cfg.rooms.map((r) => roomNode(ctx, r))
  };
}

function roomNode(ctx, r) {
  const rt = ctx.t.data.rooms[r.id];
  return {
    '@type': 'HotelRoom',
    name: strip(rt.name),
    url: ctx.abs(r.page),
    floorSize: { '@type': 'QuantitativeValue', value: r.size, unitCode: 'MTK' },
    occupancy: { '@type': 'QuantitativeValue', maxValue: r.guests },
    bed: { '@type': 'BedDetails', typeOfBed: r.bed.type, numberOfBeds: r.bed.count }
  };
}

export function roomJsonLd(ctx, r) {
  const rt = ctx.t.data.rooms[r.id];
  return {
    '@context': 'https://schema.org',
    ...roomNode(ctx, r),
    description: strip(rt.short),
    image: r.images.slice(0, 3).map((s) => imgUrl(s, 1200, 800, { fm: 'jpg', q: 75 })),
    amenityFeature: r.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: ctx.t.data.amenities[a], value: true })),
    containedInPlace: { '@id': `${ctx.cfg.siteUrl}/#hotel` }
  };
}

export function faqJsonLd(ctx) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ctx.t.data.faq.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } }))
  };
}
