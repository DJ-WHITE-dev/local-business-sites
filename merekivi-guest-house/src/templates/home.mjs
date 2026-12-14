// Home page
import { icon, img, picture, lightboxAttrs, money, num, attr } from '../lib.mjs';
import { hotelJsonLd } from './seo.mjs';
import { directBlock, sectionHead, quickBook } from './partials.mjs';

const HERO = ['hero_sea', 'hero_dunes', 'hero_sauna', 'hero_room'];

export function home(ctx) {
  const { t, cfg, lang } = ctx;
  const h = t.home;
  const d = t.data;
  const minRate = Math.min(...cfg.rooms.map((r) => r.rate.weekday));

  const slides = HERO.map((slot, i) => {
    const opts = { ratio: 16 / 9, mobileRatio: 3 / 5, widths: [960, 1440, 1920, 2400], mobileWidths: [480, 640, 750, 1080], sizes: '(max-width: 700px) 82vw, 100vw', q: 45, cls: 'hero__img', eager: i === 0, priority: i === 0 };
    let pic = picture(slot, d.alt[slot], opts);
    if (i > 0) pic = pic.replace(/ srcset=/g, ' data-srcset=').replace(/ src=/g, ' data-src=').replace(' loading="lazy"', '');
    return `<figure class="hero__slide${i === 0 ? ' is-active' : ''}" data-slide${i > 0 ? ' aria-hidden="true"' : ''}>${pic}</figure>`;
  }).join('');

  const heroSection = `<section class="hero" data-hero>
  <div class="hero__media" data-slideshow data-interval="7000">${slides}</div>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="container hero__content">
    <p class="eyebrow eyebrow--light hero__eyebrow">${h.hero.eyebrow}</p>
    <h1 class="hero__title">${h.hero.title}</h1>
    <p class="hero__lead">${h.hero.lead}</p>
  </div>
  <div class="container hero__bottom">
    ${quickBook(ctx)}
    <div class="hero__controls" data-slide-controls>
      <p class="hero__caption" aria-live="polite"><span class="hero__count" data-slide-count>01 / 0${HERO.length}</span> <span data-slide-caption>${h.hero.captions[0]}</span></p>
      <div class="hero__bars" aria-hidden="true">${HERO.map((_, i) => `<span class="hero__bar${i === 0 ? ' is-active' : ''}"><i></i></span>`).join('')}</div>
      <button class="hero__pause" type="button" data-slide-toggle aria-label="${attr(h.hero.pause)}" data-label-play="${attr(h.hero.play)}" data-label-pause="${attr(h.hero.pause)}">${icon('pause', 'i-pause')}${icon('play', 'i-play')}</button>
    </div>
  </div>
  <script type="application/json" data-captions>${JSON.stringify(h.hero.captions)}</script>
</section>`;

  const facts = h.intro.facts.map((f) => `<div class="fact" data-reveal><dt class="fact__num"${f.count ? ` data-count="${f.count}"${f.decimals ? ` data-decimals="${f.decimals}"` : ''}` : ''}>${f.value}</dt><dd class="fact__label">${f.label}</dd></div>`).join('');
  const intro = `<section class="intro section" id="intro">
  <div class="container intro__grid">
    <p class="eyebrow intro__eyebrow" data-reveal><span class="eyebrow__num">01</span>${h.intro.eyebrow}</p>
    <p class="intro__statement" data-reveal>${h.intro.statement}</p>
    <dl class="facts">${facts}</dl>
  </div>
</section>
<div class="marquee" aria-hidden="true"><div class="marquee__track">${Array.from({ length: 2 }, () => `<p class="marquee__group">${h.marquee.map((w) => `<span>${w}</span>`).join('<i class="marquee__dot"></i>')}<i class="marquee__dot"></i></p>`).join('')}</div></div>`;

  const why = `<section class="why section section--tint">
  <div class="container why__grid">
    <div class="why__aside">
      ${sectionHead({ num: '02', eyebrow: h.why.eyebrow, title: h.why.title, lead: h.why.lead })}
      <div class="why__photos" data-reveal><figure class="why__photo">${img('forest', d.alt.forest, { ratio: 4 / 5, widths: [360, 480, 640, 900, 1200], sizes: '(min-width: 1000px) 34vw, 340px', cls: 'why__img' })}</figure><figure class="why__inset">${img('breakfast', d.alt.breakfast, { ratio: 1, widths: [240, 360, 480], sizes: '(min-width: 1000px) 200px, 34vw' })}</figure></div>
    </div>
    <ol class="why__list">${d.why.map((w, i) => `<li class="why__item" data-reveal style="--d:${(i % 2) * 90}ms">
      <span class="why__icon">${icon(w.icon)}</span>
      <span class="why__num">0${i + 1}</span>
      <h3 class="why__title">${w.title}</h3>
      <p class="why__text">${w.text}</p>
    </li>`).join('')}</ol>
  </div>
</section>`;

  const teaserRooms = ['pine', 'wave', 'suite'].map((id) => cfg.rooms.find((r) => r.id === id));
  const rooms = `<section class="rooms-teaser section">
  <div class="container">
    ${sectionHead({ num: '03', eyebrow: h.rooms.eyebrow, title: h.rooms.title, lead: h.rooms.lead, link: { href: ctx.url('rooms.html'), label: h.rooms.all }, row: true })}
    <div class="rooms-teaser__grid">${teaserRooms.map((r, i) => {
      const rt = d.rooms[r.id];
      return `<article class="teaser" data-reveal style="--d:${i * 110}ms">
        <a class="teaser__link" href="${ctx.url(r.page)}">
          <figure class="teaser__media">${img(r.images[0], d.alt[r.images[0]], { ratio: 4 / 5, widths: [400, 640, 900, 1200], sizes: '(min-width: 900px) 30vw, 88vw', cls: 'teaser__img' })}<span class="teaser__badge">${r.size} ${t.common.m2} · ${t.common.upTo} ${r.guests}&nbsp;${t.common.guestsShort}</span></figure>
          <div class="teaser__body">
            <p class="teaser__kicker">${rt.kicker}</p>
            <h3 class="teaser__title">${rt.name}</h3>
            <p class="teaser__price">${t.common.from} <b>${money(lang, r.rate.weekday)}</b> ${t.common.perNight}</p>
            <span class="circle-arrow" aria-hidden="true">${icon('arrow-right')}</span>
          </div>
        </a>
      </article>`;
    }).join('')}</div>
  </div>
</section>`;

  const reviews = `<section class="reviews section" aria-labelledby="reviews-title">
  <div class="container reviews__grid">
    <div class="reviews__aside">
      <p class="eyebrow"><span class="eyebrow__num">05</span>${h.reviews.eyebrow}</p>
      <h2 class="title" id="reviews-title">${h.reviews.title}</h2>
      <div class="rating" data-reveal>
        <p class="rating__num">${num(lang, cfg.rating, 1)}<span>/5</span></p>
        <p class="rating__stars" aria-hidden="true">${icon('star').repeat(5)}</p>
        <p class="rating__text">${h.reviews.ratingText.replace('{n}', cfg.reviewsCount)}</p>
      </div>
      <div class="carousel-nav">
        <button class="round-btn" type="button" data-carousel-prev aria-label="${attr(t.carousel.prev)}">${icon('arrow-left')}</button>
        <p class="carousel-nav__count" data-carousel-count aria-hidden="true">01 / 0${d.reviews.length}</p>
        <button class="round-btn" type="button" data-carousel-next aria-label="${attr(t.carousel.next)}">${icon('arrow-right')}</button>
      </div>
    </div>
    <div class="carousel" data-carousel>
      <ul class="carousel__track" data-carousel-track tabindex="0" aria-label="${attr(h.reviews.label)}">${d.reviews.map((r, i) => `<li class="review" data-carousel-slide aria-label="${i + 1} / ${d.reviews.length}">
        <figure>
          <span class="review__mark" aria-hidden="true">“</span>
          <blockquote class="review__text"><p>${r.text}</p></blockquote>
          <figcaption class="review__by"><span class="review__avatar" aria-hidden="true">${r.name.trim().charAt(0)}</span><span><b>${r.name}</b><span>${r.from} · ${r.room} · ${r.date}</span></span></figcaption>
        </figure>
      </li>`).join('')}</ul>
      <div class="carousel__dots" data-carousel-dots aria-hidden="true">${d.reviews.map((_, i) => `<span${i === 0 ? ' class="is-active"' : ''}></span>`).join('')}</div>
    </div>
  </div>
</section>`;

  const nearby = `<section class="nearby section section--tint">
  <div class="container">
    ${sectionHead({ num: '06', eyebrow: h.nearby.eyebrow, title: h.nearby.title, lead: h.nearby.lead })}
    <div class="nearby__grid" data-nearby>
      <ol class="places">${d.nearby.map((p, i) => `<li class="place${i === 0 ? ' is-active' : ''}" data-place tabindex="0">
        <span class="place__num">0${i + 1}</span>
        <div class="place__body"><h3 class="place__title">${p.name}</h3><p class="place__text">${p.text}</p></div>
        <p class="place__dist"><b>${p.dist}</b><span>${icon(p.mode === 'car' ? 'car' : p.mode === 'bike' ? 'bike' : 'walk')}${p.time}</span></p>
        <figure class="place__media">${img(p.image, d.alt[p.image], { ratio: 4 / 5, widths: [400, 640, 900, 1200], sizes: '(min-width: 1000px) 40vw, 92vw', cls: 'place__img' })}<figcaption>${p.name} — ${p.dist}</figcaption></figure>
      </li>`).join('')}</ol>
    </div>
  </div>
</section>`;

  const insta = `<section class="insta section">
  <div class="container">
    ${sectionHead({ num: '07', eyebrow: h.insta.eyebrow, title: `@${cfg.contact.instagram}`, lead: h.insta.lead, link: { href: cfg.contact.instagramUrl, label: h.insta.follow, external: true }, row: true })}
    <ul class="insta__grid">${d.insta.map((p, i) => `<li class="insta__item" data-reveal style="--d:${(i % 4) * 70}ms">
      <a class="insta__link" ${lightboxAttrs(p.image, p.caption)} data-gallery="insta">
        ${img(p.image, d.alt[p.image], { ratio: 1, widths: [300, 480, 720], sizes: '(min-width: 900px) 23vw, 46vw', cls: 'insta__img' })}
        <span class="insta__overlay"><span>${icon('heart')}${p.likes}</span><span>${icon('message')}${p.comments}</span></span>
      </a>
    </li>`).join('')}</ul>
  </div>
</section>`;

  const cta = `<section class="cta">
  <div class="cta__media">${img('cta_evening', d.alt.cta_evening, { ratio: 16 / 9, widths: [640, 1024, 1600, 2200], sizes: '100vw', cls: 'cta__img' })}</div>
  <div class="cta__shade" aria-hidden="true"></div>
  <div class="container cta__inner" data-reveal>
    <p class="eyebrow eyebrow--light">${h.cta.eyebrow}</p>
    <h2 class="cta__title">${h.cta.title}</h2>
    <div class="cta__actions">
      <a class="btn btn--primary btn--lg" href="${ctx.url('booking.html')}"><span>${h.cta.button}</span>${icon('arrow-right')}</a>
      <a class="link-arrow link-arrow--light" href="${cfg.contact.phoneHref}">${icon('phone')}<span>${cfg.contact.phone}</span></a>
    </div>
  </div>
</section>`;

  return {
    body: heroSection + intro + why + rooms + directBlock(ctx, { num: '04' }) + reviews + nearby + insta + cta,
    page: {
      overlay: true,
      lightbox: true,
      scripts: ['calendar', 'main'],
      jsonld: [hotelJsonLd(ctx), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Merekivi', url: ctx.abs('index.html'), inLanguage: lang }],
      minRate
    }
  };
}
