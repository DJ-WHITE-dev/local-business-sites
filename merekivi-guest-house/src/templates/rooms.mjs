// Rooms list page + single room page
import { icon, img, money, attr, lightboxAttrs } from '../lib.mjs';
import { pageHero, breadcrumbs, crumbsJsonLd } from './layout.mjs';
import { roomCard, directBlock, amenities, specs, miniRoom, clientData, sectionHead } from './partials.mjs';
import { roomJsonLd } from './seo.mjs';

export function roomsPage(ctx) {
  const { t, cfg, lang } = ctx;
  const r = t.rooms;
  const crumbs = [{ label: t.nav.home, path: 'index.html' }, { label: t.nav.rooms, path: 'rooms.html' }];
  const yes = `<span class="tick">${icon('check')}<span class="sr-only">${t.common.yes}</span></span>`;
  const no = '<span class="dash" aria-hidden="true">—</span>';
  const has = (room, key) => room.amenities.includes(key);
  const rows = [
    [r.compare.size, (x) => `${x.size} ${t.common.m2}`],
    [r.compare.guests, (x) => `${t.common.upTo} ${x.guests}`],
    [r.compare.bed, (x) => t.data.rooms[x.id].bed],
    [r.compare.view, (x) => t.data.rooms[x.id].view],
    [r.compare.sauna, (x) => (has(x, 'sauna') ? yes : no)],
    [r.compare.balcony, (x) => (has(x, 'door') ? yes : no)],
    [r.compare.kitchen, (x) => (has(x, 'kitchen') ? yes : no)],
    [r.compare.bath, (x) => (has(x, 'bath') ? yes : no)],
    [r.compare.pets, (x) => (has(x, 'paw') ? yes : no)],
    [r.compare.units, (x) => x.units],
    [r.compare.price, (x) => `<b>${money(lang, x.rate.weekday)}</b>`]
  ];
  const body = `${pageHero(ctx, { image: 'hero_room', alt: t.data.alt.hero_room, eyebrow: r.eyebrow, title: r.title, lead: r.lead, crumbs })}
<section class="section rooms-list">
  <div class="container">
    <div class="rooms-list__head">
      <p class="lead" data-reveal>${r.intro}</p>
      <div class="chips" role="group" aria-label="${attr(r.filterLabel)}" data-filter data-status="${attr(r.filterStatus)}">
        ${Object.entries(r.filters).map(([k, v], i) => `<button class="chip" type="button" data-filter-value="${k}" aria-pressed="${i === 0}">${v}</button>`).join('')}
      </div>
    </div>
    <p class="sr-only" aria-live="polite" data-filter-status></p>
    <div class="rooms-list__items">${cfg.rooms.map((room, i) => roomCard(ctx, room, i)).join('')}</div>
  </div>
</section>
<section class="section section--tint compare" aria-labelledby="compare-title">
  <div class="container">
    ${sectionHead({ eyebrow: r.compare.eyebrow, title: r.compare.title, id: 'compare-title' })}
    <div class="table-scroll" tabindex="0" role="region" aria-labelledby="compare-title" data-reveal>
      <table class="compare__table">
        <thead><tr><th scope="col"><span class="sr-only">${r.compare.param}</span></th>${cfg.rooms.map((x) => `<th scope="col"><a href="${ctx.url(x.page)}">${t.data.rooms[x.id].name}</a></th>`).join('')}</tr></thead>
        <tbody>${rows.map(([label, fn]) => `<tr><th scope="row">${label}</th>${cfg.rooms.map((x) => `<td>${fn(x)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>
${directBlock(ctx, { compact: true })}`;
  return {
    body,
    page: { overlay: true, lightbox: true, scripts: ['main'], jsonld: [crumbsJsonLd(ctx, crumbs)] }
  };
}

export function roomPage(ctx, room) {
  const { t, cfg, lang } = ctx;
  const rt = t.data.rooms[room.id];
  const rp = t.room;
  const alt = t.data.alt;
  const crumbs = [{ label: t.nav.home, path: 'index.html' }, { label: t.nav.rooms, path: 'rooms.html' }, { label: rt.name, path: room.page }];
  const pics = room.images;
  const gallery = `<div class="room-gallery room-gallery--n${Math.min(pics.length, 5)}" data-reveal>
    ${pics.slice(0, 5).map((s, i) => `<a class="room-gallery__item room-gallery__item--${i}" ${lightboxAttrs(s, rt.name)} data-gallery="room">${img(s, alt[s], {
      ratio: i === 0 ? 4 / 3 : 4 / 3, widths: i === 0 ? [640, 960, 1280, 1600] : [400, 640, 900], sizes: i === 0 ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 20vw, 50vw', eager: i === 0, priority: i === 0
    })}</a>`).join('')}
    <button class="room-gallery__all" type="button" data-open-gallery="room">${icon('grid')}<span>${rp.allPhotos} (${pics.length})</span></button>
  </div>`;
  const guestsOpts = Array.from({ length: room.guests }, (_, i) => i + 1).map((n) => `<option value="${n}"${n === Math.min(2, room.guests) ? ' selected' : ''}>${n} ${ctx.plural(n, t.common.guestForms)}</option>`).join('');
  const others = cfg.rooms.filter((x) => x.id !== room.id);
  const body = `<section class="room-top">
  <div class="container">
    ${breadcrumbs(ctx, crumbs)}
    <header class="room-head">
      <div>
        <p class="eyebrow">${rt.kicker}</p>
        <h1 class="room-head__title">${rt.name}</h1>
      </div>
      <p class="room-head__lead">${rt.short}</p>
    </header>
    ${gallery}
  </div>
</section>
<div class="container room-layout">
  <div class="room-main">
    <section class="room-block" aria-labelledby="about-room">
      <h2 class="room-block__title" id="about-room">${rp.about}</h2>
      ${specs(ctx, room)}
      <div class="prose">${rt.desc.map((p) => `<p>${p}</p>`).join('')}</div>
    </section>
    <section class="room-block" aria-labelledby="amen-title">
      <h2 class="room-block__title" id="amen-title">${rp.amenities}</h2>
      ${amenities(ctx, [...room.amenities, ...rp.always])}
    </section>
    <section class="room-block" id="availability" aria-labelledby="avail-title">
      <div class="room-block__head">
        <h2 class="room-block__title" id="avail-title">${rp.availability}</h2>
        <ul class="legend">
          <li><i class="legend__free"></i>${rp.legend.free}</li>
          <li><i class="legend__busy"></i>${rp.legend.busy}</li>
          <li><i class="legend__sel"></i>${rp.legend.selected}</li>
        </ul>
      </div>
      <p class="room-block__note">${rp.availabilityNote}</p>
      <div class="avail" data-availability data-room="${room.id}"><noscript><p>${rp.noscript}</p></noscript></div>
    </section>
    <section class="room-block" aria-labelledby="rules-title">
      <h2 class="room-block__title" id="rules-title">${rp.rules}</h2>
      <ul class="rules">${rp.rulesList.map((x) => `<li>${icon(x.icon)}<span><b>${x.title.replace('{in}', cfg.checkIn).replace('{out}', cfg.checkOut)}</b>${x.text}</span></li>`).join('')}</ul>
    </section>
  </div>
  <aside class="room-aside">
    <div class="book-card" data-room-quote data-room="${room.id}">
      <p class="book-card__price"><span>${t.common.from}</span> <b>${money(lang, room.rate.weekday)}</b> <span>${t.common.perNight}</span></p>
      <p class="book-card__sub">${t.common.breakfastIncluded} · ${rp.weekendFrom.replace('{p}', money(lang, room.rate.weekend))}</p>
      <div class="book-card__dates">
        <button type="button" class="book-card__date" data-goto-cal><small>${t.quick.checkin}</small><span data-q-in>${t.quick.choose}</span></button>
        <button type="button" class="book-card__date" data-goto-cal><small>${t.quick.checkout}</small><span data-q-out>—</span></button>
      </div>
      <label class="field field--select"><span class="field__label">${t.quick.guests}</span><span class="select">
        <select data-q-guests>${guestsOpts}</select>${icon('chevron-down')}</span></label>
      <div class="quote" data-q-lines aria-live="polite"><p class="quote__empty">${rp.pickDates}</p></div>
      <a class="btn btn--primary btn--block" data-q-book href="${ctx.url(`booking.html?room=${room.id}`)}"><span>${t.common.book}</span>${icon('arrow-right')}</a>
      <ul class="book-card__notes">${rp.notes.map((n) => `<li>${icon('check')}${n}</li>`).join('')}</ul>
    </div>
  </aside>
</div>
<section class="section others" aria-labelledby="others-title">
  <div class="container">
    ${sectionHead({ eyebrow: rp.othersEyebrow, title: rp.others, id: 'others-title', link: { href: ctx.url('rooms.html'), label: t.home.rooms.all }, row: true })}
    <div class="others__grid">${others.map((x) => miniRoom(ctx, x)).join('')}</div>
  </div>
</section>`;
  return {
    body,
    page: {
      room,
      lightbox: true,
      scripts: ['calendar', 'main'],
      data: clientData(ctx, { roomId: room.id, bookingUrl: ctx.url('booking.html') }),
      jsonld: [roomJsonLd(ctx, room), crumbsJsonLd(ctx, crumbs)],
      ogImage: ctx.ogFromSlot(room.images[0])
    }
  };
}
