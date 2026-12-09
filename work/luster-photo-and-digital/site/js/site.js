/* Luster Photo & Digital
   1. Business hours and the "open now" sign (New York time)
   2. Price switchers on phones: pick a film process, or a giclee paper, and the tables show just that
   3. The map loads only when someone asks for it */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     Business hours: Mon.–Fri. 10:00am–8:00pm, Sat. 12:00pm–7:00pm, Sun. closed.
     0 = Sunday … 6 = Saturday, 24-hour clock. A day that is left out is closed. */
  var HOURS = {
    1: ['10:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['12:00', '19:00']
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
  var open = !!(today && now.minute >= mins(today[0]) && now.minute < mins(today[1]));
  var sign;
  if (open) {
    sign = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    sign = 'Closed now · opens today at ' + label(today[0]);
  } else {
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { sign = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (sign) text.textContent = sign;
    pill.classList.toggle('is-open', open);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] [data-day]'), function (row) {
    if (+row.getAttribute('data-day') !== now.day) return;
    row.classList.add('is-today');
    row.setAttribute('aria-current', 'date');
    var day = row.firstElementChild;
    if (day) {
      var tag = document.createElement('span');
      tag.className = 'sr-only';
      tag.textContent = ' (today)';
      day.appendChild(tag);
    }
  });

  /* 2. PRICE SWITCHERS ------------------------------------------------------
     On a phone, wide price tables show one film process (or one giclee paper) at a time.
     Wider screens show the whole table, so the switchers are hidden there. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-switch]'), function (box) {
    var target = document.getElementById(box.getAttribute('data-switch'));
    if (!target) return;
    box.addEventListener('change', function (e) {
      if (e.target && e.target.value) target.setAttribute('data-show', e.target.value);
    });
  });

  /* 3. MAP ------------------------------------------------------------------ */
  var load = document.querySelector('[data-map-load]');
  if (load) {
    load.addEventListener('click', function () {
      var box = load.closest('[data-map]');
      var frame = document.createElement('iframe');
      frame.src = load.getAttribute('data-src');
      frame.title = 'Map: Luster Photo & Digital, 121 Avenue A, New York';
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.setAttribute('allowfullscreen', '');
      box.innerHTML = '';
      box.appendChild(frame);
      box.classList.add('is-loaded');
      frame.focus();
    });
  }
})();
