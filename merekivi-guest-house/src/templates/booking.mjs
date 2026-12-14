// Booking page: multi-step form (dates -> room -> extras -> guest -> review) + thank-you screen. Demo only, no backend.
import { icon, img, money, attr } from '../lib.mjs';
import { breadcrumbs, crumbsJsonLd } from './layout.mjs';
import { clientData } from './partials.mjs';

export function bookingPage(ctx) {
  const { t, cfg, lang } = ctx;
  const b = t.booking;
  const crumbs = [{ label: t.nav.home, path: 'index.html' }, { label: b.title, path: 'booking.html' }];

  const stepper = (name, label, hint, min, max, value) => `<div class="stepper" data-stepper>
    <div class="stepper__label"><span id="lbl-${name}">${label}</span>${hint ? `<small>${hint}</small>` : ''}</div>
    <div class="stepper__ctrl">
      <button type="button" class="stepper__btn" data-step-dec aria-label="${attr(b.decrease)}: ${attr(label)}">${icon('minus')}</button>
      <input class="stepper__input" type="number" name="${name}" id="f-${name}" value="${value}" min="${min}" max="${max}" inputmode="numeric" aria-labelledby="lbl-${name}" readonly>
      <button type="button" class="stepper__btn" data-step-inc aria-label="${attr(b.increase)}: ${attr(label)}">${icon('plus')}</button>
    </div>
  </div>`;

  const roomOptions = cfg.rooms.map((r) => {
    const rt = t.data.rooms[r.id];
    return `<label class="room-opt" data-room-opt="${r.id}">
      <input class="room-opt__input" type="radio" name="room" value="${r.id}">
      <span class="room-opt__media">${img(r.images[0], t.data.alt[r.images[0]], { ratio: 4 / 3, widths: [240, 400, 600], sizes: '(min-width: 700px) 180px, 34vw' })}</span>
      <span class="room-opt__body">
        <span class="room-opt__name">${rt.name}</span>
        <span class="room-opt__meta">${r.size} ${t.common.m2} · ${t.common.upTo} ${r.guests} ${t.common.guestsShort} · ${rt.bedShort}</span>
        <span class="room-opt__status" data-opt-status></span>
      </span>
      <span class="room-opt__price"><b data-opt-price>${t.common.from} ${money(lang, r.rate.weekday)}</b><small data-opt-per>${t.common.perNight}</small></span>
      <span class="room-opt__check" aria-hidden="true">${icon('check')}</span>
    </label>`;
  }).join('');

  const extras = cfg.extras.map((e) => {
    const et = t.data.extras[e.id];
    const priceLabel = e.included ? '' : `${money(lang, e.price)} ${et.unit}`;
    let control;
    if (e.included) control = `<span class="extra__included">${icon('check')}${b.included}</span>`;
    else if (e.kind === 'toggle') control = `<span class="switch"><input type="checkbox" name="x-${e.id}" id="x-${e.id}" data-extra="${e.id}"><span class="switch__track" aria-hidden="true"></span></span>`;
    else control = `<div class="stepper stepper--compact" data-stepper><div class="stepper__ctrl">
        <button type="button" class="stepper__btn" data-step-dec aria-label="${attr(b.decrease)}: ${attr(et.name)}">${icon('minus')}</button>
        <input class="stepper__input" type="number" name="x-${e.id}" id="x-${e.id}" value="0" min="0" max="${e.max === 'nights' ? 14 : e.max}" data-extra="${e.id}" aria-label="${attr(et.name)}" readonly>
        <button type="button" class="stepper__btn" data-step-inc aria-label="${attr(b.increase)}: ${attr(et.name)}">${icon('plus')}</button>
      </div></div>`;
    const forAttr = e.kind === 'toggle' ? ` for="x-${e.id}"` : '';
    return `<div class="extra${e.included ? ' extra--included' : ''}" data-extra-row="${e.id}">
      <span class="extra__icon">${icon(e.icon)}</span>
      <div class="extra__body"><${e.kind === 'toggle' ? 'label' : 'p'} class="extra__name"${forAttr}>${et.name}</${e.kind === 'toggle' ? 'label' : 'p'}><p class="extra__desc">${et.desc}</p><p class="extra__offer" data-extra-offer hidden>${icon('gift')}${b.inPackage}</p></div>
      <p class="extra__price">${priceLabel}</p>
      <div class="extra__ctrl">${control}</div>
    </div>`;
  }).join('');

  const field = (name, label, type = 'text', { auto = '', req = true, full = false, hint = '', inputmode = '' } = {}) => `<div class="field${full ? ' field--full' : ''}" data-field="${name}">
    <label class="field__label" for="g-${name}">${label}${req ? '' : ` <small>(${b.optional})</small>`}</label>
    ${type === 'textarea'
      ? `<textarea class="field__input" id="g-${name}" name="${name}" rows="3"${auto ? ` autocomplete="${auto}"` : ''}></textarea>`
      : `<input class="field__input" id="g-${name}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''}${inputmode ? ` inputmode="${inputmode}"` : ''}${req ? ' required aria-required="true"' : ''} aria-describedby="err-${name}${hint ? ` hint-${name}` : ''}">`}
    ${hint ? `<p class="field__hint" id="hint-${name}">${hint}</p>` : ''}
    <p class="field__error" id="err-${name}"></p>
  </div>`;

  const countries = b.countries.map((c) => `<option value="${attr(c)}">${c}</option>`).join('');
  const arrival = ['15:00–17:00', '17:00–19:00', '19:00–21:00', '21:00–23:00', b.arrivalLate].map((x) => `<option>${x}</option>`).join('');

  const body = `<section class="booking">
  <div class="container">
    ${breadcrumbs(ctx, crumbs)}
    <header class="booking__head">
      <h1 class="booking__title">${b.heading}</h1>
      <ul class="trust">${b.trust.map((x) => `<li>${icon(x.icon)}${x.text}</li>`).join('')}</ul>
    </header>

    <div class="booking__app" data-booking-app>
      <ol class="steps" data-steps>${b.steps.map((s, i) => `<li class="steps__item${i === 0 ? ' is-current' : ''}" data-step-tab="${i + 1}"><button type="button" class="steps__btn" data-goto="${i + 1}" ${i ? 'disabled' : 'aria-current="step"'}><span class="steps__num">${i + 1}</span><span class="steps__label">${s}</span></button></li>`).join('')}</ol>

      <div class="booking__layout">
        <form class="bform" data-booking-form novalidate>
          <div class="offer-banner" data-offer-banner hidden>
            <span class="offer-banner__icon">${icon('gift')}</span>
            <p><b data-offer-name></b><span data-offer-text></span></p>
            <button type="button" class="offer-banner__remove" data-offer-remove>${b.removeOffer}</button>
          </div>

          <fieldset class="bstep" data-step="1">
            <legend class="bstep__title"><span class="bstep__num">01</span>${b.s1.title}</legend>
            <p class="bstep__lead">${b.s1.lead}</p>
            <div class="bstep__cal" data-booking-calendar></div>
            <div class="date-sum" aria-live="polite">
              <p><small>${t.quick.checkin}</small><b data-sum-in>—</b></p>
              <span class="date-sum__arrow">${icon('arrow-right')}</span>
              <p><small>${t.quick.checkout}</small><b data-sum-out>—</b></p>
              <p class="date-sum__nights" data-sum-nights></p>
            </div>
            <div class="guests-row">
              ${stepper('adults', b.s1.adults, b.s1.adultsHint, 1, 4, 2)}
              ${stepper('children', b.s1.children, b.s1.childrenHint, 0, 3, 0)}
            </div>
            <p class="bstep__error" data-error role="alert"></p>
          </fieldset>

          <fieldset class="bstep" data-step="2" hidden>
            <legend class="bstep__title"><span class="bstep__num">02</span>${b.s2.title}</legend>
            <p class="bstep__lead" data-s2-lead>${b.s2.lead}</p>
            <div class="room-opts">${roomOptions}</div>
            <p class="bstep__error" data-error role="alert"></p>
          </fieldset>

          <fieldset class="bstep" data-step="3" hidden>
            <legend class="bstep__title"><span class="bstep__num">03</span>${b.s3.title}</legend>
            <p class="bstep__lead">${b.s3.lead}</p>
            <div class="extras">${extras}</div>
            <p class="bstep__error" data-error role="alert"></p>
          </fieldset>

          <fieldset class="bstep" data-step="4" hidden>
            <legend class="bstep__title"><span class="bstep__num">04</span>${b.s4.title}</legend>
            <p class="bstep__lead">${b.s4.lead}</p>
            <div class="fields">
              ${field('firstName', b.s4.firstName, 'text', { auto: 'given-name' })}
              ${field('lastName', b.s4.lastName, 'text', { auto: 'family-name' })}
              ${field('email', b.s4.email, 'email', { auto: 'email', hint: b.s4.emailHint })}
              ${field('phone', b.s4.phone, 'tel', { auto: 'tel', inputmode: 'tel', hint: b.s4.phoneHint })}
              <div class="field field--select" data-field="country">
                <label class="field__label" for="g-country">${b.s4.country}</label>
                <span class="select"><select class="field__input" id="g-country" name="country" autocomplete="country-name">${countries}</select>${icon('chevron-down')}</span>
              </div>
              <div class="field field--select" data-field="arrival">
                <label class="field__label" for="g-arrival">${b.s4.arrival}</label>
                <span class="select"><select class="field__input" id="g-arrival" name="arrival">${arrival}</select>${icon('chevron-down')}</span>
              </div>
              ${field('comment', b.s4.comment, 'textarea', { req: false, full: true })}
            </div>
            <p class="bstep__error" data-error role="alert"></p>
          </fieldset>

          <fieldset class="bstep" data-step="5" hidden>
            <legend class="bstep__title"><span class="bstep__num">05</span>${b.s5.title}</legend>
            <p class="bstep__lead">${b.s5.lead}</p>
            <div class="review-list" data-review></div>
            <label class="check">
              <input type="checkbox" name="agree" data-agree aria-describedby="err-agree">
              <span class="check__box" aria-hidden="true">${icon('check')}</span>
              <span>${b.s5.agree}</span>
            </label>
            <p class="field__error" id="err-agree" data-agree-error></p>
            <p class="bstep__note">${icon('info')}${b.s5.demoNote}</p>
            <p class="bstep__error" data-error role="alert"></p>
          </fieldset>

          <div class="bnav">
            <button type="button" class="btn btn--ghost" data-prev hidden>${icon('arrow-left')}<span>${b.back}</span></button>
            <button type="button" class="btn btn--primary" data-next><span>${b.next}</span>${icon('arrow-right')}</button>
            <button type="submit" class="btn btn--primary" data-submit hidden><span>${b.submit}</span>${icon('check')}</button>
          </div>
        </form>

        <aside class="summary" data-summary aria-label="${attr(b.summary.title)}">
          <div class="summary__card">
            <div class="summary__media" data-sum-media><span class="summary__placeholder">${icon('bed')}</span></div>
            <div class="summary__body">
              <p class="summary__title">${b.summary.title}</p>
              <dl class="summary__list">
                <div><dt>${b.summary.room}</dt><dd data-sum-room>—</dd></div>
                <div><dt>${b.summary.dates}</dt><dd data-sum-dates>—</dd></div>
                <div><dt>${b.summary.guests}</dt><dd data-sum-guests>—</dd></div>
              </dl>
              <div class="summary__lines" data-sum-lines></div>
              <p class="summary__total"><span>${b.summary.total}</span><b data-sum-total>—</b></p>
              <p class="summary__save" data-sum-save hidden></p>
              <ul class="summary__notes">${b.summary.notes.map((n) => `<li>${icon('check')}${n}</li>`).join('')}</ul>
            </div>
          </div>
        </aside>
      </div>
      <div class="mbar" data-mbar aria-hidden="true"><p><small data-mbar-nights>${b.summary.total}</small><b data-mbar-total>—</b></p><button type="button" class="mbar__btn" data-mbar-toggle tabindex="-1">${b.summary.details}${icon('chevron-down')}</button></div>
    </div>

    <section class="thanks" data-thanks hidden tabindex="-1" aria-labelledby="thanks-title">
      <svg class="thanks__check" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="m24 41 11 11 22-24"/></svg>
      <p class="eyebrow">${b.thanks.eyebrow}</p>
      <h2 class="thanks__title" id="thanks-title" data-thanks-title>${b.thanks.title}</h2>
      <p class="thanks__lead">${b.thanks.lead}</p>
      <div class="thanks__card">
        <p class="thanks__no"><small>${b.thanks.number}</small><b data-thanks-no>MK-000000</b></p>
        <div class="review-list review-list--plain" data-thanks-summary></div>
      </div>
      <ol class="thanks__next">${b.thanks.next.map((x, i) => `<li><span>0${i + 1}</span>${x}</li>`).join('')}</ol>
      <div class="thanks__actions">
        <a class="btn btn--dark" href="#" data-ics download="merekivi-booking.ics">${icon('calendar')}<span>${b.thanks.ics}</span></a>
        <a class="btn btn--ghost" href="${ctx.url('index.html')}"><span>${b.thanks.home}</span>${icon('arrow-right')}</a>
      </div>
      <p class="thanks__demo">${b.thanks.demo}</p>
    </section>
  </div>
</section>`;
  return {
    body,
    page: {
      scripts: ['calendar', 'main', 'booking'],
      data: clientData(ctx, { today: null }),
      jsonld: [crumbsJsonLd(ctx, crumbs)],
      ogImage: ctx.ogFromSlot('hero_room')
    }
  };
}
