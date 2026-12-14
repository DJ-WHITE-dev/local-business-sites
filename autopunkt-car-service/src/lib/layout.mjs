// Общие части страниц: <head>, баннер, шапка, меню, подвал, нижняя панель.
import site from '../config.mjs';
import { ui } from '../i18n.mjs';
import { services, faq } from '../data.mjs';
import { html, esc, jsonScript } from './html.mjs';
import { icon, logoMark } from './icons.mjs';
import { picture } from './img.mjs';

export const addressLine = () => `${site.address.street}, ${site.address.zip} ${site.address.city}`;
export const mapsLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${addressLine()}, Estonia`)}`;

// ── <head> ──────────────────────────────────────────────────────────────────
function head(ctx, page) {
  const { lang, t } = ctx;
  const other = lang === 'ru' ? 'et' : 'ru';
  const title = ctx.L(page.title);
  const desc = ctx.L(page.description);
  const canonical = ctx.abs(page.slug);
  const schema = [...(page.schema ? page.schema(ctx) : []), ...(page.slug !== 'index' ? [breadcrumbSchema(ctx, page)] : [])];
  const headScript = `(function(d){d.className=d.className.replace('no-js','js');try{if(localStorage.getItem('ap-banner-${site.season.id}'))d.className+=' no-banner'}catch(e){}})(document.documentElement)`;

  return html`<!doctype html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${site.noindex || page.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="ru" href="${ctx.abs(page.slug, 'ru')}">
<link rel="alternate" hreflang="et" href="${ctx.abs(page.slug, 'et')}">
<link rel="alternate" hreflang="x-default" href="${ctx.abs(page.slug, 'ru')}">
<meta name="theme-color" content="#0b0c0e">
<meta name="color-scheme" content="dark">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.siteUrl}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ctx.L({ ru: 'AutoPunkt — автосервис в Нарве', et: 'AutoPunkt — autoteenindus Narvas' }))}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${ui[other].locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${ctx.root('favicon.ico')}" sizes="32x32">
<link rel="icon" href="${ctx.root('icon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${ctx.root('apple-touch-icon.png')}">
<link rel="manifest" href="${ctx.root('site.webmanifest')}">
<script>${headScript}</script>
<link rel="preconnect" href="https://images.unsplash.com">
${Object.keys(ctx.ver.fonts).map((f) => `<link rel="preload" href="${ctx.asset(`fonts/${f}.woff2`)}?v=${ctx.ver.fonts[f]}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${ctx.asset('css/styles.css')}?v=${ctx.ver.css}">
<style>:root{--signal:${site.brandColor};--signal-ink:${site.brandInk}}</style>
<noscript><style>.season__close{display:none}</style></noscript>
<script src="${ctx.asset('js/app.js')}?v=${ctx.ver.js}" defer></script>
${schema.map((s) => `<script type="application/ld+json">${jsonScript(s)}</script>`)}
</head>`;
}

// ── schema.org ──────────────────────────────────────────────────────────────
export function businessSchema(ctx) {
  const L = ctx.L;
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${site.siteUrl}/#business`,
    name: site.name,
    legalName: site.legalName,
    description: L({
      ru: 'Автосервис в Нарве: шиномонтаж, хранение шин, компьютерная диагностика, ТО и ремонт. Онлайн-запись.',
      et: 'Autoteenindus Narvas: rehvitööd, rehvihotell, arvutidiagnostika, hooldus ja remont. Online-broneering.',
    }),
    url: ctx.abs('index'),
    image: `${site.siteUrl}/og.png`,
    logo: `${site.siteUrl}/icon-512.png`,
    telephone: site.phone,
    email: site.email,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card, Invoice',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: mapsLink(),
    areaServed: { '@type': 'City', name: 'Narva' },
    knowsLanguage: ['ru', 'et', 'en'],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: site.hours.weekdays[0], closes: site.hours.weekdays[1] },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: site.hours.saturday[0], closes: site.hours.saturday[1] },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: L({ ru: 'Услуги автосервиса', et: 'Autoteeninduse teenused' }),
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: L(s.name), description: L(s.short), url: ctx.abs('services') + '#' + s.id },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: s.price, priceCurrency: 'EUR' },
      })),
    },
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: ctx.abs('booking'),
        inLanguage: ctx.lang,
        actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'],
      },
      result: { '@type': 'Reservation', name: L({ ru: 'Запись на обслуживание', et: 'Hooldusaja broneering' }) },
    },
  };
}

export function faqSchema(ctx, items = faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: ctx.L(f.q),
      acceptedAnswer: { '@type': 'Answer', text: ctx.L(f.a) },
    })),
  };
}

function breadcrumbSchema(ctx, page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: ctx.t.breadcrumbHome, item: ctx.abs('index') },
      { '@type': 'ListItem', position: 2, name: ctx.L(page.crumb), item: ctx.abs(page.slug) },
    ],
  };
}

