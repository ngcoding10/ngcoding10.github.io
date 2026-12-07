/* Bleeker Digital Solutions
   1. Opening hours, holiday hours and the "open now" sign (New York time)
   2. Mail film order form: writes the order into an email to the lab */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'bleekerphoto@gmail.com';

  /* 1. HOURS --------------------------------------------------------------
     From their site, and the map listing agrees: Monday to Friday 10am to 7pm,
     Saturday 12 to 6pm, Sunday closed. 0 = Sunday … 6 = Saturday, 24h clock. */
  var HOURS = {
    0: null,
    1: ['10:00', '19:00'],
    2: ['10:00', '19:00'],
    3: ['10:00', '19:00'],
    4: ['10:00', '19:00'],
    5: ['10:00', '19:00'],
    6: ['12:00', '18:00']
  };
  /* Their holiday hours: "10.00AM to 6.00PM (Dec.23rd to Jan 03) Dec 24th/31st 10.00AM to 5.00PM".
     The site doesn't say whether Dec 25, Jan 1 or the Sundays in between are open, so on those days
     the sign asks people to call ahead (a question for the owner).
     Their site also says "We will be closed For Thanksgiving Day" (fourth Thursday of November). */
  var HOLIDAY = {
    hours: ['10:00', '18:00'],
    short: { '12-24': ['10:00', '17:00'], '12-31': ['10:00', '17:00'] },
    ask: ['12-25', '01-01']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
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
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return +parts[i].value; return 0; };
      var y = get('year'), m = get('month'), d = get('day');
      return { y: y, m: m, day: d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay(), minute: (get('hour') % 24) * 60 + get('minute') };
    } catch (e) {
      var n = new Date();
      return { y: n.getFullYear(), m: n.getMonth() + 1, day: n.getDate(), wd: n.getDay(), minute: n.getHours() * 60 + n.getMinutes() };
    }
  }
  function shift(base, i) {
    var t = new Date(Date.UTC(base.y, base.m - 1, base.day + i));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, day: t.getUTCDate(), wd: t.getUTCDay() };
  }
  // what a given date looks like: { hours: [open, close], holiday } | { closed: why } | { ask: true } | null
  function hoursFor(d) {
    var md = pad(d.m) + '-' + pad(d.day);
    if (d.m === 11 && d.wd === 4 && d.day >= 22 && d.day <= 28) return { closed: 'Thanksgiving' };
    if ((d.m === 12 && d.day >= 23) || (d.m === 1 && d.day <= 3)) {
      if (d.wd === 0 || HOLIDAY.ask.indexOf(md) !== -1) return { ask: true };
      return { hours: HOLIDAY.short[md] || HOLIDAY.hours, holiday: true };
    }
    return HOURS[d.wd] ? { hours: HOURS[d.wd] } : null;
  }

  var now = nowInNewYork();
  var today = hoursFor(now);
  var msg, state = '';
  if (today && today.ask) {
    msg = 'Holiday hours today: please call ahead';
    state = 'is-ask';
  } else if (today && today.hours && now.minute >= mins(today.hours[0]) && now.minute < mins(today.hours[1])) {
    msg = 'Open now · ' + (today.holiday ? 'holiday hours, ' : '') + 'until ' + label(today.hours[1]);
    state = 'is-open';
  } else if (today && today.hours && now.minute < mins(today.hours[0])) {
    msg = 'Closed now · opens today at ' + label(today.hours[0]);
  } else {
    msg = today && today.closed ? 'Closed today for ' + today.closed : 'Closed now';
    for (var i = 1; i <= 8; i++) {
      var next = shift(now, i), h = hoursFor(next);
      if (h && h.ask) { msg += ' · holiday hours: please call ahead'; break; }
      if (h && h.hours) { msg += ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[next.wd]) + ' at ' + label(h.hours[0]); break; }
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    text.textContent = msg;
    if (state) pill.classList.add(state);
  });
  // today's row in the hours table
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day="' + now.wd + '"]'), function (row) {
    row.classList.add('is-today');
    var th = row.querySelector('th');
    if (th) th.insertAdjacentHTML('beforeend', ' <span class="sr-only">(today)</span>');
  });
  // the holiday line in the hero shows through December and the first days of January
  if (now.m === 12 || (now.m === 1 && now.day <= 3)) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-holiday-note]'), function (el) { el.hidden = false; });
  }

  /* 2. MAIL FILM ORDER ------------------------------------------------------
     Their order form lives in their shop software, which a plain site can't run.
     Here the form writes the same order into an email to the lab; nothing is sent
     until the customer presses send in their own email app. */
  var form = document.querySelector('[data-mail-form]');
  if (form) {
    var done = form.querySelector('[data-mail-done]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = ['Mail film order', ''];
      var name = '';
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.disabled) return;
        if (el.type === 'checkbox') { if (el.checked) lines.push(el.name + ': Yes'); return; }
        var v = (el.value || '').trim();
        if (!v) return;
        if (el.name === 'Full name') name = v;
        lines.push(el.name + ': ' + v);
      });
      var subject = 'Mail film order' + (name ? ' from ' + name : '');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\r\n'));
      if (done) {
        done.textContent = 'Your email app should open with the order written in. Press send there to place it. If nothing opened, email the same details to ' + EMAIL + ' or call 212-254-4345.';
        done.hidden = false;
      }
    });
  }
})();
