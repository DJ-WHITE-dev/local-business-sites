#!/usr/bin/env node
// Zero-dependency static site generator for the Merekivi demo.
// node build.mjs  ->  dist/ (ready for Netlify Drop or any static hosting)
import { mkdirSync, rmSync, readFileSync, writeFileSync, readdirSync, statSync, existsSync, copyFileSync } from 'node:fs';
import { join, dirname, extname, basename, relative } from 'node:path';
import { createHash } from 'node:crypto';
import cfg from './src/config.mjs';
import ru from './src/i18n/ru.mjs';
import et from './src/i18n/et.mjs';
import en from './src/i18n/en.mjs';
import { layout } from './src/templates/layout.mjs';
import { home } from './src/templates/home.mjs';
import { roomsPage, roomPage } from './src/templates/rooms.mjs';
import { bookingPage } from './src/templates/booking.mjs';
import { offersPage } from './src/templates/offers.mjs';
import { aboutPage, notFoundPage } from './src/templates/about.mjs';
import { picture, plural, money, imgUrl } from './src/lib.mjs';

const DICT = { ru, et, en };
const SRC = 'src/assets';
const DIST = 'dist';
const t0 = Date.now();

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

/* ---------- 1. assets (content-hashed css/js, copied fonts/img/og) ---------- */
const manifest = {};
const cssText = {}; // minified CSS, inlined into every page (saves a render-blocking request)
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
function minifyCss(css) {
  // Conservative: comments and whitespace only (spaces around + and - in calc() are preserved).
  return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/([^\s]):\s+/g, '$1:').replace(/;}/g, '}').trim();
}
function minifyJs(js) {
  return js.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
}
function walk(dir) {
  return readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
}
for (const file of walk(SRC)) {
  const rel = relative(SRC, file).replace(/\\/g, '/');
  const ext = extname(file);
  if (ext === '.css' || ext === '.js') {
    let text = readFileSync(file, 'utf8');
    text = ext === '.css' ? minifyCss(text) : minifyJs(text);
    const name = `${rel.slice(0, -ext.length)}.${hash(text)}${ext}`;
    if (ext === '.js') {
      mkdirSync(dirname(join(DIST, 'assets', name)), { recursive: true });
      writeFileSync(join(DIST, 'assets', name), text);
    }
    manifest[rel] = name;
    if (ext === '.css') cssText[rel] = text;
  } else if (rel.startsWith('root/')) {
    // files that must live at the site root (favicons, manifest icons)
    copyFileSync(file, join(DIST, rel.slice(5)));
  } else {
    mkdirSync(dirname(join(DIST, 'assets', rel)), { recursive: true });
    copyFileSync(file, join(DIST, 'assets', rel));
    manifest[rel] = rel;
  }
}

/* ---------- 2. pages ---------- */
// The only inline script: marks JS as available and applies the remembered language choice.
const INLINE = "(function(d){var h=d.documentElement;h.className='js';try{var s=localStorage.getItem('mk-lang'),u=s&&s!==h.lang&&h.getAttribute('data-alt-'+s);if(u)location.replace(u+location.search+location.hash)}catch(e){}})(document)";

const PAGES = [
  { key: 'home', path: 'index.html', render: home },
  { key: 'rooms', path: 'rooms.html', render: roomsPage },
  ...cfg.rooms.map((room) => ({ key: 'room', path: room.page, room, render: (ctx) => roomPage(ctx, room) })),
  { key: 'booking', path: 'booking.html', render: bookingPage },
  { key: 'offers', path: 'offers.html', render: offersPage },
  { key: 'about', path: 'about.html', render: aboutPage },
  { key: 'notfound', path: '404.html', render: notFoundPage, rootAbsolute: true }
];

const fontFaces = (lang, up) => [
  ['Source Serif 4', 'normal', '300 400', 'serif'],
  ['Source Serif 4', 'italic', '300 400', 'serif-italic'],
  ['Manrope', 'normal', '400 700', 'manrope']
].map(([family, style, weight, file]) => `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url(${up}assets/fonts/${file}-${lang}.woff2) format('woff2')}`).join('');

