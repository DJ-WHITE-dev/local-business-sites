#!/usr/bin/env node
// Автопроверка вёрстки: каждая страница (RU+ET) на ширинах 320–1440 —
// нет горизонтального скролла/вылезающих элементов, нет ошибок в консоли.
//   node tools/qa.mjs
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './cdp.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4792;
const PAGES = ['index', 'services', 'prices', 'booking', 'tire-storage', 'contacts'];
const WIDTHS = [320, 375, 390, 414, 430, 768, 1024, 1440];

// Ищем элементы, вылезающие за правый край, если их не обрезает предок со scroll/hidden
const PROBE = `(() => {
  const vw = document.documentElement.clientWidth;
  const clipped = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o !== 'visible') return true;
    }
    return false;
  };
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if ((r.right > vw + 1 || r.left < -1) && !clipped(el)) {
      bad.push((el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : el.tagName.toLowerCase()) + ' [' + Math.round(r.left) + '→' + Math.round(r.right) + ']');
    }
  }
  return { vw, scroll: document.documentElement.scrollWidth, bad: [...new Set(bad)].slice(0, 8) };
})()`;

const server = spawn(process.execPath, [path.join(ROOT, 'tools/serve.mjs'), String(PORT)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const page = await launch({ port: 9334 });
const errors = [];
page.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
page.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error' || p.type === 'warning') errors.push(p.args.map((a) => a.value ?? a.description).join(' ')); });

let problems = 0;
try {
  for (const lang of ['', 'et/']) {
    for (const slug of PAGES) {
      const url = `http://localhost:${PORT}/${lang}${slug === 'index' ? '' : slug + '.html'}`;
      const line = [];
      for (const w of WIDTHS) {
        await page.viewport(w, 900, { scale: 1, mobile: w < 768 });
        errors.length = 0;
        await page.goto(url, { settle: 500 });
        const res = await page.eval(PROBE);
        if (res.bad.length || res.scroll > res.vw) { problems++; line.push(`\n   ✗ ${w}px: scrollWidth=${res.scroll} ${res.bad.join(', ')}`); }
        if (errors.length) { problems++; line.push(`\n   ✗ ${w}px console: ${[...new Set(errors)].join(' | ')}`); }
      }
      console.log(`${line.length ? '✗' : '✓'} /${lang}${slug}${line.join('')}`);
    }
  }
} finally {
  await page.close();
  server.kill();
}
console.log(problems ? `\nПроблем: ${problems}` : '\nВсё чисто: без горизонтального скролла и ошибок консоли на 320–1440px.');
process.exit(problems ? 1 : 0);
