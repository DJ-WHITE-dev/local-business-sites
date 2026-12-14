// Page shell: <head> (SEO, Open Graph, hreflang, JSON-LD), header, mobile menu, footer, sticky CTA, lightbox.
import { esc, attr, icon, imgUrl, money } from '../lib.mjs';
import { LOGO_MARK } from '../icons.mjs';

const NAV = [
  { key: 'rooms', path: 'rooms.html' },
  { key: 'offers', path: 'offers.html' },
  { key: 'about', path: 'about.html' },
  { key: 'contacts', path: 'about.html#contacts' }
];

export function logo(ctx, { light = false } = {}) {
  const { t } = ctx;
  return `<a class="logo${light ? ' logo--light' : ''}" href="${ctx.url('index.html')}">${LOGO_MARK}<span class="logo__text"><span class="logo__word">Merekivi</span><span class="logo__sub">Narva-Jõesuu</span></span><span class="sr-only"> — ${t.nav.home}</span></a>`;
}

function langSwitch(ctx, cls = '') {
  const { cfg, page } = ctx;
  const names = { ru: 'Русский', et: 'Eesti', en: 'English' };
  return `<div class="lang${cls ? ' ' + cls : ''}" role="group" aria-label="${attr(ctx.t.nav.langLabel)}">${cfg.langs.map((l) => `<a href="${ctx.url(page.path, l)}" hreflang="${l}" lang="${l}" data-lang="${l}"${l === ctx.lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}<span class="sr-only"> — ${names[l]}</span></a>`).join('')}</div>`;
}

function header(ctx) {
  const { t, page } = ctx;
  const items = NAV.map((n) => {
    const current = page.key === n.key || (n.key === 'rooms' && page.key === 'room');
    return `<li><a class="nav__link" href="${ctx.url(n.path)}"${current && n.key !== 'contacts' ? ' aria-current="page"' : ''}>${t.nav[n.key]}</a></li>`;
  }).join('');
  return `<header class="site-header${page.overlay ? ' site-header--overlay' : ''}" data-header>
  <div class="container site-header__inner">
    ${logo(ctx)}
    <nav class="nav" aria-label="${attr(t.nav.main)}"><ul class="nav__list">${items}</ul></nav>
    <div class="site-header__actions">
      ${langSwitch(ctx, 'lang--header')}
      ${page.key === 'booking' ? '' : `<a class="btn btn--primary btn--sm site-header__cta" href="${ctx.url('booking.html')}"><span>${t.nav.book}</span></a>`}
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" data-burger><span class="burger__lines" aria-hidden="true"><span></span><span></span></span><span class="sr-only">${t.nav.menu}</span></button>
    </div>
  </div>
</header>`;
}

function mobileMenu(ctx) {
  const { t, cfg } = ctx;
  const links = [{ key: 'home', path: 'index.html' }, ...NAV, { key: 'booking', path: 'booking.html' }];
  return `<div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
  <div class="mobile-menu__inner container">
    <nav aria-label="${attr(t.nav.main)}">
      <ol class="mobile-menu__list">${links.map((n, i) => `<li style="--i:${i}"><a href="${ctx.url(n.path)}"><span class="mobile-menu__num">0${i + 1}</span>${n.key === 'booking' ? t.nav.book : t.nav[n.key]}</a></li>`).join('')}</ol>
    </nav>
    <div class="mobile-menu__foot">
      ${langSwitch(ctx, 'lang--menu')}
      <p class="mobile-menu__contacts"><a href="${cfg.contact.phoneHref}">${icon('phone')}${cfg.contact.phone}</a><a href="mailto:${cfg.contact.email}">${icon('mail')}${cfg.contact.email}</a></p>
    </div>
  </div>
</div>`;
}

