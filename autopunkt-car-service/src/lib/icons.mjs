// Иконки: инлайн SVG (работает и с file://, без внешних спрайтов).
import { esc } from './html.mjs';

const STROKE = {
  tire: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.4"/><path d="M12 6.8v3.4M12 13.8v3.4M6.8 12h3.4M13.8 12h3.4"/>',
  stack: '<ellipse cx="12" cy="5.8" rx="8" ry="2.8"/><path d="M4 5.8V10c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V5.8"/><path d="M4 10v4.2c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V10"/><path d="M4 14.2v3.8c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8v-3.8"/>',
  scan: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M6 11h2.5l1.5-3 3 6 1.5-3H18"/><path d="M9 20.5h6M12 17v3.5"/>',
  drop: '<path d="M12 3.2s6.2 6.6 6.2 11.1a6.2 6.2 0 0 1-12.4 0C5.8 9.8 12 3.2 12 3.2z"/><path d="M9 14.6a3 3 0 0 0 3 3"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="17" rx="2"/><path d="M9 4.5v-1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M8.8 13.2l2.3 2.3 4.3-4.5"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M7.5 13.5h2M11 13.5h2M14.5 13.5h2M7.5 17h2M11 17h2"/>',
  sms: '<path d="M20 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4v4l5-4h7a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"/><path d="M7.5 9h9M7.5 12.5h6"/>',
  shield: '<path d="M12 2.8l7.5 2.9v5.9c0 4.7-3.2 8.2-7.5 9.6-4.3-1.4-7.5-4.9-7.5-9.6V5.7L12 2.8z"/><path d="M8.6 12l2.4 2.4 4.4-4.6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  pin: '<path d="M12 21.5s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.6"/>',
  check: '<path d="M4.5 12.5l4.8 4.8L19.5 7"/>',
  arrow: '<path d="M4 12h15.5M13.5 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4.5M10.5 6l-6 6 6 6"/>',
  arrowUpRight: '<path d="M7 17L17 7M8.5 7H17v8.5"/>',
  chevron: '<path d="M9 5.5l6.5 6.5L9 18.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h11"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
  euro: '<path d="M17.5 6.6a7 7 0 1 0 0 10.8"/><path d="M3.5 10h10M3.5 14h10"/>',
  camera: '<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.7l1.6-2.5h6.4L16.8 7h2.7A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><circle cx="12" cy="13.2" r="3.6"/>',
  coffee: '<path d="M4 9h12.5v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M16.5 10.5H18a2.5 2.5 0 0 1 0 5h-1.6"/><path d="M8 2.8v3M12 2.8v3"/><path d="M3.5 21.2h14"/>',
  thermo: '<path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0z"/><path d="M12 9.5v6.5"/>',
  wash: '<path d="M7.5 16.5A3.5 3.5 0 0 1 4 13c0-2.3 3.5-6.2 3.5-6.2S11 10.7 11 13a3.5 3.5 0 0 1-3.5 3.5z"/><path d="M16 21a4.5 4.5 0 0 1-4.5-4.5c0-3 4.5-8.5 4.5-8.5s4.5 5.5 4.5 8.5A4.5 4.5 0 0 1 16 21z"/>',
  tag: '<path d="M3 12.2V4.5A1.5 1.5 0 0 1 4.5 3h7.7l8.6 8.6a1.5 1.5 0 0 1 0 2.1l-7.1 7.1a1.5 1.5 0 0 1-2.1 0L3 12.2z"/><circle cx="7.8" cy="7.8" r="1.6"/>',
  chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.3A8.5 8.5 0 1 1 20.5 11.5z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/>',
  route: '<path d="M3.5 11L20.5 3.5 13 20.5l-2-7.5-7.5-2z"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6.5 15h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  car: '<path d="M5 16.5H3.8a.8.8 0 0 1-.8-.8v-3.2l1.9-4.7a2 2 0 0 1 1.9-1.3h10.4a2 2 0 0 1 1.9 1.3l1.9 4.7v3.2a.8.8 0 0 1-.8.8H19"/><path d="M3 12.5h18"/><circle cx="7" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/><path d="M9 16.5h6"/>',
  bolt: '<path d="M13 2.5L4.5 13.5H12l-1 8 8.5-11H12l1-8z"/>',
  building: '<path d="M3 21V9l9-5.5L21 9v12"/><path d="M7.5 21v-7h9v7M7.5 17.5h9"/>',
};

