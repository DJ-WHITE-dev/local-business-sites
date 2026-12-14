import { site } from '../../site.config.mjs';
import { PAGES, esc, img } from '../helpers.mjs';
import { icon } from '../icons.mjs';
import { layout, pageHero, statusPill } from '../layout.mjs';
import { photos } from '../../content/photos.mjs';

const WISH_KEYS = ['window', 'highchair', 'quiet', 'birthday', 'dog'];

export function renderBooking(ctx, assetsV) {
  const { t, lang } = ctx;
  const b = t.booking;
  const err = (id) => `<p class="field__error" id="${id}-error" data-error-for="${id}" hidden></p>`;
  const req = '<span class="field__req" aria-hidden="true">*</span>';

  const body = `${pageHero(ctx, 'booking', { title: b.h1, lead: b.lead, cls: 'page-hero--booking', extra: statusPill(ctx, 'status--light') })}
<section class="booking">
  <div class="container booking__grid">
    <div class="booking__main">
      <form class="form card" data-booking-form novalidate>
        <div class="form__errors" data-form-errors tabindex="-1" hidden>
          <p class="form__errors-title">${icon('x', { size: 18 })}<span>${esc(b.errors.summary)}</span></p>
          <ul data-form-errors-list></ul>
        </div>

        <fieldset class="step">
          <legend class="step__legend"><span class="step__num" aria-hidden="true">1</span>${esc(b.steps.when)}</legend>
          <div class="field">
            <label class="field__label" for="b-date">${esc(b.date)}${req}</label>
            <div class="date-row">
              <input class="input" type="date" id="b-date" name="date" required aria-describedby="b-date-error" data-date-input>
              <div class="quick" data-quick-dates>
                <button class="quick__btn" type="button" data-quick="0">${esc(b.quick.today)}</button>
                <button class="quick__btn" type="button" data-quick="1">${esc(b.quick.tomorrow)}</button>
                <button class="quick__btn" type="button" data-quick="sat">${esc(b.quick.saturday)}</button>
              </div>
            </div>
            ${err('b-date')}
          </div>
          <div class="field">
            <p class="field__label" id="b-time-label">${esc(b.time)}${req}</p>
            <div class="slots" id="b-time" role="radiogroup" aria-labelledby="b-time-label" aria-describedby="b-time-hint b-time-error" aria-required="true" data-slots>
              <p class="slots__hint">${esc(b.pickDate)}</p>
            </div>
            <noscript><p class="field__hint">${esc(t.ui.call)}: ${esc(site.phone)}</p></noscript>
            <p class="field__hint" id="b-time-hint">${icon('clock', { size: 15 })}<span>${esc(b.timeHint)}</span></p>
            ${err('b-time')}
          </div>
        </fieldset>

        <fieldset class="step">
          <legend class="step__legend"><span class="step__num" aria-hidden="true">2</span>${esc(b.steps.guests)}</legend>
          <div class="field">
            <label class="field__label" for="b-guests">${esc(b.guests)}${req}</label>
            <div class="stepper">
              <button class="stepper__btn" type="button" data-step="-1" aria-label="${esc(b.fewer)}" aria-controls="b-guests">${icon('minus', { size: 20 })}</button>
              <input class="input stepper__input" type="number" id="b-guests" name="guests" inputmode="numeric" min="1" max="${site.booking.maxGuests}" value="2" required aria-describedby="b-guests-hint b-guests-error">
              <button class="stepper__btn" type="button" data-step="1" aria-label="${esc(b.more)}" aria-controls="b-guests">${icon('plus', { size: 20 })}</button>
            </div>
            <p class="field__hint" id="b-guests-hint">${icon('users', { size: 15 })}<span>${esc(b.bigGroup)} <a href="${PAGES.catering}#request">${esc(b.bigGroupLink)}</a></span></p>
            ${err('b-guests')}
          </div>
        </fieldset>

        <fieldset class="step">
          <legend class="step__legend"><span class="step__num" aria-hidden="true">3</span>${esc(b.steps.contact)}</legend>
          <div class="field-row">
            <div class="field">
              <label class="field__label" for="b-name">${esc(b.name)}${req}</label>
              <input class="input" type="text" id="b-name" name="name" autocomplete="name" required aria-describedby="b-name-error">
              ${err('b-name')}
            </div>
            <div class="field">
              <label class="field__label" for="b-phone">${esc(b.phone)}${req}</label>
              <input class="input" type="tel" id="b-phone" name="phone" autocomplete="tel" inputmode="tel" required placeholder="+372 5123 4567" aria-describedby="b-phone-hint b-phone-error">
              <p class="field__hint field__hint--sm" id="b-phone-hint">${esc(b.phoneHint)}</p>
              ${err('b-phone')}
            </div>
          </div>
          <div class="field">
            <label class="field__label" for="b-email">${esc(b.email)} <span class="field__opt">${esc(b.optional)}</span></label>
            <input class="input" type="email" id="b-email" name="email" autocomplete="email" aria-describedby="b-email-error">
            ${err('b-email')}
          </div>
        </fieldset>

        <fieldset class="step">
          <legend class="step__legend"><span class="step__num" aria-hidden="true">4</span>${esc(b.steps.wishes)}</legend>
          <div class="chips" role="group" aria-label="${esc(b.wishesLabel)}">${WISH_KEYS.map(
            (k) => `<label class="chip"><input type="checkbox" name="wishes" value="${k}">${icon('check', { size: 16, cls: 'chip__check' })}<span>${esc(b.wishes[k])}</span></label>`
          ).join('')}</div>
          <div class="field">
            <label class="field__label" for="b-comment">${esc(b.comment)} <span class="field__opt">${esc(b.optional)}</span></label>
            <textarea class="input textarea" id="b-comment" name="comment" rows="3" placeholder="${esc(b.commentPh)}"></textarea>
          </div>
        </fieldset>

        <div class="field field--check">
          <input class="checkbox" type="checkbox" id="b-consent" name="consent" required aria-describedby="b-consent-error">
          <label for="b-consent">${esc(b.consent)}${req}</label>
          ${err('b-consent')}
        </div>

        <button class="btn btn--primary btn--lg btn--block" type="submit">${icon('check', { size: 20 })}<span>${esc(b.submit)}</span></button>
        <p class="form__demo">${icon('sparkle', { size: 14 })}<span>${esc(b.demoNote)}</span></p>
      </form>

      <div class="success card" data-booking-success tabindex="-1" hidden>
        <div class="success__icon">${icon('check', { size: 34 })}</div>
        <h2 class="success__title">${esc(b.success.title)}</h2>
        <p class="success__text" data-success-text></p>
        <dl class="success__list">
          <div><dt>${esc(b.success.code)}</dt><dd data-success-code></dd></div>
          <div><dt>${esc(b.success.guests)}</dt><dd data-success-guests></dd></div>
          <div><dt>${esc(b.success.name)}</dt><dd data-success-name></dd></div>
        </dl>
        <div class="success__actions">
          <button class="btn btn--primary" type="button" data-ics>${icon('download', { size: 18 })}<span>${esc(b.success.calendar)}</span></button>
          <button class="btn btn--ghost" type="button" data-booking-again>${esc(b.success.again)}</button>
        </div>
        <p class="success__demo">${icon('sparkle', { size: 16 })}<span>${esc(b.success.demo)}</span></p>
      </div>
    </div>

    <aside class="booking__aside">
      <div class="summary card" data-summary>
        <h2 class="summary__title">${esc(b.summary.title)}</h2>
        <dl class="summary__list">
          <div><dt>${icon('calendar', { size: 18 })}${esc(b.summary.date)}</dt><dd data-sum="date">${esc(b.summary.empty)}</dd></div>
          <div><dt>${icon('clock', { size: 18 })}${esc(b.summary.time)}</dt><dd data-sum="time">${esc(b.summary.empty)}</dd></div>
          <div><dt>${icon('users', { size: 18 })}${esc(b.summary.guests)}</dt><dd data-sum="guests">2</dd></div>
        </dl>
      </div>
      <figure class="booking__photo">${img({
        id: photos.bookingTable.id, alt: photos.bookingTable.alt[lang], w: 560, h: 420, widths: [360, 480, 560, 720, 840],
        sizes: '(min-width: 1000px) 380px, calc(100vw - 32px)',
      })}</figure>
      <ul class="info-list">${b.info
        .map((x, i) => `<li>${icon(['clock', 'baby', 'paw', 'users'][i], { size: 18 })}<span>${esc(x)}</span></li>`)
        .join('')}
        <li>${icon('phone', { size: 18 })}<a href="tel:${site.phoneHref}" class="nowrap">${esc(site.phone)}</a></li>
      </ul>
    </aside>
  </div>
</section>`;

  return layout(ctx, {
    page: 'booking',
    title: b.meta.title,
    desc: b.meta.desc,
    body,
    assetsV,
    runtime: {
      t: {
        booking: {
          errors: b.errors,
          success: { text: b.success.text, icsTitle: b.success.icsTitle },
          pickDate: b.pickDate,
          noSlots: b.noSlots,
          closedDay: b.closedDay,
          slotBusy: b.slotBusy,
          empty: b.summary.empty,
        },
        plural: t.plural,
      },
      data: {
        booking: site.booking,
        address: `${site.address.street}, ${site.address.postal} ${site.address.city}`,
        siteName: site.name,
      },
    },
  });
}
