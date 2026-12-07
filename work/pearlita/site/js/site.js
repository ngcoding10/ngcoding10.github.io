/* Pearlita NYC
   1. Opening hours and the "open now" sign (New York time)
   2. Service menu: show one artist's services
   3. Photo viewer for the hair photos in the hero */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     Neither pearlitanyc.com nor the booking page lists opening hours, so the sign
     says "Text ahead for hours". Once Pearlita confirms its hours, fill them in
     (0 = Sunday … 6 = Saturday, 24h clock, null = closed) and the sign switches to
     "Open now · until …" / "Closed now · opens …" by New York time.
     Format: var HOURS = { 0: null, 1: ['10:00', '19:00'], 2: ['10:00', '19:00'], … };  */
  var HOURS = null;
  var NO_HOURS = 'Text ahead for hours';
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
      text.textContent = 'Closed now';
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
      }
    }
  });

  /* 2. SERVICES BY ARTIST -------------------------------------------------- */
  var NAMES = { meg: 'Meg', david: 'David', sarah: 'Sarah Spratt', yumi: 'Yumi', bri: 'Bri', ilaria: 'Ilaria', bentley: 'Bentley', pj: 'PJ' };
  var row = document.querySelector('[data-filter-row]');
  var items = Array.prototype.slice.call(document.querySelectorAll('.svc[data-artist]'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('[data-svc-group]'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var note = document.querySelector('[data-filter-note]');

  function showArtist(who) {
    if (!NAMES[who]) who = 'all';
    var shown = 0;
    items.forEach(function (li) {
      var ok = who === 'all' || li.getAttribute('data-artist') === who;
      li.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector('.svc:not([hidden])'); });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === who)); });
    if (note) note.textContent = who === 'all' ? '' : 'Showing the ' + shown + ' services booked with ' + NAMES[who] + '.';
  }
  if (row && items.length) {
    row.hidden = false;
    chips.forEach(function (c) {
      c.addEventListener('click', function () { showArtist(c.getAttribute('data-filter')); });
    });
    // "See Meg's prices" on each artist card: filter, then the link scrolls to the menu
    Array.prototype.forEach.call(document.querySelectorAll('[data-show-artist]'), function (a) {
      a.addEventListener('click', function () { showArtist(a.getAttribute('data-show-artist')); });
    });
  }

  /* 3. PHOTO VIEWER --------------------------------------------------------- */
  var dialog = null, big = null, cap = null, opener = null;
  function buildViewer() {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Photo');
    var fig = document.createElement('figure');
    big = document.createElement('img');
    big.alt = '';
    cap = document.createElement('figcaption');
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'lightbox__close';
    close.setAttribute('aria-label', 'Close photo');
    close.textContent = '×';
    fig.appendChild(big); fig.appendChild(cap);
    dialog.appendChild(fig); dialog.appendChild(close);
    document.body.appendChild(dialog);
    dialog.addEventListener('click', function (e) { if (e.target === dialog || e.target === close) dialog.close(); });
    dialog.addEventListener('close', function () { big.removeAttribute('src'); if (opener) opener.focus(); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('a[data-lb]'), function (a) {
    a.addEventListener('click', function (e) {
      if (typeof HTMLDialogElement === 'undefined') return; // old browsers just open the photo
      e.preventDefault();
      if (!dialog) buildViewer();
      opener = a;
      var img = a.querySelector('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = a.getAttribute('data-caption') || '';
      dialog.showModal();
    });
  });
})();
