window.HOURS = [null,[["12:00","17:00"]],[["12:00","18:00"]],[["12:00","18:30"]],[["12:00","18:30"]],[["12:00","18:00"]],[["11:00","17:00"]]];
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
  var r = document.querySelector('.pk'); if (!r) return; var B = document.querySelector('[data-rip]'), s = r.querySelector('.pk__s'), cs = [].slice.call(r.querySelectorAll('.pk__c')), say = document.querySelector('.pk__say'), at = 0, open = false, dn = null, A;
  function hiss(l) { try { A = A || new (window.AudioContext || window.webkitAudioContext)(); if (A.state === 'suspended') A.resume(); var n = A.sampleRate * l, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0), i; for (i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < .3 ? 1 : .25) * Math.pow(1 - i / n, .7); var o = A.createBufferSource(), h = A.createBiquadFilter(), g = A.createGain(); h.type = 'highpass'; h.frequency.value = 2600; g.gain.value = .16; o.buffer = b; o.connect(h); h.connect(g); g.connect(A.destination); o.start(); } catch (e) { } }
  function show() { var n = cs.length; cs.forEach(function (c, i) { var k = ((i - at) % n + n) % n; if (k > n / 2) k -= n; c.style.setProperty('--k', k); c.style.zIndex = 10 - Math.abs(k); c.setAttribute('aria-pressed', !k); c.tabIndex = open ? 0 : -1; }); say.querySelectorAll('li').forEach(function (l, i) { l.hidden = i !== at; }); }
  function rip() { if (open) { at = (at + 1) % cs.length; show(); return; } open = true; r.classList.add('is-open'); say.classList.add('is-open'); r.style.setProperty('--t', 1); hiss(.42); B.textContent = 'Next card'; show(); }
  function shut() { open = false; at = 0; r.classList.remove('is-open'); say.classList.remove('is-open'); r.style.setProperty('--t', .16); B.textContent = 'Tear it open'; show(); }
  B.addEventListener('click', rip); document.querySelector('[data-seal]').addEventListener('click', shut);
  cs.forEach(function (c, i) { c.addEventListener('click', function () { if (!open) return; at = i === at ? (at + 1) % cs.length : i; show(); }); });
  r.addEventListener('pointerdown', function (e) { if (open) return; dn = e.clientX; });
  addEventListener('pointermove', function (e) { if (dn === null || open) return; var t = Math.min(1, .16 + Math.abs(e.clientX - dn) / (s.getBoundingClientRect().width * .8)); r.style.setProperty('--t', t); r.classList.add('drag'); if (t > .8) { r.classList.remove('drag'); dn = null; rip(); } });
  ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function (e) { if (dn === null) return; var m = Math.abs(e.clientX - dn); dn = null; r.classList.remove('drag'); if (!open) { if (n === 'pointerup' && m < 8 && r.contains(e.target)) rip(); else r.style.setProperty('--t', .16); } }); });
  show();
})(null);
(function wants() {
  document.querySelectorAll('[data-wants]').forEach(function (r) {
    var F = r.querySelector('form'), q = F.querySelector('input[type=text]'), L = r.querySelector('ol'), go = r.querySelector('[data-send]'), items = [], n0 = L.children.length;
    function paint() { L.textContent = ''; for (var i = 0; i < Math.max(n0, items.length); i++) { var li = document.createElement('li'), it = items[i]; if (it) { var s = document.createElement('span'), k = document.createElement('small'), x = document.createElement('button'); s.textContent = it[0]; k.textContent = it[1]; x.type = 'button'; x.textContent = 'Remove'; x.setAttribute('aria-label', 'Remove ' + it[0]); x.dataset.x = i; li.append(s, k, x); } L.append(li); } var a = items.length; r.querySelector('[data-c]').textContent = a ? a + (a === 1 ? ' thing' : ' things') + ' on your list' : 'Nothing on the list yet'; go.classList.toggle('off', !a);
      go.href = 'mailto:' + r.dataset.to + '?subject=' + encodeURIComponent(r.dataset.subject) + '&body=' + encodeURIComponent('Hi,\n\nI am looking for:\n' + (a ? items.map(function (t) { return '- ' + t[0] + ' (' + t[1].toLowerCase() + ')'; }).join('\n') : '- ') + '\n\nDo you have any of these, or can you keep an eye out?\n\nThanks,\n'); }
    function add(v) { v = v.trim(); if (!v) { q.focus(); return; } items.push([v, F.querySelector('input[type=radio]:checked').value]); q.value = ''; paint(); }
    F.addEventListener('submit', function (e) { e.preventDefault(); add(q.value); }); L.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { items.splice(+b.dataset.x, 1); paint(); } }); paint();
  });
})(null);