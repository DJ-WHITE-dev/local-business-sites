// Контакты + FAQ
import site from '../config.mjs';
import { faq } from '../data.mjs';
import { html } from '../lib/html.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, ctaSection, businessSchema, faqSchema, hoursList, openBadge, addressLine, mapsLink } from '../lib/layout.mjs';

const COPY = {
  ru: {
    title: 'Контакты',
    lead: 'Приезжайте, звоните или запишитесь онлайн — в рабочее время ответим сразу.',
    address: 'Адрес',
    country: 'Эстония',
    route: 'Маршрут в Google Maps',
    copy: 'Скопировать',
    phone: 'Телефон',
    phoneSub: 'Звонки и WhatsApp',
    email: 'E-mail',
    emailSub: 'Ответим в течение рабочего дня',
    hours: 'Часы работы',
    reqs: 'Реквизиты',
    reg: 'Рег. код',
    vat: 'KMKR',
    mapNote: 'Интерактивная карта загрузится с Google Maps — только после нажатия.',
    mapShow: 'Показать карту',
    mapTitle: 'Карта: AutoPunkt, Нарва',
    routeEyebrow: 'Как добраться',
    routeTitle: 'Легко найти, удобно припарковаться',
    routeItems: [
      ['car', 'На машине', 'Въезд с Tallinna mnt, тёмные ворота с жёлтой полосой. От центра Нарвы — около 7 минут.'],
      ['pin', 'Парковка', 'Бесплатная парковка для клиентов на 12 мест прямо у боксов.'],
      ['route', 'На автобусе', 'Ближайшая остановка — в 3 минутах пешком. Пока идёт работа, можно подождать в зоне отдыха.'],
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Частые вопросы',
  },
  et: {
    title: 'Kontakt',
    lead: 'Tulge kohale, helistage või broneerige veebis — tööajal vastame kohe.',
    address: 'Aadress',
    country: 'Eesti',
    route: 'Teekond Google Mapsis',
    copy: 'Kopeeri',
    phone: 'Telefon',
    phoneSub: 'Kõned ja WhatsApp',
    email: 'E-post',
    emailSub: 'Vastame ühe tööpäeva jooksul',
    hours: 'Lahtiolekuajad',
    reqs: 'Rekvisiidid',
    reg: 'Registrikood',
    vat: 'KMKR',
    mapNote: 'Interaktiivne kaart laaditakse Google Mapsist alles pärast nupuvajutust.',
    mapShow: 'Näita kaarti',
    mapTitle: 'Kaart: AutoPunkt, Narva',
    routeEyebrow: 'Kuidas meid leida',
    routeTitle: 'Lihtne leida, mugav parkida',
    routeItems: [
      ['car', 'Autoga', 'Sissesõit Tallinna mnt poolt, tumedad väravad kollase triibuga. Narva kesklinnast umbes 7 minutit.'],
      ['pin', 'Parkimine', 'Tasuta klientide parkla 12 autole otse bokside juures.'],
      ['route', 'Bussiga', 'Lähim bussipeatus on 3 minuti jalutuskäigu kaugusel. Töö ajal saate oodata puhkealas.'],
    ],
    faqEyebrow: 'KKK',
    faqTitle: 'Korduma kippuvad küsimused',
  },
};

// Стилизованная «карта»-заглушка (без запросов к Google до клика)
const mapArt = `<svg class="map__art" viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect width="640" height="520" fill="#0f1215"/>
  <g fill="#13171c">
    <rect x="40" y="40" width="120" height="80" rx="6"/><rect x="190" y="40" width="150" height="80" rx="6"/><rect x="370" y="40" width="90" height="80" rx="6"/>
    <rect x="40" y="150" width="90" height="110" rx="6"/><rect x="160" y="150" width="130" height="110" rx="6"/><rect x="380" y="150" width="80" height="110" rx="6"/>
    <rect x="40" y="290" width="150" height="90" rx="6"/><rect x="220" y="300" width="120" height="80" rx="6"/><rect x="370" y="300" width="90" height="80" rx="6"/>
    <rect x="40" y="410" width="110" height="80" rx="6"/><rect x="180" y="410" width="160" height="80" rx="6"/><rect x="370" y="410" width="90" height="80" rx="6"/>
  </g>
  <rect x="160" y="150" width="130" height="110" rx="6" fill="#141b15"/>
  <path d="M520 -10 C 470 90, 560 150, 530 250 S 470 420, 540 530 L 660 530 L 660 -10 Z" fill="#111d29"/>
  <path d="M520 -10 C 470 90, 560 150, 530 250 S 470 420, 540 530" fill="none" stroke="#18293a" stroke-width="3"/>
  <g stroke="#1c2129" stroke-width="12" stroke-linecap="round" fill="none">
    <path d="M0 135 H500"/><path d="M0 280 H490"/><path d="M0 395 H495"/><path d="M175 0 V520"/><path d="M355 0 V520"/>
  </g>
  <path d="M-10 330 L 300 250 L 500 205" stroke="#2a313b" stroke-width="20" stroke-linecap="round" fill="none"/>
  <path d="M-10 330 L 300 250 L 500 205" stroke="#3a424d" stroke-width="2" stroke-dasharray="10 12" fill="none"/>
  <text x="60" y="300" fill="#8f96a1" font-family="Manrope, Arial, sans-serif" font-size="13" font-weight="700" transform="rotate(-14 60 300)">Tallinna mnt</text>
  <text x="560" y="300" fill="#5d7a96" font-family="Manrope, Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="3" transform="rotate(80 560 300)">NARVA JÕGI</text>
</svg>`;

export default {
  slug: 'contacts',
  priority: '0.8',
  crumb: { ru: 'Контакты', et: 'Kontakt' },
  title: {
    ru: 'Контакты AutoPunkt в Нарве — адрес, телефон, часы работы',
    et: 'AutoPunkti kontaktid Narvas — aadress, telefon ja lahtiolekuajad',
  },
  description: {
    ru: 'AutoPunkt: Tallinna mnt 41, Нарва. Пн–Пт 8:00–19:00, Сб 9:00–16:00. Телефон, карта проезда и ответы на частые вопросы: гарантия, запчасти, оплата.',
    et: 'AutoPunkt: Tallinna mnt 41, Narva. E–R 8.00–19.00, L 9.00–16.00. Telefon, kaart ja vastused korduma kippuvatele küsimustele: garantii, varuosad, tasumine.',
  },
  schema: (ctx) => [businessSchema(ctx), faqSchema(ctx)],

  render(ctx) {
    const { L, lang } = ctx;
    const c = COPY[lang];
    const full = `${addressLine()}, ${c.country}`;
    const embed = `https://maps.google.com/maps?q=${encodeURIComponent(`${addressLine()}, Estonia`)}&z=15&hl=${lang}&output=embed`;

    const cards = html`<div class="ccards">
  <div class="ccard ccard--wide">
    <p class="ccard__label">${icon('pin')}${c.address}</p>
    <p class="ccard__value">${site.address.street}</p>
    <p class="ccard__sub">${site.address.zip} ${site.address.city}, ${c.country}</p>
    <div class="ccard__actions">
      <a class="btn btn--primary btn--sm" href="${mapsLink()}" target="_blank" rel="noopener">${icon('route')}${c.route}</a>
      <button class="btn btn--ghost btn--sm" type="button" data-copy="${full}">${icon('copy')}<span data-copy-label>${c.copy}</span></button>
    </div>
  </div>
  <div class="ccard">
    <p class="ccard__label">${icon('phone')}${c.phone}</p>
    <a class="ccard__value" href="tel:${site.phone}">${site.phoneDisplay}</a>
    <p class="ccard__sub">${c.phoneSub}</p>
  </div>
  <div class="ccard">
    <p class="ccard__label">${icon('mail')}${c.email}</p>
    <a class="ccard__value ccard__value--sm" href="mailto:${site.email}">${site.email}</a>
    <p class="ccard__sub">${c.emailSub}</p>
  </div>
  <div class="ccard">
    <p class="ccard__label">${icon('clock')}${c.hours}</p>
    ${openBadge(ctx)}
    ${hoursList(ctx)}
  </div>
  <div class="ccard">
    <p class="ccard__label">${icon('building')}${c.reqs}</p>
    <div class="reqs"><b>${site.legalName}</b><span>${c.reg}: ${site.regCode}</span><span>${c.vat}: ${site.vatNumber}</span></div>
  </div>
</div>`;

    const map = html`<div class="map" data-map data-map-src="${embed.replace(/&/g, '&amp;')}" data-map-title="${c.mapTitle}">
  ${mapArt}
  <div class="map__pin" aria-hidden="true"><span class="map__pin-label">AutoPunkt</span><span class="map__pin-dot"></span></div>
  <div class="map__ui">
    <p class="map__note">${c.mapNote}</p>
    <button class="btn btn--primary btn--sm" type="button" data-map-load>${icon('pin')}${c.mapShow}</button>
  </div>
</div>`;

    const route = html`<section class="section section--alt" aria-labelledby="route-title">
  <div class="container">
    <div class="sec-head"><p class="eyebrow"><span class="eyebrow__num">01</span>${c.routeEyebrow}</p><h2 class="h2" id="route-title">${c.routeTitle}</h2></div>
    <ul class="route" data-stagger>
      ${c.routeItems.map(([ic, t, d]) => `<li class="feature reveal"><span class="feature__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`)}
    </ul>
  </div>
</section>`;

    const faqBlock = html`<section class="section" id="faq" aria-labelledby="faq-title">
  <div class="container">
    <div class="sec-head"><p class="eyebrow"><span class="eyebrow__num">02</span>${c.faqEyebrow}</p><h2 class="h2" id="faq-title">${c.faqTitle}</h2></div>
    <div class="faq">
      ${faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${L(f.q)}<span class="plus" aria-hidden="true"></span></summary><div class="faq__body"><p>${L(f.a)}</p></div></details>`)}
    </div>
  </div>
</section>`;

    return html`${pageHero(ctx, this, { title: c.title, lead: c.lead, photo: 'garage' })}
<section class="section section--tight" aria-label="${c.title}">
  <div class="container contact-grid">
    ${cards}
    ${map}
  </div>
</section>
${route}
${faqBlock}
${ctaSection(ctx)}`;
  },
};
