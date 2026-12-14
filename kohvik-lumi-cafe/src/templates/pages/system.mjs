// Корневая страница (выбор языка + авто-переход) и 404
import { site } from '../../site.config.mjs';
import { esc } from '../helpers.mjs';
import { FLAKE_PATH } from '../icons.mjs';

const flakeSvg = (size) =>
  `<svg width="${size}" height="${size}" viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="${FLAKE_PATH}"/></svg>`;

const BASE_CSS = `*{box-sizing:border-box}html{color-scheme:light}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#2a1d17;color:#fbf1e3;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}main{max-width:560px}h1{font:700 clamp(2rem,6vw,3rem)/1.1 Georgia,"Times New Roman",serif;margin:.4em 0 .3em}p{margin:0 0 1.4em;color:#e9dccb}a{color:#fbf1e3}.flake{color:#edb867}.langs{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;list-style:none;padding:0;margin:0}.langs a{display:inline-flex;min-height:48px;align-items:center;padding:10px 22px;border-radius:999px;background:#b4532a;color:#fff;text-decoration:none;font-weight:700}.langs a:hover{background:#97411e}.langs a:focus-visible{outline:3px solid #edb867;outline-offset:3px}.demo{margin-top:2em;font-size:14px;color:#d8c8b6}`;

export function renderRoot() {
  const targets = site.langs.map((l) => `"${l}"`).join(',');
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kohvik Lumi — Нарва · Narva</title>
<meta name="description" content="Kohvik Lumi — кафе-пекарня в центре Нарвы. Kohvik-pagarikoda Narva kesklinnas. Café &amp; bakery in central Narva.">
${site.noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${site.url}/">
${site.langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${site.url}/${l}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site.url}/">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon.ico" sizes="32x32">
<meta name="theme-color" content="#2a1d17">
<script>(function(){var L=[${targets}],l=null;try{l=localStorage.getItem('lumi-lang')}catch(e){}if(L.indexOf(l)<0){var n=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).slice(0,2).toLowerCase()});l='${site.defaultLang}';for(var i=0;i<n.length;i++){if(L.indexOf(n[i])>-1){l=n[i];break}}}location.replace(l+'/index.html'+location.hash)})();</script>
<style>${BASE_CSS}</style>
</head>
<body>
<main>
  <span class="flake">${flakeSvg(44)}</span>
  <h1>Kohvik Lumi</h1>
  <p>Кафе-пекарня в центре Нарвы · Kohvik-pagarikoda Narva kesklinnas · Café &amp; bakery in central Narva</p>
  <ul class="langs">
    <li><a href="ru/index.html" hreflang="ru" lang="ru">Русский</a></li>
    <li><a href="et/index.html" hreflang="et" lang="et">Eesti</a></li>
    <li><a href="en/index.html" hreflang="en" lang="en">English</a></li>
  </ul>
  <p class="demo">Демо-сайт · Demoveeb · Demo website</p>
</main>
</body>
</html>
`;
}

export function render404(all) {
  const block = (l) => `<section lang="${l}">
    <h1>${esc(all[l].notFound.title)}</h1>
    <p>${esc(all[l].notFound.text)}</p>
    <ul class="langs"><li><a href="/${l}/index.html">${esc(all[l].nav.home)}</a></li><li><a href="/${l}/menu.html">${esc(all[l].nav.menu)}</a></li></ul>
  </section>`;
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 — Kohvik Lumi</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#2a1d17">
<style>${BASE_CSS}section+section{margin-top:2.5em;padding-top:2em;border-top:1px solid rgba(251,241,227,.18)}h1{font-size:clamp(1.6rem,5vw,2.2rem)}</style>
</head>
<body>
<main>
  <span class="flake">${flakeSvg(44)}</span>
  ${['ru', 'et', 'en'].map(block).join('\n  ')}
</main>
</body>
</html>
`;
}
