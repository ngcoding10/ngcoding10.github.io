/* Krystal Oh Nails
   1. Opening hours, holiday hours and the "open now" sign (New York time)
   2. Price list tabs: Basic / Add-ons / Design */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock.                                      */
  var HOURS = {
    0: ['10:00', '19:00'],
    1: ['10:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['10:00', '20:00']
  };
  // Holiday hours: null = closed all day. Thanksgiving is worked out each year.
  function holiday(y, m, d) {
    var key = m + '-' + d;
    if (key === '1-1' || key === '7-4' || key === '12-24' || key === '12-25') return { hours: null };
    if (key === '12-31') return { hours: ['10:00', '16:00'] };
    if (m === 11) {
      var first = new Date(Date.UTC(y, 10, 1)).getUTCDay();
      var thanksgiving = 1 + ((4 - first + 7) % 7) + 21;
      if (d === thanksgiving) return { hours: null };
    }
    return false;
  }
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
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return { y: +get('year'), m: +get('month'), d: +get('day'), day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var n = new Date();
      return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), day: n.getDay(), minute: n.getHours() * 60 + n.getMinutes() };
    }
  }
  // hours for the date `offset` days from today
  function hoursFor(now, offset) {
    var dt = new Date(Date.UTC(now.y, now.m - 1, now.d + offset));
    var h = holiday(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    return { day: dt.getUTCDay(), hours: h ? h.hours : HOURS[dt.getUTCDay()] || null, special: !!h };
  }

  var now = nowInNewYork();
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = hoursFor(now, 0);
    var t = today.hours;
    if (t && now.minute >= mins(t[0]) && now.minute < mins(t[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(t[1]) + (today.special ? ' (holiday hours)' : '');
    } else if (t && now.minute < mins(t[0])) {
      text.textContent = 'Closed now · opens today at ' + label(t[0]);
    } else {
      for (var i = 1; i <= 8; i++) {
        var next = hoursFor(now, i);
        if (next.hours) {
          text.textContent = (today.special && !t ? 'Closed today for the holiday' : 'Closed now') + ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[next.day]) + ' at ' + label(next.hours[0]);
          break;
        }
      }
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('tr[data-day]'), function (row) {
    if (row.getAttribute('data-day').split(' ').indexOf(String(now.day)) !== -1) row.classList.add('is-today');
  });

  /* 2. PRICE LIST TABS ------------------------------------------------------
     Without JavaScript all three lists simply show one after another.       */
  var list = document.querySelector('[data-tabs]');
  if (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var select = function (i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    list.hidden = false;
    list.parentNode.classList.add('has-tabs');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length;
        if (k === 'ArrowRight') { e.preventDefault(); select((i + 1) % n, true); }
        else if (k === 'ArrowLeft') { e.preventDefault(); select((i - 1 + n) % n, true); }
        else if (k === 'Home') { e.preventDefault(); select(0, true); }
        else if (k === 'End') { e.preventDefault(); select(n - 1, true); }
      });
    });
    select(0);
    // "see design menu" and in-page links that point inside a hidden panel open it
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href="#prices"]') : null;
      if (a) select(0);
    });
  }
})();
