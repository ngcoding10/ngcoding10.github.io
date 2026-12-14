/* Erase Spa
   1. Opening hours and the "open now" sign (New York time)
   2. Treatments filtered by skin concern */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock.
     Monday – Friday 9am – 7pm, Saturday – Sunday 10am – 5pm. */
  var HOURS = {
    0: ['10:00', '17:00'],
    1: ['09:00', '19:00'],
    2: ['09:00', '19:00'],
    3: ['09:00', '19:00'],
    4: ['09:00', '19:00'],
    5: ['09:00', '19:00'],
    6: ['10:00', '17:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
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
  Array.prototype.forEach.call(document.querySelectorAll('.hours tr[data-days]'), function (row) {
    if ((' ' + row.getAttribute('data-days') + ' ').indexOf(' ' + now.day + ' ') !== -1) row.classList.add('is-today');
  });

  /* 2. FILTER BY CONCERN ------------------------------------------------------ */
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    var buttons = Array.prototype.slice.call(filter.querySelectorAll('[data-concern]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.cards [data-concerns]'));
    var count = document.querySelector('[data-filter-count]');
    filter.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-concern]') : null;
      if (!btn) return;
      var c = btn.getAttribute('data-concern');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var shown = 0;
      cards.forEach(function (card) {
        var ok = c === 'all' || (' ' + card.getAttribute('data-concerns') + ' ').indexOf(' ' + c + ' ') !== -1;
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = c === 'all' ? '' : (shown === 1 ? '1 treatment for ' : shown + ' treatments for ') + btn.textContent.toLowerCase();
    });
  }
})();
