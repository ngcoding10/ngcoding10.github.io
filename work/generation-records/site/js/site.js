/* Generation Records
   1. Store hours and the "open now" sign (New York time)
   2. Walkthrough: a narrower starting view on phones (runs before tour/tour.js), and limits
      that keep the view inside the two panoramas
   3. "We're buying" form: opens the visitor's email app with their details filled in */
(function () {
  'use strict';

  var EMAIL = 'generationrecords@gmail.com';

  /* 1. HOURS ---------------------------------------------------------------
     From their site: "Open 7 days a week. Monday - Saturday 12pm-8pm, Sunday 12pm-7pm."
     0 = Sunday … 6 = Saturday, 24-hour clock. Change a line here and the sign and the
     "today" row follow. Keep the table in index.html and the JSON-LD in step. */
  var HOURS = {
    0: ['12:00', '19:00'],
    1: ['12:00', '20:00'],
    2: ['12:00', '20:00'],
    3: ['12:00', '20:00'],
    4: ['12:00', '20:00'],
    5: ['12:00', '20:00'],
    6: ['12:00', '20:00']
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
  var today = HOURS[now.day];
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  var message;
  var open = false;
  if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
    open = true;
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
    pill.classList.toggle('is-open', open);
  });

  /* 2. WALKTHROUGH ON PHONES -------------------------------------------------
     The two panoramas are long, low strips. On a tall phone frame they need a narrower
     starting view ("hfovPhone") to fill the frame from top to bottom. */
  var tourEl = document.querySelector('[data-tour]');
  var cfgEl = tourEl && tourEl.querySelector('script[type="application/json"]');
  var tourCfg = null;
  try { tourCfg = cfgEl ? JSON.parse(cfgEl.textContent) : null; } catch (e) { /* leave the walkthrough as written */ }
  if (tourCfg && window.matchMedia && window.matchMedia('(max-width: 640px)').matches) {
    (tourCfg.scenes || []).forEach(function (s) { if (s.hfovPhone) s.hfov = s.hfovPhone; });
    cfgEl.textContent = JSON.stringify(tourCfg);
  }

  /* Keep the view on the photo. Both panoramas are partial strips (270° and 238°), and
     without limits a drag, or the slow turn that starts after a few idle seconds, runs past
     their ends into black. Once the walkthrough is open this sets the left and right limits
     for each panorama (the slow turn then swings back at the edge) and stops a pinch from
     zooming out past the top and bottom of the strip. */
  if (tourEl && tourCfg && window.MutationObserver) {
    var sceneById = {};
    (tourCfg.scenes || []).forEach(function (s) { sceneById[s.id] = s; });
    var keepInside = function (viewer) {
      var s = sceneById[viewer.getScene()];
      if (!s || !s.haov || s.haov >= 360 || typeof viewer.setYawBounds !== 'function') return;
      viewer.setYawBounds([-s.haov / 2, s.haov / 2]);
      var live = viewer.getConfig && viewer.getConfig();
      if (live) live.avoidShowingBackground = true;
    };
    var watch = new MutationObserver(function () {
      var viewer = tourEl.__sfTour && tourEl.__sfTour.viewer;
      if (!viewer || !tourEl.classList.contains('is-live')) return;
      watch.disconnect();
      keepInside(viewer);
      viewer.on('load', function () { keepInside(viewer); });
    });
    watch.observe(tourEl, { attributes: true, attributeFilter: ['class'] });
  }

  /* 3. WE'RE BUYING ------------------------------------------------------------
     Their current site uses a Squarespace form. This page is plain files, so the form
     writes the email for the visitor instead (same fields as their form). */
  var form = document.querySelector('[data-sell-form]');
  if (form) {
    var note = form.querySelector('[data-sell-note]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var f = form.elements;
      var val = function (name) { return f[name] && f[name].value ? f[name].value.trim() : ''; };
      var placeEl = form.querySelector('input[name="place"]:checked');
      var qty = val('qty');
      var lines = [
        'Name: ' + val('first') + ' ' + val('last'),
        'Email: ' + val('email')
      ];
      if (val('phone')) lines.push('Phone: ' + val('phone'));
      if (qty) lines.push('Quantity (estimated number of LP\'s): ' + qty);
      if (placeEl) lines.push('Where I am located: ' + placeEl.value);
      lines.push('', val('message'));
      var subject = 'LP\'s to sell' + (qty ? ' (about ' + qty + ')' : '');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      if (note) {
        note.classList.add('is-sent');
        note.textContent = 'Your email app should open with the message ready to send. Nothing opened? Email ' + EMAIL + ' or call the store at (212) 254-1100.';
      }
    });
  }
})();
