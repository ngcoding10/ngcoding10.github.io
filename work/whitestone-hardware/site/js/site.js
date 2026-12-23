window.HOURS = [[["9:00","14:00"]],[["7:00","18:00"]],[["7:00","18:00"]],[["7:00","18:00"]],[["7:00","18:00"]],[["7:00","18:00"]],[["8:00","17:00"]]];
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

(function(){var h=document.querySelector('.hero'),c=h&&h.querySelector('.coat');if(!c)return;var r=h.querySelector('.roll'),n=document.getElementById('chipname'),t,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
h.querySelectorAll('.strip button').forEach(function(b){b.addEventListener('click',function(){var x=b.dataset.c;h.querySelectorAll('.strip button').forEach(function(y){y.setAttribute('aria-pressed',y===b);});n.textContent=b.textContent;function done(){h.style.setProperty('--now',x);h.style.setProperty('--on',b.dataset.k);h.style.setProperty('--onx',b.dataset.k==='#ffffff'?'#1d2321':'#ffffff');c.className='coat';r.classList.remove('go');}
clearTimeout(t);if(calm)return done();c.className='coat';r.classList.remove('go');h.style.setProperty('--next',x);void c.offsetWidth;c.classList.add('go');r.classList.add('go');setTimeout(function(){h.style.setProperty('--on',b.dataset.k);h.style.setProperty('--onx',b.dataset.k==='#ffffff'?'#1d2321':'#ffffff');},380);t=setTimeout(done,1080);});});})();
(function(){var g=document.querySelector('.brg__g'),a=document.querySelector('.brg__a');if(!g)return;g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});a.querySelector('h3').textContent=b.dataset.t;a.querySelector('p').textContent=b.dataset.d;});});})();