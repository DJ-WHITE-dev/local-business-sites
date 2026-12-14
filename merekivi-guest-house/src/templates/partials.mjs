// Reusable blocks shared by several pages.
import { icon, img, imgUrl, money, attr, lightboxAttrs } from '../lib.mjs';

export function sectionHead({ num, eyebrow, title, lead, link, row = false, light = false, id }) {
  return `<header class="section-head${row ? ' section-head--row' : ''}${light ? ' section-head--light' : ''}">
  <div class="section-head__main">
    ${eyebrow ? `<p class="eyebrow${light ? ' eyebrow--light' : ''}" data-reveal>${num ? `<span class="eyebrow__num">${num}</span>` : ''}${eyebrow}</p>` : ''}
    <h2 class="title"${id ? ` id="${id}"` : ''} data-reveal>${title}</h2>
  </div>
  ${lead || link ? `<div class="section-head__side" data-reveal>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${link ? `<a class="link-arrow${light ? ' link-arrow--light' : ''}" href="${link.href}"${link.external ? ' rel="noopener" target="_blank"' : ''}><span>${link.label}</span>${icon(link.external ? 'arrow-up-right' : 'arrow-right')}</a>` : ''}
  </div>` : ''}
</header>`;
}

/** Quick availability form (home hero). Works without JS as a plain GET form with native date inputs. */
export function quickBook(ctx) {
  const { t } = ctx;
  const q = t.quick;
  return `<form class="qb" action="${ctx.url('booking.html')}" method="get" data-quickbook novalidate>
  <div class="qb__field qb__field--date" data-qb-field="checkin">
    <label class="qb__label" for="qb-checkin">${q.checkin}</label>
    <input class="qb__native" id="qb-checkin" name="checkin" type="date" autocomplete="off">
    <button class="qb__value" type="button" data-qb-open="checkin" hidden><span data-qb-text="checkin">${q.choose}</span>${icon('calendar')}</button>
  </div>
  <div class="qb__field qb__field--date" data-qb-field="checkout">
    <label class="qb__label" for="qb-checkout">${q.checkout}</label>
    <input class="qb__native" id="qb-checkout" name="checkout" type="date" autocomplete="off">
    <button class="qb__value" type="button" data-qb-open="checkout" hidden><span data-qb-text="checkout">${q.choose}</span>${icon('calendar')}</button>
  </div>
  <div class="qb__field qb__field--guests">
    <label class="qb__label" for="qb-guests">${q.guests}</label>
    <span class="qb__select">
      <select id="qb-guests" name="adults">${[1, 2, 3, 4].map((n) => `<option value="${n}"${n === 2 ? ' selected' : ''}>${n} ${ctx.plural(n, t.common.guestForms)}</option>`).join('')}</select>
      ${icon('chevron-down')}
    </span>
  </div>
  <button class="btn btn--primary qb__submit" type="submit"><span>${q.submit}</span>${icon('arrow-right')}</button>
  <div class="qb__pop" data-qb-pop hidden>
    <div class="qb__pop-head"><p class="qb__pop-title" data-qb-hint>${q.hintCheckin}</p><button class="qb__pop-close" type="button" data-qb-close aria-label="${attr(t.lightbox.close)}">${icon('close')}</button></div>
    <div data-qb-calendar></div>
  </div>
</form>`;
}