// ── Языковой переключатель ──────────────────────────────────────────────────
function langSwitch(ctx, page, extra = '') {
  return html`<nav class="lang${extra}" aria-label="${ctx.t.langLabel}">${['ru', 'et'].map((l) =>
    l === ctx.lang
      ? `<span aria-current="true" lang="${l}" title="${ui[l].langName}">${l.toUpperCase()}</span>`
      : `<a href="${ctx.alt(page.altSlug || page.slug)}" hreflang="${l}" lang="${l}" title="${ui[l].langName}" data-lang-alt>${l.toUpperCase()}</a>`,
  )}</nav>`;
}

// ── Сезонный баннер ─────────────────────────────────────────────────────────
function seasonBanner(ctx) {
  if (!site.season.show) return '';
  const s = ctx.t.season;
  return html`<aside class="season" data-season="${site.season.id}" aria-label="${esc(s.text)}">
  <div class="season__clip"><div class="container season__row">
    ${icon('tire', 'season__icon')}
    <p class="season__text"><b>${s.text}</b><span class="season__more"> · ${s.more}</span></p>
    <a class="season__link" href="${ctx.href('booking', '?service=tires')}">${s.link}${icon('arrow')}</a>
    <button class="season__close" type="button" data-season-close aria-label="${esc(s.close)}">${icon('close')}</button>
  </div></div>
</aside>`;
}

// ── Шапка ───────────────────────────────────────────────────────────────────
const NAV = ['services', 'prices', 'tire-storage', 'contacts'];
const navLabel = (t, slug) => ({ services: t.nav.services, prices: t.nav.prices, 'tire-storage': t.nav.storage, contacts: t.nav.contacts, booking: t.nav.booking, index: t.nav.home })[slug];

function header(ctx, page) {
  const { t } = ctx;
  return html`<header class="site-header" data-header>
  <div class="container header__inner">
    <a class="logo" href="${ctx.href('index')}">${logoMark()}<span class="logo__word">Auto<b>Punkt</b></span></a>
    <nav class="nav" aria-label="${ctx.L({ ru: 'Основное меню', et: 'Peamenüü' })}">
      ${NAV.map((slug) => `<a href="${ctx.href(slug)}"${page.slug === slug ? ' aria-current="page"' : ''}>${navLabel(t, slug)}</a>`)}
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="tel:${site.phone}">${icon('phone')}<span>${site.phoneDisplay}</span></a>
      ${langSwitch(ctx, page)}
      <a class="btn btn--primary btn--sm header__cta" href="${ctx.href('booking')}">${t.book}</a>
      <button class="burger" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="${t.menuOpen}">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>`;
}

function mobileMenu(ctx, page) {
  const { t } = ctx;
  const items = ['index', 'services', 'prices', 'tire-storage', 'booking', 'contacts'];
  return html`<div class="mmenu" id="mobile-menu" inert>
  <nav class="mmenu__nav" aria-label="${ctx.L({ ru: 'Меню', et: 'Menüü' })}">
    ${items.map((slug, i) => `<a href="${ctx.href(slug)}" style="--i:${i}"${page.slug === slug ? ' aria-current="page"' : ''}><span>${navLabel(t, slug)}</span>${icon('arrow')}</a>`)}
  </nav>
  <div class="mmenu__foot">
    <a class="btn btn--primary btn--lg btn--block" href="${ctx.href('booking')}">${icon('calendar')}${t.bookOnline}</a>
    <a class="btn btn--ghost btn--lg btn--block" href="tel:${site.phone}">${icon('phone')}${site.phoneDisplay}</a>
    <p class="mmenu__meta">${addressLine()} · ${t.hoursShort}</p>
    ${langSwitch(ctx, page, ' lang--lg')}
  </div>
</div>`;
}

// ── Часы работы ─────────────────────────────────────────────────────────────
export function hoursList(ctx) {
  const h = ctx.t.hours;
  const fmt = (a) => `${a[0]}–${a[1]}`;
  return html`<dl class="hours">
    <div><dt>${h.weekdays}</dt><dd>${fmt(site.hours.weekdays)}</dd></div>
    <div><dt>${h.saturday}</dt><dd>${fmt(site.hours.saturday)}</dd></div>
    <div><dt>${h.sunday}</dt><dd class="is-off">${h.closed}</dd></div>
  </dl>`;
}

export const openBadge = (ctx) =>
  `<p class="open-badge" data-open-now><span class="dot" aria-hidden="true"></span><span data-open-text>${ctx.t.openNowLoading}</span></p>`;

