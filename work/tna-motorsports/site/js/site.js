window.HOURS = [null,[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],null];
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
  var h = document.querySelector('.q1tn'); if (!h) return; var r = h.querySelector('#q1tn-i'), o = h.querySelector('[data-o]'), S = [].slice.call(h.querySelectorAll('[data-s]')), T = [].slice.call(h.querySelectorAll('[data-t]')), raf = 0, L = ["On the ground","Ride height","All the way up"];
  var set = function (v) { h.style.setProperty('--y', (30 - v * 0.6).toFixed(2)); r.value = v; r.setAttribute('aria-valuetext', v < 25 ? L[0] : v < 75 ? L[1] : L[2]); S.forEach(function (b) { b.setAttribute('aria-pressed', Math.abs(+b.dataset.s - v) < 6); }); };
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var go = function (to, ms) { cancelAnimationFrame(raf); var a = +r.value, t0 = 0; if (still) return set(to); raf = requestAnimationFrame(function f(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / ms), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; set(a + (to - a) * e); if (p < 1) raf = requestAnimationFrame(f); }); };
  var open = function (x) { h.dataset.open = x ? 1 : 0; o.textContent = x ? o.dataset.on : o.dataset.off; };
  r.addEventListener('input', function () { cancelAnimationFrame(raf); set(+r.value); });
  S.forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.s, 900); }); });
  o.addEventListener('click', function () { open(h.dataset.open !== '1'); });
  T.forEach(function (b) { b.addEventListener('click', function () { h.dataset.k = b.dataset.t; open(true); T.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); h.querySelectorAll('[data-kp]').forEach(function (k) { k.hidden = k.dataset.kp !== b.dataset.t; }); }); });
  if (!still) { set(100); setTimeout(function () { if (+r.value === 100) go(0, 1500); }, 500); }
})();
(function () {
  var f = document.querySelector('[data-fit]'); if (!f) return; var B = f.querySelectorAll('[data-c]'), n = f.querySelector('[data-n]');
  B.forEach(function (b) { b.addEventListener('click', function () { var c = b.dataset.c, k = 0; B.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); f.querySelectorAll('[data-v]').forEach(function (l) { var y = !c || l.dataset.v === '*' || (' ' + l.dataset.v + ' ').indexOf(' ' + c + ' ') >= 0; l.hidden = !y; if (y) k++; }); n.textContent = k + ' kits with prices' + (c ? ' for the ' + b.textContent : ''); }); if (f.dataset.fit && b.dataset.c === f.dataset.fit) b.click(); });
})();
