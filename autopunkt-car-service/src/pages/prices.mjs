// Цены + калькулятор шиномонтажа
import { priceTabs, tirePrices } from '../data.mjs';
import { html } from '../lib/html.mjs';
import { icon, vehicle } from '../lib/icons.mjs';
import { pageHero, ctaSection } from '../lib/layout.mjs';

const COPY = {
  ru: {
    title: 'Цены',
    lead: 'Прозрачный прайс без звёздочек. Цены указаны с НДС, окончательную стоимость ремонта согласуем до начала работ.',
    listEyebrow: 'Прайс-лист',
    listTitle: 'Цены на работы',
    listLead: 'Выберите раздел. Время — ориентировочное, для большинства легковых авто.',
    tabsLabel: 'Разделы прайса',
    th: ['Работа', 'Время', 'Цена'],
    note: 'Все цены с НДС 24 %. Запчасти и материалы оплачиваются отдельно. Стоимость ремонта согласуем до начала работ — без вашего «да» ничего не делаем.',
    calcEyebrow: 'Калькулятор',
    calcTitle: 'Сколько стоит шиномонтаж',
    calcLead: 'Выберите тип авто и радиус диска — покажем цену за 4 колеса с НДС и примерное время.',
    vtype: 'Тип автомобиля',
    types: { car: 'Легковой', suv: 'SUV / кроссовер', van: 'Бус / минивэн' },
    radius: 'Радиус диска',
    mode: 'Работа',
    modes: { full: 'Шиномонтаж с балансировкой', swap: 'Смена колёс на дисках' },
    extras: 'Дополнительно',
    extraLabels: { lowprofile: 'Низкий профиль / Run-flat', wash: 'Мойка колёс', disposal: 'Утилизация старых шин', storage: 'Хранение на сезон' },
    total: 'Итого за 4 колеса',
    vat: 'вкл. НДС',
    cta: 'Записаться с этой ценой',
    fine: 'Расчёт ориентировочный: окончательную цену мастер подтвердит после осмотра колёс.',
    free: 'бесплатно',
  },
  et: {
    title: 'Hinnad',
    lead: 'Läbipaistev hinnakiri ilma tärnideta. Hinnad sisaldavad käibemaksu, remondi lõpliku hinna lepime kokku enne töö algust.',
    listEyebrow: 'Hinnakiri',
    listTitle: 'Tööde hinnad',
    listLead: 'Valige jaotis. Aeg on ligikaudne ja kehtib enamiku sõiduautode kohta.',
    tabsLabel: 'Hinnakirja jaotised',
    th: ['Töö', 'Aeg', 'Hind'],
    note: 'Kõik hinnad sisaldavad käibemaksu 24 %. Varuosad ja materjalid tasutakse eraldi. Remondi hinna lepime kokku enne töö algust — ilma teie nõusolekuta me midagi ei tee.',
    calcEyebrow: 'Kalkulaator',
    calcTitle: 'Palju maksab rehvitöö',
    calcLead: 'Valige auto tüüp ja velje läbimõõt — näitame hinda 4 ratta eest koos käibemaksuga ja ligikaudset aega.',
    vtype: 'Auto tüüp',
    types: { car: 'Sõiduauto', suv: 'Maastur / SUV', van: 'Kaubik / mahtuniversaal' },
    radius: 'Velje läbimõõt',
    mode: 'Töö',
    modes: { full: 'Rehvitöö koos tasakaalustamisega', swap: 'Rataste vahetus velgedel' },
    extras: 'Lisaks',
    extraLabels: { lowprofile: 'Madal profiil / Run-flat', wash: 'Rataste pesu', disposal: 'Vanade rehvide utiliseerimine', storage: 'Hoiustamine hooajaks' },
    total: 'Kokku 4 ratta eest',
    vat: 'sh käibemaks',
    cta: 'Broneeri selle hinnaga',
    fine: 'Arvutus on ligikaudne: lõpliku hinna kinnitab meister pärast rataste ülevaatust.',
    free: 'tasuta',
  },
};

// Начальное состояние калькулятора (то же считает app.js)
const INITIAL = { type: 'car', r: 16, mode: 'full' };

