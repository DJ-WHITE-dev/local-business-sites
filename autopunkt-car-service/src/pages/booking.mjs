// Онлайн-запись (мастер из 4 шагов, демо без бэкенда)
import site from '../config.mjs';
import { services, brands } from '../data.mjs';
import { html } from '../lib/html.mjs';
import { icon } from '../lib/icons.mjs';
import { pageHero, addressLine } from '../lib/layout.mjs';

const COPY = {
  ru: {
    title: 'Онлайн-запись',
    lead: 'Четыре шага — меньше минуты. Подтвердим по SMS и напомним за день до визита.',
    facts: ['≈ 1 минута', 'SMS-подтверждение', 'Без предоплаты'],
    steps: ['Услуга', 'Автомобиль', 'Дата и время', 'Контакты'],
    stepsLabel: 'Шаги записи',
    s1: { title: 'Что нужно сделать?', sub: 'Выберите основную услугу — детали можно написать в комментарии.' },
    s2: { title: 'Какой автомобиль?', sub: 'Чтобы мастер заранее подготовил бокс и запчасти.' },
    s3: { title: 'Когда удобно приехать?', sub: 'Календарь на 14 дней. Точки под датой — сколько свободных окон.' },
    s4: { title: 'Куда прислать подтверждение?', sub: 'Пришлём SMS с подтверждением и напомним за день до визита.' },
    serviceLegend: 'Услуга',
    brand: 'Марка',
    brandPh: 'Например, Toyota',
    popular: 'Популярные марки',
    model: 'Модель',
    modelPrefix: 'Например,',
    modelPh: 'Например, Corolla',
    plate: 'Госномер',
    plateHint: 'Можно печатать в русской раскладке — буквы заменим на латинские.',
    pickDay: 'Выберите день в календаре',
    name: 'Имя',
    optional: '(необязательно)',
    phone: 'Телефон',
    phonePh: '5123 4567',
    comment: 'Комментарий для мастера',
    commentPh: 'Например: стук справа спереди на кочках',
    sms: 'Напомнить по SMS за день до визита',
    privacy: 'Нажимая «Подтвердить запись», вы соглашаетесь на обработку данных для записи на обслуживание.',
    back: 'Назад',
    next: 'Далее',
    submit: 'Подтвердить запись',
    noscript: 'Для онлайн-записи включите JavaScript или позвоните нам:',
    sum: { title: 'Ваша запись', service: 'Услуга', car: 'Автомобиль', time: 'Дата и время', phone: 'Телефон', price: 'Стоимость', duration: 'Длительность', notSet: 'не выбрано', note: 'Окончательную цену согласуем до начала работ.' },
    ok: {
      title: 'Запись принята!',
      lead1: 'Пришлём SMS-подтверждение на',
      lead2: 'Ждём вас',
      id: 'Номер записи',
      service: 'Услуга',
      car: 'Автомобиль',
      when: 'Дата и время',
      where: 'Адрес',
      ics: 'Добавить в календарь',
      home: 'На главную',
      demo: 'Демо-режим: данные никуда не отправляются, SMS не придёт.',
    },
  },
  et: {
    title: 'Online-broneering',
    lead: 'Neli sammu — alla minuti. Kinnitame SMS-iga ja tuletame päev enne meelde.',
    facts: ['≈ 1 minut', 'SMS-kinnitus', 'Ettemaksuta'],
    steps: ['Teenus', 'Auto', 'Kuupäev ja aeg', 'Kontakt'],
    stepsLabel: 'Broneerimise sammud',
    s1: { title: 'Mida on vaja teha?', sub: 'Valige põhiteenus — üksikasjad saate kirjutada kommentaari.' },
    s2: { title: 'Milline auto?', sub: 'Et meister saaks boksi ja varuosad ette valmis panna.' },
    s3: { title: 'Millal teile sobib?', sub: 'Kalender 14 päevaks. Punktid kuupäeva all näitavad vabade aegade hulka.' },
    s4: { title: 'Kuhu kinnitus saata?', sub: 'Saadame SMS-kinnituse ja tuletame päev enne külastust meelde.' },
    serviceLegend: 'Teenus',
    brand: 'Mark',
    brandPh: 'Näiteks Toyota',
    popular: 'Levinud margid',
    model: 'Mudel',
    modelPrefix: 'Näiteks',
    modelPh: 'Näiteks Corolla',
    plate: 'Registreerimismärk',
    plateHint: 'Kirillitsas tähed asendame automaatselt ladina tähtedega.',
    pickDay: 'Valige kalendrist päev',
    name: 'Nimi',
    optional: '(valikuline)',
    phone: 'Telefon',
    phonePh: '5123 4567',
    comment: 'Kommentaar meistrile',
    commentPh: 'Näiteks: konarustel koputab paremal ees',
    sms: 'Tuleta SMS-iga meelde päev enne külastust',
    privacy: 'Vajutades „Kinnita broneering“, nõustute andmete töötlemisega hooldusaja broneerimiseks.',
    back: 'Tagasi',
    next: 'Edasi',
    submit: 'Kinnita broneering',
    noscript: 'Online-broneerimiseks lubage JavaScript või helistage meile:',
    sum: { title: 'Teie broneering', service: 'Teenus', car: 'Auto', time: 'Kuupäev ja aeg', phone: 'Telefon', price: 'Hind', duration: 'Kestus', notSet: 'valimata', note: 'Lõpliku hinna lepime kokku enne töö algust.' },
    ok: {
      title: 'Broneering on vastu võetud!',
      lead1: 'Saadame SMS-kinnituse numbrile',
      lead2: 'Ootame teid',
      id: 'Broneeringu number',
      service: 'Teenus',
      car: 'Auto',
      when: 'Kuupäev ja aeg',
      where: 'Aadress',
      ics: 'Lisa kalendrisse',
      home: 'Avalehele',
      demo: 'Demorežiim: andmeid ei saadeta kuhugi ja SMS-i ei tule.',
    },
  },
};