// ── Подвал ──────────────────────────────────────────────────────────────────
function footer(ctx) {
  const { t } = ctx;
  const f = t.footer;
  return html`<footer class="site-footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a class="logo" href="${ctx.href('index')}">${logoMark()}<span class="logo__word">Auto<b>Punkt</b></span></a>
        <p>${f.about}</p>
        <a class="btn btn--primary" href="${ctx.href('booking')}">${t.bookOnline}${icon('arrow')}</a>
      </div>
      <nav aria-label="${f.services}">
        <h2 class="footer__title">${f.services}</h2>
        <ul class="footer__list">
          ${services.map((s) => `<li><a href="${ctx.href('services', '#' + s.id)}">${ctx.L(s.name)}</a></li>`)}
        </ul>
      </nav>
      <nav aria-label="${f.clients}">
        <h2 class="footer__title">${f.clients}</h2>
        <ul class="footer__list">
          <li><a href="${ctx.href('prices')}">${t.nav.prices}</a></li>
          <li><a href="${ctx.href('booking')}">${t.nav.booking}</a></li>
          <li><a href="${ctx.href('tire-storage')}">${t.nav.storage}</a></li>
          <li><a href="${ctx.href('contacts', '#faq')}">${f.faq}</a></li>
          <li><a href="${ctx.href('contacts')}">${t.nav.contacts}</a></li>
        </ul>
      </nav>
      <div>
        <h2 class="footer__title">${f.contacts}</h2>
        <div class="footer__contact">
          <a href="tel:${site.phone}">${icon('phone')}<span>${site.phoneDisplay}</span></a>
          <a href="mailto:${site.email}">${icon('mail')}<span>${site.email}</span></a>
          <a href="${mapsLink()}" target="_blank" rel="noopener">${icon('pin')}<span>${addressLine()}</span></a>
        </div>
        <h2 class="footer__title" style="margin-top:28px">${f.hours}</h2>
        ${openBadge(ctx)}
        ${hoursList(ctx)}
      </div>
    </div>
    <div class="footer__bottom">
      <p>© ${ctx.year} ${site.legalName} · ${f.reg} ${site.regCode}</p>
      <p class="footer__demo">${f.demo}</p>
      <p>${f.photos}</p>
    </div>
  </div>
</footer>`;
}

// ── Нижняя панель на телефоне ───────────────────────────────────────────────
function mobileBar(ctx, page) {
  if (page.slug === 'booking') return '';
  return html`<div class="mbar">
  <a class="btn btn--ghost" href="tel:${site.phone}">${icon('phone')}${ctx.t.call}</a>
  <a class="btn btn--primary" href="${ctx.href('booking')}">${icon('calendar')}${ctx.t.book}</a>
</div>`;
}

// ── Общие блоки ─────────────────────────────────────────────────────────────
export function ctaSection(ctx, { title, text } = {}) {
  const { t } = ctx;
  return html`<section class="section--cta" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta reveal">
      <div>
        <h2 class="cta__title" id="cta-title">${title || t.cta.title}</h2>
        <p class="cta__text">${text || t.cta.text}</p>
      </div>
      <div class="cta__actions">
        <a class="btn btn--dark btn--lg" href="${ctx.href('booking')}">${t.bookOnline}${icon('arrow')}</a>
        <a class="btn btn--outline-dark btn--lg" href="tel:${site.phone}">${icon('phone')}${site.phoneDisplay}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function pageHero(ctx, page, { title, lead, photo, extra = '', compact = false }) {
  return html`<section class="page-hero${photo ? '' : ' page-hero--plain'}${compact ? ' page-hero--compact' : ''}" aria-labelledby="page-title">
  ${photo ? `<div class="page-hero__media">${picture(photo, ctx.lang, { priority: true, mobile: { widths: [480, 750, 960], ratio: 0.85 }, desktop: { widths: [1280, 1680, 2200], ratio: 2.4 } })}</div>` : ''}
  <div class="container">
    <nav class="crumbs" aria-label="${ctx.L({ ru: 'Навигационная цепочка', et: 'Asukoht saidil' })}">
      <ol><li><a href="${ctx.href('index')}">${ctx.t.breadcrumbHome}</a></li><li aria-current="page">${ctx.L(page.crumb)}</li></ol>
    </nav>
    <h1 class="page-hero__title" id="page-title">${title}</h1>
    ${lead ? `<p class="lead page-hero__lead">${lead}</p>` : ''}
    ${extra}
  </div>
</section>`;
}

// ── Документ целиком ────────────────────────────────────────────────────────
export function documentHtml(ctx, page, main) {
  return html`${head(ctx, page)}
<body class="page-${page.slug}${page.slug !== 'booking' ? ' has-mbar' : ''}${site.season.show ? ' has-season' : ''}">
<a class="skip-link" href="#main">${ctx.t.skip}</a>
${seasonBanner(ctx)}
${header(ctx, page)}
${mobileMenu(ctx, page)}
<main id="main" tabindex="-1">
${main}
</main>
${footer(ctx)}
${mobileBar(ctx, page)}
<script type="application/json" id="ap-data">${jsonScript(ctx.appData)}</script>
</body>
</html>
`;
}
