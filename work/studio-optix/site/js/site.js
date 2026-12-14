/* Studio Optix
   1. Opening hours and the "open now" sign (New York time)
   2. "Use it or lose it": days left in the year for optical benefits */
(function () {
  'use strict';

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Sunday closed. */
  var HOURS = {
    1: ['09:00', '19:00'],
    2: ['09:00', '19:00'],
    3: ['09:00', '19:00'],
    4: ['09:00', '19:00'],
    5: ['09:00', '18:00'],
    6: ['10:00', '18:00']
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
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute'),
        year: +get('year'), month: +get('month'), date: +get('day')
      };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes(), year: d.getFullYear(), month: d.getMonth() + 1, date: d.getDate() };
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

  var row = document.querySelector('.hours__table tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. BENEFITS COUNTDOWN ---------------------------------------------------- */
  var count = document.querySelector('[data-benefits-count]');
  if (count && now.year) {
    var today = Date.UTC(now.year, now.month - 1, now.date);
    var end = Date.UTC(now.year, 11, 31);
    var left = Math.round((end - today) / 86400000);
    count.textContent = left === 0
      ? 'Today is the last day of ' + now.year + '.'
      : (left === 1 ? '1 day' : left + ' days') + ' left in ' + now.year + '.';
  }
})();