const langPrefix = (l) => (l === cfg.defaultLang ? '' : `${l}/`);
const ogPath = (l) => `og/og-${l}.jpg`;

function makeCtx(lang, pageDef) {
  const t = DICT[lang];
  const depth = langPrefix(lang) ? 1 : 0;
  const up = pageDef.rootAbsolute ? '/' : '../'.repeat(depth);
  const ctx = {
    cfg, t, lang,
    root: up,
    page: { key: pageDef.key, path: pageDef.path, room: pageDef.room },
    inlineScript: INLINE,
    css: fontFaces(lang, up) + cssText['css/main.css'],
    url(path, l = lang) {
      const [p, hashPart] = path.split('#');
      const target = `${langPrefix(l)}${p}`;
      return `${up}${target}${hashPart ? '#' + hashPart : ''}`;
    },
    abs(path, l = lang) {
      const p = path === 'index.html' ? '' : path;
      return `${cfg.siteUrl}/${langPrefix(l)}${p}`;
    },
    asset(p, absolute = false) {
      const name = manifest[p];
      if (!name) throw new Error(`Missing asset: ${p}`);
      return absolute ? `${cfg.siteUrl}/assets/${name}` : `${up}assets/${name}`;
    },
    ogFromSlot: (slot) => imgUrl(slot, 1200, 630, { fm: 'jpg', q: 80 }),
    picture: (...a) => picture(...a),
    plural: (n, forms) => plural(lang, n, forms),
    money: (n) => money(lang, n)
  };
  return ctx;
}

const written = [];
for (const lang of cfg.langs) {
  for (const def of PAGES) {
    const ctx = makeCtx(lang, def);
    const { body, page } = def.render(ctx);
    const meta = def.key === 'room' ? ctx.t.meta.room(def.room, ctx) : ctx.t.meta[def.key];
    Object.assign(ctx.page, page, { title: meta.title, description: meta.description });
    if (!ctx.page.ogImage) ctx.page.ogImage = manifest[ogPath(lang)] ? ctx.asset(ogPath(lang), true) : ctx.ogFromSlot('hero_sea');
    const html = layout(ctx, body);
    const out = join(DIST, langPrefix(lang), def.path);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    written.push({ lang, def, out });
  }
}

/* ---------- 3. SEO & hosting files ---------- */
const indexable = PAGES.filter((p) => p.key !== 'notfound');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${cfg.langs.flatMap((l) => indexable.map((p) => {
  const loc = `${cfg.siteUrl}/${langPrefix(l)}${p.path === 'index.html' ? '' : p.path}`;
  const alts = cfg.langs.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${cfg.siteUrl}/${langPrefix(a)}${p.path === 'index.html' ? '' : p.path}"/>`).join('\n');
  return `  <url>\n    <loc>${loc}</loc>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${cfg.siteUrl}/${p.path === 'index.html' ? '' : p.path}"/>\n    <lastmod>${cfg.lastmod}</lastmod>\n  </url>`;
})).join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);

const inlineHash = createHash('sha256').update(INLINE).digest('base64');
writeFileSync(join(DIST, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${inlineHash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://images.unsplash.com; font-src 'self'; connect-src 'self'; manifest-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`);
writeFileSync(join(DIST, '_redirects'), cfg.langs.filter((l) => l !== cfg.defaultLang).map((l) => `/${l}/*  /${l}/404.html  404`).join('\n') + '\n');
writeFileSync(join(DIST, 'site.webmanifest'), JSON.stringify({
  name: 'Merekivi — Narva-Jõesuu', short_name: 'Merekivi', start_url: '/', display: 'standalone',
  background_color: '#f4f0e8', theme_color: '#1e3436',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
}, null, 2));

console.log(`Built ${written.length} pages in ${Date.now() - t0} ms -> ${DIST}/`);
for (const k of Object.keys(manifest).filter((k) => /\.(css|js)$/.test(k))) console.log(`  ${k} -> ${manifest[k]}`);
