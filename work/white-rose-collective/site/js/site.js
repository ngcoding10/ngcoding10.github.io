/* White Rose Collective
   1. Opening hours: the "open now" sign and today's row, by New York time
   2. Wedding inquiry: Send opens the visitor's email app with their answers filled in */
(function () {
  'use strict';

  var EMAIL = 'wrcstudio@whiterosecollective.com';

  /* 1. HOURS -----------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. null = closed.
     Edit these if the studio changes its hours; the sign and the table follow. */
  var HOURS = {
    0: null,
    1: null,
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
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
    if (message) text.textContent = message;
    pill.classList.toggle('is-open', open);
  });
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. WEDDING INQUIRY -------------------------------------------------------- */
  var form = document.querySelector('[data-wedding-form]');
  if (form) {
    var status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var lines = [];
      Array.prototype.forEach.call(form.querySelectorAll('input, textarea'), function (field) {
        var value = (field.value || '').trim();
        var lab = field.closest('label') && field.closest('label').querySelector('.lab');
        var question = lab ? lab.textContent.replace('(required)', '').replace(/\s+/g, ' ').trim() : field.name;
        lines.push(question + '\n' + (value || '–') + '\n');
      });
      var first = form.querySelector('[name="First Name"]').value.trim();
      var last = form.querySelector('[name="Last Name"]').value.trim();
      var subject = 'Wedding inquiry: ' + first + ' ' + last;
      var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = href;
      if (status) status.textContent = 'Your email app should open with your answers. If nothing happens, write to ' + EMAIL + '.';
    });
  }
})();
