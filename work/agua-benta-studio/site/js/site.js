/* Agua Benta
   Opening hours: the "open now" sign (New York time) and today's row in the hours table. */
(function () {
  'use strict';

  /* Studio hours: Mon–Fri 12–7, Sat 10–6.
     0 = Sunday … 6 = Saturday, 24-hour clock; null = no hours that day.
     Change them here and the sign and the table follow. */
  var HOURS = {
    0: null,
    1: ['12:00', '19:00'],
    2: ['12:00', '19:00'],
    3: ['12:00', '19:00'],
    4: ['12:00', '19:00'],
    5: ['12:00', '19:00'],
    6: ['10:00', '18:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 12 && m === '00') return 'noon';
    if (h === 0 || h === 24) return 'midnight';
    var suffix = h >= 12 ? ' pm' : ' am';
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
  if (now.day < 0) { var d = new Date(); now = { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() }; }
  var today = HOURS[now.day];

  function statusText() {
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      return { open: true, text: 'Open now · until ' + label(today[1]) };
    }
    if (today && now.minute < mins(today[0])) {
      return { open: false, text: 'Closed now · opens today at ' + label(today[0]) };
    }
    for (var i = 1; i <= 7; i++) {
      var day = (now.day + i) % 7;
      if (HOURS[day]) {
        return { open: false, text: 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[day]) + ' at ' + label(HOURS[day][0]) };
      }
    }
    return null;
  }

  var state = statusText();
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (!state) return; // keeps the hours written in the page
    text.textContent = state.text;
    pill.classList.toggle('is-open', state.open);
  });

  // mark today's row (rows list their days, e.g. data-days="1 2 3 4 5")
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-days]'), function (row) {
    var days = row.getAttribute('data-days').split(/\s+/).map(Number);
    if (days.indexOf(now.day) !== -1) row.classList.add('is-today');
  });
})();
