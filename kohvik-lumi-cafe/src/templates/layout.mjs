import { site } from '../site.config.mjs';
import { PAGES, esc, emph, plain, fmtTime, absUrl, fill, unsplash, ext, mapsDirections } from './helpers.mjs';
import { icon, flake } from './icons.mjs';
import { photos } from '../content/photos.mjs';
import { buildSchema } from './schema.mjs';

const NAV_ORDER = ['home', 'menu', 'booking', 'catering', 'contacts'];

// Сжатый inline-скрипт в <head>: класс .js и день недели по Таллину (до первой отрисовки)
const HEAD_SCRIPT = `(function(d){var e=d.documentElement;e.classList.add('js');try{var w=new Intl.DateTimeFormat('en-GB',{timeZone:'${site.timezone}',weekday:'short'}).format(new Date());e.setAttribute('data-dow',{Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6}[w])}catch(x){e.setAttribute('data-dow',(new Date().getDay()+6)%7)}})(document);`;

export function logo(ctx, { href = PAGES.home, cls = '' } = {}) {
  return `<a class="logo${cls ? ' ' + cls : ''}" href="${href}">
  <span class="sr-only">${esc(ctx.t.ui.homeAria)}</span>
  <span class="logo__kicker" aria-hidden="true">kohvik</span>
  <span class="logo__word" aria-hidden="true">Lum<span class="logo__i">ı${flake({ size: 13, cls: 'logo__flake', stroke: 2.2 })}</span></span>
</a>`;
}

export function langSwitch(ctx, page, cls = '') {
  const { lang, t } = ctx;
  const names = { ru: 'Русский', et: 'Eesti', en: 'English' };
  return `<div class="lang${cls ? ' ' + cls : ''}" role="group" aria-label="${esc(t.ui.langLabel)}">${site.langs
    .map(
      (l) =>
        `<a class="lang__link" href="../${l}/${PAGES[page]}" hreflang="${l}" lang="${l}" data-lang-link="${l}"${l === lang ? ' aria-current="page"' : ''}><span aria-hidden="true">${l.toUpperCase()}</span><span class="sr-only">${names[l]}</span></a>`
    )
    .join('')}</div>`;
}

/** Строки «часы работы» по дням (для таблиц и подвала) */
export function hoursRows(lang) {
  const rows = [];
  for (let d = 0; d < 7; d++) {
    const h = site.hours.find((x) => x.days.includes(d));
    rows.push({ day: d, text: h ? `${fmtTime(h.open, lang)}–${fmtTime(h.close, lang)}` : null });
  }
  return rows;
}

export function hoursTable(ctx, caption) {
  const { lang, t } = ctx;
  return `<table class="hours">
  <caption class="sr-only">${esc(caption)}</caption>
  <tbody>${hoursRows(lang)
    .map(
      (r) =>
        `<tr data-hours-day="${r.day}"><th scope="row">${esc(t.days.long[r.day])}<span class="hours__today">${esc(t.ui.today)}</span></th><td>${r.text ? esc(r.text) : esc(t.status.closedDay)}</td></tr>`
    )
    .join('')}</tbody>
</table>`;
}

export function holidayList(ctx) {
  const { lang, t } = ctx;
  const fmtDate = (iso) => {
    const [, m, d] = iso.split('-');
    return `${Number(d)}.${m}`;
  };
  return `<div class="holidays" data-holidays hidden>
  <h3 class="holidays__title">${icon('sparkle', { size: 16 })}${esc(t.status.holidayTitle)}</h3>
  <ul class="holidays__list">${site.special
    .map(
      (s) =>
        `<li data-date="${s.date}"><span class="holidays__date">${fmtDate(s.date)}</span> <span class="holidays__name">${esc(s.label[lang])}</span> <span class="holidays__time">${s.closed ? esc(t.status.closedDay) : `${fmtTime(s.open, lang)}–${fmtTime(s.close, lang)}`}</span></li>`
    )
    .join('')}</ul>
</div>`;
}