function footer(ctx) {
  const { t, cfg } = ctx;
  const c = cfg.contact;
  return `<footer class="site-footer">
  <div class="container">
    <div class="site-footer__top">
      <div class="site-footer__brand">
        ${logo(ctx, { light: true })}
        <p>${t.footer.tagline}</p>
        <div class="socials">
          <a href="${c.instagramUrl}" rel="noopener" target="_blank" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${c.facebookUrl}" rel="noopener" target="_blank" aria-label="Facebook">${icon('facebook')}</a>
        </div>
      </div>
      <nav class="site-footer__col" aria-label="${attr(t.footer.navTitle)}">
        <h2 class="site-footer__title">${t.footer.navTitle}</h2>
        <ul>${[['index.html', t.nav.home], ['rooms.html', t.nav.rooms], ['offers.html', t.nav.offers], ['about.html', t.nav.about], ['about.html#faq', t.footer.faq], ['booking.html', t.nav.book]].map(([p, l]) => `<li><a href="${ctx.url(p)}">${l}</a></li>`).join('')}</ul>
      </nav>
      <div class="site-footer__col">
        <h2 class="site-footer__title">${t.footer.contactsTitle}</h2>
        <address>
          <p>${c.street}<br>${c.zip} ${c.city}, ${t.footer.country}</p>
          <p><a href="${c.phoneHref}">${c.phone}</a><br><a href="mailto:${c.email}">${c.email}</a></p>
          <p class="site-footer__hours">${t.footer.hours}</p>
        </address>
      </div>
      <div class="site-footer__col site-footer__direct">
        <h2 class="site-footer__title">${t.footer.directTitle}</h2>
        <p>${t.footer.directText}</p>
        <a class="link-arrow link-arrow--light" href="${ctx.url('booking.html')}"><span>${t.footer.directCta}</span>${icon('arrow-right')}</a>
      </div>
    </div>
    <p class="site-footer__word" aria-hidden="true">Merekivi</p>
    <div class="site-footer__bottom">
      <p>© ${cfg.lastmod.slice(0, 4)} Merekivi · ${c.city}</p>
      <p class="demo-note">${t.footer.demo}</p>
      <p>${t.footer.photos} <a href="https://unsplash.com/" rel="noopener" target="_blank">Unsplash</a></p>
    </div>
  </div>
</footer>`;
}

function stickyCta(ctx) {
  const { t, cfg, page } = ctx;
  if (page.key === 'booking' || page.key === 'notfound') return '';
  const min = page.room ? page.room.rate.weekday : Math.min(...cfg.rooms.map((r) => r.rate.weekday));
  const href = page.room ? `booking.html?room=${page.room.id}` : 'booking.html';
  return `<div class="sticky-cta" data-sticky-cta${page.key === 'home' ? ' data-wait-hero' : ''}>
  <p class="sticky-cta__price"><span>${t.common.from}</span> <b>${money(ctx.lang, min)}</b> <span>${t.common.perNight}</span></p>
  <a class="btn btn--primary" href="${ctx.url(href)}" data-sticky-link><span>${t.nav.book}</span>${icon('arrow-right')}</a>
</div>`;
}

function lightbox(ctx) {
  const { t } = ctx;
  return `<dialog class="lightbox" data-lightbox aria-label="${attr(t.lightbox.label)}" data-count-tpl="${attr(t.js.lightboxCount)}">
  <div class="lightbox__stage" data-lb-stage><img class="lightbox__img" alt="" data-lb-img></div>
  <div class="lightbox__bar"><p class="lightbox__caption" data-lb-caption></p><p class="lightbox__count" data-lb-count aria-live="polite"></p></div>
  <button class="lightbox__btn lightbox__close" type="button" data-lb-close aria-label="${attr(t.lightbox.close)}">${icon('close')}</button>
  <button class="lightbox__btn lightbox__prev" type="button" data-lb-prev aria-label="${attr(t.lightbox.prev)}">${icon('arrow-left')}</button>
  <button class="lightbox__btn lightbox__next" type="button" data-lb-next aria-label="${attr(t.lightbox.next)}">${icon('arrow-right')}</button>
</dialog>`;
}

