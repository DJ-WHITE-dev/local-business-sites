#!/usr/bin/env node
// Checks that every images.unsplash.com URL used in dist/ answers 200 with an image.
// Usage: node tools/check-images.mjs [dist]
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const urls = new Set();
for (const f of walk(root).filter((f) => /\.(html|xml|json|webmanifest)$/.test(f))) {
  const text = readFileSync(f, 'utf8').replace(/&amp;/g, '&');
  for (const m of text.matchAll(/https:\/\/images\.unsplash\.com\/[^\s"'<>),]+/g)) urls.add(m[0]);
}
const list = [...urls].sort();
const photos = new Set(list.map((u) => u.split('?')[0]));
console.log(`${list.length} unique URLs, ${photos.size} unique photos`);

let ok = 0;
const bad = [];
const queue = [...list];
async function worker() {
  while (queue.length) {
    const u = queue.shift();
    let res;
    for (let attempt = 0; attempt < 3; attempt++) {
      try { res = await fetch(u, { method: 'HEAD', headers: { accept: 'image/avif,image/webp,image/*' } }); break; } catch (e) { res = { status: 'ERR ' + e.message }; }
    }
    const type = res.headers ? res.headers.get('content-type') : '';
    if (res.status === 200 && /^image\//.test(type)) ok++;
    else bad.push(`${res.status} ${type} ${u}`);
  }
}
await Promise.all(Array.from({ length: 10 }, worker));
const report = [`Checked ${list.length} URLs (${photos.size} photos): ${ok} OK, ${bad.length} failed`, ...bad].join('\n');
console.log(report);
writeFileSync(join(root, '..', 'screenshots', 'image-check.txt'), report + '\n\nPhotos:\n' + [...photos].join('\n') + '\n');
process.exit(bad.length ? 1 : 0);
