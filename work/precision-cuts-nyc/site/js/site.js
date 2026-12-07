/* Precision Cuts NYC
   Opening hours: the "open now" sign (New York time) and today's row in the hours table. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* HOURS, from their Setmore booking page ("Opening hours", Eastern time).
     0 = Sunday … 6 = Saturday, 24-hour clock, null = closed.
     If the shop changes its hours, change them here and in the table in index.html. */
  var HOURS = {
    0: ['10:00', '17:00'],
    1: ['09:00', '19:00'],
    2: ['09:00', '19:00'],
    3: ['09:00', '19:00'],
    4: ['09:00', '19:00'],
    5: ['09:00', '16:00'],
    6: null
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 0 || h === 24) return 'midnight';
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + suffix;
  }
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return '';
      };
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute')
      };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];
  var open = !!(today && now.minute >= mins(today[0]) && now.minute < mins(today[1]));
  var message;
  if (open) {
    message = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    message = 'Closed now · opens today at ' + label(today[0]);
  } else {
    message = today ? 'Closed now' : 'Closed today';
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) {
        message += ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
        break;
      }
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    text.textContent = message;
    pill.classList.add(open ? 'is-open' : 'is-closed');
  });

  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) {
    row.classList.add('is-today');
    var th = row.querySelector('th');
    if (th) {
      var tag = document.createElement('span');
      tag.className = 'today';
      tag.textContent = 'Today';
      th.appendChild(tag);
    }
  }
})();
