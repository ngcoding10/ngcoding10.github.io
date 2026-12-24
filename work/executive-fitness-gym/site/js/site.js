window.HOURS = [[["07:00","18:00"]],[["05:00","22:00"]],[["05:00","22:00"]],[["05:00","22:00"]],[["05:00","22:00"]],[["05:00","21:00"]],[["07:00","18:00"]]];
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

(function(){var w=document.querySelector('[data-mc]');if(!w)return;var S=[{"n":1,"l":"1 month","p":59,"line":"Plus $39 once, when you join. That’s $98 to start."},{"n":3,"l":"3 months","p":159,"line":"That’s $53 a month. Plus $39 once, when you join."},{"n":6,"l":"6 months","p":239,"line":"Just under $40 a month. Plus $39 once, when you join."}],up=w.querySelector('[data-up]'),st=w.querySelector('[data-st]'),pin=w.querySelector('[data-pin]'),P=[].slice.call(w.querySelectorAll('.pt')),B=w.querySelectorAll('[data-s]'),p=w.querySelector('[data-p]'),l=w.querySelector('[data-l]'),PH=62,T=356,LI=120,t1=0,cur=-1,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(i,first){if(i===cur)return;cur=i;var s=S[i];B.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.s===i)});p.textContent='$'+s.p;l.textContent=s.line;clearTimeout(t1);var y=T+(s.n-.5)*PH+1;
function raise(){P.forEach(function(q,j){if(j<s.n)up.appendChild(q)});up.appendChild(pin);up.style.transform='translateY(-'+LI+'px)'}
if(first||still){pin.style.transform='translateY('+y+'px)';raise();return}up.style.transform='none';t1=setTimeout(function(){P.forEach(function(q){st.appendChild(q)});st.parentNode.appendChild(pin);pin.getBoundingClientRect();pin.style.transform='translateY('+y+'px)';t1=setTimeout(raise,480)},520)}
B.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.s)})});go(1,1)})();
document.querySelectorAll('[data-lockers]').forEach(function(w){var L=w.querySelectorAll('.lk'),T=w.querySelectorAll('.ls__t>div');L.forEach(function(x,i){x.addEventListener('click',function(){L.forEach(function(y,j){y.setAttribute('aria-expanded',i===j);T[j].hidden=i!==j})})})});