function head(ctx) {
  const { cfg, t, page, lang } = ctx;
  const title = page.title;
  const desc = page.description;
  const canonical = ctx.abs(page.path, lang);
  const ogImg = page.ogImage || ctx.asset(`og/og-${lang}.jpg`, true);
  const locales = { ru: 'ru_RU', et: 'et_EE', en: 'en_GB' };
  const alternates = cfg.langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${ctx.abs(page.path, l)}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${ctx.abs(page.path, cfg.defaultLang)}">`;
  const altData = cfg.langs.map((l) => ` data-alt-${l}="${ctx.url(page.path, l)}"`).join('');
  const jsonld = (page.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
  return `<!doctype html>
<html lang="${lang}" class="no-js"${altData}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${canonical}">
${page.noindex ? '<meta name="robots" content="noindex">\n' : ''}${page.key === 'notfound' ? '' : alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Merekivi">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(t.meta.ogAlt)}">
<meta property="og:locale" content="${locales[lang]}">
${cfg.langs.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${locales[l]}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1e3436">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${ctx.root}favicon.ico" sizes="32x32">
<link rel="icon" href="${ctx.root}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${ctx.root}apple-touch-icon.png">
<link rel="manifest" href="${ctx.root}site.webmanifest">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preload" href="${ctx.asset(`fonts/serif-${lang}.woff2`)}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.asset(`fonts/manrope-${lang}.woff2`)}" as="font" type="font/woff2" crossorigin>
<style>${ctx.css}</style>
<script>${ctx.inlineScript}</script>
${(page.scripts || []).map((s) => `<script src="${ctx.asset(`js/${s}.js`)}" defer></script>`).join('\n')}
${jsonld}
</head>`;
}

export function layout(ctx, body) {
  const { page } = ctx;
  return `${head(ctx)}
<body class="page-${page.key}">
<a class="skip-link" href="#main">${ctx.t.nav.skip}</a>
${header(ctx)}
${mobileMenu(ctx)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(ctx)}
${stickyCta(ctx)}
${page.lightbox ? lightbox(ctx) : ''}
${page.data ? `<script type="application/json" id="mk-data">${JSON.stringify(page.data).replace(/</g, '\\u003c')}</script>` : ''}
</body>
</html>
`;
}

/** Shared page hero for inner pages (photo + title). */
export function pageHero(ctx, { image, eyebrow, title, lead, crumbs, alt }) {
  return `<section class="page-hero">
  <div class="page-hero__media">${ctx.picture(image, alt || '', { eager: true, priority: true, ratio: 21 / 9, mobileRatio: 4 / 5, widths: [960, 1440, 1920, 2400], mobileWidths: [480, 640, 750, 1080], sizes: '(max-width: 700px) 82vw, 100vw', q: 50, cls: 'page-hero__img' })}</div>
  <div class="page-hero__shade" aria-hidden="true"></div>
  <div class="container page-hero__content">
    ${crumbs ? breadcrumbs(ctx, crumbs, true) : ''}
    ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
    <h1 class="page-hero__title">${title}</h1>
    ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
  </div>
</section>`;
}

export function breadcrumbs(ctx, items, light = false) {
  return `<nav class="crumbs${light ? ' crumbs--light' : ''}" aria-label="${attr(ctx.t.nav.crumbs)}"><ol>${items.map((it, i) => i === items.length - 1
    ? `<li><span aria-current="page">${it.label}</span></li>`
    : `<li><a href="${ctx.url(it.path)}">${it.label}</a></li>`).join('')}</ol></nav>`;
}

export function crumbsJsonLd(ctx, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label.replace(/<[^>]+>/g, ''), item: ctx.abs(it.path) }))
  };
}

export const navItems = NAV;
export { imgUrl };
