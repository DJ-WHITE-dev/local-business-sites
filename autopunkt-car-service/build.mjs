#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
//  AutoPunkt — сборка статического сайта без зависимостей (нужен только Node 18+).
//  node build.mjs  →  dist/  (RU в корне, ET в /et/) — готово для Netlify Drop.
// ─────────────────────────────────────────────────────────────────────────────
import { mkdir, writeFile, readFile, rm, copyFile, stat, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import site from './src/config.mjs';
import { ui } from './src/i18n.mjs';
import { services, tirePrices } from './src/data.mjs';
import { documentHtml, addressLine } from './src/lib/layout.mjs';
import { LOGO, logoSvgBody } from './src/lib/icons.mjs';

import home from './src/pages/index.mjs';
import servicesPage from './src/pages/services.mjs';
import prices from './src/pages/prices.mjs';
import booking from './src/pages/booking.mjs';
import storage from './src/pages/tire-storage.mjs';
import contacts from './src/pages/contacts.mjs';
import notFound from './src/pages/404.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');
const PAGES = [home, servicesPage, prices, booking, storage, contacts];
const LANGS = ['ru', 'et'];
const now = new Date();
const today = now.toISOString().slice(0, 10);

const out = (rel) => path.join(DIST, rel);
async function write(rel, data) {
  const file = out(rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
}
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .trim();
}

// ── Контекст страницы ───────────────────────────────────────────────────────
function makeCtx(lang, ver, { absolute = false } = {}) {
  const prefix = absolute ? (lang === 'et' ? '/et/' : '/') : '';
  const up = absolute ? '/' : lang === 'et' ? '../' : '';
  const fmt = (dec) => new Intl.NumberFormat(lang === 'et' ? 'et-EE' : 'ru-RU', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const L = (o) => (o && typeof o === 'object' && !Array.isArray(o) && 'ru' in o ? o[lang] : o);
  const ctx = {
    lang,
    t: ui[lang],
    year: now.getFullYear(),
    ver,
    L,
    href: (slug, suffix = '') => `${prefix}${slug}.html${suffix}`,
    asset: (p) => `${up}assets/${p}`,
    root: (p) => `${up}${p}`,
    alt: (slug) => {
      if (absolute) return lang === 'ru' ? `/et/${slug}.html` : `/${slug}.html`;
      return lang === 'ru' ? `et/${slug}.html` : `../${slug}.html`;
    },
    abs: (slug, lg = lang) => `${site.siteUrl}${lg === 'et' ? '/et' : ''}/${slug === 'index' ? '' : `${slug}.html`}`,
    money: (n) => `${fmt(n % 1 ? 2 : 0).format(n)} €`,
    num: (n, dec = 0) => fmt(dec).format(n),
  };
  ctx.appData = {
    lang,
    bays: site.bays,
    slots: site.slots,
    hours: site.hours,
    bookingUrl: ctx.href('booking'),
    phone: site.phoneDisplay,
    address: addressLine(),
    tirePrices,
    services: Object.fromEntries(services.map((s) => [s.id, {
      name: L(s.name),
      short: L(s.tag),
      price: s.price,
      unit: s.unit ? L(s.unit) : '',
      duration: L(s.duration),
      minutes: s.minutes,
    }])),
  };
  return ctx;
}

// ── Растеризация логотипа → PNG/ICO (без библиотек) ─────────────────────────
const hexRgb = (hex) => { const h = hex.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
function inRoundRect(u, v, r) {
  const cx = Math.min(Math.max(u, r), 40 - r);
  const cy = Math.min(Math.max(v, r), 40 - r);
  return u >= 0 && v >= 0 && u <= 40 && v <= 40 && Math.hypot(u - cx, v - cy) <= r;
}
function rasterLogo(size, { full = false, scale = 1 } = {}) {
  const Y = hexRgb(site.brandColor), K = hexRgb(site.brandInk);
  const SS = 4;
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const u = ((x + (sx + 0.5) / SS) / size) * 40;
          const v = ((y + (sy + 0.5) / SS) / size) * 40;
          if (!full && !inRoundRect(u, v, 10)) continue;
          const cu = 20 + (u - 20) / scale, cv = 20 + (v - 20) / scale;
          const d = Math.hypot(cu - 20, cv - 20);
          const ink = Math.abs(d - LOGO.ring.r) <= LOGO.ring.w / 2 || d <= LOGO.hub
            || LOGO.lugs.some(([lx, ly]) => Math.hypot(cu - lx, cv - ly) <= LOGO.lugR);
          const c = ink ? K : Y;
          r += c[0]; g += c[1]; b += c[2]; a += 1;
        }
      }
      const i = (y * size + x) * 4;
      const n = SS * SS;
      if (a) { buf[i] = Math.round(r / a); buf[i + 1] = Math.round(g / a); buf[i + 2] = Math.round(b / a); }
      buf[i + 3] = Math.round((a / n) * 255);
    }
  }
  return buf;
}
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xffffffff; for (const byte of buf) c = CRC[(c ^ byte) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let y = 0; y < size; y++) { raw[y * stride] = 0; rgba.copy(raw, y * stride + 1, y * size * 4, (y + 1) * size * 4); }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
function ico(images) {
  const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e[0] = size >= 256 ? 0 : size; e[1] = size >= 256 ? 0 : size;
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(data.length, 8); e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}
const iconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${logoSvgBody(site.brandColor, site.brandInk)}</svg>\n`;

// ── SEO-файлы ───────────────────────────────────────────────────────────────
function sitemap() {
  const urls = PAGES.map((p) => {
    const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${makeCtx(l, {}).abs(p.slug)}"/>`).join('\n')
      + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${makeCtx('ru', {}).abs(p.slug)}"/>`;
    return LANGS.map((l) => `  <url>\n    <loc>${makeCtx(l, {}).abs(p.slug)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${p.priority}</priority>\n${alts}\n  </url>`).join('\n');
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`;

const headers = () => `# Netlify: заголовки безопасности и кэш
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;

