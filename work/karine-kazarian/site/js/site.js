/* Kariné Kazarian · Luxury Skincare
   1. Opening hours and the "open now" sign (New York time, both studios keep the same hours)
   2. Seasonal blocks that hide themselves after their last day (data-until="YYYY-MM-DD")
   3. Consultation form: opens an email with the answers filled in
   4. Shop directory: all groups open on wide screens */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'info@karinekazarian.com';

  /* 1. HOURS ---------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Same hours at Greenwich Village
     and the Upper East Side: Mon–Sat 10am–7pm, Sunday 11am–6pm. */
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
    if (h === 24 || h === 0) return 'midnight';
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + suffix;
  }
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute'),
        date: get('year') + '-' + get('month') + '-' + get('day')
      };
    } catch (e) {
      var d = new Date();
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes(), date: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
    }
  }

  var now = nowInNewYork();

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · both studios until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · both studios open today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) {
          text.textContent = 'Closed now · both studios open ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
          break;
        }
      }
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
    if (+row.getAttribute('data-day') === now.day) {
      row.classList.add('is-today');
      var th = row.querySelector('th');
      if (th) th.setAttribute('aria-label', th.textContent + ' (today)');
    }
  });

  /* 2. SEASONAL BLOCKS ------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll('[data-until]'), function (el) {
    var last = el.getAttribute('data-until');
    if (last && now.date > last) el.hidden = true;
  });

  /* 3. CONSULTATION FORM ---------------------------------------------------- */
  var form = document.querySelector('[data-consult]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (name) { var f = form.elements[name]; return f && f.value ? f.value.trim() : ''; };
      var checked = function (name) {
        return Array.prototype.filter.call(form.querySelectorAll('input[name="' + name + '"]'), function (c) { return c.checked; })
          .map(function (c) { return c.value; });
      };
      var lines = ['Hello, I would like a skincare consultation.', ''];
      if (val('Name')) lines.push('Name: ' + val('Name'));
      if (val('Phone')) lines.push('Phone: ' + val('Phone'));
      if (val('Age')) lines.push('Age: ' + val('Age'));
      if (val('Gender')) lines.push('Gender: ' + val('Gender'));
      var concerns = checked('Concerns'), areas = checked('Areas');
      if (concerns.length) lines.push('Main concerns: ' + concerns.join(', '));
      if (areas.length) lines.push('Areas: ' + areas.join(', '));
      if (val('Message')) { lines.push(''); lines.push(val('Message')); }
      var subject = 'Consultation request' + (val('Name') ? ' from ' + val('Name') : '');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }

  /* 4. SHOP DIRECTORY ------------------------------------------------------- */
  if (window.matchMedia && window.matchMedia('(min-width: 960px)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.dir'), function (d) { d.open = true; });
  }
})();
