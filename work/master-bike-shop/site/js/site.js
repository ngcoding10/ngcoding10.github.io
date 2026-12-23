window.HOURS = [[["10:30","18:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","18:00"]]];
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

(function(){var f=document.querySelector('.tune'),T=window.TUNES,h=document.querySelector('.hero');if(!f||!T)return;var u=f.querySelector('ul');function go(i){h.className=h.className.replace(/ ?on-\w+/g,'');T[i].parts.forEach(function(p){h.classList.add('on-'+p);});u.innerHTML='';T[i].items.forEach(function(t){var l=document.createElement('li');l.textContent=t;u.appendChild(l);});}f.addEventListener('change',function(e){go(+e.target.value);});go(+f.querySelector('input:checked').value);})();
(function(){var s=document.getElementById('rent');if(!s)return;var q={b:1,h:1,l:1},r=s.querySelector('#rh');function paint(){var h=+r.value,p=h<=4?20:h<=8?30:40;s.querySelector('[data-hrs]').textContent=h===1?'1 hour':h+' hours';s.querySelectorAll('[data-r]').forEach(function(x){x.classList.toggle('on',+x.dataset.r===p);});for(var k in q)s.querySelector('[data-v="'+k+'"]').textContent=q[k];var t=p*q.b+5*q.h+5*q.l;s.querySelector('[data-tot]').textContent='$'+t;s.querySelector('[data-rmail]').href='mailto:imbert@masterbikeshop.com?subject='+encodeURIComponent('Bike rental')+'&body='+encodeURIComponent('Bikes: '+q.b+'\nHours: '+h+'\nHelmets: '+q.h+'\nLocks: '+q.l+'\nTotal by your rates: $'+t+'\n\nDay and time: \nRider heights: \nHybrid or road: \nName and phone: ');}
r.addEventListener('input',paint);s.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;q[k]=Math.max(k==='b'?1:0,Math.min(12,q[k]+ +b.dataset.d));paint();});});paint();})();