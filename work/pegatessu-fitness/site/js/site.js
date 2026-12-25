window.HOURS = [[["08:00","16:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["08:00","16:00"]]];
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

(function(){var G=[[[5,21],[8,16]],[[5,21],[7,18]]],E=["93lex@pegatessu-fitness.com","89madison@pegatessu-fitness.com"];function T(t){return((t+11)%12+1)+(t>11?' PM':' AM')}
function stat(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=n.getDay(),h=n.getHours()+n.getMinutes()/60,we=function(x){return x%7===0||x%7===6?1:0};[].forEach.call(document.querySelectorAll('[data-q1st]'),function(e){var g=G[+e.dataset.q1st],x=g[we(d)],y=g[we(d+1)],o=h>=x[0]&&h<x[1];e.setAttribute('data-open-status',o?'open':'closed');var t=o?'open until '+T(x[1]):h<x[0]?'closed, opens '+T(x[0]):'closed, opens '+T(y[0])+' tomorrow';e.textContent=e.dataset.n?e.dataset.n+t:t.charAt(0).toUpperCase()+t.slice(1)})}stat();setInterval(stat,60000);
var B=[].slice.call(document.querySelectorAll('.q1pg-gl button')),C=document.querySelectorAll('[data-q1c]'),F=document.querySelector('.sec--request form'),Q=F&&F.querySelector('select');function mail(){if(F)F.dataset.mail=E[Q.selectedIndex]||E[0]}
function set(i,sw){B.forEach(function(b,j){b.setAttribute('aria-pressed',i===j);b.classList.remove('q1pg-sw')});if(sw&&!matchMedia('(prefers-reduced-motion: reduce)').matches){void B[i].offsetWidth;B[i].classList.add('q1pg-sw')}C.forEach(function(c){c.hidden=+c.dataset.q1c!==i});if(Q){Q.selectedIndex=i;mail()}}
B.forEach(function(b,i){b.addEventListener('click',function(){set(i,1)})});if(Q)Q.addEventListener('change',mail);
var M=document.querySelector('[data-q1tm]');if(M){var W=+M.dataset.w,R=+M.dataset.r,b=M.querySelector('b'),u=M.querySelector('u'),l=M.querySelector('.q1pg-rn'),go=M.querySelector('[data-go]'),re=M.querySelector('[data-re]'),r=1,rest=0,left=W,end=0,iv=0;
function show(){var s=Math.ceil(left);b.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2);u.style.transform='scaleX('+left/(rest?R:W)+')'}function lab(){l.textContent=rest?'Rest':'Round '+r;M.setAttribute('data-on',rest?'rest':'work')}
function stop(t){clearInterval(iv);iv=0;go.textContent=t}
go.addEventListener('click',function(){if(iv){stop('Carry on');return}end=Date.now()+left*1000;go.textContent='Pause';iv=setInterval(function(){left=(end-Date.now())/1000;if(left<=0){if(rest)r++;rest=rest?0:1;left=rest?R:W;end=Date.now()+left*1000;lab();if(navigator.vibrate)navigator.vibrate(300)}show()},100)});re.addEventListener('click',function(){stop('Start the round');r=1;rest=0;left=W;lab();show()})}
})();