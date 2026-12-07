/* Bayard's Locksmith & Hardware
   1. Opening hours: the "open now" sign and today's row (New York time)
   2. Shelves search on hardware.html (the home page form sends ?q=…) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ---------------------------------------------------------------
     From their site: "We are open 7 days a week, from 8:00A.M. To 8:00P.M."
     (their map listing says the same). 0 = Sunday … 6 = Saturday, 24-hour clock.
     A day they close: remove it, e.g. delete the 0 line for Sundays.            */
  var HOURS = {
    0: ['08:00', '20:00'],
    1: ['08:00', '20:00'],
    2: ['08:00', '20:00'],
    3: ['08:00', '20:00'],
    4: ['08:00', '20:00'],
    5: ['08:00', '20:00'],
    6: ['08:00', '20:00']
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
      return;
    }
    pill.classList.add('is-closed');
    if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
      return;
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
    if (+row.getAttribute('data-day') !== now.day) return;
    row.classList.add('is-today');
    var th = row.querySelector('th');
    if (th) {
      var tag = document.createElement('span');
      tag.className = 'today';
      tag.textContent = 'Today';
      th.appendChild(tag);
    }
  });

  /* 2. SHELVES SEARCH -------------------------------------------------------- */
  var shelf = document.querySelector('[data-shelf]');
  if (!shelf) return;
  var input = shelf.querySelector('[data-shelf-search]');
  var form = shelf.querySelector('[data-shelf-form]');
  var count = shelf.querySelector('[data-shelf-count]');
  var empty = shelf.querySelector('[data-shelf-empty]');
  var sections = Array.prototype.slice.call(shelf.querySelectorAll('.deptsec'));
  if (!input || !sections.length) return;

  function fold(s) {
    s = (s || '').toLowerCase().replace(/[’']/g, '');
    return s.normalize ? s.normalize('NFKD').replace(/[̀-ͯ]/g, '') : s;
  }
  function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  // wrap every place a search word appears in <mark>, working on the plain text
  function marked(text, words) {
    var low = text.toLowerCase(), ranges = [];
    words.forEach(function (w) {
      var at = low.indexOf(w);
      while (at !== -1) { ranges.push([at, at + w.length]); at = low.indexOf(w, at + w.length); }
    });
    if (!ranges.length) return escapeHtml(text);
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [ranges[0]];
    for (var i = 1; i < ranges.length; i++) {
      var last = merged[merged.length - 1];
      if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]); else merged.push(ranges[i]);
    }
    var out = '', pos = 0;
    merged.forEach(function (r) {
      out += escapeHtml(text.slice(pos, r[0])) + '<mark>' + escapeHtml(text.slice(r[0], r[1])) + '</mark>';
      pos = r[1];
    });
    return out + escapeHtml(text.slice(pos));
  }

  // remember every item with its department and group, so "bathroom" or "paint" finds the whole group
  var items = [];
  sections.forEach(function (sec) {
    var dept = sec.querySelector('h2') ? sec.querySelector('h2').textContent : '';
    Array.prototype.forEach.call(sec.querySelectorAll('.group'), function (group) {
      var h = group.querySelector('h3');
      var groupName = h ? h.textContent : '';
      Array.prototype.forEach.call(group.querySelectorAll('li'), function (li) {
        var note = li.querySelector('small');
        var name = '';
        Array.prototype.forEach.call(li.childNodes, function (n) { if (n.nodeType === 3) name += n.textContent; });
        items.push({ li: li, group: group, sec: sec, name: name, note: note ? note.textContent : '', hay: fold([name, note ? note.textContent : '', groupName, dept].join(' ')) });
      });
    });
  });

  function paint(item, words) {
    item.li.innerHTML = marked(item.name, words) + (item.note ? '<small>' + marked(item.note, words) + '</small>' : '');
  }

  function run(fromUrl) {
    var raw = input.value.trim();
    var words = fold(raw).split(/[\s,/]+/).filter(Boolean);
    shelf.classList.toggle('is-searching', words.length > 0);
    var shown = 0;
    items.forEach(function (item) {
      var ok = words.every(function (w) { return item.hay.indexOf(w) !== -1; });
      item.li.hidden = !ok;
      paint(item, ok ? words : []);
      if (ok) shown++;
    });
    sections.forEach(function (sec) {
      Array.prototype.forEach.call(sec.querySelectorAll('.group'), function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
      sec.hidden = !sec.querySelector('li:not([hidden])');
    });
    if (empty) empty.hidden = !(words.length && shown === 0);
    if (count) {
      count.textContent = !words.length ? '' :
        shown === 0 ? 'Nothing on the list matches “' + raw + '”.' :
        (shown === 1 ? '1 thing on the list matches “' : shown + ' things on the list match “') + raw + '”.';
    }
    if (!fromUrl) {
      try {
        var url = new URL(window.location.href);
        if (words.length) url.searchParams.set('q', raw); else url.searchParams.delete('q');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* older browsers: the address simply doesn't update */ }
    }
  }

  var timer;
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { run(false); }, 120); });
  if (form) form.addEventListener('submit', function (e) { e.preventDefault(); run(false); input.blur(); });

  // clicking a department chip while searching shows everything again
  Array.prototype.forEach.call(shelf.querySelectorAll('.chips a'), function (a) {
    a.addEventListener('click', function () { if (input.value) { input.value = ''; run(false); } });
  });

  try {
    var start = new URL(window.location.href).searchParams.get('q');
    if (start) {
      input.value = start;
      run(true);
      if (!window.location.hash && form) form.scrollIntoView({ block: 'start' });
    }
  } catch (e) { /* ignore */ }
})();
