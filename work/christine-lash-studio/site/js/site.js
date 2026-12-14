/* Christine Lash & Brow Studio
   1. Opening hours and the "open now" sign (New York time)
   2. Price table labels for phones
   3. Photo filters (All / Lashes / Brows)
   4. Photo viewer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Closed Sunday and Monday.     */
  var HOURS = {
    2: ['10:00', '18:30'],
    3: ['10:00', '18:30'],
    4: ['10:00', '18:30'],
    5: ['10:00', '18:30'],
    6: ['10:00', '17:30']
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
  var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. PRICE TABLE LABELS ---------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.ptable'), function (table) {
    var heads = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) {
      var small = th.querySelector('small');
      var main = th.firstChild ? th.firstChild.textContent.trim() : '';
      return small ? main + ' (' + small.textContent.trim() + ')' : main;
    });
    Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
      Array.prototype.forEach.call(tr.children, function (cell, i) {
        if (cell.tagName === 'TD') cell.setAttribute('data-label', heads[i] || '');
      });
    });
  });

  /* 3. PHOTO FILTERS --------------------------------------------------------- */
  var grid = document.querySelector('[data-grid]');
  var buttons = document.querySelectorAll('[data-filter]');
  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.getAttribute('data-filter');
      Array.prototype.forEach.call(buttons, function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (!grid) return;
      Array.prototype.forEach.call(grid.children, function (li) {
        li.hidden = kind !== 'all' && li.getAttribute('data-kind') !== kind;
      });
    });
  });

  /* 4. PHOTO VIEWER ---------------------------------------------------------- */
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
      if (e.target === box || e.target.closest('[data-close]') || e.target.classList.contains('lightbox__inner')) box.close();
    });
    box.addEventListener('close', function () { if (opener) opener.focus(); });
  }
})();
