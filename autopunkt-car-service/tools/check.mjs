#!/usr/bin/env node
// Проверка dist/: внутренние ссылки и якоря + КАЖДАЯ ссылка на images.unsplash.com
// (HTTP 200 и content-type image/*).  node tools/check.mjs
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}
const exists = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

const files = await walk(ROOT);
const ids = new Map();
const pageRefs = [];
const images = new Set();
for (const f of files) {
  const html = await readFile(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  for (const m of html.matchAll(/\s(href|src)="([^"]+)"/g)) pageRefs.push({ file: f, url: decode(m[2]) });
  for (const m of html.matchAll(/\s(?:srcset|imagesrcset)="([^"]+)"/g)) {
    decode(m[1]).split(/,\s+(?=https?:)/).forEach((part) => pageRefs.push({ file: f, url: part.trim().split(/\s+/)[0] }));
  }
  for (const m of html.matchAll(/content="(https:\/\/images\.unsplash\.com[^"]+)"/g)) pageRefs.push({ file: f, url: decode(m[1]) });
}

let broken = 0;
for (const { file, url } of pageRefs) {
  if (url.startsWith('https://images.unsplash.com/')) { images.add(url); continue; }
  if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
  if (file.endsWith('404.html')) continue; // корневые пути, проверяются на Netlify
  const [p, hash] = url.split('#');
  const clean = p.split('?')[0];
  const target = clean ? path.resolve(path.dirname(file), clean) : file;
  if (clean && !(await exists(target))) { console.log(`✗ ${path.relative(ROOT, file)} → ${url} (нет файла)`); broken++; continue; }
  if (hash && target.endsWith('.html') && !(ids.get(target) || new Set()).has(hash)) {
    // хэши вкладок цен обрабатывает JS (#tires и т.п.)
    if (!/prices\.html$/.test(target)) { console.log(`✗ ${path.relative(ROOT, file)} → ${url} (нет якоря #${hash})`); broken++; }
  }
}
console.log(`Внутренние ссылки: ${pageRefs.length - images.size} проверено, ошибок: ${broken}`);

const list = [...images];
let bad = 0;
const results = [];
for (let i = 0; i < list.length; i += 12) {
  const batch = list.slice(i, i + 12);
  results.push(...(await Promise.all(batch.map(async (u) => {
    try {
      const r = await fetch(u, { method: 'GET', headers: { 'User-Agent': 'Mozilla/5.0 link-check' } });
      const type = r.headers.get('content-type') || '';
      await r.arrayBuffer();
      return { u, ok: r.status === 200 && type.startsWith('image/'), status: r.status, type };
    } catch (e) { return { u, ok: false, status: 'ERR', type: e.message }; }
  }))));
}
for (const r of results) if (!r.ok) { bad++; console.log(`✗ ${r.status} ${r.type} ${r.u}`); }
const ids2 = new Set(list.map((u) => u.match(/photo-[\w-]+/)[0]));
console.log(`Unsplash: ${list.length} URL (${ids2.size} фото), с ошибкой: ${bad}`);
process.exit(broken || bad ? 1 : 0);
