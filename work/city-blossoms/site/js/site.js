/* City Blossoms
   1. Business hours and the "open now" sign (New York time)
   2. Shop: category menu and search (shop.html)
   3. Photo viewer (gallery.html) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ------------------------------------------------------------------
     From their site: "Business Hours: Monday - Friday 9am - 5pm".
     0 = Sunday … 6 = Saturday, 24h clock. Weekends are not listed on their site,
     so the sign reads "Closed" then (confirm with the owner).                     */
  var HOURS = {
    1: ['09:00', '17:00'],
    2: ['09:00', '17:00'],
    3: ['09:00', '17:00'],
    4: ['09:00', '17:00'],
    5: ['09:00', '17:00']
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
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');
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

  /* 2. SHOP ------------------------------------------------------------------- */
  var grid = document.querySelector('[data-shop]');
  if (grid) {
    var select = document.querySelector('[data-cat]');
    var input = document.querySelector('[data-q]');
    var count = document.querySelector('[data-count]');
    var empty = document.querySelector('[data-empty]');
    var notes = document.querySelectorAll('[data-note]');
    var items = Array.prototype.slice.call(grid.querySelectorAll('.product'));
    var fold = function (s) {
      s = (s || '').toLowerCase();
      return s.normalize ? s.normalize('NFKD').replace(/[̀-ͯ]/g, '') : s;
    };
    var run = function (keepUrl) {
      var cat = select.value;
      var words = fold(input.value.trim()).split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (el) {
        var inCat = !cat || (' ' + el.getAttribute('data-cats') + ' ').indexOf(' ' + cat + ' ') !== -1;
        var hay = el.getAttribute('data-q') || '';
        var ok = inCat && words.every(function (w) { return hay.indexOf(w) !== -1; });
        el.hidden = !ok;
        if (ok) shown++;
      });
      var noted = false;
      Array.prototype.forEach.call(notes, function (n) { n.hidden = n.getAttribute('data-note') !== cat; if (!n.hidden) noted = true; });
      // a category with nothing on sale but its own note (the classes: "Next workshop: Coming soon!") lets the note speak
      var noteOnly = shown === 0 && noted && !words.length;
      if (empty) empty.hidden = shown !== 0 || noteOnly;
      var name = select.options[select.selectedIndex].text.replace(/\s*\(\d+\)$/, '');
      count.textContent = noteOnly ? '' : (shown === 1 ? '1 item' : shown + ' items') + (cat ? ' in ' + name : '') + (words.length ? ' matching “' + input.value.trim() + '”' : '');
      if (keepUrl) return;
      try {
        var url = new URL(window.location.href);
        if (cat) url.searchParams.set('c', cat); else url.searchParams.delete('c');
        if (words.length) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q');
        window.history.replaceState(null, '', url.pathname + url.search);
      } catch (e) { /* older browsers: the address simply doesn't update */ }
    };
    var timer;
    select.addEventListener('change', function () { run(); });
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    if (input.form) input.form.addEventListener('submit', function (e) { e.preventDefault(); run(); input.blur(); });
    try {
      var params = new URL(window.location.href).searchParams;
      var c = params.get('c'), q = params.get('q');
      if (c && select.querySelector('option[value="' + c.replace(/[^a-z0-9_-]/gi, '') + '"]')) select.value = c;
      if (q) input.value = q;
    } catch (e) { /* ignore */ }
    run(true);
    // a link to one arrangement (shop.html#p-elite) always shows it, whatever the filter
    var reveal = function () {
      var id = decodeURIComponent((window.location.hash || '').slice(1));
      var el = id && document.getElementById(id);
      if (el && el.classList.contains('product') && el.hidden) {
        select.value = ''; input.value = ''; run();
        el.scrollIntoView();
      }
      if (el && el.classList.contains('product')) el.classList.add('is-target');
    };
    reveal();
    window.addEventListener('hashchange', reveal);
  }

  /* 3. PHOTO VIEWER ------------------------------------------------------------ */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var big = box.querySelector('img');
    var cap = box.querySelector('p');
    var opener = null;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a) return;
      e.preventDefault();
      opener = a;
      var img = a.querySelector('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = img ? img.alt : '';
      box.showModal();
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.closest && e.target.closest('[data-close]'))) box.close();
    });
    box.addEventListener('close', function () { big.removeAttribute('src'); if (opener) opener.focus(); });
  }
})();
