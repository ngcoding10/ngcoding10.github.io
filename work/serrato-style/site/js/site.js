/* Serrato Style
   1. Opening hours and the "open now" sign (New York time)
   2. Before & after sliders */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. By appointment only. */
  var HOURS = {
    3: ['10:00', '18:00'],
    4: ['10:00', '18:00'],
    5: ['10:00', '18:00'],
    6: ['10:00', '18:00']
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
      var d = new Date(); return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var now = nowInNewYork(), today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]) + ' · by appointment';
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
      }
    }
  });

  /* 2. BEFORE & AFTER ------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll('.ba__frame'), function (frame) {
    var range = document.createElement('input');
    range.type = 'range'; range.min = 0; range.max = 100; range.value = 50;
    range.className = 'ba__range';
    range.setAttribute('aria-label', 'Slide to compare before and after');
    var handle = document.createElement('span');
    handle.className = 'ba__handle'; handle.setAttribute('aria-hidden', 'true'); handle.textContent = '↔';
    frame.appendChild(range); frame.appendChild(handle);
    range.addEventListener('input', function () { frame.style.setProperty('--pos', range.value + '%'); });
  });
  var more = document.querySelector('[data-ba-more]');
  var extra = document.querySelectorAll('.ba--more');
  if (more && extra.length) {
    Array.prototype.forEach.call(extra, function (f) { f.classList.add('is-hidden'); });
    more.hidden = false;
    more.addEventListener('click', function () {
      Array.prototype.forEach.call(extra, function (f) { f.classList.remove('is-hidden'); });
      more.hidden = true;
      var first = extra[0].querySelector('.ba__range');
      if (first) first.focus();
    });
  }
})();