const POPULAR = ['Toyota', 'Volkswagen', 'Škoda', 'Audi', 'BMW', 'Volvo', 'Ford', 'Kia'];

const euStars = () => {
  const dots = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `<circle cx="${(12 + Math.cos(a) * 7.6).toFixed(2)}" cy="${(12 + Math.sin(a) * 7.6).toFixed(2)}" r="1.25"/>`;
  }).join('');
  return `<svg viewBox="0 0 24 24" fill="#ffcc00" aria-hidden="true">${dots}</svg>`;
};

export default {
  slug: 'booking',
  priority: '0.9',
  crumb: { ru: 'Онлайн-запись', et: 'Online-broneering' },
  title: {
    ru: 'Онлайн-запись в автосервис AutoPunkt, Нарва — свободное время',
    et: 'Online-broneering AutoPunkti autoteenindusse Narvas — vabad ajad',
  },
  description: {
    ru: 'Запишитесь на шиномонтаж, диагностику, ТО или ремонт онлайн: выберите услугу, свободный день и время. Подтверждение по SMS.',
    et: 'Broneerige rehvivahetus, diagnostika, hooldus või remont veebis: valige teenus, vaba päev ja kellaaeg. Kinnitus SMS-iga.',
  },

  render(ctx) {
    const { L, lang } = ctx;
    const c = COPY[lang];
    const extra = `<div class="page-hero__extra">${c.facts.map((f, i) => `<span class="chip">${icon(['clock', 'sms', 'card'][i])}${f}</span>`).join('')}</div>`;

    const steps = html`<ol class="wizard__steps" aria-label="${c.stepsLabel}">
  ${c.steps.map((s, i) => `<li><button type="button" class="wstep${i === 0 ? ' is-active' : ''}" data-goto="${i + 1}"${i === 0 ? ' aria-current="step"' : ''}><span class="wstep__n"><span>${i + 1}</span>${icon('check')}</span><span class="wstep__t">${s}</span></button></li>`)}
</ol>`;

    const head = (n, s) => `<div class="wpanel__head"><p class="wpanel__step">${lang === 'ru' ? `Шаг ${n} из 4` : `Samm ${n}/4`}</p><h2 class="wpanel__title" tabindex="-1">${s.title}</h2><p class="wpanel__sub">${s.sub}</p></div>`;

    const step1 = html`<section class="wpanel" data-step="1" aria-label="${c.steps[0]}">
  ${head(1, c.s1)}
  <fieldset>
    <legend class="sr-only">${c.serviceLegend}</legend>
    <div class="opt-grid">
      ${services.map((s) => `<label class="opt"><input class="vh-input" type="radio" name="service" value="${s.id}"><span class="opt__icon">${icon(s.icon)}</span><span><span class="opt__name">${L(s.name)}</span><span class="opt__meta">${L(s.duration)} · ${ctx.t.from} ${ctx.money(s.price)}${s.unit ? ` / ${L(s.unit)}` : ''}</span></span><span class="opt__check" aria-hidden="true">${icon('check')}</span></label>`)}
    </div>
  </fieldset>
  <p class="field__error" data-error="service" role="alert"></p>
</section>`;

    const step2 = html`<section class="wpanel" data-step="2" aria-label="${c.steps[1]}" hidden>
  ${head(2, c.s2)}
  <div class="form-grid form-grid--2">
    <div class="field field--full">
      <label for="b-brand">${c.brand}</label>
      <input class="input" id="b-brand" data-field="brand" name="brand" list="brand-list" autocomplete="off" placeholder="${c.brandPh}" aria-describedby="b-brand-err" required>
      <datalist id="brand-list">${brands.map((b) => `<option value="${b}"></option>`)}</datalist>
      <div class="brand-chips" role="group" aria-label="${c.popular}">${POPULAR.map((b) => `<button type="button" class="chip chip--sm" data-brand="${b}" aria-pressed="false">${b}</button>`)}</div>
      <p class="field__error" id="b-brand-err" data-error="brand"></p>
    </div>
    <div class="field">
      <label for="b-model">${c.model}</label>
      <input class="input" id="b-model" data-field="model" name="model" autocomplete="off" placeholder="${c.modelPh}" data-prefix="${c.modelPrefix}" aria-describedby="b-model-err" required>
      <p class="field__error" id="b-model-err" data-error="model"></p>
    </div>
    <div class="field">
      <label for="b-plate">${c.plate}</label>
      <div class="plate"><span class="plate__eu" aria-hidden="true">${euStars()}EST</span><input class="plate__input" id="b-plate" data-field="plate" name="plate" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="123 ABC" maxlength="10" aria-describedby="b-plate-hint b-plate-err" required></div>
      <p class="field__hint" id="b-plate-hint">${c.plateHint}</p>
      <p class="field__error" id="b-plate-err" data-error="plate"></p>
    </div>
  </div>
</section>`;

    const step3 = html`<section class="wpanel" data-step="3" aria-label="${c.steps[2]}" hidden>
  ${head(3, c.s3)}
  <div class="cal" data-cal></div>
  <div class="slots-block">
    <h3 class="slots-block__title" data-times-title aria-live="polite">${c.pickDay}</h3>
    <div class="times times--lg" data-times role="group" aria-label="${c.steps[2]}"></div>
  </div>
  <p class="field__error" data-error="slot" role="alert" style="margin-top:14px"></p>
</section>`;

    const step4 = html`<section class="wpanel" data-step="4" aria-label="${c.steps[3]}" hidden>
  ${head(4, c.s4)}
  <div class="form-grid form-grid--2">
    <div class="field">
      <label for="b-phone">${c.phone}</label>
      <div class="input-group"><span class="input-group__prefix" aria-hidden="true">+372</span><input class="input" id="b-phone" data-field="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="${c.phonePh}" aria-describedby="b-phone-err" required></div>
      <p class="field__error" id="b-phone-err" data-error="phone"></p>
    </div>
    <div class="field">
      <label for="b-name">${c.name} <span class="opt-note">${c.optional}</span></label>
      <input class="input" id="b-name" data-field="name" name="name" autocomplete="name">
    </div>
    <div class="field field--full">
      <label for="b-comment">${c.comment} <span class="opt-note">${c.optional}</span></label>
      <textarea class="input" id="b-comment" data-field="comment" name="comment" rows="3" placeholder="${c.commentPh}"></textarea>
    </div>
    <label class="check check--plain field--full"><input type="checkbox" name="sms" checked><span class="check__text">${c.sms}</span></label>
    <p class="privacy field--full">${icon('shield')}<span>${c.privacy}</span></p>
  </div>
</section>`;

    const success = html`<div class="success" data-success hidden tabindex="-1">
  <svg class="success__check" viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="42"/><path d="M28 47.5l12 12 24-26"/></svg>
  <h2 class="success__title">${c.ok.title}</h2>
  <p class="success__lead">${c.ok.lead1} <b data-s="phone"></b>. ${c.ok.lead2} <b data-s="when"></b>.</p>
  <div class="ticket">
    <div class="ticket__row ticket__id"><span>${c.ok.id}</span><b data-s="id"></b></div>
    <div class="ticket__row"><span>${c.ok.service}</span><b data-s="service"></b></div>
    <div class="ticket__row"><span>${c.ok.car}</span><b data-s="car"></b></div>
    <div class="ticket__row"><span>${c.ok.when}</span><b data-s="when2"></b></div>
    <div class="ticket__row"><span>${c.ok.where}</span><b>${addressLine()}</b></div>
  </div>
  <div class="success__actions">
    <button class="btn btn--primary" type="button" data-ics>${icon('calendar')}${c.ok.ics}</button>
    <a class="btn btn--ghost" href="${ctx.href('index')}">${c.ok.home}</a>
  </div>
  <p class="success__demo">${c.ok.demo}</p>
</div>`;

    const summary = html`<aside class="summary" aria-labelledby="sum-title">
  <h2 class="summary__title" id="sum-title">${c.sum.title}</h2>
  <dl class="summary__list">
    <div><dt>${icon('wrench')}${c.sum.service}</dt><dd class="is-empty" data-sum="service">${c.sum.notSet}</dd></div>
    <div><dt>${icon('car')}${c.sum.car}</dt><dd class="is-empty" data-sum="car">${c.sum.notSet}</dd></div>
    <div><dt>${icon('calendar')}${c.sum.time}</dt><dd class="is-empty" data-sum="time">${c.sum.notSet}</dd></div>
    <div><dt>${icon('phone')}${c.sum.phone}</dt><dd class="is-empty" data-sum="phone">${c.sum.notSet}</dd></div>
    <div><dt>${icon('clock')}${c.sum.duration}</dt><dd data-sum="duration">—</dd></div>
  </dl>
  <div class="summary__price"><span>${c.sum.price}</span><b data-sum="price">—</b></div>
  <p class="summary__note">${icon('pin')}<span>${addressLine()}</span></p>
  <p class="summary__note">${icon('info')}<span>${c.sum.note}</span></p>
</aside>`;

    return html`${pageHero(ctx, this, { title: c.title, lead: c.lead, extra, compact: true })}
<section class="section--booking">
  <div class="container booking" data-booking>
    <div class="wizard" id="wizard">
      ${steps}
      <div class="wizard__bar" aria-hidden="true"><span data-bar></span></div>
      <p class="wizard__mini" data-mini></p>
      <noscript><p class="wpanel">${c.noscript} <a href="tel:${site.phone}">${site.phoneDisplay}</a></p></noscript>
      <form class="wizard__form" data-wizard novalidate>
        ${step1}
        ${step2}
        ${step3}
        ${step4}
        <div class="wnav">
          <span class="wnav__count" data-step-count>${lang === 'ru' ? 'Шаг 1 из 4' : 'Samm 1/4'}</span>
          <div class="wnav__btns">
            <button class="btn btn--ghost" type="button" data-prev hidden>${icon('arrowLeft')}${c.back}</button>
            <button class="btn btn--primary" type="button" data-next>${c.next}${icon('arrow')}</button>
            <button class="btn btn--primary" type="submit" data-submit hidden><span>${c.submit}</span></button>
          </div>
        </div>
      </form>
      ${success}
    </div>
    ${summary}
  </div>
</section>`;
  },
};
