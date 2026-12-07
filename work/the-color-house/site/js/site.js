/* The Color House NY
   1. Opening hours and the "open now" sign (New York time)
   2. Price list tabs: Film lab / Digital lab / Mounting + laminating
   3. Inkjet price table on phones: one paper at a time, chosen from a list */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 1. HOURS ----------------------------------------------------------------
     From the About Us page of thecolorhouseny.com: "Our store is open to meet your needs 7 days a week!
     Monday through Friday, from 8:30am. until 10:00pm & Saturday and Sunday, from 10:30am until 6:00pm"
     0 = Sunday … 6 = Saturday, 24h clock. If the hours change, edit them here and in the table in index.html. */
  var HOURS = {
    0: ['10:30', '18:00'],
    1: ['08:30', '22:00'],
    2: ['08:30', '22:00'],
    3: ['08:30', '22:00'],
    4: ['08:30', '22:00'],
    5: ['08:30', '22:00'],
    6: ['10:30', '18:00']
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
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add('is-today');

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

  /* 2. PRICE LIST TABS --------------------------------------------------------
     Without JavaScript all three sections show one after another and the tabs are plain links. */
  var bar = document.querySelector('[data-labtabs]');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-lab-tab]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-lab]'));
  if (bar && tabs.length && panels.length) {
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'Price list sections');
    tabs.forEach(function (t) {
      var id = t.getAttribute('data-lab-tab');
      t.setAttribute('role', 'tab');
      t.id = 'tab-' + id;
      t.setAttribute('aria-controls', id);
    });
    panels.forEach(function (p) {
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', 'tab-' + p.id);
    });

    var select = function (id, focusTab) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-lab-tab') === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on && focusTab) t.focus();
      });
      panels.forEach(function (p) { p.hidden = p.id !== id; });
    };

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        select(t.getAttribute('data-lab-tab'));
        try { history.replaceState(null, '', '#' + t.getAttribute('data-lab-tab')); } catch (err) { /* file:// in some browsers */ }
      });
      t.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next.getAttribute('data-lab-tab'), true); }
      });
    });

    // a link to a service inside a hidden section (e.g. #drum) opens that section first
    var openFor = function (hash) {
      if (!hash || hash.length < 2) return null;
      var el = null;
      try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (err) { return null; }
      var panel = el && el.closest ? el.closest('[data-lab]') : null;
      if (!panel) return null;
      select(panel.id);
      return el;
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (a && !a.hasAttribute('data-lab-tab')) openFor(a.getAttribute('href'));
    });
    window.addEventListener('hashchange', function () { openFor(location.hash); });

    var deep = openFor(location.hash);
    if (!deep) select(panels[0].id);
    else setTimeout(function () { deep.scrollIntoView(); }, 0);
  }

  /* 3. INKJET TABLE ON PHONES -------------------------------------------------
     Six columns don't fit a phone, so phones get a list of papers and see one price column at a time.
     Without JavaScript the table scrolls sideways instead. */
  var narrow = window.matchMedia ? window.matchMedia('(max-width: 639px)') : null;
  Array.prototype.forEach.call(document.querySelectorAll('[data-pick]'), function (wrap, n) {
    var table = wrap.querySelector('table');
    if (!table || !table.tHead) return;
    var heads = table.tHead.rows[0].cells;
    Array.prototype.forEach.call(table.rows, function (r) {
      Array.prototype.forEach.call(r.cells, function (cell, i) { if (i > 0) cell.setAttribute('data-col', String(i)); });
    });
    var box = document.createElement('div');
    box.className = 'picker';
    var lab = document.createElement('label');
    lab.setAttribute('for', 'pick-' + n);
    lab.textContent = 'Print on';
    var sel = document.createElement('select');
    sel.id = 'pick-' + n;
    for (var i = 1; i < heads.length; i++) {
      var o = document.createElement('option');
      o.value = String(i);
      o.textContent = heads[i].textContent;
      sel.appendChild(o);
    }
    box.appendChild(lab);
    box.appendChild(sel);
    wrap.parentNode.insertBefore(box, wrap);
    var apply = function () {
      Array.prototype.forEach.call(table.querySelectorAll('[data-col]'), function (c) {
        c.classList.toggle('is-on', c.getAttribute('data-col') === sel.value);
      });
    };
    var mode = function () { wrap.classList.toggle('is-picking', !!(narrow && narrow.matches)); };
    sel.addEventListener('change', apply);
    if (narrow) {
      if (narrow.addEventListener) narrow.addEventListener('change', mode);
      else if (narrow.addListener) narrow.addListener(mode);
    }
    apply();
    mode();
  });
})();
