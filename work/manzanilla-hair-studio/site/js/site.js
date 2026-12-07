/* Manzanilla Hair Studio
   1. Opening hours and the "open now" sign (New York time)
   2. The contact form: opens the visitor's email app with the message filled in */
(function () {
  'use strict';

  /* 1. HOURS --------------------------------------------------------------
     From their site: "Wednesday - Monday, 9am - 8pm" (so closed on Tuesday).
     0 = Sunday … 6 = Saturday, 24h clock. Change these when the hours change;
     the table in the "find us" section is plain HTML, so update it too. */
  var HOURS = {
    0: ['09:00', '20:00'],
    1: ['09:00', '20:00'],
    2: null,
    3: ['09:00', '20:00'],
    4: ['09:00', '20:00'],
    5: ['09:00', '20:00'],
    6: ['09:00', '20:00']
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
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];

  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) {
          text.textContent = (today ? 'Closed now' : 'Closed today') + ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
          break;
        }
      }
    }
  });

  /* 2. CONTACT FORM ----------------------------------------------------------
     A plain site has no server to receive form posts, so the form writes the
     email for the visitor: it opens their email app addressed to the salon. */
  var form = document.querySelector('form[data-mailto]');
  if (form) {
    var note = form.querySelector('[data-form-note]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var v = function (name) { var f = form.elements[name]; return f ? f.value.trim() : ''; };
      var name = (v('first') + ' ' + v('last')).trim();
      var body = v('message') + '\n\n' + name + '\nEmail: ' + v('email') + '\nPhone: ' + v('phone');
      var href = 'mailto:' + form.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent('Message from ' + name) +
        '&body=' + encodeURIComponent(body);
      window.location.href = href;
      if (note) note.textContent = 'Your email app should open with the message ready to send. If it doesn’t, write to info@manzanillales.com.';
    });
  }
})();
