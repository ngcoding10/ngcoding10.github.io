/* No Idols Tattoo & Piercing
   1. Opening hours and the "open now" sign
   2. Consultation request emails (artist picker + one button per artist)
   3. Photo viewer for the portfolios and the Family Album
   4. The shop's video, loaded from YouTube only when someone presses play */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'noidolsnyc@gmail.com';

  /* 1. HOURS --------------------------------------------------------------
     From their site and their map listing: "Open 7 days a week, 1 PM-8 PM".
     0 = Sunday … 6 = Saturday, 24-hour clock, New York time.
     If the hours change, edit this list and the table in index.html.          */
  var HOURS = {
    0: ['13:00', '20:00'],
    1: ['13:00', '20:00'],
    2: ['13:00', '20:00'],
    3: ['13:00', '20:00'],
    4: ['13:00', '20:00'],
    5: ['13:00', '20:00'],
    6: ['13:00', '20:00']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function label(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    if (h === 24 || h === 0) return 'midnight';
    if (h === 12 && m === '00') return 'noon';
    var suffix = h >= 12 ? ' PM' : ' AM';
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-status]'), function (sign) {
    var text = sign.querySelector('[data-open-text]') || sign;
    var today = HOURS[now.day];
    if (today && now.minute >= mins(today[0]) && now.minute < mins(today[1])) {
      sign.classList.add('is-open');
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
  Array.prototype.forEach.call(document.querySelectorAll('[data-hours] tr[data-day]'), function (row) {
    if (+row.getAttribute('data-day') === now.day) row.classList.add('is-today');
  });

  /* 2. CONSULTATION REQUESTS ---------------------------------------------------
     Their site has a request form. A static site can't receive one, so each
     "Request a consultation" button opens an email to the shop with the same
     questions as the form, filled in with the artist the visitor picked.      */
  function consultHref(artist) {
    var unsure = !artist || /unsure/i.test(artist);
    var subject = unsure ? 'Consultation request' : 'Consultation request: ' + artist;
    var body = [
      'Hello No Idols,',
      '',
      'I’d like to request a free consultation.',
      '',
      'Artist I want to book: ' + (unsure ? 'I’m unsure' : artist),
      'Name: ',
      'Phone: ',
      'Description of tattoo/piercing: ',
      'Is it working around existing tattoos as a gap filler? (yes/no): ',
      'Is it a cover up? (yes/no): ',
      'Color, black and grey, or piercing: ',
      'Area of body (please be specific): ',
      'Approximate height & width, in inches (skip for piercings): ',
      'Where I’m traveling from: ',
      '',
      '(Attach up to 5 reference images, and a picture of where you want the tattoo if possible.)'
    ].join('\n');
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-consult]'), function (a) {
    a.href = consultHref(a.getAttribute('data-consult'));
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-consult-form]'), function (form) {
    var select = form.querySelector('select');
    var button = form.querySelector('[data-consult-main]');
    if (!select || !button) return;
    var update = function () {
      button.setAttribute('data-consult', select.value);
      button.href = consultHref(select.value);
    };
    select.addEventListener('change', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); location.href = button.href; });
    update();
  });

  /* 3. PHOTO VIEWER ---------------------------------------------------------- */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var img = box.querySelector('img');
    var cap = box.querySelector('figcaption');
    var prev = box.querySelector('[data-prev]');
    var next = box.querySelector('[data-next]');
    var list = [], at = 0, opener = null;

    var show = function (i) {
      at = (i + list.length) % list.length;
      var a = list[at], thumb = a.querySelector('img');
      img.src = a.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = (thumb ? thumb.alt : '') + (list.length > 1 ? '  ·  ' + (at + 1) + ' of ' + list.length : '');
      // fetch the neighbours so the next tap is instant
      [at + 1, at - 1].forEach(function (j) { var n = list[(j + list.length) % list.length]; if (n) (new Image()).src = n.getAttribute('href'); });
    };
    var open = function (a) {
      var group = a.getAttribute('data-group');
      list = Array.prototype.slice.call(document.querySelectorAll('a[data-lb]')).filter(function (x) { return x.getAttribute('data-group') === group; });
      opener = a;
      prev.hidden = next.hidden = list.length < 2;
      show(list.indexOf(a));
      document.documentElement.classList.add('lb-open');
      box.showModal();
    };
    var close = function () { if (box.open) box.close(); };

    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
      e.preventDefault();
      open(a);
    });
    prev.addEventListener('click', function () { show(at - 1); });
    next.addEventListener('click', function () { show(at + 1); });
    box.querySelector('[data-close]').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('lightbox__inner')) close(); });
    box.addEventListener('keydown', function (e) {
      if (list.length < 2) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    });
    box.addEventListener('close', function () {
      document.documentElement.classList.remove('lb-open');
      if (opener) opener.focus();
    });
    var sx = 0, sy = 0;
    box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (list.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* 3b. LONG PORTFOLIOS ON PHONES -------------------------------------------
     On a phone each artist shows six photos first, with a button for the rest,
     so the page doesn't become one endless scroll. The viewer still pages
     through all of them. */
  Array.prototype.forEach.call(document.querySelectorAll('.work'), function (list) {
    var count = list.children.length;
    if (count <= 6) return;
    list.classList.add('is-folded');
    var more = document.createElement('button');
    more.type = 'button';
    more.className = 'btn work__more';
    more.textContent = 'Show all ' + count + ' photos';
    more.setAttribute('aria-expanded', 'false');
    if (list.id) more.setAttribute('aria-controls', list.id);
    more.addEventListener('click', function () {
      list.classList.remove('is-folded');
      more.setAttribute('aria-expanded', 'true');
      more.hidden = true;
      var seventh = list.children[6] && list.children[6].querySelector('a');
      if (seventh) seventh.focus();
    });
    list.parentNode.insertBefore(more, list.nextSibling);
  });

  /* 4. VIDEO ------------------------------------------------------------------
     Shows a poster first and only loads YouTube when someone presses play,
     so the page stays fast. Without JavaScript the poster links to YouTube.  */
  Array.prototype.forEach.call(document.querySelectorAll('[data-yt]'), function (wrap) {
    var link = wrap.querySelector('a');
    if (!link) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + wrap.getAttribute('data-yt') + '?autoplay=1&rel=0';
      frame.title = wrap.getAttribute('data-yt-title') || 'Video';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.setAttribute('allowfullscreen', '');
      wrap.replaceChild(frame, link);
      frame.focus();
    });
  });
})();
