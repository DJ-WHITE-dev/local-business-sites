// About + contacts page (history, team, contacts with illustrated map, FAQ) and the 404 page
import { icon, img, attr } from '../lib.mjs';
import { pageHero, crumbsJsonLd } from './layout.mjs';
import { sectionHead } from './partials.mjs';
import { hotelJsonLd, faqJsonLd } from './seo.mjs';

/** Illustrated (static) map of Narva-Jõesuu — no iframe, no third-party requests. */
function mapSvg(ctx) {
  const m = ctx.t.about.map;
  const places = [
    { n: 1, x: 236, y: 160 }, // beach
    { n: 2, x: 150, y: 262 }, // forest trails
    { n: 3, x: 336, y: 150 }, // promenade
    { n: 4, x: 392, y: 232 }, // spa
    { n: 5, x: 470, y: 150 } // river mouth & lighthouse
  ];
  const trees = [];
  for (let i = 0; i < 70; i++) {
    const x = 30 + ((i * 97) % 400);
    const y = 205 + ((i * 53) % 150);
    if (Math.hypot(x - 262, y - 228) < 30) continue;
    trees.push(`<path d="M${x} ${y - 7}l-5 9h10z"/>`);
  }
  return `<svg class="map__svg" viewBox="0 0 600 460" role="img" aria-labelledby="map-title map-desc">
  <title id="map-title">${m.title}</title>
  <desc id="map-desc">${m.desc}</desc>
  <defs>
    <pattern id="waves" width="28" height="14" patternUnits="userSpaceOnUse"><path d="M0 7c3.5 0 3.5-3 7-3s3.5 3 7 3 3.5-3 7-3 3.5 3 7 3" fill="none" stroke="#a9bcbd" stroke-width="1" opacity=".6"/></pattern>
  </defs>
  <rect width="600" height="460" fill="#ece5d8"/>
  <path d="M0 0h600v108C540 112 500 116 470 122c-38 8-80 12-130 16-60 5-130 10-200 18-50 6-95 12-140 18Z" fill="#cfdcdb"/>
  <path d="M0 0h600v108C540 112 500 116 470 122c-38 8-80 12-130 16-60 5-130 10-200 18-50 6-95 12-140 18Z" fill="url(#waves)"/>
  <path d="M0 176c45-6 90-12 140-18 70-8 140-13 200-18 50-4 92-8 130-16l8 14c-40 9-84 13-136 18-62 5-128 10-196 18-52 6-98 12-146 18Z" fill="#f6efe1"/>
  <path d="M8 188c48-6 92-12 140-17 66-8 132-13 194-18 48-4 90-8 126-15" fill="none" stroke="#8e5419" stroke-width="1.6" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="M472 118c18 40 6 90-14 130-22 46-8 96 24 140 18 26 30 50 34 72h54c-6-30-22-58-40-84-30-42-38-80-18-122 20-40 30-90 14-136Z" fill="#cfdcdb"/>
  <g fill="#9fb3a5" opacity=".85">${trees.join('')}</g>
  <g fill="none" stroke="#d6cbb6" stroke-width="5" stroke-linecap="round"><path d="M40 330c120-10 260-16 400-40"/><path d="M300 190c10 60 14 130 6 250"/><path d="M180 205c-6 60-4 120 8 200"/></g>
  <text x="70" y="70" class="map__label map__label--sea">${m.sea}</text>
  <text x="516" y="300" class="map__label map__label--river" transform="rotate(68 516 300)">${m.river}</text>
  <text x="60" y="203" class="map__label">${m.beach}</text>
  <text x="70" y="380" class="map__label">${m.forest}</text>
  ${places.map((p) => `<g class="map__pin" data-map-pin="${p.n}"><circle cx="${p.x}" cy="${p.y}" r="13"/><text x="${p.x}" y="${p.y + 4.5}" text-anchor="middle">${p.n}</text></g>`).join('')}
  <g class="map__home"><path d="M262 214c10 0 18 6 18 15s-8 16-19 16-17-6-17-15 7-16 18-16Z"/><path d="M249 230c3 0 4-2 6.5-2s3.5 2 6.5 2 4-2 6.5-2 3.5 2 5 2" fill="none" stroke="#f4f0e8" stroke-width="1.6" stroke-linecap="round"/><text x="262" y="272" text-anchor="middle" class="map__home-label">Merekivi</text></g>
  <g class="map__out"><path d="M520 404v34m-8-8 8 9 8-9" fill="none" stroke="#1e3436" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="508" y="398" text-anchor="end" class="map__label map__label--dark">6 · ${m.narva}</text></g>
  <g class="map__north" transform="translate(556 40)"><circle r="16" fill="#f4f0e8" stroke="#1e3436" stroke-width="1"/><path d="M0-10 5 6 0 3-5 6Z" fill="#1e3436"/><text y="-21" text-anchor="middle" class="map__label map__label--dark">N</text></g>
  <text x="590" y="452" text-anchor="end" class="map__scale">500 m ⟷</text>
</svg>`;
}

