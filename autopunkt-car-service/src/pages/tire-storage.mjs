// Хранение шин (шинный отель)
import { storageFeatures, storageSteps, storageFaq, tirePrices } from '../data.mjs';
import { html } from '../lib/html.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, faqSchema } from '../lib/layout.mjs';

const COPY = {
  ru: {
    title: 'Хранение шин',
    lead: 'Тёплый сухой склад, мойка и фотоотчёт перед хранением, страховка и SMS-напоминание о сезоне. Освободите балкон и багажник.',
    facts: [['от 30 €', 'за сезон'], ['+5…+20 °C', 'круглый год'], ['до 2 000 €', 'страховка']],
    cta: 'Оставить заявку',
    condEyebrow: 'Условия',
    condTitle: 'Шинный отель, а не угол в гараже',
    condLead: 'Шины теряют свойства от мороза, солнца и неправильной укладки. Поэтому храним их как положено — и отвечаем за сохранность.',
    priceEyebrow: 'Цены',
    priceTitle: 'Стоимость за сезон',
    priceLead: 'Комплект из 4 колёс, до 6 месяцев. Мойка, проверка и фотоотчёт уже включены в цену.',
    th: 'Комплект',
    rowTires: 'Шины без дисков',
    rowWheels: 'Колёса на дисках',
    note: 'SUV и бусы: +5 € к цене. При смене шин в AutoPunkt хранение на 10 % дешевле.',
    stepsEyebrow: 'Как это работает',
    stepsTitle: 'Три шага до пустого балкона',
    formEyebrow: 'Заявка',
    formTitle: 'Забронируйте место на складе',
    formLead: 'Оставьте контакты — перезвоним в течение часа в рабочее время и подберём время смены шин.',
    name: 'Имя',
    phone: 'Телефон',
    plate: 'Госномер',
    radius: 'Радиус',
    vtype: 'Тип авто',
    types: { car: 'Легковой', suv: 'SUV', van: 'Бус' },
    what: 'Что храним',
    rims: { no: 'Шины без дисков', yes: 'Колёса на дисках' },
    change: 'Нужна и смена шин (−10 % на хранение)',
    comment: 'Комментарий',
    commentPh: 'Например: зимние на дисках, один диск с царапиной',
    optional: '(необязательно)',
    submit: 'Отправить заявку',
    privacy: 'Отправляя заявку, вы соглашаетесь на обработку данных для связи с вами.',
    asideLabel: 'Хранение за сезон',
    included: ['Мойка и сушка колёс', 'Проверка протектора и фото', 'Чехлы и маркировка', 'Страховка до 2 000 €'],
    ok: { title: 'Заявка принята!', text: 'Перезвоним на', text2: 'в течение часа в рабочее время и подберём время.', demo: 'Демо-режим: данные никуда не отправляются.' },
    faqEyebrow: 'Вопросы',
    faqTitle: 'Частые вопросы о хранении',
  },
  et: {
    title: 'Rehvihotell',
    lead: 'Soe ja kuiv ladu, pesu ja fotoaruanne enne hoiustamist, kindlustus ning SMS-meeldetuletus hooaja alguses. Vabastage rõdu ja pagasiruum.',
    facts: [['alates 30 €', 'hooaeg'], ['+5…+20 °C', 'aasta ringi'], ['kuni 2000 €', 'kindlustus']],
    cta: 'Jäta päring',
    condEyebrow: 'Tingimused',
    condTitle: 'Rehvihotell, mitte nurk garaažis',
    condLead: 'Rehvid kaotavad omadused külma, päikese ja vale ladustamise tõttu. Seepärast hoiame neid õigesti — ja vastutame nende säilimise eest.',
    priceEyebrow: 'Hinnad',
    priceTitle: 'Hind hooajaks',
    priceLead: '4 rattast koosnev komplekt kuni 6 kuuks. Pesu, kontroll ja fotoaruanne on hinnas.',
    th: 'Komplekt',
    rowTires: 'Rehvid ilma velgedeta',
    rowWheels: 'Rattad velgedel',
    note: 'Maasturid ja kaubikud: +5 €. Kui vahetate rehvid AutoPunktis, on hoiustamine 10 % soodsam.',
    stepsEyebrow: 'Kuidas see käib',
    stepsTitle: 'Kolm sammu vaba rõduni',
    formEyebrow: 'Päring',
    formTitle: 'Broneerige koht laos',
    formLead: 'Jätke kontaktid — helistame tööajal tunni jooksul tagasi ja leiame rehvivahetuseks sobiva aja.',
    name: 'Nimi',
    phone: 'Telefon',
    plate: 'Registreerimismärk',
    radius: 'Velje läbimõõt',
    vtype: 'Auto tüüp',
    types: { car: 'Sõiduauto', suv: 'Maastur', van: 'Kaubik' },
    what: 'Mida hoiustame',
    rims: { no: 'Rehvid ilma velgedeta', yes: 'Rattad velgedel' },
    change: 'Vajan ka rehvivahetust (hoiustamine −10 %)',
    comment: 'Kommentaar',
    commentPh: 'Näiteks: talverehvid velgedel, ühel veljel kriimustus',
    optional: '(valikuline)',
    submit: 'Saada päring',
    privacy: 'Päringu saatmisega nõustute andmete töötlemisega teiega ühenduse võtmiseks.',
    asideLabel: 'Hoiustamine hooajaks',
    included: ['Rataste pesu ja kuivatamine', 'Mustri kontroll ja foto', 'Kotid ja märgistus', 'Kindlustus kuni 2000 €'],
    ok: { title: 'Päring on vastu võetud!', text: 'Helistame numbrile', text2: 'tööajal tunni jooksul tagasi ja leiame sobiva aja.', demo: 'Demorežiim: andmeid ei saadeta kuhugi.' },
    faqEyebrow: 'Küsimused',
    faqTitle: 'Korduma kippuvad küsimused',
  },
};

