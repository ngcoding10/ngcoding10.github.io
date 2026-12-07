/* IRON | FEATHER
   1. Opening hours and the "open now" sign
   2. Photo viewer for the gallery and event photos */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     Their site gives no opening hours (appointments are booked online, by phone or by text),
     so the sign says "Call or text ahead for hours". Once the salon confirms its hours, fill them
     in (0 = Sunday … 6 = Saturday, 24h clock) and the sign switches to "Open now" / "Closed now"
     by New York time, e.g.
     var HOURS = { 2: ['10:00', '19:00'], 3: ['10:00', '19:00'], 6: ['10:00', '18:00'] };   */
  var HOURS = null;
  var NO_HOURS = 'Call or text ahead for hours';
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
    if (!HOURS) { text.textContent = NO_HOURS; return; }
    var now = nowInNewYork(), today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      text.textContent = NO_HOURS;
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
      }
    }
  });

  /* 2. PHOTO VIEWER --------------------------------------------------------
     Links marked data-lb open their photo full screen; the caption is the photo's description. */
  var links = document.querySelectorAll('a[data-lb]');
  var probe = document.createElement('dialog');
  if (!links.length || typeof probe.showModal !== 'function') return;

  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Photo');
  var inner = document.createElement('div');
  inner.className = 'lightbox__inner';
  var big = document.createElement('img');
  big.alt = '';
  var cap = document.createElement('p');
  var close = document.createElement('button');
  close.type = 'button';
  close.className = 'lightbox__close';
  close.textContent = 'Close';
  inner.appendChild(big); inner.appendChild(cap); inner.appendChild(close);
  box.appendChild(inner);
  document.body.appendChild(box);

  var opener = null;
  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open the photo in a new tab
      e.preventDefault();
      opener = a;
      var img = a.querySelector('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = img ? img.alt : '';
      box.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target === inner) box.close();
  });
  box.addEventListener('close', function () {
    big.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
