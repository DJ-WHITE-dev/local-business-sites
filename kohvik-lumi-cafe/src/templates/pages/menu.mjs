import { PAGES, esc, fill, fmtPrice, img } from '../helpers.mjs';
import { icon } from '../icons.mjs';
import { layout, pageHero } from '../layout.mjs';
import { categories, dishes } from '../../content/menu.mjs';
import { badges, portion } from './home.mjs';

const FILTERS = [
  { id: 'vegan', icon: 'leaf' },
  { id: 'gf', icon: 'wheatOff' },
  { id: 'spicy', icon: 'chili' },
];

function dishCard(ctx, d, eager, priority = false) {
  const { lang, L } = ctx;
  return `<li class="dish" data-badges="${d.badges.join(' ')}" id="${d.id}">
  <article class="dish-card">
    <div class="dish-card__media">${img({
      id: d.photo, alt: L(d.name), w: 600, h: 450, widths: [360, 480, 600, 720, 900],
      sizes: '(min-width: 1180px) 360px, (min-width: 700px) calc(50vw - 40px), calc(100vw - 32px)',
      eager, priority, q: 58,
    })}</div>
    <div class="dish-card__body">
      <div class="dish-card__top">
        <h3 class="dish-card__name">${esc(L(d.name))}</h3>
        <p class="dish-card__price">${esc(fmtPrice(d.price, lang))}</p>
      </div>
      <p class="dish-card__desc">${esc(L(d.desc))}</p>
      <div class="dish-card__foot">
        <span class="dish-card__portion">${portion(ctx, d)}</span>
        ${badges(ctx, d.badges, 'badges--sm')}
      </div>
    </div>
  </article>
</li>`;
}

export function renderMenu(ctx, assetsV) {
  const { t, L } = ctx;
  const m = t.menu;
  const tabs = categories
    .map((c, i) => {
      const n = dishes.filter((d) => d.cat === c.id).length;
      return `<button class="menu-tab${i === 0 ? ' is-active' : ''}" type="button" role="tab" id="tab-${c.id}" aria-controls="${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${c.id}">${icon(c.icon, { size: 20 })}<span>${esc(L(c.name))}</span><span class="menu-tab__count" data-count="${c.id}">${n}</span></button>`;
    })
    .join('');

  const filters = FILTERS.map(
    (f) => `<label class="chip chip--${f.id}"><input type="checkbox" value="${f.id}" data-filter>${icon(f.icon, { size: 17 })}<span>${esc(t.badges[f.id])}</span></label>`
  ).join('');

  const panels = categories
    .map((c, i) => {
      const list = dishes.filter((d) => d.cat === c.id);
      return `<section class="menu-panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="${c.id}" aria-labelledby="tab-${c.id}" tabindex="-1" data-panel="${c.id}">
    <header class="menu-panel__head">
      <h2 class="menu-panel__title">${esc(L(c.name))}</h2>
      <p class="menu-panel__desc">${esc(L(c.desc))}</p>
    </header>
    <ul class="dish-grid">${list.map((d, j) => dishCard(ctx, d, i === 0 && j < 2, i === 0 && j === 0)).join('')}</ul>
    <div class="menu-empty" data-empty hidden>
      <p class="menu-empty__text">${icon('sparkle', { size: 20 })}<span>${esc(m.empty)}</span></p>
      <p class="menu-empty__try">${esc(m.emptyTry)}</p>
      <div class="menu-empty__links" data-empty-links></div>
    </div>
  </section>`;
    })
    .join('\n');

  const body = `${pageHero(ctx, 'menu', { title: m.h1, lead: m.lead, cls: 'page-hero--menu' })}
<div class="menu" data-menu>
  <div class="menu-bar" data-menu-bar>
    <div class="container menu-bar__inner">
      <div class="menu-tabs" role="tablist" aria-label="${esc(m.tabsLabel)}" data-tabs="menu">${tabs}</div>
      <div class="menu-filters">
        <fieldset class="filters">
          <legend class="filters__legend"><span aria-hidden="true">${esc(m.filterLabel)}</span><span class="sr-only">${esc(m.filterLegend)}</span></legend>
          ${filters}
          <button class="filters__reset" type="button" data-filter-reset hidden>${icon('x', { size: 16 })}<span>${esc(m.reset)}</span></button>
        </fieldset>
        <p class="filters__count" data-menu-count aria-live="polite"></p>
      </div>
    </div>
  </div>
  <div class="container menu__panels">
${panels}
    <p class="menu__note">${icon('leaf', { size: 18 })}<span>${esc(m.note)}</span></p>
  </div>
</div>
<section class="section-tight">
  <div class="container">
    <div class="promo-card" data-reveal>
      <div class="promo-card__icon">${icon('bowl', { size: 30 })}</div>
      <div class="promo-card__text">
        <h2 class="promo-card__title">${esc(m.lunchTitle)}</h2>
        <p>${esc(m.lunchText)}</p>
      </div>
      <div class="promo-card__actions">
        <a class="btn btn--ghost" href="${PAGES.home}#lunch">${esc(m.lunchLink)}${icon('arrow', { size: 18 })}</a>
        <a class="btn btn--primary" href="${PAGES.booking}">${icon('calendar', { size: 18 })}<span>${esc(t.ui.book)}</span></a>
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    page: 'menu',
    title: m.meta.title,
    desc: m.meta.desc,
    body,
    assetsV,
    runtime: {
      t: { menu: { count: m.count }, catNames: Object.fromEntries(categories.map((c) => [c.id, L(c.name)])) },
    },
  });
}
