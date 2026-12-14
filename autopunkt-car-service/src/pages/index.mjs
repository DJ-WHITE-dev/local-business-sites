// Главная
import site from '../config.mjs';
import { services, quickServices, widgetServices, reviews, brands, whyUs, howSteps } from '../data.mjs';
import { html } from '../lib/html.mjs';
import { icon, stars } from '../lib/icons.mjs';
import { img, picture } from '../lib/img.mjs';
import { businessSchema, ctaSection } from '../lib/layout.mjs';

const COPY = {
  ru: {
    badge: 'Онлайн-запись 24/7',
    kicker: 'Автосервис в Нарве',
    lines: ['Шины.', 'Диагностика.', 'Ремонт.'],
    lead: 'Онлайн-запись за минуту, 4 бокса без очередей, цена — до начала работ и гарантия 12 месяцев на все работы.',
    trust: ['4,9 · 612 отзывов в Google', 'Гарантия 12 мес.', 'Пн–Пт 8–19, Сб 9–16'],
    w: {
      title: 'Запись онлайн',
      sub: 'Свободное время на неделю',
      service: 'Услуга',
      day: 'День',
      time: 'Время',
      pick: 'Выберите удобное время',
      go: 'Продолжить запись',
      note: 'Займёт меньше минуты · или позвоните',
    },
    statsLabel: 'AutoPunkt в цифрах',
    stats: ['лет работаем в Нарве', 'машин обслуживаем за год', 'рейтинг Google, 612 отзывов', 'в среднем занимает смена колёс'],
    minUnit: 'мин',
    s: {
      eyebrow: 'Услуги',
      title: 'Всё для машины — в одном месте',
      lead: 'Шесть направлений, одна команда и гарантия 12 месяцев на все работы. Цены — на сайте, без звёздочек и «от обстоятельств».',
      all: 'Все услуги и цены',
      season: 'Сезон',
      more: 'Подробнее',
    },
    why: {
      eyebrow: 'Почему мы',
      title: 'Сервис, к которому возвращаются',
      lead: 'Мы зарабатываем на постоянных клиентах, а не на разовых чеках. Поэтому объясняем, показываем и не навязываем лишнего.',
      tag: 'Бокс 2 · идёт работа',
    },
    how: {
      eyebrow: 'Как это работает',
      title: 'Четыре шага — и машина готова',
      cta: 'Записаться онлайн',
      or: 'или позвоните',
    },
    r: {
      eyebrow: 'Отзывы',
      title: 'Нам доверяют соседи',
      meta: '612 отзывов в Google',
      ratingLabel: 'Рейтинг 4,9 из 5',
      prev: 'Предыдущий отзыв',
      next: 'Следующий отзыв',
      list: 'Отзывы клиентов',
    },
    b: {
      eyebrow: 'Марки',
      title: 'Работаем со всеми популярными марками',
      note: 'Легковые, SUV и бусы до 3,5 т, включая гибриды. Дилерское и мультимарочное оборудование.',
    },
  },
  et: {
    badge: 'Online-broneering 24/7',
    kicker: 'Autoteenindus Narvas',
    lines: ['Rehvid.', 'Diagnostika.', 'Remont.'],
    lead: 'Online-broneering minutiga, 4 boksi ilma järjekorrata, hind enne töö algust ja 12-kuuline garantii kõigile töödele.',
    trust: ['4,9 · 612 arvustust Google’is', '12-kuuline garantii', 'E–R 8–19, L 9–16'],
    w: {
      title: 'Broneeri aeg',
      sub: 'Vabad ajad nädal ette',
      service: 'Teenus',
      day: 'Päev',
      time: 'Kellaaeg',
      pick: 'Valige sobiv kellaaeg',
      go: 'Jätka broneerimist',
      note: 'Võtab alla minuti · või helistage',
    },
    statsLabel: 'AutoPunkt numbrites',
    stats: ['aastat Narvas', 'autot teenindame aastas', 'Google’i hinnang, 612 arvustust', 'kestab keskmiselt rataste vahetus'],
    minUnit: 'min',
    s: {
      eyebrow: 'Teenused',
      title: 'Kõik autole ühest kohast',
      lead: 'Kuus valdkonda, üks meeskond ja 12-kuuline garantii kõigile töödele. Hinnad on kodulehel — ilma tärnide ja üllatusteta.',
      all: 'Kõik teenused ja hinnad',
      season: 'Hooaeg',
      more: 'Loe lähemalt',
    },
    why: {
      eyebrow: 'Miks meie',
      title: 'Teenindus, kuhu tullakse tagasi',
      lead: 'Teenime püsiklientidelt, mitte ühekordsetelt arvetelt. Seepärast selgitame, näitame ja ei suru midagi üleliigset peale.',
      tag: 'Boks 2 · töö käib',
    },
    how: {
      eyebrow: 'Kuidas see käib',
      title: 'Neli sammu ja auto on valmis',
      cta: 'Broneeri online',
      or: 'või helistage',
    },
    r: {
      eyebrow: 'Arvustused',
      title: 'Meid usaldavad naabrid',
      meta: '612 arvustust Google’is',
      ratingLabel: 'Hinnang 4,9 / 5',
      prev: 'Eelmine arvustus',
      next: 'Järgmine arvustus',
      list: 'Klientide arvustused',
    },
    b: {
      eyebrow: 'Margid',
      title: 'Teenindame kõiki levinud marke',
      note: 'Sõiduautod, maasturid ja kaubikud kuni 3,5 t, sh hübriidid. Margi- ja multimargiseadmed.',
    },
  },
};

