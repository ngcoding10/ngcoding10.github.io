/* Redge Salons
   1. Opening hours and the "open now" sign (New York time, whatever the visitor's time zone)
   2. The careers form: opens the visitor's email app with the answers filled in
   3. The year in the footer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     The same hours at both salons. 0 = Sunday … 6 = Saturday, 24-hour clock.
     When the hours change, edit them here and in the table in the "Hours & contact" section. */
  var HOURS = {
    0: ['10:00', '20:00'],
    1: ['10:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['10:00', '20:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 24 || h === 0) return 'midnight';
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? 'PM' : 'AM';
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

  var now = nowInNewYork(), today = HOURS[now.day];
  var statusText;
  var open = !!(today && now.minute >= mins(today[0]) && now.minute < mins(today[1]));
  if (open) {
    statusText = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    statusText = 'Closed now · opens today at ' + label(today[0]);
  } else {
    statusText = 'Closed now';
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { statusText = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    text.textContent = statusText;
    pill.classList.toggle('is-open', open);
  });
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) {
    row.classList.add('is-today');
    row.querySelector('th').insertAdjacentHTML('beforeend', ' <span class="visually-hidden">(today)</span>');
  }

  /* 2. CAREERS FORM ---------------------------------------------------------- */
  var form = document.querySelector('[data-apply]');
  if (form) {
    form.addEventListener('submit', function (e) {
      if (typeof form.reportValidity === 'function' && !form.reportValidity()) { e.preventDefault(); return; }
      e.preventDefault();
      var val = function (name) {
        var el = form.elements[name];
        if (!el) return '';
        if (el.length && !el.tagName) {  // radio group
          for (var k = 0; k < el.length; k++) if (el[k].checked) return el[k].value;
          return '';
        }
        return (el.value || '').trim();
      };
      var first = val('First name'), last = val('Last name');
      var lines = [
        'First name: ' + first,
        'Last name: ' + last,
        'Email address: ' + val('Email address'),
        'Phone number: ' + val('Phone number'),
        'Position: ' + val('Position'),
        'Years of experience: ' + val('Years of experience'),
        '',
        'Experience:',
        val('Experience'),
        '',
        '(Resume attached)'
      ];
      var subject = 'Career Application: Resume' + (first || last ? ' (' + (first + ' ' + last).trim() + ')' : '');
      window.location.href = 'mailto:redgesalon.e75@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }

  /* 3. FOOTER YEAR ------------------------------------------------------------ */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
