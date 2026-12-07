/* Bang Bang, 62 Grand Street
   1. Opening hours and the "open now" sign (New York time)
   2. Photo viewer for the artists' work */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     From their website: 11am to 8pm, Tuesday to Sunday, closed Monday.
     0 = Sunday … 6 = Saturday, 24h clock; null = closed.               */
  var HOURS = {
    0: ['11:00', '20:00'],
    1: null,
    2: ['11:00', '20:00'],
    3: ['11:00', '20:00'],
    4: ['11:00', '20:00'],
    5: ['11:00', '20:00'],
    6: ['11:00', '20:00']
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
        if (HOURS[d]) {
          text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
          break;
        }
      }
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
    if (+row.getAttribute('data-day') === now.day) row.classList.add('is-today');
  });

  /* 2. PHOTO VIEWER -------------------------------------------------------
     Each artist's photos open full size; arrows (or swipe) move through
     that artist's set. Without JavaScript the links simply open the photo. */
  var box = document.querySelector('[data-lightbox]');
  if (!box || typeof box.showModal !== 'function') return;
  var fig = box.querySelector('[data-lb-fig]');
  var cap = box.querySelector('[data-lb-cap]');
  var set = [], at = 0, opener = null;

  function show(i) {
    at = (i + set.length) % set.length;
    var link = set[at], thumb = link.querySelector('img');
    var img = document.createElement('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    fig.innerHTML = '';
    fig.appendChild(img);
    cap.textContent = img.alt;
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-lb]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var list = link.closest('.work');
    set = Array.prototype.slice.call((list || document).querySelectorAll('a[data-lb]'));
    opener = link;
    show(set.indexOf(link));
    box.showModal();
  });
  box.querySelector('[data-lb-close]').addEventListener('click', function () { box.close(); });
  box.querySelector('[data-lb-prev]').addEventListener('click', function () { show(at - 1); });
  box.querySelector('[data-lb-next]').addEventListener('click', function () { show(at + 1); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
  });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lb__frame')) box.close();
  });
  box.addEventListener('close', function () { fig.innerHTML = ''; if (opener) opener.focus(); });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