const svc = (id) => services.find((s) => s.id === id);

export default {
  slug: 'index',
  priority: '1.0',
  crumb: { ru: 'Главная', et: 'Avaleht' },
  title: {
    ru: 'AutoPunkt — автосервис в Нарве: шиномонтаж, диагностика, ремонт',
    et: 'AutoPunkt — autoteenindus Narvas: rehvitööd, diagnostika, remont',
  },
  description: {
    ru: 'Шиномонтаж, хранение шин, компьютерная диагностика, ТО и ремонт в Нарве. 4 бокса, онлайн-запись за минуту, цена до начала работ, гарантия 12 месяцев.',
    et: 'Rehvivahetus, rehvihotell, arvutidiagnostika, hooldus ja remont Narvas. 4 boksi, online-broneering minutiga, hind enne tööd ja 12-kuuline garantii.',
  },
  schema: (ctx) => [
    businessSchema(ctx),
    { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: ctx.abs('index'), inLanguage: ctx.lang },
  ],

  render(ctx) {
    const { L, lang } = ctx;
    const c = COPY[lang];
    const priceOf = (s) => (s.id === 'repair' ? `${ctx.money(s.price)} ${ctx.t.perHour}` : `${ctx.t.from} ${ctx.money(s.price)}`);

    // ── Hero ──
    const quick = quickServices.map((id) => {
      const s = svc(id);
      return `<a class="quick__btn" href="${ctx.href('booking', `?service=${id}`)}">${icon(s.icon, 'quick__icon')}<span class="quick__text"><span class="quick__label">${L(s.quick)}</span><span class="quick__price">${priceOf(s)}</span></span>${icon('arrowUpRight', 'quick__go')}</a>`;
    });

    const widget = html`<div class="qb" data-qb>
      <div class="qb__head"><h2 class="qb__title">${c.w.title}</h2><p class="qb__sub">${c.w.sub}</p></div>
      <p class="qb__label" id="qb-service">${c.w.service}</p>
      <div class="seg" role="group" aria-labelledby="qb-service">
        ${widgetServices.map((id, i) => `<button type="button" class="chip" data-qb-service="${id}" aria-pressed="${i === 0}">${icon(svc(id).icon)}${L(svc(id).quick)}</button>`)}
      </div>
      <p class="qb__label" id="qb-day">${c.w.day}</p>
      <div class="days" data-qb-days role="group" aria-labelledby="qb-day"></div>
      <p class="qb__label" id="qb-time">${c.w.time}</p>
      <div class="times" data-qb-times role="group" aria-labelledby="qb-time"></div>
      <p class="qb__pick" data-qb-pick aria-live="polite">${c.w.pick}</p>
      <a class="btn btn--primary btn--lg btn--block" data-qb-go href="${ctx.href('booking', '?service=tires')}">${c.w.go}${icon('arrow')}</a>
      <p class="qb__note">${c.w.note} <a href="tel:${site.phone}">${site.phoneDisplay}</a></p>
    </div>`;

    const hero = html`<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">${picture('hero', lang, { priority: true })}</div>
  <div class="hero__shade"></div>
  <div class="hero__grid" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="hero__badge"><span class="pulse" aria-hidden="true"></span><span data-nearest>${c.badge}</span></p>
      <h1 class="hero__title" id="hero-title"><span class="hero__kicker">${c.kicker}</span> ${c.lines.map((l, i) => `<span class="line${i === 2 ? ' line--accent' : ''}">${l}</span> `)}</h1>
      <p class="hero__lead">${c.lead}</p>
      <div class="quick">${quick}</div>
    </div>
    ${widget}
  </div>
</section>`;

    // ── Цифры ──
    const years = ctx.year - site.founded;
    const stat = (value, label, { dec = 0, unit = '', unitSm = false } = {}) => {
      const final = ctx.num(value, dec);
      return `<li class="stat reveal"><p class="stat__num"><span class="stat__val" data-count="${value}" data-decimals="${dec}" data-final="${final}"><span>${final}</span></span>${unit ? `<span class="stat__unit${unitSm ? ' stat__unit--sm' : ''}">${unit}</span>` : ''}</p><p class="stat__label">${label}</p></li>`;
    };
    const statsBlock = html`<section class="stats-wrap" aria-label="${c.statsLabel}">
  <div class="container">
    <ul class="stats" data-stagger>
      ${stat(years, c.stats[0])}
      ${stat(site.carsPerYear, c.stats[1], { unit: '+' })}
      ${stat(site.rating, c.stats[2], { dec: 1, unit: icon('star') })}
      ${stat(site.avgTireChange, c.stats[3], { unit: c.minUnit, unitSm: true })}
    </ul>
  </div>
</section>`;

    // ── Услуги ──
    const num = (id) => String(services.findIndex((s) => s.id === id) + 1).padStart(2, '0');
    const meta = (s) => `<div class="svc-card__meta"><span>${icon('clock')}${L(s.duration)}</span><span class="svc-card__price"><small>${ctx.t.from}</small>${ctx.money(s.price)}</span></div>`;
    const card = (id) => {
      const s = svc(id);
      return `<a class="svc-card reveal" href="${ctx.href('services', '#' + id)}"><div class="svc-card__top"><span class="svc-card__icon">${icon(s.icon)}</span><span class="svc-card__num">${num(id)}</span></div><h3 class="svc-card__title">${L(s.name)}</h3><p class="svc-card__text">${L(s.short)}</p>${meta(s)}</a>`;
    };
    const tires = svc('tires');
    const storage = svc('storage');
    const servicesBlock = html`<section class="section" id="services" aria-labelledby="services-title">
  <div class="container">
    <div class="sec-head sec-head--split">
      <div><p class="eyebrow"><span class="eyebrow__num">01</span>${c.s.eyebrow}</p><h2 class="h2" id="services-title">${c.s.title}</h2></div>
      <div class="sec-head__aside"><p class="lead">${c.s.lead}</p><a class="link-arrow" href="${ctx.href('services')}">${c.s.all}${icon('arrow')}</a></div>
    </div>
    <div class="svc-grid" data-stagger>
      <a class="svc-card svc-card--feature reveal" href="${ctx.href('services', '#tires')}">
        <div class="svc-card__bg">${img('tires', lang, { widths: [420, 640, 960], ratio: 0.8, sizes: '(min-width: 1100px) 33vw, 100vw', cls: 'photo photo--bw' })}</div>
        <span class="badge svc-card__badge">${icon('tire')}${c.s.season}</span>
        <div class="svc-card__top"><span class="svc-card__icon">${icon('tire')}</span><span class="svc-card__num">01</span></div>
        <h3 class="svc-card__title">${L(tires.name)}</h3>
        <p class="svc-card__text">${L(tires.short)}</p>
        ${meta(tires)}
      </a>
      ${['diagnostics', 'maintenance', 'repair', 'inspection'].map(card)}
      <a class="svc-card svc-card--wide reveal" href="${ctx.href('tire-storage')}">
        <div class="svc-card__bg">${img('storage', lang, { widths: [640, 960, 1400], ratio: 2.2, sizes: '100vw', cls: 'photo photo--bw' })}</div>
        <div class="svc-card__body">
          <div class="svc-card__top"><span class="svc-card__icon">${icon('stack')}</span></div>
          <h3 class="svc-card__title">${L(storage.name)}</h3>
          <p class="svc-card__text">${L(storage.short)}</p>
          <div class="svc-card__meta"><span>${icon('thermo')}+5…+20 °C</span><span class="svc-card__price"><small>${ctx.t.from}</small>${ctx.money(storage.price)}</span></div>
        </div>
      </a>
    </div>
  </div>
</section>`;

    // ── Почему мы ──
    const why = html`<section class="section section--alt" aria-labelledby="why-title">
  <div class="container why">
    <div class="why__media reveal">
      ${img('team', lang, { widths: [480, 720, 1000], ratio: 0.8, sizes: '(min-width: 960px) 45vw, 100vw', cls: 'photo photo--bw' })}
      <span class="frame-corners" aria-hidden="true"></span>
      <p class="why__tag"><span class="pulse" aria-hidden="true"></span>${c.why.tag}</p>
    </div>
    <div>
      <p class="eyebrow"><span class="eyebrow__num">02</span>${c.why.eyebrow}</p>
      <h2 class="h2" id="why-title" style="margin-top:18px">${c.why.title}</h2>
      <p class="lead" style="margin-top:20px">${c.why.lead}</p>
      <ul class="why__list" data-stagger>
        ${whyUs.map((w) => `<li class="why__item reveal"><span class="why__icon">${icon(w.icon)}</span><div><h3>${L(w.title)}</h3><p>${L(w.text)}</p></div></li>`)}
      </ul>
    </div>
  </div>
</section>`;

    // ── Как это работает ──
    const how = html`<section class="section" aria-labelledby="how-title">
  <div class="container">
    <div class="sec-head"><p class="eyebrow"><span class="eyebrow__num">03</span>${c.how.eyebrow}</p><h2 class="h2" id="how-title">${c.how.title}</h2></div>
    <ol class="steps" data-stagger>
      ${howSteps.map((s, i) => `<li class="step reveal"><span class="step__icon">${icon(s.icon)}</span><div><p class="step__n">0${i + 1}</p><h3>${L(s.title)}</h3><p>${L(s.text)}</p></div></li>`)}
    </ol>
    <div class="how__cta">
      <a class="btn btn--primary btn--lg" href="${ctx.href('booking')}">${c.how.cta}${icon('arrow')}</a>
      <p>${c.how.or} <a href="tel:${site.phone}">${site.phoneDisplay}</a></p>
    </div>
  </div>
</section>`;

    // ── Отзывы ──
    const initials = (name) => name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2);
    const reviewsBlock = html`<section class="section section--alt" aria-labelledby="reviews-title">
  <div class="container" data-carousel>
    <div class="reviews-head">
      <div><p class="eyebrow"><span class="eyebrow__num">04</span>${c.r.eyebrow}</p><h2 class="h2" id="reviews-title" style="margin-top:18px">${c.r.title}</h2></div>
      <div class="rating"><p class="rating__num">${ctx.num(site.rating, 1)}</p><div>${stars(5, c.r.ratingLabel)}<p class="rating__meta">${c.r.meta}</p></div></div>
      <div class="carousel-nav">
        <button class="icon-btn" type="button" data-prev aria-label="${c.r.prev}">${icon('arrowLeft')}</button>
        <button class="icon-btn" type="button" data-next aria-label="${c.r.next}">${icon('arrow')}</button>
      </div>
    </div>
    <ul class="carousel" data-track tabindex="0" aria-label="${c.r.list}">
      ${reviews.map((r) => `<li class="review"><div class="review__top">${stars(5)}<span class="review__when">${L(r.when)}</span></div><p class="review__text">${L(r.text)}</p><div class="review__who"><span class="avatar" aria-hidden="true">${initials(r.name)}</span><div><p class="review__name">${r.name}</p><p class="review__car">${r.car}</p></div><span class="review__tag">${L(svc(r.service).tag)}</span></div></li>`)}
    </ul>
  </div>
</section>`;

    // ── Марки ──
    const brandItems = brands.map((b) => `<li>${b}</li>`).join('');
    const brandsBlock = html`<section class="brands" aria-labelledby="brands-title">
  <div class="container brands__head">
    <div><p class="eyebrow"><span class="eyebrow__num">05</span>${c.b.eyebrow}</p><h2 class="h3" id="brands-title" style="margin-top:14px">${c.b.title}</h2></div>
    <p class="brands__note">${c.b.note}</p>
  </div>
  <div class="marquee">
    <ul class="marquee__list">${brandItems}</ul>
    <ul class="marquee__list" aria-hidden="true">${brandItems}</ul>
  </div>
</section>`;

    return html`${hero}
${statsBlock}
${servicesBlock}
${why}
${how}
${reviewsBlock}
${brandsBlock}
${ctaSection(ctx)}`;
  },
};
