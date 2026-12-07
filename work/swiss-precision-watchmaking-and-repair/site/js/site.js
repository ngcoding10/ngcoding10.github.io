/* Swiss Precision Watchmaking & Repair
   1. Opening hours: the "open now" pill and today's row, worked out in New York time
   2. The running seconds hand around the hero photo
   3. Gallery: show the first 12 photos, then all; photo viewer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ---------------------------------------------------------------
     From their website (Contact page and the header on every page):
     Monday–Wednesday 8AM–5PM, Thursday 8AM–6PM, Friday 8AM–5PM, Saturday–Sunday closed.
     0 = Sunday … 6 = Saturday, 24-hour clock. Edit here when the hours change. */
  var HOURS = {
    0: null,
    1: ['08:00', '17:00'],
    2: ['08:00', '17:00'],
    3: ['08:00', '17:00'],
    4: ['08:00', '18:00'],
    5: ['08:00', '17:00'],
    6: null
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
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  var now = nowInNewYork();
  var today = HOURS[now.day];
  var statusText;
  var open = false;
  if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
    open = true;
    statusText = 'Open now · until ' + label(today[1]);
  } else if (today && now.minute < mins(today[0])) {
    statusText = 'Closed now · opens today at ' + label(today[0]);
  } else {
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { statusText = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (statusText) text.textContent = statusText;
    pill.classList.toggle('is-open', open);
  });
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. SECONDS HAND -------------------------------------------------------- */
  var hand = document.querySelector('[data-seconds] g');
  if (hand) {
    var t = new Date();
    hand.style.animationDelay = '-' + (t.getSeconds() + t.getMilliseconds() / 1000).toFixed(2) + 's';
  }

  /* 3. GALLERY ------------------------------------------------------------- */
  var grid = document.querySelector('[data-gallery]');
  var more = document.querySelector('[data-gallery-more]');
  if (grid && more && grid.children.length > 12) {
    grid.classList.add('is-collapsed');
    more.parentNode.hidden = false;
    more.addEventListener('click', function () {
      grid.classList.remove('is-collapsed');
      more.parentNode.hidden = true;
      var next = grid.children[12] && grid.children[12].querySelector('a');
      if (next) next.focus();
    });
  }

  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lb]'));
    var big = box.querySelector('img');
    var cap = box.querySelector('.lightbox__cap');
    var index = 0;
    var opener = null;
    var show = function (i) {
      index = (i + links.length) % links.length;
      var a = links[index];
      var img = a.querySelector('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = (img ? img.alt : '') + ' · ' + (index + 1) + ' of ' + links.length;
    };
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        opener = a;
        show(i);
        box.showModal();
      });
    });
    box.querySelector('[data-prev]').addEventListener('click', function () { show(index - 1); });
    box.querySelector('[data-next]').addEventListener('click', function () { show(index + 1); });
    box.querySelector('[data-close]').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
    box.addEventListener('close', function () {
      if (opener) {
        var li = opener.closest('li');
        if (grid && grid.classList.contains('is-collapsed') && li && Array.prototype.indexOf.call(grid.children, li) >= 12) {
          grid.classList.remove('is-collapsed');
          if (more) more.parentNode.hidden = true;
        }
        opener.focus();
      }
    });
  }
})();
