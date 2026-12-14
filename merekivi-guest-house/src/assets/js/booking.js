/* Merekivi: multi-step booking form (demo — nothing is sent anywhere).
   Steps: 1 dates & guests -> 2 room -> 3 extras -> 4 guest details -> 5 review -> thank-you screen. */
(function () {
  'use strict';
  var MK = window.MK, D = MK && MK.data, app = document.querySelector('[data-booking-app]');
  if (!D || !app || !MK.Calendar) return;
  var T = D.t, d = document, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dt = MK.date;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var form = $('[data-booking-form]'), fieldsets = $$('.bstep', form), tabs = $$('[data-step-tab]', app);
  var btnPrev = $('[data-prev]', form), btnNext = $('[data-next]', form), btnSubmit = $('[data-submit]', form);
  var summary = $('[data-summary]'), mbar = $('[data-mbar]'), thanks = $('[data-thanks]');
  var KEY = 'mk-booking-v1';

  var state = { step: 1, maxStep: 1, checkin: '', checkout: '', adults: 2, children: 0, room: '', extras: {}, offer: '', guest: {} };
  try { var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (saved) state = Object.assign(state, saved); } catch (e) { /* ignore */ }

  /* ---------- helpers ---------- */
  var roomById = function (id) { return D.rooms.filter(function (r) { return r.id === id; })[0] || null; };
  var offerById = function (id) { return D.offers.filter(function (o) { return o.id === id; })[0] || null; };
  var nights = function () { return state.checkin && state.checkout ? dt.diff(state.checkin, state.checkout) : 0; };
  var guestsTotal = function () { return (+state.adults || 0) + (+state.children || 0); };
  var datesOk = function () { return dt.valid(state.checkin) && dt.valid(state.checkout) && state.checkin >= dt.today() && state.checkout > state.checkin; };
  var save = function () { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } };
  var guestsText = function () {
    var s = state.adults + ' ' + MK.plural(+state.adults, T.adults);
    if (+state.children) s += ', ' + state.children + ' ' + MK.plural(+state.children, T.children);
    return s;
  };
  var rangeText = function () {
    if (!datesOk()) return '—';
    return dt.fmt(state.checkin, { day: 'numeric', month: 'short' }) + ' – ' + dt.fmt(state.checkout, { day: 'numeric', month: 'short', year: 'numeric' });
  };

  /* ---------- URL parameters (from hero form, room pages, offers) ---------- */
  var q = new URLSearchParams(location.search);
  if (['checkin', 'checkout', 'room', 'offer', 'adults'].some(function (k) { return q.has(k); })) {
    var ci = q.get('checkin'), co = q.get('checkout');
    if (dt.valid(ci) && dt.valid(co) && co > ci && ci >= dt.today()) { state.checkin = ci; state.checkout = co; }
    if (q.get('adults')) state.adults = Math.min(4, Math.max(1, parseInt(q.get('adults'), 10) || 2));
    if (q.has('room') && roomById(q.get('room'))) state.room = q.get('room');
    if (q.has('offer')) {
      var of = offerById(q.get('offer'));
      state.offer = of ? of.id : '';
      if (of) {
        state.extras = {};
        if (of.room) state.room = of.room;
        (of.include || []).forEach(function (id) { state.extras[id] = id === 'bikes' ? Math.max(2, guestsTotal()) : true; });
      }
    }
    // jump to extras only if the requested room really fits these dates and guests; otherwise let the guest pick a room
    var r0 = roomById(state.room);
    var roomOk = !!(r0 && datesOk() && guestsTotal() <= r0.guests && MK.isFree(r0, state.checkin, state.checkout));
    state.step = datesOk() ? (roomOk ? 3 : 2) : 1;
    state.maxStep = state.step;
    history.replaceState(null, '', location.pathname);
  }
  if (state.step > 1 && !datesOk()) state.step = state.maxStep = 1;

  /* ---------- step 1: calendar + guests ---------- */
  var calHost = $('[data-booking-calendar]', form);
  var offer0 = offerById(state.offer);
  var view = offer0 && offer0.minDaysAhead && !state.checkin ? dt.addDays(dt.today(), offer0.minDaysAhead) : null;
  var cal = new MK.Calendar(calHost, {
    months: function () { return calHost.clientWidth < 640 ? 1 : 2; },
    start: state.checkin, end: state.checkout, view: view,
    onChange: function (r) {
      state.checkin = r.start || ''; state.checkout = r.end || '';
      if (!r.end) state.maxStep = 1;
      clearError(1); update();
    }
  });

  $$('[data-stepper]', form).forEach(function (wrap) {
    var input = $('input', wrap), dec = $('[data-step-dec]', wrap), inc = $('[data-step-inc]', wrap);
    var sync = function () {
      var v = +input.value, min = +input.min, max = +input.max;
      dec.disabled = v <= min; inc.disabled = v >= max;
    };
    var setV = function (v) {
      v = Math.max(+input.min, Math.min(+input.max, v));
      input.value = v; sync();
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };
    dec.addEventListener('click', function () { setV(+input.value - 1); });
    inc.addEventListener('click', function () { setV(+input.value + 1); });
    wrap.syncStepper = sync;
    sync();
  });

  var fAdults = $('#f-adults', form), fChildren = $('#f-children', form);
  fAdults.value = state.adults; fChildren.value = state.children;
  fAdults.addEventListener('change', function () { state.adults = +fAdults.value; update(); });
  fChildren.addEventListener('change', function () { state.children = +fChildren.value; update(); });

  /* ---------- step 2: rooms ---------- */
  var opts = $$('[data-room-opt]', form);
  opts.forEach(function (label) {
    var input = $('input', label);
    input.checked = input.value === state.room;
    input.addEventListener('change', function () {
      state.room = input.value;
      var of = offerById(state.offer);
      if (of && of.room && of.room !== state.room) { state.offer = ''; }
      clearError(2); update();
    });
  });
  var roomStatus = function (room) {
    if (guestsTotal() > room.guests) return { ok: false, text: MK.tpl(T.capacity, { n: room.guests }), reason: 'capacity' };
    if (!datesOk()) return { ok: true, text: '' };
    return MK.isFree(room, state.checkin, state.checkout) ? { ok: true, text: T.available } : { ok: false, text: T.unavailable, reason: 'busy' };
  };

  /* ---------- step 3: extras ---------- */
  var extraInputs = $$('[data-extra]', form);
  extraInputs.forEach(function (input) {
    var id = input.getAttribute('data-extra');
    if (input.type === 'checkbox') {
      input.checked = !!state.extras[id];
      input.addEventListener('change', function () { state.extras[id] = input.checked; update(); });
    } else {
      input.value = +state.extras[id] || 0;
      input.addEventListener('change', function () { state.extras[id] = +input.value; update(); });
    }
  });

  /* ---------- step 4: guest ---------- */
  var gFields = ['firstName', 'lastName', 'email', 'phone', 'country', 'arrival', 'comment'];
  gFields.forEach(function (name) {
    var el = $('#g-' + name, form);
    if (!el) return;
    if (state.guest[name]) el.value = state.guest[name];
    else if (el.tagName === 'SELECT') state.guest[name] = el.value;
    el.addEventListener('input', function () { state.guest[name] = el.value; save(); if (el.closest('.field').classList.contains('is-invalid')) validateField(name); });
    el.addEventListener('change', function () { state.guest[name] = el.value; save(); });
    el.addEventListener('blur', function () { if (el.value) validateField(name); });
  });
  var rules = {
    firstName: function (v) { return v.trim().length >= 2; },
    lastName: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    phone: function (v) { return /^\+?[\d\s()-]{7,20}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7; }
  };
  function validateField(name) {
    var el = $('#g-' + name, form), field = el.closest('.field'), ok = rules[name](el.value);
    field.classList.toggle('is-invalid', !ok);
    field.classList.toggle('is-valid', ok);
    el.setAttribute('aria-invalid', String(!ok));
    $('#err-' + name, form).textContent = ok ? '' : T.err[name];
    return ok;
  }

  /* ---------- offer banner ---------- */
  var banner = $('[data-offer-banner]', form);
  $('[data-offer-remove]', banner).addEventListener('click', function () {
    var of = offerById(state.offer);
    if (of) (of.include || []).forEach(function (id) { delete state.extras[id]; });
    state.offer = '';
    syncExtrasInputs(); update();
  });
  function syncExtrasInputs() {
    extraInputs.forEach(function (input) {
      var id = input.getAttribute('data-extra');
      if (input.type === 'checkbox') input.checked = !!state.extras[id];
      else { input.value = +state.extras[id] || 0; var w = input.closest('[data-stepper]'); if (w && w.syncStepper) w.syncStepper(); }
    });
  }

  /* ---------- errors ---------- */
  function setError(step, msg) { var el = $('[data-error]', fieldsets[step - 1]); if (el) el.textContent = msg || ''; }
  function clearError(step) { setError(step, ''); }

  function validateStep(step) {
    if (step === 1) {
      if (!datesOk()) { setError(1, T.err.dates); return false; }
    }
    if (step === 2) {
      var room = roomById(state.room);
      if (!room) { setError(2, T.err.room); return false; }
      var st = roomStatus(room);
      if (!st.ok) { setError(2, st.reason === 'capacity' ? T.err.capacity : T.err.roomBusy); return false; }
    }
    if (step === 4) {
      var bad = ['firstName', 'lastName', 'email', 'phone'].filter(function (n) { return !validateField(n); });
      if (bad.length) { setError(4, T.err.fix); $('#g-' + bad[0], form).focus(); return false; }
    }
    if (step === 5) {
      var agree = $('[data-agree]', form), ok = agree.checked;
      agree.closest('.check').classList.toggle('is-invalid', !ok);
      agree.setAttribute('aria-invalid', String(!ok));
      $('[data-agree-error]', form).textContent = ok ? '' : T.err.agree;
      if (!ok) { agree.focus(); return false; }
    }
    clearError(step);
    return true;
  }

  /* ---------- navigation ---------- */
  function goTo(step, focus) {
    state.step = step;
    state.maxStep = Math.max(state.maxStep, step);
    fieldsets.forEach(function (fs, i) { fs.hidden = i !== step - 1; });
    tabs.forEach(function (li, i) {
      var n = i + 1, b = $('button', li);
      li.classList.toggle('is-current', n === step);
      li.classList.toggle('is-done', n < step || (n <= state.maxStep && n !== step));
      b.disabled = n > state.maxStep;
      if (n === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    btnPrev.hidden = step === 1;
    btnNext.hidden = step === 5;
    btnSubmit.hidden = step !== 5;
    if (step === 5) renderReview();
    update();
    save();
    if (focus) {
      var fs = fieldsets[step - 1];
      fs.setAttribute('tabindex', '-1');
      fs.focus({ preventScroll: true });
      var top = app.getBoundingClientRect().top + window.scrollY - 90;
      if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  btnNext.addEventListener('click', function () { if (validateStep(state.step)) goTo(state.step + 1, true); });
  btnPrev.addEventListener('click', function () { goTo(state.step - 1, true); });
  tabs.forEach(function (li, i) {
    $('button', li).addEventListener('click', function () {
      var n = i + 1;
      if (n === state.step || n > state.maxStep) return;
      for (var s = 1; s < n; s++) if (!validateStep(s)) { goTo(s, true); return; }
      goTo(n, true);
    });
  });
  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && state.step < 5) { e.preventDefault(); btnNext.click(); }
  });

  /* ---------- live update: rooms, extras, summary ---------- */
  function update() {
    var n = nights(), room = roomById(state.room), of = offerById(state.offer);
    // step 1 summary
    $('[data-sum-in]', form).textContent = state.checkin ? dt.fmt(state.checkin, { weekday: 'short', day: 'numeric', month: 'long' }) : '—';
    $('[data-sum-out]', form).textContent = state.checkout ? dt.fmt(state.checkout, { weekday: 'short', day: 'numeric', month: 'long' }) : '—';
    $('[data-sum-nights]', form).textContent = n > 0 ? MK.nights(n) : '';
    // step 2 room options
    opts.forEach(function (label) {
      var r = roomById(label.getAttribute('data-room-opt')), st = roomStatus(r), input = $('input', label);
      var stEl = $('[data-opt-status]', label), priceEl = $('[data-opt-price]', label), perEl = $('[data-opt-per]', label);
      stEl.textContent = st.text; stEl.className = 'room-opt__status' + (st.text ? (st.ok ? ' is-ok' : ' is-no') : '');
      label.classList.toggle('is-disabled', !st.ok);
      input.disabled = !st.ok && input.value !== state.room;
      if (datesOk()) {
        var qq = MK.quote(r, state.checkin, state.checkout, null, of && of.room === r.id ? of : (of && !of.room ? of : null));
        priceEl.textContent = MK.money(qq.roomSum - qq.discount);
        perEl.textContent = MK.tpl(T.nightsFor, { n: n, nights: MK.plural(n, T.nights) });
      }
    });
    // step 3 extras
    $$('[data-extra-row]', form).forEach(function (row) {
      var id = row.getAttribute('data-extra-row');
      var inPkg = !!(of && (of.include || []).indexOf(id) > -1);
      $('[data-extra-offer]', row) && ($('[data-extra-offer]', row).hidden = !inPkg);
      if (id === 'pet') row.hidden = state.room === 'suite';
      if (id === 'sauna') { var inp = $('input', row); if (inp) { inp.max = Math.max(1, n || 1); if (+inp.value > +inp.max) { inp.value = inp.max; state.extras.sauna = +inp.max; } var w = row.querySelector('[data-stepper]'); if (w && w.syncStepper) w.syncStepper(); } }
    });
    if (state.room === 'suite' && state.extras.pet) state.extras.pet = 0;
    // offer banner
    if (of) {
      var stt = MK.offerStatus(of, state.checkin, state.checkout);
      banner.hidden = false;
      $('[data-offer-name]', banner).textContent = MK.tpl(T.offer.applied, { name: of.name });
      $('[data-offer-text]', banner).textContent = stt ? stt.text : '';
    } else banner.hidden = true;
    renderSummary();
    save();
  }

  function currentQuote() {
    var room = roomById(state.room);
    if (!room || !datesOk()) return null;
    return MK.quote(room, state.checkin, state.checkout, state.extras, offerById(state.offer));
  }

  function linesHtml(qq) {
    var h = qq.lines.map(function (l) { return '<p class="quote__line"><span>' + l.label + '</span><span>' + MK.money(l.amount) + '</span></p>'; }).join('');
    if (qq.discount) h += '<p class="quote__line quote__line--disc"><span>' + esc(qq.discLabel) + '</span><span>−' + MK.money(qq.discount) + '</span></p>';
    h += qq.extras.map(function (x) {
      return '<p class="quote__line' + (x.free ? ' quote__line--disc' : '') + '"><span>' + esc(x.label) + '</span><span>' + (x.free ? '<s>' + MK.money(x.full) + '</s> 0 €' : MK.money(x.amount)) + '</span></p>';
    }).join('');
    return h;
  }

  function renderSummary() {
    var room = roomById(state.room), qq = currentQuote();
    var media = $('[data-sum-media]', summary);
    if (room && media.getAttribute('data-room') !== room.id) {
      media.setAttribute('data-room', room.id);
      media.innerHTML = '<img src="' + room.img + '" alt="" width="760" height="428">';
    }
    $('[data-sum-room]', summary).textContent = room ? room.name : '—';
    $('[data-sum-dates]', summary).textContent = datesOk() ? rangeText() + ' · ' + MK.nights(nights()) : '—';
    $('[data-sum-guests]', summary).textContent = guestsText();
    var totalEl = $('[data-sum-total]', summary), saveEl = $('[data-sum-save]', summary), linesEl = $('[data-sum-lines]', summary);
    if (qq) {
      linesEl.innerHTML = linesHtml(qq);
      totalEl.textContent = MK.money(qq.total);
      saveEl.hidden = !(qq.save > 0);
      saveEl.textContent = MK.tpl(T.save, { sum: MK.money(qq.save) }) + ' · ' + T.ota + ': ' + MK.money(qq.ota);
    } else {
      linesEl.innerHTML = '';
      totalEl.textContent = '—';
      saveEl.hidden = true;
    }
    $('[data-mbar-total]', mbar).textContent = qq ? MK.money(qq.total) : '—';
    $('[data-mbar-nights]', mbar).textContent = datesOk() ? rangeText() : T.pickDatesFirst;
  }

  function reviewRows(withEdit) {
    var qq = currentQuote(), room = roomById(state.room), g = state.guest, R = T.review;
    var row = function (k, v, step) {
      return '<div class="review-row"><p class="review-row__k">' + k + '</p><div class="review-row__v">' + v + '</div>' +
        (withEdit && step ? '<button type="button" class="review-row__edit" data-edit="' + step + '">' + R.edit + '</button>' : '') + '</div>';
    };
    var ex = qq && qq.extras.length ? qq.extras.map(function (x) { return esc(x.label) + ' — ' + (x.free ? '0 €' : MK.money(x.amount)); }).join('<br>') : R.none;
    var h = row(R.dates, esc(rangeText()) + '<small>' + MK.nights(nights()) + ' · ' + T.checkin + ' 15:00, ' + T.checkout + ' 12:00</small>', 1) +
      row(R.room, esc(room ? room.name : '—') + (state.offer ? '<small>' + esc(MK.tpl(T.offer.applied, { name: offerById(state.offer).name })) + '</small>' : ''), 2) +
      row(R.guests, esc(guestsText()), 1) +
      row(R.extras, ex, 3) +
      row(R.guest, esc((g.firstName || '') + ' ' + (g.lastName || '')) + '<small>' + esc(g.email || '') + ' · ' + esc(g.phone || '') + '<br>' + esc(g.country || '') + ' · ' + esc(g.arrival || '') + (g.comment ? '<br>“' + esc(g.comment) + '”' : '') + '</small>', 4);
    if (qq) h += '<div class="review-row review-row--total"><p class="review-row__k">' + R.total + '</p><div class="review-row__v">' + MK.money(qq.total) + '</div></div>';
    return h;
  }
  function renderReview() { $('[data-review]', form).innerHTML = reviewRows(true); }
  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-edit]');
    if (b) goTo(+b.getAttribute('data-edit'), true);
  });

  /* ---------- mobile summary bar ---------- */
  $('[data-mbar-toggle]', mbar).addEventListener('click', function () {
    var open = !summary.classList.contains('is-open');
    summary.classList.toggle('is-open', open);
    mbar.classList.toggle('is-open', open);
    if (open) summary.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  mbar.removeAttribute('aria-hidden');
  $('[data-mbar-toggle]', mbar).removeAttribute('tabindex');

  /* ---------- submit -> thank you ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    for (var s = 1; s <= 5; s++) if (!validateStep(s)) { goTo(s, true); return; }
    var no = 'MK-' + state.checkin.replace(/-/g, '').slice(2) + '-' + String(Math.floor(100 + Math.random() * 900));
    $('[data-thanks-no]', thanks).textContent = no;
    $('[data-thanks-title]', thanks).textContent = MK.tpl(T.thanksName, { name: (state.guest.firstName || '').trim() });
    $('[data-thanks-summary]', thanks).innerHTML = reviewRows(false);
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Merekivi//Demo//' + MK.lang.toUpperCase(), 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + no + '@merekivi.demo', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''),
      'DTSTART;VALUE=DATE:' + state.checkin.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + state.checkout.replace(/-/g, ''),
      'SUMMARY:' + T.icsTitle, 'LOCATION:' + (D.address || '').replace(/,/g, '\\,'),
      'DESCRIPTION:' + MK.tpl(T.icsDesc, { no: no, in: '15:00', out: '12:00' }).replace(/,/g, '\\,'),
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var link = $('[data-ics]', thanks);
    try { link.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); } catch (err) { link.hidden = true; }
    app.hidden = true;
    thanks.hidden = false;
    try { sessionStorage.removeItem(KEY); } catch (err) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'auto' });
    thanks.focus({ preventScroll: true });
  });

  /* ---------- init ---------- */
  goTo(state.step, false);
  void cal;
})();
