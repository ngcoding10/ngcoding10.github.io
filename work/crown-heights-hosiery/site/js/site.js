window.HOURS = null;
(function () {
  // Open now, in New York time
  var H = window.HOURS, D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function clock(t) { var p = t.split(':'), h = +p[0], m = p[1]; if (h % 24 === 0 && m === '00') return 'midnight'; return ((h + 11) % 12 + 1) + (m === '00' ? '' : ':' + m) + (h % 24 >= 12 ? ' PM' : ' AM'); }
  function mins(t) { var p = t.split(':'); return p[0] * 60 + +p[1]; }
  function paint() {
    var ny = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    var d = ny.getDay(), now = ny.getHours() * 60 + ny.getMinutes();
    document.querySelectorAll('.hours tr[data-days]').forEach(function (r) { r.classList.toggle('today', r.dataset.days.indexOf(d) > -1); });
    if (!H) return;
    var t = H[d] || [], y = H[(d + 6) % 7] || [], state = 'closed', text = '', i, x;
    for (i = 0; i < y.length; i++) if (mins(y[i][1]) > 1440 && now < mins(y[i][1]) - 1440) { state = 'open'; text = 'Open now, until ' + clock(y[i][1]); }
    for (i = 0; i < t.length && !text; i++) { x = t[i]; if (now >= mins(x[0]) && now < mins(x[1])) { state = 'open'; text = 'Open now, until ' + clock(x[1]); } else if (now < mins(x[0])) text = 'Closed now, opens ' + (i ? 'again' : 'today') + ' at ' + clock(x[0]); }
    for (i = 1; i < 8 && !text; i++) { var n = H[(d + i) % 7]; if (n) text = 'Closed now, opens ' + (i === 1 ? 'tomorrow' : D[(d + i) % 7]) + ' at ' + clock(n[0][0]); }
    document.querySelectorAll('[data-open-status]').forEach(function (e) { e.setAttribute('data-open-status', state); var o = e.querySelector('[data-open-text]'); if (o) o.textContent = text; });
  }
  paint(); setInterval(paint, 60000);

  document.querySelectorAll('[data-range]').forEach(function (r) { var o = r.parentNode.querySelector('output'); r.addEventListener('input', function () { o.textContent = r.value; }); });

  // Request forms: write the customer's email or text for them
  document.querySelectorAll('form.rq').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = []; Array.prototype.forEach.call(f.elements, function (x) { if (x.name && x.value) lines.push(x.name + ': ' + x.value); });
      var body = encodeURIComponent(lines.join('\n'));
      location.href = f.dataset.sms ? 'sms:' + f.dataset.sms + '?&body=' + body : 'mailto:' + f.dataset.mail + '?subject=' + encodeURIComponent(f.dataset.subject) + '&body=' + body;
    });
  });
})();

(function () {
  var c = document.querySelector('[data-line]'); if (c) {
    var D = JSON.parse(c.dataset.line), bs = [].slice.call(document.querySelectorAll('.q1ch-hang button')), r = c.querySelector('input'), $ = function (s) { return c.querySelector(s); };
    var el = function (t, x) { var e = document.createElement(t); e.textContent = x; return e; }, now = +r.value;
    var set = function (i) { if (i === now) return; now = i; var x = D[i]; bs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); b.classList.remove('sw'); }); void bs[i].offsetWidth; bs[i].classList.add('sw'); r.value = i; r.setAttribute('aria-valuetext', x.n + ' denier, ' + x.name);
      $('[data-n]').textContent = x.n; $('[data-name]').textContent = x.name.toLowerCase(); $('[data-say]').textContent = x.say; var u = $('[data-items]'); u.textContent = ''; x.items.forEach(function (t) { var l = el('li', ''), s = el('span', t[0]); s.appendChild(el('small', t[1])); l.appendChild(s); l.appendChild(el('b', t[2])); u.appendChild(l); }); var g = $('[data-go]'); g.textContent = x.shop[0]; g.href = x.shop[1]; };
    bs.forEach(function (b, i) { b.addEventListener('click', function () { set(i); }); }); r.addEventListener('input', function () { set(+r.value); });
  }
  var m = matchMedia('(max-width:759px)'), ds = [].slice.call(document.querySelectorAll('.q1ch-g details')), fold = function () { ds.forEach(function (x, i) { x.open = m.matches ? i === 0 : true; }); };
  fold(); if (m.addEventListener) m.addEventListener('change', fold);
})();
