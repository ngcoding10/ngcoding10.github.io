/* Yu & Me Books
   1. Opening hours and the "open now" sign (New York time)
   2. Events that have already happened hide themselves
   3. Catalogue search on shop.html */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ---------------------------------------------------------------
     From the footer of their website: "Sunday-Wed: 11AM-7PM, Thur-Sat: 11AM-11PM".
     0 = Sunday … 6 = Saturday, 24-hour clock, New York time. Change these when the hours change. */
  var HOURS = {
    0: ['11:00', '19:00'],
    1: ['11:00', '19:00'],
    2: ['11:00', '19:00'],
    3: ['11:00', '19:00'],
    4: ['11:00', '23:00'],
    5: ['11:00', '23:00'],
    6: ['11:00', '23:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 24 || h === 0) return 'midnight';
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + suffix;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  // the day, minute of the day and a sortable "2026-12-07T18:30" stamp, all in New York
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      var hour = +get('hour') % 24, minute = +get('minute');
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: hour * 60 + minute,
        stamp: get('year') + '-' + get('month') + '-' + get('day') + 'T' + pad(hour) + ':' + pad(minute)
      };
    } catch (e) {
      var d = new Date();
      return {
        day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes(),
        stamp: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes())
      };
    }
  }
  var now = nowInNewYork();

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
      }
    }
  });
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. EVENTS --------------------------------------------------------------
     Each event carries data-end="YYYY-MM-DDTHH:MM" (New York time). Once that has passed it is hidden,
     so the list never shows last week's reading. When nothing is left, the Instagram note shows instead. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-end]'), function (el) {
    if (now.stamp > el.getAttribute('data-end')) el.hidden = true;
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-events]'), function (list) {
    var left = list.querySelectorAll('[data-end]:not([hidden])').length;
    var none = document.querySelector('[data-events-none]');
    if (!left) { list.hidden = true; if (none) none.hidden = false; }
  });

  /* 3. CATALOGUE SEARCH ------------------------------------------------------ */
  var main = document.querySelector('[data-catalogue]');
  var input = document.querySelector('[data-search]');
  if (main && input) {
    var count = document.querySelector('[data-count]');
    var empty = document.querySelector('[data-empty]');
    var sections = Array.prototype.slice.call(main.querySelectorAll('.cat'));
    var entries = Array.prototype.slice.call(main.querySelectorAll('.entry'));
    var fold = function (s) {
      s = (s || '').toLowerCase();
      return s.normalize ? s.normalize('NFKD').replace(/[̀-ͯ]/g, '') : s;
    };
    entries.forEach(function (e) { e.setAttribute('data-q', fold(e.textContent.replace(/\s+/g, ' '))); });
    var run = function () {
      var raw = input.value.trim();
      var words = fold(raw).split(/\s+/).filter(Boolean);
      var shown = 0;
      entries.forEach(function (e) {
        var hay = e.getAttribute('data-q');
        var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
        e.hidden = !ok;
        if (ok) shown++;
      });
      sections.forEach(function (s) { s.hidden = words.length > 0 && !s.querySelector('.entry:not([hidden])'); });
      if (empty) empty.hidden = !(words.length && shown === 0);
      if (count) count.textContent = words.length ? (shown === 1 ? '1 book matches' : shown + ' books match') + ' “' + raw + '”' : '';
    };
    var timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    if (input.form) input.form.addEventListener('submit', function (e) { e.preventDefault(); run(); input.blur(); });
    try {
      var q = new URL(window.location.href).searchParams.get('q');
      if (q) { input.value = q; run(); }
    } catch (e) { /* older browsers: no ?q= support */ }
  }
})();
