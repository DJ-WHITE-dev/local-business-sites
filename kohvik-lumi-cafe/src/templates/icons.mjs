// Инлайн-иконки (24×24, обводка 1.75). Часть контуров основана на наборах Feather/Lucide (MIT/ISC).

const P = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  croissant: '<path d="M3.2 15.4c-.9-3.3 1.4-7.6 5.6-9.6 3.9-1.8 8-1.1 10.3 1.5"/><path d="M3.2 15.4c2.7 1.9 7.3 1.6 10.9-.6 3.2-2 5.3-5.1 5-7.5"/><path d="M8.3 6.1l2.4 8.6M12.9 5.4l.7 8.1M17.2 6.2l-1.5 5.9"/><path d="M3.2 15.4l-1.2 2.1M19.1 7.3l2.1-1"/>',
  cup: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
  bowl: '<path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M8 8.5c0-1.2 1-1.6 1-2.8S8 4 8 4M12 8.5c0-1.2 1-1.6 1-2.8S12 4 12 4M16 8.5c0-1.2 1-1.6 1-2.8S16 4 16 4"/>',
  plate: '<circle cx="12.5" cy="12" r="5.5"/><circle cx="12.5" cy="12" r="2.5"/><path d="M2.5 3v4a1.5 1.5 0 0 0 3 0V3M4 8.5V21M21.5 3c-1.6 1-2.3 3.5-2.3 6.5h2.3V21"/>',
  cake: '<path d="M4 21v-9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9"/><path d="M4 16c1.3 0 1.3 1 2.7 1s1.3-1 2.6-1 1.4 1 2.7 1 1.3-1 2.7-1 1.3 1 2.6 1 1.4-1 2.7-1"/><path d="M2 21h20M12 10V7"/><path d="M12 4.6c.7 0 1.1-.5 1.1-1.1C13.1 2.8 12 2 12 2s-1.1.8-1.1 1.5c0 .6.4 1.1 1.1 1.1Z"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-9 5.7a1.9 1.9 0 0 1-2 0L2 7"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  burger: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  truck: '<path d="M1 4h14v12H1zM15 8.5h4l3 3V16h-7z"/><circle cx="5.5" cy="18.5" r="2.2"/><circle cx="18" cy="18.5" r="2.2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6 2.4-.5 4.9-2 5.9-3"/>',
  wheatOff: '<path d="M12 21.5V9"/><path d="M12 9c-2-1-3.2-3-3.2-5.2C10.8 4.8 12 6.8 12 9ZM12 9c2-1 3.2-3 3.2-5.2C13.2 4.8 12 6.8 12 9ZM12 14c-2-1-3.2-3-3.2-5.2C10.8 9.8 12 11.8 12 14ZM12 14c2-1 3.2-3 3.2-5.2-2 1-3.2 3-3.2 5.2ZM12 19c-2-1-3.2-3-3.2-5.2 2 1 3.2 3 3.2 5.2ZM12 19c2-1 3.2-3 3.2-5.2-2 1-3.2 3-3.2 5.2Z"/><path d="M3.5 3.5l17 17"/>',
  chili: '<path d="M18 7.2c-3.2-.4-5 2.1-6.6 5.4C9.8 16 7.3 18.6 3 19.6c5.3 2 11.8-.3 14.6-4.6 1.7-2.7 1.9-5.5.4-7.8Z"/><path d="M18 7.2c-.1-2.1 1-3.8 3-4.6"/><path d="M15.2 7.6c.6-1.2 1.7-1.9 2.8-1.9"/>',
  star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/>',
  wifi: '<path d="M5 12.6a11 11 0 0 1 14 0M1.4 9a16 16 0 0 1 21.2 0M8.5 16.1a6 6 0 0 1 7 0"/><path d="M12 20h.01"/>',
  card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20M6 15h4"/>',
  baby: '<path d="M7 3h10v6.5A3.5 3.5 0 0 1 13.5 13h-3A3.5 3.5 0 0 1 7 9.5Z"/><path d="M5 9h14M9.5 13 7 21M14.5 13 17 21M8 17.5h8"/>',
  access: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="7.3" r="1.2"/><path d="M7.5 10.2h9M12 10.2v4l-2.6 4.3M12 14.2l2.6 4.3"/>',
  paw: '<circle cx="11" cy="4.5" r="2"/><circle cx="17.5" cy="7.5" r="2"/><circle cx="19.5" cy="14" r="2"/><circle cx="5" cy="9.5" r="2"/><path d="M12.5 11.5c-3.3 0-6.5 4-6.5 6.5 0 1.9 1.5 3 3.2 3 1.5 0 2.1-.8 3.3-.8s1.8.8 3.3.8c1.7 0 3.2-1.1 3.2-3 0-2.5-3.2-6.5-6.5-6.5Z"/>',
  walk: '<circle cx="13.5" cy="4" r="2"/><path d="M8.5 22l2.3-6.5L13.5 18v4M11 15.5l1.3-6.3M7 13l1.8-3.8L12.3 8l3.2 3.5 3 1"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>',
  car: '<path d="M3 17v-4.5L5.2 7.6A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.1L21 12.5V17"/><path d="M3 12.5h18M9 17h6"/><circle cx="6.5" cy="17" r="2"/><circle cx="17.5" cy="17" r="2"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.5 6.5h.01"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
};

const FILLED = new Set(['star']);

export function icon(name, { size = 20, cls = '' } = {}) {
  const body = P[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  const paint = FILLED.has(name)
    ? 'fill="currentColor" stroke="none"'
    : 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
  return `<svg class="icon${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" ${paint} aria-hidden="true" focusable="false">${body}</svg>`;
}

// Снежинка Lumi (используется в логотипе и как декор)
export const FLAKE_PATH =
  'M0 0V-10M0-6.2L-2.8-8.6M0-6.2L2.8-8.6M0 0L8.66-5M5.37-3.1L6.05-6.73M5.37-3.1L8.85-1.88M0 0L8.66 5M5.37 3.1L8.85 1.88M5.37 3.1L6.05 6.73M0 0V10M0 6.2L2.8 8.6M0 6.2L-2.8 8.6M0 0L-8.66 5M-5.37 3.1L-6.05 6.73M-5.37 3.1L-8.85 1.88M0 0L-8.66-5M-5.37-3.1L-8.85-1.88M-5.37-3.1L-6.05-6.73';

export function flake({ size = 16, cls = '', stroke = 1.6 } = {}) {
  return `<svg class="flake${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="${FLAKE_PATH}"/></svg>`;
}
