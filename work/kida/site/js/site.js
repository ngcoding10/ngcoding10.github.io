/* KIDA NYC
   1. Opening hours, holiday closures and the "open now" sign (New York time)
   2. Holiday notices that hide themselves once the dates have passed
   3. Photo viewer for the tattoo gallery
   4. Flash collection filters (flash.html) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS --------------------------------------------------------------
     From kidanyc.com: Mon 9am – 5pm; Tue – Fri 9am – 6pm; Sat – Sun 10am – 6pm.
     0 = Sunday … 6 = Saturday, 24h clock. */
  var HOURS = {
    0: ['10:00', '18:00'],
    1: ['09:00', '17:00'],
    2: ['09:00', '18:00'],
    3: ['09:00', '18:00'],
    4: ['09:00', '18:00'],
    5: ['09:00', '18:00'],
    6: ['10:00', '18:00']
  };
  /* Days the shop is closed, from the holiday notice on their site (YYYY-MM-DD).
     Add next year's dates here when the owner posts them. */
  var CLOSED = {
    '2026-11-26': 'Thanksgiving',
    '2026-11-27': 'Thanksgiving',
    '2026-12-25': 'Christmas',
    '2026-12-26': 'Christmas'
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
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function nowInNewYork() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
        weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; };
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute'),
        y: +get('year'), m: +get('month'), d: +get('day')
      };
    } catch (e) {
      var n = new Date();
      return { day: n.getDay(), minute: n.getHours() * 60 + n.getMinutes(), y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() };
    }
  }
  // the calendar date i days after today's New York date, as YYYY-MM-DD
  function dateAfter(now, i) {
    var t = new Date(Date.UTC(now.y, now.m - 1, now.d + i));
    return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate());
  }

  var now = nowInNewYork();
  var todayKey = dateAfter(now, 0);

  function nextOpening() {
    for (var i = 1; i <= 14; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d] && !CLOSED[dateAfter(now, i)]) {
        return 'opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
      }
    }
    return '';
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var today = HOURS[now.day];
    if (CLOSED[todayKey]) {
      pill.classList.add('is-closed-day');
      text.textContent = 'Closed today for ' + CLOSED[todayKey] + ' · ' + nextOpening();
    } else if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]) + ' today';
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      text.textContent = 'Closed now · ' + nextOpening();
    }
  });

  // mark today's row in the hours table
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
    if (+row.getAttribute('data-day') === now.day) row.classList.add('is-today');
  });

  /* 2. HOLIDAY NOTICES --------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-notice][data-until]'), function (el) {
    if (todayKey >= el.getAttribute('data-until')) el.hidden = true;
  });

  /* 3. PHOTO VIEWER ------------------------------------------------------ */
  var viewer = document.querySelector('[data-viewer]');
  var viewerImg = viewer && viewer.querySelector('[data-viewer-img]');
  if (viewer && viewerImg && typeof viewer.showModal === 'function') {
    Array.prototype.forEach.call(document.querySelectorAll('[data-gallery] a'), function (a) {
      a.addEventListener('click', function (e) {
        var thumb = a.querySelector('img');
        e.preventDefault();
        viewerImg.src = a.getAttribute('href');
        viewerImg.alt = thumb ? thumb.alt : '';
        viewer.showModal();
      });
    });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  }

  /* 4. FLASH FILTERS ----------------------------------------------------- */
  var browse = document.querySelector('[data-flash]');
  if (browse) {
    var cards = Array.prototype.slice.call(browse.querySelectorAll('.fl'));
    var search = browse.querySelector('[data-flash-search]');
    var cat = browse.querySelector('[data-filter-cat]');
    var count = browse.querySelector('[data-flash-count]');
    var empty = browse.querySelector('[data-flash-empty]');
    var resets = browse.querySelectorAll('[data-flash-reset]');
    var state = { artist: '', session: '' };
    var groups = {};
    Array.prototype.forEach.call(browse.querySelectorAll('[data-filter]'), function (g) {
      var key = g.getAttribute('data-filter');
      groups[key] = g;
      g.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('button[data-value]') : null;
        if (!b) return;
        state[key] = b.getAttribute('data-value');
        run();
      });
    });
    var fold = function (s) {
      s = (s || '').toLowerCase();
      return s.normalize ? s.normalize('NFKD').replace(/[̀-ͯ]/g, '') : s;
    };
    var run = function () {
      var words = fold(search.value.trim()).split(/\s+/).filter(Boolean);
      var c = cat.value;
      var shown = 0;
      Object.keys(groups).forEach(function (key) {
        Array.prototype.forEach.call(groups[key].querySelectorAll('button[data-value]'), function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-value') === state[key] ? 'true' : 'false');
        });
      });
      cards.forEach(function (card) {
        var ok = (!state.artist || card.getAttribute('data-artist') === state.artist) &&
          (!state.session || card.getAttribute('data-session') === state.session) &&
          (!c || card.getAttribute('data-cats').indexOf('|' + c + '|') > -1);
        if (ok && words.length) {
          var hay = fold(card.getAttribute('data-q'));
          for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) === -1) { ok = false; break; }
        }
        card.hidden = !ok;
        if (ok) shown++;
      });
      var filtered = shown !== cards.length;
      count.textContent = shown === 1 ? '1 design' : shown + ' designs';
      empty.hidden = shown > 0;
      Array.prototype.forEach.call(resets, function (r) { if (r.closest('.filters')) r.hidden = !filtered; });
    };
    search.addEventListener('input', run);
    cat.addEventListener('change', run);
    Array.prototype.forEach.call(resets, function (r) {
      r.addEventListener('click', function () {
        state.artist = ''; state.session = ''; search.value = ''; cat.value = '';
        run();
        search.focus();
      });
    });
    // flash.html?artist=mariko opens with one artist selected
    var m = /[?&]artist=(akiko|mariko|team)\b/.exec(location.search);
    if (m) state.artist = m[1];
    run();
  }
})();
