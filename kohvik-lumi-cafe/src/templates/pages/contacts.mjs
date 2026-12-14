import { site } from '../../site.config.mjs';
import { PAGES, esc, emph, img, ext, mapsDirections, mapsSearch, mapsEmbed } from '../helpers.mjs';
import { icon, flake } from '../icons.mjs';
import { layout, pageHero, statusPill, hoursTable, holidayList } from '../layout.mjs';
import { photos } from '../../content/photos.mjs';

function mapSketch(ctx) {
  const { t } = ctx;
  const l = t.contacts.mapLabels;
  return `<svg class="map__svg" viewBox="0 0 600 440" role="img" aria-label="${esc(t.contacts.mapSketch)}" focusable="false">
  <rect width="600" height="440" fill="#efe9df"/>
  <g fill="#dfe8d5"><rect x="40" y="36" width="130" height="78" rx="18"/><rect x="292" y="292" width="128" height="96" rx="20"/></g>
  <path d="M478 0C452 92 528 160 496 250S452 382 506 440H600V0Z" fill="#c9dde6"/>
  <path d="M478 0C452 92 528 160 496 250S452 382 506 440" fill="none" stroke="#b3cbd6" stroke-width="3"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#ddd2c2" stroke-width="22"><path d="M0 352C84 322 160 282 232 252"/><path d="M232 252C300 236 372 226 452 222"/><path d="M232 252 252 440"/><path d="M232 252C218 168 208 84 202 0"/><path d="M466 232 600 250"/></g>
    <g stroke="#fffdf9" stroke-width="16"><path d="M0 352C84 322 160 282 232 252"/><path d="M232 252C300 236 372 226 452 222"/><path d="M232 252 252 440"/><path d="M232 252C218 168 208 84 202 0"/><path d="M466 232 600 250"/></g>
    <g stroke="#fffdf9" stroke-width="8" opacity=".9"><path d="M28 168 212 196"/><path d="M262 120 440 150"/><path d="M90 420 160 300"/><path d="M300 0 320 120"/><path d="M262 330 420 270"/></g>
  </g>
  <circle cx="232" cy="252" r="30" fill="#f6ead7" stroke="#ddd2c2" stroke-width="4"/>
  <g transform="translate(442 176)" fill="#5d4a3f"><rect x="0" y="10" width="34" height="38" rx="3"/><rect x="6" y="-8" width="22" height="22" rx="2"/><path d="M6-8h4v-5h4v5h6v-5h4v5h4v6H6Z"/></g>
  <g font-family="Manrope, system-ui, sans-serif" font-size="15" font-weight="700" fill="#5d4a3f">
    <text x="530" y="118" transform="rotate(78 530 118)" fill="#3d5560" font-size="14" letter-spacing="1">${esc(l.river)}</text>
    <text x="459" y="150" text-anchor="middle">${esc(l.castle)}</text>
    <text x="232" y="302" text-anchor="middle">${esc(l.square)}</text>
    <text x="356" y="345" text-anchor="middle" fill="#4e6b45" font-size="13">${esc(l.park)}</text>
    <text x="262" y="230" font-size="12" fill="#8a7466" transform="rotate(-9 262 230)" letter-spacing="1">PUŠKINI</text>
  </g>
  <g transform="translate(336 228)">
    <ellipse cx="0" cy="2" rx="12" ry="4" fill="#2a1d17" opacity=".18"/>
    <path d="M0 0C-12-14-18-22-18-32a18 18 0 0 1 36 0c0 10-6 18-18 32Z" fill="#b4532a"/>
    <circle cx="0" cy="-32" r="7" fill="#fffdf9"/>
    <g transform="translate(-58 -92)"><rect width="116" height="34" rx="17" fill="#2a1d17"/><text x="58" y="22" text-anchor="middle" font-family="Vollkorn, Georgia, serif" font-size="16" font-weight="700" fill="#fbf1e3">${esc(l.you)}</text></g>
  </g>
</svg>`;
}

