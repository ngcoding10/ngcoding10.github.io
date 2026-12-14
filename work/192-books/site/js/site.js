/* 192 Books
   1. Opening hours and the "open now" sign (New York time), with the holiday hours
   2. Hide dated notices and readings once they have passed */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock. "11 AM to 7 PM Every Day".
     SPECIAL holds dates with different hours (YYYY-MM-DD), or null for closed. */
  var EVERY_DAY = ['11:00', '19:00'];
  var HOURS = { 0: EVERY_DAY, 1: EVERY_DAY, 2: EVERY_DAY, 3: EVERY_DAY, 4: EVERY_DAY, 5: EVERY_DAY, 6: EVERY_DAY };
  var SPECIAL = {
    '2026-12-18': ['10:00', '20:00'], '2026-12-19': ['10:00', '20:00'], '2026-12-20': ['10:00', '20:00'],
    '2026-12-21': ['10:00', '20:00'], '2026-12-22': ['10:00', '20:00'], '2026-12-23': ['10:00', '20:00']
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
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return {
        y: +get('year'), mo: +get('month'), d: +get('day'),
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute')
      };
    } catch (e) {
      var n = new Date();
      return { y: n.getFullYear(), mo: n.getMonth() + 1, d: n.getDate(), day: n.getDay(), minute: n.getHours() * 60 + n.getMinutes() };
    }
  }
  function isoOffset(now, add) {
    var dt = new Date(Date.UTC(now.y, now.mo - 1, now.d + add));
    return dt.getUTCFullYear() + '-' + pad(dt.getUTCMonth() + 1) + '-' + pad(dt.getUTCDate());
  }
  function hoursFor(now, add) {
    var key = isoOffset(now, add);
    if (Object.prototype.hasOwnProperty.call(SPECIAL, key)) return SPECIAL[key];
    return HOURS[(now.day + add) % 7] || null;
  }

  var now = nowInNewYork();
  var today = isoOffset(now, 0);
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var h = hoursFor(now, 0);
    if (h && now.minute >= mins(h[0]) && now.minute < mins(h[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(h[1]);
    } else if (h && now.minute < mins(h[0])) {
      text.textContent = 'Closed now · opens today at ' + label(h[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var next = hoursFor(now, i);
        if (next) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[(now.day + i) % 7]) + ' at ' + label(next[0]); break; }
      }
    }
  });

  /* 2. DATED THINGS -------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-until]'), function (el) {
    if (today > el.getAttribute('data-until')) el.hidden = true;
  });
  var events = document.querySelectorAll('.event[data-date]');
  var left = 0;
  Array.prototype.forEach.call(events, function (el) {
    if (today > el.getAttribute('data-date')) el.hidden = true; else left++;
  });
  var none = document.querySelector('[data-events-none]');
  if (none && events.length && !left) none.hidden = false;
})();
