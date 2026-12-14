// Lighthouse по всем страницам (мобильный профиль, как в PageSpeed Insights).
// Нужен интернет для первого запуска npx. Запуск: npm run serve (в другом окне), затем
//   node scripts/lighthouse.mjs [--base http://localhost:8080] [--only ru]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const BASE = arg('--base', 'http://localhost:8080').replace(/\/$/, '');
const ONLY = arg('--only', '');
const OUT = path.join(os.tmpdir(), 'lumi-lighthouse');
mkdirSync(OUT, { recursive: true });

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].filter(Boolean).find(existsSync);
const env = { ...process.env, ...(chrome ? { CHROME_PATH: chrome } : {}) };
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';

const rows = [];
for (const lang of ['ru', 'et', 'en'].filter((l) => !ONLY || l === ONLY)) {
  for (const page of ['index', 'menu', 'booking', 'catering', 'contacts']) {
    const url = `${BASE}/${lang}/${page}.html`;
    const file = path.join(OUT, `${lang}-${page}.json`);
    execFileSync(npx, ['--yes', 'lighthouse@12', url, '--quiet', '--chrome-flags=--headless=new', '--output=json', `--output-path=${file}`,
      '--only-categories=performance,accessibility,best-practices,seo'], { env, stdio: 'ignore', shell: process.platform === 'win32' });
    const r = JSON.parse(readFileSync(file, 'utf8'));
    const s = (k) => Math.round(r.categories[k].score * 100);
    const a = r.audits;
    const row = {
      page: `${lang}/${page}.html`, perf: s('performance'), a11y: s('accessibility'), bp: s('best-practices'), seo: s('seo'),
      fcp: a['first-contentful-paint'].displayValue, lcp: a['largest-contentful-paint'].displayValue,
      tbt: a['total-blocking-time'].displayValue, cls: a['cumulative-layout-shift'].displayValue,
    };
    rows.push(row);
    console.log(`${row.page.padEnd(20)} P ${row.perf}  A ${row.a11y}  BP ${row.bp}  SEO ${row.seo}   FCP ${row.fcp}  LCP ${row.lcp}  TBT ${row.tbt}  CLS ${row.cls}`);
  }
}
writeFileSync(path.join(ROOT, 'screenshots', 'lighthouse.json'), JSON.stringify({ date: new Date().toISOString(), formFactor: 'mobile', rows }, null, 2));
console.log(`\nСохранено: screenshots/lighthouse.json`);
