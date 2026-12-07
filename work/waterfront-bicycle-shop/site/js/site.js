/* Waterfront Bicycle Shop
   Opening hours and the "open now" signs (hero and Visit section), by New York time.

   Hours come from their own site: "Monday - Sunday 10:00 am - 7:00 pm"
   (the map listing says the same, Mo-Su 10:00-19:00).
   To change them, edit HOURS: 0 = Sunday … 6 = Saturday, 24-hour clock, null = closed. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var HOURS = {
    0: ['10:00', '19:00'],
    1: ['10:00', '19:00'],
    2: ['10:00', '19:00'],
    3: ['10:00', '19:00'],
    4: ['10:00', '19:00'],
    5: ['10:00', '19:00'],
    6: ['10:00', '19:00']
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
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return '';
      };
      return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
        minute: (+get('hour') % 24) * 60 + +get('minute')
      };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minute: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function statusText() {
    var now = nowInNewYork(), today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      return { open: true, text: 'Open now until ' + label(today[1]) };
    }
    if (today && now.minute < mins(today[0])) {
      return { open: false, text: 'Closed now, opens today at ' + label(today[0]) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (HOURS[d]) {
        return { open: false, text: 'Closed now, opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + label(HOURS[d][0]) };
      }
    }
    return { open: false, text: 'Call ahead for hours' };
  }

  function render() {
    var s = statusText();
    Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (pill) {
      var text = pill.querySelector('[data-open-text]') || pill;
      pill.classList.toggle('is-open', s.open);
      text.textContent = s.text;
    });
  }

  render();
  setInterval(render, 60 * 1000);
})();
