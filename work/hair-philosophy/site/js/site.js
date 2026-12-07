/* Hair Philosophy
   1. Opening hours and the "open now" sign (New York time)
   2. Phone menu
   3. Stylists by day (from the days off on their Artists page)
   4. Gallery: "show all" and the photo viewer
   5. Booking email: fills in an email to the salon (nothing is sent from the page)
   6. Shop categories (shop.html) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'hairphilosophy180@gmail.com';

  /* 1. HOURS --------------------------------------------------------------
     From their site: "Soho: Mon - Sun 11am - 8pm" (Long Island City has the same hours).
     0 = Sunday … 6 = Saturday, 24-hour clock. If Sunday hours change, edit day 0. */
  var HOURS = {
    0: ['11:00', '20:00'],
    1: ['11:00', '20:00'],
    2: ['11:00', '20:00'],
    3: ['11:00', '20:00'],
    4: ['11:00', '20:00'],
    5: ['11:00', '20:00'],
    6: ['11:00', '20:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
      return { day: SHORT.indexOf(get('weekday')), minute: (+get('hour') % 24) * 60 + +get('minute') };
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day="' + now.day + '"]'), function (row) {
    row.classList.add('is-today');
  });

  /* 2. PHONE MENU ------------------------------------------------------------ */
  var top = document.querySelector('[data-top]');
  var menuBtn = document.querySelector('[data-menu]');
  if (top && menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = !top.classList.contains('is-open');
      top.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(top.querySelectorAll('.nav a'), function (a) {
      a.addEventListener('click', function () {
        top.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. STYLISTS BY DAY --------------------------------------------------------
     Each card has data-off with the days off listed on their site (0 = Sunday),
     "appt" for appointment only, or nothing when no days are listed. */
  var daysBox = document.querySelector('[data-days]');
  if (daysBox) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.stylist'));
    var note = document.querySelector('[data-days-note]');
    var defaultNote = note ? note.textContent : '';
    var buttons = Array.prototype.slice.call(daysBox.querySelectorAll('button'));
    var todayBtn = daysBox.querySelector('[data-day="today"]');
    if (todayBtn) todayBtn.textContent = 'Today (' + SHORT[now.day] + ')';
    daysBox.hidden = false;
    var apply = function (key) {
      var d = key === 'all' ? null : (key === 'today' ? now.day : +key);
      var shown = 0;
      cards.forEach(function (c) {
        var off = (c.getAttribute('data-off') || '').trim();
        var ok = d === null || !off || off === 'appt' || off.split(/\s+/).indexOf(String(d)) === -1;
        c.hidden = !ok;
        if (ok) shown++;
      });
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-day') === key ? 'true' : 'false'); });
      if (!note) return;
      note.textContent = d === null ? defaultNote :
        shown + ' stylists don’t list ' + DAYS[d] + ' as a day off. Mino works by appointment only; Wilson and Gaven have no days listed, so call to check.';
    };
    daysBox.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (b) apply(b.getAttribute('data-day'));
    });
  }

  /* 4. GALLERY ------------------------------------------------------------------ */
  var grids = Array.prototype.slice.call(document.querySelectorAll('[data-gallery]'));
  grids.forEach(function (grid) {
    var fold = +grid.getAttribute('data-fold') || 0;
    var figs = grid.querySelectorAll('figure');
    var more = grid.parentNode.querySelector('[data-more]');
    if (!fold || figs.length <= fold || !more) { grid.classList.remove('is-folded'); return; }
    for (var i = fold; i < figs.length; i++) figs[i].classList.add('is-extra');
    more.hidden = false;
    more.addEventListener('click', function () {
      grid.classList.remove('is-folded');
      more.hidden = true;
      var first = figs[fold].querySelector('button');
      if (first) first.focus();
    });
  });

  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var lbImg = box.querySelector('[data-lb-img]');
    var lbCap = box.querySelector('[data-lb-cap]');
    var set = [], at = 0, opener = null;
    var show = function (i) {
      at = (i + set.length) % set.length;
      var img = set[at].querySelector('img');
      var cap = set[at].parentNode.querySelector('figcaption');
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt + (cap ? ' · ' + cap.textContent : '') + '  (' + (at + 1) + ' of ' + set.length + ')';
    };
    grids.forEach(function (grid) {
      var btns = Array.prototype.slice.call(grid.querySelectorAll('button'));
      btns.forEach(function (b, i) {
        var img = b.querySelector('img');
        if (img) b.setAttribute('aria-label', 'Open photo: ' + img.alt);
        b.addEventListener('click', function () {
          set = btns; opener = b;
          show(i);
          box.showModal();
        });
      });
    });
    box.querySelector('[data-lb-prev]').addEventListener('click', function () { show(at - 1); });
    box.querySelector('[data-lb-next]').addEventListener('click', function () { show(at + 1); });
    box.querySelector('[data-lb-close]').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    box.addEventListener('close', function () { if (opener) opener.focus(); });
  }

  /* 5. BOOKING EMAIL --------------------------------------------------------------
     Their old site had a contact form. This version writes the same message into the
     visitor's own email app, addressed to the salon. */
  var form = document.querySelector('[data-mail]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var val = function (n) { var el = f.namedItem(n); return el ? el.value.trim() : ''; };
      var subject = (val('subject') || 'Appointment') + (val('service') ? ' (' + val('service') + ')' : '');
      var body = val('message') + '\n\n' +
        (val('name') ? 'Name: ' + val('name') + '\n' : '') +
        'Phone: ' + val('phone') + '\n' +
        'Booking services: ' + (val('service') || '-');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* 6. SHOP CATEGORIES ----------------------------------------------------------- */
  var cats = document.querySelector('[data-cats]');
  if (cats) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.product'));
    var catBtns = Array.prototype.slice.call(cats.querySelectorAll('button'));
    var count = document.querySelector('[data-cat-count]');
    cats.hidden = false;
    cats.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      var c = b.getAttribute('data-cat');
      var n = 0;
      items.forEach(function (p) {
        var hit = c === 'all' || (' ' + p.getAttribute('data-cat') + ' ').indexOf(' ' + c + ' ') !== -1;
        p.hidden = !hit;
        if (hit) n++;
      });
      catBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (count) count.textContent = n + (n === 1 ? ' product' : ' products');
    });
  }
})();
