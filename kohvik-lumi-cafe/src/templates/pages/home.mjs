import { site } from '../../site.config.mjs';
import { PAGES, esc, emph, fill, fmtPrice, img, unsplash, ext, mapsDirections } from '../helpers.mjs';
import { icon, flake } from '../icons.mjs';
import { layout, statusPill, hoursTable, holidayList } from '../layout.mjs';
import { photos, gallery } from '../../content/photos.mjs';
import { dishById } from '../../content/menu.mjs';
import { lunchWeek, todaySpecials, reviews } from '../../content/home.mjs';

const BADGE_ICON = { vegan: 'leaf', gf: 'wheatOff', spicy: 'chili' };

export function badges(ctx, list, cls = '') {
  if (!list.length) return '';
  const { t } = ctx;
  return `<ul class="badges${cls ? ' ' + cls : ''}" aria-label="${esc(t.badges.label)}">${list
    .map((b) => `<li class="badge badge--${b}">${icon(BADGE_ICON[b], { size: 15 })}<span>${esc(t.badges[b])}</span></li>`)
    .join('')}</ul>`;
}

export const portion = (ctx, d) => `${d.portion.v} ${ctx.t.units[d.portion.u]}`;

function snow(count = 16) {
  // Детерминированный «случайный» снег (без Math.random → стабильная сборка)
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = (rnd() * 100).toFixed(1);
    const s = (4 + rnd() * 9).toFixed(1);
    const d = (9 + rnd() * 12).toFixed(1);
    const delay = (-rnd() * 20).toFixed(1);
    const drift = ((rnd() - 0.5) * 60).toFixed(0);
    const o = (0.35 + rnd() * 0.5).toFixed(2);
    out += `<i style="--x:${x}%;--s:${s}px;--d:${d}s;--delay:${delay}s;--drift:${drift}px;--o:${o}"></i>`;
  }
  return `<div class="snow" aria-hidden="true">${out}</div>`;
}

// Hero: на телефоне фото — затемнённый фон (портретный кадр, сильнее сжат), на десктопе — крупная колонка
const HERO_M = { media: '(max-width: 899.98px)', w: 480, h: 860, widths: [400, 480, 640, 800], q: 50, sizes: 'calc(100vw - 32px)' };
const HERO_D = { media: '(min-width: 900px)', w: 720, h: 840, widths: [560, 720, 960, 1200], q: 70, sizes: '(min-width: 1200px) 520px, 42vw' };
const heroSet = (cfg) =>
  cfg.widths.map((w) => `${unsplash(photos.heroMain.id, w, Math.round((w * cfg.h) / cfg.w), cfg.q)} ${w}w`).join(', ');

