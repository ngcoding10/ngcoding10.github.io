/* Shu's Flower
   1. Store hours, the "open now" sign and today's row in the hours table
   2. Photo viewer for the shop and the weddings gallery
   3. Shop page: the category bar follows the section you are reading */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ------------------------------------------------------------------
     From their Contact Us page: Monday to Friday 10:30am-7:00pm, Saturday 11:00am-6:30pm,
     Sunday 11:00am-6:00pm. 0 = Sunday … 6 = Saturday, 24-hour clock, New York time. */
  var HOURS = {
    0: ['11:00', '18:00'],
    1: ['10:30', '19:00'],
    2: ['10:30', '19:00'],
    3: ['10:30', '19:00'],
    4: ['10:30', '19:00'],
    5: ['10:30', '19:00'],
    6: ['11:00', '18:30']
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] [data-day]'), function (row) {
    if (+row.getAttribute('data-day') === now.day) row.classList.add('is-today');
  });

  /* 2. PHOTO VIEWER -------------------------------------------------------------
     Any link with data-lb="group" opens its photo here; arrows move through the group.
     Without script the link simply opens the photo. */
  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lb]'));
  if (links.length && window.HTMLDialogElement) {
    var icon = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; };
    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML =
      '<div class="lightbox__inner">' +
      '<img alt="">' +
      '<p></p>' +
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close">' + icon('M6 6l12 12M18 6L6 18') + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous photo">' + icon('M15 5l-7 7 7 7') + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next photo">' + icon('M9 5l7 7-7 7') + '</button>' +
      '</div>';
    document.body.appendChild(box);
    var img = box.querySelector('img'), cap = box.querySelector('p');
    var prev = box.querySelector('.lightbox__prev'), next = box.querySelector('.lightbox__next');
    var group = [], at = 0, opener = null;
    var show = function (i) {
      at = (i + group.length) % group.length;
      var a = group[at];
      var alt = a.getAttribute('data-alt') || (a.querySelector('img') ? a.querySelector('img').alt : '');
      img.src = a.href;
      img.alt = alt;
      cap.textContent = a.getAttribute('data-caption') || alt;
      prev.hidden = next.hidden = group.length < 2;
    };
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        opener = a;
        group = links.filter(function (b) { return b.getAttribute('data-lb') === a.getAttribute('data-lb'); });
        show(group.indexOf(a));
        box.showModal();
      });
    });
    prev.addEventListener('click', function () { show(at - 1); });
    next.addEventListener('click', function () { show(at + 1); });
    box.querySelector('.lightbox__close').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (group.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    });
    box.addEventListener('close', function () { img.removeAttribute('src'); if (opener) opener.focus(); });
  }

  /* 3. SHOP CATEGORY BAR ----------------------------------------------------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-chip]'));
  if (chips.length && 'IntersectionObserver' in window) {
    var byId = {};
    chips.forEach(function (c) { byId[c.getAttribute('href').slice(1)] = c; });
    var mark = function (id) {
      chips.forEach(function (c) {
        var on = c === byId[id];
        c.classList.toggle('is-on', on);
        if (on) {
          c.setAttribute('aria-current', 'true');
          var row = c.parentElement;
          if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: c.offsetLeft - 16, behavior: 'smooth' });
        } else c.removeAttribute('aria-current');
      });
    };
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) mark(en.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) seen.observe(s); });
  }
})();
