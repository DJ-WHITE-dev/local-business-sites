// Сборка статического сайта: src/ → dist/ (RU / ET / EN)
// Запуск: npm run build   (без зависимостей, Node 20+)
import { readFile, writeFile, mkdir, rm, cp, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from '../src/site.config.mjs';
import { i18n } from '../src/content/i18n.mjs';
import { typoDeep, PAGES, absUrl } from '../src/templates/helpers.mjs';
import { renderHome } from '../src/templates/pages/home.mjs';
import { renderMenu } from '../src/templates/pages/menu.mjs';
import { renderBooking } from '../src/templates/pages/booking.mjs';
import { renderCatering } from '../src/templates/pages/catering.mjs';
import { renderContacts } from '../src/templates/pages/contacts.mjs';
import { renderRoot, render404 } from '../src/templates/pages/system.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

// ── 1. Проверка переводов: одинаковые ключи и длины массивов во всех языках ──
function shape(obj, prefix = '') {
  const out = [];
  if (Array.isArray(obj)) {
    out.push(`${prefix}[${obj.length}]`);
    obj.forEach((v, i) => out.push(...shape(v, `${prefix}[${i}]`)));
  } else if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj).sort()) out.push(...shape(obj[k], prefix ? `${prefix}.${k}` : k));
  } else {
    out.push(prefix);
  }
  return out;
}
const IGNORE_SHAPE = /^(plural\.|locale$|ogLocale$|langName$)/;
const base = shape(i18n[site.defaultLang]).filter((k) => !IGNORE_SHAPE.test(k));
for (const lang of site.langs) {
  const cur = new Set(shape(i18n[lang]).filter((k) => !IGNORE_SHAPE.test(k)));
  const missing = base.filter((k) => !cur.has(k));
  const extra = [...cur].filter((k) => !base.includes(k));
  if (missing.length || extra.length) {
    console.error(`✖ i18n "${lang}": нет ключей → ${missing.join(', ') || '—'}; лишние → ${extra.join(', ') || '—'}`);
    process.exit(1);
  }
}

// ── 2. Подготовка dist ──
await rm(DIST, { recursive: true, force: true });
await mkdir(path.join(DIST, 'assets', 'css'), { recursive: true });
await mkdir(path.join(DIST, 'assets', 'js'), { recursive: true });

const minifyCss = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};])\s*/g, '$1')
    .replace(/,\s+/g, ',')
    .replace(/;}/g, '}')
    .trim();

const cssSrc = await readFile(path.join(SRC, 'assets', 'css', 'styles.css'), 'utf8');
const jsSrc = await readFile(path.join(SRC, 'assets', 'js', 'app.js'), 'utf8');
const css = minifyCss(cssSrc);
const assetsV = createHash('sha1').update(css + jsSrc).digest('hex').slice(0, 8);

await writeFile(path.join(DIST, 'assets', 'css', 'styles.css'), css);
await writeFile(path.join(DIST, 'assets', 'js', 'app.js'), jsSrc);
await cp(path.join(SRC, 'assets', 'fonts'), path.join(DIST, 'assets', 'fonts'), { recursive: true });
await cp(path.join(SRC, 'assets', 'img'), path.join(DIST, 'assets', 'img'), { recursive: true });
await cp(path.join(SRC, 'assets', 'img', 'favicon.ico'), path.join(DIST, 'favicon.ico'));

// ── 3. Страницы ──
const renderers = {
  home: renderHome,
  menu: renderMenu,
  booking: renderBooking,
  catering: renderCatering,
  contacts: renderContacts,
};

const written = [];
for (const lang of site.langs) {
  const ctx = {
    lang,
    t: typoDeep(i18n[lang], lang),
    all: i18n,
    L: (obj) => typoDeep(obj[lang], lang),
    // CSS встраивается в <head> каждой страницы: нет блокирующего запроса → быстрее первая отрисовка.
    // Отключить: npm run build -- --external-css
    inlineCss: process.argv.includes('--external-css') ? null : css.replace(/url\(\.\.\/fonts\//g, 'url(../assets/fonts/'),
  };
  await mkdir(path.join(DIST, lang), { recursive: true });
  for (const [page, render] of Object.entries(renderers)) {
    const file = path.join(DIST, lang, PAGES[page]);
    await writeFile(file, render(ctx, assetsV));
    written.push(file);
  }
}

await writeFile(path.join(DIST, 'index.html'), renderRoot());
await writeFile(path.join(DIST, '404.html'), render404(i18n));

// ── 4. robots.txt, sitemap.xml, manifest ──
await writeFile(
  path.join(DIST, 'robots.txt'),
  site.noindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
);

const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const page of Object.keys(renderers)) {
  for (const lang of site.langs) {
    const alts = site.langs
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absUrl(l, page)}"/>`)
      .join('\n');
    urls.push(`  <url>
    <loc>${absUrl(lang, page)}</loc>
${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(site.defaultLang, page)}"/>
    <lastmod>${today}</lastmod>
  </url>`);
  }
}
await writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
);

await writeFile(
  path.join(DIST, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Kohvik Lumi',
      short_name: 'Lumi',
      start_url: `${site.defaultLang}/index.html`,
      display: 'browser',
      background_color: '#fbf6ee',
      theme_color: '#2a1d17',
      icons: [
        { src: 'assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'assets/img/logo-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2
  )
);

// ── 5. Итог ──
const kb = async (f) => ((await stat(f)).size / 1024).toFixed(1);
console.log(`✔ Kohvik Lumi собран → dist/  (assets v=${assetsV}${site.noindex ? ', NOINDEX' : ''})`);
console.log(`  CSS ${await kb(path.join(DIST, 'assets/css/styles.css'))} KB · JS ${await kb(path.join(DIST, 'assets/js/app.js'))} KB`);
for (const f of written) console.log(`  ${path.relative(DIST, f).replace(/\\/g, '/').padEnd(18)} ${await kb(f)} KB`);
