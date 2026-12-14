// Адаптивные изображения с images.unsplash.com (imgix: auto=format → AVIF/WebP).
import { photos } from '../photos.mjs';
import { esc } from './html.mjs';

const BASE = 'https://images.unsplash.com/';

// bw: true → ч/б на стороне CDN (sat=-100): файл легче, для фоновых фото без цветного hover
export function unsplash(id, { w, h, q = 65, bw = false } = {}) {
  const p = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) });
  if (h) p.set('h', String(h));
  if (bw) p.set('sat', '-100');
  return `${BASE}${id}?${p.toString()}`;
}

const srcsetOf = (id, widths, ratio, q, bw = false) =>
  widths.map((w) => `${unsplash(id, { w, h: Math.round(w / ratio), q, bw })} ${w}w`).join(', ');

/**
 * <img> с srcset.
 * ratio — ширина/высота кадра; sizes — как в HTML; priority — для LCP-картинки.
 */
export function img(key, lang, { widths = [480, 800, 1200], ratio = 4 / 3, sizes = '100vw', priority = false, cls = 'photo', q = 65, alt } = {}) {
  const ph = photos[key];
  if (!ph) throw new Error(`Unknown photo: ${key}`);
  const mid = widths[Math.min(1, widths.length - 1)];
  const h = Math.round(mid / ratio);
  const load = priority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"';
  return `<img class="${cls}" src="${esc(unsplash(ph.id, { w: mid, h, q }))}" srcset="${esc(srcsetOf(ph.id, widths, ratio, q))}" sizes="${sizes}" width="${mid}" height="${h}" alt="${esc(alt ?? ph.alt[lang])}" ${load} decoding="async" style="object-position:${ph.pos || '50% 50%'}">`;
}

/**
 * <picture> с разным кадрированием для телефона (вертикаль) и десктопа.
 */
export function picture(key, lang, { mobile = { widths: [480, 750, 960], ratio: 0.5 }, desktop = { widths: [1280, 1680, 2200, 2800], ratio: 1.6 }, priority = false, q = 45, bw = true, cls = 'photo', breakpoint = 700, alt } = {}) {
  const ph = photos[key];
  const mid = desktop.widths[1];
  const h = Math.round(mid / desktop.ratio);
  const load = priority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"';
  return `<picture><source media="(max-width: ${breakpoint - 1}px)" srcset="${esc(srcsetOf(ph.id, mobile.widths, mobile.ratio, q, bw))}" sizes="100vw"><img class="${cls}" src="${esc(unsplash(ph.id, { w: mid, h, q, bw }))}" srcset="${esc(srcsetOf(ph.id, desktop.widths, desktop.ratio, q, bw))}" sizes="100vw" width="${mid}" height="${h}" alt="${esc(alt ?? ph.alt[lang])}" ${load} decoding="async" style="object-position:${ph.pos || '50% 50%'}"></picture>`;
}

export const photoCredits = () => Object.values(photos).map((p) => p.credit);
