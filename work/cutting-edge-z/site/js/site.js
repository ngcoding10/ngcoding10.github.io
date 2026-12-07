/* Cutting Edge Salon NYC
   1. Opening hours and the "open now" sign (New York time)
   2. Gallery: show the first 12 photos, then all of them
   3. Photo viewer for the gallery */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     From the Contact page of their site: Mon–Fri 10:00am–7:30pm, Sat 10:00am–7:00pm, Sun closed.
     0 = Sunday … 6 = Saturday, 24-hour clock. Change these when the hours change. */
  var HOURS = {
    0: null,
    1: ['10:00', '19:30'],
    2: ['10:00', '19:30'],
    3: ['10:00', '19:30'],
    4: ['10:00', '19:30'],
    5: ['10:00', '19:30'],
    6: ['10:00', '19:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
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
  var openNow = !!(today && now.minute >= mins(today[0]) && now.minute < mins(today[1]));
  var message;
  if (openNow) {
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
    pill.classList.toggle('is-open', openNow);
  });
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. GALLERY: first 12, then all ------------------------------------------- */
  var gal = document.querySelector('[data-gallery]');
  var items = gal ? Array.prototype.slice.call(gal.querySelectorAll('a[data-lb]')) : [];
  if (gal && items.length > 12) {
    gal.classList.add('is-collapsed');
    var more = document.createElement('div');
    more.className = 'gal__more';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--ghost';
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'Show all ' + items.length + ' photos';
    btn.addEventListener('click', function () {
      gal.classList.remove('is-collapsed');
      btn.setAttribute('aria-expanded', 'true');
      more.remove();
      var next = items[12];
      if (next) next.focus({ preventScroll: true });
    });
    more.appendChild(btn);
    gal.parentNode.insertBefore(more, gal.nextSibling);
  }

  /* 3. PHOTO VIEWER ------------------------------------------------------------ */
  if (!items.length || typeof document.createElement('dialog').showModal !== 'function') return;
  var ICON = {
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };
  var box = document.createElement('dialog');
  box.className = 'lb';
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML =
    '<div class="lb__inner">' +
      '<figure class="lb__fig"><img class="lb__img" alt=""></figure>' +
      '<p class="lb__cap"><span class="lb__count"></span><span class="lb__text"></span></p>' +
    '</div>' +
    '<button type="button" class="lb__btn lb__prev" aria-label="Previous photo">' + ICON.prev + '</button>' +
    '<button type="button" class="lb__btn lb__next" aria-label="Next photo">' + ICON.next + '</button>' +
    '<button type="button" class="lb__btn lb__close" aria-label="Close">' + ICON.close + '</button>';
  document.body.appendChild(box);
  var big = box.querySelector('.lb__img');
  var count = box.querySelector('.lb__count');
  var cap = box.querySelector('.lb__text');
  var current = 0, opener = null;

  function show(i) {
    current = (i + items.length) % items.length;
    var a = items[current], img = a.querySelector('img');
    big.src = a.getAttribute('href');
    big.alt = img ? img.alt : '';
    count.textContent = (current + 1) + ' / ' + items.length;
    cap.textContent = img ? img.alt : '';
  }
  items.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      opener = a;
      show(i);
      box.showModal();
    });
  });
  box.querySelector('.lb__prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb__next').addEventListener('click', function () { show(current + 1); });
  box.querySelector('.lb__close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lb__inner') || e.target.classList.contains('lb__fig')) box.close();
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });
  // swipe on phones
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  box.addEventListener('close', function () {
    big.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
