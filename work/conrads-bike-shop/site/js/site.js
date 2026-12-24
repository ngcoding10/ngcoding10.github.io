window.HOURS = [null,[["11:00","18:30"]],[["11:00","18:30"]],[["11:00","18:30"]],[["11:00","18:30"]],[["11:00","18:30"]],[["11:00","17:00"]]];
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

(function(){var f=document.querySelector('.tune'),T=window.TUNES,h=document.querySelector('.hero');if(!f||!T)return;var u=f.querySelector('ul');function go(i){h.className=h.className.replace(/ ?on-\w+/g,'');T[i].parts.forEach(function(p){h.classList.add('on-'+p);});u.innerHTML='';T[i].items.forEach(function(t){var l=document.createElement('li');l.textContent=t;u.appendChild(l);});}f.addEventListener('change',function(e){go(+e.target.value);});go(+f.querySelector('input:checked').value);})();(function(){var t=document.querySelector('.tune');if(t)t.id='tunes';var w=document.querySelector('.bigw'),p=w&&[].filter.call(w.querySelectorAll('.p-whl path'),function(q){return (q.getAttribute('d').match(/M/g)||[]).length>30})[0];if(!p)return;var S=p.getAttribute('d').match(/M[^M]+/g),O=[];for(var i=0;i<16;i+=2)O.push(i);for(i=16;i<32;i+=2)O.push(i);for(i=1;i<16;i+=2)O.push(i);for(i=17;i<32;i+=2)O.push(i);
var b=document.createElement('div');b.className='lace';b.innerHTML='<label for="lc">Lace the wheel</label><input id="lc" type="range" min="0" max="32" value="32"><p aria-live="polite"></p>';w.parentNode.appendChild(b);var r=b.querySelector('input'),o=b.querySelector('p');function up(){var n=+r.value,d='';for(var k=0;k<n;k++)d+=S[O[k]];p.setAttribute('d',d||'M0 0');o.textContent=n===32?'32 spokes, three-cross. Ready to true.':n+' of 32 spokes in';r.style.setProperty('--at',n/32*100+'%')}r.addEventListener('input',up);up()})();