/* Merekivi: dates, prices, fictional availability and the date-range calendar.
   Shared by the home page (quick booking), room pages and the booking form. No dependencies. */
(function () {
  'use strict';
  var MK = window.MK = window.MK || {};
  var dataEl = document.getElementById('mk-data');
  MK.data = dataEl ? JSON.parse(dataEl.textContent) : null;
  MK.lang = document.documentElement.lang || 'ru';
  var LOCALE = { ru: 'ru-RU', et: 'et-EE', en: 'en-GB' }[MK.lang] || MK.lang;
  MK.locale = LOCALE;

  /* ---------- dates: 'YYYY-MM-DD' strings, computed in UTC (no DST surprises) ---------- */
  var DAY = 864e5;
  function iso(d) { return d.toISOString().slice(0, 10); }
  function parse(s) { var p = String(s).split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function addDays(s, n) { return iso(new Date(parse(s).getTime() + n * DAY)); }
  function diff(a, b) { return Math.round((parse(b) - parse(a)) / DAY); }
  function today() { var n = new Date(); return iso(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()))); }
  function valid(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(parse(s).getTime()); }
  function fmt(s, opts) { return new Intl.DateTimeFormat(LOCALE, Object.assign({ timeZone: 'UTC' }, opts || { day: 'numeric', month: 'short' })).format(parse(s)); }
  function monthStart(s) { return s.slice(0, 8) + '01'; }
  function addMonths(s, n) { var d = parse(s); return iso(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1))); }
  MK.date = { iso: iso, parse: parse, addDays: addDays, diff: diff, today: today, valid: valid, fmt: fmt };

  /* ---------- words & money ---------- */
  var nf = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  MK.money = function (n) { return nf.format(Math.round(n)); };
  var pr = new Intl.PluralRules(MK.lang);
  MK.plural = function (n, forms) { return forms[pr.select(n)] || forms.other || forms.many; };
  MK.tpl = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); };
  MK.nights = function (n) { return n + ' ' + MK.plural(n, MK.data.t.nights); };

  /* ---------- fictional but stable occupancy (same on every visit) ---------- */
  function seed(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var busyCache = {};
  MK.busy = function (room) {
    if (busyCache[room.id]) return busyCache[room.id];
    // days are counted from 1970-01-01 (a Thursday); the sequence always starts on 2026-01-01, so it is stable
    var r = rng(seed('merekivi:' + room.id)), set = {};
    var day = Date.UTC(2026, 0, 1) / DAY, end = Math.min(Date.UTC(2028, 11, 31), parse(today()).getTime() + 430 * DAY) / DAY;
    while (day < end) {
      var dow = (day + 4) % 7;
      var p = room.occupancy * (dow === 5 || dow === 6 ? 1.8 : 0.5);
      if (r() < p) {
        var len = 1 + Math.floor(r() * (dow === 5 ? 2 : 4));
        for (var i = 0; i < len; i++) { set[iso(new Date(day * DAY))] = 1; day++; }
        day += Math.floor(r() * 2);
      } else day++;
    }
    return (busyCache[room.id] = set);
  };
  MK.isFree = function (room, a, b) {
    var busy = MK.busy(room);
    for (var d = a; d < b; d = addDays(d, 1)) if (busy[d]) return false;
    return true;
  };

  /* ---------- prices ---------- */
  MK.nightRate = function (room, date) {
    var P = MK.data.pricing, dow = parse(date).getUTCDay(), md = date.slice(5);
    var rate = P.weekendNights.indexOf(dow) > -1 ? room.rate.weekend : room.rate.weekday;
    for (var i = 0; i < P.seasons.length; i++) {
      var s = P.seasons[i];
      if (md >= s.from && md <= s.to) return Math.round(rate * s.k);
    }
    return rate;
  };
  MK.offerStatus = function (offer, a, b) {
    if (!offer) return null;
    var n = a && b ? diff(a, b) : 0, t = MK.data.t.offer;
    if (offer.minDaysAhead) {
      var from = addDays(today(), offer.minDaysAhead);
      return a && a >= from ? { ok: true, text: t.early } : { ok: false, text: MK.tpl(t.earlyNo, { date: fmt(from, { day: 'numeric', month: 'long' }) }) };
    }
    if (!n && offer.minNights) return { ok: true, text: MK.tpl(t.minNights, { n: offer.minNights }) };
    if (n && n < offer.minNights) return { ok: false, text: MK.tpl(t.minNights, { n: offer.minNights }) };
    if (offer.freeNightEvery) {
      if (n >= offer.freeNightEvery) return { ok: true, text: t.familyOk };
      return { ok: true, text: MK.tpl(t.familyMore, { n: MK.nights(offer.freeNightEvery - (n || 0)) }) };
    }
    return { ok: true, text: t.romantic };
  };
  /** Full quote for a stay. sel = { extraId: true | number }, offer = offer object or null */
  MK.quote = function (room, a, b, sel, offer) {
    var D = MK.data, n = diff(a, b), nights = [], groups = {}, roomSum = 0;
    for (var i = 0; i < n; i++) {
      var day = addDays(a, i), rate = MK.nightRate(room, day);
      nights.push(rate); roomSum += rate;
      groups[rate] = (groups[rate] || 0) + 1;
    }
    var lines = Object.keys(groups).map(Number).sort(function (x, y) { return x - y; }).map(function (rate) {
      return { label: groups[rate] + ' × ' + MK.money(rate), amount: groups[rate] * rate };
    });
    if (offer && offer.room && offer.room !== room.id) offer = null;
    var status = MK.offerStatus(offer, a, b), discount = 0, discLabel = '';
    if (offer && status && status.ok && n >= (offer.minNights || 1)) {
      if (offer.freeNightEvery && n >= offer.freeNightEvery) {
        var free = Math.floor(n / offer.freeNightEvery);
        discount += nights.slice().sort(function (x, y) { return x - y; }).slice(0, free).reduce(function (s, x) { return s + x; }, 0);
        discLabel = D.t.freeNight + (free > 1 ? ' × ' + free : '');
      }
      if (offer.roomDiscount) { discount += Math.round(roomSum * offer.roomDiscount); discLabel = D.t.discount + ' ' + Math.round(offer.roomDiscount * 100) + '%'; }
    }
    var extras = [], extrasSum = 0, applied = offer && status && status.ok;
    D.extras.forEach(function (e) {
      if (e.included || !sel || !sel[e.id]) return;
      var qty = sel[e.id] === true ? 1 : +sel[e.id];
      if (!qty) return;
      var amount = e.unit === 'night' ? e.price * n * qty : e.unit === 'item-night' ? e.price * n * qty : e.price * qty;
      var isFree = !!(applied && offer.include && offer.include.indexOf(e.id) > -1);
      extras.push({ id: e.id, label: e.name + (qty > 1 ? ' × ' + qty : ''), amount: isFree ? 0 : amount, full: amount, free: isFree });
      if (!isFree) extrasSum += amount;
    });
    var total = roomSum - discount + extrasSum;
    var ota = Math.round(roomSum * D.pricing.otaMarkup) + extrasSum + extras.reduce(function (s, x) { return s + (x.free ? x.full : 0); }, 0);
    return { nights: n, lines: lines, roomSum: roomSum, discount: discount, discLabel: discLabel, extras: extras, extrasSum: extrasSum, total: total, ota: ota, save: Math.max(0, ota - total), offerStatus: status };
  };

  /* ---------- calendar component ----------
     new MK.Calendar(host, { months: n | () => n, busy: {date:1}, room, start, end, min, onChange, onHint }) */
  var uid = 0;
  function Calendar(host, o) {
    this.host = host; this.o = o || {};
    this.id = 'cal' + (++uid);
    this.min = this.o.min || today();
    this.start = valid(this.o.start) ? this.o.start : null;
    this.end = valid(this.o.end) ? this.o.end : null;
    this.view = monthStart(this.o.view || this.start || this.min);
    this.focus = this.start || this.min;
    this.hover = null;
    var self = this;
    host.addEventListener('click', function (e) { self.click(e); });
    host.addEventListener('keydown', function (e) { self.key(e); });
    host.addEventListener('mouseover', function (e) { self.over(e); });
    host.addEventListener('mouseleave', function () { if (self.hover) { self.hover = null; self.paintHover(); } });
    var w = window.innerWidth;
    window.addEventListener('resize', function () { if (window.innerWidth !== w) { w = window.innerWidth; self.render(); } });
    this.render();
  }
  Calendar.prototype.monthsCount = function () { var m = this.o.months; return typeof m === 'function' ? m() : (m || 2); };
  Calendar.prototype.t = function () { return (MK.data && MK.data.t) || {}; };
  Calendar.prototype.maxEnd = function () {
    // first busy night after start = the latest possible check-out
    if (!this.start || !this.o.busy) return null;
    for (var d = this.start, i = 0; i < 400; i++, d = addDays(d, 1)) if (this.o.busy[d]) return d;
    return null;
  };
  Calendar.prototype.render = function () {
    var T = this.t(), months = this.monthsCount(), t0 = today(), maxEnd = this.maxEnd();
    var picking = this.start && !this.end;
    var html = '<div class="cal" style="--months:' + months + '"><div class="cal__head">' +
      '<button type="button" class="cal__nav" data-cal-prev aria-label="' + (T.prevMonth || '') + '"' + (this.view <= monthStart(this.min) ? ' disabled' : '') + '><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg></button>' +
      '<p class="cal__hint" aria-live="polite">' + this.hintText() + '</p>' +
      '<button type="button" class="cal__nav" data-cal-next aria-label="' + (T.nextMonth || '') + '"' + (this.view >= addMonths(monthStart(t0), 18) ? ' disabled' : '') + '><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>' +
      '</div><div class="cal__months">';
    var dows = '';
    for (var k = 0; k < 7; k++) dows += '<span class="cal__dow" aria-hidden="true">' + fmt(addDays('2024-01-01', k), { weekday: 'short' }).replace('.', '') + '</span>';
    for (var m = 0; m < months; m++) {
      var first = addMonths(this.view, m), lead = (parse(first).getUTCDay() + 6) % 7, next = addMonths(first, 1);
      var mName = fmt(first, { month: 'long' });
      html += '<div class="cal__month"><p class="cal__title" id="' + this.id + '-m' + m + '">' + mName.charAt(0).toUpperCase() + mName.slice(1) + ' ' + parse(first).getUTCFullYear() + '</p>' +
        '<div class="cal__grid" role="group" aria-labelledby="' + this.id + '-m' + m + '">' + dows;
      for (var e = 0; e < lead; e++) html += '<span aria-hidden="true"></span>';
      for (var d = first; d < next; d = addDays(d, 1)) html += this.dayHtml(d, t0, maxEnd, picking);
      html += '</div></div>';
    }
    html += '</div><p class="cal__msg" role="status"></p></div>';
    this.host.innerHTML = html;
  };
  Calendar.prototype.dayHtml = function (d, t0, maxEnd, picking) {
    var T = this.t(), busy = this.o.busy && this.o.busy[d], past = d < this.min, cls = 'cal__day', status = T.free || '';
    var canEnd = picking && d > this.start && (!maxEnd || d <= maxEnd);
    var disabled = past || (busy && !canEnd) || (picking && maxEnd && d > maxEnd);
    if (past) { cls += ' is-past'; status = T.past || ''; }
    else if (busy) { cls += ' is-busy'; status = T.busy || ''; }
    if (picking && maxEnd && d > maxEnd && !past) cls += ' is-blocked';
    if (d === t0) cls += ' is-today';
    var sel = false;
    if (this.start && d === this.start) { cls += ' is-start'; sel = true; }
    if (this.end && d === this.end) { cls += ' is-end'; sel = true; }
    if (this.start && this.end && d > this.start && d < this.end) cls += ' is-range';
    var price = '';
    if (this.o.room && !past && !busy) price = MK.nightRate(this.o.room, d);
    var label = fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + status + (price ? ', ' + MK.money(price) : '') + (sel ? ', ' + (T.selected || '') : '');
    return '<button type="button" class="' + cls + '" data-date="' + d + '" tabindex="' + (d === this.focus ? 0 : -1) + '"' + (sel ? ' aria-pressed="true"' : '') + (disabled ? ' disabled' : '') + '>' +
      '<span class="cal__num" aria-hidden="true">' + parse(d).getUTCDate() + (price ? '<small>' + price + '</small>' : '') + '</span><span class="sr-only">' + label + '</span></button>';
  };
  Calendar.prototype.hintText = function () {
    var T = this.t();
    if (this.start && !this.end) return T.pickCheckout || '';
    if (this.start && this.end) return fmt(this.start, { day: 'numeric', month: 'long' }) + ' → ' + fmt(this.end, { day: 'numeric', month: 'long' }) + ' · ' + MK.nights(diff(this.start, this.end));
    return T.pickCheckin || '';
  };
  Calendar.prototype.msg = function (s) { var el = this.host.querySelector('.cal__msg'); if (el) el.textContent = s || ''; };
  Calendar.prototype.click = function (e) {
    if (e.target.closest('[data-cal-prev]')) { this.view = addMonths(this.view, -1); this.render(); return; }
    if (e.target.closest('[data-cal-next]')) { this.view = addMonths(this.view, 1); this.render(); return; }
    var b = e.target.closest('[data-date]');
    if (!b || b.disabled) return;
    this.pick(b.getAttribute('data-date'));
  };
  Calendar.prototype.pick = function (d) {
    var busy = this.o.busy || {};
    if (!this.start || this.end || d <= this.start) {
      if (busy[d]) { this.msg((this.t().rangeBusy) || ''); return; }
      this.start = d; this.end = null;
    } else {
      var maxEnd = this.maxEnd();
      if (maxEnd && d > maxEnd) { this.msg(this.t().rangeBusy || ''); return; }
      this.end = d;
    }
    this.focus = d; this.hover = null;
    this.render();
    var btn = this.host.querySelector('[data-date="' + d + '"]');
    if (btn) btn.focus({ preventScroll: true });
    if (this.o.onChange) this.o.onChange({ start: this.start, end: this.end });
    if (this.o.onHint) this.o.onHint(this.hintText());
  };
  Calendar.prototype.set = function (a, b) {
    this.start = valid(a) ? a : null; this.end = valid(b) && this.start && b > this.start ? b : null;
    if (this.start) this.view = monthStart(this.start);
    this.focus = this.start || this.min;
    this.render();
  };
  Calendar.prototype.over = function (e) {
    if (!this.start || this.end) return;
    var b = e.target.closest('[data-date]');
    var d = b && !b.disabled ? b.getAttribute('data-date') : null;
    if (d !== this.hover) { this.hover = d; this.paintHover(); }
  };
  Calendar.prototype.paintHover = function () {
    var a = this.start, h = this.hover;
    this.host.querySelectorAll('.cal__day').forEach(function (b) {
      var d = b.getAttribute('data-date');
      b.classList.toggle('is-hover-range', !!(h && a && d > a && d <= h));
    });
  };
  Calendar.prototype.key = function (e) {
    var b = e.target.closest('[data-date]');
    if (!b) return;
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step) return;
    e.preventDefault();
    var d = addDays(b.getAttribute('data-date'), step);
    if (d < this.min) return;
    this.focus = d;
    var last = addMonths(this.view, this.monthsCount());
    if (d < this.view) { this.view = monthStart(d); this.render(); }
    else if (d >= last) { this.view = addMonths(monthStart(d), 1 - this.monthsCount()); this.render(); }
    var target = this.host.querySelector('[data-date="' + d + '"]');
    this.host.querySelectorAll('.cal__day[tabindex="0"]').forEach(function (x) { x.tabIndex = -1; });
    if (target) { target.tabIndex = 0; target.focus(); }
  };
  MK.Calendar = Calendar;
})();
