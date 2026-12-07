/* Joanne Hendricks, Cookbooks
   1. Opening hours and the "open now" sign
   2. "Text about this" / "Email about this" buttons that fill in the title
   3. Catalogue search and section menu
   4. Photo viewer */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var PHONE = '+12129209324';
  var EMAIL = 'joannehendricks@gmail.com';

  /* 1. HOURS --------------------------------------------------------------
     Her site gives no opening hours, only "text at this number to be sure I'm open".
     Once she confirms regular hours, fill them in (0 = Sunday … 6 = Saturday, 24h clock)
     and the sign switches to "Open now" / "Closed now" by New York time, e.g.
     var HOURS = { 2: ['12:00', '18:00'], 3: ['12:00', '18:00'] };            */
  var HOURS = null;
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
    if (!HOURS) { text.textContent = 'Text first to be sure I’m open'; return; }
    var now = nowInNewYork(), today = HOURS[now.day];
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

  /* 2. ASK ABOUT THIS -------------------------------------------------------- */
  function smsHref(body) { return 'sms:' + PHONE + '?&body=' + encodeURIComponent(body); }
  function mailHref(subject, body) {
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function tidy(t) { return t.replace(/\s+/g, ' ').replace(/[\s.,:;]+$/, '').trim(); }
  function askLinks(title, where) {
    var line = 'Hello Joanne, I’m interested in ' + title + (where ? ' (' + where + ')' : '') + '. Is it still available?';
    var wrap = document.createElement('p');
    wrap.className = 'entry__ask';
    var a1 = document.createElement('a');
    a1.href = smsHref(line); a1.textContent = 'Text about this';
    var a2 = document.createElement('a');
    a2.href = mailHref(title, line); a2.textContent = 'Email about this';
    a1.setAttribute('aria-label', 'Text Joanne about ' + title);
    a2.setAttribute('aria-label', 'Email Joanne about ' + title);
    wrap.appendChild(a1); wrap.appendChild(a2);
    return wrap;
  }
  // featured items on the home page carry their title in data-ask
  Array.prototype.forEach.call(document.querySelectorAll('[data-ask]'), function (el) {
    var title = el.getAttribute('data-ask');
    var line = 'Hello Joanne, I’m interested in ' + title + '. Is it still available?';
    var sms = el.querySelector('[data-ask-sms]'), mail = el.querySelector('[data-ask-mail]');
    if (sms) sms.href = smsHref(line);
    if (mail) mail.href = mailHref(title, line);
  });
  // every catalogue listing gets its own buttons
  Array.prototype.forEach.call(document.querySelectorAll('.cat'), function (sec) {
    var num = sec.querySelector('.cat__num');
    var where = num ? 'catalogue page ' + num.textContent.replace(/[^0-9]/g, '') : '';
    if (sec.id === 'c10') return; // the Sold page
    Array.prototype.forEach.call(sec.querySelectorAll('.entry'), function (entry) {
      var cite = entry.querySelector('cite');
      var text = entry.querySelector('.entry__text');
      if (!text) return;
      var all = tidy(text.textContent);
      // use the title in capitals when the listing starts with it; otherwise the first words of the listing
      if (cite && all.indexOf(tidy(cite.textContent)) > 120) cite = null;
      var title = cite ? tidy(cite.textContent) : all.slice(0, 70);
      if (!cite && all.length > 70) title = title.replace(/\s\S*$/, '') + '…';
      text.appendChild(askLinks(title, where));
    });
  });

  /* 3. CATALOGUE SEARCH ----------------------------------------------------- */
  var main = document.querySelector('[data-catalogue]');
  if (main) {
    var input = document.querySelector('[data-search]');
    var count = document.querySelector('[data-count]');
    var jump = document.querySelector('[data-jump]');
    var sections = Array.prototype.slice.call(main.querySelectorAll('.cat'));
    var entries = Array.prototype.slice.call(main.querySelectorAll('.entry'));
    var empty = document.querySelector('[data-empty]');
    var fold = function (s) {
      s = (s || '').toLowerCase();
      return s.normalize ? s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '') : s;
    };
    var run = function () {
      var q = fold(input.value.trim());
      var words = q.split(/\s+/).filter(Boolean);
      main.classList.toggle('is-searching', words.length > 0);
      var shown = 0;
      entries.forEach(function (e) {
        var hay = e.getAttribute('data-q') || '';
        var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
        e.hidden = !ok;
        if (ok) shown++;
      });
      sections.forEach(function (s) {
        s.hidden = words.length > 0 && !s.querySelector('.entry:not([hidden])');
      });
      if (empty) empty.hidden = !(words.length && shown === 0);
      count.textContent = words.length ? (shown === 1 ? '1 listing matches' : shown + ' listings match') + ' “' + input.value.trim() + '”' : '';
      try {
        var url = new URL(window.location.href);
        if (words.length) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* older browsers: the address simply doesn't update */ }
    };
    var timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    var form = input.form;
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); run(); input.blur(); });
    try {
      var start = new URL(window.location.href).searchParams.get('q');
      if (start) { input.value = start; run(); }
    } catch (e) { /* ignore */ }
    if (jump) {
      jump.addEventListener('change', function () {
        if (!jump.value) return;
        if (input.value) { input.value = ''; run(); }
        var target = document.getElementById(jump.value);
        if (target) {
          target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          var h = target.querySelector('h2');
          if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        }
        jump.value = '';
      });
    }
  }

  /* 4. PHOTO VIEWER --------------------------------------------------------- */
  var box = document.querySelector('[data-lightbox]');
  if (box && typeof box.showModal === 'function') {
    var big = box.querySelector('img');
    var cap = box.querySelector('p');
    var opener = null;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-lb]') : null;
      if (!a) return;
      e.preventDefault();
      opener = a;
      var img = a.querySelector('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      cap.textContent = img ? img.alt.replace(/^Photo (of |for the listing: )/, '') : '';
      box.showModal();
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('[data-close]') || e.target.classList.contains('lightbox__inner')) box.close();
    });
    box.addEventListener('close', function () { big.removeAttribute('src'); if (opener) opener.focus(); });
  }
})();