export default {
  slug: 'prices',
  priority: '0.9',
  crumb: { ru: 'Цены', et: 'Hinnad' },
  title: {
    ru: 'Цены на шиномонтаж, ТО и ремонт в Нарве — калькулятор | AutoPunkt',
    et: 'Rehvitööde, hoolduse ja remondi hinnad Narvas — kalkulaator | AutoPunkt',
  },
  description: {
    ru: 'Прайс-лист AutoPunkt: шины, ТО, ремонт, диагностика. Калькулятор шиномонтажа R13–R21 для легковых, SUV и бусов. Все цены с НДС.',
    et: 'AutoPunkti hinnakiri: rehvid, hooldus, remont, diagnostika. Rehvitöö kalkulaator R13–R21 sõiduautodele, maasturitele ja kaubikutele. Hinnad koos käibemaksuga.',
  },

  render(ctx) {
    const { L, lang } = ctx;
    const c = COPY[lang];

    const priceCell = (row) => {
      if (row.price === 0) return `<span class="price price--free">${c.free}</span>`;
      return `<span class="price">${row.from ? `<small>${ctx.t.from}</small>` : ''}${ctx.money(row.price)}</span>`;
    };

    const tabs = html`<div data-tabs>
  <div class="tabs" role="tablist" aria-label="${c.tabsLabel}">
    ${priceTabs.map((tab, i) => `<button class="tab" type="button" role="tab" id="tab-${tab.id}" aria-controls="panel-${tab.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-hash="${tab.id}">${icon(tab.icon)}${L(tab.label)}</button>`)}
  </div>
  ${priceTabs.map((tab, i) => html`<div class="tabpanel" role="tabpanel" id="panel-${tab.id}" aria-labelledby="tab-${tab.id}" tabindex="0"${i ? ' hidden' : ''}>
    <table class="ptable">
      <caption class="sr-only">${L(tab.label)}</caption>
      <thead><tr><th scope="col">${c.th[0]}</th><th scope="col">${c.th[1]}</th><th scope="col">${c.th[2]}</th></tr></thead>
      <tbody>
        ${tab.rows.map((row) => `<tr><td class="ptable__name">${L(row.name)}${row.unit ? `<small>${L(row.unit)}</small>` : ''}</td><td class="ptable__time">${L(row.time)}</td><td>${priceCell(row)}</td></tr>`)}
      </tbody>
    </table>
  </div>`)}
</div>`;

    // ── Калькулятор (начальный расчёт на сервере) ──
    const P = tirePrices;
    const base = P.full[INITIAL.type][P.radii.indexOf(INITIAL.r)];
    const a = Math.round(base * 0.3);
    const b = Math.round(base * 0.4);
    const initLines = [
      [lang === 'ru' ? 'Снятие и установка колёс' : 'Rataste mahavõtmine ja paigaldus', a],
      [lang === 'ru' ? 'Демонтаж и монтаж шин' : 'Rehvide montaaž', b],
      [lang === 'ru' ? 'Балансировка' : 'Tasakaalustamine', base - a - b],
    ];
    const extraPrice = { lowprofile: P.extras.lowprofile * 4, wash: P.extras.wash * 4, disposal: P.extras.disposal * 4, storage: P.storage.tires[0] };

    const calc = html`<div class="calc">
  <form class="calc__form" data-calc>
    <fieldset>
      <legend class="calc__legend">${c.vtype}</legend>
      <div class="vtypes">
        ${['car', 'suv', 'van'].map((tp) => `<label class="vtype"><input class="vh-input" type="radio" name="vtype" value="${tp}"${tp === INITIAL.type ? ' checked' : ''}>${vehicle(tp)}<span class="vtype__name">${c.types[tp]}</span></label>`)}
      </div>
    </fieldset>
    <fieldset>
      <legend class="calc__legend">${c.radius}</legend>
      <div class="radii">
        ${P.radii.map((r) => `<label class="rchip" style="--r:${r}"><input class="vh-input" type="radio" name="radius" value="${r}"${r === INITIAL.r ? ' checked' : ''}><span>R${r}</span></label>`)}
      </div>
    </fieldset>
    <fieldset>
      <legend class="calc__legend">${c.mode}</legend>
      <div class="mode">
        ${['full', 'swap'].map((m) => `<label><input class="vh-input" type="radio" name="mode" value="${m}"${m === INITIAL.mode ? ' checked' : ''}><span>${c.modes[m]}</span></label>`)}
      </div>
    </fieldset>
    <fieldset>
      <legend class="calc__legend">${c.extras}</legend>
      <div class="extras">
        ${['lowprofile', 'wash', 'disposal', 'storage'].map((x) => `<label class="check"><input type="checkbox" name="extra" value="${x}"><span class="check__text">${c.extraLabels[x]}</span><span class="check__price"${x === 'storage' ? ' data-storage-extra' : ''}>+${ctx.money(extraPrice[x])}</span></label>`)}
      </div>
    </fieldset>
  </form>
  <div class="calc__result">
    <p class="calc__label">${c.total}</p>
    <p class="calc__total"><span data-calc-total>${base}</span><span class="calc__cur">€</span></p>
    <p class="sr-only" data-calc-live aria-live="polite"></p>
    <ul class="calc__breakdown" data-calc-list>
      ${initLines.map(([label, v]) => `<li><span>${label}</span><b>${ctx.money(v)}</b></li>`)}
    </ul>
    <p class="calc__meta">${icon('clock')}<span data-calc-time>≈ 40 ${lang === 'ru' ? 'мин' : 'min'}</span><span aria-hidden="true">·</span><span>${c.vat}</span></p>
    <a class="btn btn--primary btn--lg btn--block" href="${ctx.href('booking', '?service=tires')}">${c.cta}${icon('arrow')}</a>
    <p class="calc__fine">${c.fine}</p>
  </div>
</div>`;

    return html`${pageHero(ctx, this, { title: c.title, lead: c.lead, photo: 'wheel' })}
<section class="section section--tight" aria-labelledby="pricelist-title">
  <div class="container">
    <div class="sec-head sec-head--split">
      <div><p class="eyebrow"><span class="eyebrow__num">01</span>${c.listEyebrow}</p><h2 class="h2" id="pricelist-title" style="margin-top:18px">${c.listTitle}</h2></div>
      <p class="lead">${c.listLead}</p>
    </div>
    ${tabs}
    <p class="price-note">${icon('info')}<span>${c.note}</span></p>
  </div>
</section>
<section class="section section--alt" id="calculator" aria-labelledby="calc-title">
  <div class="container">
    <div class="sec-head sec-head--split">
      <div><p class="eyebrow"><span class="eyebrow__num">02</span>${c.calcEyebrow}</p><h2 class="h2" id="calc-title" style="margin-top:18px">${c.calcTitle}</h2></div>
      <p class="lead">${c.calcLead}</p>
    </div>
    ${calc}
  </div>
</section>
${ctaSection(ctx)}`;
  },
};
