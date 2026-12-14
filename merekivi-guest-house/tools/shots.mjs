#!/usr/bin/env node
// Dev tool (zero dependencies, Node 22+): drives headless Chrome/Edge over the DevTools protocol.
//   node tools/shots.mjs icons                 -> favicon PNGs/ICO into src/assets/root/
//   node tools/shots.mjs og [baseUrl]          -> Open Graph images (1200x630) into src/assets/og/
//   node tools/shots.mjs screens [baseUrl]     -> screenshots into screenshots/
// baseUrl defaults to http://localhost:4173 (run `node tools/serve.mjs dist 4173` first).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const [cmd = 'screens', base = 'http://localhost:4173'] = process.argv.slice(2);
const CHROME = process.env.CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium'
].find((p) => existsSync(p));
if (!CHROME) { console.error('Chrome not found — set CHROME_PATH'); process.exit(1); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PORT = 9300 + Math.floor(Math.random() * 400);
const profile = join(tmpdir(), `mk-shots-${PORT}`);
const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-color-profile=srgb', '--lang=ru', 'about:blank'], { stdio: 'ignore' });

async function connect() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* not ready */ }
    await sleep(250);
  }
  throw new Error('Chrome did not start');
}

const ws = new WebSocket(await connect());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(msg.error.message)) : res(msg.result); }
  else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const once = (method) => new Promise((r) => { const l = (m) => { if (m.method === method) { listeners.splice(listeners.indexOf(l), 1); r(m.params); } }; listeners.push(l); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await send('Page.enable');
await send('Runtime.enable');

async function viewport(width, height, scale = 1, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile, screenWidth: width, screenHeight: height });
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
}
async function open(url, settle = 1200) {
  const loaded = once('Page.loadEventFired');
  await send('Page.navigate', { url });
  await loaded;
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(settle);
}
async function prepareFullPage() {
  // scroll through the page so lazy images load, reveal animated blocks, wait for images
  await evaluate(`(async () => {
    const h = () => document.documentElement.scrollHeight;
    for (let y = 0; y < h(); y += innerHeight * 0.8) { scrollTo(0, y); await new Promise(r => setTimeout(r, 160)); }
    // render every section (they use content-visibility:auto, which skips off-screen work)
    document.querySelectorAll('.section,.cta,.site-footer,.marquee').forEach(e => { e.style.contentVisibility = 'visible'; });
    document.querySelectorAll('[data-reveal]').forEach(e => e.classList.add('is-in'));
    document.querySelectorAll('img[loading="lazy"]').forEach(i => i.loading = 'eager');
    await Promise.all([...document.images].filter(i => i.currentSrc || i.src).map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
    scrollTo(0, 0);
    return true;
  })()`);
  await sleep(900);
}
async function shot(file, { full = false, format = 'jpeg', quality = 86, clip } = {}) {
  const params = { format, captureBeyondViewport: full };
  if (format === 'jpeg') params.quality = quality;
  if (full) {
    const m = await send('Page.getLayoutMetrics');
    const size = m.cssContentSize || m.contentSize;
    params.clip = { x: 0, y: 0, width: size.width, height: Math.min(size.height, 16000), scale: 1 };
  }
  if (clip) params.clip = clip;
  const { data } = await send('Page.captureScreenshot', params);
  writeFileSync(file, Buffer.from(data, 'base64'));
  console.log('  saved', file);
}

