// Проверка всех фото: собирает каждый URL images.unsplash.com из dist/ (src, srcset, preload, JSON-LD, og:image)
// и делает HEAD-запрос. Успех = HTTP 200 и Content-Type image/*.
// Запуск: npm run check:images   (после npm run build)
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (s) => s.replace(/&amp;/g, '&');
const urls = new Set();
for (const file of await walk(DIST)) {
  const html = decode(await readFile(file, 'utf8'));
  for (const m of html.matchAll(/https:\/\/images\.unsplash\.com\/[^\s"'<>,)\\]+/g)) urls.add(m[0]);
}
const list = [...urls].sort();
const ids = new Set(list.map((u) => u.match(/photo-[\w-]+/)[0]));
console.log(`Найдено URL: ${list.length} (уникальных фото: ${ids.size}). Проверяю…`);

let ok = 0;
const bad = [];
const queue = [...list];
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    let res;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        res = await fetch(url, { method: 'HEAD', headers: { Accept: 'image/avif,image/webp,image/*,*/*;q=0.8' } });
        if (res.status < 500) break;
      } catch (e) { res = { status: 0, headers: new Headers(), error: e.message }; }
    }
    const type = res.headers.get('content-type') || '';
    if (res.status === 200 && type.startsWith('image/')) ok++;
    else bad.push(`${res.status} ${type || res.error || ''} ${url}`);
  }
}
await Promise.all(Array.from({ length: 12 }, worker));

if (bad.length) {
  console.log(`\n✖ Ошибки (${bad.length}):\n` + bad.join('\n'));
  process.exit(1);
}
console.log(`✔ Все ${ok} URL отвечают 200 и отдают изображение (${ids.size} фото).`);
