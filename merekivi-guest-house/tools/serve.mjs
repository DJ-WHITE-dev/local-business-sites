#!/usr/bin/env node
// Tiny zero-dependency static server for local preview (mimics Netlify: pretty URLs, 404.html, gzip, cache headers).
// Usage: node tools/serve.mjs [dir=dist] [port=8080]
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { createGzip } from 'node:zlib';

const root = resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || process.env.PORT || 8080);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.ics': 'text/calendar'
};
const compressible = new Set(['.html', '.css', '.js', '.json', '.svg', '.xml', '.txt', '.webmanifest']);

function resolveFile(urlPath) {
  let file = normalize(join(root, urlPath));
  if (file !== root && !file.startsWith(root + sep)) return null;
  const isFile = (f) => existsSync(f) && statSync(f).isFile();
  if (isFile(file)) return file;
  if (existsSync(file) && statSync(file).isDirectory() && isFile(join(file, 'index.html'))) return join(file, 'index.html');
  if (isFile(file + '.html')) return file + '.html';
  return null;
}

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400); return res.end(); }
  let file = resolveFile(urlPath);
  let status = 200;
  if (!file) { status = 404; file = resolveFile('/404.html'); }
  if (!file) { res.writeHead(404, { 'content-type': types['.txt'] }); return res.end('Not found'); }
  const ext = extname(file).toLowerCase();
  const headers = {
    'content-type': types[ext] || 'application/octet-stream',
    'cache-control': urlPath.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
    'x-content-type-options': 'nosniff'
  };
  if (urlPath.startsWith('/assets/')) headers['access-control-allow-origin'] = '*';
  const gzip = compressible.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (gzip) { headers['content-encoding'] = 'gzip'; headers['vary'] = 'Accept-Encoding'; }
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(file);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, () => console.log(`Merekivi preview: ${root} -> http://localhost:${port}`));