try {
  if (cmd === 'capture') {
    // node tools/shots.mjs capture <url> <out.jpg> [width=1440] [height=900] [full]
    const [, url, file, w = '1440', h = '900', full] = process.argv.slice(2);
    await viewport(+w, +h, 1);
    await open(url, 1500);
    if (full) await prepareFullPage();
    await shot(resolve(file), { full: !!full, quality: 80 });
  }

  if (cmd === 'icons') {
    const out = resolve('src/assets/root');
    mkdirSync(out, { recursive: true });
    const svg = readFileSync(join(out, 'favicon.svg'), 'utf8');
    await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    const pngs = {};
    for (const [name, size, full] of [['favicon-32.png', 32, false], ['apple-touch-icon.png', 180, true], ['icon-192.png', 192, true], ['icon-512.png', 512, true]]) {
      const body = full ? svg.replace(/rx="\d+"/, 'rx="0"') : svg;
      await viewport(size, size, 1);
      await open('data:text/html;base64,' + Buffer.from(`<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:100vw;height:100vh}</style>${body}`).toString('base64'), 200);
      await shot(join(out, name), { format: 'png' });
      pngs[name] = readFileSync(join(out, name));
    }
    // favicon.ico with an embedded 32x32 PNG
    const png = pngs['favicon-32.png'];
    const head = Buffer.alloc(22);
    head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
    head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
    head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
    writeFileSync(join(out, 'favicon.ico'), Buffer.concat([head, png]));
    rmSync(join(out, 'favicon-32.png'));
    console.log('  saved favicon.ico');
  }

  if (cmd === 'og') {
    const out = resolve('src/assets/og');
    mkdirSync(out, { recursive: true });
    const texts = {
      ru: { t: 'Гостевой дом у моря,<br><em>где шумят сосны</em>', s: '8 номеров · сауна на дровах · 300 м до пляжа' },
      et: { t: 'Maja mere ääres,<br><em>kus kohisevad männid</em>', s: '8 tuba · puuküttega saun · rannani 300 m' },
      en: { t: 'A house by the sea,<br><em>where the pines whisper</em>', s: '8 rooms · wood-fired sauna · 300 m to the beach' }
    };
    const photo = process.env.OG_PHOTO;
    await viewport(1200, 630, 1);
    for (const [lang, x] of Object.entries(texts)) {
      const html = `<!doctype html><html><head><meta charset="utf-8"><style>
        @font-face{font-family:S;font-weight:300 400;src:url(${base}/assets/fonts/serif-${lang}.woff2)}
        @font-face{font-family:S;font-style:italic;font-weight:300 400;src:url(${base}/assets/fonts/serif-italic-${lang}.woff2)}
        @font-face{font-family:M;font-weight:400 700;src:url(${base}/assets/fonts/manrope-${lang}.woff2)}
        body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#1e3436;font-family:M}
        img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
        .s{position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,26,27,.88) 0%,rgba(14,26,27,.55) 55%,rgba(14,26,27,.15) 100%)}
        .c{position:absolute;left:72px;top:64px;bottom:64px;right:300px;display:flex;flex-direction:column;justify-content:space-between;color:#f4f0e8}
        .l{display:flex;align-items:center;gap:16px;font:400 40px/1 S}
        .l small{display:block;font:700 12px/1 M;letter-spacing:.26em;text-transform:uppercase;opacity:.75;margin-top:8px}
        h1{margin:0;font:300 70px/1.02 S;letter-spacing:-.025em}
        h1 em{color:#e0b06b}
        p{margin:0;font:600 18px/1 M;letter-spacing:.16em;text-transform:uppercase;color:#e0b06b}
      </style></head><body>${photo ? `<img src="${photo}">` : ''}<div class="s"></div><div class="c">
        <div class="l"><svg width="56" height="56" viewBox="0 0 40 40"><path d="M6.5 22.8C6.5 13.4 13.1 7 21.4 7 29.2 7 34 12.4 34 20.3 34 28.6 27.8 33.5 19.8 33.5 11.6 33.5 6.5 29.6 6.5 22.8Z" fill="none" stroke="#e0b06b" stroke-width="1.6"/><path d="M10.6 21.6c2.1 0 2.9-1.7 5-1.7s2.9 1.7 5 1.7 2.9-1.7 5-1.7 2.9 1.7 4.6 1.7" fill="none" stroke="#f4f0e8" stroke-width="1.5" stroke-linecap="round"/></svg><div>Merekivi<small>Narva-Jõesuu · Eesti</small></div></div>
        <h1>${x.t}</h1><p>${x.s}</p></div></body></html>`;
      // served from the same origin as the fonts (data: URLs can't load localhost fonts)
      const tmpDir = resolve('dist/_og');
      mkdirSync(tmpDir, { recursive: true });
      writeFileSync(join(tmpDir, `og-${lang}.html`), html.replaceAll(base + '/assets/', '/assets/'));
      await open(`${base}/_og/og-${lang}.html`, 1500);
      await shot(join(out, `og-${lang}.jpg`), { format: 'jpeg', quality: 84 });
      rmSync(tmpDir, { recursive: true, force: true });
    }
  }

  if (cmd === 'screens') {
    const out = resolve('screenshots');
    mkdirSync(out, { recursive: true });
    const jobs = [
      { name: '01-desktop-home', url: '/', w: 1440, h: 900, s: 1 },
      { name: '02-desktop-room', url: '/room-suite.html', w: 1440, h: 900, s: 1, script: 'room' },
      { name: '03-mobile-home', url: '/', w: 390, h: 844, s: 2, mobile: true },
      { name: '04-mobile-booking', url: '/booking.html?room=wave&checkin=__IN__&checkout=__OUT__', w: 390, h: 844, s: 2, mobile: true },
      { name: '05-mobile-menu', url: '/', w: 390, h: 844, s: 2, mobile: true, script: 'menu' },
      { name: 'full-desktop-home', url: '/', w: 1440, h: 900, s: 1, full: true },
      { name: 'full-mobile-home', url: '/', w: 390, h: 844, s: 1, mobile: true, full: true },
      { name: 'full-desktop-booking', url: '/booking.html?room=suite&checkin=__IN__&checkout=__OUT__&offer=romantic', w: 1440, h: 900, s: 1, full: true }
    ];
    const d = new Date(Date.now() + 9 * 864e5);
    // next Friday at least a week ahead, for 2 nights
    while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
    const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    const ci = iso(d); const co = iso(new Date(d.getTime() + 2 * 864e5));
    for (const j of jobs) {
      await viewport(j.w, j.h, j.s, !!j.mobile);
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: j.full ? 'reduce' : 'no-preference' }] });
      await open(base + j.url.replace('__IN__', ci).replace('__OUT__', co), 2200);
      if (j.script === 'room') {
        await evaluate(`(async () => { document.querySelectorAll('[data-reveal]').forEach(e => e.classList.add('is-in')); const a = document.querySelector('#availability'); scrollTo(0, a.offsetTop - 70); await new Promise(r => setTimeout(r, 900));
          const free = [...document.querySelectorAll('.cal__day:not([disabled]):not(.is-busy)')]; const pick = free.find((b, i) => free[i+1] && free[i+2] && free[i+3] && free[i+3].dataset.date === new Date(Date.parse(b.dataset.date) + 3*864e5).toISOString().slice(0,10));
          if (pick) { pick.click(); const end = document.querySelector('[data-date="' + new Date(Date.parse(pick.dataset.date) + 3*864e5).toISOString().slice(0,10) + '"]'); end && end.click(); }
          await new Promise(r => setTimeout(r, 600)); return true; })()`);
      }
      if (j.script === 'menu') { await evaluate(`document.querySelector('[data-burger]').click(); true`); await sleep(1100); }
      if (j.full) await prepareFullPage();
      await shot(join(out, `${j.name}.jpg`), { full: !!j.full, quality: j.full ? 78 : 88 });
    }
  }
} finally {
  try { await send('Browser.close'); } catch { /* ignore */ }
  ws.close();
  proc.kill();
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
