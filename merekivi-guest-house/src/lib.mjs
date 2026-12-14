// Shared helpers for templates: escaping, images (Unsplash srcset), icons, money, plurals.
import { ICONS } from './icons.mjs';
import IMAGES from './images.mjs';

export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const strip = (s = '') => String(s).replace(/<[^>]+>/g, '');
export const attr = (s) => esc(strip(s));
export const join = (arr, fn) => arr.map(fn).join('');

/* ---------- icons ---------- */
export function icon(name, cls = '') {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}

/* ---------- images ---------- */
const UNSPLASH = 'https://images.unsplash.com/';
export function imgUrl(slot, w, h, { q = 70, fit = 'crop', fm } = {}) {
  const im = IMAGES[slot];
  if (!im) throw new Error(`Unknown image slot: ${slot}`);
  const p = new URLSearchParams();
  if (fm) p.set('fm', fm); else p.set('auto', 'format');
  p.set('fit', fit);
  if (im.crop && fit === 'crop') { p.set('crop', 'focalpoint'); p.set('fp-x', im.crop[0]); p.set('fp-y', im.crop[1]); }
  else if (im.faces && fit === 'crop') p.set('crop', 'faces,center');
  p.set('w', w);
  if (h) p.set('h', h);
  p.set('q', q);
  return `${UNSPLASH}${im.id}?${p.toString()}`;
}
export const imgMeta = (slot) => IMAGES[slot];

/**
 * Responsive <img> with Unsplash srcset.
 * ratio = width / height of the crop; widths = candidate widths; sizes = CSS sizes attribute.
 */
export function img(slot, alt, { ratio = 3 / 2, widths = [480, 800, 1200, 1600], sizes = '100vw', cls = '', eager = false, priority = false, q, attrs = '' } = {}) {
  const set = widths.map((w) => `${esc(imgUrl(slot, w, Math.round(w / ratio), { q }))} ${w}w`).join(', ');
  const base = widths[Math.min(1, widths.length - 1)];
  const w = base, h = Math.round(base / ratio);
  return `<img${cls ? ` class="${cls}"` : ''} src="${esc(imgUrl(slot, base, h, { q }))}" srcset="${set}" sizes="${sizes}" width="${w}" height="${h}" alt="${attr(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async"${priority ? ' fetchpriority="high"' : ''}${attrs ? ' ' + attrs : ''}>`;
}

/** <picture> with a portrait crop for phones and a landscape crop for larger screens. */
export function picture(slot, alt, { ratio = 16 / 9, mobileRatio = 9 / 16, widths = [960, 1440, 1920, 2560], mobileWidths = [480, 720, 960, 1200], sizes = '100vw', cls = '', eager = false, priority = false, q = 65, attrs = '' } = {}) {
  const mset = mobileWidths.map((w) => `${esc(imgUrl(slot, w, Math.round(w / mobileRatio), { q }))} ${w}w`).join(', ');
  return `<picture><source media="(max-width: 700px)" srcset="${mset}" sizes="${sizes}">${img(slot, alt, { ratio, widths, sizes, cls, eager, priority, q, attrs })}</picture>`;
}

/** Large (uncropped) URL + srcset for the lightbox. */
export function lightboxAttrs(slot, caption = '') {
  const full = imgUrl(slot, 1600, null, { fit: 'max', q: 75 });
  const set = [1000, 1600, 2400].map((w) => `${imgUrl(slot, w, null, { fit: 'max', q: 75 })} ${w}w`).join(', ');
  return `href="${esc(full)}" data-srcset="${esc(set)}" data-caption="${attr(caption)}"`;
}

/* ---------- numbers & words ---------- */
const nf = {};
export function money(lang, n) {
  const loc = { ru: 'ru-RU', et: 'et-EE', en: 'en-IE' }[lang] || lang;
  nf[loc] ||= new Intl.NumberFormat(loc, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  return nf[loc].format(n).replace(/ /g, '&nbsp;').replace(/ /g, '&nbsp;');
}
export function num(lang, n, digits = 0) {
  const loc = { ru: 'ru-RU', et: 'et-EE', en: 'en-GB' }[lang] || lang;
  return new Intl.NumberFormat(loc, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
}
const pr = {};
/** forms = { one, few, many, other } (ru) or { one, other } */
export function plural(lang, n, forms) {
  pr[lang] ||= new Intl.PluralRules(lang);
  const k = pr[lang].select(n);
  return forms[k] ?? forms.other ?? forms.many;
}
