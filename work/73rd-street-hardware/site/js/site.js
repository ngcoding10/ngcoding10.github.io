window.HOURS = [null,[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["9:00","17:00"]]];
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

(function(){var H=window.HOOKS,b=document.querySelectorAll('.peg'),t=document.querySelector('.tag');if(!H||!t)return;b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x);});t.querySelector('b').textContent=H[i].t;t.querySelector('p').textContent=H[i].d;});});})();
(function(){var s=document.getElementById('cutsvg');if(!s)return;var k='Glass',v={w:16,h:20},p=document.getElementById('cp'),t=document.getElementById('ct'),sh=document.getElementById('cs'),m=document.getElementById('cutmail'),base=m.href;
function q(){var w=v.w*10,h=v.h*10;p.setAttribute('width',w);p.setAttribute('height',h);p.setAttribute('y',480-h);p.setAttribute('fill',k==='Glass'?'url(#cg)':'url(#cwd)');p.setAttribute('stroke',k==='Glass'?'#3f93ad':'#8a5a1e');t.textContent=v.w+' x '+v.h;t.setAttribute('x',w/2);t.setAttribute('y',480-h/2+12);sh.setAttribute('d',k==='Glass'&&w>70&&h>90?'M'+w*.1+' '+(480-h*.72)+'L'+w*.3+' '+(480-h*.92):'');document.getElementById('cw').textContent=v.w+' inches';document.getElementById('ch').textContent=v.h+' inches';m.href=base+'?subject='+encodeURIComponent(k+' cut to size')+'&body='+encodeURIComponent('Hi, can you cut this for me?\n\n'+k+', '+v.w+' x '+v.h+' inches (width x height)\nThickness: \nHow many: \n\nMy name and phone: ');}
document.querySelectorAll('[data-d]').forEach(function(r){r.addEventListener('input',function(){v[r.dataset.d]=+r.value;q();});});document.querySelectorAll('.cut__kind button').forEach(function(b){b.addEventListener('click',function(){k=b.dataset.k;document.querySelectorAll('.cut__kind button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});q();});});q();
var z=document.getElementById('zs'),o=document.getElementById('zo'),a=document.getElementById('za'),pn=document.getElementById('zp');function zz(){var n=+z.value,l=n%10,u=n%100,e=(u>10&&u<14)?'th':l===1?'st':l===2?'nd':l===3?'rd':'th';o.textContent='West '+n+e+' Street';pn.style.left=((n-20)/105*100)+'%';a.textContent=n>=34&&n<=105?'Yes, that is in our delivery area.':'That is outside our area. Call and ask.';}z.addEventListener('input',zz);zz();})();