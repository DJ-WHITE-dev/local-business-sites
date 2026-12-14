#!/usr/bin/env node
// Self-hosting шрифтов Google Fonts: по ОДНОМУ файлу на семейство, только нужные символы
// (API Google Fonts «text=»). Меньше файлов → меньше перерисовок при загрузке, быстрее, и без
// передачи IP посетителей в Google (GDPR).
//   node tools/fonts.mjs        (после `node build.mjs` — чтобы учесть все символы на страницах)
// Результат: src/assets/fonts/{sofia-xc,manrope}.woff2, src/assets/css/fonts.css, src/assets/fonts/LICENSES.txt
// Добавили тексты с новыми символами (например, латышский)? Пересоберите и запустите скрипт ещё раз.
import { mkdir, writeFile, readFile, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONTS_DIR = path.join(ROOT, 'src/assets/fonts');
const FAMILIES = [
  { css: 'Sofia+Sans+Extra+Condensed:wght@600..900', file: 'sofia-xc', license: 'sofiasansextracondensed' },
  { css: 'Manrope:wght@400..800', file: 'manrope', license: 'manrope' },
];
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';

// Базовый набор: ASCII, кириллица, эстонские и частые латинские буквы с диакритикой, типографика
let chars = '';
for (let c = 0x20; c <= 0x7e; c++) chars += String.fromCharCode(c);
chars += 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя';
chars += 'ÕÄÖÜŠŽõäöüšžÀÁÂÃÅÆÇÈÉÊËÌÍÎÏÑÒÓÔØÙÚÛÝàáâãåæçèéêëìíîïñòóôøùúûýÿĀāČčĒēĢģĪīĶķĻļŅņŌōŖŗŪūŁłŃńŚśŹźŻż';
chars += '  «»„“”‘’‚–—…·•€%×÷→←↑↓№°±≈≤≥−©®™✓';

// + все символы, которые реально встречаются на собранных страницах и в app.js
async function walk(dir) {
  const out = [];
  try {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) out.push(...(await walk(p)));
      else if (p.endsWith('.html')) out.push(p);
    }
  } catch { /* dist ещё не собран */ }
  return out;
}
const sources = [...(await walk(path.join(ROOT, 'dist'))), path.join(ROOT, 'src/assets/js/app.js')];
for (const f of sources) {
  const text = (await readFile(f, 'utf8')).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  for (const ch of text) if (ch.codePointAt(0) >= 0xa0 && !/\p{Cc}/u.test(ch)) chars += ch;
}
const set = [...new Set([...chars])].filter((ch) => ch.codePointAt(0) < 0x2f00).sort().join('');
console.log(`Символов в наборе: ${set.length}`);

await rm(FONTS_DIR, { recursive: true, force: true });
await mkdir(FONTS_DIR, { recursive: true });
const faces = [];
const licenses = [];
for (const fam of FAMILIES) {
  const res = await fetch(`https://fonts.googleapis.com/css2?family=${fam.css}&display=swap&text=${encodeURIComponent(set)}`, { headers: { 'User-Agent': UA } });
  const css = await res.text();
  const get = (prop) => (css.match(new RegExp(`${prop}:\\s*([^;]+);`)) || [])[1]?.trim();
  const url = (css.match(/url\((https:[^)]+)\)\s*format\('woff2'\)/) || [])[1];
  if (!res.ok || !url) throw new Error(`Google Fonts не вернул woff2 для ${fam.css}`);
  const buf = Buffer.from(await (await fetch(url, { headers: { 'User-Agent': UA } })).arrayBuffer());
  await writeFile(path.join(FONTS_DIR, `${fam.file}.woff2`), buf);
  faces.push(`@font-face {\n  font-family: ${get('font-family')};\n  font-style: normal;\n  font-weight: ${get('font-weight')};\n  font-display: swap;\n  src: url(../fonts/${fam.file}.woff2) format("woff2");\n  unicode-range: ${get('unicode-range')};\n}`);
  console.log(`✓ ${fam.file}.woff2  ${(buf.length / 1024).toFixed(1)} КБ`);
  const lic = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${fam.license}/OFL.txt`);
  if (lic.ok) licenses.push(`==== ${fam.css.split(':')[0].replace(/\+/g, ' ')} ====\n\n${(await lic.text()).trim()}\n`);
}
await writeFile(path.join(ROOT, 'src/assets/css/fonts.css'), `/* Сгенерировано tools/fonts.mjs — Google Fonts (SIL Open Font License 1.1), self-hosted, подмножество символов сайта */\n${faces.join('\n')}\n`);
await writeFile(path.join(FONTS_DIR, 'LICENSES.txt'), licenses.join('\n\n'));
console.log('✓ src/assets/css/fonts.css, src/assets/fonts/LICENSES.txt');
