/* Mast Books
   1. Opening hours and the "open now" sign (New York time)
   2. Books page: search and shelf filter
   3. Footer year */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Open daily, 12 to 8 pm. */
  var HOURS = {
    0: ['12:00', '20:00'],
    1: ['12:00', '20:00'],
    2: ['12:00', '20:00'],
    3: ['12:00', '20:00'],
    4: ['12:00', '20:00'],
    5: ['12:00', '20:00'],
    6: ['12:00', '20:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 24 || h === 0) return 'midnight';
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? ' pm' : ' am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + suffix;
  }
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var d = new Date(); return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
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
  // mark today in the week strip
  Array.prototype.forEach.call(document.querySelectorAll('.week [data-day="' + now.day + '"]'), function (cell) {
    cell.classList.add('is-today');
    if (cell.tagName === 'TH') cell.setAttribute('aria-label', DAYS[now.day] + ', today');
  });

  /* 2. BOOKS PAGE ------------------------------------------------------------ */
  var list = document.querySelector('[data-catalogue]');
  if (list) {
    var input = document.querySelector('[data-search]');
    var form = document.querySelector('[data-search-form]');
    var count = document.querySelector('[data-count]');
    var empty = document.querySelector('[data-empty]');
    var shopLink = document.querySelector('[data-shop-search]');
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var items = Array.prototype.slice.call(list.querySelectorAll('.book'));
    var shelf = '';
    var fold = function (s) {
      s = (s || '').toLowerCase();
      return s.normalize ? s.normalize('NFKD').replace(/[̀-ͯ]/g, '') : s;
    };
    var run = function () {
      var raw = input.value.trim();
      var words = fold(raw).split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (li) {
        var hay = li.getAttribute('data-q') || '';
        var cats = ' ' + (li.getAttribute('data-cats') || '') + ' ';
        var ok = (!shelf || cats.indexOf(' ' + shelf + ' ') !== -1) && words.every(function (w) { return hay.indexOf(w) !== -1; });
        li.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown > 0;
      if (shopLink) shopLink.href = 'https://mastbooks.com/search?type=product&q=' + encodeURIComponent(raw);
      count.textContent = (shown === 1 ? '1 book' : shown + ' books') + (raw ? ' matching “' + raw + '”' : '');
      try {
        var url = new URL(window.location.href);
        if (raw) url.searchParams.set('q', raw); else url.searchParams.delete('q');
        if (shelf) url.searchParams.set('shelf', shelf); else url.searchParams.delete('shelf');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* older browsers: the address simply doesn't update */ }
    };
    var pick = function (value) {
      shelf = value;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === value ? 'true' : 'false'); });
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () { pick(c.getAttribute('data-filter')); run(); });
    });
    var timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); run(); input.blur(); });
    try {
      var params = new URL(window.location.href).searchParams;
      var q0 = params.get('q'), s0 = params.get('shelf');
      if (s0 && chips.some(function (c) { return c.getAttribute('data-filter') === s0; })) pick(s0);
      if (q0) input.value = q0;
      if (q0 || s0) run();
    } catch (e) { /* ignore */ }
  }

  /* 3. FOOTER YEAR ----------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
