import { site } from '../../site.config.mjs';
import { esc, emph, fill, fmtPriceShort, img } from '../helpers.mjs';
import { icon } from '../icons.mjs';
import { layout, pageHero } from '../layout.mjs';
import { photos } from '../../content/photos.mjs';
import { packages, steps, faq } from '../../content/catering.mjs';

export function renderCatering(ctx, assetsV) {
  const { t, lang, L } = ctx;
  const c = t.catering;
  const req = '<span class="field__req" aria-hidden="true">*</span>';
  const err = (id) => `<p class="field__error" id="${id}-error" data-error-for="${id}" hidden></p>`;

  const heroExtra = `<ul class="hero-facts">${c.heroFacts.map((f) => `<li>${icon('check', { size: 18 })}<span>${esc(f)}</span></li>`).join('')}</ul>
    <div class="page-hero__actions">
      <a class="btn btn--primary btn--lg" href="#request">${icon('send', { size: 20 })}<span>${esc(c.formTitle)}</span></a>
      <a class="btn btn--ghost btn--lg nowrap" href="tel:${site.phoneHref}">${icon('phone', { size: 20 })}<span>${esc(site.phone)}</span></a>
    </div>`;

  const pkgCards = packages
    .map((p) => {
      const ph = photos[p.photo];
      const unit = p.unit === 'kg' ? c.perKg : c.perGuest;
      const min = p.minGuests > 1 ? `<p class="pkg__min">${icon('users', { size: 16 })}<span>${esc(fill(c.minGuests, { n: p.minGuests }))}</span></p>` : '';
      return `<li class="pkg${p.featured ? ' pkg--featured' : ''}" data-reveal>
      <article class="pkg__card">
        <div class="pkg__media">${img({
          id: ph.id, alt: ph.alt[lang], w: 560, h: 380, widths: [360, 480, 560, 720, 840],
          sizes: '(min-width: 1180px) 270px, (min-width: 700px) calc(50vw - 40px), calc(100vw - 32px)',
        })}${p.featured ? `<span class="pkg__flag">${icon('star', { size: 14 })}${esc(c.popular)}</span>` : ''}</div>
        <div class="pkg__body">
          <h3 class="pkg__title">${esc(L(p.name))}</h3>
          <p class="pkg__price"><span class="pkg__from">${esc(t.ui.from)}</span> <strong>${esc(fmtPriceShort(p.price, lang))}</strong> <span class="pkg__unit">${esc(unit)}</span></p>
          <p class="pkg__text">${esc(L(p.text))}</p>
          <ul class="pkg__list">${L(p.items).map((x) => `<li>${icon('check', { size: 16 })}<span>${esc(x)}</span></li>`).join('')}</ul>
          ${min}
          <a class="btn btn--ghost btn--block pkg__btn" href="#request" data-choose="${p.id}">${esc(c.choose)}<span class="sr-only">: ${esc(L(p.name))}</span>${icon('arrow', { size: 18 })}</a>
        </div>
      </article>
    </li>`;
    })
    .join('');

  const stepItems = steps
    .map(
      (s, i) => `<li class="how__step" data-reveal>
      <span class="how__num">${i + 1}</span>
      <span class="how__icon">${icon(s.icon, { size: 24 })}</span>
      <h3 class="how__title">${esc(L(s.title))}</h3>
      <p class="how__text">${esc(L(s.text))}</p>
    </li>`
    )
    .join('');

  const typeOptions = Object.entries(c.typeOptions)
    .map(([k, v]) => `<option value="${k}">${esc(v)}</option>`)
    .join('');

  const faqItems = faq
    .map(
      (f) => `<details class="faq__item">
      <summary class="faq__q"><span>${esc(L(f.q))}</span>${icon('plus', { size: 20, cls: 'faq__icon' })}</summary>
      <div class="faq__a"><p>${esc(L(f.a))}</p></div>
    </details>`
    )
    .join('');

  const body = `${pageHero(ctx, 'catering', { title: c.h1, lead: c.lead, extra: heroExtra, cls: 'page-hero--catering' })}
<section class="section-tight catering-photo">
  <div class="container">
    <div class="wide-photo" data-reveal>${img({
      id: photos.cateringHero.id, alt: photos.cateringHero.alt[lang], w: 1200, h: 520, widths: [640, 800, 960, 1200, 1600],
      sizes: '(min-width: 1240px) 1180px, calc(100vw - 32px)',
    })}</div>
  </div>
</section>

<section class="section packages" aria-labelledby="pkg-title">
  <div class="container">
    <header class="section-head section-head--split" data-reveal>
      <div>
        <p class="eyebrow">${icon('cake', { size: 16 })}<span>${esc(t.nav.catering)}</span></p>
        <h2 class="section-title" id="pkg-title">${emph(c.packagesTitle)}</h2>
      </div>
      <p class="section-lead">${esc(c.packagesLead)}</p>
    </header>
    <ul class="pkg-grid">${pkgCards}</ul>
  </div>
</section>

<section class="section how" aria-labelledby="how-title">
  <div class="container">
    <h2 class="section-title" id="how-title" data-reveal>${emph(c.howTitle)}</h2>
    <ol class="how__list">${stepItems}</ol>
  </div>
</section>

<section class="section request" id="request" aria-labelledby="request-title">
  <div class="container request__grid">
    <div class="request__intro" data-reveal>
      <h2 class="section-title" id="request-title">${emph(c.formTitle)}</h2>
      <p class="section-lead">${esc(c.formLead)}</p>
      <figure class="request__photo">${img({
        id: photos.cateringBreakfast.id, alt: photos.cateringBreakfast.alt[lang], w: 560, h: 420, widths: [360, 480, 560, 720, 840],
        sizes: '(min-width: 1000px) 400px, calc(100vw - 32px)',
      })}</figure>
      <div class="estimate card" data-estimate aria-live="polite">
        <p class="estimate__label">${esc(c.estimate)}</p>
        <p class="estimate__value" data-estimate-value>—</p>
        <p class="estimate__note" data-estimate-note>${esc(c.estimateEmpty)}</p>
      </div>
    </div>
    <div class="request__main">
      <form class="form card" data-catering-form novalidate>
        <div class="form__errors" data-form-errors tabindex="-1" hidden>
          <p class="form__errors-title">${icon('x', { size: 18 })}<span>${esc(c.errors.summary)}</span></p>
          <ul data-form-errors-list></ul>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="c-type">${esc(c.type)}${req}</label>
            <select class="input select" id="c-type" name="type" required>${typeOptions}</select>
          </div>
          <div class="field">
            <label class="field__label" for="c-date">${esc(c.date)}${req}</label>
            <input class="input" type="date" id="c-date" name="date" required aria-describedby="c-date-error">
            ${err('c-date')}
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="c-guests">${esc(c.guests)}${req}</label>
            <input class="input" type="number" id="c-guests" name="guests" min="1" max="500" inputmode="numeric" value="20" required aria-describedby="c-guests-error">
            ${err('c-guests')}
          </div>
          <fieldset class="field radio-group">
            <legend class="field__label">${esc(c.venue)}</legend>
            <label class="radio"><input type="radio" name="venue" value="cafe" checked><span>${esc(c.venueCafe)}</span></label>
            <label class="radio"><input type="radio" name="venue" value="delivery"><span>${esc(c.venueDelivery)}</span></label>
          </fieldset>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="c-name">${esc(c.name)}${req}</label>
            <input class="input" type="text" id="c-name" name="name" autocomplete="name" required aria-describedby="c-name-error">
            ${err('c-name')}
          </div>
          <div class="field">
            <label class="field__label" for="c-phone">${esc(c.phone)}${req}</label>
            <input class="input" type="tel" id="c-phone" name="phone" autocomplete="tel" inputmode="tel" required placeholder="+372 5123 4567" aria-describedby="c-phone-error">
            ${err('c-phone')}
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="c-email">${esc(c.email)}${req}</label>
            <input class="input" type="email" id="c-email" name="email" autocomplete="email" required aria-describedby="c-email-error">
            ${err('c-email')}
          </div>
          <div class="field">
            <label class="field__label" for="c-company">${esc(c.company)} <span class="field__opt">(${esc(c.companyHint)})</span></label>
            <input class="input" type="text" id="c-company" name="company" autocomplete="organization">
          </div>
        </div>
        <div class="field">
          <label class="field__label" for="c-comment">${esc(c.comment)}</label>
          <textarea class="input textarea" id="c-comment" name="comment" rows="4" placeholder="${esc(c.commentPh)}"></textarea>
        </div>
        <div class="field field--check">
          <input class="checkbox" type="checkbox" id="c-consent" name="consent" required aria-describedby="c-consent-error">
          <label for="c-consent">${esc(c.consent)}${req}</label>
          ${err('c-consent')}
        </div>
        <button class="btn btn--primary btn--lg btn--block" type="submit">${icon('send', { size: 20 })}<span>${esc(c.submit)}</span></button>
        <p class="form__demo">${icon('sparkle', { size: 14 })}<span>${esc(t.booking.demoNote)}</span></p>
      </form>
      <div class="success card" data-catering-success tabindex="-1" hidden>
        <div class="success__icon">${icon('check', { size: 34 })}</div>
        <h2 class="success__title">${esc(c.success.title)}</h2>
        <p class="success__text">${esc(c.success.text)}</p>
        <dl class="success__list">
          <div><dt>${esc(c.success.code)}</dt><dd data-success-code></dd></div>
          <div><dt>${esc(c.estimate)}</dt><dd data-success-estimate></dd></div>
        </dl>
        <div class="success__actions"><button class="btn btn--ghost" type="button" data-catering-again>${esc(c.success.again)}</button></div>
        <p class="success__demo">${icon('sparkle', { size: 16 })}<span>${esc(c.success.demo)}</span></p>
      </div>
    </div>
  </div>
</section>

<section class="section faq" aria-labelledby="faq-title">
  <div class="container faq__grid">
    <h2 class="section-title" id="faq-title" data-reveal>${emph(c.faqTitle)}</h2>
    <div class="faq__list" data-reveal>${faqItems}</div>
  </div>
</section>`;

  return layout(ctx, {
    page: 'catering',
    title: c.meta.title,
    desc: c.meta.desc,
    body,
    assetsV,
    runtime: {
      t: {
        catering: {
          errors: c.errors,
          estimateNote: c.estimateNote,
          estimateEmpty: c.estimateEmpty,
          perKg: c.perKg,
          units: t.units,
        },
        plural: t.plural,
      },
      data: {
        packages: Object.fromEntries(packages.map((p) => [p.id, { price: p.price, unit: p.unit, min: p.minGuests }])),
      },
    },
  });
}
