import { site } from '../site.config.mjs';

export const PAGES = {
  home: 'index.html',
  menu: 'menu.html',
  booking: 'booking.html',
  catering: 'catering.html',
  contacts: 'contacts.html',
};

/** HTML-экранирование для текста и атрибутов */
export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const NB = ' ';
const RU_SHORT =
  'в|во|с|со|к|ко|у|о|об|и|а|но|на|по|за|от|до|из|не|ни|без|для|при|под|над|про|мы|вы|я|В|Во|С|Со|К|Ко|У|О|Об|И|А|Но|На|По|За|От|До|Из|Не|Ни|Без|Для|При|Под|Над|Про|Мы|Вы|Я';
const RU_RE = new RegExp(`(^|[\\s(«„"])(${RU_SHORT}) `, 'g');
const ET_RE = /(^|[\s(„"])(ja|ka|ei|on|et|ning|kui|või) /g;
const EN_RE = /(^|[\s(“"])(a|an|the|of|to|in|on|at|by|for|and|or|A|An|The) /g;

/** Типографика: неразрывные пробелы после коротких слов, между числом и единицей, перед тире */
export function typo(str, lang) {
  if (typeof str !== 'string') return str;
  let s = str;
  s = s.replace(/(\d) (?=[^\s\d–—-])/g, `$1${NB}`);
  s = s.replace(/ ([—–]) /g, `${NB}$1 `);
  const re = lang === 'ru' ? RU_RE : lang === 'et' ? ET_RE : EN_RE;
  for (let i = 0; i < 2; i++) s = s.replace(re, `$1$2${NB}`);
  return s;
}

/** Рекурсивно применяет typo ко всем строкам объекта */
export function typoDeep(value, lang) {
  if (typeof value === 'string') return typo(value, lang);
  if (Array.isArray(value)) return value.map((v) => typoDeep(v, lang));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typoDeep(v, lang)]));
  }
  return value;
}

/** *акцент* → <em>акцент</em> (на уже экранированной строке) */
export const emph = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plain = (s) => String(s).replace(/\*/g, '');

/** Подстановка {плейсхолдеров} */
export const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

const NUMBER_LOCALE = { ru: 'ru-RU', et: 'et-EE', en: 'en-IE' };
const priceFmt = {};
export function fmtPrice(n, lang) {
  priceFmt[lang] ??= new Intl.NumberFormat(NUMBER_LOCALE[lang], {
    style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
  return priceFmt[lang].format(n);
}
/** 14 € / 6,50 € — копейки показываем только если они есть */
export function fmtPriceShort(n, lang) {
  const digits = n % 1 ? 2 : 0;
  const f = new Intl.NumberFormat(NUMBER_LOCALE[lang], {
    style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
  return f.format(n);
}

/** '08:00' → '8:00' (ru/en) или '8.00' (et) */
export function fmtTime(hhmm, lang) {
  const [h, m] = hhmm.split(':');
  return `${Number(h)}${lang === 'et' ? '.' : ':'}${m}`;
}

export const absUrl = (lang, page) => `${site.url}/${lang}/${page === 'home' ? '' : PAGES[page]}`;

// ── Изображения Unsplash ─────────────────────────────────────
export function unsplash(id, w, h, q = 70) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`;
}

/**
 * <img> с srcset для Unsplash. w/h — базовый размер (задаёт пропорцию и width/height атрибуты).
 */
export function img({ id, alt, w, h, sizes, widths, eager = false, priority = false, cls = '', q = 62 }) {
  const ratio = h / w;
  // шаг ~25%, чтобы браузер не тянул слишком крупный вариант (особенно на телефонах с DPR 1.75–3)
  const list = widths ?? [0.5, 0.75, 1, 1.25, 1.5].map((k) => Math.round((w * k) / 10) * 10);
  const srcset = list.map((x) => `${unsplash(id, x, Math.round(x * ratio), q)} ${x}w`).join(', ');
  const attrs = [
    cls && `class="${cls}"`,
    `src="${esc(unsplash(id, w, h, q))}"`,
    `srcset="${esc(srcset)}"`,
    `sizes="${esc(sizes)}"`,
    `width="${w}"`,
    `height="${h}"`,
    `alt="${esc(alt)}"`,
    eager ? '' : 'loading="lazy"',
    priority ? 'fetchpriority="high"' : 'decoding="async"',
  ].filter(Boolean);
  return `<img ${attrs.join(' ')}>`;
}

/** Атрибуты для внешних ссылок */
export const ext = 'target="_blank" rel="noopener"';

/** Ссылка на Google Maps */
export const mapsSearch = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
export const mapsDirections = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
export const mapsEmbed = (lang) =>
  `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&hl=${lang}&z=16&output=embed`;
