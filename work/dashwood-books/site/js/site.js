/* Dashwood Books
   1. Opening hours and the "open now" sign (New York time)
   2. Search and filters on the books page */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     "Open every day, 12 PM–6 PM". 0 = Sunday … 6 = Saturday, 24-hour clock.
     For a day the shop is closed, set it to null.                              */
  var HOURS = {
    0: ['12:00', '18:00'],
    1: ['12:00', '18:00'],
    2: ['12:00', '18:00'],
    3: ['12:00', '18:00'],
    4: ['12:00', '18:00'],
    5: ['12:00', '18:00'],
    6: ['12:00', '18:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 12 && m === '00') return 'noon';
    if (h === 0 || h === 24) return 'midnight';
    var suffix = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + suffix;
  }
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function statusText() {
    var now = nowInNewYork(), today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      return { open: true, text: 'Open now · until ' + label(today[1]) };
    }
    if (today && now.minute < mins(today[0])) {
      return { open: false, text: 'Closed now · opens today at ' + label(today[0]) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) return { open: false, text: 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]) };
    }
    return null;
  }
  var s = statusText();
  if (s) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
      var text = pill.querySelector('[data-open-text]') || pill;
      text.textContent = s.text;
      pill.classList.toggle('is-open', s.open);
    });
  }

  /* 2. BOOKS PAGE: search and filters ---------------------------------------- */
  var main = document.querySelector('[data-catalogue]');
  if (!main) return;
  var input = document.querySelector('[data-search]');
  var count = document.querySelector('[data-count]');
  var empty = document.querySelector('[data-empty]');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var books = Array.prototype.slice.call(main.querySelectorAll('.book'));
  var sections = Array.prototype.slice.call(main.querySelectorAll('.cat-section'));
  var filter = 'all';

  function fold(t) {
    t = (t || '').toLowerCase();
    return t.normalize ? t.normalize('NFKD').replace(/[̀-ͯ]/g, '') : t;
  }
  function run() {
    var words = fold(input.value.trim()).split(/\s+/).filter(Boolean);
    var seen = {}, shown = 0;
    books.forEach(function (b) {
      var tags = ' ' + (b.getAttribute('data-tags') || '') + ' ';
      var hay = b.getAttribute('data-q') || '';
      var ok = (filter === 'all' || tags.indexOf(' ' + filter + ' ') !== -1) &&
        words.every(function (w) { return hay.indexOf(w) !== -1; });
      b.hidden = !ok;
      if (ok && !seen[b.getAttribute('data-id')]) { seen[b.getAttribute('data-id')] = true; shown++; }
    });
    sections.forEach(function (sec) { sec.hidden = !sec.querySelector('.book:not([hidden])'); });
    var active = words.length || filter !== 'all';
    if (empty) empty.hidden = !(active && shown === 0);
    count.textContent = active ? (shown === 1 ? '1 book' : shown + ' books') + ' in this selection' + (words.length ? (shown === 1 ? ' matches' : ' match') + ' “' + input.value.trim() + '”' : '') : '';
    try {
      var url = new URL(window.location.href);
      if (words.length) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* older browsers: the address just doesn't update */ }
  }
  var timer;
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
  if (input.form) input.form.addEventListener('submit', function (e) { e.preventDefault(); run(); input.blur(); });
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filter = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      run();
    });
  });
  try {
    var start = new URL(window.location.href).searchParams.get('q');
    if (start) { input.value = start; run(); }
  } catch (e) { /* ignore */ }
})();
