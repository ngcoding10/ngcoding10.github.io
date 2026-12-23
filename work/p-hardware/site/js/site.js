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

(function(){var e=document.querySelector('.elev'),L=window.ELEV;if(!e)return;function go(i){e.setAttribute('data-s',i);e.querySelectorAll('.elev__s button').forEach(function(x,k){x.setAttribute('aria-pressed',k===i);});e.querySelector('.elev__i p').textContent=L[i];}
e.querySelectorAll('.elev__s button').forEach(function(b,i){b.addEventListener('click',function(){go(i);});});
e.querySelectorAll('.sw button').forEach(function(b){b.addEventListener('click',function(){e.style.setProperty(b.dataset.v,b.dataset.c);b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});if(+e.getAttribute('data-s')<2)go(3);});});})();
(function(){var f=document.getElementById('op'),o=document.getElementById('ol');if(!f)return;function add(n,v,foc){var l=document.createElement('li'),b=document.createElement('b'),i=document.createElement('input'),x=document.createElement('button');b.textContent=n;i.placeholder='2 cases of…';i.setAttribute('aria-label',n+': what, and how many');i.dataset.n=n;x.type='button';x.textContent='\u00d7';x.setAttribute('aria-label','Remove '+n);x.onclick=function(){l.remove();};l.append(b,i,x);o.appendChild(l);if(foc)i.focus({preventScroll:innerWidth>899});}
add('Janitorial');add('Plumbing');document.querySelectorAll('[data-add]').forEach(function(b){b.addEventListener('click',function(){add(b.dataset.add,'',true);});});
f.addEventListener('submit',function(e){e.preventDefault();var t=['Hi, please send:',''];o.querySelectorAll('input').forEach(function(i){t.push(i.dataset.n+': '+i.value);});t.push('','Deliver to: '+f.to.value,'From: '+f.who.value);location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Supply order')+'&body='+encodeURIComponent(t.join('\n'));});})();