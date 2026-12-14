// Услуги
import { services } from '../data.mjs';
import { html } from '../lib/html.mjs';
import { icon } from '../lib/icons.mjs';
import { img } from '../lib/img.mjs';
import { pageHero, ctaSection, businessSchema } from '../lib/layout.mjs';

const COPY = {
  ru: {
    title: 'Услуги',
    lead: 'Шесть направлений — одна команда и одна гарантия: 12 месяцев на все работы. Что входит, сколько длится и сколько стоит — по каждой услуге.',
    jump: 'Перейти к услуге',
    includes: 'Что входит',
    duration: 'Длительность',
    price: 'Цена',
    warranty: 'Гарантия',
    warrantyVal: '12 мес.',
    insurance: 'Страховка',
    insuranceVal: 'до 2 000 €',
    book: 'Записаться',
    prices: 'Все цены',
    storageMore: 'Условия хранения',
    facts: ['6 направлений', '4 бокса', 'Гарантия 12 мес.'],
  },
  et: {
    title: 'Teenused',
    lead: 'Kuus valdkonda — üks meeskond ja üks garantii: 12 kuud kõigile töödele. Iga teenuse juures näete, mis on hinnas, kui kaua see kestab ja palju maksab.',
    jump: 'Liigu teenuse juurde',
    includes: 'Mis on hinnas',
    duration: 'Kestus',
    price: 'Hind',
    warranty: 'Garantii',
    warrantyVal: '12 kuud',
    insurance: 'Kindlustus',
    insuranceVal: 'kuni 2000 €',
    book: 'Broneeri aeg',
    prices: 'Kõik hinnad',
    storageMore: 'Hoiustamise tingimused',
    facts: ['6 valdkonda', '4 boksi', '12-kuuline garantii'],
  },
};

export default {
  slug: 'services',
  priority: '0.9',
  crumb: { ru: 'Услуги', et: 'Teenused' },
  title: {
    ru: 'Услуги автосервиса в Нарве — шины, диагностика, ТО, ремонт | AutoPunkt',
    et: 'Autoteeninduse teenused Narvas — rehvid, diagnostika, hooldus | AutoPunkt',
  },
  description: {
    ru: 'Шиномонтаж и смена колёс, хранение шин, компьютерная диагностика, ТО и замена масла, слесарный ремонт, подготовка к техосмотру. Что входит, сроки и цены.',
    et: 'Rehvitööd ja rehvivahetus, rehvihotell, arvutidiagnostika, hooldus ja õlivahetus, remonditööd ning ülevaatuseks ettevalmistus. Mis on hinnas, kestus ja hinnad.',
  },
  schema: (ctx) => [businessSchema(ctx)],

  render(ctx) {
    const { L, lang } = ctx;
    const c = COPY[lang];

    const extra = `<div class="page-hero__extra">${c.facts.map((f) => `<span class="chip">${icon('check')}${f}</span>`).join('')}</div>`;

    const anchors = html`<nav class="anchors" data-spy aria-label="${c.jump}">
  <div class="container">
    <ul class="anchors__list">
      ${services.map((s) => `<li><a class="chip" href="#${s.id}">${icon(s.icon)}${L(s.tag)}</a></li>`)}
    </ul>
  </div>
</nav>`;

    const blocks = services.map((s, i) => {
      const n = String(i + 1).padStart(2, '0');
      const isStorage = s.id === 'storage';
      const priceFact = `<b><small>${ctx.t.from}</small>${ctx.money(s.price)}${s.unit ? ` <small>/ ${L(s.unit)}</small>` : ''}</b>`;
      const actions = isStorage
        ? `<a class="btn btn--primary" href="${ctx.href('tire-storage')}">${c.storageMore}${icon('arrow')}</a><a class="btn btn--ghost" href="${ctx.href('tire-storage', '#request')}">${ctx.L({ ru: 'Оставить заявку', et: 'Jäta päring' })}</a>`
        : `<a class="btn btn--primary" href="${ctx.href('booking', `?service=${s.id}`)}">${c.book}${icon('arrow')}</a><a class="btn btn--ghost" href="${ctx.href('prices', `#${s.priceTab}`)}">${c.prices}</a>`;
      return html`<section class="svc-block" id="${s.id}" aria-labelledby="${s.id}-title">
  <div class="svc-block__media reveal" data-num="${n}">
    ${img(s.photo, lang, { widths: [480, 800, 1200], ratio: 4 / 3, sizes: '(min-width: 960px) 50vw, 100vw', cls: 'photo photo--bw' })}
    <span class="frame-corners" aria-hidden="true"></span>
  </div>
  <div class="svc-block__body reveal">
    <p class="eyebrow"><span class="eyebrow__num">${n}</span>${L(s.tag)}</p>
    <h2 class="svc-block__title" id="${s.id}-title">${L(s.name)}</h2>
    <p class="svc-block__text">${L(s.text)}</p>
    <h3 class="svc-block__sub">${c.includes}</h3>
    <ul class="checklist">${L(s.includes).map((x) => `<li>${x}</li>`)}</ul>
    <div class="facts">
      <div class="fact"><span>${c.duration}</span><b>${L(s.duration)}</b></div>
      <div class="fact"><span>${c.price}</span>${priceFact}</div>
      <div class="fact"><span>${isStorage ? c.insurance : c.warranty}</span><b>${isStorage ? c.insuranceVal : c.warrantyVal}</b></div>
    </div>
    <div class="svc-block__actions">${actions}</div>
  </div>
</section>`;
    });

    return html`${pageHero(ctx, this, { title: c.title, lead: c.lead, photo: 'repair', extra })}
${anchors}
<div class="container">
${blocks}
</div>
${ctaSection(ctx)}`;
  },
};
