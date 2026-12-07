/* AKIKO Nails
   1. Opening hours and the "open now" sign (New York time)
   2. Nail art tiers: one tier at a time on screen, with tabs */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     From the footer of their website: Monday–Wednesday 11 AM–8 PM, Thursday–Friday 11 AM–9 PM,
     Saturday–Sunday 10 AM–8 PM. 0 = Sunday … 6 = Saturday, 24h clock.
     Edit here when the salon changes its hours (and the table in the Visit section). */
  var HOURS = {
    0: ['10:00', '20:00'],
    1: ['11:00', '20:00'],
    2: ['11:00', '20:00'],
    3: ['11:00', '20:00'],
    4: ['11:00', '21:00'],
    5: ['11:00', '21:00'],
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
  function updateHours() {
    var now = nowInNewYork(), today = HOURS[now.day];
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
      pill.classList.toggle('is-open', open);
      pill.classList.toggle('is-closed', !open);
      if (message) text.textContent = message;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
      row.classList.toggle('is-today', +row.getAttribute('data-day') === now.day);
    });
  }
  updateHours();
  setInterval(updateHours, 60 * 1000);

  /* 2. NAIL ART TIERS --------------------------------------------------------
     Without JavaScript all five tiers simply stack. With it, the tabs show one tier at a time. */
  var tabs = document.querySelector('[data-tier-tabs]');
  if (tabs) {
    var buttons = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
    var panels = buttons.map(function (b) { return document.getElementById(b.getAttribute('aria-controls')); });
    var select = function (index, focus) {
      buttons.forEach(function (b, i) {
        var on = i === index;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) buttons[index].focus();
    };
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i, false); });
      b.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % buttons.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + buttons.length) % buttons.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = buttons.length - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });
    panels.forEach(function (p) { if (p) p.tabIndex = 0; });
    tabs.hidden = false;
    select(0, false);
  }
})();
