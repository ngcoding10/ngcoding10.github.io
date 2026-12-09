/* KINKA
   1. Opening hours and the "open now" sign (New York time)
   2. Workshop dates: dates that have passed are hidden
   3. The "say hello" form opens an email to hello@kinka.nyc */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock. Change these when the store hours change. */
  var HOURS = {
    0: ['12:00', '19:00'],
    1: ['11:00', '20:00'],
    2: ['11:00', '20:00'],
    3: ['11:00', '20:00'],
    4: ['11:00', '20:00'],
    5: ['11:00', '20:00'],
    6: ['11:00', '21:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 12 && m === '00') return '12 PM';
    var suffix = h >= 12 ? ' PM' : ' AM';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + suffix;
  }
  function nowInNewYork() {
    var d = new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(d);
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute'),
        ymd: get('year') + '-' + get('month') + '-' + get('day')
      };
    } catch (e) {
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes(), ymd: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];

  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  var line;
  var open = !!(today && now.minute >= mins(today[0]) && now.minute < mins(today[1]));
  if (open) {
    line = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    line = 'Closed now · opens today at ' + label(today[0]);
  } else {
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { line = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    pill.classList.toggle('is-open', open);
    if (line) text.textContent = line;
  });

  /* 2. WORKSHOP DATES ------------------------------------------------------- */
  var shown = 0;
  Array.prototype.forEach.call(document.querySelectorAll('[data-event]'), function (ev) {
    var left = 0;
    Array.prototype.forEach.call(ev.querySelectorAll('[data-date]'), function (li) {
      if (li.getAttribute('data-date') < now.ymd) li.hidden = true;
      else left++;
    });
    ev.hidden = left === 0;
    if (left) shown++;
  });
  var none = document.querySelector('[data-events-none]');
  if (none && document.querySelector('[data-event]')) none.hidden = shown > 0;

  /* 3. SAY HELLO ------------------------------------------------------------- */
  var form = document.querySelector('[data-hello]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var field = function (n) { var f = form.elements.namedItem(n); return f ? f.value.trim() : ''; };
      var body = field('message') + '\n\n' + field('name') + (field('email') ? ' (' + field('email') + ')' : '');
      window.location.href = 'mailto:hello@kinka.nyc?subject=' + encodeURIComponent('Hello from Kinka Website') + '&body=' + encodeURIComponent(body);
      var done = form.querySelector('[data-hello-done]');
      if (done) done.hidden = false;
    });
  }
})();
