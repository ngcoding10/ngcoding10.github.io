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

(function(){var h=document.querySelector('.q1so');if(!h)return;var D=JSON.parse(h.dataset.d),L=h.querySelector('[data-l]'),N=h.querySelector('[data-no]'),P=h.querySelector('[data-pr]');function press(a,b){a.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
var F=h.querySelectorAll('[data-fi]'),C=h.querySelectorAll('[data-ci]'),K=h.querySelectorAll('[data-si]'),A=h.querySelector('.q1so-a');
F.forEach(function(b){b.addEventListener('click',function(){var x=D[b.dataset.fi];press(F,b);h.dataset.fin=x[0];L.textContent=x[1];N.textContent=x[3]||'';P.innerHTML=x[2].replace(/ (.*)/,' <small>$1</small>')})});
C.forEach(function(b){b.addEventListener('click',function(){press(C,b);A.style.setProperty('--c',b.dataset.ci);if(h.dataset.fin==='french')F[0].click()})});
K.forEach(function(b){b.addEventListener('click',function(){press(K,b);A.className='q1so-a q1so-s'+b.dataset.si})});
var t=document.querySelector('[data-q1t]');if(t){var li=t.querySelector('[data-list]'),tot=t.querySelector('[data-tot]'),none=li.innerHTML,g=t.querySelectorAll('.q1so-g'),wide=matchMedia('(min-width:900px)');function op(){if(wide.matches)g.forEach(function(x){x.open=true});else g.forEach(function(x,i){x.open=!i})}op();wide.addEventListener&&wide.addEventListener('change',op);
t.addEventListener('change',function(){var s=0,up=0;li.innerHTML='';g.forEach(function(x){var c=x.querySelectorAll('input:checked');x.querySelector('[data-n]').textContent=c.length||'';c.forEach(function(q){s+=+q.dataset.p;if('up' in q.dataset)up=1;var e=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span');a.textContent=q.value;b.textContent='$'+q.dataset.p;e.appendChild(a);e.appendChild(b);li.appendChild(e)})});if(!s)li.innerHTML=none;tot.textContent='$'+s+(up?'+':'')});
var f=document.querySelector('[data-q1f]'),no=t.querySelector('.q1so-no');f.addEventListener('input',function(){var v=f.value.trim().toLowerCase(),any=0;g.forEach(function(x){var hit=0;x.querySelectorAll('label').forEach(function(q){var ok=!v||(q.textContent+' '+x.querySelector('h3').textContent).toLowerCase().indexOf(v)>-1;q.hidden=!ok;hit+=ok});x.style.display=hit?'':'none';any+=hit;if(v)x.open=true});if(!v)op();no.hidden=!!any})}})();