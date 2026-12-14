/* Swift Copy Printing
   1. Office hours and the "open now" sign (New York time)
   2. Services page: jump menu and A–Z search */
(function () {
  'use strict';

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock. Weekends are by appointment. */
  var HOURS = {
    1: ['09:00', '17:00'],
    2: ['09:00', '17:00'],
    3: ['09:00', '17:00'],
    4: ['09:00', '17:00'],
    5: ['09:00', '17:00']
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
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
    } catch (e) {
      var d = new Date(); return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
      return;
    }
    if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
      return;
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) {
        var weekend = now.day === 0 || now.day === 6 || (now.day === 5 && i > 1);
        text.textContent = (weekend ? 'Weekends by appointment · ' : 'Closed now · ') +
          'opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
        break;
      }
    }
  });
  var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. SERVICES PAGE ------------------------------------------------------ */
  var jump = document.querySelector('[data-jump]');
  if (jump) {
    jump.addEventListener('change', function () {
      var target = jump.value && document.getElementById(jump.value);
      if (!target) return;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      var h = target.querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      jump.value = '';
    });
  }

  var input = document.querySelector('[data-az-search]');
  var list = document.querySelector('[data-az]');
  if (input && list) {
    var items = Array.prototype.slice.call(list.querySelectorAll('li'));
    var count = document.querySelector('[data-az-count]');
    var none = document.querySelector('[data-az-none]');
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var ok = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = q ? shown + (shown === 1 ? ' product matches' : ' products match') : '';
      if (none) none.hidden = !(q && shown === 0);
    });
  }
})();