export default {
  slug: 'tire-storage',
  priority: '0.8',
  crumb: { ru: 'Хранение шин', et: 'Rehvihotell' },
  title: {
    ru: 'Хранение шин в Нарве — шинный отель от 30 € за сезон | AutoPunkt',
    et: 'Rehvihotell Narvas — rehvide hoiustamine alates 30 € | AutoPunkt',
  },
  description: {
    ru: 'Сезонное хранение шин и колёс в Нарве: отапливаемый склад, мойка, фотоотчёт, страховка и SMS-напоминание. От 30 € за сезон.',
    et: 'Rehvide ja rataste hooajaline hoiustamine Narvas: köetav ladu, pesu, fotoaruanne, kindlustus ja SMS-meeldetuletus. Alates 30 € hooaja eest.',
  },
  schema: (ctx) => [faqSchema(ctx, storageFaq)],

  render(ctx) {
    const { L, lang } = ctx;
    const c = COPY[lang];
    const S = tirePrices.storage;
    const initial = S.tires[0];
    const initialDiscount = Math.round(initial * 0.9 * 100) / 100;

    const extra = html`<div class="page-hero__extra">
  ${c.facts.map(([v, l]) => `<div class="fact"><span>${l}</span><b>${v}</b></div>`)}
</div>
<div class="page-hero__extra"><a class="btn btn--primary btn--lg" href="#request">${c.cta}${icon('arrow')}</a></div>`;

    const features = html`<section class="section" aria-labelledby="cond-title">
  <div class="container">
    <div class="sec-head sec-head--split">
      <div><p class="eyebrow"><span class="eyebrow__num">01</span>${c.condEyebrow}</p><h2 class="h2" id="cond-title" style="margin-top:18px">${c.condTitle}</h2></div>
      <p class="lead">${c.condLead}</p>
    </div>
    <ul class="features" data-stagger>
      ${storageFeatures.map((f) => `<li class="feature reveal"><span class="feature__icon">${icon(f.icon)}</span><h3>${L(f.title)}</h3><p>${L(f.text)}</p></li>`)}
    </ul>
  </div>
</section>`;

    const prices = html`<section class="section section--alt" aria-labelledby="sprice-title">
  <div class="container">
    <div class="sec-head sec-head--split">
      <div><p class="eyebrow"><span class="eyebrow__num">02</span>${c.priceEyebrow}</p><h2 class="h2" id="sprice-title" style="margin-top:18px">${c.priceTitle}</h2></div>
      <p class="lead">${c.priceLead}</p>
    </div>
    <table class="ptable ptable--matrix">
      <caption class="sr-only">${c.priceTitle}</caption>
      <thead><tr><th scope="col">${c.th}</th><th scope="col">R13–R16</th><th scope="col">R17–R18</th><th scope="col">R19–R21</th></tr></thead>
      <tbody>
        <tr><th scope="row">${c.rowTires}</th>${S.tires.map((p) => `<td><span class="price">${ctx.money(p)}</span></td>`)}</tr>
        <tr><th scope="row">${c.rowWheels}</th>${S.wheels.map((p) => `<td><span class="price">${ctx.money(p)}</span></td>`)}</tr>
      </tbody>
    </table>
    <p class="price-note">${icon('info')}<span>${c.note}</span></p>
  </div>
</section>`;

    const steps = html`<section class="section" aria-labelledby="ssteps-title">
  <div class="container">
    <div class="sec-head"><p class="eyebrow"><span class="eyebrow__num">03</span>${c.stepsEyebrow}</p><h2 class="h2" id="ssteps-title">${c.stepsTitle}</h2></div>
    <ol class="tsteps" data-stagger>
      ${storageSteps.map((s) => `<li class="tstep reveal"><h3>${L(s.title)}</h3><p>${L(s.text)}</p></li>`)}
    </ol>
  </div>
</section>`;

    const radio = (name, value, label, checked) => `<label class="chip"><input class="vh-input" type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}>${label}</label>`;

    const form = html`<section class="section section--alt" id="request" aria-labelledby="form-title">
  <div class="container">
    <div class="sec-head sec-head--split">
      <div><p class="eyebrow"><span class="eyebrow__num">04</span>${c.formEyebrow}</p><h2 class="h2" id="form-title" style="margin-top:18px">${c.formTitle}</h2></div>
      <p class="lead">${c.formLead}</p>
    </div>
    <div class="form-card">
      <form class="form" data-storage-form novalidate>
        <div class="form-grid form-grid--2">
          <div class="field">
            <label for="s-phone">${c.phone}</label>
            <div class="input-group"><span class="input-group__prefix" aria-hidden="true">+372</span><input class="input" id="s-phone" data-field="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="5123 4567" aria-describedby="s-phone-err" required></div>
            <p class="field__error" id="s-phone-err" data-error="phone"></p>
          </div>
          <div class="field">
            <label for="s-name">${c.name} <span class="opt-note">${c.optional}</span></label>
            <input class="input" id="s-name" name="name" autocomplete="name">
          </div>
          <div class="field">
            <label for="s-plate">${c.plate}</label>
            <input class="input" id="s-plate" data-field="plate" name="plate" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="123 ABC" maxlength="10" aria-describedby="s-plate-err" required>
            <p class="field__error" id="s-plate-err" data-error="plate"></p>
          </div>
          <div class="field">
            <label for="s-radius">${c.radius}</label>
            <select class="input" id="s-radius" name="radius">
              ${tirePrices.radii.map((r) => `<option value="${r}"${r === 16 ? ' selected' : ''}>R${r}</option>`)}
            </select>
          </div>
          <fieldset class="field">
            <legend class="form-legend">${c.vtype}</legend>
            <div class="seg seg--radio">${['car', 'suv', 'van'].map((t, i) => radio('vtype', t, c.types[t], i === 0))}</div>
          </fieldset>
          <fieldset class="field">
            <legend class="form-legend">${c.what}</legend>
            <div class="seg seg--radio">${radio('rims', 'no', c.rims.no, true)}${radio('rims', 'yes', c.rims.yes, false)}</div>
          </fieldset>
          <label class="check field--full"><input type="checkbox" name="change" value="1" checked><span class="check__text">${c.change}</span></label>
          <div class="field field--full">
            <label for="s-comment">${c.comment} <span class="opt-note">${c.optional}</span></label>
            <textarea class="input" id="s-comment" name="comment" rows="3" placeholder="${c.commentPh}"></textarea>
          </div>
        </div>
        <button class="btn btn--primary btn--lg" type="submit"><span>${c.submit}</span></button>
        <p class="privacy">${icon('shield')}<span>${c.privacy}</span></p>
      </form>
      <aside class="form-aside" aria-label="${c.asideLabel}">
        <p class="calc__label">${c.asideLabel}</p>
        <p class="calc__total"><span data-storage-total>${ctx.num(initialDiscount, 2)}</span><span class="calc__cur">€</span></p>
        <p class="form-aside__old" data-storage-old><s>${ctx.money(initial)}</s> · −10 %</p>
        <ul class="checklist">${c.included.map((x) => `<li>${x}</li>`)}</ul>
      </aside>
      <div class="form-success" data-storage-success hidden tabindex="-1">
        <svg class="success__check" viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="42"/><path d="M28 47.5l12 12 24-26"/></svg>
        <h3 class="success__title">${c.ok.title}</h3>
        <p class="success__lead">${c.ok.text} <b data-s="phone"></b> ${c.ok.text2}</p>
        <p class="success__demo">${c.ok.demo}</p>
      </div>
    </div>
  </div>
</section>`;

    const faqBlock = html`<section class="section" aria-labelledby="sfaq-title">
  <div class="container">
    <div class="sec-head"><p class="eyebrow"><span class="eyebrow__num">05</span>${c.faqEyebrow}</p><h2 class="h2" id="sfaq-title">${c.faqTitle}</h2></div>
    <div class="faq">
      ${storageFaq.map((f) => `<details><summary>${L(f.q)}<span class="plus" aria-hidden="true"></span></summary><div class="faq__body"><p>${L(f.a)}</p></div></details>`)}
    </div>
  </div>
</section>`;

    return html`${pageHero(ctx, this, { title: c.title, lead: c.lead, photo: 'storage', extra })}
${features}
${prices}
${steps}
${form}
${faqBlock}`;
  },
};
