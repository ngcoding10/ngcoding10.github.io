/* Brow Society NYC
   1. Opening hours and the "open now" sign (New York time)
   2. Today's row in the hours table
   3. Contact form: writes the email in the visitor's own mail app */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     From the home page of browsocietynyc.com: Monday to Sunday, 11am to 7pm.
     0 = Sunday … 6 = Saturday, 24-hour clock. Set a day to null when closed.
     If the two studios ever keep different hours, give each its own table. */
  var HOURS = {
    0: ['11:00', '19:00'],
    1: ['11:00', '19:00'],
    2: ['11:00', '19:00'],
    3: ['11:00', '19:00'],
    4: ['11:00', '19:00'],
    5: ['11:00', '19:00'],
    6: ['11:00', '19:00']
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

  /* 2. TODAY IN THE HOURS TABLE --------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day="' + now.day + '"]'), function (row) {
    row.classList.add('is-today');
  });

  /* 3. CONTACT FORM ----------------------------------------------------------
     A static site has no server to send a form, so this opens the visitor's
     email app with the message filled in, addressed to the studio. */
  var form = document.querySelector('[data-compose]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var v = function (name) { var f = form.elements[name]; return f ? f.value.trim() : ''; };
      var name = (v('first-name') + ' ' + v('last-name')).trim();
      var lines = [v('message'), '', '— ' + name, v('email')];
      if (v('phone')) lines.push(v('phone'));
      var href = 'mailto:info@browsocietynyc.com?subject=' + encodeURIComponent('Message from ' + name) + '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = href;
    });
  }
})();
