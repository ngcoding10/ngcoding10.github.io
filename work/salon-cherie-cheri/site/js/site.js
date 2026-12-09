/* Salon Chérie Chéri
   1. Opening hours: the "open now" sign (New York time) and today's row in the hours table
   2. "Need more information?": opens the visitor's email app with the message filled in */
(function () {
  'use strict';

  /* 1. HOURS ------------------------------------------------------------------
     From the salon's own site. 0 = Sunday … 6 = Saturday, 24-hour clock.
     Sunday is not listed: add it here (or set it to null for closed) once confirmed. */
  var HOURS = {
    1: ['10:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '19:00'],
    6: ['09:00', '18:00']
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
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute')
      };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function listed(day) { return Object.prototype.hasOwnProperty.call(HOURS, day); }

  var now = nowInNewYork();
  var today = HOURS[now.day];
  var message, state;

  if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
    state = 'is-open';
    message = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    state = 'is-closed';
    message = 'Closed now · opens today at ' + label(today[0]);
  } else if (!listed(now.day)) {
    message = DAYS[now.day] + ' hours not listed · please call ahead';
  } else {
    state = 'is-closed';
    var next = (now.day + 1) % 7;
    if (!listed(next)) message = 'Closed now · ' + DAYS[next] + ' hours not listed';
    else if (HOURS[next]) message = 'Closed now · opens tomorrow at ' + label(HOURS[next][0]);
    else message = 'Closed now';
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    text.textContent = message;
    if (state) pill.classList.add(state);
  });

  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) {
    row.classList.add('is-today');
    var th = row.querySelector('th');
    if (th) th.insertAdjacentHTML('beforeend', '<span class="sr-only"> (today)</span>');
  }

  /* 2. "NEED MORE INFORMATION?" ------------------------------------------------- */
  var form = document.querySelector('[data-mail-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var field = function (name) { var el = form.elements[name]; return el ? el.value.trim() : ''; };
      var name = field('name'), phone = field('phone'), email = field('email'), message = field('message');
      var lines = [message, '', name];
      if (phone) lines.push('Phone: ' + phone);
      if (email) lines.push('Email: ' + email);
      var subject = 'Question from the website' + (name ? ' (' + name + ')' : '');
      window.location.href = 'mailto:contact@saloncheriecheri.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
