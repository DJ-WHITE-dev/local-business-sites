/* Kohvik Lumi — интерактив сайта (без зависимостей) */
(function () {
  'use strict';

  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var dataEl = $('#lumi-data');
  var D = dataEl ? JSON.parse(dataEl.textContent) : {};
  var T = D.t || {};
  var lang = D.lang || doc.lang || 'ru';
  var LOCALE = { ru: 'ru-RU', et: 'et-EE', en: 'en-GB' }[lang] || 'ru-RU';
  var TZ = D.tz || 'Europe/Tallinn';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Утилиты ───────────────────────────────────────────────
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function toMin(hhmm) { var p = hhmm.split(':'); return +p[0] * 60 + +p[1]; }
  function hhmm(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }
  function fmtTime(t) { var p = t.split(':'); return +p[0] + (lang === 'et' ? '.' : ':') + p[1]; }
  function isoOf(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
  function civil(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function addDays(iso, n) { var d = civil(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dowOf(iso) { return (civil(iso).getUTCDay() + 6) % 7; }
  var plurals = window.Intl && Intl.PluralRules ? new Intl.PluralRules(LOCALE) : null;
  function plural(forms, n) { var k = plurals ? plurals.select(n) : 'other'; return fill(forms[k] || forms.other, { n: n }); }
  /** «в четверг, 19 ноября» / «neljapäeval, 19. novembril» / «on Thursday, 19 November» */
  function whenText(iso) {
    var p = iso.split('-');
    return T.days.on[dowOf(iso)] + ', ' + (+p[2]) + (lang === 'et' ? '.' : '') + ' ' + T.days.months[+p[1] - 1];
  }
  function fmtDate(iso, opts) {
    var o = Object.assign({ timeZone: 'UTC' }, opts || { weekday: 'long', day: 'numeric', month: 'long' });
    var s = new Intl.DateTimeFormat(LOCALE, o).format(civil(iso));
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /** Текущие дата и время в Таллине (независимо от часового пояса посетителя) */
  function tallinnNow() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short'
    }).formatToParts(new Date());
    var g = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; };
    var dow = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 }[g('weekday')];
    var y = +g('year'), m = +g('month'), d = +g('day');
    return { y: y, m: m, d: d, dow: dow, iso: isoOf(y, m, d), min: (+g('hour') % 24) * 60 + +g('minute') };
  }

  /** Часы работы на дату (с учётом праздничного графика) */
  function hoursFor(iso) {
    var sp = (D.special || []).filter(function (s) { return s.date === iso; })[0];
    if (sp) return sp.closed ? null : { open: sp.open, close: sp.close };
    var dow = dowOf(iso);
    var h = (D.hours || []).filter(function (x) { return x.days.indexOf(dow) > -1; })[0];
    return h ? { open: h.open, close: h.close } : null;
  }

  // ── Статус «Сейчас открыто / закрыто» ─────────────────────
  function computeStatus() {
    var S = T.status, now = tallinnNow(), h = hoursFor(now.iso);
    if (h && now.min >= toMin(h.open) && now.min < toMin(h.close)) {
      var left = toMin(h.close) - now.min;
      return { open: true, title: S.open, tail: left <= 60 ? fill(S.closingSoon, { min: left }) : fill(S.until, { time: fmtTime(h.close) }) };
    }
    if (h && now.min < toMin(h.open)) return { open: false, title: S.closed, tail: fill(S.opensToday, { time: fmtTime(h.open) }) };
    for (var i = 1; i <= 14; i++) {
      var iso = addDays(now.iso, i), nh = hoursFor(iso);
      if (nh) {
        return {
          open: false, title: S.closed,
          tail: i === 1 ? fill(S.opensTomorrow, { time: fmtTime(nh.open) }) : fill(S.opensOn, { day: T.days.on[dowOf(iso)], time: fmtTime(nh.open) })
        };
      }
    }
    return { open: false, title: S.closed, tail: '' };
  }

  function renderStatus() {
    if (!T.status) return;
    var st = computeStatus(), now = tallinnNow();
    $$('[data-open-status]').forEach(function (el) {
      el.classList.toggle('is-open', st.open);
      el.classList.toggle('is-closed', !st.open);
      var box = $('.status__text', el);
      if (!box) return;
      var strong = document.createElement('strong');
      strong.textContent = st.title;
      box.replaceChildren(strong, document.createTextNode(st.tail ? ' · ' + st.tail : ''));
    });
    $$('[data-hours-day]').forEach(function (tr) { tr.classList.toggle('is-today', +tr.getAttribute('data-hours-day') === now.dow); });
    // Праздничный график: показываем ближайшие 60 дней
    var limit = addDays(now.iso, 60);
    $$('[data-holidays]').forEach(function (box) {
      var any = false;
      $$('li[data-date]', box).forEach(function (li) {
        var d = li.getAttribute('data-date'), show = d >= now.iso && d <= limit;
        li.hidden = !show; any = any || show;
      });
      box.hidden = !any;
    });
    doc.setAttribute('data-dow', now.dow);
  }

  // ── Шапка: тень при прокрутке, мобильное меню ─────────────
  function initHeader() {
    var header = $('[data-header]');
    if (header && 'IntersectionObserver' in window) {
      // Тень шапки по «датчику» вверху страницы — без чтения scrollY (не форсирует layout)
      var sentinel = document.createElement('div');
      sentinel.setAttribute('aria-hidden', 'true');
      sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none';
      document.body.prepend(sentinel);
      new IntersectionObserver(function (en) { header.classList.toggle('is-scrolled', !en[0].isIntersecting); }).observe(sentinel);
    }

    var btn = $('[data-nav-toggle]'), panel = $('[data-nav-panel]');
    if (!btn || !panel) return;
    var label = $('[data-nav-toggle-label]', btn);
    var body = document.body;
    var set = function (open, restoreFocus) {
      body.classList.toggle('nav-open', open);
      body.classList.toggle('nav-locked', open);
      btn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? btn.getAttribute('data-label-close') : btn.getAttribute('data-label-open');
      if (open) { var first = $('a', panel); if (first) setTimeout(function () { first.focus(); }, 50); }
      else if (restoreFocus) btn.focus();
    };
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (!body.classList.contains('nav-open')) return;
      if (e.key === 'Escape') { set(false, true); return; }
      if (e.key === 'Tab') {
        var f = [btn].concat($$('a, button', panel).filter(function (x) { return x.offsetParent !== null; }));
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(min-width: 1024px)');
      var reset = function () { if (mq.matches) set(false); };
      if (mq.addEventListener) mq.addEventListener('change', reset); else if (mq.addListener) mq.addListener(reset);
    }
  }

  // ── Запоминаем выбранный язык ─────────────────────────────
  function initLang() {
    try { localStorage.setItem('lumi-lang', lang); } catch (e) { /* приватный режим */ }
    $$('[data-lang-link]').forEach(function (a) {
      a.addEventListener('click', function () {
        try { localStorage.setItem('lumi-lang', a.getAttribute('data-lang-link')); } catch (e) { /* noop */ }
        if (location.hash) a.href = a.href.split('#')[0] + location.hash;
      });
    });
  }

  // ── Вкладки (ARIA tabs) ───────────────────────────────────
  function initTabs(list, onChange) {
    var tabs = $$('[role="tab"]', list);
    function select(tab, focus, silent) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        t.classList.toggle('is-active', on);
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.classList.toggle('is-active', on);
      });
      if (focus) tab.focus();
      if (onChange && !silent) onChange(tab);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
    return { select: select, tabs: tabs };
  }

  // ── Главная: «Сегодня в меню» и бизнес-ланч ──────────────
  function initToday() {
    var now = tallinnNow();
    $$('[data-today-date]').forEach(function (el) { el.textContent = fmtDate(now.iso); });

    var week = $('[data-tabs="lunch"]');
    if (!week) return;
    var api = initTabs($('[role="tablist"]', week));
    var weekend = now.dow > 4;
    var monday = addDays(now.iso, weekend ? 7 - now.dow : -now.dow);
    api.tabs.forEach(function (tab, i) {
      var iso = addDays(monday, i), p = iso.split('-');
      var dateEl = $('[data-lunch-date]', tab);
      if (dateEl) dateEl.textContent = +p[2] + '.' + p[1];
      if (!weekend && i === now.dow) {
        tab.classList.add('is-today');
        var tag = $('[data-today-tag]', document.getElementById(tab.getAttribute('aria-controls')));
        if (tag) tag.hidden = false;
      }
    });
    if (!weekend) api.select(api.tabs[now.dow], false, true);
    var we = $('[data-lunch-weekend]');
    if (we) we.hidden = !weekend;
  }

  // ── Меню: вкладки + фильтр по значкам ─────────────────────
  function initMenu() {
    var root = $('[data-menu]');
    if (!root) return;
    var panels = $$('[data-panel]', root);
    var bar = $('[data-menu-bar]', root);
    var api = initTabs($('[data-tabs="menu"]', root), function (tab) {
      if (history.replaceState) history.replaceState(null, '', '#' + tab.getAttribute('data-tab'));
      var panel = document.getElementById(tab.getAttribute('aria-controls'));
      var barBottom = bar ? bar.getBoundingClientRect().bottom : 0;
      if (panel && panel.getBoundingClientRect().top < barBottom) panel.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    var pick = function (id) { var t = api.tabs.filter(function (x) { return x.getAttribute('data-tab') === id; })[0]; if (t) api.select(t, false, true); return t; };
    var fromHash = location.hash.slice(1);
    if (fromHash) {
      var dish = document.getElementById(fromHash);
      var panelId = dish && dish.closest('[data-panel]') ? dish.closest('[data-panel]').getAttribute('data-panel') : fromHash;
      if (pick(panelId) && dish) setTimeout(function () { dish.scrollIntoView({ block: 'center' }); }, 60);
    }

    var boxes = $$('[data-filter]', root);
    var reset = $('[data-filter-reset]', root);
    var countEl = $('[data-menu-count]', root);
    function apply() {
      var active = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
      var per = {}, total = 0;
      panels.forEach(function (p) {
        var n = 0;
        $$('.dish', p).forEach(function (li) {
          var tags = (li.getAttribute('data-badges') || '').split(' ');
          var ok = active.every(function (a) { return tags.indexOf(a) > -1; });
          li.classList.toggle('is-hidden', !ok);
          if (ok) n++;
        });
        per[p.getAttribute('data-panel')] = n; total += n;
      });
      api.tabs.forEach(function (t) {
        var id = t.getAttribute('data-tab');
        var c = $('[data-count]', t); if (c) c.textContent = per[id];
        t.classList.toggle('is-empty', per[id] === 0);
      });
      panels.forEach(function (p) {
        var id = p.getAttribute('data-panel'), empty = $('[data-empty]', p);
        if (!empty) return;
        empty.hidden = per[id] > 0;
        if (per[id] > 0) return;
        var links = $('[data-empty-links]', empty);
        links.replaceChildren();
        Object.keys(per).forEach(function (k) {
          if (k === id || !per[k]) return;
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'btn btn--ghost';
          b.textContent = T.catNames[k] + ' · ' + per[k];
          b.addEventListener('click', function () { var t = pick(k); if (t) { t.focus(); t.click(); } });
          links.append(b);
        });
      });
      if (reset) reset.hidden = active.length === 0;
      if (countEl) countEl.textContent = active.length ? fill(T.menu.count, { n: total }) : '';
    }
    boxes.forEach(function (b) { b.addEventListener('change', apply); });
    if (reset) reset.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); apply(); if (boxes[0]) boxes[0].focus(); });
    apply();
  }

  // ── Галерея: лайтбокс на <dialog> ─────────────────────────
  function initGallery() {
    var dlg = $('[data-lightbox-dialog]');
    var links = $$('[data-lightbox]');
    if (!dlg || !links.length || typeof dlg.showModal !== 'function') return;
    var frame = $('[data-lb-frame]', dlg), cap = $('[data-lb-caption]', dlg), cnt = $('[data-lb-count]', dlg);
    var idx = 0, last = null;
    function sizedUrl(url) {
      var w = Math.min(1600, Math.ceil((window.innerWidth * (window.devicePixelRatio || 1)) / 200) * 200);
      return url.replace(/([?&])w=\d+/, '$1w=' + w);
    }
    function show(i) {
      idx = (i + links.length) % links.length;
      var a = links[idx], src = $('img', a);
      var im = new Image();
      im.decoding = 'async';
      im.alt = src ? src.alt : '';
      im.src = sizedUrl(a.getAttribute('data-full'));
      frame.replaceChildren(im);
      cap.textContent = im.alt;
      cnt.textContent = '· ' + fill(T.gallery.counter, { i: idx + 1, n: links.length });
    }
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); last = a; show(i);
        document.body.style.overflow = 'hidden';
        dlg.showModal();
      });
    });
    $('[data-lb-close]', dlg).addEventListener('click', function () { dlg.close(); });
    $('[data-lb-prev]', dlg).addEventListener('click', function () { show(idx - 1); });
    $('[data-lb-next]', dlg).addEventListener('click', function () { show(idx + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('lightbox__inner')) dlg.close(); });
    dlg.addEventListener('close', function () {
      frame.replaceChildren();
      document.body.style.overflow = '';
      if (last) last.focus();
    });
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Анимация появления при прокрутке сделана на CSS (animation-timeline: view()) — см. styles.css

  // ── Липкая кнопка: прячем, пока открыта клавиатура ─────────
  function initSticky() {
    var bar = $('[data-sticky-cta]');
    if (!bar) return;
    document.addEventListener('focusin', function (e) { if (e.target.matches('input, textarea, select')) bar.classList.add('is-hidden'); });
    document.addEventListener('focusout', function (e) { if (e.target.matches('input, textarea, select')) bar.classList.remove('is-hidden'); });
  }

  // ── Общая валидация форм ──────────────────────────────────
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function phoneOk(v) { var d = v.replace(/\D/g, ''); return /^[+\d\s().-]+$/.test(v) && d.length >= 7 && d.length <= 15; }

  function makeValidator(form, errorsBox) {
    var list = $('[data-form-errors-list]', errorsBox);
    function setError(el, msg) {
      var id = el.id;
      var p = $('[data-error-for="' + id + '"]', form);
      if (msg) {
        el.setAttribute('aria-invalid', 'true');
        if (p) { p.textContent = msg; p.hidden = false; }
      } else {
        el.removeAttribute('aria-invalid');
        if (p) { p.textContent = ''; p.hidden = true; }
      }
    }
    function report(errors) {
      list.replaceChildren();
      errors.forEach(function (er) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = '#' + er.el.id; a.textContent = er.msg;
        a.addEventListener('click', function (e) { e.preventDefault(); er.focus ? er.focus() : er.el.focus(); });
        li.append(a); list.append(li);
      });
      errorsBox.hidden = errors.length === 0;
      if (errors.length) { errorsBox.focus(); }
    }
    return { setError: setError, report: report };
  }

  function downloadFile(name, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  /** Локальное время Таллина → UTC-строка для .ics */
  function tallinnToUtcStamp(iso, time) {
    var p = iso.split('-').map(Number), t = time.split(':').map(Number);
    var guess = Date.UTC(p[0], p[1] - 1, p[2], t[0], t[1]);
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(guess));
    var g = function (k) { for (var i = 0; i < parts.length; i++) if (parts[i].type === k) return +parts[i].value; };
    var asLocal = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'));
    var utc = new Date(guess - (asLocal - guess));
    return utc.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  function code(prefix) { return prefix + '-' + Math.random().toString(36).slice(2, 6).toUpperCase() + Math.floor(10 + Math.random() * 89); }

  // ── Бронь столика ─────────────────────────────────────────
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function seedOf(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  function initBooking() {
    var form = $('[data-booking-form]');
    if (!form) return;
    var B = T.booking, cfg = D.booking;
    var errorsBox = $('[data-form-errors]', form);
    var V = makeValidator(form, errorsBox);
    var dateIn = $('#b-date'), slotsEl = $('[data-slots]'), guestsIn = $('#b-guests');
    var nameIn = $('#b-name'), phoneIn = $('#b-phone'), emailIn = $('#b-email'), consent = $('#b-consent');
    var success = $('[data-booking-success]');
    var now = tallinnNow();
    var minIso = now.iso, maxIso = addDays(now.iso, cfg.daysAhead);
    var time = null, last = null;
    dateIn.min = minIso; dateIn.max = maxIso;

    function hint(text) { var p = document.createElement('p'); p.className = 'slots__hint'; p.textContent = text; return p; }
    function summary() {
      var set = function (k, v) { var el = $('[data-sum="' + k + '"]'); if (el) el.textContent = v || B.empty; };
      set('date', dateIn.value ? fmtDate(dateIn.value, { weekday: 'short', day: 'numeric', month: 'long' }) : '');
      set('time', time ? fmtTime(time) : '');
      set('guests', plural(T.plural.guests, +guestsIn.value || 1));
    }
    function selectSlot(btn, focus) {
      $$('.slot', slotsEl).forEach(function (b) { var on = b === btn; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
      time = btn.getAttribute('data-time');
      if (focus) btn.focus();
      V.setError(slotsEl, '');
      summary();
    }
    function buildSlots() {
      time = null;
      slotsEl.replaceChildren();
      var iso = dateIn.value;
      $$('[data-quick]').forEach(function (b) { b.classList.remove('is-active'); });
      if (!iso) { slotsEl.append(hint(B.pickDate)); summary(); return; }
      var h = hoursFor(iso);
      if (!h) { slotsEl.append(hint(B.closedDay)); summary(); return; }
      var start = toMin(h.open), end = toMin(h.close) - cfg.lastSlotBeforeCloseMin;
      var nowMin = iso === tallinnNow().iso ? tallinnNow().min + 30 : -1;
      var rnd = mulberry32(seedOf(iso));
      var weekendBoost = dowOf(iso) >= 4 ? 0.12 : 0;
      var free = [];
      for (var m = start; m <= end; m += cfg.slotStepMin) {
        var busy = rnd() < (m >= 17 * 60 ? 0.22 + weekendBoost : 0.12);
        if (m < nowMin) continue;
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'slot';
        b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
        b.setAttribute('data-time', hhmm(m));
        var tt = document.createElement('span'); tt.className = 'slot__time'; tt.textContent = fmtTime(hhmm(m));
        b.append(tt);
        if (busy) {
          b.disabled = true;
          var note = document.createElement('span'); note.className = 'slot__note'; note.textContent = B.slotBusy;
          b.append(note);
        } else free.push(b);
        b.tabIndex = -1;
        slotsEl.append(b);
      }
      if (!free.length) { slotsEl.replaceChildren(hint(B.noSlots)); }
      else free[0].tabIndex = 0;
      summary();
    }
    slotsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.slot');
      if (b && !b.disabled) selectSlot(b);
    });
    slotsEl.addEventListener('keydown', function (e) {
      var free = $$('.slot:not(:disabled)', slotsEl);
      var i = free.indexOf(document.activeElement);
      if (i < 0) return;
      var j = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = Math.min(i + 1, free.length - 1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = Math.max(i - 1, 0);
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = free.length - 1;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); selectSlot(free[i]); return; }
      if (j !== null) { e.preventDefault(); selectSlot(free[j], true); }
    });

    dateIn.addEventListener('change', function () { V.setError(dateIn, ''); buildSlots(); });
    $$('[data-quick]').forEach(function (b) {
      b.addEventListener('click', function () {
        var q = b.getAttribute('data-quick'), n = tallinnNow();
        var iso = q === 'sat' ? addDays(n.iso, (5 - n.dow + 7) % 7) : addDays(n.iso, +q);
        dateIn.value = iso;
        V.setError(dateIn, '');
        buildSlots();
        b.classList.add('is-active');
      });
    });
    $$('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = (+guestsIn.value || 0) + +b.getAttribute('data-step');
        guestsIn.value = Math.max(1, Math.min(cfg.maxGuests, v));
        V.setError(guestsIn, '');
        summary();
      });
    });
    guestsIn.addEventListener('input', summary);
    [nameIn, phoneIn, emailIn].forEach(function (el) { el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) validate(false); }); });
    consent.addEventListener('change', function () { if (consent.getAttribute('aria-invalid')) V.setError(consent, ''); });

    function validate(show) {
      var errs = [];
      var add = function (el, msg, focus) { errs.push({ el: el, msg: msg, focus: focus }); if (show !== false || el.getAttribute('aria-invalid')) V.setError(el, msg); };
      var clear = function (el) { V.setError(el, ''); };
      var iso = dateIn.value;
      if (!iso) add(dateIn, B.errors.date);
      else if (iso < minIso || iso > maxIso) add(dateIn, B.errors.dateRange);
      else if (!hoursFor(iso)) add(dateIn, B.errors.date);
      else clear(dateIn);
      if (!time) add(slotsEl, B.errors.time, function () { var f = $('.slot:not(:disabled)', slotsEl); (f || dateIn).focus(); });
      else clear(slotsEl);
      var g = +guestsIn.value;
      if (!(g >= 1 && g <= cfg.maxGuests) || Math.floor(g) !== g) add(guestsIn, B.errors.guests); else clear(guestsIn);
      if (nameIn.value.trim().length < 2) add(nameIn, B.errors.required); else clear(nameIn);
      if (!phoneOk(phoneIn.value.trim())) add(phoneIn, phoneIn.value.trim() ? B.errors.phone : B.errors.required); else clear(phoneIn);
      if (emailIn.value.trim() && !EMAIL_RE.test(emailIn.value.trim())) add(emailIn, B.errors.email); else clear(emailIn);
      if (!consent.checked) add(consent, B.errors.consent); else clear(consent);
      return errs;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errs = validate(true);
      if (errs.length) { V.report(errs); return; }
      V.report([]);
      var g = +guestsIn.value;
      last = { code: code('LUMI'), date: dateIn.value, time: time, guests: g, name: nameIn.value.trim() };
      $('[data-success-text]', success).textContent = fill(B.success.text, { date: whenText(last.date), time: fmtTime(last.time) });
      $('[data-success-code]', success).textContent = last.code;
      $('[data-success-guests]', success).textContent = plural(T.plural.guests, g);
      $('[data-success-name]', success).textContent = last.name;
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
      success.focus({ preventScroll: true });
    });

    $('[data-ics]', success).addEventListener('click', function () {
      if (!last) return;
      var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
      var ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kohvik Lumi//Demo booking//' + lang.toUpperCase(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'UID:' + last.code + '@kohviklumi.ee',
        'DTSTAMP:' + stamp,
        'DTSTART:' + tallinnToUtcStamp(last.date, last.time),
        'DURATION:PT1H30M',
        'SUMMARY:' + B.success.icsTitle,
        'LOCATION:' + String(D.address).replace(/,/g, '\\,'),
        'DESCRIPTION:' + last.code + ' · ' + plural(T.plural.guests, last.guests),
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      downloadFile('kohvik-lumi-' + last.date + '.ics', ics, 'text/calendar;charset=utf-8');
    });

    $('[data-booking-again]', success).addEventListener('click', function () {
      form.reset();
      guestsIn.value = 2;
      $$('[aria-invalid]', form).forEach(function (el) { V.setError(el, ''); });
      V.report([]);
      buildSlots();
      success.hidden = true;
      form.hidden = false;
      dateIn.focus();
    });

    buildSlots();
  }

  // ── Кейтеринг ─────────────────────────────────────────────
  function initCatering() {
    var form = $('[data-catering-form]');
    if (!form) return;
    var C = T.catering, P = D.packages || {};
    var V = makeValidator(form, $('[data-form-errors]', form));
    var typeIn = $('#c-type'), dateIn = $('#c-date'), guestsIn = $('#c-guests');
    var nameIn = $('#c-name'), phoneIn = $('#c-phone'), emailIn = $('#c-email'), consent = $('#c-consent');
    var valEl = $('[data-estimate-value]'), noteEl = $('[data-estimate-note]');
    var success = $('[data-catering-success]');
    var minIso = addDays(tallinnNow().iso, 2);
    dateIn.min = minIso;
    var money = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
    var money2 = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
    var unitPrice = function (n) { return n % 1 ? money2.format(n) : money.format(n); };

    function estimate() {
      var p = P[typeIn.value], g = Math.max(0, Math.floor(+guestsIn.value || 0));
      if (!p || !g) { valEl.textContent = '—'; noteEl.textContent = C.estimateEmpty; return ''; }
      var sum, note;
      if (p.unit === 'kg') {
        var kg = Math.max(1.5, Math.round(g * 0.15 * 2) / 2);
        sum = kg * p.price;
        note = kg.toLocaleString(LOCALE) + ' ' + C.units.kg + ' × ' + unitPrice(p.price);
      } else {
        sum = Math.max(g, p.min) * p.price;
        note = plural(T.plural.guests, Math.max(g, p.min)) + ' × ' + unitPrice(p.price);
      }
      var txt = '≈ ' + money.format(sum);
      valEl.textContent = txt;
      noteEl.textContent = note + ' · ' + C.estimateNote;
      return txt;
    }
    [typeIn, guestsIn].forEach(function (el) { el.addEventListener('input', estimate); el.addEventListener('change', estimate); });
    $$('[data-choose]').forEach(function (a) {
      a.addEventListener('click', function () {
        typeIn.value = a.getAttribute('data-choose');
        estimate();
        setTimeout(function () { typeIn.focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
      });
    });
    [nameIn, phoneIn, emailIn, dateIn, guestsIn].forEach(function (el) { el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) validate(); }); });

    function validate() {
      var errs = [];
      var add = function (el, msg) { errs.push({ el: el, msg: msg }); V.setError(el, msg); };
      var ok = function (el) { V.setError(el, ''); };
      if (!dateIn.value || dateIn.value < minIso) add(dateIn, C.errors.date); else ok(dateIn);
      var g = +guestsIn.value;
      if (!(g >= 1)) add(guestsIn, C.errors.guests); else ok(guestsIn);
      if (nameIn.value.trim().length < 2) add(nameIn, C.errors.required); else ok(nameIn);
      if (!phoneOk(phoneIn.value.trim())) add(phoneIn, phoneIn.value.trim() ? C.errors.phone : C.errors.required); else ok(phoneIn);
      if (!EMAIL_RE.test(emailIn.value.trim())) add(emailIn, emailIn.value.trim() ? C.errors.email : C.errors.required); else ok(emailIn);
      if (!consent.checked) add(consent, C.errors.consent); else ok(consent);
      return errs;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errs = validate();
      if (errs.length) { V.report(errs); return; }
      V.report([]);
      $('[data-success-code]', success).textContent = code('EVENT');
      $('[data-success-estimate]', success).textContent = estimate() || '—';
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
      success.focus({ preventScroll: true });
    });
    $('[data-catering-again]', success).addEventListener('click', function () {
      form.reset();
      $$('[aria-invalid]', form).forEach(function (el) { V.setError(el, ''); });
      success.hidden = true; form.hidden = false;
      estimate();
      typeIn.focus();
    });
    estimate();
  }

  // ── Карта: Google Maps грузится только по клику ───────────
  function initMap() {
    var map = $('[data-map]');
    if (!map) return;
    var btn = $('[data-map-load]', map);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = map.getAttribute('data-embed');
      f.title = map.getAttribute('data-frame-title');
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      map.replaceChildren(f);
      f.setAttribute('tabindex', '0');
      f.focus();
    });
  }

  // ── Старт ─────────────────────────────────────────────────
  function boot() {
    var run = function (fn) { try { fn(); } catch (e) { if (window.console) console.warn('[lumi]', e); } };
    run(initLang);
    run(initHeader);
    run(renderStatus);
    run(initToday);
    run(initMenu);
    run(initGallery);
    run(initBooking);
    run(initCatering);
    run(initMap);
    run(initSticky);
    setInterval(function () { run(renderStatus); }, 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) run(renderStatus); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
