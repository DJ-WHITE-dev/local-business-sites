/* Merekivi: site UI — header, mobile menu, language memory, reveal animations, hero slideshow,
   quick booking, reviews carousel, nearby places, lightbox, room filter, room availability. No dependencies. */
(function () {
  'use strict';
  var d = document, html = d.documentElement, MK = window.MK = window.MK || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- language memory ---------- */
  $$('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('mk-lang', a.getAttribute('data-lang')); } catch (e) { /* storage blocked */ } });
  });

  /* ---------- header ---------- */
  var header = $('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 40); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- mobile menu ---------- */
  var burger = $('[data-burger]'), menu = $('[data-mobile-menu]');
  if (burger && menu) {
    var setMenu = function (open) {
      if (open && menu.hidden) { menu.hidden = false; void menu.offsetWidth; }
      html.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      if (open) { var first = $('a', menu); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 250); }
    };
    menu.setAttribute('aria-hidden', 'true');
    burger.addEventListener('click', function () { setMenu(!html.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && html.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080 && html.classList.contains('menu-open')) setMenu(false); });
  }

  /* ---------- reveal on scroll + count-up ---------- */
  var reveals = $$('[data-reveal]');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add('is-in'); });

  var counters = $$('[data-count]');
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    var nf = function (v, dec) { return new Intl.NumberFormat(html.lang, { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(v); };
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, txt = el.textContent, m = txt.match(/[\d.,]+/);
        if (!m) return;
        var pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length);
        var to = parseFloat(el.getAttribute('data-count')), dec = +(el.getAttribute('data-decimals') || 0), t0 = performance.now(), dur = 1600;
        var tick = function (now) {
          var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + nf(to * e, dec) + post;
          if (p < 1) requestAnimationFrame(tick); else el.textContent = txt;
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- hero slideshow (Ken Burns) ---------- */
  var hero = $('[data-hero]');
  if (hero) {
    var slides = $$('[data-slide]', hero), bars = $$('.hero__bar', hero), idx = 0, timer = null;
    var show = $('[data-slideshow]', hero), interval = +(show.getAttribute('data-interval') || 7000);
    var captions = JSON.parse(($('[data-captions]', hero) || { textContent: '[]' }).textContent);
    var countEl = $('[data-slide-count]', hero), capEl = $('[data-slide-caption]', hero), toggle = $('[data-slide-toggle]', hero);
    var paused = reduce, visible = true;
    hero.style.setProperty('--slide-ms', interval + 'ms');
    var load = function (slide) {
      $$('[data-srcset],[data-src]', slide).forEach(function (el) {
        if (el.hasAttribute('data-srcset')) { el.setAttribute('srcset', el.getAttribute('data-srcset')); el.removeAttribute('data-srcset'); }
        if (el.hasAttribute('data-src')) { el.setAttribute('src', el.getAttribute('data-src')); el.removeAttribute('data-src'); }
      });
    };
    var restartBar = function (b) { b.classList.remove('is-active'); void b.offsetWidth; b.classList.add('is-active'); };
    var go = function (n) {
      var prev = slides[idx];
      idx = (n + slides.length) % slides.length;
      var next = slides[idx];
      load(next);
      load(slides[(idx + 1) % slides.length]);
      if (prev !== next) {
        prev.classList.remove('is-active'); prev.classList.add('is-leaving'); prev.setAttribute('aria-hidden', 'true');
        setTimeout(function () { prev.classList.remove('is-leaving'); }, 1800);
      }
      next.classList.add('is-active'); next.removeAttribute('aria-hidden');
      bars.forEach(function (b, i) { b.classList.toggle('is-done', i < idx); if (i !== idx) b.classList.remove('is-active'); });
      if (bars[idx]) restartBar(bars[idx]);
      if (countEl) countEl.textContent = pad(idx + 1) + ' / ' + pad(slides.length);
      if (capEl) capEl.textContent = captions[idx] || '';
    };
    var schedule = function () {
      clearTimeout(timer);
      if (!paused && visible && !d.hidden) timer = setTimeout(function () { go(idx + 1); schedule(); }, interval);
    };
    var setPaused = function (p, initial) {
      paused = p;
      hero.classList.toggle('is-paused', p);
      if (toggle) toggle.setAttribute('aria-label', toggle.getAttribute(p ? 'data-label-play' : 'data-label-pause'));
      if (!p && !initial && bars[idx]) restartBar(bars[idx]);
      schedule();
    };
    if (toggle) toggle.addEventListener('click', function () { setPaused(!paused); });
    d.addEventListener('visibilitychange', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; schedule(); }, { threshold: 0.1 }).observe(hero);
    }
    window.addEventListener('load', function () { setTimeout(function () { load(slides[1] || slides[0]); }, 800); });
    setPaused(paused, true);
  }

  /* ---------- quick booking (home hero) ---------- */
  var qb = $('[data-quickbook]');
  if (qb && MK.Calendar && MK.date) {
    var T = (MK.data && MK.data.t) || {};
    var inEl = $('#qb-checkin', qb), outEl = $('#qb-checkout', qb), pop = $('[data-qb-pop]', qb);
    var hint = $('[data-qb-hint]', qb), host = $('[data-qb-calendar]', qb), cal = null;
    var btns = $$('[data-qb-open]', qb);
    var placeholder = btns[0] ? btns[0].textContent : '';
    inEl.hidden = outEl.hidden = true;
    btns.forEach(function (b) {
      var which = b.getAttribute('data-qb-open');
      b.hidden = false; b.id = 'qb-btn-' + which; b.classList.add('is-empty');
      var lab = $('label[for="qb-' + which + '"]', qb); if (lab) lab.setAttribute('for', b.id);
      b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () { open(); });
    });
    var setText = function (which, val) {
      var b = $('[data-qb-open="' + which + '"]', qb), span = $('[data-qb-text="' + which + '"]', qb);
      span.textContent = val ? MK.date.fmt(val, { weekday: 'short', day: 'numeric', month: 'short' }) : (which === 'checkout' && !val ? '—' : placeholder);
      b.classList.toggle('is-empty', !val);
    };
    var onDoc = function (e) { if (!qb.contains(e.target)) close(); };
    var onKey = function (e) { if (e.key === 'Escape') { close(); btns[0].focus(); } };
    var open = function () {
      pop.hidden = false;
      btns.forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
      if (!cal) {
        cal = new MK.Calendar(host, {
          months: function () { return window.innerWidth < 820 ? 1 : 2; },
          start: inEl.value, end: outEl.value,
          onHint: function (h) { hint.textContent = h; },
          onChange: function (r) {
            inEl.value = r.start || ''; outEl.value = r.end || '';
            setText('checkin', r.start); setText('checkout', r.end);
            if (r.start && r.end) setTimeout(close, 380);
          }
        });
      }
      var focusDay = $('.cal__day[tabindex="0"]', host);
      if (focusDay) focusDay.focus({ preventScroll: true });
      setTimeout(function () { d.addEventListener('click', onDoc); }, 0);
      d.addEventListener('keydown', onKey);
    };
    var close = function () {
      pop.hidden = true;
      btns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      d.removeEventListener('click', onDoc); d.removeEventListener('keydown', onKey);
    };
    $('[data-qb-close]', qb).addEventListener('click', close);
    qb.addEventListener('submit', function (e) {
      if (!inEl.value || !outEl.value) { e.preventDefault(); open(); }
    });
  }

  /* ---------- reviews carousel ---------- */
  var car = $('[data-carousel]');
  if (car) {
    var track = $('[data-carousel-track]', car), items = $$('[data-carousel-slide]', car), dots = $$('[data-carousel-dots] span', car);
    var cnt = $('[data-carousel-count]'), prevB = $('[data-carousel-prev]'), nextB = $('[data-carousel-next]');
    var current = 0;
    var step = function () { return items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth; };
    var goTo = function (i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      var target = items[i].offsetLeft - items[0].offsetLeft;
      track.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' });
      // fallback for environments where smooth scrolling does not run
      setTimeout(function () { if (Math.abs(track.scrollLeft - target) > 2) track.scrollTo({ left: target, behavior: 'auto' }); }, 900);
    };
    var sync = function () {
      var i = Math.round(track.scrollLeft / step());
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) i = items.length - 1;
      current = Math.max(0, Math.min(items.length - 1, i));
      dots.forEach(function (dot, k) { dot.classList.toggle('is-active', k === current); });
      if (cnt) cnt.textContent = pad(current + 1) + ' / ' + pad(items.length);
      if (prevB) prevB.disabled = current === 0;
      if (nextB) nextB.disabled = current === items.length - 1;
    };
    var raf = 0;
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
    if (prevB) prevB.addEventListener('click', function () { goTo(current - 1); });
    if (nextB) nextB.addEventListener('click', function () { goTo(current + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
    });
    if (prevB) prevB.disabled = true;
  }

  /* ---------- nearby places ---------- */
  var places = $$('[data-place]');
  if (places.length) {
    var activate = function (p) { places.forEach(function (x) { x.classList.toggle('is-active', x === p); }); };
    places.forEach(function (p) {
      p.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) activate(p); });
      p.addEventListener('focus', function () { activate(p); });
      p.addEventListener('click', function () { activate(p); });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(p); } });
    });
  }

  /* ---------- lightbox ---------- */
  var lb = $('[data-lightbox]');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = $('[data-lb-img]', lb), lbCap = $('[data-lb-caption]', lb), lbCount = $('[data-lb-count]', lb);
    var group = [], at = 0, opener = null;
    var countTpl = lb.getAttribute('data-count-tpl') || '{i} / {n}';
    var render = function () {
      var a = group[at];
      lbImg.classList.add('is-loading');
      lbImg.onload = function () { lbImg.classList.remove('is-loading'); };
      lbImg.removeAttribute('srcset');
      lbImg.sizes = '100vw';
      if (a.getAttribute('data-srcset')) lbImg.srcset = a.getAttribute('data-srcset');
      lbImg.src = a.getAttribute('href');
      var thumb = $('img', a);
      lbImg.alt = thumb ? thumb.alt : '';
      lbCap.textContent = a.getAttribute('data-caption') || '';
      lbCount.textContent = countTpl.replace('{i}', at + 1).replace('{n}', group.length);
      [at + 1, at - 1].forEach(function (k) {
        var n = group[(k + group.length) % group.length];
        if (n && n !== a) { var im = new Image(); im.sizes = '100vw'; im.srcset = n.getAttribute('data-srcset') || ''; im.src = n.getAttribute('href'); }
      });
    };
    var openLb = function (name, el) {
      group = $$('a[data-gallery="' + name + '"]');
      at = Math.max(0, group.indexOf(el));
      opener = d.activeElement;
      render();
      lb.showModal();
      html.classList.add('lb-open');
    };
    var move = function (n) { at = (at + n + group.length) % group.length; render(); };
    d.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-gallery]');
      if (a) { e.preventDefault(); openLb(a.getAttribute('data-gallery'), a); return; }
      var b = e.target.closest('[data-open-gallery]');
      if (b) { var name = b.getAttribute('data-open-gallery'); openLb(name, $('a[data-gallery="' + name + '"]')); }
    });
    $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
    $('[data-lb-prev]', lb).addEventListener('click', function () { move(-1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { move(1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    });
    $('[data-lb-stage]', lb).addEventListener('click', function (e) { if (e.target === e.currentTarget) lb.close(); });
    lb.addEventListener('close', function () { html.classList.remove('lb-open'); if (opener && opener.focus) opener.focus({ preventScroll: true }); });
    var sx = null;
    lb.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    lb.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
    });
  }

  /* ---------- rooms filter ---------- */
  var filter = $('[data-filter]');
  if (filter) {
    var cards = $$('.room-card[data-tags]'), status = $('[data-filter-status]');
    var statusTpl = filter.getAttribute('data-status') || '{n}';
    filter.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-filter-value]');
      if (!chip) return;
      var v = chip.getAttribute('data-filter-value'), shown = 0;
      $$('[data-filter-value]', filter).forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      cards.forEach(function (c) {
        var ok = v === 'all' || (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + v + ' ') > -1;
        c.classList.toggle('is-hidden', !ok);
        if (ok) { shown++; c.classList.add('is-in'); }
      });
      if (status) status.textContent = statusTpl.replace('{n}', shown);
    });
  }

  /* ---------- room page: availability calendar + live quote ---------- */
  var av = $('[data-availability]');
  if (av && MK.Calendar && MK.data) {
    var D = MK.data, T2 = D.t;
    var room = D.rooms.filter(function (r) { return r.id === av.getAttribute('data-room'); })[0];
    var card = $('[data-room-quote]'), lines = $('[data-q-lines]', card), bookBtn = $('[data-q-book]', card);
    var qIn = $('[data-q-in]', card), qOut = $('[data-q-out]', card), guests = $('[data-q-guests]', card);
    var sticky = $('[data-sticky-cta]'), stickyLink = sticky && $('[data-sticky-link]', sticky), stickyPrice = sticky && $('.sticky-cta__price', sticky);
    var stickyDefault = stickyPrice ? stickyPrice.innerHTML : '';
    var range = { start: null, end: null };
    var updateLinks = function () {
      var p = new URLSearchParams({ room: room.id, adults: guests.value });
      if (range.start && range.end) { p.set('checkin', range.start); p.set('checkout', range.end); }
      var href = D.bookingUrl + '?' + p.toString();
      bookBtn.href = href;
      if (stickyLink) stickyLink.href = href;
    };
    var update = function (r) {
      range = r;
      qIn.textContent = r.start ? MK.date.fmt(r.start, { weekday: 'short', day: 'numeric', month: 'short' }) : (T2.choose || '');
      qOut.textContent = r.end ? MK.date.fmt(r.end, { weekday: 'short', day: 'numeric', month: 'short' }) : '—';
      if (r.start && r.end) {
        var q = MK.quote(room, r.start, r.end, null, null);
        lines.innerHTML = q.lines.map(function (l) { return '<p class="quote__line"><span>' + l.label + '</span><span>' + MK.money(l.amount) + '</span></p>'; }).join('') +
          '<p class="quote__total"><span>' + T2.total + ' · ' + MK.nights(q.nights) + '</span><b>' + MK.money(q.total) + '</b></p>' +
          '<p class="quote__ota"><span>' + T2.ota + '</span><s>' + MK.money(q.ota) + '</s></p>' +
          '<p class="quote__save">' + MK.tpl(T2.save, { sum: MK.money(q.save) }) + '</p>';
        if (stickyPrice) stickyPrice.innerHTML = '<span>' + MK.nights(q.nights) + '</span> <b>' + MK.money(q.total) + '</b>';
      } else {
        lines.innerHTML = '<p class="quote__empty">' + (r.start ? T2.pickCheckout : lines.getAttribute('data-empty')) + '</p>';
        if (stickyPrice) stickyPrice.innerHTML = stickyDefault;
      }
      updateLinks();
    };
    lines.setAttribute('data-empty', ($('.quote__empty', lines) || {}).textContent || '');
    var calR = null;
    var buildCal = function () { if (!calR) calR = new MK.Calendar(av, { months: function () { return av.clientWidth < 620 ? 1 : 2; }, busy: MK.busy(room), room: room, onChange: update }); };
    if ('IntersectionObserver' in window) {
      var avIo = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { avIo.disconnect(); buildCal(); } }, { rootMargin: '600px 0px' });
      avIo.observe(av);
    } else buildCal();
    guests.addEventListener('change', updateLinks);
    $$('[data-goto-cal]', card).forEach(function (b) {
      b.addEventListener('click', function () {
        buildCal();
        $('#availability').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        var day = $('.cal__day[tabindex="0"]', av);
        if (day) setTimeout(function () { day.focus({ preventScroll: true }); }, reduce ? 0 : 600);
      });
    });
    updateLinks();
  }

  /* ---------- sticky mobile CTA (home: hidden while the hero form is visible) ---------- */
  var stickyCta = $('[data-sticky-cta][data-wait-hero]');
  if (stickyCta && 'IntersectionObserver' in window) {
    var heroForm = $('.qb') || $('[data-hero]');
    new IntersectionObserver(function (en) { stickyCta.classList.toggle('is-hidden', en[0].isIntersecting); }, { threshold: 0 }).observe(heroForm);
  }
})();
