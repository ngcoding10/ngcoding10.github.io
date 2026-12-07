/* Opening hours, "open now", and the menu tabs.
   Edit HOURS when the hours change (0 = Sunday … 6 = Saturday, 24h clock, "24:00" = midnight).
   Times are worked out in New York time, whatever the visitor's own time zone. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var HOURS = {
    0: ['10:30', '22:00'],
    1: ['11:30', '23:00'],
    2: ['11:30', '23:00'],
    3: ['11:30', '23:00'],
    4: ['11:30', '23:00'],
    5: ['11:30', '24:00'],
    6: ['10:30', '24:00']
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

  // current day and minute in New York
  var day, minute;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
    day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    minute = (+get('hour') % 24) * 60 + +get('minute');
  } catch (e) {
    var now = new Date(); day = now.getDay(); minute = now.getHours() * 60 + now.getMinutes();
  }
  var today = HOURS[day];

  var row = document.querySelector('[data-hours] tr[data-day="' + day + '"]');
  if (row) row.classList.add('is-today');

  var todayHours = document.querySelector('[data-today-hours]');
  if (todayHours && today) todayHours.textContent = DAYS[day] + ', ' + label(today[0]) + ' – ' + label(today[1]);

  var pill = document.querySelector('[data-open-status]');
  var text = document.querySelector('[data-open-text]');
  if (pill && text) {
    if (today && minute >= mins(today[0]) && minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]) + (day === 5 || day === 6 ? ', bar later' : '');
    } else if (today && minute < mins(today[0])) {
      text.textContent = 'Opens today at ' + label(today[0]);
    } else {
      var d = (day + 1) % 7;
      text.textContent = 'Closed now · opens tomorrow at ' + label(HOURS[d][0]);
    }
  }

  // menu tabs (without JavaScript both menus simply show one after the other)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(next); next.focus();
      }
    });
  });
  // weekend mornings open on the brunch menu
  if (tabs.length) select(tabs[(day === 0 || day === 6) && minute < 16 * 60 ? 1 : 0]);

  // photo gallery: first 12 photos, a "show all" button, and a full-screen viewer
  // (without JavaScript every photo shows and each one opens as a plain image)
  var grid = document.querySelector('[data-gallery]');
  var more = document.querySelector('[data-gallery-more]');
  var box = document.querySelector('[data-lightbox]');
  if (grid) {
    var links = Array.prototype.slice.call(grid.querySelectorAll('a'));
    if (more && links.length > 12) {
      grid.classList.add('is-collapsed');
      more.hidden = false;
      more.addEventListener('click', function () {
        grid.classList.remove('is-collapsed');
        more.hidden = true;
        links[12].focus();
      });
    }
    if (box && typeof box.showModal === 'function') {
      var img = box.querySelector('img'), cap = box.querySelector('figcaption'), count = box.querySelector('.lightbox__count');
      var at = 0, opener = null;
      var show = function (i) {
        at = (i + links.length) % links.length;
        var thumb = links[at].querySelector('img');
        img.src = links[at].getAttribute('href');
        img.alt = thumb.alt;
        cap.textContent = thumb.alt;
        count.textContent = (at + 1) + ' of ' + links.length;
      };
      links.forEach(function (a, i) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          opener = a;
          show(i);
          box.showModal();
        });
      });
      box.addEventListener('click', function (e) {
        var act = e.target.getAttribute && e.target.getAttribute('data-lb');
        if (act === 'prev') show(at - 1);
        else if (act === 'next') show(at + 1);
        else if (act === 'close' || e.target === box) box.close();
      });
      box.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') show(at - 1);
        if (e.key === 'ArrowRight') show(at + 1);
      });
      var x0 = null;
      box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
        x0 = null;
      });
      box.addEventListener('close', function () {
        if (grid.classList.contains('is-collapsed') && at >= 12) { grid.classList.remove('is-collapsed'); if (more) more.hidden = true; }
        if (opener) opener.focus();
      });
    }
  }
})();
