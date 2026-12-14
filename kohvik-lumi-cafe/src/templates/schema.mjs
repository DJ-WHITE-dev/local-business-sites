// Структурированные данные schema.org (JSON-LD)
import { site } from '../site.config.mjs';
import { absUrl, unsplash, mapsSearch, plain } from './helpers.mjs';
import { photos } from '../content/photos.mjs';
import { categories, dishes } from '../content/menu.mjs';
import { packages, faq } from '../content/catering.mjs';

const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const CAFE_ID = `${site.url}/#cafe`;
const SITE_ID = `${site.url}/#website`;
const DIET = { vegan: 'https://schema.org/VeganDiet', gf: 'https://schema.org/GlutenFreeDiet' };
const CUISINE = {
  ru: ['Европейская', 'Эстонская', 'Выпечка', 'Завтраки', 'Кофе'],
  et: ['Euroopa', 'Eesti', 'Küpsetised', 'Hommikusöök', 'Kohv'],
  en: ['European', 'Estonian', 'Bakery', 'Breakfast', 'Coffee'],
};

export function cafeNode({ lang, t }) {
  const a = site.address;
  return {
    '@type': ['CafeOrCoffeeShop', 'Bakery'],
    '@id': CAFE_ID,
    name: site.name,
    description: t.home.meta.desc,
    url: absUrl(lang, 'home'),
    image: [
      unsplash(photos.heroMain.id, 1200, 900, 80),
      unsplash(photos.bookingTable.id, 1200, 900, 80),
      unsplash(photos.bakeryShelf.id, 1200, 900, 80),
    ],
    logo: `${site.url}/assets/img/logo-512.png`,
    telephone: site.phoneHref,
    email: site.email,
    priceRange: site.priceRange,
    servesCuisine: CUISINE[lang],
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card',
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      postalCode: a.postal,
      addressLocality: a.city,
      addressRegion: a.region,
      addressCountry: a.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: mapsSearch(),
    openingHoursSpecification: [
      ...site.hours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days.map((d) => DAY[d]),
        opens: h.open,
        closes: h.close,
      })),
      ...site.special.map((s) => ({
        '@type': 'OpeningHoursSpecification',
        validFrom: s.date,
        validThrough: s.date,
        opens: s.closed ? '00:00' : s.open,
        closes: s.closed ? '00:00' : s.close,
      })),
    ],
    hasMenu: { '@id': `${absUrl(lang, 'menu')}#menu` },
    acceptsReservations: absUrl(lang, 'booking'),
    amenityFeature: t.contacts.amenities.map((x) => ({
      '@type': 'LocationFeatureSpecification',
      name: x.text,
      value: true,
    })),
    areaServed: ['Narva', 'Narva-Jõesuu', 'Sillamäe'].map((name) => ({ '@type': 'City', name })),
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: absUrl(lang, 'booking'),
        inLanguage: lang,
        actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'],
      },
      result: { '@type': 'FoodEstablishmentReservation', name: t.ui.book },
    },
  };
}

const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: site.langs,
  publisher: { '@id': CAFE_ID },
});

function pageNode({ lang, page, title, desc, type = 'WebPage', withCrumbs }) {
  const url = absUrl(lang, page);
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description: desc,
    inLanguage: lang,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': CAFE_ID },
    ...(withCrumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  };
}

function crumbsNode({ lang, page, t }) {
  const url = absUrl(lang, page);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.nav.home, item: absUrl(lang, 'home') },
      { '@type': 'ListItem', position: 2, name: t.nav[page], item: url },
    ],
  };
}

function menuNode({ lang, t, L }) {
  const url = absUrl(lang, 'menu');
  return {
    '@type': 'Menu',
    '@id': `${url}#menu`,
    name: `${t.menu.h1} — ${site.name}`,
    url,
    inLanguage: lang,
    hasMenuSection: categories.map((c) => ({
      '@type': 'MenuSection',
      name: L(c.name),
      description: L(c.desc),
      hasMenuItem: dishes
        .filter((d) => d.cat === c.id)
        .map((d) => {
          const diets = d.badges.filter((b) => DIET[b]).map((b) => DIET[b]);
          return {
            '@type': 'MenuItem',
            name: L(d.name),
            description: L(d.desc),
            image: unsplash(d.photo, 800, 600, 75),
            offers: { '@type': 'Offer', price: d.price.toFixed(2), priceCurrency: 'EUR' },
            ...(diets.length ? { suitableForDiet: diets.length === 1 ? diets[0] : diets } : {}),
          };
        }),
    })),
  };
}

function cateringNodes({ lang, t, L }) {
  const url = absUrl(lang, 'catering');
  return [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      serviceType: 'Catering',
      name: plain(t.catering.h1),
      description: t.catering.meta.desc,
      provider: { '@id': CAFE_ID },
      areaServed: ['Narva', 'Narva-Jõesuu', 'Sillamäe'].map((name) => ({ '@type': 'City', name })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: t.catering.packagesTitle,
        itemListElement: packages.map((p) => ({
          '@type': 'Offer',
          name: L(p.name),
          description: L(p.text),
          priceCurrency: 'EUR',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: p.price.toFixed(2),
            priceCurrency: 'EUR',
            unitText: p.unit === 'kg' ? t.units.kg : t.units.guest,
          },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: L(f.q),
        acceptedAnswer: { '@type': 'Answer', text: L(f.a) },
      })),
    },
  ];
}

/** Полный JSON-LD граф для страницы */
export function buildSchema(ctx, page, { title, desc }) {
  const graph = [cafeNode(ctx), websiteNode()];
  const crumbs = page !== 'home';
  const type = page === 'contacts' ? 'ContactPage' : 'WebPage';
  graph.push(pageNode({ ...ctx, page, title, desc, type, withCrumbs: crumbs }));
  if (crumbs) graph.push(crumbsNode({ ...ctx, page }));
  if (page === 'menu') graph.push(menuNode(ctx));
  if (page === 'catering') graph.push(...cateringNodes(ctx));
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  return `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`;
}
