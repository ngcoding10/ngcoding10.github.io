/* Medi Pedi NYC
   1. Opening hours and the "open now" sign (New York time)
   2. Online booking: the same Boulevard booking window as the current site */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Days left out are closed. */
  var HOURS = {
    1: ['08:00', '18:15'],
    2: ['08:00', '19:00'],
    3: ['08:00', '18:15'],
    4: ['08:00', '18:15'],
    5: ['08:00', '19:00'],
    6: ['10:00', '18:15']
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

  /* 2. BOOKING --------------------------------------------------------------
     Links to #book-now open Medi Pedi NYC's own Boulevard booking window.
     If it can't load, the links simply lead to the "Book, call or email" box. */
  function loadBooking() {
    var s = document.createElement('script');
    s.src = 'https://static.joinboulevard.com/injector.min.js';
    s.async = true;
    s.onload = function () {
      try { window.blvd && window.blvd.init({ businessId: '2caad91a-e14e-4431-a88d-59e3a2fc409a' }); } catch (e) { /* booking box stays as the fallback */ }
    };
    document.head.appendChild(s);
  }
  if (document.querySelector('a[href="#book-now"]')) {
    if (document.readyState === 'complete') loadBooking();
    else window.addEventListener('load', loadBooking);
  }
})();
