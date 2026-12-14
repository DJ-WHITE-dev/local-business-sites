#!/usr/bin/env node
// Downloads per-language font subsets from Google Fonts (self-hosted, GDPR-friendly).
// One file per style and language containing exactly the glyphs the pages use (+ the full alphabet),
// so Cyrillic and Latin never load separately -> no reflow while fonts arrive.
// Run after changing texts:  node build.mjs && node tools/fonts.mjs && node build.mjs
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const OUT = 'src/assets/fonts';
const FAMILIES = [
  { q: 'Source+Serif+4:ital,opsz,wght@0,60,300;0,60,400;1,60,300;1,60,400', files: { normal: 'serif', italic: 'serif-italic' } },
  { q: 'Manrope:wght@400..700', files: { normal: 'manrope' } }
];
const LANGS = {
  ru: { dir: 'dist', locale: 'ru-RU', extra: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя' },
  et: { dir: 'dist/et', locale: 'et-EE', extra: 'ÕÄÖÜŠŽõäöüšž' },
  en: { dir: 'dist/en', locale: 'en-GB', extra: '' }
};
const BASE = Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCharCode(0x20 + i)).join('') +
  '   –—‘’“”„«»…·•€№×−→←↑↓°©½²ÕõÄäÖöÜüŠšŽžÉé';

if (!existsSync('dist/index.html')) { console.error('Run `node build.mjs` first'); process.exit(1); }

function pageText(dir) {
  return readdirSync(dir).filter((f) => f.endsWith('.html') && statSync(join(dir, f)).isFile())
    .map((f) => readFileSync(join(dir, f), 'utf8').replace(/<style>[\s\S]*?<\/style>/g, '')).join('');
}
function intlText(locale) {
  let s = '';
  for (let m = 0; m < 12; m++) {
    const d = new Date(Date.UTC(2026, m, 15));
    for (const o of [{ month: 'long' }, { month: 'short' }, { day: 'numeric', month: 'long', year: 'numeric' }, { weekday: 'long' }, { weekday: 'short' }]) s += new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...o }).format(d);
  }
  return s + new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(12345);
}

for (const [lang, cfg] of Object.entries(LANGS)) {
  const src = readFileSync(`src/i18n/${lang}.mjs`, 'utf8') + readFileSync(`src/i18n/alt-${lang}.mjs`, 'utf8');
  const all = new Set([...(BASE + cfg.extra + pageText(cfg.dir) + src + intlText(cfg.locale))]);
  const text = [...all].filter((c) => { const p = c.codePointAt(0); return p >= 0x20 && p !== 0x7f && !(p >= 0xd800 && p <= 0xdfff) && p < 0x2200 || c === '−'; }).sort().join('');
  for (const fam of FAMILIES) {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${fam.q}&display=swap&text=${encodeURIComponent(text)}`, { headers: { 'user-agent': UA } })).text();
    const seen = new Set();
    for (const [, body] of css.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
      const style = /font-style:\s*(\w+)/.exec(body)[1];
      const url = /url\(([^)]+)\)/.exec(body)[1];
      if (seen.has(style) || !fam.files[style]) continue;
      seen.add(style);
      const buf = Buffer.from(await (await fetch(url, { headers: { 'user-agent': UA } })).arrayBuffer());
      const file = `${fam.files[style]}-${lang}.woff2`;
      writeFileSync(join(OUT, file), buf);
      console.log(`${file.padEnd(24)} ${(buf.length / 1024).toFixed(1)} KB  (${text.length} glyphs)`);
    }
  }
}
