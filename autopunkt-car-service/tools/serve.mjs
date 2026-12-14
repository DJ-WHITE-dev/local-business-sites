#!/usr/bin/env node
// Локальный сервер для dist/ без зависимостей:  node tools/serve.mjs [порт]
// Поддерживает gzip, /et/ → /et/index.html, /page → /page.html и 404.html — как Netlify.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.ico': 'image/x-icon', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg',
};
const COMPRESS = new Set(['.html', '.css', '.js', '.json', '.svg', '.xml', '.txt', '.webmanifest']);

async function resolve(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  let file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) return null;
  try { if ((await stat(file)).isFile()) return file; } catch { /* next */ }
  try { if ((await stat(file + '.html')).isFile()) return file + '.html'; } catch { /* next */ }
  try { if ((await stat(path.join(file, 'index.html'))).isFile()) return path.join(file, 'index.html'); } catch { /* next */ }
  return null;
}

http.createServer(async (req, res) => {
  let file = await resolve(req.url);
  let status = 200;
  if (!file) { file = path.join(ROOT, '404.html'); status = 404; }
  try {
    let body = await readFile(file);
    const ext = path.extname(file);
    const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' };
    headers['Cache-Control'] = req.url.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache';
    if (COMPRESS.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      body = gzipSync(body);
      headers['Content-Encoding'] = 'gzip';
      headers.Vary = 'Accept-Encoding';
    }
    res.writeHead(status, headers);
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(500); res.end('Server error');
  }
}).listen(PORT, () => console.log(`AutoPunkt: http://localhost:${PORT}/  (ET: http://localhost:${PORT}/et/)`));
