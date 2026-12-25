window.HOURS = [[["08:00","22:00"]],[["07:00","23:00"]],[["07:00","23:00"]],[["07:00","23:00"]],[["07:00","23:00"]],[["07:00","23:00"]],[["08:00","23:00"]]];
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

(function client() {
  var root = document.querySelector('.q1g'); if (!root) return;
  var KEY = 'q1g-list-' + location.pathname.replace(/[^a-z0-9]+/gi, '-'), items = [], ul = root.querySelector('[data-list]'), form = root.querySelector('form'), box = form.querySelector('input'), sel = form.querySelector('select'), send = root.querySelector('[data-send]'), wipe = root.querySelector('[data-wipe]'), say = root.querySelector('[data-say]'), aisles = [].map.call(sel.options, function (o) { return o.value; });
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { items = []; }
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function draw(fresh) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* private mode: the list lasts until the page closes */ }
    ul.textContent = ''; aisles.forEach(function (a) { var g = items.filter(function (i) { return i.a === a; }); if (!g.length) return; ul.appendChild(el('li', 'q1gr__a', a)); g.forEach(function (i) {
      var li = el('li', i === fresh ? 'new' : ''), l = el('label'), c = el('input'), x = el('button', '', '×'); c.type = 'checkbox'; c.checked = !!i.x; c.addEventListener('change', function () { i.x = c.checked; draw(); }); x.type = 'button'; x.setAttribute('aria-label', 'Take off ' + i.t); x.addEventListener('click', function () { items.splice(items.indexOf(i), 1); draw(); box.focus({ preventScroll: true }); });
      l.appendChild(c); l.appendChild(el('span', '', i.t)); if (i.n > 1) l.appendChild(el('b', '', '× ' + i.n)); li.appendChild(l); li.appendChild(x); ul.appendChild(li); }); });
    root.classList.toggle('has', !!items.length); wipe.hidden = send.hidden = !items.length; var n = items.filter(function (i) { return !i.x; }).length; [].forEach.call(document.querySelectorAll('.bar a[href="#list"]'), function (b) { b.textContent = 'My list' + (n ? ' (' + n + ')' : ''); });
    send.href = 'sms:?&body=' + encodeURIComponent('Shopping list\n' + aisles.map(function (a) { var g = items.filter(function (i) { return i.a === a && !i.x; }); return g.length ? '\n' + a + '\n' + g.map(function (i) { return '- ' + i.t + (i.n > 1 ? ' x ' + i.n : ''); }).join('\n') : ''; }).filter(Boolean).join('\n'));
    if (fresh) { var f = ul.querySelector('.new'); if (f) ul.scrollTop = Math.max(0, f.offsetTop - ul.clientHeight / 2); say.textContent = fresh.t + (fresh.n > 1 ? ' times ' + fresh.n : '') + ' is on the list'; }
  }
  function add(t, a) { t = t.trim().slice(0, 60); if (!t) return; var o = items.filter(function (i) { return i.t.toLowerCase() === t.toLowerCase(); })[0]; if (o) { o.n = (o.n || 1) + 1; o.x = false; } else { o = { t: t, a: a, n: 1 }; items.push(o); } draw(o); }
  form.addEventListener('submit', function (e) { e.preventDefault(); add(box.value, sel.value); box.value = ''; });
  wipe.addEventListener('click', function () { items = []; draw(); say.textContent = 'The list is empty'; });
  var bw = root.querySelector('.q1gb__w'), run = bw.firstElementChild, stop = root.querySelector('.q1gb__s');
  bw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; add(b.dataset.t, b.dataset.a); if (b.animate && !still.matches) b.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-26px) rotate(-3deg)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' }); });
  // the belt
  var still = matchMedia('(prefers-reduced-motion: reduce)'), on = !still.matches, hold = 0, pos = 0, last = 0, over = false;
  function lab() { stop.setAttribute('aria-label', on ? 'Stop the belt' : 'Start the belt'); stop.classList.toggle('off', !on); }
  stop.addEventListener('click', function () { on = !on; hold = 0; lab(); }); lab();
  ['pointerdown', 'touchstart', 'wheel', 'focusin', 'keydown'].forEach(function (n) { bw.addEventListener(n, function () { hold = performance.now() + 5000; }, { passive: true }); });
  bw.addEventListener('pointerenter', function (e) { over = e.pointerType === 'mouse'; }); bw.addEventListener('pointerleave', function () { over = false; });
  var seen = true; if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(bw);
  (function step(t) { var dt = Math.min(50, t - last || 0), half = run.offsetWidth; last = t; if (on && seen && !over && t > hold) { if (Math.abs(bw.scrollLeft - pos) > 2) pos = bw.scrollLeft; pos += dt * .028; if (pos >= half) pos -= half; bw.scrollLeft = pos; } else pos = bw.scrollLeft; requestAnimationFrame(step); })(0);
  draw();
})();