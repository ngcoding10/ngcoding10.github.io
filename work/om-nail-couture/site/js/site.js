/* OM Nail Couture
   1. Opening hours and the "open now" sign (New York time)
   2. The removal picker above the services: one Book button per service, for the removal you need */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     From the "Opening hours" on their Setmore booking page (Eastern time):
     Monday to Friday 9:30 AM - 4 PM, Saturday and Sunday closed. Their own website lists no hours.
     0 = Sunday … 6 = Saturday, 24-hour clock. Edit here if the hours change. */
  var HOURS = {
    0: null,
    1: ['09:30', '16:00'],
    2: ['09:30', '16:00'],
    3: ['09:30', '16:00'],
    4: ['09:30', '16:00'],
    5: ['09:30', '16:00'],
    6: null
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + ' ' + suffix;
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
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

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
    if (!message) return;
    text.textContent = message;
    pill.classList.toggle('is-open', open);
  });

  /* 2. REMOVAL PICKER --------------------------------------------------------
     Setmore lists every service three times: with no removal, with gel removal (from OM),
     and with soak-off removal of gel from another salon (+$25 for new clients).
     The page carries all three links; the picker shows the one that fits. */
  var picker = document.querySelector('[data-removal-picker]');
  var menu = document.querySelector('[data-menu]');
  if (!picker || !menu) return;
  var note = picker.querySelector('[data-removal-note]');
  var NOTES = {
    none: 'Book buttons below are for services with no removal.',
    om: 'Book buttons below include gel removal from OM.',
    soak: 'Book buttons below include soak-off removal of gel from another salon (+$25).'
  };
  function choose(value) {
    if (!NOTES[value]) value = 'none';
    menu.setAttribute('data-removal', value);
    Array.prototype.forEach.call(picker.querySelectorAll('input[name="removal"]'), function (input) {
      input.closest('label').classList.toggle('is-checked', input.checked);
    });
    if (note) note.textContent = NOTES[value];
  }
  picker.addEventListener('change', function (e) {
    if (e.target && e.target.name === 'removal') choose(e.target.value);
  });
  var checked = picker.querySelector('input[name="removal"]:checked');
  choose(checked ? checked.value : 'none');
})();