/** "Book direct — cheaper than aggregators" block with a receipt-style savings example. */
export function directBlock(ctx, { num = '', compact = false } = {}) {
  const { t, cfg, lang } = ctx;
  const dt = t.direct;
  const ex = cfg.directExample;
  const room = cfg.rooms.find((r) => r.id === ex.room);
  const direct = room.rate.weekday * ex.nights;
  const otaNight = Math.round(room.rate.weekday * cfg.pricing.otaMarkup);
  const ota = otaNight * ex.nights;
  const save = ota - direct;
  const saunaValue = cfg.extras.find((e) => e.id === 'sauna').price;
  return `<section class="direct section section--deep${compact ? ' direct--compact' : ''}" aria-labelledby="direct-title">
  <div class="container direct__grid">
    <div class="direct__text">
      <p class="eyebrow eyebrow--light" data-reveal>${num ? `<span class="eyebrow__num">${num}</span>` : ''}${dt.eyebrow}</p>
      <h2 class="title title--light" id="direct-title" data-reveal>${dt.title}</h2>
      <p class="lead lead--light" data-reveal>${dt.lead}</p>
      <ul class="perks" data-reveal>${dt.perks.map((p) => `<li>${icon(p.icon)}<span><b>${p.title}</b>${p.text}</span></li>`).join('')}</ul>
    </div>
    <div class="receipt-wrap" data-reveal>
      <div class="receipt" role="group" aria-label="${attr(dt.receiptLabel)}">
        <p class="receipt__head"><span>Merekivi</span><span>${dt.receiptNo}</span></p>
        <p class="receipt__title">${dt.example.replace('{room}', t.data.rooms[room.id].name).replace('{n}', ex.nights)}</p>
        <dl class="receipt__rows">
          <div><dt>${dt.ota}<small>${ex.nights} × ${money(lang, otaNight)}</small></dt><dd><s>${money(lang, ota)}</s></dd></div>
          <div><dt>${dt.site}<small>${ex.nights} × ${money(lang, room.rate.weekday)}</small></dt><dd>${money(lang, direct)}</dd></div>
          <div><dt>${dt.gift}<small>${dt.giftNote}</small></dt><dd>${money(lang, saunaValue)}</dd></div>
        </dl>
        <p class="receipt__total"><span>${dt.save}</span><b>${money(lang, save + saunaValue)}</b></p>
        <p class="receipt__note">${dt.note}</p>
        <a class="btn btn--dark btn--block" href="${ctx.url(`booking.html?room=${room.id}`)}"><span>${dt.cta}</span>${icon('arrow-right')}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function amenities(ctx, list, cls = '') {
  const a = ctx.t.data.amenities;
  return `<ul class="amenities${cls ? ' ' + cls : ''}">${list.map((k) => `<li>${icon(k)}<span>${a[k]}</span></li>`).join('')}</ul>`;
}

export function specs(ctx, room) {
  const { t } = ctx;
  const rt = t.data.rooms[room.id];
  return `<dl class="specs">
  <div><dt>${icon('area')}${t.room.size}</dt><dd>${room.size} ${t.common.m2}</dd></div>
  <div><dt>${icon('bed')}${t.room.bed}</dt><dd>${rt.bed}</dd></div>
  <div><dt>${icon('users')}${t.room.guests}</dt><dd>${t.common.upTo} ${room.guests}</dd></div>
  <div><dt>${icon(room.view === 'sea' ? 'wave' : room.view === 'forest' ? 'pine' : 'leaf')}${t.room.view}</dt><dd>${rt.view}</dd></div>
</dl>`;
}

/** Room card used on the rooms page: gallery (lightbox) + details. */
export function roomCard(ctx, room, i) {
  const { t, lang } = ctx;
  const rt = t.data.rooms[room.id];
  const alt = ctx.t.data.alt;
  const [main, ...rest] = room.images;
  const thumbs = rest.slice(0, 3);
  const hidden = rest.slice(3);
  return `<article class="room-card${i % 2 ? ' room-card--flip' : ''}" id="${room.id}" data-tags="${room.tags.join(' ')}" data-reveal>
  <div class="room-card__gallery">
    <a class="room-card__main" ${lightboxAttrs(main, rt.name)} data-gallery="${room.id}">
      ${img(main, alt[main], { ratio: 4 / 3, widths: [480, 800, 1200, 1600], sizes: '(min-width: 1000px) 52vw, 92vw', cls: 'room-card__img' })}
      <span class="room-card__zoom">${icon('expand')}<span>${room.images.length} ${t.common.photos}</span></span>
    </a>
    <div class="room-card__thumbs">${thumbs.map((s, k) => `<a class="room-card__thumb" ${lightboxAttrs(s, rt.name)} data-gallery="${room.id}">${img(s, alt[s], { ratio: 4 / 3, widths: [240, 400, 600], sizes: '(min-width: 1000px) 17vw, 30vw' })}${k === thumbs.length - 1 && hidden.length ? `<span class="room-card__more">+${hidden.length}</span>` : ''}</a>`).join('')}${hidden.map((s) => `<a hidden ${lightboxAttrs(s, rt.name)} data-gallery="${room.id}"></a>`).join('')}</div>
  </div>
  <div class="room-card__body">
    <p class="eyebrow"><span class="eyebrow__num">0${i + 1}</span>${rt.kicker}</p>
    <h2 class="room-card__title">${rt.name}</h2>
    <p class="room-card__text">${rt.short}</p>
    ${specs(ctx, room)}
    ${amenities(ctx, room.amenities, 'amenities--compact')}
    <div class="room-card__foot">
      <p class="price"><span class="price__from">${t.common.from}</span> <b class="price__num">${money(lang, room.rate.weekday)}</b> <span class="price__per">${t.common.perNight}<br>${t.common.breakfastIncluded}</span></p>
      <div class="room-card__actions">
        <a class="btn btn--primary" href="${ctx.url(`booking.html?room=${room.id}`)}"><span>${t.common.book}</span>${icon('arrow-right')}</a>
        <a class="link-arrow" href="${ctx.url(room.page)}"><span>${t.common.details}</span>${icon('arrow-right')}</a>
      </div>
    </div>
  </div>
</article>`;
}

/** Small room card (other rooms list). */
export function miniRoom(ctx, room) {
  const { t, lang } = ctx;
  const rt = t.data.rooms[room.id];
  return `<article class="teaser teaser--mini" data-reveal>
  <a class="teaser__link" href="${ctx.url(room.page)}">
    <figure class="teaser__media">${img(room.images[0], t.data.alt[room.images[0]], { ratio: 4 / 3, widths: [400, 640, 900], sizes: '(min-width: 900px) 30vw, 88vw', cls: 'teaser__img' })}</figure>
    <div class="teaser__body">
      <p class="teaser__kicker">${room.size} ${t.common.m2} · ${t.common.upTo} ${room.guests}&nbsp;${t.common.guestsShort}</p>
      <h3 class="teaser__title">${rt.name}</h3>
      <p class="teaser__price">${t.common.from} <b>${money(lang, room.rate.weekday)}</b> ${t.common.perNight}</p>
      <span class="circle-arrow" aria-hidden="true">${icon('arrow-right')}</span>
    </div>
  </a>
</article>`;
}

/** JSON payload for client scripts (calendar, booking): prices, rooms, extras, offers + UI strings. */
export function clientData(ctx, extra = {}) {
  const { cfg, t, lang } = ctx;
  return {
    lang,
    pricing: cfg.pricing,
    rooms: cfg.rooms.map((r) => ({ id: r.id, page: ctx.url(r.page), guests: r.guests, rate: r.rate, occupancy: r.occupancy, size: r.size, name: t.data.rooms[r.id].name, img: imgUrl(r.images[0], 760, 428, { q: 65 }) })),
    extras: cfg.extras.map((e) => ({ id: e.id, price: e.price, unit: e.unit, included: !!e.included, name: t.data.extras[e.id].name })),
    offers: cfg.offers.map((o) => ({ ...o, name: t.data.offers[o.id].name })),
    address: `${cfg.contact.street}, ${cfg.contact.zip} ${cfg.contact.city}`,
    bookingUrl: ctx.url('booking.html'),
    t: t.js,
    ...extra
  };
}
