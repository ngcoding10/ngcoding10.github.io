window.HOURS = [[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","19:00"]]];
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

(function(){var L=document.querySelector('[data-line]');if(!L)return;var T=document.querySelector('.tagp'),S=JSON.parse(T.dataset.sizes),R=document.getElementById('lb'),O=document.querySelector('[data-lb]'),I=L.querySelector('.line__in'),G=[].slice.call(L.querySelectorAll('.dog')),P=L.dataset.spots.split(',').map(Number),W=+L.dataset.w,one=document.body.classList.contains('v-scale'),cur=-1;
function el(t,x){var e=document.createElement(t);e.textContent=x;return e}
function place(){var w=I.getBoundingClientRect().width,v=L.clientWidth,k=w/W,x=v/2-P[cur]*k;if(!one){if(w<=v)x=(v-w)/2;else x=Math.min(0,Math.max(v-w,x))}I.style.transform='translateX('+x.toFixed(1)+'px)'}
function show(i){if(i!==cur){cur=i;G.forEach(function(g,n){g.classList.toggle('on',n===i)});var s=S[i],h=T.querySelector('h2'),d=T.querySelector('dl');h.textContent=s.n;h.appendChild(el('small',s.lb));d.textContent='';s.rows.forEach(function(r){var q=document.createElement('div');q.appendChild(el('dt',r[0]));q.appendChild(el('dd',r[1]));d.appendChild(q)});T.querySelector('p').textContent=s.note}place()}
function read(){var n=+R.value;O.textContent=n+' lb'+(n>=+R.max?'+':'');for(var i=0;i<S.length-1;i++)if(n<=S[i].max)break;show(i)}
R.addEventListener('input',read);G.forEach(function(g,i){g.addEventListener('click',function(){R.value=i?Math.round((S[i-1].max+Math.min(S[i].max,+R.max))/2):Math.round(S[0].max/2)+1;read()})});window.addEventListener('resize',place);read();})();