export function statusPill(ctx, cls = '') {
  return `<p class="status${cls ? ' ' + cls : ''}" data-open-status><span class="status__dot" aria-hidden="true"></span><span class="status__text">${esc(ctx.t.status.fallback)}</span></p>`;
}

function header(ctx, page) {
  const { t } = ctx;
  const links = NAV_ORDER.map(
    (p) => `<li class="nav__item nav__item--${p}"><a class="nav__link" href="${PAGES[p]}"${p === page ? ' aria-current="page"' : ''}>${esc(t.nav[p])}</a></li>`
  ).join('');
  return `<header class="site-header" data-header>
  <div class="container site-header__bar">
    ${logo(ctx)}
    <div class="site-header__panel" id="site-nav" data-nav-panel>
      <nav class="nav" aria-label="${esc(t.nav.label)}"><ul class="nav__list">${links}</ul></nav>
      <div class="site-header__tools">
        ${langSwitch(ctx, page)}
        <a class="btn btn--primary btn--sm site-header__cta" href="${PAGES.booking}"${page === 'booking' ? ' aria-current="page"' : ''}>${icon('calendar', { size: 18 })}<span>${esc(t.ui.bookShort)}</span></a>
      </div>
      <div class="site-header__extra">
        ${statusPill(ctx, 'status--soft')}
        <a class="site-header__phone" href="tel:${site.phoneHref}">${icon('phone', { size: 18 })}<span class="nowrap">${esc(site.phone)}</span></a>
      </div>
    </div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle data-label-open="${esc(t.ui.openNav)}" data-label-close="${esc(t.ui.closeNav)}">
      <span class="nav-toggle__icon" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="sr-only" data-nav-toggle-label>${esc(t.ui.openNav)}</span>
    </button>
  </div>
</header>`;
}

