/* Opening hours, "open now", and the menu tabs.
   Edit HOURS when the hours change (0 = Sunday … 6 = Saturday, 24h clock, "24:00" = midnight).
   Times are worked out in New York time, whatever the visitor's own time zone. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var HOURS = {
    0: ['10:30', '22:00'],
    1: ['11:30', '23:00'],
    2: ['11:30', '23:00'],
    3: ['11:30', '23:00'],
    4: ['11:30', '23:00'],
    5: ['11:30', '24:00'],
    6: ['10:30', '24:00']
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

  // current day and minute in New York
  var day, minute;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
    day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    minute = (+get('hour') % 24) * 60 + +get('minute');
  } catch (e) {
    var now = new Date(); day = now.getDay(); minute = now.getHours() * 60 + now.getMinutes();
  }
  var today = HOURS[day];

  var row = document.querySelector('[data-hours] tr[data-day="' + day + '"]');
  if (row) row.classList.add('is-today');

  var todayHours = document.querySelector('[data-today-hours]');
  if (todayHours && today) todayHours.textContent = DAYS[day] + ', ' + label(today[0]) + ' – ' + label(today[1]);

  var pill = document.querySelector('[data-open-status]');
  var text = document.querySelector('[data-open-text]');
  if (pill && text) {
    if (today && minute >= mins(today[0]) && minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]) + (day === 5 || day === 6 ? ', bar later' : '');
    } else if (today && minute < mins(today[0])) {
      text.textContent = 'Opens today at ' + label(today[0]);
    } else {
      var d = (day + 1) % 7;
      text.textContent = 'Closed now · opens tomorrow at ' + label(HOURS[d][0]);
    }
  }

  // menu tabs (without JavaScript both menus simply show one after the other)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(next); next.focus();
      }
    });
  });
  // weekend mornings open on the brunch menu
  if (tabs.length) select(tabs[(day === 0 || day === 6) && minute < 16 * 60 ? 1 : 0]);
})();
