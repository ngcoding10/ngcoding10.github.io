/* Staple Street Barbers
   1. Opening hours: the "Open now" sign and today's row, by New York time
   2. Phone menu
   3. The Spotify playlist, loaded only when someone asks for it */
(function () {
  'use strict';

  /* 1. HOURS --------------------------------------------------------------
     From the shop's own website: Monday – Saturday 8am – 8pm, Sunday 9am – 6pm.
     0 = Sunday … 6 = Saturday, 24-hour clock. Change these and the sign follows. */
  var HOURS = {
    0: ['09:00', '18:00'],
    1: ['08:00', '20:00'],
    2: ['08:00', '20:00'],
    3: ['08:00', '20:00'],
    4: ['08:00', '20:00'],
    5: ['08:00', '20:00'],
    6: ['08:00', '20:00']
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
  var message, open = false;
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
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  /* 2. PHONE MENU ---------------------------------------------------------- */
  var button = document.querySelector('[data-menu]');
  var nav = document.getElementById('site-nav');
  if (button && nav) {
    var setOpen = function (on) {
      nav.classList.toggle('is-open', on);
      button.setAttribute('aria-expanded', on ? 'true' : 'false');
    };
    button.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); button.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !button.contains(e.target)) setOpen(false);
    });
  }

  /* 3. SPOTIFY ------------------------------------------------------------- */
  var play = document.querySelector('[data-play]');
  var player = document.querySelector('[data-player]');
  if (play && player) {
    play.addEventListener('click', function () {
      if (player.classList.contains('is-playing')) return;
      var frame = document.createElement('iframe');
      frame.src = 'https://open.spotify.com/embed/playlist/7aczseaYzKHPM5mZHHLhd0?utm_source=generator';
      frame.title = 'The Staple Street playlist on Spotify';
      frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      frame.loading = 'lazy';
      player.innerHTML = '';
      player.appendChild(frame);
      player.classList.add('is-playing');
      play.hidden = true;
    });
  }
})();