function footer(ctx, page) {
  const { lang, t } = ctx;
  const a = site.address;
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="site-footer__snow" aria-hidden="true">${flake({ size: 120, stroke: 0.6 })}</div>
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      ${logo(ctx, { cls: 'logo--light' })}
      <p class="site-footer__tagline">${esc(t.footer.tagline)}</p>
      <p class="site-footer__social-title">${esc(t.footer.social)}</p>
      <ul class="social">
        <li><a class="social__link" href="${site.social.instagram}" aria-label="Instagram">${icon('instagram', { size: 20 })}</a></li>
        <li><a class="social__link" href="${site.social.facebook}" aria-label="Facebook">${icon('facebook', { size: 20 })}</a></li>
      </ul>
    </div>
    <nav class="site-footer__col" aria-label="${esc(t.nav.footerLabel)}">
      <h2 class="site-footer__title">${esc(t.footer.nav)}</h2>
      <ul class="site-footer__links">${NAV_ORDER.map((p) => `<li><a href="${PAGES[p]}"${p === page ? ' aria-current="page"' : ''}>${esc(t.nav[p])}</a></li>`).join('')}</ul>
    </nav>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${esc(t.footer.contact)}</h2>
      <address class="site-footer__address">
        <a href="${mapsDirections()}" ${ext}>${esc(a.street)}, ${esc(a.postal)} ${esc(a.city)}<span class="sr-only"> ${esc(t.ui.newTab)}</span></a><br>
        <a href="tel:${site.phoneHref}" class="nowrap">${esc(site.phone)}</a><br>
        <a href="mailto:${site.email}">${esc(site.email)}</a>
      </address>
    </div>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${esc(t.footer.hours)}</h2>
      ${statusPill(ctx, 'status--dark')}
      <ul class="site-footer__hours">${compactHours(ctx)
        .map((r) => `<li><span>${esc(r.days)}</span><span>${esc(r.time)}</span></li>`)
        .join('')}</ul>
      <p class="site-footer__lunch">${esc(t.footer.lunch)}</p>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p class="site-footer__demo"><span class="demo-badge">${icon('sparkle', { size: 14 })}${esc(t.footer.demoBadge)}</span> ${esc(t.footer.demoText)}</p>
    <div class="site-footer__meta">
      <p>© ${year} ${esc(site.name)}. ${esc(t.footer.rights)}</p>
      ${langSwitch(ctx, page, 'lang--dark')}
    </div>
  </div>
</footer>`;
}

/** «Пн–Пт 8:00–20:00» — сгруппированные часы для подвала */
export function compactHours({ lang, t }) {
  return site.hours.map((h) => {
    const first = h.days[0];
    const last = h.days[h.days.length - 1];
    const days = first === last ? t.days.short[first] : `${t.days.short[first]}–${t.days.short[last]}`;
    return { days, time: `${fmtTime(h.open, lang)}–${fmtTime(h.close, lang)}` };
  });
}

function stickyCta(ctx) {
  const { t } = ctx;
  return `<div class="sticky-cta" data-sticky-cta>
  <a class="sticky-cta__call" href="tel:${site.phoneHref}" aria-label="${esc(fill(t.ui.callAria, { phone: site.phone }))}">${icon('phone', { size: 22 })}</a>
  <a class="btn btn--primary sticky-cta__book" href="${PAGES.booking}">${icon('calendar', { size: 20 })}<span>${esc(t.ui.book)}</span></a>
</div>`;
}

/**
 * Полная HTML-страница
 */
export function layout(ctx, { page, title, desc, body, runtime = {}, preload = '', assetsV }) {
  const { lang, t } = ctx;
  const ogImage = unsplash(photos.heroMain.id, 1200, 630, 80) + '&fm=jpg';
  const alternates = site.langs
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${absUrl(l, page)}">`)
    .join('\n');
  const otherLocales = site.langs
    .filter((l) => l !== lang)
    .map((l) => `<meta property="og:locale:alternate" content="${ctx.all[l].ogLocale}">`)
    .join('\n');
  const fontPreload =
    lang === 'ru'
      ? `<link rel="preload" href="../assets/fonts/vollkorn-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`
      : `<link rel="preload" href="../assets/fonts/vollkorn-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`;

  const data = {
    lang,
    tz: site.timezone,
    hours: site.hours,
    special: site.special.map((s) => ({ date: s.date, open: s.open, close: s.close, closed: !!s.closed })),
    phone: site.phone,
    t: {
      status: t.status,
      days: t.days,
      today: t.ui.today,
      ...runtime.t,
    },
    ...runtime.data,
  };

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${site.noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${absUrl(lang, page)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${absUrl(site.defaultLang, page)}">
<meta name="theme-color" content="#2a1d17">
<meta name="color-scheme" content="light">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${absUrl(lang, page)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t.ogLocale}">
${otherLocales}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="../favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="../assets/img/apple-touch-icon.png">
<link rel="manifest" href="../site.webmanifest">
<link rel="preconnect" href="https://images.unsplash.com">
${preload}${fontPreload}
${ctx.inlineCss ? `<style>${ctx.inlineCss}</style>` : `<link rel="stylesheet" href="../assets/css/styles.css?v=${assetsV}">`}
<script>${HEAD_SCRIPT}</script>
<script src="../assets/js/app.js?v=${assetsV}" defer></script>
${buildSchema(ctx, page, { title, desc })}
</head>
<body class="page-${page}">
<a class="skip-link" href="#main">${esc(t.ui.skip)}</a>
${header(ctx, page)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(ctx, page)}
${page === 'booking' ? '' : stickyCta(ctx)}
<script type="application/json" id="lumi-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
}

/** Хлебные крошки + шапка внутренней страницы */
export function pageHero(ctx, page, { title, lead, extra = '', cls = '' }) {
  const { t } = ctx;
  return `<section class="page-hero${cls ? ' ' + cls : ''}">
  <div class="page-hero__snow" aria-hidden="true">${flake({ size: 220, stroke: 0.5 })}</div>
  <div class="container">
    <nav class="crumbs" aria-label="${esc(t.ui.breadcrumbs)}"><ol><li><a href="${PAGES.home}">${esc(t.nav.home)}</a></li><li><span aria-current="page">${esc(t.nav[page])}</span></li></ol></nav>
    <h1 class="page-hero__title">${emph(title)}</h1>
    <p class="page-hero__lead">${esc(lead)}</p>
    ${extra}
  </div>
</section>`;
}

export { plain };
