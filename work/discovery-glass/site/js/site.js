window.HOURS = [null,[["8:00","17:00"]],[["8:00","17:00"]],[["8:00","17:00"]],[["8:00","17:00"]],[["8:00","17:00"]],null];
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
(function(){var h=document.querySelector('.hero'),S=[["Railings","Glass and metal railings for a balcony, a yard or an entrance. They keep people safe and leave the view alone."],["Showers and dividers","Frameless and semi-frameless showers, and glass dividers that give some privacy and still let the light in."],["Counters and backsplashes","Glass cut and painted to order, for the counter or the wall behind it."],["Partitions and entrances","Glass and metal rooms inside an office, in different glass thicknesses, with the doors to match."],["Fences","Glass and metal fences. Choose the glass by how much you want the neighbors to see."]],Z=[].slice.call(h.querySelectorAll('.z')),B=[].slice.call(h.querySelectorAll('.cn__b button')),G=[].slice.call(h.querySelectorAll('.cn__g button')),b=h.querySelector('.bd');
function go(i){Z.forEach(function(z){z.classList.toggle('on',+z.dataset.z===i)});B.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});h.querySelector('[data-t]').textContent=S[i][0];h.querySelector('[data-d]').textContent=S[i][1]}
Z.forEach(function(z){z.addEventListener('click',function(){go(+z.dataset.z)})});B.forEach(function(x,i){x.addEventListener('click',function(){go(i)})});
G.forEach(function(x,i){x.addEventListener('click',function(){G.forEach(function(y,j){y.setAttribute('aria-pressed',j===i)});b.classList.remove('g0','g1','g2');b.classList.add('g'+i)})});
document.querySelectorAll('.pa').forEach(function(p){var c=[].slice.call(p.querySelectorAll('[data-c]'));c.forEach(function(x){x.addEventListener('click',function(){p.style.setProperty('--bs',x.dataset.c);h.style.setProperty('--bs',x.dataset.c);c.forEach(function(y){y.setAttribute('aria-pressed',y===x)})})})})})();