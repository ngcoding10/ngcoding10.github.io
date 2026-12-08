/* NoHo Hair Salon
   1. Opening hours: the "open now" sign and today's row, in New York time
   2. The request form: writes the email for the customer (a plain static site can't send forms) */
(function () {
  'use strict';

  var EMAIL = 'nohosalonyc@gmail.com';

  /* 1. HOURS ---------------------------------------------------------------
     From their site: Mon – Fri 10 am – 7 pm, Saturday 10 am – 7 pm, Sunday 11 am – 6 pm.
     0 = Sunday … 6 = Saturday, 24-hour times. A day with no hours is closed (use null). */
  var HOURS = {
    0: ['11:00', '18:00'],
    1: ['10:00', '19:00'],
    2: ['10:00', '19:00'],
    3: ['10:00', '19:00'],
    4: ['10:00', '19:00'],
    5: ['10:00', '19:00'],
    6: ['10:00', '19:00']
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
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return '';
      };
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];
  var message;
  var open = false;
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
    if (message) text.textContent = message;
    pill.classList.toggle('is-open', open);
  });
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. REQUEST FORM ---------------------------------------------------------
     Same fields as the Contact/Request form on their site. It opens the visitor's
     email app with everything written out, addressed to the salon. */
  var form = document.querySelector('[data-request]');
  if (form) {
    var error = form.querySelector('[data-error]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (name) { var el = form.elements[name]; return el ? el.value.trim() : ''; };
      var name = v('name');
      if (!name) {
        if (error) error.hidden = false;
        form.elements.name.focus();
        return;
      }
      if (error) error.hidden = true;
      var when = '';
      if (v('date')) {
        var parts = v('date').split('-');
        var day = new Date(+parts[0], +parts[1] - 1, +parts[2]);
        when = isNaN(day) ? v('date') : day.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
      }
      if (v('time')) when += (when ? ' at ' : '') + label(v('time'));
      var lines = ['Hello NoHo Hair Salon,', ''];
      lines.push(when ? 'I would like to request an appointment.' : 'I have a question.');
      lines.push('');
      lines.push('Name: ' + name);
      if (v('phone')) lines.push('Phone: ' + v('phone'));
      if (v('email')) lines.push('Email: ' + v('email'));
      if (when) lines.push('Requested date and time: ' + when);
      if (v('message')) { lines.push(''); lines.push(v('message')); }
      lines.push('');
      lines.push('Thank you,');
      lines.push(name);
      var subject = (when ? 'Appointment request: ' : 'Question from ') + name;
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
