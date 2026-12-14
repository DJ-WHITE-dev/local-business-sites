/*!
 * AutoPunkt — демо-сайт. Чистый JS без зависимостей.
 * Запись — демо: данные не отправляются, слоты генерируются детерминированно.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const LANG = root.lang === 'et' ? 'et' : 'ru';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // Хранилища могут быть недоступны (приватный режим, file://, политика) — всё через try/catch
  const store = (name) => ({
    get(k) { try { return window[name].getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window[name].setItem(k, v); } catch (e) { /* ignore */ } },
    del(k) { try { window[name].removeItem(k); } catch (e) { /* ignore */ } },
  });
  const local = store('localStorage');
  const session = store('sessionStorage');
  const parseJSON = (s, fallback) => { try { return s ? JSON.parse(s) : fallback; } catch (e) { return fallback; } };

  const DATA = parseJSON($('#ap-data') && $('#ap-data').textContent, {});

  // ── Тексты ──────────────────────────────────────────────────────────────
  const plural = (n, forms) => {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b > 1 && b < 5) return forms[1];
    if (b === 1) return forms[0];
    return forms[2];
  };

  const TEXT = {
    ru: {
      dow: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      dowAt: ['в воскресенье', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу'],
      months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
      monthsNom: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
      date: (d) => `${TEXT.ru.dow[d.getDay()].toLowerCase()}, ${d.getDate()} ${TEXT.ru.months[d.getMonth()]}`,
      today: 'сегодня',
      tomorrow: 'завтра',
      windows: (n) => `${n} ${plural(n, ['окно', 'окна', 'окон'])}`,
      windowsShort: (n) => `${n} ${plural(n, ['окно', 'окна', 'окон'])}`,
      full: 'мест нет',
      closed: 'выходной',
      closedShort: 'вых.',
      nearest: (when, time) => `Ближайшее окно: ${when} в ${time}`,
      freeBays: (n) => `свободно боксов: ${n} из 4`,
      busy: 'Это время уже занято — выберите другое',
      dayClosed: 'В воскресенье мы не работаем',
      dayFull: 'На этот день мест нет — выберите другой',
      dayPast: 'Этот день уже прошёл',
      pickTime: 'Выберите удобное время',
      picked: (svc, d, t) => `<b>${svc}</b> · ${d}, ${t}`,
      slotsFor: (d) => `Свободное время — ${d}`,
      noSlots: 'На этот день свободного времени нет. Выберите другой день.',
      pickDay: 'Выберите день в календаре',
      legend: ['много окон', 'мало окон', 'мест нет', 'выходной'],
      notSet: 'не выбрано',
      from: 'от',
      min: 'мин',
      stepOf: (n) => `Шаг ${n} из 4`,
      err: {
        service: 'Выберите услугу',
        brand: 'Укажите марку автомобиля',
        model: 'Укажите модель',
        plate: 'Проверьте госномер — например, 123 ABC',
        slot: 'Выберите день и время',
        phone: 'Введите номер полностью — 7–8 цифр',
      },
      copied: 'Скопировано',
      openNow: (t) => `Открыто до ${t}`,
      closedNow: (when) => `Закрыто · откроемся ${when}`,
      whenToday: (t) => `сегодня в ${t}`,
      whenTomorrow: (t) => `завтра в ${t}`,
      whenDay: (dow, t) => `${dow} в ${t}`,
      calc: { mount: 'Снятие и установка колёс', tires: 'Демонтаж и монтаж шин', balance: 'Балансировка', duration: (m) => `≈ ${m} мин` },
      perSeason: 'за сезон',
      icsFile: 'autopunkt-zapis.ics',
      icsTitle: (s) => `AutoPunkt: ${s}`,
      icsDesc: (id, car) => `Запись ${id}. Автомобиль: ${car}. Телефон сервиса: ${DATA.phone || ''}`,
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    et: {
      dow: ['P', 'E', 'T', 'K', 'N', 'R', 'L'],
      dowAt: ['pühapäeval', 'esmaspäeval', 'teisipäeval', 'kolmapäeval', 'neljapäeval', 'reedel', 'laupäeval'],
      months: ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'],
      monthsNom: ['Jaanuar', 'Veebruar', 'Märts', 'Aprill', 'Mai', 'Juuni', 'Juuli', 'August', 'September', 'Oktoober', 'November', 'Detsember'],
      date: (d) => `${TEXT.et.dow[d.getDay()]}, ${d.getDate()}. ${TEXT.et.months[d.getMonth()]}`,
      today: 'täna',
      tomorrow: 'homme',
      windows: (n) => (n === 1 ? '1 vaba aeg' : `${n} vaba aega`),
      windowsShort: (n) => (n === 1 ? '1 aeg' : `${n} aega`),
      full: 'täis',
      closed: 'suletud',
      closedShort: 'suletud',
      nearest: (when, time) => `Lähim vaba aeg: ${when} kell ${time}`,
      freeBays: (n) => `vabu bokse: ${n}/4`,
      busy: 'See aeg on juba broneeritud — valige teine',
      dayClosed: 'Pühapäeval oleme suletud',
      dayFull: 'Sel päeval vabu aegu pole — valige teine päev',
      dayPast: 'See päev on möödas',
      pickTime: 'Valige sobiv kellaaeg',
      picked: (svc, d, t) => `<b>${svc}</b> · ${d}, kell ${t}`,
      slotsFor: (d) => `Vabad ajad — ${d}`,
      noSlots: 'Sel päeval vabu aegu pole. Valige teine päev.',
      pickDay: 'Valige kalendrist päev',
      legend: ['palju aegu', 'vähe aegu', 'täis', 'suletud'],
      notSet: 'valimata',
      from: 'alates',
      min: 'min',
      stepOf: (n) => `Samm ${n}/4`,
      err: {
        service: 'Valige teenus',
        brand: 'Sisestage automark',
        model: 'Sisestage mudel',
        plate: 'Kontrollige numbrit — näiteks 123 ABC',
        slot: 'Valige päev ja kellaaeg',
        phone: 'Sisestage number täielikult — 7–8 numbrit',
      },
      copied: 'Kopeeritud',
      openNow: (t) => `Avatud kuni ${t}`,
      closedNow: (when) => `Suletud · avame ${when}`,
      whenToday: (t) => `täna kell ${t}`,
      whenTomorrow: (t) => `homme kell ${t}`,
      whenDay: (dow, t) => `${dow} kell ${t}`,
      calc: { mount: 'Rataste mahavõtmine ja paigaldus', tires: 'Rehvide montaaž', balance: 'Tasakaalustamine', duration: (m) => `≈ ${m} min` },
      perSeason: 'hooaeg',
      icsFile: 'autopunkt-broneering.ics',
      icsTitle: (s) => `AutoPunkt: ${s}`,
      icsDesc: (id, car) => `Broneering ${id}. Auto: ${car}. Teeninduse telefon: ${DATA.phone || ''}`,
      menuOpen: 'Ava menüü',
      menuClose: 'Sulge menüü',
    },
  };
  const T = TEXT[LANG];

  const nf = (dec = 0) => new Intl.NumberFormat(LANG === 'et' ? 'et-EE' : 'ru-RU', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  // Читаемые query-строки: «time=10:00», а не «time=10%3A00»
  const qs = (obj) => Object.entries(obj).filter(([, v]) => v !== '' && v != null)
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v)).replace(/%3A/gi, ':')}`).join('&');
  const money = (n) => `${nf(n % 1 ? 2 : 0).format(n)}\u00a0€`;

  // ── Тост ────────────────────────────────────────────────────────────────
  let toastTimer;
  function toast(msg) {
    let el = $('#ap-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ap-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add('is-on'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2800);
  }

  function shake(el) {
    if (!el || !motionOK) return;
    el.classList.remove('is-shake');
    void el.offsetWidth;
    el.classList.add('is-shake');
    el.addEventListener('animationend', () => el.classList.remove('is-shake'), { once: true });
  }

  function replay(el, cls) {
    if (!el || !motionOK) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  // ── Доступность слотов (вымышленная, но стабильная для каждой даты) ──────
  const AV = (() => {
    const cfg = DATA.slots || { weekdays: [8, 18], saturday: [9, 15] };
    const bays = DATA.bays || 4;
    const booked = new Set(parseJSON(local.get('ap-booked'), []));

    const hash = (str) => {
      let h = 2166136261 >>> 0;
      for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      return h;
    };
    const rng = (seed) => () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const fromISO = (s) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
      return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
    };

    function days(count) {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const nowMin = now.getHours() * 60 + now.getMinutes();
      let fullSaturdayUsed = false;
      const out = [];
      for (let i = 0; i < count; i++) {
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
        const dow = date.getDay();
        const key = iso(date);
        if (dow === 0) { out.push({ date, key, idx: i, dow, closed: true, slots: [], free: 0, total: 0 }); continue; }
        const [from, to] = dow === 6 ? cfg.saturday : cfg.weekdays;
        const r = rng(hash(key));
        const base = i === 0 ? 0.6 : i === 1 ? 0.54 : i < 5 ? 0.44 : 0.3;
        const load = Math.min(0.9, base + (dow === 6 ? 0.16 : 0) + (r() - 0.5) * 0.2);
        // В сезон первая суббота уже полностью занята — реалистично
        const forceFull = dow === 6 && i > 0 && !fullSaturdayUsed;
        if (forceFull) fullSaturdayUsed = true;
        const slots = [];
        for (let h = from; h <= to; h++) {
          let free = 0;
          for (let b = 0; b < bays; b++) if (r() > load) free++;
          if (h === 12 || h === 13) free = Math.max(0, free - 1);
          const time = `${pad(h)}:00`;
          if (booked.has(`${key} ${time}`)) free = Math.max(0, free - 1);
          const past = i === 0 && h * 60 <= nowMin + 30;
          if (forceFull || past) free = 0;
          slots.push({ time, h, free, past });
        }
        const free = slots.filter((s) => s.free > 0).length;
        out.push({ date, key, idx: i, dow, closed: false, slots, free, total: slots.length });
      }
      return out;
    }

    const level = (d) => (d.closed ? 'closed' : !d.free ? 'full' : d.free / d.total > 0.45 ? 'many' : 'few');
    const nearest = (list) => {
      for (const d of list) {
        const s = d.slots.find((x) => x.free > 0);
        if (s) return { day: d, slot: s };
      }
      return null;
    };
    const markBooked = (key, time) => {
      booked.add(`${key} ${time}`);
      local.set('ap-booked', JSON.stringify(Array.from(booked).slice(-30)));
    };
    return { days, level, nearest, iso, fromISO, markBooked };
  })();

  const relDay = (d) => (d.idx === 0 ? T.today : d.idx === 1 ? T.tomorrow : T.date(d.date));

  // ── Сезонный баннер ─────────────────────────────────────────────────────
  function initBanner() {
    const b = $('[data-season]');
    if (!b) return;
    const btn = $('[data-season-close]', b);
    if (!btn) return;
    btn.addEventListener('click', () => {
      local.set(`ap-banner-${b.dataset.season}`, '1');
      const done = () => { b.hidden = true; document.body.classList.remove('has-season'); };
      if (!motionOK) { done(); return; }
      b.classList.add('is-closing');
      setTimeout(done, 480);
    });
  }

  // ── Шапка и меню ────────────────────────────────────────────────────────
  function initHeader() {
    const h = $('[data-header]');
    if (!h) return;
    let ticking = false;
    const update = () => { h.classList.toggle('is-scrolled', window.scrollY > 8); ticking = false; };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  function initMenu() {
    const btn = $('[data-menu-toggle]');
    const menu = $('#mobile-menu');
    if (!btn || !menu) return;
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? T.menuClose : T.menuOpen);
      menu.classList.toggle('is-open', open);
      root.classList.toggle('menu-open', open);
      menu.inert = !open;
      if (open) { const first = $('a', menu); if (first) first.focus({ preventScroll: true }); }
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && root.classList.contains('menu-open')) { set(false); btn.focus(); }
    });
    const mq = window.matchMedia('(min-width: 1100px)');
    const onMq = (e) => { if (e.matches) set(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
  }

  // ── Появление при скролле ───────────────────────────────────────────────
  function initReveal() {
    const els = $$('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) return;
    $$('[data-stagger]').forEach((group) => {
      $$('.reveal', group).forEach((el, i) => el.style.setProperty('--i', String(i % 6)));
    });
    root.classList.add('io');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  }

  // ── Счётчики ────────────────────────────────────────────────────────────
  function initCounters() {
    const els = $$('[data-count]');
    if (!els.length || !('IntersectionObserver' in window)) return;
    const run = (el) => {
      const to = parseFloat(el.dataset.count);
      const dec = +(el.dataset.decimals || 0);
      const f = nf(dec);
      const out = $('span', el) || el;
      if (!motionOK) { out.textContent = f.format(to); return; }
      const t0 = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        out.textContent = f.format(to * e);
        if (p < 1) requestAnimationFrame(tick);
      };
      out.textContent = f.format(0);
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  // ── Отрисовка дней и слотов (общая для виджета и записи) ────────────────
  function dayChip(d, selected) {
    const lvl = AV.level(d);
    const off = lvl === 'closed' || lvl === 'full';
    const label = `${relDay(d) === T.date(d.date) ? '' : relDay(d) + ', '}${T.date(d.date)} — ${off ? (lvl === 'closed' ? T.closed : T.full) : T.windows(d.free)}`;
    return `<button type="button" class="day${d.idx === 0 ? ' is-today' : ''}" data-key="${d.key}" aria-pressed="${selected}"${off ? ' aria-disabled="true"' : ''} aria-label="${label}">`
      + `<span class="day__dow">${T.dow[d.dow]}</span><span class="day__num">${d.date.getDate()}</span>`
      + `<span class="day__free">${lvl === 'closed' ? T.closedShort : lvl === 'full' ? T.full : T.windowsShort(d.free)}</span></button>`;
  }

  function timeBtns(d, selectedTime) {
    return d.slots.map((s, i) => {
      const dots = Array.from({ length: 4 }, (_, b) => `<i${b < s.free ? ' class="on"' : ''}></i>`).join('');
      return `<button type="button" class="time" style="--i:${i}" data-time="${s.time}" aria-pressed="${s.time === selectedTime}"${s.free ? '' : ' aria-disabled="true"'} aria-label="${s.time}, ${s.free ? T.freeBays(s.free) : T.full}">${s.time}<span class="bays" aria-hidden="true">${dots}</span></button>`;
    }).join('');
  }

  // ── Бейдж «ближайшее окно» ──────────────────────────────────────────────
  function initNearest() {
    const els = $$('[data-nearest]');
    if (!els.length) return;
    const n = AV.nearest(AV.days(14));
    if (!n) return;
    const when = n.day.idx < 2 ? relDay(n.day) : T.date(n.day.date);
    els.forEach((el) => { el.textContent = T.nearest(when, n.slot.time); });
  }

  // ── Виджет записи на главной ────────────────────────────────────────────
  function initQuickBook() {
    const box = $('[data-qb]');
    if (!box) return;
    const daysEl = $('[data-qb-days]', box);
    const timesEl = $('[data-qb-times]', box);
    const pickEl = $('[data-qb-pick]', box);
    const go = $('[data-qb-go]', box);
    const services = DATA.services || {};
    const days = AV.days(7);
    let service = ($('[data-qb-service][aria-pressed="true"]', box) || {}).dataset?.qbService || 'tires';
    let day = days.find((d) => d.free > 0) || days[0];
    let time = '';

    const update = () => {
      go.href = `${DATA.bookingUrl || 'booking.html'}?${qs(time ? { service, date: day.key, time } : { service })}`;
      const svcName = (services[service] && services[service].name) || '';
      pickEl.innerHTML = time ? T.picked(svcName, relDay(day), time) : T.pickTime;
    };
    const renderDays = () => { daysEl.innerHTML = days.map((d) => dayChip(d, d === day)).join(''); };
    const renderTimes = () => { timesEl.innerHTML = timeBtns(day, time); };

    $$('[data-qb-service]', box).forEach((btn) => btn.addEventListener('click', () => {
      $$('[data-qb-service]', box).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      service = btn.dataset.qbService;
      update();
    }));

    daysEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.day');
      if (!btn) return;
      const d = days.find((x) => x.key === btn.dataset.key);
      if (!d) return;
      if (btn.getAttribute('aria-disabled') === 'true') { shake(btn); toast(d.closed ? T.dayClosed : T.dayFull); return; }
      day = d;
      time = '';
      $$('.day', daysEl).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderTimes();
      update();
    });

    timesEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.time');
      if (!btn) return;
      if (btn.getAttribute('aria-disabled') === 'true') { shake(btn); toast(T.busy); return; }
      time = btn.dataset.time;
      $$('.time', timesEl).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      update();
    });

    renderDays();
    renderTimes();
    update();
  }

  // ── Вкладки (цены) ──────────────────────────────────────────────────────
  function initTabs() {
    $$('[data-tabs]').forEach((wrap) => {
      const tabs = $$('[role="tab"]', wrap);
      const list = $('[role="tablist"]', wrap);
      const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
      const select = (i, { focus = false, push = true } = {}) => {
        tabs.forEach((t, j) => {
          const on = i === j;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          panels[j].hidden = !on;
        });
        replay(panels[i], 'is-entering');
        if (focus) tabs[i].focus({ preventScroll: true });
        // Прокручиваем только ленту вкладок по горизонтали, не страницу
        const t = tabs[i];
        if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: motionOK ? 'smooth' : 'auto' });
        if (push && history.replaceState) history.replaceState(null, '', `#${t.dataset.hash}`);
      };
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => select(i));
        t.addEventListener('keydown', (e) => {
          const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
          if (!(e.key in map)) return;
          e.preventDefault();
          select((map[e.key] + tabs.length) % tabs.length, { focus: true });
        });
      });
      const fromHash = tabs.findIndex((t) => `#${t.dataset.hash}` === location.hash);
      if (fromHash >= 0) {
        select(fromHash, { push: false });
        requestAnimationFrame(() => wrap.scrollIntoView({ block: 'start' }));
      }
    });
  }

  // ── Калькулятор шиномонтажа ─────────────────────────────────────────────
  const P = DATA.tirePrices;
  const radiusGroup = (r) => (r <= 16 ? 0 : r <= 18 ? 1 : 2);
  const storagePrice = (r, type, rims) => P.storage[rims ? 'wheels' : 'tires'][radiusGroup(r)] + (type !== 'car' ? P.storage.bigCarAdd : 0);

  function computeTires(s) {
    const i = P.radii.indexOf(s.r);
    const base = P[s.mode][s.type][i];
    const lines = [];
    if (s.mode === 'full') {
      const a = Math.round(base * 0.3), b = Math.round(base * 0.4);
      lines.push(['mount', T.calc.mount, a], ['tires', T.calc.tires, b], ['balance', T.calc.balance, base - a - b]);
    } else {
      const a = Math.round(base * 0.55);
      lines.push(['mount', T.calc.mount, a], ['balance', T.calc.balance, base - a]);
    }
    let total = base;
    const add = (key, label, v) => { lines.push([key, label, v]); total += v; };
    if (s.extras.lowprofile && s.mode === 'full') add('lowprofile', s.labels.lowprofile, P.extras.lowprofile * 4);
    if (s.extras.wash) add('wash', s.labels.wash, P.extras.wash * 4);
    if (s.extras.disposal && s.mode === 'full') add('disposal', s.labels.disposal, P.extras.disposal * 4);
    if (s.extras.storage) add('storage', s.labels.storage, storagePrice(s.r, s.type, s.mode === 'swap'));
    const minutes = (s.mode === 'full' ? 40 : 25) + (s.r >= 18 ? 5 : 0) + (s.type === 'suv' ? 5 : s.type === 'van' ? 10 : 0);
    return { total, lines, minutes };
  }

  function animateNumber(el, from, to, dec = 0) {
    const f = nf(dec);
    if (!motionOK || from === to) { el.textContent = f.format(to); return; }
    const t0 = performance.now();
    const dur = 450;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = f.format(p < 1 ? from + (to - from) * e : to);
      if (p < 1) el._raf = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(el._raf);
    el._raf = requestAnimationFrame(tick);
  }

  function initCalc() {
    const form = $('[data-calc]');
    if (!form || !P) return;
    const totalEl = $('[data-calc-total]');
    const totalWrap = totalEl.closest('.calc__total');
    const list = $('[data-calc-list]');
    const timeEl = $('[data-calc-time]');
    const live = $('[data-calc-live]');
    const storageExtra = $('[data-storage-extra]');
    const labels = {};
    $$('input[name="extra"]', form).forEach((inp) => { labels[inp.value] = $('.check__text', inp.closest('label')).textContent.trim(); });
    let shown = parseFloat(totalEl.textContent) || 0;
    let prevKeys = [];

    const read = () => {
      const f = new FormData(form);
      const extras = {};
      f.getAll('extra').forEach((v) => { extras[v] = true; });
      return { type: f.get('vtype'), r: +f.get('radius'), mode: f.get('mode'), extras, labels };
    };

    const update = () => {
      const s = read();
      // Для смены колёс на дисках низкий профиль и утилизация не применяются
      $$('input[value="lowprofile"], input[value="disposal"]', form).forEach((inp) => {
        inp.disabled = s.mode === 'swap';
        if (inp.disabled) inp.checked = false;
      });
      const res = computeTires(read());
      animateNumber(totalEl, shown, res.total);
      if (res.total !== shown) replay(totalWrap, 'is-bump');
      shown = res.total;
      const keys = res.lines.map((l) => l[0]);
      list.innerHTML = res.lines.map(([key, label, v]) => `<li${prevKeys.length && !prevKeys.includes(key) ? ' class="is-new"' : ''}><span>${label}</span><b>${money(v)}</b></li>`).join('');
      prevKeys = keys;
      timeEl.textContent = T.calc.duration(res.minutes);
      if (storageExtra) storageExtra.textContent = `+${money(storagePrice(s.r, s.type, s.mode === 'swap'))}`;
      if (live) live.textContent = `${money(res.total)}, ${T.calc.duration(res.minutes)}`;
    };

    form.addEventListener('change', update);
    form.addEventListener('submit', (e) => e.preventDefault());
    update();
  }

  // ── Формат телефона и номера ────────────────────────────────────────────
  const CYR = { А: 'A', В: 'B', Е: 'E', К: 'K', М: 'M', Н: 'H', О: 'O', Р: 'P', С: 'C', Т: 'T', У: 'Y', Х: 'X' };
  const normPlate = (v) => String(v || '').toUpperCase().replace(/[АВЕКМНОРСТУХ]/g, (c) => CYR[c]).replace(/[^A-Z0-9 -]/g, '').replace(/\s{2,}/g, ' ').slice(0, 10);
  const prettyPlate = (v) => {
    const s = normPlate(v).replace(/[\s-]/g, '');
    const m = /^(\d{3})([A-Z]{3})$/.exec(s);
    return m ? `${m[1]} ${m[2]}` : normPlate(v).trim();
  };
  const plateOk = (v) => /^[A-Z0-9]{2,9}$/.test(normPlate(v).replace(/[\s-]/g, ''));
  const phoneDigits = (v) => {
    let d = String(v || '').replace(/\D/g, '');
    if (d.length > 8 && d.startsWith('372')) d = d.slice(3);
    return d.slice(0, 8);
  };
  const fmtPhone = (d) => (d.length > 4 ? `${d.slice(0, 4)} ${d.slice(4)}` : d);

  function bindPlate(input) {
    input.addEventListener('input', () => {
      const pos = input.selectionStart || 0;
      const before = input.value;
      const after = normPlate(before);
      if (after !== before) {
        input.value = after;
        const p = Math.min(after.length, pos - (before.length - after.length));
        try { input.setSelectionRange(p, p); } catch (e) { /* ignore */ }
      }
    });
    input.addEventListener('blur', () => { input.value = prettyPlate(input.value); input.dispatchEvent(new Event('change', { bubbles: true })); });
  }
  function bindPhone(input) {
    input.addEventListener('input', () => { input.value = fmtPhone(phoneDigits(input.value)); });
  }

  function setError(scope, key, msg) {
    const err = $(`[data-error="${key}"]`, scope);
    if (err) err.textContent = msg || '';
    const field = $(`[data-field="${key}"]`, scope);
    if (field) {
      if (msg) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
      const plate = field.closest('.plate');
      if (plate) plate.classList.toggle('is-invalid', !!msg);
    }
  }

  // ── Онлайн-запись (мастер из 4 шагов) ───────────────────────────────────
  function initBooking() {
    const rootEl = $('[data-booking]');
    if (!rootEl) return;
    const form = $('[data-wizard]', rootEl);
    const panels = $$('[data-step]', form);
    const stepBtns = $$('[data-goto]', rootEl);
    const prevBtn = $('[data-prev]', rootEl);
    const nextBtn = $('[data-next]', rootEl);
    const submitBtn = $('[data-submit]', rootEl);
    const countEl = $('[data-step-count]', rootEl);
    const bar = $('[data-bar]', rootEl);
    const mini = $('[data-mini]', rootEl);
    const wizard = $('.wizard', rootEl);
    const success = $('[data-success]', rootEl);
    const cal = $('[data-cal]', rootEl);
    const timesEl = $('[data-times]', rootEl);
    const timesTitle = $('[data-times-title]', rootEl);
    const slotsBlock = $('.slots-block', rootEl);
    const services = DATA.services || {};
    const days = AV.days(14);
    const DRAFT = 'ap-booking-draft';
    const FIELDS = ['service', 'brand', 'model', 'plate', 'date', 'time'];

    const state = Object.assign(
      { step: 1, service: '', brand: '', model: '', plate: '', date: '', time: '', name: '', phone: '', comment: '', sms: true },
      parseJSON(session.get(DRAFT), {}),
    );
    const q = new URLSearchParams(location.search);
    FIELDS.forEach((k) => { if (q.get(k)) state[k] = q.get(k); });
    if (!services[state.service]) state.service = '';
    state.plate = prettyPlate(state.plate);
    state.phone = phoneDigits(state.phone);

    const dayByKey = (key) => days.find((d) => d.key === key);
    const slotFree = () => {
      const d = dayByKey(state.date);
      const s = d && d.slots.find((x) => x.time === state.time);
      return !!(s && s.free > 0);
    };
    if (state.date && !dayByKey(state.date)) { state.date = ''; state.time = ''; }
    if (state.time && !slotFree()) state.time = '';
    if (!state.date) { const first = days.find((d) => d.free > 0); if (first) state.date = first.key; }

    // Заполняем поля из состояния
    const inputs = {
      brand: $('[data-field="brand"]', form),
      model: $('[data-field="model"]', form),
      plate: $('[data-field="plate"]', form),
      name: $('[data-field="name"]', form),
      phone: $('[data-field="phone"]', form),
      comment: $('[data-field="comment"]', form),
      sms: $('[name="sms"]', form),
    };
    const svcRadio = $(`input[name="service"][value="${state.service}"]`, form);
    if (svcRadio) svcRadio.checked = true;
    ['brand', 'model', 'plate', 'name', 'comment'].forEach((k) => { if (inputs[k]) inputs[k].value = state[k] || ''; });
    if (inputs.phone) inputs.phone.value = fmtPhone(state.phone);
    if (inputs.sms) inputs.sms.checked = state.sms !== false;

    const errorsFor = (step) => {
      const e = [];
      if (step === 1 && !state.service) e.push(['service', T.err.service]);
      if (step === 2) {
        if (!state.brand.trim()) e.push(['brand', T.err.brand]);
        if (!state.model.trim()) e.push(['model', T.err.model]);
        if (!plateOk(state.plate)) e.push(['plate', T.err.plate]);
      }
      if (step === 3 && !(state.date && state.time && slotFree())) e.push(['slot', T.err.slot]);
      if (step === 4 && phoneDigits(state.phone).length < 7) e.push(['phone', T.err.phone]);
      return e;
    };
    const isValid = (step) => errorsFor(step).length === 0;
    const firstInvalid = () => { for (let s = 1; s <= 4; s++) if (!isValid(s)) return s; return 4; };

    const showErrors = (step) => {
      const errs = errorsFor(step);
      const panel = panels[step - 1];
      ['service', 'brand', 'model', 'plate', 'slot', 'phone'].forEach((k) => setError(panel, k, ''));
      errs.forEach(([k, msg]) => setError(panel, k, msg));
      if (errs.length) {
        const first = $(`[data-field="${errs[0][0]}"]`, panel) || $(`[data-error="${errs[0][0]}"]`, panel);
        if (first && first.focus && first.matches('input, textarea, select')) first.focus();
        shake($('.wpanel__head', panel) || panel);
      }
      return errs.length === 0;
    };

    const save = () => {
      const { step, service, brand, model, plate, date, time, name, comment, sms } = state;
      session.set(DRAFT, JSON.stringify({ step, service, brand, model, plate, date, time, name, comment, sms, phone: state.phone }));
    };

    const updateLangLinks = () => {
      $$('[data-lang-alt]').forEach((a) => {
        const base = a.getAttribute('href').split('?')[0];
        const p = {};
        FIELDS.forEach((k) => { if (state[k]) p[k] = k === 'plate' ? prettyPlate(state[k]) : state[k]; });
        p.step = state.step;
        a.setAttribute('href', `${base}?${qs(p)}`);
      });
    };

    const sumSet = (key, val, empty) => {
      const dd = $(`[data-sum="${key}"]`, rootEl);
      if (!dd) return;
      const text = empty ? T.notSet : val;
      if (dd.textContent === text) return;
      dd.textContent = text;
      dd.classList.toggle('is-empty', !!empty);
      if (!empty) replay(dd, 'flash');
    };
    const carText = () => [[state.brand, state.model].filter(Boolean).join(' '), prettyPlate(state.plate)].filter(Boolean).join(' · ');
    const whenText = () => (state.date && state.time ? `${T.date(AV.fromISO(state.date))}, ${state.time}` : '');
    const updateSummary = () => {
      const svc = services[state.service];
      sumSet('service', svc ? svc.name : '', !svc);
      sumSet('car', carText(), !carText());
      sumSet('time', whenText(), !whenText());
      const d = phoneDigits(state.phone);
      sumSet('phone', `+372 ${fmtPhone(d)}`, d.length < 7);
      const price = $('[data-sum="price"]', rootEl);
      if (price) price.textContent = svc ? `${T.from} ${money(svc.price)}${svc.unit ? ` / ${svc.unit}` : ''}` : '—';
      const dur = $('[data-sum="duration"]', rootEl);
      if (dur) dur.textContent = svc ? svc.duration : '—';
      if (mini) {
        mini.innerHTML = [svc && svc.short, carText(), whenText()].filter(Boolean).map((x) => `<span>${x}</span>`).join('');
      }
      nextBtn.classList.toggle('is-ready', isValid(state.step) && state.step < 4);
    };

    // Календарь
    const renderCalendar = () => {
      const first = days[0].date;
      const offset = (first.getDay() + 6) % 7; // понедельник = 0
      const months = Array.from(new Set(days.map((d) => d.date.getMonth())));
      const monthLabel = months.map((m) => T.monthsNom[m]).join(' — ') + ` ${days[days.length - 1].date.getFullYear()}`;
      const dows = [1, 2, 3, 4, 5, 6, 0].map((i) => `<div class="cal__dow" aria-hidden="true">${T.dow[i]}</div>`).join('');
      const cells = [];
      for (let i = offset; i > 0; i--) {
        const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() - i);
        cells.push(`<span class="cal__day is-past" aria-hidden="true"><span class="cal__num">${d.getDate()}</span></span>`);
      }
      days.forEach((d) => {
        const lvl = AV.level(d);
        const off = lvl === 'closed' || lvl === 'full';
        const on = lvl === 'many' ? 3 : lvl === 'few' ? (d.free > 2 ? 2 : 1) : 0;
        const dots = lvl === 'closed' ? `<span class="cal__off">${T.closedShort}</span>` : `<span class="cal__dots" aria-hidden="true">${[0, 1, 2].map((j) => `<i${j < on ? ' class="on"' : ''}></i>`).join('')}</span>`;
        const label = `${d.idx < 2 ? relDay(d) + ', ' : ''}${T.date(d.date)} — ${off ? (lvl === 'closed' ? T.closed : T.full) : T.windows(d.free)}`;
        cells.push(`<button type="button" class="cal__day is-${lvl}${d.idx === 0 ? ' is-today' : ''}" data-key="${d.key}" aria-pressed="${d.key === state.date}"${off ? ' aria-disabled="true"' : ''} aria-label="${label}"><span class="cal__num">${d.date.getDate()}</span>${dots}</button>`);
      });
      const rem = (offset + days.length) % 7;
      if (rem) for (let i = 0; i < 7 - rem; i++) cells.push('<span class="cal__pad" aria-hidden="true"></span>');
      const legend = ['many', 'few', 'full', 'off'].map((k, i) => `<span><i class="lg-${k}"></i>${T.legend[i]}</span>`).join('');
      cal.innerHTML = `<div class="cal__head"><p class="cal__month">${monthLabel}</p><div class="cal__legend" aria-hidden="true">${legend}</div></div>`
        + `<div class="cal__grid">${dows}${cells.join('')}</div>`;
      renderTimes();
    };

    const renderTimes = () => {
      const d = dayByKey(state.date);
      if (!d || d.closed) { timesTitle.textContent = T.pickDay; timesEl.innerHTML = ''; return; }
      timesTitle.textContent = T.slotsFor(T.date(d.date));
      timesEl.innerHTML = d.free ? timeBtns(d, state.time) : `<p class="slots-empty">${T.noSlots}</p>`;
    };

    cal.addEventListener('click', (e) => {
      const btn = e.target.closest('button.cal__day');
      if (!btn) return;
      const d = dayByKey(btn.dataset.key);
      if (!d) return;
      if (btn.getAttribute('aria-disabled') === 'true') { shake(btn); toast(d.closed ? T.dayClosed : T.dayFull); return; }
      state.date = d.key;
      if (!slotFree()) state.time = '';
      $$('button.cal__day', cal).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderTimes();
      setError(panels[2], 'slot', '');
      updateSummary(); save(); updateLangLinks();
      if (window.innerWidth < 1040 && slotsBlock) {
        const r = slotsBlock.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.6) slotsBlock.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' });
      }
    });

    timesEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.time');
      if (!btn) return;
      if (btn.getAttribute('aria-disabled') === 'true') { shake(btn); toast(T.busy); return; }
      state.time = btn.dataset.time;
      $$('.time', timesEl).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      setError(panels[2], 'slot', '');
      updateSummary(); save(); updateLangLinks();
    });

    // Поля
    form.addEventListener('change', (e) => {
      const t = e.target;
      if (t.name === 'service') { state.service = t.value; setError(panels[0], 'service', ''); }
      if (t.name === 'sms') state.sms = t.checked;
      updateSummary(); save(); updateLangLinks();
    });
    form.addEventListener('input', (e) => {
      const k = e.target.dataset.field;
      if (!k || !(k in state)) return;
      state[k] = k === 'phone' ? phoneDigits(e.target.value) : k === 'plate' ? normPlate(e.target.value) : e.target.value;
      if (['brand', 'model', 'plate', 'phone'].includes(k)) setError(e.target.closest('[data-step]'), k, '');
      if (k === 'brand') updateModelHint();
      updateSummary(); save(); updateLangLinks();
    });
    if (inputs.plate) {
      bindPlate(inputs.plate);
      inputs.plate.addEventListener('change', () => { state.plate = prettyPlate(inputs.plate.value); updateSummary(); save(); });
    }
    if (inputs.phone) bindPhone(inputs.phone);

    const MODEL_HINTS = { toyota: 'Corolla', volkswagen: 'Golf', škoda: 'Octavia', skoda: 'Octavia', audi: 'A4', bmw: '320d', volvo: 'XC60', ford: 'Focus', kia: 'Ceed', opel: 'Astra', 'mercedes-benz': 'C 200', hyundai: 'Tucson', nissan: 'Qashqai', renault: 'Megane', mazda: 'CX-5', honda: 'CR-V', lexus: 'RX 450h', peugeot: '308' };
    const updateModelHint = () => {
      if (!inputs.model) return;
      const hint = MODEL_HINTS[state.brand.trim().toLowerCase()];
      inputs.model.placeholder = hint ? `${inputs.model.dataset.prefix || ''} ${hint}`.trim() : inputs.model.dataset.placeholder || '';
    };
    if (inputs.model) inputs.model.dataset.placeholder = inputs.model.placeholder;

    $$('[data-brand]', form).forEach((btn) => btn.addEventListener('click', () => {
      inputs.brand.value = btn.dataset.brand;
      inputs.brand.dispatchEvent(new Event('input', { bubbles: true }));
      $$('[data-brand]', form).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      inputs.model.focus();
    }));
    const syncBrandChips = () => $$('[data-brand]', form).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.brand.toLowerCase() === state.brand.trim().toLowerCase())));
    inputs.brand && inputs.brand.addEventListener('input', syncBrandChips);

    // Навигация по шагам
    const go = (n, { focus = true, scroll = true, animate = true } = {}) => {
      state.step = n;
      panels.forEach((p) => {
        const on = +p.dataset.step === n;
        p.hidden = !on;
        if (on && animate) replay(p, 'is-entering');
      });
      stepBtns.forEach((b) => {
        const s = +b.dataset.goto;
        b.classList.toggle('is-active', s === n);
        b.classList.toggle('is-done', s < n && isValid(s));
        if (s === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      if (bar) bar.style.setProperty('--p', String(n / 4));
      if (countEl) countEl.textContent = T.stepOf(n);
      prevBtn.hidden = n === 1;
      nextBtn.hidden = n === 4;
      submitBtn.hidden = n !== 4;
      if (n === 3) renderCalendar();
      updateSummary(); save(); updateLangLinks();
      if (scroll) {
        const top = wizard.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.4) wizard.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' });
      }
      if (focus) { const h = $('.wpanel__title', panels[n - 1]); if (h) h.focus({ preventScroll: true }); }
    };

    nextBtn.addEventListener('click', () => { if (showErrors(state.step)) go(state.step + 1); });
    prevBtn.addEventListener('click', () => go(Math.max(1, state.step - 1)));
    stepBtns.forEach((b) => b.addEventListener('click', () => {
      const target = +b.dataset.goto;
      if (target <= state.step) { go(target); return; }
      for (let s = state.step; s < target; s++) {
        if (!isValid(s)) { if (s !== state.step) go(s, { focus: false }); showErrors(s); return; }
      }
      go(target);
    }));

    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('input:not([type="checkbox"]):not([type="radio"])') && state.step < 4) {
        e.preventDefault();
        nextBtn.click();
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      for (let s = 1; s <= 4; s++) {
        if (!isValid(s)) { if (s !== state.step) go(s, { focus: false }); showErrors(s); return; }
      }
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('aria-busy', 'true');
      await wait(motionOK ? 1100 : 250);
      const svc = services[state.service];
      const id = `AP-${state.date.slice(5).replace('-', '')}-${state.time.slice(0, 2)}${Math.floor(Math.random() * 90 + 10)}`;
      AV.markBooked(state.date, state.time);
      const fill = (k, v) => { const el = $(`[data-s="${k}"]`, success); if (el) el.textContent = v; };
      fill('id', id);
      fill('service', svc ? svc.name : '');
      fill('car', carText());
      fill('when', whenText());
      fill('when2', whenText());
      fill('phone', `+372 ${fmtPhone(phoneDigits(state.phone))}`);
      const ics = $('[data-ics]', success);
      if (ics) {
        ics.onclick = () => downloadICS({ id, service: svc ? svc.name : '', date: state.date, time: state.time, minutes: svc ? svc.minutes : 60, car: carText() });
      }
      $('.wizard__steps', rootEl).hidden = true;
      $('.wizard__bar', rootEl).hidden = true;
      if (mini) mini.hidden = true;
      form.hidden = true;
      success.hidden = false;
      session.del(DRAFT);
      wizard.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' });
      success.focus({ preventScroll: true });
    });

    // Старт: шаг из URL или первый незаполненный
    const stepParam = +q.get('step');
    const startStep = stepParam >= 1 && stepParam <= 4 ? stepParam : q.get('service') ? firstInvalid() : Math.min(state.step || 1, firstInvalid());
    syncBrandChips();
    updateModelHint();
    go(startStep, { focus: false, scroll: false, animate: false });
  }

  function icsEscape(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function downloadICS(b) {
    const [y, m, d] = b.date.split('-');
    const h = +b.time.slice(0, 2);
    const endH = Math.min(23, h + Math.max(1, Math.ceil(b.minutes / 60)));
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const body = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AutoPunkt//Demo//' + LANG.toUpperCase(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${b.id}@autopunkt.demo`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${y}${m}${d}T${pad(h)}0000`,
      `DTEND:${y}${m}${d}T${pad(endH)}0000`,
      `SUMMARY:${icsEscape(T.icsTitle(b.service))}`,
      `LOCATION:${icsEscape(DATA.address || '')}`,
      `DESCRIPTION:${icsEscape(T.icsDesc(b.id, b.car))}`,
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', `DESCRIPTION:${icsEscape(T.icsTitle(b.service))}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = T.icsFile;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // ── Заявка на хранение шин ──────────────────────────────────────────────
  function initStorageForm() {
    const form = $('[data-storage-form]');
    if (!form || !P) return;
    const card = form.closest('.form-card');
    const totalEl = $('[data-storage-total]', card);
    const oldEl = $('[data-storage-old]', card);
    const success = $('[data-storage-success]', card);
    let shown = parseFloat(String(totalEl.textContent).replace(',', '.')) || 0;

    const update = () => {
      const f = new FormData(form);
      const r = +f.get('radius');
      const full = storagePrice(r, f.get('vtype'), f.get('rims') === 'yes');
      const withChange = !!f.get('change');
      const total = withChange ? Math.round(full * 0.9 * 100) / 100 : full;
      animateNumber(totalEl, shown, total, total % 1 ? 2 : 0);
      shown = total;
      oldEl.innerHTML = withChange ? `<s>${money(full)}</s> · −10 %` : T.perSeason;
    };
    form.addEventListener('change', update);
    $$('[data-field="plate"]', form).forEach(bindPlate);
    $$('[data-field="phone"]', form).forEach(bindPhone);
    form.addEventListener('input', (e) => { const k = e.target.dataset.field; if (k) setError(form, k, ''); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const phone = phoneDigits($('[data-field="phone"]', form).value);
      const plate = $('[data-field="plate"]', form).value;
      setError(form, 'phone', phone.length < 7 ? T.err.phone : '');
      setError(form, 'plate', plateOk(plate) ? '' : T.err.plate);
      if (phone.length < 7 || !plateOk(plate)) {
        const bad = $('[aria-invalid="true"]', form);
        if (bad) bad.focus();
        shake(form);
        return;
      }
      const btn = $('[type="submit"]', form);
      btn.classList.add('is-loading');
      await wait(motionOK ? 1000 : 250);
      $('[data-s="phone"]', success).textContent = `+372 ${fmtPhone(phone)}`;
      form.hidden = true;
      $('.form-aside', card).hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      card.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' });
    });
    update();
  }

  // ── Карта (загружается только по клику) ─────────────────────────────────
  function initMap() {
    $$('[data-map-load]').forEach((btn) => btn.addEventListener('click', () => {
      const box = btn.closest('[data-map]');
      if (!box || box.classList.contains('is-live')) return;
      const frame = document.createElement('iframe');
      frame.src = box.dataset.mapSrc;
      frame.title = box.dataset.mapTitle || 'Map';
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.allowFullscreen = true;
      box.appendChild(frame);
      box.classList.add('is-live');
    }));
  }

  // ── Копировать адрес ────────────────────────────────────────────────────
  function initCopy() {
    $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        ta.remove();
      }
      if (!ok) return;
      const label = $('[data-copy-label]', btn);
      const old = label.textContent;
      label.textContent = T.copied;
      btn.classList.add('is-done');
      setTimeout(() => { label.textContent = old; btn.classList.remove('is-done'); }, 1800);
    }));
  }

  // ── «Открыто сейчас» по времени Таллина ─────────────────────────────────
  function initOpenNow() {
    const els = $$('[data-open-now]');
    if (!els.length || !DATA.hours) return;
    let dow, mins;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Tallinn', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      const get = (t) => (parts.find((p) => p.type === t) || {}).value;
      dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      mins = +get('hour') * 60 + +get('minute');
    } catch (e) {
      const n = new Date(); dow = n.getDay(); mins = n.getHours() * 60 + n.getMinutes();
    }
    const toMin = (s) => +s.slice(0, 2) * 60 + +s.slice(3, 5);
    const hoursFor = (d) => (d === 0 ? null : d === 6 ? DATA.hours.saturday : DATA.hours.weekdays);
    const today = hoursFor(dow);
    let open = false;
    let text = '';
    if (today && mins >= toMin(today[0]) && mins < toMin(today[1])) {
      open = true;
      text = T.openNow(today[1]);
    } else {
      for (let i = 0; i < 8; i++) {
        const d = (dow + i) % 7;
        const h = hoursFor(d);
        if (!h || (i === 0 && mins >= toMin(h[0]))) continue;
        text = T.closedNow(i === 0 ? T.whenToday(h[0]) : i === 1 ? T.whenTomorrow(h[0]) : T.whenDay(T.dowAt[d], h[0]));
        break;
      }
    }
    els.forEach((el) => {
      el.classList.toggle('is-open', open);
      el.classList.add('is-ready');
      const t = $('[data-open-text]', el);
      if (t) t.textContent = text;
    });
  }

  // ── Подсветка разделов на странице услуг ────────────────────────────────
  function initScrollSpy() {
    const nav = $('[data-spy]');
    if (!nav || !('IntersectionObserver' in window)) return;
    const list = $('.anchors__list', nav);
    const links = $$('a[href^="#"]', nav);
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
        const a = byId.get(e.target.id);
        if (!a) return;
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'true');
        const left = a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2;
        list.scrollTo({ left, behavior: motionOK ? 'smooth' : 'auto' });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    byId.forEach((a, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // ── Карусель отзывов ────────────────────────────────────────────────────
  function initCarousels() {
    $$('[data-carousel]').forEach((wrap) => {
      const track = $('[data-track]', wrap);
      const prev = $('[data-prev]', wrap);
      const next = $('[data-next]', wrap);
      if (!track || !prev || !next) return;
      const step = () => ((track.firstElementChild && track.firstElementChild.getBoundingClientRect().width) || 300) + 12;
      prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: motionOK ? 'smooth' : 'auto' }));
      next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: motionOK ? 'smooth' : 'auto' }));
      const upd = () => {
        prev.disabled = track.scrollLeft < 8;
        next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
      };
      track.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
      window.addEventListener('resize', upd, { passive: true });
      upd();
    });
  }

  // ── Запуск ──────────────────────────────────────────────────────────────
  const inits = [initBanner, initHeader, initMenu, initNearest, initQuickBook, initCounters, initTabs, initCalc, initBooking, initStorageForm, initMap, initCopy, initOpenNow, initScrollSpy, initCarousels, initReveal];
  inits.forEach((fn) => {
    try { fn(); } catch (err) { if (window.console) console.warn('[AutoPunkt]', fn.name, err); }
  });
})();
