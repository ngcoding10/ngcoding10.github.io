/* Arthur & D Hair Salon
   1. Opening hours: the "open now" sign and today's row, by New York time
   2. Label photos (ingredients) in a viewer
   3. "Drop us a line": writes the email for the visitor */
(function () {
  'use strict';

  var EMAIL = 'arthurandd@gmail.com';

  /* 1. HOURS ----------------------------------------------------------------
     0 = Sunday … 6 = Saturday, 24-hour clock. Change these when the hours change
     (and the table in the Hours section). */
  var HOURS = {
    0: ['12:30', '19:00'],
    1: ['12:30', '20:00'],
    2: ['12:30', '20:00'],
    3: ['16:00', '20:00'],
    4: ['12:30', '20:00'],
    5: ['12:30', '20:00'],
    6: ['12:30', '20:00']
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
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else if (today && now.minute < mins(today[0])) {
      text.textContent = 'Closed now · opens today at ' + label(today[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (now.day + i) % 7;
        if (HOURS[d]) {
          text.textContent = 'Closed now · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]);
          break;
        }
      }
    }
  });

  /* 2. LABEL PHOTOS ----------------------------------------------------------- */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var fig = box.querySelector('[data-lb-fig]');
    var cap = box.querySelector('.lightbox__cap');
    var opener = null;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a) return;
      e.preventDefault();
      opener = a;
      var caption = a.getAttribute('data-caption') || a.textContent;
      var img = document.createElement('img');
      img.src = a.getAttribute('href');
      img.alt = 'Photo of the product label. ' + caption;
      fig.innerHTML = '';
      fig.appendChild(img);
      cap.textContent = caption;
      box.showModal();
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.closest && e.target.closest('[data-close]'))) box.close();
    });
    box.addEventListener('close', function () {
      fig.innerHTML = '';
      if (opener) opener.focus();
    });
  }

  /* 3. DROP US A LINE --------------------------------------------------------- */
  var form = document.querySelector('[data-write]');
  if (form) {
    var error = form.querySelector('[data-error]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (name) { var f = form.elements[name]; return f ? f.value.trim() : ''; };
      var name = val('name'), phone = val('phone'), subject = val('subject'), message = val('message');
      if (!name || !phone) {
        error.hidden = false;
        (name ? form.elements.phone : form.elements.name).focus();
        return;
      }
      error.hidden = true;
      var lines = [];
      if (message) lines.push(message, '');
      lines.push(name, phone);
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject || 'Message from ' + name) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
