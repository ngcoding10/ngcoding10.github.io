/* Maverick House NYC
   1. Opening hours and the "open now" sign (New York time)
   2. Team: a tap on a polaroid opens that stylist's bio
   3. "Send us a message": writes the email in the visitor's own mail app */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'maverickhousenyc@gmail.com';

  /* 1. HOURS --------------------------------------------------------------
     The salon is open 7 days a week and the hours are set by each stylist, so there is no single
     opening time to show. If the salon settles on set hours, fill them in here
     (0 = Sunday … 6 = Saturday, 24h clock) and the sign switches to "Open now" / "Closed now":
     var HOURS = { 0: ['10:00', '18:00'], 1: ['10:00', '19:00'], … };                       */
  var HOURS = null;
  var NO_HOURS_TEXT = '7 days a week, hours subject to stylist';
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
    if (!HOURS) { text.textContent = NO_HOURS_TEXT; return; }
    var now = nowInNewYork(), today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
      return;
    }
    pill.classList.add('is-closed');
    if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
      return;
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) { text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]); break; }
    }
  });

  /* 2. TEAM ------------------------------------------------------------------ */
  function openBio(id, focus) {
    var bio = id && document.getElementById(id);
    if (!bio || !bio.classList.contains('bio')) return;
    var more = bio.querySelector('details');
    if (more) more.open = true;
    Array.prototype.forEach.call(document.querySelectorAll('.bio.is-lit'), function (b) { b.classList.remove('is-lit'); });
    bio.classList.add('is-lit');
    if (focus) {
      var h = bio.querySelector('h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-bio]') : null;
    if (a) openBio(a.getAttribute('data-bio'), true);
  });
  function fromHash() { if (location.hash.indexOf('#bio-') === 0) openBio(location.hash.slice(1), false); }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* 3. MESSAGE FORM ------------------------------------------------------------ */
  var form = document.querySelector('[data-write]');
  if (form) {
    var error = form.querySelector('[data-error]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (name) { var f = form.elements[name]; return f ? f.value.trim() : ''; };
      var first = val('first'), last = val('last'), email = val('email'), message = val('message');
      var missing = !first ? 'first' : !last ? 'last' : !/^\S+@\S+\.\S+$/.test(email) ? 'email' : !message ? 'message' : '';
      if (missing) {
        error.hidden = false;
        form.elements[missing].focus();
        return;
      }
      error.hidden = true;
      var name = first + ' ' + last;
      var body = message + '\n\n' + name + '\n' + email;
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Message from ' + name) + '&body=' + encodeURIComponent(body);
    });
  }
})();
