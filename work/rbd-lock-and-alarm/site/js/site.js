/* RBD Lock & Alarm
   1. Store hours and the "open now" sign (New York time)
   2. Free quote form: opens the visitor's email app with the details filled in
   3. Current year in the footer */
(function () {
  'use strict';

  var EMAIL = 'info@rbdlockandalarm.com';

  /* 1. HOURS ------------------------------------------------------------------
     From the Store Hours on their current site: Monday to Friday 9am to 5pm,
     Saturday and Sunday by appointment. 24/7 emergency service is shown separately.
     0 = Sunday … 6 = Saturday, 24-hour clock. A day in APPOINTMENT has no walk-in hours. */
  var HOURS = {
    1: ['09:00', '17:00'],
    2: ['09:00', '17:00'],
    3: ['09:00', '17:00'],
    4: ['09:00', '17:00'],
    5: ['09:00', '17:00']
  };
  var APPOINTMENT = { 0: true, 6: true };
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
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  function statusText() {
    var today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      return { cls: 'is-open', text: 'Open now · until ' + label(today[1]) };
    }
    if (today && now.minute < mins(today[0])) {
      return { cls: '', text: 'Closed now · opens today at ' + label(today[0]) };
    }
    if (APPOINTMENT[now.day] && now.minute < mins('17:00')) {
      return { cls: 'is-appt', text: 'By appointment today · call to set a time' };
    }
    // after closing: find the next day with walk-in hours
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (APPOINTMENT[d] && i === 1) return { cls: '', text: 'Closed now · weekends by appointment' };
      if (HOURS[d]) return { cls: '', text: 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]) };
    }
    return { cls: '', text: 'Call ahead for hours' };
  }

  var st = statusText();
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (st.cls) pill.classList.add(st.cls);
    text.textContent = st.text;
  });

  /* 2. FREE QUOTE --------------------------------------------------------------
     A static page can't send mail by itself, so the form writes the email for the
     visitor and their own email app sends it to the shop. */
  var form = document.querySelector('[data-quote]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var v = function (name) { var f = form.elements[name]; return f ? f.value.trim() : ''; };
      var lines = [
        'Hello RBD Lock & Alarm,',
        '',
        'I would like a free quote.',
        v('job') ? '\n' + v('job') + '\n' : '',
        'Name: ' + (v('name') || '-'),
        'Email: ' + (v('email') || '-'),
        'Phone: ' + (v('phone') || '-')
      ];
      var subject = 'Free quote request' + (v('name') ? ' from ' + v('name') : '');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }

  /* 3. YEAR ------------------------------------------------------------------------ */
  var year = String(new Date().getFullYear());
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) { el.textContent = year; });
})();
