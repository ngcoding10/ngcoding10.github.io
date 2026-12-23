window.HOURS = [null,[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","16:00"]]];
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

(function(){var s=document.querySelector('.kc');if(!s)return;var K=JSON.parse(s.dataset.code),R=document.getElementById('kpos'),X=[640,740,840,940,1040],T0=232,m=document.querySelector('.kbar__m'),g=document.getElementById('kgo'),raf;
function top(x){var y=T0,i;for(i=0;i<5;i++){var d=Math.max(0,Math.abs(x-X[i])-15);var f=T0+10+K[i]*8.500;y=Math.max(y,f-d*1.050);}return y;}
function draw(){var p=+R.value,e=1120-p*5.600,d='',x;for(x=1118;x>=562;x-=4)d+='L'+x+' '+(x>=e?top(x):T0).toFixed(1);
s.querySelector('.kc__blade').setAttribute('d','M1118 '+top(p>0?1118:0)+d+'L562 340H1120L1168 290Z');s.querySelector('.kc__shine').setAttribute('d','M1118 '+T0+d);
s.querySelector('.kc__wheel').setAttribute('transform','translate('+Math.max(e,562)+' '+(top(Math.max(e,562))-0).toFixed(1)+')');s.querySelector('.kc__wheel').style.opacity=p>=100?0:1;m.textContent=p>=100?s.dataset.done:'Slide the wheel along the blank, or press the button.';}
R.addEventListener('input',function(){cancelAnimationFrame(raf);s.classList.toggle('cutting',+R.value<100);clearTimeout(R.t);R.t=setTimeout(function(){s.classList.remove('cutting');},250);draw();});
document.querySelectorAll('.kbar__d button').forEach(function(b,i){b.addEventListener('click',function(){K[i]=(K[i]+1)%7;b.textContent=K[i];b.setAttribute('aria-label','Cut '+(i+1)+', depth '+K[i]);if(+R.value<40)R.value=100;draw();});});
g.addEventListener('click',function(){cancelAnimationFrame(raf);if(matchMedia('(prefers-reduced-motion:reduce)').matches){R.value=100;return draw();}var t0;R.value=0;s.classList.add('cutting');(function f(t){t0=t0||t||performance.now();var q=Math.min(1,((t||t0)-t0)/2600);R.value=q*100;draw();if(q<1)raf=requestAnimationFrame(f);else s.classList.remove('cutting');})();});draw();})();