function hero(ctx) {
  const { t, lang } = ctx;
  const h = t.home.hero;
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero__panel">
      ${snow()}
      <div class="hero__content">
        <p class="hero__eyebrow">${flake({ size: 14 })}<span>${esc(h.eyebrow)}</span></p>
        <h1 class="hero__title" id="hero-title">${emph(h.title)}</h1>
        <p class="hero__lead">${esc(h.lead)}</p>
        ${statusPill(ctx, 'status--hero')}
        <div class="hero__actions">
          <a class="btn btn--primary btn--lg" href="${PAGES.booking}">${icon('calendar', { size: 20 })}<span>${esc(t.ui.book)}</span></a>
          <a class="btn btn--ghost-light btn--lg" href="${PAGES.menu}"><span>${esc(t.ui.seeMenu)}</span>${icon('arrow', { size: 20 })}</a>
        </div>
        <ul class="hero__facts">${h.facts.map((f) => `<li><strong>${esc(f.value)}</strong><span>${esc(f.label)}</span></li>`).join('')}</ul>
      </div>
      <div class="hero__media">
        <div class="hero__photo hero__photo--main">
          <picture>
            <source media="${HERO_M.media}" srcset="${esc(heroSet(HERO_M))}" sizes="${HERO_M.sizes}" width="${HERO_M.w}" height="${HERO_M.h}">
            <img src="${esc(unsplash(photos.heroMain.id, HERO_D.w, HERO_D.h, HERO_D.q))}" srcset="${esc(heroSet(HERO_D))}" sizes="${HERO_D.sizes}" width="${HERO_D.w}" height="${HERO_D.h}" alt="${esc(photos.heroMain.alt[lang])}" fetchpriority="high">
          </picture>
        </div>
        <div class="hero__photo hero__photo--small">
          ${img({
            id: photos.heroSmall.id,
            alt: photos.heroSmall.alt[lang],
            w: 280, h: 280,
            widths: [200, 280, 420],
            sizes: '(min-width: 900px) 180px, 120px',
            eager: false,
          })}
        </div>
        <p class="hero__sticker"><span class="hero__sticker-text">${esc(h.sticker)}</span><strong>${esc(t.ui.from)} ${esc(fmtPrice(2.4, lang))}</strong></p>
      </div>
    </div>
  </div>
</section>`;
}

function features(ctx) {
  const f = ctx.t.home.features;
  return `<section class="features" aria-labelledby="features-title">
  <div class="container">
    <h2 class="sr-only" id="features-title">${esc(f.title)}</h2>
    <ul class="features__list">${f.items
      .map(
        (x) => `<li class="feature" data-reveal>
        <span class="feature__icon">${icon(x.icon, { size: 26 })}</span>
        <h3 class="feature__title">${esc(x.title)}</h3>
        <p class="feature__text">${esc(x.text)}</p>
      </li>`
      )
      .join('')}</ul>
  </div>
</section>`;
}

function todayCard(ctx, kind, dishId, eager) {
  const { t, lang, L } = ctx;
  const d = dishById[dishId];
  return `<article class="today-card">
  <div class="today-card__media">${img({
    id: d.photo, alt: L(d.name), w: 480, h: 360, widths: [200, 320, 480, 720],
    sizes: '(min-width: 1100px) 260px, (min-width: 640px) 45vw, 96px', eager,
  })}</div>
  <div class="today-card__body">
    <p class="today-card__label">${esc(t.home.today.labels[kind])}</p>
    <h3 class="today-card__name">${esc(L(d.name))}</h3>
    <p class="today-card__meta"><span class="price">${esc(fmtPrice(d.price, lang))}</span><span class="today-card__portion">${portion(ctx, d)}</span></p>
    ${badges(ctx, d.badges, 'badges--sm')}
  </div>
</article>`;
}

function today(ctx) {
  const { t } = ctx;
  const tt = t.home.today;
  const kinds = ['breakfast', 'soup', 'bake', 'drink'];
  return `<section class="section today" id="today" aria-labelledby="today-title">
  <div class="container">
    <header class="section-head section-head--split" data-reveal>
      <div>
        <p class="eyebrow"><span data-today-date>${esc(tt.eyebrow)}</span></p>
        <h2 class="section-title" id="today-title">${emph(tt.title)}</h2>
      </div>
      <p class="section-lead">${esc(tt.lead)}</p>
    </header>
    ${todaySpecials
      .map(
        (day, i) =>
          `<div class="today-set" data-day="${i}">${kinds.map((k) => todayCard(ctx, k, day[k], false)).join('')}</div>`
      )
      .join('\n    ')}
    <p class="today__more"><a class="link-arrow" href="${PAGES.menu}">${esc(tt.more)}${icon('arrow', { size: 18 })}</a></p>
  </div>
</section>`;
}

function lunch(ctx) {
  const { t, lang, L } = ctx;
  const lt = t.home.lunch;
  const pr = site.lunch.prices;
  const tabs = lunchWeek
    .map(
      (_, i) => `<button class="day-tab${i === 0 ? ' is-active' : ''}" type="button" role="tab" id="lunch-tab-${i}" aria-controls="lunch-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${i}">
          <span class="day-tab__day">${esc(t.days.short[i])}</span><span class="day-tab__date" data-lunch-date="${i}"></span>
        </button>`
    )
    .join('');
  const panels = lunchWeek
    .map((day, i) => {
      const soup = dishById[day.soup];
      const main = dishById[day.main];
      return `<div class="lunch-panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="lunch-panel-${i}" aria-labelledby="lunch-tab-${i}" tabindex="0" data-panel="${i}">
          <div class="lunch-panel__media">${img({
            id: main.photo, alt: L(main.name), w: 640, h: 480, widths: [400, 520, 640, 800, 960],
            sizes: '(min-width: 1100px) 300px, (min-width: 700px) 40vw, calc(100vw - 80px)',
          })}<span class="lunch-panel__day">${esc(t.days.long[i])}<span class="lunch-panel__today" data-today-tag hidden> · ${esc(lt.todayTag)}</span></span></div>
          <ul class="lunch-panel__list">
            <li><span class="lunch-panel__kind">${esc(lt.kinds.soup)}</span><span class="lunch-panel__dish">${esc(L(soup.name))}</span>${badges(ctx, soup.badges, 'badges--xs')}</li>
            <li><span class="lunch-panel__kind">${esc(lt.kinds.main)}</span><span class="lunch-panel__dish">${esc(L(main.name))}</span>${badges(ctx, main.badges, 'badges--xs')}</li>
            <li><span class="lunch-panel__kind">${esc(lt.kinds.drink)}</span><span class="lunch-panel__dish">${esc(lt.drink)}</span></li>
          </ul>
        </div>`;
    })
    .join('');
  return `<section class="section lunch" id="lunch" aria-labelledby="lunch-title">
  <div class="container lunch__grid">
    <div class="lunch__intro" data-reveal>
      <p class="eyebrow">${icon('clock', { size: 16 })}<span>${esc(lt.eyebrow)}</span></p>
      <h2 class="section-title" id="lunch-title">${emph(lt.title)}</h2>
      <p class="section-lead">${esc(lt.lead)}</p>
      <dl class="price-list">
        <div class="price-list__row price-list__row--main"><dt>${esc(lt.prices.combo)}</dt><dd>${esc(fmtPrice(pr.combo, lang))}</dd></div>
        <div class="price-list__row"><dt>${esc(lt.prices.main)}</dt><dd>${esc(fmtPrice(pr.main, lang))}</dd></div>
        <div class="price-list__row"><dt>${esc(lt.prices.soup)}</dt><dd>${esc(fmtPrice(pr.soup, lang))}</dd></div>
      </dl>
      <p class="lunch__vegan">${icon('leaf', { size: 18 })}<span>${esc(lt.vegan)}</span></p>
      <p class="lunch__weekend" data-lunch-weekend hidden>${icon('sun', { size: 18 })}<span>${esc(lt.weekend)}</span></p>
    </div>
    <div class="lunch__week" data-tabs="lunch" data-reveal>
      <div class="day-tabs" role="tablist" aria-label="${esc(lt.tabsLabel)}">${tabs}</div>
      <div class="lunch__panels">${panels}</div>
    </div>
  </div>
</section>`;
}

function bakery(ctx) {
  const { t, lang } = ctx;
  const b = t.home.bakery;
  return `<section class="section bakery" aria-labelledby="bakery-title">
  <div class="container bakery__grid">
    <div class="bakery__media" data-reveal>
      <div class="bakery__photo bakery__photo--a">${img({
        id: photos.bakeryHands.id, alt: photos.bakeryHands.alt[lang], w: 560, h: 680, widths: [360, 480, 560, 720, 840],
        sizes: '(min-width: 1000px) 400px, (min-width: 640px) 55vw, 70vw',
      })}</div>
      <div class="bakery__photo bakery__photo--b">${img({
        id: photos.bakeryShelf.id, alt: photos.bakeryShelf.alt[lang], w: 420, h: 420, widths: [260, 340, 420, 520, 630],
        sizes: '(min-width: 1000px) 260px, 42vw',
      })}</div>
      <span class="bakery__badge" aria-hidden="true">${flake({ size: 22 })}<span>7:00</span></span>
    </div>
    <div class="bakery__text" data-reveal>
      <p class="eyebrow">${icon('croissant', { size: 16 })}<span>${esc(b.eyebrow)}</span></p>
      <h2 class="section-title" id="bakery-title">${emph(b.title)}</h2>
      <p class="bakery__lead">${esc(b.text)}</p>
      <dl class="stats">${b.stats.map((s) => `<div class="stats__item"><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join('')}</dl>
      <a class="btn btn--ghost" href="${PAGES.menu}#bakery">${esc(b.cta)}${icon('arrow', { size: 18 })}</a>
    </div>
  </div>
</section>`;
}

function galleryBlock(ctx) {
  const { t, lang } = ctx;
  const g = t.home.gallery;
  return `<section class="section gallery" aria-labelledby="gallery-title">
  <div class="container">
    <header class="section-head section-head--split" data-reveal>
      <div>
        <p class="eyebrow">${icon('sparkle', { size: 16 })}<span>${esc(g.eyebrow)}</span></p>
        <h2 class="section-title" id="gallery-title">${emph(g.title)}</h2>
      </div>
      <p class="section-lead">${esc(g.lead)}</p>
    </header>
    <ul class="gallery__grid" data-gallery>${gallery
      .map((p, i) => {
        const big = unsplash(p.id, 1600, null, 80);
        const isTall = p.size === 'tall';
        const isWide = p.size === 'wide';
        const w = isWide ? 800 : 400;
        const h = isTall ? 600 : 400;
        return `<li class="gallery__item${p.size ? ' gallery__item--' + p.size : ''}" data-reveal>
        <a class="gallery__link" href="${esc(big)}" data-lightbox="${i}" data-full="${esc(big)}" aria-label="${esc(fill(g.open, { alt: p.alt[lang] }))}">${img({
          id: p.id, alt: p.alt[lang], w, h,
          widths: isWide ? [480, 800, 1200] : [300, 400, 600],
          sizes: isWide ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw',
          
        })}</a>
      </li>`;
      })
      .join('')}</ul>
  </div>
  <dialog class="lightbox" data-lightbox-dialog aria-label="${esc(g.dialog)}">
    <div class="lightbox__inner">
      <figure class="lightbox__figure"><div class="lightbox__frame" data-lb-frame></div><figcaption class="lightbox__caption"><span data-lb-caption></span> <span class="lightbox__count" data-lb-count></span></figcaption></figure>
      <button class="lightbox__btn lightbox__btn--close" type="button" data-lb-close aria-label="${esc(g.close)}">${icon('x', { size: 22 })}</button>
      <button class="lightbox__btn lightbox__btn--prev" type="button" data-lb-prev aria-label="${esc(g.prev)}">${icon('chevL', { size: 26 })}</button>
      <button class="lightbox__btn lightbox__btn--next" type="button" data-lb-next aria-label="${esc(g.next)}">${icon('chevR', { size: 26 })}</button>
    </div>
  </dialog>
</section>`;
}

// Пять звёзд одним SVG (меньше элементов для раскладки)
const STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z';
function stars(ctx, n) {
  const paths = Array.from({ length: 5 }, (_, i) => `<path d="${STAR}" transform="translate(${i * 26} 0)"${i < n ? ' class="is-on"' : ''}/>`).join('');
  return `<svg class="stars" width="90" height="17" viewBox="0 0 126 24" role="img" aria-label="${esc(fill(ctx.t.home.reviews.starsAria, { n }))}">${paths}</svg>`;
}

function reviewsBlock(ctx) {
  const { t, L } = ctx;
  const r = t.home.reviews;
  return `<section class="section reviews" aria-labelledby="reviews-title">
  <div class="container">
    <header class="section-head section-head--split" data-reveal>
      <div>
        <p class="eyebrow">${icon('star', { size: 16 })}<span>${esc(r.eyebrow)}</span></p>
        <h2 class="section-title" id="reviews-title">${emph(r.title)}</h2>
      </div>
      <p class="rating">${stars(ctx, 5)}<span>${esc(r.rating)}</span></p>
    </header>
    <ul class="reviews__list">${reviews
      .map(
        (x) => `<li class="review" data-reveal>
        <figure class="review__card">
          ${stars(ctx, x.stars)}
          <blockquote class="review__text"><p>${esc(L(x.text))}</p></blockquote>
          <figcaption class="review__author"><span class="review__avatar" aria-hidden="true">${esc(L(x.name).charAt(0))}</span><span><strong>${esc(L(x.name))}</strong><span class="review__note">${esc(L(x.note))}</span></span></figcaption>
        </figure>
      </li>`
      )
      .join('')}</ul>
    <p class="reviews__note">${esc(r.note)}</p>
  </div>
</section>`;
}

function visit(ctx) {
  const { t, lang } = ctx;
  const v = t.home.visit;
  const a = site.address;
  return `<section class="section visit" aria-labelledby="visit-title">
  <div class="container visit__grid">
    <div class="visit__card" data-reveal>
      <h2 class="section-title section-title--sm" id="visit-title">${emph(v.title)}</h2>
      ${statusPill(ctx, 'status--light')}
      ${hoursTable(ctx, v.hoursCaption)}
      ${holidayList(ctx)}
      <address class="visit__address">${icon('pin', { size: 20 })}<span><strong>${esc(a.street)}, ${esc(a.postal)} ${esc(a.city)}</strong><span>${esc(v.walk)}</span></span></address>
      <div class="visit__actions">
        <a class="btn btn--primary" href="${PAGES.booking}">${icon('calendar', { size: 18 })}<span>${esc(t.ui.book)}</span></a>
        <a class="btn btn--ghost" href="${mapsDirections()}" ${ext}>${icon('pin', { size: 18 })}<span>${esc(t.ui.directions)}</span><span class="sr-only"> ${esc(t.ui.newTab)}</span></a>
      </div>
    </div>
    <figure class="visit__media" data-reveal>
      ${img({
        id: photos.visitStreet.id, alt: photos.visitStreet.alt[lang], w: 640, h: 760, widths: [400, 520, 640, 800, 960],
        sizes: '(min-width: 1000px) 460px, calc(100vw - 32px)',
      })}
      <figcaption class="visit__caption">${flake({ size: 16 })}<span>${esc(v.photoCaption)}</span></figcaption>
    </figure>
  </div>
</section>`;
}

function ctaBand(ctx) {
  const { t, lang } = ctx;
  const c = t.home.cta;
  return `<section class="cta-band" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta-band__panel" data-reveal>
      <div class="cta-band__bg">${img({
        id: photos.ctaWindow.id, alt: '', w: 1200, h: 600, widths: [640, 800, 960, 1200, 1600],
        sizes: '(min-width: 1240px) 1180px, calc(100vw - 32px)',
      })}</div>
      ${snow(10)}
      <div class="cta-band__content">
        <h2 class="cta-band__title" id="cta-title">${emph(c.title)}</h2>
        <p class="cta-band__text">${esc(c.text)}</p>
        <a class="btn btn--primary btn--lg" href="${PAGES.booking}">${icon('calendar', { size: 20 })}<span>${esc(t.ui.book)}</span></a>
      </div>
    </div>
  </div>
</section>`;
}

export function renderHome(ctx, assetsV) {
  const { t, lang } = ctx;
  const preload = [HERO_M, HERO_D]
    .map((c) => `<link rel="preload" as="image" media="${c.media}" imagesrcset="${esc(heroSet(c))}" imagesizes="${c.sizes}" fetchpriority="high">\n`)
    .join('');
  const body = [hero(ctx), features(ctx), today(ctx), lunch(ctx), bakery(ctx), galleryBlock(ctx), reviewsBlock(ctx), visit(ctx), ctaBand(ctx)].join('\n');
  return layout(ctx, {
    page: 'home',
    title: t.home.meta.title,
    desc: t.home.meta.desc,
    body,
    preload,
    assetsV,
    runtime: {
      t: {
        lunch: { todayTag: t.home.lunch.todayTag },
        gallery: { counter: t.home.gallery.counter },
      },
      data: { lunchDays: site.lunch.days },
    },
  });
}
