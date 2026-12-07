/* Mildred · opening hours and the "open now" sign
   Hours are the ones on mildrednewyork.com/about: Monday to Saturday 11 AM to 8 PM, Sunday 11 AM to 5 PM.
   If they change, edit HOURS (0 = Sunday … 6 = Saturday, 24-hour clock). Times are New York time,
   wherever the visitor is. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var HOURS = {
    0: ['11:00', '17:00'],
    1: ['11:00', '20:00'],
    2: ['11:00', '20:00'],
    3: ['11:00', '20:00'],
    4: ['11:00', '20:00'],
    5: ['11:00', '20:00'],
    6: ['11:00', '20:00']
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
  var today = HOURS[now.day];

  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  var message, open = false;
  if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
    open = true;
    message = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    message = 'Closed now · opens today at ' + label(today[0]);
  } else {
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { message = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (!message) return;
    text.textContent = message;
    pill.classList.toggle('is-open', open);
  });

  /* The long press list starts folded on phones (one tap opens it) and open on wider screens. */
  var more = document.querySelector('[data-more]');
  if (more && window.matchMedia && window.matchMedia('(max-width: 899px)').matches) more.removeAttribute('open');
})();
