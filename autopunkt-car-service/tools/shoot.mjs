#!/usr/bin/env node
// Скриншоты через headless Chrome (CDP, честная мобильная эмуляция), без зависимостей.
//   node tools/shoot.mjs og       → src/assets/img/og.png (1200×630, картинка для соцсетей)
//   node tools/shoot.mjs screens  → screenshots/*.png (3 основных)
//   node tools/shoot.mjs all      → + дополнительные скриншоты
// Путь к браузеру можно задать переменной CHROME_PATH.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './cdp.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4791;

const nextWorkday = () => {
  const d = new Date();
  do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

async function shot(page, url, file, { width, height, scale = 1, mobile = false, settle = 2200, before } = {}) {
  await page.viewport(width, height, { scale, mobile });
  await page.goto(url, { settle });
  if (before) { await page.eval(before); await new Promise((r) => setTimeout(r, 900)); }
  const buf = await page.screenshot();
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, buf);
  console.log(`✓ ${path.relative(ROOT, file)}  (${width}×${height} @${scale}x${mobile ? ', mobile' : ''})`);
}

async function main() {
  const mode = process.argv[2] || 'screens';
  const page = await launch();
  try {
    if (mode === 'og') {
      await shot(page, pathToFileURL(path.join(ROOT, 'tools/og.html')).href, path.join(ROOT, 'src/assets/img/og.png'), { width: 1200, height: 630, settle: 2500 });
      return;
    }
    const server = spawn(process.execPath, [path.join(ROOT, 'tools/serve.mjs'), String(PORT)], { stdio: 'ignore' });
    await new Promise((r) => setTimeout(r, 700));
    const base = `http://localhost:${PORT}`;
    const dir = path.join(ROOT, 'screenshots');
    const booking = `${base}/booking.html?service=tires&brand=Toyota&model=RAV4&plate=123ABC&date=${nextWorkday()}&time=10:00&step=3`;
    const scrollTo = (id, offset) => `window.scrollTo({ top: document.getElementById('${id}').getBoundingClientRect().top + window.scrollY - ${offset}, behavior: 'instant' })`;
    const toWizard = scrollTo('wizard', 96);
    try {
      await shot(page, `${base}/`, path.join(dir, '1-home-desktop.png'), { width: 1440, height: 900 });
      await shot(page, `${base}/`, path.join(dir, '2-home-mobile.png'), { width: 390, height: 844, scale: 2, mobile: true });
      await shot(page, booking, path.join(dir, '3-booking-calendar.png'), { width: 1440, height: 1000, before: toWizard });
      if (mode === 'all') {
        await shot(page, `${base}/booking.html?service=diagnostics&brand=Kia&model=Ceed&plate=456BCD&step=3`, path.join(dir, '4-booking-mobile.png'), { width: 390, height: 844, scale: 2, mobile: true, before: scrollTo('wizard', 76) });
        await shot(page, `${base}/prices.html`, path.join(dir, '5-prices-calculator.png'), { width: 1440, height: 1000, before: scrollTo('calc-title', 110) });
        await shot(page, `${base}/et/`, path.join(dir, '6-home-et-mobile.png'), { width: 390, height: 844, scale: 2, mobile: true });
      }
    } finally {
      server.kill();
    }
  } finally {
    await page.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
