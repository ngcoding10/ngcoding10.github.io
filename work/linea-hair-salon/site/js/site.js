/* Linea Hair Salon
   1. Opening days and the "open today" sign (New York time)
   2. Gallery: show the first photos, then "Show all"
   3. Photo viewer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     The salon is open Tuesday to Sunday. Opening times are not published yet.
     Once they are confirmed, fill in HOURS (0 = Sunday … 6 = Saturday, 24h clock)
     and the sign switches to "Open now · until 7pm" / "Closed now", e.g.
     var HOURS = { 2: ['11:00', '19:00'], 3: ['11:00', '19:00'] };               */
  var HOURS = null;
  var OPEN_DAYS = [0, 2, 3, 4, 5, 6];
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
    var now = nowInNewYork();
    if (!HOURS) {
      if (OPEN_DAYS.indexOf(now.day) !== -1) {
        pill.classList.add('is-open');
        text.textContent = 'Open today · call for times';
      } else {
        pill.classList.add('is-closed');
        text.textContent = 'Closed Mondays · open again Tuesday';
      }
      return;
    }
    var today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
      return;
    }
    pill.classList.add('is-closed');
    if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
      return;
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  });

  /* 2. GALLERY ------------------------------------------------------------- */
  var grid = document.querySelector('[data-grid]');
  var more = document.querySelector('[data-more]');
  if (grid && more && grid.querySelector('.more')) {
    grid.classList.add('is-short');
    more.hidden = false;
    more.addEventListener('click', function () {
      grid.classList.remove('is-short');
      more.hidden = true;
      var first = grid.querySelector('.more a');
      if (first) first.focus();
    });
  }

  /* 3. PHOTO VIEWER -------------------------------------------------------- */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var big = box.querySelector('img');
    var cap = box.querySelector('p');
    var opener = null;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a) return;
      e.preventDefault();
      opener = a;
      var img = a.querySelector('img');
      var credit = a.parentNode.querySelector('.credit');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      big.removeAttribute('aria-hidden');
      cap.textContent = (img ? img.alt : '') + (credit ? ' · ' + credit.textContent : '');
      box.showModal();
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('[data-close]') || e.target.classList.contains('lightbox__inner')) box.close();
    });
    box.addEventListener('close', function () { big.removeAttribute('src'); if (opener) opener.focus(); });
  }
})();
