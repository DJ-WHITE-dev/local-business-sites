// QA через Chrome DevTools Protocol (без зависимостей, нужен установленный Chrome/Edge и Node 22+).
//   node scripts/qa.mjs check  [--base http://localhost:8080]   — горизонтальный скролл, ошибки консоли, ссылки
//   node scripts/qa.mjs shots  [--base http://localhost:8080]   — скриншоты в ./screenshots
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, writeFile, readFile, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : def; };
const MODE = process.argv[2] || 'check';
const BASE = (arg('--base', process.env.BASE_URL || 'http://localhost:8080')).replace(/\/$/, '');
const PORT = 9300 + Math.floor(Math.random() * 400);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);
const CHROME = CANDIDATES.find((p) => existsSync(p));
if (!CHROME) { console.error('Chrome/Edge не найден. Укажите CHROME_PATH.'); process.exit(1); }

// ── минимальный CDP-клиент ──
class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); this.handlers = []; }
  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    const c = new CDP(ws);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && c.pending.has(msg.id)) {
        const { res, rej } = c.pending.get(msg.id); c.pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) c.handlers.forEach((h) => h(msg));
    };
    return c;
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((res, rej) => this.pending.set(id, { res, rej }));
  }
  on(fn) { this.handlers.push(fn); }
  once(method, timeout = 30000) {
    return new Promise((res) => {
      const t = setTimeout(() => res(null), timeout);
      const h = (m) => { if (m.method === method) { clearTimeout(t); this.handlers = this.handlers.filter((x) => x !== h); res(m.params); } };
      this.on(h);
    });
  }
  async eval(expr) {
    const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
}

async function launch() {
  const profile = path.join(os.tmpdir(), `lumi-qa-${process.pid}`);
  const proc = spawn(CHROME, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-color-profile=srgb',
    '--lang=ru-RU', 'about:blank',
  ], { stdio: 'ignore' });
  let info;
  for (let i = 0; i < 60 && !info; i++) {
    await sleep(250);
    try { info = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); } catch { /* ещё стартует */ }
  }
  const page = info.find((t) => t.type === 'page');
  const cdp = await CDP.connect(page.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');
  return { cdp, close: async () => { proc.kill(); await sleep(400); await rm(profile, { recursive: true, force: true }).catch(() => {}); } };
}

async function setViewport(cdp, w, h, mobile, dpr) {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr || (mobile ? 2 : 1), mobile: !!mobile });
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: !!mobile });
}

async function open(cdp, url) {
  const loaded = cdp.once('Page.loadEventFired', 30000);
  await cdp.send('Page.navigate', { url });
  await loaded;
  await cdp.eval('document.fonts ? document.fonts.ready.then(() => true) : true');
  await sleep(500);
}

/** Прокручиваем страницу, чтобы сработали lazy-load и анимации появления */
async function scrollThrough(cdp) {
  await cdp.eval(`(async () => {
    const step = innerHeight * 0.7;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 120)); }
    scrollTo({ top: 0, behavior: 'instant' }); await new Promise(r => setTimeout(r, 500));
    await Promise.all([...document.images].filter(i => !i.complete && i.offsetParent !== null).map(i => new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
    return true;
  })()`);
}

const PAGES = ['index', 'menu', 'booking', 'catering', 'contacts'];
const LANGS = ['ru', 'et', 'en'];

// Элементы, выходящие за ширину экрана и НЕ обрезанные родителем
const OVERFLOW_JS = `(() => {
  const W = document.documentElement.clientWidth, out = [];
  // элемент обрезан, если какой-то предок с overflow ≠ visible целиком помещается в экран
  const clipped = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const cs = getComputedStyle(p); if (cs.overflowX !== 'visible') { const r = p.getBoundingClientRect(); if (r.right <= W + 1 && r.left >= -1) return true; } } return false; };
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.position === 'fixed' || el.closest('dialog,[hidden]')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || (r.right <= W + 1 && r.left >= -1)) continue;
    if (clipped(el)) continue;
    out.push((el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : el.tagName) + ' [' + Math.round(r.left) + '…' + Math.round(r.right) + ']');
  }
  return { W, scrollW: document.documentElement.scrollWidth, bodyScrollW: document.body.scrollWidth, out: out.slice(0, 8) };
})()`;

async function check() {
  const { cdp, close } = await launch();
  const errors = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(`exception: ${m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text}`);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(`console.error: ${m.params.args.map((a) => a.value || a.description).join(' ')}`);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`log: ${m.params.entry.text} ${m.params.entry.url || ''}`);
  });
  const widths = [320, 360, 390, 414, 768, 1024, 1280, 1440];
  let problems = 0;
  for (const lang of LANGS) {
    for (const p of PAGES) {
      const url = `${BASE}/${lang}/${p}.html`;
      for (const w of widths) {
        await setViewport(cdp, w, w < 768 ? 800 : 900, w < 768);
        errors.length = 0;
        await open(cdp, url);
        const r = await cdp.eval(OVERFLOW_JS);
        const hScroll = r.scrollW > r.W + 1 || r.bodyScrollW > r.W + 1;
        if (hScroll || r.out.length || errors.length) {
          problems++;
          console.log(`✖ ${lang}/${p} @${w}px  scrollW=${r.scrollW}/${r.W}  ${r.out.join(', ')}  ${errors.join(' | ')}`);
        }
      }
      process.stdout.write(`✔ ${lang}/${p}.html — ${widths.length} ширин\n`);
    }
  }
  // Внутренние ссылки и якоря
  const dist = path.join(ROOT, 'dist');
  let broken = 0;
  for (const lang of LANGS) {
    for (const f of await readdir(path.join(dist, lang))) {
      const html = await readFile(path.join(dist, lang, f), 'utf8');
      const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
      for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
        if (/^(https?:|mailto:|tel:|#$|data:)/.test(href)) continue;
        const [file, hash] = href.split('#');
        if (!file) { if (hash && !ids.has(hash)) { broken++; console.log(`✖ ${lang}/${f}: якорь #${hash} не найден`); } continue; }
        const target = path.resolve(path.join(dist, lang), file.split('?')[0]);
        if (!existsSync(target)) { broken++; console.log(`✖ ${lang}/${f}: ${href} → нет файла`); continue; }
        if (hash && target.endsWith('.html')) {
          const t = await readFile(target, 'utf8');
          if (!t.includes(`id="${hash}"`)) { broken++; console.log(`✖ ${lang}/${f}: ${href} → нет якоря`); }
        }
      }
    }
  }
  console.log(broken ? `✖ битых ссылок: ${broken}` : '✔ внутренние ссылки и якоря в порядке');
  console.log(problems ? `✖ проблем с вёрсткой/консолью: ${problems}` : '✔ нет горизонтального скролла и ошибок консоли (15 страниц × 8 ширин)');
  await close();
  process.exit(problems || broken ? 1 : 0);
}

