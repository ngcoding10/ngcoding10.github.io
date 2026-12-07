/* Anonymous Hair Salon
   1. Opening hours and the "open now" sign (New York time)
   2. Photo viewer for the album */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     From their own site: "7 Days a Week - 11am ≈ 7pm" in the footer of every page, and the
     same hours in the structured data their site gives Google.
     0 = Sunday … 6 = Saturday, 24h clock. Change a day here and the sign follows. */
  var HOURS = {
    0: ['11:00', '19:00'],
    1: ['11:00', '19:00'],
    2: ['11:00', '19:00'],
    3: ['11:00', '19:00'],
    4: ['11:00', '19:00'],
    5: ['11:00', '19:00'],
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
  // mark today in the week strip
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] [data-day]'), function (li) {
    if (+li.getAttribute('data-day') === now.day) {
      li.classList.add('is-today');
      li.setAttribute('aria-current', 'date');
    }
  });

  /* 2. PHOTO VIEWER ----------------------------------------------------------
     Every album photo links to its larger copy; with JavaScript it opens here instead. */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var fig = box.querySelector('.lightbox__fig');
    var cap = box.querySelector('.lightbox__cap');
    var big = document.createElement('img');
    big.alt = '';
    fig.appendChild(big);
    var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lb]'));
    var index = 0, opener = null;

    var show = function (i) {
      index = (i + links.length) % links.length;
      var a = links[index], img = a.querySelector('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = (img ? img.alt : '') + ' (' + (index + 1) + ' of ' + links.length + ')';
    };

    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a) return;
      e.preventDefault();
      opener = a;
      show(links.indexOf(a));
      box.showModal();
    });
    box.querySelector('[data-prev]').addEventListener('click', function () { show(index - 1); });
    box.querySelector('[data-next]').addEventListener('click', function () { show(index + 1); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lightbox__inner') || (e.target.closest && e.target.closest('[data-close]'))) box.close();
    });
    box.addEventListener('close', function () {
      big.removeAttribute('src');
      if (opener) opener.focus();
    });
  }
})();
