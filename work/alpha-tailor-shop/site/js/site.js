/* Alpha Tailor
   Opening hours: the "Open now" sign, today's row in the hours list, and a small red
   needle on today's bar at the current time. Always New York time, wherever the visitor is.

   HOURS comes from their current site: Mon. - Fri. 10:30-7:00, Saturday 10:30-5:00,
   Sunday closed (the OpenStreetMap hours agree). If the hours change, edit them here
   (0 = Sunday … 6 = Saturday, 24-hour clock, null = closed) and in the list in index.html. */
(function () {
  'use strict';

  var HOURS = {
    0: null,
    1: ['10:30', '19:00'],
    2: ['10:30', '19:00'],
    3: ['10:30', '19:00'],
    4: ['10:30', '19:00'],
    5: ['10:30', '19:00'],
    6: ['10:30', '17:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  // the bars in the hours list run from 9am to 8pm (keep in step with .hours__bar in site.css)
  var BAR_FROM = 9, BAR_TO = 20;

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
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];

  // 1. the "open now" sign (hero and hours section)
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    pill.classList.remove('is-open');
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) {
          text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
          break;
        }
      }
    }
  });

  // 2. today's row, and the needle at the current time
  var row = document.querySelector('[data-hours] [data-day="' + now.day + '"]');
  if (row) {
    row.classList.add('is-today');
    var bar = row.querySelector('.hours__bar');
    var hour = now.minute / 60;
    if (bar && hour >= BAR_FROM && hour <= BAR_TO) {
      var needle = document.createElement('span');
      needle.className = 'hours__now';
      needle.style.setProperty('--now', hour.toFixed(3));
      bar.appendChild(needle);
    }
  }
})();