export function aboutPage(ctx) {
  const { t, cfg } = ctx;
  const a = t.about;
  const c = cfg.contact;
  const crumbs = [{ label: t.nav.home, path: 'index.html' }, { label: t.nav.about, path: 'about.html' }];

  const story = `<section class="section story" aria-labelledby="story-title">
  <div class="container story__grid">
    <div class="story__text">
      ${sectionHead({ num: '01', eyebrow: a.story.eyebrow, title: a.story.title, id: 'story-title' })}
      <div class="prose prose--lead" data-reveal>${a.story.text.map((p) => `<p>${p}</p>`).join('')}</div>
    </div>
    <figure class="story__photo" data-reveal>${img('house_old', t.data.alt.house_old, { ratio: 4 / 5, widths: [400, 640, 900, 1200], sizes: '(min-width: 1000px) 38vw, 92vw' })}<figcaption>${a.story.caption}</figcaption></figure>
  </div>
  <div class="container">
    <ol class="timeline">${t.data.timeline.map((x) => `<li class="timeline__item" data-reveal><span class="timeline__year">${x.year}</span><p>${x.text}</p></li>`).join('')}</ol>
  </div>
</section>`;

  const team = `<section class="section section--tint team" aria-labelledby="team-title">
  <div class="container">
    ${sectionHead({ num: '02', eyebrow: a.team.eyebrow, title: a.team.title, lead: a.team.lead, id: 'team-title', row: true })}
    <ul class="team__grid">${t.data.team.map((m, i) => `<li class="member" data-reveal style="--d:${i * 100}ms">
      <figure class="member__photo">${img(`team_${i + 1}`, t.data.alt[`team_${i + 1}`], { ratio: 4 / 5, widths: [320, 480, 720], sizes: '(min-width: 900px) 28vw, 88vw' })}</figure>
      <p class="member__role">${m.role}</p>
      <h3 class="member__name">${m.name}</h3>
      <p class="member__text">${m.text}</p>
    </li>`).join('')}</ul>
  </div>
</section>`;

  const contacts = `<section class="section contacts" id="contacts" aria-labelledby="contacts-title">
  <div class="container">
    ${sectionHead({ num: '03', eyebrow: a.contacts.eyebrow, title: a.contacts.title, id: 'contacts-title' })}
    <div class="contacts__grid">
      <div class="contacts__info" data-reveal>
        <ul class="contact-list">
          <li>${icon('pin')}<div><p class="contact-list__label">${a.contacts.address}</p><p>${c.street}, ${c.zip} ${c.city}<br>${t.footer.country}</p></div></li>
          <li>${icon('phone')}<div><p class="contact-list__label">${a.contacts.phone}</p><p><a href="${c.phoneHref}">${c.phone}</a></p><p class="contact-list__hint">${t.footer.hours}</p></div></li>
          <li>${icon('mail')}<div><p class="contact-list__label">${a.contacts.email}</p><p><a href="mailto:${c.email}">${c.email}</a></p><p class="contact-list__hint">${a.contacts.emailHint}</p></div></li>
          <li>${icon('clock')}<div><p class="contact-list__label">${a.contacts.checkin}</p><p>${a.contacts.checkinText.replace('{in}', cfg.checkIn).replace('{out}', cfg.checkOut)}</p></div></li>
        </ul>
        <h3 class="contacts__sub">${a.contacts.howTo}</h3>
        <ul class="route-list">${a.contacts.routes.map((r) => `<li>${icon(r.icon)}<div><p class="route-list__title">${r.title}</p><p>${r.text}</p></div></li>`).join('')}</ul>
      </div>
      <figure class="map" data-reveal>
        ${mapSvg(ctx)}
        <figcaption class="map__caption">
          <ol class="map__legend">${t.data.nearby.slice(0, 6).map((p, i) => `<li><span>${i + 1}</span>${p.name} · ${p.dist}</li>`).join('')}</ol>
          <a class="btn btn--dark" href="${c.mapsUrl}" rel="noopener" target="_blank"><span>${a.contacts.openMap}</span>${icon('arrow-up-right')}</a>
        </figcaption>
      </figure>
    </div>
  </div>
</section>`;

  const faq = `<section class="section section--tint faq" id="faq" aria-labelledby="faq-title">
  <div class="container faq__grid">
    <div class="faq__aside">
      ${sectionHead({ num: '04', eyebrow: a.faq.eyebrow, title: a.faq.title, id: 'faq-title' })}
      <p class="lead" data-reveal>${a.faq.lead}</p>
      <a class="link-arrow" href="${c.phoneHref}" data-reveal>${icon('phone')}<span>${c.phone}</span></a>
    </div>
    <div class="accordion" data-accordion>${t.data.faq.map((f, i) => `<details class="acc" name="faq" data-reveal${i === 0 ? ' open' : ''}>
      <summary class="acc__q"><span>${f.q}</span><span class="acc__icon" aria-hidden="true">${icon('plus')}</span></summary>
      <div class="acc__a"><p>${f.a}</p></div>
    </details>`).join('')}</div>
  </div>
</section>`;

  return {
    body: pageHero(ctx, { image: 'house_ext', alt: t.data.alt.house_ext, eyebrow: a.eyebrow, title: a.title, lead: a.lead, crumbs }) + story + team + contacts + faq,
    page: { overlay: true, scripts: ['main'], jsonld: [hotelJsonLd(ctx), faqJsonLd(ctx), crumbsJsonLd(ctx, crumbs)], ogImage: ctx.ogFromSlot('house_ext') }
  };
}

export function notFoundPage(ctx) {
  const { t } = ctx;
  const n = t.notfound;
  return {
    body: `<section class="notfound">
  <div class="notfound__media">${img('notfound', t.data.alt.notfound, { ratio: 16 / 9, widths: [640, 1024, 1600, 2200], sizes: '100vw', eager: true, priority: true })}</div>
  <div class="notfound__shade" aria-hidden="true"></div>
  <div class="container notfound__inner">
    <p class="notfound__code">404</p>
    <h1 class="notfound__title">${n.title}</h1>
    <p class="notfound__text">${n.text}</p>
    <div class="notfound__actions">
      <a class="btn btn--primary" href="${ctx.url('index.html')}"><span>${n.home}</span>${icon('arrow-right')}</a>
      <a class="link-arrow link-arrow--light" href="${ctx.url('rooms.html')}"><span>${n.rooms}</span>${icon('arrow-right')}</a>
    </div>
  </div>
</section>`,
    page: { overlay: true, scripts: ['main'], noindex: true }
  };
}
