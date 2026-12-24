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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var sv=document.querySelector('[data-cs]');if(!sv)return;var F=sv.querySelectorAll('[data-fig]'),B=document.querySelectorAll('[data-f]'),go=document.querySelector('[data-cut]'),bl=sv.querySelector('[data-blade]'),run=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(k){F.forEach(function(f){f.classList.toggle('on',f.dataset.fig===k)});B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===k)})}
function st(n){sv.setAttribute('class','st'+n)}
function cut(){cancelAnimationFrame(run);if(still){st(2);return}var P=sv.querySelectorAll('.on [data-line] path'),L=[],tot=0;P.forEach(function(p){var l=p.getTotalLength();L.push(l);tot+=l;p.style.strokeDasharray=l;p.style.strokeDashoffset=l});st(1);bl.setAttribute('opacity',1);var t0=0;run=requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/1900),d=k*tot;for(var i=0;i<P.length;i++){var v=Math.max(0,Math.min(L[i],d));P[i].style.strokeDashoffset=L[i]-v;if(d>=0&&d<=L[i]+1){var q=P[i].getPointAtLength(v);bl.setAttribute('transform','translate('+(q.x+12)+' '+(q.y+60)+')')}d-=L[i]}if(k<1)run=requestAnimationFrame(f);else{bl.setAttribute('opacity',0);st(2)}})}
B.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.f);st(0);setTimeout(cut,still?0:350)})});go.addEventListener('click',function(){st(0);setTimeout(cut,still?0:700)});show(F[0].dataset.fig);if(!still){st(0);setTimeout(cut,900)}
var p=document.querySelector('[data-pl]');if(p){var Q=p.querySelectorAll('[data-p]'),R=p.querySelectorAll('.pl__p');Q.forEach(function(b,i){b.addEventListener('click',function(){Q.forEach(function(x){x.setAttribute('aria-pressed',x===b)});R.forEach(function(x,j){x.hidden=j!==i})})})}})();