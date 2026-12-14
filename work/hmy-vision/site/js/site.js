/* HMY Vision
   1. Opening hours and the "open now" sign for each shop (New York time)
   2. Contact lens search
   3. Footer year */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Saturday is closed at both shops. */
  var HOURS = {
    gramercy: { 0: ['11:00', '17:00'], 1: ['10:00', '19:00'], 2: ['10:00', '19:00'], 3: ['10:00', '19:00'], 4: ['10:00', '19:00'], 5: ['10:00', '18:00'] },
    ues: { 0: ['11:00', '17:00'], 1: ['10:00', '18:30'], 2: ['10:00', '18:30'], 3: ['10:00', '18:30'], 4: ['10:00', '18:30'], 5: ['10:00', '18:00'] }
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var hours = HOURS[pill.getAttribute('data-open-status')] || HOURS.gramercy;
    var now = nowInNewYork(), today = hours[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (hours[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(hours[d][0]); break; }
      }
    }
  });

  /* 2. CONTACT LENS SEARCH -------------------------------------------------- */
  var input = document.querySelector('[data-lens-search]');
  if (input) {
    var groups = Array.prototype.slice.call(document.querySelectorAll('.lens-group'));
    var count = document.querySelector('[data-lens-count]');
    var empty = document.querySelector('[data-lens-empty]');
    var fold = function (s) { return (s || '').toLowerCase().replace(/[®™]/g, ''); };
    var run = function () {
      var words = fold(input.value.trim()).split(/\s+/).filter(Boolean);
      var shown = 0;
      groups.forEach(function (g) {
        var head = fold(g.querySelector('h3').textContent);
        var any = false;
        Array.prototype.forEach.call(g.querySelectorAll('li'), function (li) {
          var hay = head + ' ' + fold(li.textContent);
          var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
          li.hidden = !ok;
          if (ok) { any = true; shown++; }
        });
        g.hidden = !any;
      });
      if (empty) empty.hidden = !(words.length && shown === 0);
      count.textContent = words.length ? (shown === 1 ? '1 lens matches' : shown + ' lenses match') : '';
    };
    input.addEventListener('input', run);
  }

  /* 3. YEAR ----------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) { el.textContent = new Date().getFullYear(); });
})();