async function shots() {
  const outDir = path.join(ROOT, 'screenshots');
  await mkdir(outDir, { recursive: true });
  const { cdp, close } = await launch();
  const save = async (name, { full = false, w, h, mobile }) => {
    let clip;
    if (full) {
      const height = await cdp.eval('Math.ceil(document.documentElement.scrollHeight)');
      // Chrome не рисует текстуры выше ~16k px → для длинных мобильных страниц снимаем в DPR 1
      const dpr = mobile && height * 2 > 16000 ? 1 : undefined;
      await setViewport(cdp, w, height, mobile, dpr);
      await sleep(600);
      const h2 = await cdp.eval('Math.ceil(document.documentElement.scrollHeight)');
      if (h2 !== height) { await setViewport(cdp, w, h2, mobile, dpr); await sleep(400); }
      clip = { x: 0, y: 0, width: w, height: h2, scale: 1 };
    }
    const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 84, ...(clip ? { clip, captureBeyondViewport: true } : {}) });
    await writeFile(path.join(outDir, name), Buffer.from(r.data, 'base64'));
    console.log('📸', name);
    if (full) await setViewport(cdp, w, h, mobile);
  };
  const shoot = async (name, url, { w = 1440, h = 900, mobile = false, full = false, before } = {}) => {
    await setViewport(cdp, w, h, mobile);
    await open(cdp, url);
    await scrollThrough(cdp);
    if (before) { await cdp.eval(before); await sleep(900); }
    await save(name, { full, w, h, mobile });
  };

  const bookingFlow = `(async () => {
    document.querySelector('[data-quick="1"]').click();
    await new Promise(r => setTimeout(r, 200));
    document.querySelector('.slot:not(:disabled)').click();
    const set = (s, v) => { const el = document.querySelector(s); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    set('#b-name', 'Мария'); set('#b-phone', '+372 5123 4567');
    document.querySelector('[data-step="1"]').click();
    document.querySelector('input[value="window"]').click();
    document.querySelector('#b-consent').click();
    return true; })()`;

  await shoot('01-home-desktop.jpg', `${BASE}/ru/index.html`, { full: true });
  await shoot('02-home-mobile-first-screen.jpg', `${BASE}/ru/index.html`, { w: 390, h: 844, mobile: true });
  await shoot('03-home-mobile-full.jpg', `${BASE}/ru/index.html`, { w: 390, h: 844, mobile: true, full: true });
  await shoot('04-menu-desktop.jpg', `${BASE}/ru/menu.html`, { full: false });
  await shoot('05-menu-filter-vegan-mobile.jpg', `${BASE}/ru/menu.html`, { w: 390, h: 844, mobile: true, before: `document.querySelector('[data-filter][value="vegan"]').click(); true` });
  await shoot('06-booking-form-desktop.jpg', `${BASE}/ru/booking.html`, { full: true, before: bookingFlow });
  await shoot('07-booking-confirmation-mobile.jpg', `${BASE}/ru/booking.html`, { w: 390, h: 844, mobile: true, before: `${bookingFlow}.then(() => { document.querySelector('[data-booking-form] [type=submit]').click(); return true; })` });
  await shoot('08-catering-desktop.jpg', `${BASE}/ru/catering.html`, { full: true });
  await shoot('09-contacts-desktop.jpg', `${BASE}/ru/contacts.html`, { full: true });
  await shoot('10-home-et-desktop.jpg', `${BASE}/et/index.html`, { h: 900 });
  await shoot('11-menu-en-mobile.jpg', `${BASE}/en/menu.html`, { w: 390, h: 844, mobile: true });
  await shoot('12-lunch-tabs-desktop.jpg', `${BASE}/ru/index.html#lunch`, { before: `document.getElementById('lunch').scrollIntoView(); scrollBy(0, -90); true` });
  await close();
}

async function evalMode() {
  // node scripts/qa.mjs eval --url /ru/index.html --js "document.title" [--w 1440 --h 900 --wait 3000]
  const { cdp, close } = await launch();
  await setViewport(cdp, Number(arg('--w', 1440)), Number(arg('--h', 900)), Number(arg('--w', 1440)) < 768);
  if (arg('--cpu')) await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(arg('--cpu')) });
  await open(cdp, BASE + arg('--url', '/ru/index.html'));
  await sleep(Number(arg('--wait', 1500)));
  console.log(JSON.stringify(await cdp.eval(arg('--js', 'document.title')), null, 1));
  await close();
}

if (MODE === 'shots') await shots(); else if (MODE === 'eval') await evalMode(); else await check();
