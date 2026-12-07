/* Aeon Bookstore
   1. Opening hours and the "open now" sign (New York time)
   2. Book list: search, sections, "hide sold" */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     From their own site: "Wed-Sunday 12-7". Closed Monday and Tuesday.
     0 = Sunday … 6 = Saturday, 24-hour clock. */
  var HOURS = {
    0: ['12:00', '19:00'],
    3: ['12:00', '19:00'],
    4: ['12:00', '19:00'],
    5: ['12:00', '19:00'],
    6: ['12:00', '19:00']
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
    if (+row.getAttribute('data-day') === now.day) {
      row.classList.add('is-today');
      var th = row.querySelector('th');
      if (th) th.insertAdjacentHTML('beforeend', ' <span class="sr-only">(today)</span>');
    }
  });

  /* 2. BOOK LIST ------------------------------------------------------------ */
  var list = document.querySelector('[data-books]');
  if (!list) return;
  var books = Array.prototype.slice.call(list.querySelectorAll('.book'));
  var input = document.querySelector('[data-search]');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var hideSold = document.querySelector('[data-hide-sold]');
  var count = document.querySelector('[data-count]');
  var empty = document.querySelector('[data-empty]');
  var section = 'all';

  function fold(s) {
    s = (s || '').toLowerCase();
    return s.normalize ? s.normalize('NFKD').replace(/[̀-ͯ]/g, '') : s;
  }
  function chipName(key) {
    for (var i = 0; i < chips.length; i++) if (chips[i].getAttribute('data-filter') === key) return chips[i].getAttribute('data-name') || '';
    return '';
  }
  function run(updateUrl) {
    var raw = input ? input.value.trim() : '';
    var words = fold(raw).split(/\s+/).filter(Boolean);
    var noSold = hideSold && hideSold.checked;
    var shown = 0;
    books.forEach(function (b) {
      var hay = b.getAttribute('data-q') || '';
      var ok = (section === 'all' || (' ' + b.getAttribute('data-s') + ' ').indexOf(' ' + section + ' ') !== -1) &&
        !(noSold && b.hasAttribute('data-sold')) &&
        words.every(function (w) { return hay.indexOf(w) !== -1; });
      b.hidden = !ok;
      if (ok) shown++;
    });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === section ? 'true' : 'false'); });
    if (empty) empty.hidden = shown !== 0;
    if (count) {
      var what = shown === 1 ? '1 listing' : shown + ' listings';
      var where = section === 'all' ? '' : ' in ' + chipName(section);
      count.textContent = 'Showing ' + what + where + (raw ? ' matching “' + raw + '”' : '') + (noSold ? ', sold ones hidden' : '') + '.';
    }
    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        if (raw) url.searchParams.set('q', raw); else url.searchParams.delete('q');
        if (section !== 'all') url.searchParams.set('s', section); else url.searchParams.delete('s');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* older browsers: the address simply doesn't update */ }
    }
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () { section = c.getAttribute('data-filter'); run(true); });
  });
  if (hideSold) hideSold.addEventListener('change', function () { run(false); });
  if (input) {
    var timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { run(true); }, 120); });
    if (input.form) input.form.addEventListener('submit', function (e) { e.preventDefault(); run(true); input.blur(); });
  }
  try {
    var params = new URL(window.location.href).searchParams;
    var s = params.get('s'), q = params.get('q');
    if (s && chips.some(function (c) { return c.getAttribute('data-filter') === s; })) section = s;
    if (q && input) input.value = q;
  } catch (e) { /* ignore */ }
  // a link to one book (books.html#b301) shows the whole list so the book is there to land on
  if (window.location.hash && /^#b\d+$/.test(window.location.hash)) section = 'all';
  run(false);
})();
