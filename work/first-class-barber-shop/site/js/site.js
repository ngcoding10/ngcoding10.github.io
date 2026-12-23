window.HOURS = [[["10:00","16:00"]],[["8:00","19:00"]],[["8:00","19:00"]],[["8:00","19:00"]],[["8:00","19:00"]],[["8:00","19:00"]],[["8:00","16:00"]]];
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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var ny=function(){return new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}))};
var n=document.querySelector('[data-now]');function tick(){var t=ny(),h=t.getHours(),m=t.getMinutes();if(n)n.textContent=((h+11)%12+1)+':'+(m<10?'0':'')+m+(h>11?' PM':' AM');var c=document.querySelector('[data-clock]');if(c){c.querySelector('[data-h]').setAttribute('transform','rotate('+(h%12*30+m/2)+')');c.querySelector('[data-m]').setAttribute('transform','rotate('+m*6+')')}}tick();setInterval(tick,10000);
var F=document.querySelector('[data-board]');if(F){var D=JSON.parse(F.dataset.board),B=document.querySelectorAll('[data-bt]'),L=F.querySelectorAll('li'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,A=' ABCDEFGHIJKLMNOPQRSTUVWXYZ$0123456789',run=0;
function show(g){var id=++run;L.forEach(function(l,r){var I=l.querySelectorAll('i'),s=D[g][r][0];l.setAttribute('aria-label',D[g][r][1]);I.forEach(function(e,k){var to=s[k];if(still){e.textContent=to.trim();return}if(e.textContent===to.trim())return;var left=3+Math.floor(Math.random()*5)+Math.floor(k/3);(function step(){if(id!==run)return;left--;e.classList.remove('t');void e.offsetWidth;e.classList.add('t');e.textContent=left>0?A[Math.floor(Math.random()*A.length)].trim():to.trim();if(left>0)setTimeout(step,55)})()})})}
B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});show(i)})})}
var T=document.querySelector('[data-total]');if(T){var Q=document.querySelectorAll('[data-f]');Q.forEach(function(q){q.addEventListener('click',function(){q.setAttribute('aria-pressed',q.getAttribute('aria-pressed')!=='true');var s=0;Q.forEach(function(x){if(x.getAttribute('aria-pressed')==='true')s+=+x.dataset.f});T.textContent=s?'$'+s:'Tap to punch'})})}})();