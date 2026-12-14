/* little space salon
   Appointment days and the status line, by New York time.
   The salon works Wednesday to Sunday, by appointment only, with no set opening times.
   0 = Sunday … 6 = Saturday. If set hours are ever published, add them as
   e.g. { 3: ['10:00', '18:00'] } and the line switches to "open now / closed now". */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var HOURS = { 0: 'appt', 3: 'appt', 4: 'appt', 5: 'appt', 6: 'appt' };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 12 && m === '00') return 'noon';
    var s = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + s;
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
  function nextDay(from) {
    for (var i = 1; i <= 7; i++) { var d = (from + i) % 7; if (HOURS[d]) return i === 1 ? 'tomorrow' : DAYS[d]; }
    return '';
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
    var text = pill.querySelector('[data-open-text]') || pill;
    var now = nowInNewYork(), today = HOURS[now.day];
    if (today === 'appt') {
      pill.classList.add('is-open');
      text.textContent = 'Today is an appointment day · by appointment only';
    } else if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      pill.classList.add('is-open');
      text.textContent = 'Open now · until ' + label(today[1]);
    } else {
      text.textContent = 'Closed today · appointments again ' + nextDay(now.day);
    }
  });
})();