export function renderContacts(ctx, assetsV) {
  const { t, lang } = ctx;
  const c = t.contacts;
  const a = site.address;

  const body = `${pageHero(ctx, 'contacts', { title: c.h1, lead: c.lead, cls: 'page-hero--contacts' })}
<section class="contacts">
  <div class="container contacts__grid">
    <div class="contact-card card" data-reveal>
      <dl class="contact-list">
        <div class="contact-list__row"><dt>${icon('pin', { size: 20 })}${esc(c.address)}</dt><dd><address>${esc(a.street)}<br>${esc(a.postal)} ${esc(a.city)}, Eesti</address></dd></div>
        <div class="contact-list__row"><dt>${icon('phone', { size: 20 })}${esc(c.phone)}</dt><dd><a class="nowrap" href="tel:${site.phoneHref}">${esc(site.phone)}</a></dd></div>
        <div class="contact-list__row"><dt>${icon('mail', { size: 20 })}${esc(c.email)}</dt><dd><a href="mailto:${site.email}">${esc(site.email)}</a></dd></div>
      </dl>
      <div class="contact-actions">
        <a class="btn btn--primary" href="${mapsDirections()}" ${ext}>${icon('pin', { size: 18 })}<span>${esc(c.routeBtn)}</span><span class="sr-only"> ${esc(t.ui.newTab)}</span></a>
        <a class="btn btn--ghost" href="tel:${site.phoneHref}">${icon('phone', { size: 18 })}<span>${esc(t.ui.call)}</span></a>
        <a class="btn btn--ghost" href="mailto:${site.email}">${icon('mail', { size: 18 })}<span>${esc(c.writeBtn)}</span></a>
      </div>
      <div class="contact-card__hours">
        <h2 class="contact-card__title">${icon('clock', { size: 22 })}${esc(c.hoursTitle)}</h2>
        ${statusPill(ctx, 'status--light')}
        ${hoursTable(ctx, c.hoursTitle)}
        ${holidayList(ctx)}
        <p class="contact-card__lunch">${icon('bowl', { size: 18 })}<span>${esc(t.footer.lunch)}</span></p>
      </div>
    </div>
    <div class="map-card card" data-reveal>
      <h2 class="contact-card__title">${icon('pin', { size: 22 })}${esc(c.mapTitle)}</h2>
      <div class="map" data-map data-embed="${esc(mapsEmbed(lang))}" data-frame-title="${esc(c.mapFrameTitle)}">
        ${mapSketch(ctx)}
        <div class="map__overlay">
          <button class="btn btn--light" type="button" data-map-load>${icon('pin', { size: 18 })}<span>${esc(c.mapShow)}</span></button>
        </div>
      </div>
      <p class="map__note">${esc(c.mapNote)}</p>
      <a class="link-arrow" href="${mapsSearch()}" ${ext}>${esc(t.ui.openMaps)}${icon('external', { size: 17 })}<span class="sr-only"> ${esc(t.ui.newTab)}</span></a>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container info-grid">
    <div class="info-card card" data-reveal>
      <h2 class="contact-card__title">${esc(c.gettingTitle)}</h2>
      <ul class="getting">${c.getting
        .map((g) => `<li class="getting__item"><span class="getting__icon">${icon(g.icon, { size: 22 })}</span><span><strong>${esc(g.title)}</strong>${esc(g.text)}</span></li>`)
        .join('')}</ul>
    </div>
    <div class="info-card card" data-reveal>
      <h2 class="contact-card__title">${esc(c.amenitiesTitle)}</h2>
      <ul class="amenities">${c.amenities.map((x) => `<li>${icon(x.icon, { size: 22 })}<span>${esc(x.text)}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section-tight contacts-cta">
  <div class="container">
    <div class="photo-cta" data-reveal>
      <div class="photo-cta__img">${img({
        id: photos.contactsWinter.id, alt: photos.contactsWinter.alt[lang], w: 1200, h: 520, widths: [640, 800, 960, 1200, 1600],
        sizes: '(min-width: 1240px) 1180px, calc(100vw - 32px)',
      })}</div>
      <div class="photo-cta__content">
        <p class="photo-cta__title">${flake({ size: 22 })}<span>${emph(t.home.cta.title)}</span></p>
        <a class="btn btn--primary btn--lg" href="${PAGES.booking}">${icon('calendar', { size: 20 })}<span>${esc(t.ui.book)}</span></a>
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    page: 'contacts',
    title: c.meta.title,
    desc: c.meta.desc,
    body,
    assetsV,
  });
}
