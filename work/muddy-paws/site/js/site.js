window.HOURS = [[["11:00","20:00"]],[["11:00","21:00"]],[["11:00","21:00"]],[["11:00","21:00"]],[["11:00","21:00"]],[["11:00","21:00"]],[["11:00","20:00"]]];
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

(function(){document.querySelectorAll('[data-lights]').forEach(function(L){var D=JSON.parse(L.dataset.lights),B=[].slice.call(L.querySelectorAll('.lt__t button')),C=[].slice.call(L.querySelectorAll('[data-h]')),ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));function nm(h){return ((h+11)%12+1)+(h>11?' PM':' AM')}function set(i){B.forEach(function(b,j){b.setAttribute('aria-pressed',i===j)});C.forEach(function(c){var h=+c.dataset.h;c.classList.toggle('lit',h>=D[i][1]&&h<D[i][2]);c.classList.toggle('now',h===ny.getHours())});L.querySelector('[data-say]').textContent='Lights on '+nm(D[i][1])+' to '+nm(D[i][2])}B.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(ny.getDay()%6===0&&D[1]?1:0)});
var S=document.querySelector('[data-shake]');if(!S)return;var line=document.querySelector('[data-line]'),fly=S.querySelector('[data-fly]'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,t=[],NS='http://www.w3.org/2000/svg';
function at(f,ms){t.push(setTimeout(f,ms))}function stop(){t.forEach(clearTimeout);t=[]}
function burst(){if(calm||!fly.animate)return;for(var i=0;i<26;i++){(function(i){var c=document.createElementNS(NS,'ellipse'),a=Math.random()*6.283,d=260+Math.random()*320,r=5+Math.random()*13;c.setAttribute('rx',r);c.setAttribute('ry',r*.7);c.setAttribute('fill',S.classList.contains('clean')?'#ffffff':'#5a3a22');fly.appendChild(c);var x=346+Math.cos(a)*120,y=270+Math.sin(a)*90,X=346+Math.cos(a)*d,Y=270+Math.sin(a)*d*.8,m=c.animate([{transform:'translate('+x+'px,'+y+'px)',opacity:1},{transform:'translate('+X+'px,'+(Y-40)+'px)',opacity:1,offset:.7},{transform:'translate('+X*1.02+'px,'+(Y+70)+'px)',opacity:0}],{duration:620+Math.random()*420,delay:Math.random()*700,fill:'both',easing:'cubic-bezier(.2,.7,.4,1)'});m.onfinish=function(){c.remove()}})(i)}}
function shake(){stop();S.classList.remove('wet','clean');line.textContent=line.dataset.m;S.classList.add('mid');if(calm)return;S.classList.add('go');burst();at(function(){S.classList.remove('go')},1300);at(function(){S.classList.remove('mid')},1500)}
function wash(){stop();S.classList.remove('mid','go');if(calm){S.classList.add('clean');line.textContent=line.dataset.c;return}S.classList.add('wet');at(function(){S.classList.add('clean')},700);at(function(){S.classList.remove('wet');line.textContent=line.dataset.c},2100)}
document.querySelectorAll('[data-do]').forEach(function(b){b.addEventListener('click',b.dataset.do==='shake'?shake:wash)});if(!calm)at(shake,900)})();