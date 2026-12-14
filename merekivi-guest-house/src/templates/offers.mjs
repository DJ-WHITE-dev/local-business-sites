// Special offers page
import { icon, img, money } from '../lib.mjs';
import { pageHero, crumbsJsonLd } from './layout.mjs';
import { directBlock } from './partials.mjs';

/** Lowest package price, computed from the same price model the booking form uses. */
export function offerFromPrice(cfg, offer) {
  if (offer.id === 'romantic') {
    const r = cfg.rooms.find((x) => x.id === offer.room);
    return { total: Math.round(r.rate.weekend * 2 * (1 - offer.roomDiscount)), value: r.rate.weekend * 2 + offer.include.reduce((s, id) => {
      const e = cfg.extras.find((x) => x.id === id);
      return s + (e.unit === 'night' ? e.price * 2 : e.unit === 'item-night' ? e.price * 2 * 2 : e.price);
    }, 0) };
  }
  if (offer.id === 'family') {
    const r = cfg.rooms.find((x) => x.id === offer.room);
    const bikes = cfg.extras.find((x) => x.id === 'bikes');
    return { total: r.rate.weekday * 3, value: r.rate.weekday * 4 + bikes.price * 4 * 2 };
  }
  const min = Math.min(...cfg.rooms.map((x) => x.rate.weekday));
  return { total: Math.round(min * (1 - offer.roomDiscount)), value: min };
}

export function offersPage(ctx) {
  const { t, cfg, lang } = ctx;
  const o = t.offers;
  const crumbs = [{ label: t.nav.home, path: 'index.html' }, { label: t.nav.offers, path: 'offers.html' }];
  const cards = cfg.offers.map((offer, i) => {
    const ot = t.data.offers[offer.id];
    const p = offerFromPrice(cfg, offer);
    const save = p.value - p.total;
    return `<article class="offer${i % 2 ? ' offer--flip' : ''}" id="${offer.id}" data-reveal>
  <figure class="offer__media">
    ${img(offer.image, t.data.alt[offer.image], { ratio: 5 / 4, widths: [400, 560, 720, 960, 1280, 1600], sizes: '(min-width: 1000px) 50vw, 92vw', cls: 'offer__img' })}
    <span class="offer__badge"><b>${ot.badge}</b><span>${ot.badgeText}</span></span>
  </figure>
  <div class="offer__body">
    <p class="eyebrow"><span class="eyebrow__num">0${i + 1}</span>${ot.kicker}</p>
    <h2 class="offer__title">${ot.name}</h2>
    <p class="offer__text">${ot.text}</p>
    <ul class="offer__list">${ot.includes.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>
    <p class="offer__terms">${icon('info')}<span>${ot.terms}</span></p>
    <div class="offer__foot">
      <p class="offer__price"><span>${t.common.from}</span> <b>${money(lang, p.total)}</b> <span>${ot.per}</span>${offer.id !== 'early' ? `<small>${o.save.replace('{sum}', money(lang, save))}</small>` : ''}</p>
      <a class="btn btn--primary" href="${ctx.url(`booking.html?offer=${offer.id}`)}"><span>${o.cta}</span>${icon('arrow-right')}</a>
    </div>
  </div>
</article>`;
  }).join('');

  const body = `${pageHero(ctx, { image: 'offers_hero', alt: t.data.alt.offers_hero, eyebrow: o.eyebrow, title: o.title, lead: o.lead, crumbs })}
<section class="section offers">
  <div class="container offers__list">${cards}</div>
</section>
<section class="gift section section--tint" aria-labelledby="gift-title">
  <div class="container gift__inner" data-reveal>
    <div class="gift__card" aria-hidden="true">
      <span class="gift__logo">Merekivi</span>
      <span class="gift__amount">${money(lang, 150)}</span>
      <span class="gift__label">${o.gift.card}</span>
    </div>
    <div class="gift__text">
      <p class="eyebrow">${o.gift.eyebrow}</p>
      <h2 class="title" id="gift-title">${o.gift.title}</h2>
      <p class="lead">${o.gift.text}</p>
      <a class="link-arrow" href="mailto:${cfg.contact.email}?subject=${encodeURIComponent(o.gift.subject)}"><span>${o.gift.cta}</span>${icon('arrow-right')}</a>
    </div>
  </div>
</section>
${directBlock(ctx, { compact: true })}`;
  return {
    body,
    page: { overlay: true, scripts: ['main'], jsonld: [crumbsJsonLd(ctx, crumbs)], ogImage: ctx.ogFromSlot('offer_romantic') }
  };
}
