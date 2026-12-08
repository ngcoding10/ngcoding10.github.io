/* MEY New York
   1. Opening days and the "open today" sign for the salon (New York time)
   2. MEY Basement, the vintage store downstairs, and its "open now" sign
   3. Today's row in the hours table
   4. A link to one of the "Things to keep in mind" opens it */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* HOURS ---------------------------------------------------------------------
     0 = Sunday … 6 = Saturday.
     true            = open that day, times not listed
     ['10:00','19:00'] = open with times (24h clock)
     null            = closed
     The salon: "Open: Mon - Sun, Wed closed". Opening times are not published,
     so the sign says whether today is an open day. Once times are confirmed,
     replace each true with them, e.g. 1: ['10:00', '19:00'], and the sign
     switches to "Open now · until 7pm" by itself. */
  var HOURS = { 0: true, 1: true, 2: true, 3: null, 4: true, 5: true, 6: true };

  /* MEY Basement (vintage store): Thursday to Tuesday 11:00am to 7:00pm, Wednesday closed */
  var BASEMENT_HOURS = {
    0: ['11:00', '19:00'],
    1: ['11:00', '19:00'],
    2: ['11:00', '19:00'],
    3: null,
    4: ['11:00', '19:00'],
    5: ['11:00', '19:00'],
    6: ['11:00', '19:00']
  };

  var SCHEDULES = { '': HOURS, salon: HOURS, basement: BASEMENT_HOURS };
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
      var d = new Date(); return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }
  // "closed Wednesdays" from the days marked null
  function closedDays(hours) {
    var names = [];
    for (var d = 0; d < 7; d++) if (!hours[d]) names.push(DAYS[d] + 's');
    return names.length ? 'closed ' + names.join(' and ') : 'open every day';
  }
  // next open day after today: { offset, day }
  function nextOpen(hours, from) {
    for (var i = 1; i <= 7; i++) {
      var d = (from + i) % 7;
      if (hours[d]) return { offset: i, day: d };
    }
    return null;
  }
  function when(n) { return n.offset === 1 ? 'tomorrow' : DAYS[n.day]; }

  /* 1 + 2. THE SIGNS ------------------------------------------------------------ */
  var now = nowInNewYork();
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var hours = SCHEDULES[pill.getAttribute('data-open-status') || ''] || HOURS;
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = hours[now.day];
    var next = nextOpen(hours, now.day);
    if (today === true) {
      // open day, no published times
      pill.classList.add('is-open');
      text.textContent = 'Open today (' + DAYS[now.day] + ') · ' + closedDays(hours);
    } else if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else if (next) {
      var at = hours[next.day] === true ? '' : ' at ' + label(hours[next.day][0]);
      text.textContent = (today ? 'Closed now' : 'Closed today (' + DAYS[now.day] + ')') + ' · opens ' + when(next) + at;
    }
  });

  /* 3. TODAY IN THE HOURS TABLE ------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day="' + now.day + '"]'), function (row) {
    row.classList.add('is-today');
    var th = row.querySelector('th');
    if (th) th.setAttribute('aria-label', th.textContent + ' (today)');
  });

  /* 4. OPEN A POLICY FROM A LINK ------------------------------------------------- */
  function openFromHash() {
    var id = decodeURIComponent((window.location.hash || '').slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();