const manifest = () => JSON.stringify({
  name: `${site.name} — автосервис в Нарве`,
  short_name: site.name,
  description: 'Шиномонтаж, диагностика и ремонт в Нарве. Rehvitööd, diagnostika ja remont Narvas.',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#0b0c0e',
  theme_color: '#0b0c0e',
  lang: 'ru',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2);

// ── Сборка ──────────────────────────────────────────────────────────────────
async function build() {
  const t0 = Date.now();
  await rm(DIST, { recursive: true, force: true });

  // Шрифты (self-hosted Google Fonts, см. tools/fonts.mjs): копируем и версионируем по содержимому
  const fontsVer = {};
  for (const f of await readdir(path.join(SRC, 'assets/fonts'))) {
    const buf = await readFile(path.join(SRC, 'assets/fonts', f));
    await write(`assets/fonts/${f}`, buf);
    if (f.endsWith('.woff2')) fontsVer[f.replace('.woff2', '')] = hash(buf);
  }
  const fontCss = (await readFile(path.join(SRC, 'assets/css/fonts.css'), 'utf8'))
    .replace(/url\(\.\.\/fonts\/([\w-]+)\.woff2\)/g, (m, name) => `url(../fonts/${name}.woff2?v=${fontsVer[name]})`);

  const css = minifyCss(fontCss + '\n' + (await readFile(path.join(SRC, 'assets/css/styles.css'), 'utf8')));
  const js = await readFile(path.join(SRC, 'assets/js/app.js'), 'utf8');
  const ver = { css: hash(css), js: hash(js), fonts: fontsVer };
  await write('assets/css/styles.css', css);
  await write('assets/js/app.js', js);

  let count = 0;
  for (const lang of LANGS) {
    for (const page of PAGES) {
      const ctx = makeCtx(lang, ver);
      const main = page.render(ctx);
      const file = `${lang === 'et' ? 'et/' : ''}${page.slug}.html`;
      await write(file, documentHtml(ctx, page, main));
      count++;
    }
  }
  // 404 (абсолютные пути — Netlify отдаёт её на любом уровне вложенности)
  const nfCtx = makeCtx('ru', ver, { absolute: true });
  await write('404.html', documentHtml(nfCtx, notFound, notFound.render(nfCtx)));

  // Иконки
  await write('icon.svg', iconSvg());
  await write('favicon.ico', ico([16, 32, 48].map((s) => ({ size: s, data: png(s, rasterLogo(s)) }))));
  await write('icon-192.png', png(192, rasterLogo(192)));
  await write('icon-512.png', png(512, rasterLogo(512)));
  await write('icon-maskable-512.png', png(512, rasterLogo(512, { full: true, scale: 0.7 })));
  await write('apple-touch-icon.png', png(180, rasterLogo(180, { full: true, scale: 0.82 })));

  // OG-картинка (генерируется один раз: node tools/shoot.mjs og)
  const og = path.join(SRC, 'assets/img/og.png');
  try { await stat(og); await copyFile(og, out('og.png')); } catch { console.warn('! src/assets/img/og.png не найден — запустите: node tools/shoot.mjs og'); }

  await write('sitemap.xml', sitemap());
  await write('robots.txt', robots());
  await write('_headers', headers());
  await write('site.webmanifest', manifest());

  console.log(`✓ dist/ собран за ${Date.now() - t0} мс: ${count} страниц (RU+ET) + 404, css ${(css.length / 1024).toFixed(1)} КБ, js ${(js.length / 1024).toFixed(1)} КБ`);
}

build().catch((err) => { console.error(err); process.exit(1); });
