/* YARA SoHo
   1. Opening hours: the "open now" sign and today's row in the hours table (New York time)
   2. Menu page: the section chips follow the scroll */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ---------------------------------------------------------------
     From their website and their SoHo booking page: Tuesday to Saturday 10AM–8PM,
     Sunday and Monday closed. 0 = Sunday … 6 = Saturday, 24-hour clock.            */
  var HOURS = {
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['10:00', '20:00']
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

  var now = nowInNewYork();
  var today = HOURS[now.day];
  var open = !!(today && now.minute >= mins(today[0]) && now.minute < mins(today[1]));
  var message;
  if (open) {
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
    if (message) text.textContent = message;
    pill.classList.toggle('is-open', open);
  });
  var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. MENU CHIPS ------------------------------------------------------------ */
  var chipBar = document.querySelector('[data-chips]');
  if (chipBar && 'IntersectionObserver' in window) {
    var links = Array.prototype.slice.call(chipBar.querySelectorAll('a[href^="#"]'));
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var current = null;
    var setOn = function (id) {
      if (id === current || !byId[id]) return;
      current = id;
      links.forEach(function (a) { a.classList.remove('is-on'); a.removeAttribute('aria-current'); });
      var on = byId[id];
      on.classList.add('is-on');
      on.setAttribute('aria-current', 'true');
      // keep the active chip in view without moving the page
      var box = chipBar.getBoundingClientRect(), r = on.getBoundingClientRect();
      if (r.left < box.left || r.right > box.right) chipBar.scrollLeft += r.left - box.left - 16;
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setOn(e.target.id); });
    }, { rootMargin: '-80px 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
