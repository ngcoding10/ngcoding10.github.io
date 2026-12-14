/* Jerri's Cleaners
   1. Opening hours and the "open now" sign (New York time)
   2. Pickup / valet / corporate request form: opens the customer's email app with the details filled in */
(function () {
  'use strict';

  var EMAIL = 'info@jerriscleaners.com';

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock. Monday to Saturday, 8am to 7pm. */
  var HOURS = {
    1: ['08:00', '19:00'],
    2: ['08:00', '19:00'],
    3: ['08:00', '19:00'],
    4: ['08:00', '19:00'],
    5: ['08:00', '19:00'],
    6: ['08:00', '19:00']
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
  var row = document.querySelector('.hours li[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. REQUEST FORM --------------------------------------------------------- */
  var form = document.querySelector('[data-request]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var f = form.elements;
      var kind = (form.querySelector('input[name="kind"]:checked') || {}).value || 'Pickup and delivery';
      var lines = [
        'Hello Jerri’s,',
        '',
        'Request: ' + kind,
        'Name: ' + f.name.value,
        'Phone: ' + f.phone.value,
        'Email: ' + f.email.value
      ];
      if (f.company.value) lines.push('Company: ' + f.company.value);
      if (f.address.value) lines.push('Address: ' + f.address.value);
      if (f.time.value) lines.push('Best time for pickup: ' + f.time.value);
      if (f.notes.value) lines.push('', f.notes.value);
      lines.push('', 'Thank you!');
      var subject = kind + ' · ' + f.name.value;
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
