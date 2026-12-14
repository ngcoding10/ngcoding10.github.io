/* Nonstop Style
   1. Opening hours and the "open now" sign (New York time)
   2. Team filter by salon
   3. "Write the email" request form
   4. Photo viewer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'nonstop.style.nyc@gmail.com';

  /* 1. HOURS --------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24h clock. Closed on Mondays. */
  var HOURS = {
    0: ['10:00', '20:00'],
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
  var rows = document.querySelectorAll('.hours__list > div');
  if (rows[now.day]) rows[now.day].classList.add('is-today');

  /* 2. TEAM FILTER ---------------------------------------------------------- */
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    filter.hidden = false;
    var members = document.querySelectorAll('.member');
    filter.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-f]') : null;
      if (!b) return;
      var f = b.getAttribute('data-f');
      Array.prototype.forEach.call(filter.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      Array.prototype.forEach.call(members, function (m) {
        var locs = (m.getAttribute('data-loc') || '').split(' ');
        m.hidden = !(f === 'all' || locs.indexOf('all') !== -1 || locs.indexOf(f) !== -1);
      });
    });
  }

  /* 3. REQUEST FORM: builds an email the visitor sends from their own app ---- */
  var form = document.querySelector('[data-ask-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
      var subject = v('kind') + ' · ' + v('salon') + ' · ' + v('name');
      var body = [
        'Name: ' + v('name'),
        'Phone: ' + v('phone'),
        'Hair or nails: ' + v('kind'),
        'Salon: ' + v('salon'),
        'Stylist / artist: ' + (v('who') || 'No preference'),
        'Dates and times: ' + (v('when') || '-'),
        '',
        v('msg')
      ].join('\n');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* 4. PHOTO VIEWER --------------------------------------------------------- */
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
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = img ? img.alt : '';
      box.showModal();
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('[data-close]')) box.close();
    });
    box.addEventListener('close', function () { big.removeAttribute('src'); if (opener) opener.focus(); });
  }
})();
