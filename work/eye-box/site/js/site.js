/* Eyebox
   Opening hours and the "open now" sign for the Gramercy shop (New York time). */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* Gramercy store hours (0 = Sunday … 6 = Saturday, 24h clock).
     Thursday and Friday are not listed yet: 'ask' shows "call ahead" on those days. */
  var HOURS = {
    0: ['12:00', '17:00'],
    1: ['10:00', '18:00'],
    2: ['10:00', '18:00'],
    3: ['10:00', '18:00'],
    4: 'ask',
    5: 'ask',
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
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var d = new Date(); return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];

  function message() {
    if (today === 'ask') return { open: false, text: DAYS[now.day] + ' hours not listed · call ahead' };
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      return { open: true, text: 'Open now · walk in until ' + label(today[1]) };
    }
    if (today && now.minute < mins(today[0])) return { open: false, text: 'Closed now · opens today at ' + label(today[0]) };
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7, h = HOURS[d];
      if (h === 'ask') return { open: false, text: 'Closed now · call ahead for ' + (i === 1 ? 'tomorrow' : DAYS[d]) };
      if (h) return { open: false, text: 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(h[0]) };
    }
    return { open: false, text: 'Call ahead for hours' };
  }

  var m = message();
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    text.textContent = m.text;
    pill.classList.toggle('is-open', m.open);
  });

  var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');
})();
