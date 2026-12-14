// Мини-шаблонизатор на template literals: html`<p>${value}</p>`.
// Массивы склеиваются, null/undefined/false/true — пропускаются.
// Значения НЕ экранируются автоматически: тексты наши; для атрибутов — esc().

export function html(strings, ...values) {
  let out = '';
  for (let i = 0; i < strings.length; i++) {
    out += strings[i];
    if (i < values.length) out += flat(values[i]);
  }
  return out;
}

function flat(v) {
  if (v == null || v === false || v === true) return '';
  if (Array.isArray(v)) return v.map(flat).join('');
  return String(v);
}

const ENT = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ENT[c]);

// JSON внутри <script> — экранируем «</» и спецсимволы строк.
export const jsonScript = (obj) =>
  JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(new RegExp(String.fromCharCode(0x2028), 'g'), '\\u2028')
    .replace(new RegExp(String.fromCharCode(0x2029), 'g'), '\\u2029');
