/* Emaly B Color
   1. Opening hours and the "open now" sign (New York time)
   2. The work: browse by shade
   3. Photo viewer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     Her site has an "Hours" heading but no hours under it, and the map data has none either,
     so the sign says to email. Once she confirms her hours, fill them in
     (0 = Sunday … 6 = Saturday, 24h clock) and the sign switches to "Open now" / "Closed now"
     by New York time, e.g.
     var HOURS = { 2: ['10:00', '18:00'], 3: ['10:00', '18:00'] };            */
  var HOURS = null;
  var NO_HOURS = 'Email to ask about hours';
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
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
      }
    }
  });

  /* 2. THE WORK, BY SHADE ----------------------------------------------------
     Each photo carries data-shade (one or two of: blonde platinum copper pink dark).
     The counts on the buttons are worked out here, so re-sorting a photo only means
     changing its data-shade in index.html. */
  var grid = document.querySelector('[data-gallery]');
  var tiles = grid ? Array.prototype.slice.call(grid.querySelectorAll('li')) : [];
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var count = document.querySelector('[data-count]');
  var NAMES = { blonde: 'blonde', platinum: 'platinum', copper: 'copper and red', pink: 'pink', dark: 'brunette and black' };

  var more = document.querySelector('[data-more]');
  var FIRST = 12;  // the first dozen show; the rest wait behind "Show all"

  function hasShade(li, shade) {
    return shade === 'all' || (' ' + (li.getAttribute('data-shade') || '') + ' ').indexOf(' ' + shade + ' ') !== -1;
  }
  function uncap() {
    if (!grid) return;
    grid.classList.remove('is-capped');
    if (more) more.hidden = true;
  }
  if (grid && more && tiles.length > FIRST) {
    grid.classList.add('is-capped');
    more.textContent = 'Show all ' + tiles.length + ' photos';
    more.hidden = false;
    more.addEventListener('click', function () {
      uncap();
      var next = tiles[FIRST] && tiles[FIRST].querySelector('a');
      if (next) next.focus({ preventScroll: true });
    });
  }
  buttons.forEach(function (b) {
    var shade = b.getAttribute('data-filter');
    var n = b.querySelector('[data-n]');
    if (n) n.textContent = tiles.filter(function (li) { return hasShade(li, shade); }).length;
    b.addEventListener('click', function () {
      uncap();
      var shown = 0;
      tiles.forEach(function (li) {
        var ok = hasShade(li, shade);
        li.hidden = !ok;
        if (ok) shown++;
      });
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (count) count.textContent = shade === 'all' ? '' : 'Showing ' + shown + (shown === 1 ? ' photo' : ' photos') + ': ' + NAMES[shade] + '.';
    });
  });

  /* 3. PHOTO VIEWER ----------------------------------------------------------- */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function' && grid) {
    var big = box.querySelector('[data-lb-img]');
    var cap = box.querySelector('[data-lb-cap]');
    var current = null, opener = null;

    var visibleLinks = function () {
      return Array.prototype.slice.call(grid.querySelectorAll('li:not([hidden]) a[data-lb]'));
    };
    var show = function (a) {
      var links = visibleLinks();
      var img = a.querySelector('img');
      current = a;
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = (img ? img.alt + ' · ' : '') + (links.indexOf(a) + 1) + ' of ' + links.length;
    };
    var step = function (dir) {
      var links = visibleLinks();
      if (!links.length) return;
      var i = links.indexOf(current);
      show(links[(i + dir + links.length) % links.length]);
    };

    grid.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a) return;
      e.preventDefault();
      opener = a;
      show(a);
      box.showModal();
    });
    box.querySelector('[data-lb-prev]').addEventListener('click', function () { step(-1); });
    box.querySelector('[data-lb-next]').addEventListener('click', function () { step(1); });
    box.querySelector('[data-lb-close]').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lightbox__inner')) box.close();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
    // swipe left / right on phones
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });
    box.addEventListener('close', function () {
      big.removeAttribute('src');
      if (opener) opener.focus();
    });
  }
})();
