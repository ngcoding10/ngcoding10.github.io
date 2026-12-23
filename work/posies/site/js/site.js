window.HOURS = [[["10:00","16:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","18:00"]]];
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

(function(){var h=document.querySelector('.hero--pal'),pic=document.querySelector('[data-pal-pic]');document.querySelectorAll('[data-pal]').forEach(function(b){b.addEventListener('click',function(){h.setAttribute('style',b.dataset.pal);document.querySelector('[data-pal-name]').textContent=b.dataset.name;document.querySelectorAll('[data-pal]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});document.querySelectorAll('[data-size]').forEach(function(b){b.addEventListener('click',function(){pic.dataset.s=b.dataset.size;document.querySelectorAll('[data-size]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})})})();
(function(){var p=document.querySelector('.roses__pic');document.querySelectorAll('[data-rose]').forEach(function(b){b.onclick=function(){var c=JSON.parse(b.dataset.rose);p.style.setProperty('--ra',c.a);p.style.setProperty('--rb',c.b);p.style.setProperty('--rd',c.d);document.querySelectorAll('[data-rose]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});document.querySelectorAll('[data-dozen]').forEach(function(b){b.onclick=function(){p.dataset.dz=b.dataset.dozen;var k=[.62,.84,1][b.dataset.dozen];p.style.transform='none';document.querySelectorAll('[data-dozen]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}})})();