const FILL = {
  star: '<path d="M12 2.6l2.85 5.95 6.55.85-4.8 4.55 1.2 6.5L12 17.3l-5.8 3.15 1.2-6.5-4.8-4.55 6.55-.85L12 2.6z"/>',
  quote: '<path d="M10 6.2C6.9 7.3 4.7 10 4.7 13.5v4.8h6v-6H7.8c.2-2 1.4-3.5 3.3-4.3L10 6.2zm9.6 0c-3.1 1.1-5.3 3.8-5.3 7.3v4.8h6v-6h-2.9c.2-2 1.4-3.5 3.3-4.3l-1.1-1.8z"/>',
};

export function icon(name, cls = '') {
  const c = `i i-${name}${cls ? ' ' + cls : ''}`;
  if (FILL[name]) {
    return `<svg class="${c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${FILL[name]}</svg>`;
  }
  if (!STROKE[name]) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${STROKE[name]}</svg>`;
}

// Силуэты авто для калькулятора (viewBox 64×28)
const VEHICLES = {
  car: '<path d="M8.5 21H5a1.5 1.5 0 0 1-1.5-1.5v-3.4c0-1.4 1-2.6 2.4-2.9l9.6-2.1 6.8-5.3A5 5 0 0 1 25.4 4.8h12.9a5 5 0 0 1 3.7 1.6l5.5 5.9 7.6 1.5a3.4 3.4 0 0 1 2.7 3.3v2.4A1.5 1.5 0 0 1 56.3 21h-3.8"/><path d="M19.5 21h24"/><path d="M17 12h31M31 5v7"/><circle cx="14" cy="21" r="4.5"/><circle cx="48" cy="21" r="4.5"/>',
  suv: '<path d="M8.5 22.5H5A1.5 1.5 0 0 1 3.5 21v-5.6c0-1.3.9-2.4 2.2-2.7l5.6-1.3 5-6.4a4 4 0 0 1 3.1-1.5h22.2a4 4 0 0 1 3.3 1.8l4.4 6.5 6.4 1.3a3.5 3.5 0 0 1 2.8 3.4V21a1.5 1.5 0 0 1-1.5 1.5h-3.5"/><path d="M20 22.5h24.5"/><path d="M12.5 11.8h36.5M31 3.5v8.3"/><circle cx="14" cy="22.5" r="5"/><circle cx="50" cy="22.5" r="5"/>',
  van: '<path d="M8.5 22.5h-4A1.5 1.5 0 0 1 3 21V5.5A2.5 2.5 0 0 1 5.5 3h34.8a4 4 0 0 1 3 1.4l7.8 8.6 7.2 1.6a3.4 3.4 0 0 1 2.7 3.3V21a1.5 1.5 0 0 1-1.5 1.5h-4"/><path d="M19.5 22.5h25"/><path d="M41.5 3.5v9.5h9.4M25 3v19.5"/><circle cx="14" cy="22.5" r="5"/><circle cx="50" cy="22.5" r="5"/>',
};

export function vehicle(type) {
  return `<svg class="vehicle" viewBox="0 0 64 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${VEHICLES[type]}</svg>`;
}

// Логотип: сигнальный квадрат и колесо — шина, ступица («punkt») и 5 колёсных болтов.
// Та же геометрия растеризуется в build.mjs (favicon/PNG) — меняйте синхронно.
export const LOGO = {
  ring: { r: 11.6, w: 5 },
  hub: 3.2,
  lugs: Array.from({ length: 5 }, (_, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return [+(20 + Math.cos(a) * 6.6).toFixed(2), +(20 + Math.sin(a) * 6.6).toFixed(2)];
  }),
  lugR: 1.35,
};
export const logoSvgBody = (bg, ink) =>
  `<rect width="40" height="40" rx="10" fill="${bg}"/><circle cx="20" cy="20" r="${LOGO.ring.r}" fill="none" stroke="${ink}" stroke-width="${LOGO.ring.w}"/><circle cx="20" cy="20" r="${LOGO.hub}" fill="${ink}"/>${LOGO.lugs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${LOGO.lugR}" fill="${ink}"/>`).join('')}`;

export function logoMark(cls = 'logo__mark') {
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${logoSvgBody('var(--signal)', 'var(--signal-ink)')}</svg>`;
}

export const stars = (n = 5, label = '') =>
  `<span class="stars"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}>${Array.from({ length: n }, () => icon('star')).join('')}</span>`;
