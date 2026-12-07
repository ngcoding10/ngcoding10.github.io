/* IKAL Spa + Face Salon
   1. Opening hours and the "open now" sign (New York time)
   2. Menu sections: links and #addresses open the right section */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     From the footer of ikalbodysoul.com: Monday — Friday 10:00am — 8:00pm,
     Saturday — Sunday 11:00am — 7:00pm. 0 = Sunday … 6 = Saturday, 24h clock. */
  var HOURS = {
    0: ['11:00', '19:00'],
    1: ['10:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['11:00', '19:00']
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
  function updateHours() {
    var now = nowInNewYork(), today = HOURS[now.day];
    Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
      var text = pill.querySelector('[data-open-text]') || pill;
      pill.classList.remove('is-open');
      if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
        pill.classList.add('is-open');
        text.textContent = 'Open now · until ' + label(today[1]);
      } else if (today && now.minute < mins(today[0])) {
        text.textContent = 'Closed now · opens today at ' + label(today[0]);
      } else {
        for (var i = 1; i <= 7; i++) {
          var d = (now.day + i) % 7;
          if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
        }
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
      row.classList.toggle('is-today', +row.getAttribute('data-day') === now.day);
    });
  }
  updateHours();
  setInterval(updateHours, 60000);

  /* 2. OPEN THE SECTION A LINK POINTS TO ----------------------------------- */
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function openTarget(id, scroll) {
    if (!id) return;
    var el;
    try { el = document.getElementById(decodeURIComponent(id)); } catch (e) { return; }
    if (!el) return;
    var node = el, opened = false;
    while (node && node !== document.body) {
      if (node.tagName === 'DETAILS' && !node.open) { node.open = true; opened = true; }
      node = node.parentElement;
    }
    if (scroll || opened) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var el = id && document.getElementById(id);
    if (!el) return;
    var inDetails = el.tagName === 'DETAILS' || (el.closest && el.closest('details'));
    if (!inDetails) return;
    e.preventDefault();
    if (history.replaceState) history.replaceState(null, '', '#' + id); else location.hash = id;
    openTarget(id, true);
    var sum = el.tagName === 'DETAILS' ? el.querySelector('summary') : null;
    if (sum) sum.focus({ preventScroll: true });
  });
  window.addEventListener('hashchange', function () { openTarget(location.hash.slice(1), true); });
  if (location.hash) openTarget(location.hash.slice(1), true);
})();
