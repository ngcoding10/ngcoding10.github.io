window.HOURS = [[["12:00","17:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["10:00","19:00"]]];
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

(function(){var w=document.querySelector('[data-bw]');if(w){var n=7,S=["No balloons. The copies aren’t going anywhere.","One balloon. It’s trying.","Two. The top sheet moved.","Three balloons and they’re off the counter.","Four. Now it’s floating.","Five balloons. That’s a birthday.","Six. Hold on to the ribbon.","Seven balloons. That’s a graduation party.","Eight. Mind the ceiling fan.","Nine. Call ahead for an order this size."],A=w.querySelectorAll('[data-add]'),L=w.querySelector('[data-less]');function g(i){return w.querySelector('[data-n="'+i+'"]')}
function up(){w.style.setProperty('--n',n);w.querySelector('[data-bs]').textContent=S[n];A.forEach(function(a){a.disabled=n>8});L.disabled=n<1}
A.forEach(function(a){a.addEventListener('click',function(){if(n>8)return;var b=g(n);b.classList.remove('go');b.dataset.kind=a.dataset.add;b.getBoundingClientRect();b.classList.add('on');n++;up()})});L.addEventListener('click',function(){if(!n)return;n--;var b=g(n);b.classList.remove('on');b.classList.add('go');setTimeout(function(){b.classList.remove('go')},1300);up()})}
var P=document.querySelector('[data-pk]');if(P){var D=JSON.parse(P.dataset.pk);function m(t){var p=t.split(':');return p[0]*60+ +p[1]}function ck(t){var h=+t.split(':')[0],q=t.split(':')[1];return((h+11)%12+1)+(q==='00'?'':':'+q)+(h>11?' PM':' AM')}function dur(x){var h=Math.floor(x/60),q=x%60;return(h?h+' h ':'')+(q||!h?q+' min':'')}
function tick(){var y=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=y.getDay(),now=y.getHours()*60+y.getMinutes(),N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];P.querySelectorAll('[data-pd]').forEach(function(r){r.classList.toggle('today',+r.dataset.pd===d)});[0,1].forEach(function(c){var t=D[(d+6)%7][c],a=P.querySelector('[data-pt="'+c+'"]'),b=P.querySelector('[data-pl="'+c+'"]');if(t&&now<m(t)){a.textContent=ck(t);b.textContent='Today. '+dur(m(t)-now)+' left';return}for(var i=1;i<8;i++){var z=D[(d+6+i)%7][c];if(z){a.textContent=ck(z);b.textContent=(i===1?'Tomorrow':N[(d+i)%7])+'. No more pickups today';return}}})}tick();setInterval(tick,30000)}})();