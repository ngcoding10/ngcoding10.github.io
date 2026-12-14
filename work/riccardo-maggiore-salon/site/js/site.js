/* Riccardo Maggiore Salon
   1. Opening hours and the "open now" sign (New York time)
   2. Appointment request: time lists and the email it opens */
(function () {
  'use strict';

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock. Edit here when the hours change. */
  var HOURS = {
    1: ['09:00', '17:00'],
    2: ['09:00', '19:00'],
    3: ['09:00', '19:00'],
    4: ['09:00', '19:00'],
    5: ['09:00', '19:00'],
    6: ['09:00', '18:00']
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
  var row = document.querySelector('tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. APPOINTMENT REQUEST -------------------------------------------------
     The same choices as the salon's request form. Sending opens the
     visitor's email app with everything filled in. */
  var EMAIL = 'midtown@riccardomaggiore.com';
  var times = [];
  for (var t = 9 * 60; t <= 20 * 60; t += 15) {
    var h = Math.floor(t / 60), m = t % 60;
    var s = (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h === 12 && m === 0 ? ' Noon' : h >= 12 ? ' PM' : ' AM');
    times.push(s);
  }
  Array.prototype.forEach.call(document.querySelectorAll('select[data-times]'), function (sel) {
    var o = document.createElement('option'); o.value = ''; o.textContent = 'Select an option'; sel.appendChild(o);
    times.forEach(function (x) { var op = document.createElement('option'); op.textContent = x; sel.appendChild(op); });
  });
  var form = document.querySelector('[data-request]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var lines = [];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || !el.value) return;
        lines.push(el.name + ': ' + el.value);
      });
      var who = (form.elements['First Name'].value + ' ' + form.elements['Last Name'].value).trim();
      var subject = 'Appointment request' + (who ? ' from ' + who : '');
      var body = 'Hello, I would like to request an appointment.\n\n' + lines.join('\n');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var note = form.querySelector('[data-request-note]');
      if (note) note.textContent = 'Your email app should open with the request ready to send. If it doesn’t, email ' + EMAIL + ' or call 212.586.6482.';
    });
  }
})();
