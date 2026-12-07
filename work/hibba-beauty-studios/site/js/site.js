/* Hibba NYC
   1. Opening hours: the "open now" sign and today's row in the hours table (New York time)
   2. Menu tabs: one service at a time, linked from the service tiles and from the address bar (#laser …)
   3. "Request an appointment" form: opens the visitor's email app with the request filled in */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'hello@hibbanyc.com';

  /* 1. HOURS --------------------------------------------------------------
     From their site: Mon–Fri 10am–8pm, Sat–Sun 11am–6pm.
     0 = Sunday … 6 = Saturday, 24-hour clock. A closed day is null.      */
  var HOURS = {
    0: ['11:00', '18:00'],
    1: ['10:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['11:00', '18:00']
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
  var todayRow = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (todayRow) {
    todayRow.classList.add('is-today');
    var th = todayRow.querySelector('th');
    if (th) th.setAttribute('aria-label', th.textContent + ' (today)');
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = HOURS[now.day];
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

  /* 2. MENU TABS ----------------------------------------------------------
     Without JavaScript every service is listed one after another; with it,
     the menu shows one service at a time.                                 */
  var tablist = document.querySelector('[data-tabs]');
  var tabs = tablist ? Array.prototype.slice.call(tablist.querySelectorAll('[data-tab]')) : [];
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('data-tab')); });
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function indexOfPanel(id) {
    for (var i = 0; i < panels.length; i++) if (panels[i] && panels[i].id === id) return i;
    return -1;
  }
  function select(i, opts) {
    opts = opts || {};
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      if (panels[j]) panels[j].hidden = !on;
    });
    if (opts.focusTab) tabs[i].focus();
    if (opts.updateUrl) {
      try { window.history.replaceState(null, '', '#' + panels[i].id); } catch (e) { /* file:// or old browser */ }
    }
    if (opts.scroll) {
      tablist.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  if (tabs.length && panels.every(Boolean)) {
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', 'Services');
    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab');
      t.id = 'tab-' + panels[i].id;
      t.setAttribute('aria-controls', panels[i].id);
      panels[i].setAttribute('role', 'tabpanel');
      panels[i].setAttribute('aria-labelledby', t.id);
      panels[i].setAttribute('tabindex', '-1');

      t.addEventListener('click', function (e) {
        e.preventDefault();
        select(i, { updateUrl: true });
      });
      t.addEventListener('keydown', function (e) {
        var k = e.key, next = -1;
        if (k === 'ArrowRight' || k === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (k === 'Home') next = 0;
        else if (k === 'End') next = tabs.length - 1;
        if (next < 0) return;
        e.preventDefault();
        select(next, { focusTab: true, updateUrl: true });
      });
    });

    // service tiles and any other link to a service (#laser, #waxing …)
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || a.hasAttribute('data-tab')) return;
      var i = indexOfPanel(a.getAttribute('href').slice(1));
      if (i < 0) return;
      e.preventDefault();
      select(i, { updateUrl: true, scroll: true });
      panels[i].focus({ preventScroll: true });
    });

    // open the service named in the address, e.g. index.html#microblading
    var start = indexOfPanel(window.location.hash.slice(1));
    select(start < 0 ? 0 : start);
    if (start >= 0) {
      window.requestAnimationFrame(function () { tablist.scrollIntoView({ block: 'start' }); });
    }
    window.addEventListener('hashchange', function () {
      var i = indexOfPanel(window.location.hash.slice(1));
      if (i >= 0) select(i, { scroll: true });
    });
  }

  /* 3. REQUEST AN APPOINTMENT --------------------------------------------- */
  var form = document.querySelector('[data-request]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.elements.name.value || '').trim();
      var service = form.elements.service.value || 'Not sure yet';
      var note = (form.elements.note.value || '').trim();
      var subject = 'Appointment request' + (service !== 'Not sure yet' ? ': ' + service : '');
      var body = 'Hello Hibba NYC,\n\nI would like to request an appointment.\n\n' +
        'Name: ' + name + '\n' +
        'Service: ' + service + '\n' +
        (note ? 'Note: ' + note + '\n' : '') +
        '\nThank you!';
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
