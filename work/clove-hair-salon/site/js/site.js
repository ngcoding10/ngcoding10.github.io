/* Clove Hair Salon
   1. Opening hours and the "open now" sign, by New York time, including the holiday hours
   2. Holiday notices: shown until the last holiday date, then hidden */
(function () {
  'use strict';

  /* 1. HOURS --------------------------------------------------------------
     Regular hours: 0 = Sunday … 6 = Saturday, 24-hour clock, null = closed.
     Edit these when the hours change, and the sign and the "today" mark follow. */
  var HOURS = {
    0: null,
    1: null,
    2: null,
    3: ['12:00', '21:00'],
    4: ['10:00', '21:00'],
    5: ['10:00', '19:00'],
    6: ['09:00', '18:00']
  };

  /* Holiday hours by date (YYYY-MM-DD). They replace the regular hours on those days. */
  var SPECIAL = {
    '2026-12-21': ['12:00', '21:00'],
    '2026-12-22': ['12:00', '21:00'],
    '2026-12-23': ['12:00', '21:00'],
    '2026-12-24': null,
    '2026-12-25': null,
    '2026-12-26': null,
    '2026-12-27': null,
    '2026-12-28': null,
    '2026-12-29': null,
    '2026-12-30': ['12:00', '21:00'],
    '2026-12-31': ['10:00', '17:00'],
    '2027-01-01': null,
    '2027-01-02': ['09:00', '18:00'],
    '2027-01-03': null
  };
  var HOLIDAYS_END = '2027-01-03';

  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
        weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return { y: +get('year'), m: +get('month'), d: +get('day'), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var n = new Date();
      return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), minute: n.getHours() * 60 + n.getMinutes() };
    }
  }

  // The hours for the day `offset` days from today (New York calendar).
  function dayAt(now, offset) {
    var date = new Date(Date.UTC(now.y, now.m - 1, now.d + offset));
    var iso = date.toISOString().slice(0, 10);
    var special = Object.prototype.hasOwnProperty.call(SPECIAL, iso);
    return { iso: iso, date: date, weekday: date.getUTCDay(), special: special, hours: special ? SPECIAL[iso] : HOURS[date.getUTCDay()] };
  }
  function whenText(day, offset) {
    if (offset === 1) return 'tomorrow';
    if (offset < 7 && !day.special) return DAYS[day.weekday];
    return DAYS[day.weekday] + ', ' + MONTHS[day.date.getUTCMonth()].slice(0, 3) + ' ' + day.date.getUTCDate();
  }

  var now = nowInNewYork();
  var today = dayAt(now, 0);
  var message, open = false;

  if (today.hours && now.minute >= mins(today.hours[0]) && now.minute < mins(today.hours[1])) {
    open = true;
    message = 'Open now · until ' + label(today.hours[1]) + (today.special ? ' (holiday hours)' : '');
  } else if (today.hours && now.minute < mins(today.hours[0])) {
    message = 'Closed now · opens today at ' + label(today.hours[0]) + (today.special ? ' (holiday hours)' : '');
  } else {
    message = today.special && !today.hours ? 'Closed today for the holidays' : 'Closed now';
    for (var i = 1; i <= 21; i++) {
      var next = dayAt(now, i);
      if (next.hours) { message += ' · opens ' + whenText(next, i) + ' at ' + label(next.hours[0]); break; }
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    text.textContent = message;
    pill.classList.toggle('is-open', open);
  });

  // Mark today in the hours tables (on a holiday date, only in the holiday table).
  var row = today.special ? null : document.querySelector('[data-hours] tr[data-day="' + today.weekday + '"]');
  if (row) row.classList.add('is-today');
  var holidayRow = document.querySelector('tr[data-date="' + today.iso + '"]');
  if (holidayRow) holidayRow.classList.add('is-today');

  /* 2. HOLIDAY NOTICES ------------------------------------------------------ */
  if (today.iso > HOLIDAYS_END) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-holiday]'), function (el) { el.hidden = true; });
  }
})();
