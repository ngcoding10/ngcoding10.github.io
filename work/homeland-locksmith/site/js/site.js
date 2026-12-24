window.HOURS = [null,[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],null];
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
(function(){var f=document.querySelector('[data-hourdial]');if(!f)return;var H=[null,[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],null],N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],S={"open":"The counter on East 14th Street is open. Walk in with your key, or call first.","shut":"The counter is closed at {t}. For a lockout or an emergency, call (212) 228-2888.","dayoff":"The counter is closed on {d}. For a lockout or an emergency, call (212) 228-2888."},g=f.querySelector('[data-dial]'),s=f.querySelector('svg'),t=f.querySelector('[data-t]'),y=f.querySelector('[data-y]'),A=f.querySelector('[data-act]'),D=f.querySelector('select');
var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),h=ny.getHours()+Math.floor(ny.getMinutes()/15)/4,rot=-h*15;D.value=ny.getDay();
function mi(x){var p=x.split(':');return +p[0]+p[1]/60}function nm(v){var a=Math.floor(v),b=Math.round((v-a)*60);if(!b&&a===0)return'midnight';if(!b&&a===12)return'noon';return((a+11)%12+1)+(b?':'+('0'+b).slice(-2):'')+(a>=12?' PM':' AM')}
function up(){h=((-rot/15)%24+24)%24;h=Math.round(h*4)/4%24;g.setAttribute('transform','rotate('+rot+')');var d=+D.value,o=H[d],on=o&&o.some(function(x){return h>=mi(x[0])&&h<mi(x[1])});var k=nm(h);t.textContent=k.charAt(0).toUpperCase()+k.slice(1);y.textContent=(on?S.open:o?S.shut:S.dayoff).replace('{t}',k).replace('{d}',N[d]);f.classList.toggle('on',!!on)}
D.addEventListener('change',up);f.querySelectorAll('[data-turn]').forEach(function(b){b.addEventListener('click',function(){rot=Math.round(rot/15)*15-15*b.dataset.turn;up()})});
var p=null;function an(e){var b=s.getBoundingClientRect(),k=b.width/760;return Math.atan2(e.clientY-b.top-600*k,e.clientX-b.left-380*k)*57.2958}function near(e){var b=s.getBoundingClientRect(),k=b.width/760;return Math.hypot(e.clientY-b.top-600*k,e.clientX-b.left-380*k)<336*k}
s.addEventListener('pointerdown',function(e){if(!near(e))return;p=an(e);g.classList.add('held');try{s.setPointerCapture(e.pointerId)}catch(x){}});s.addEventListener('pointermove',function(e){if(p===null)return;var q=an(e),v=q-p;if(v>180)v-=360;if(v<-180)v+=360;rot+=v;p=q;up()});['pointerup','pointercancel'].forEach(function(n){s.addEventListener(n,function(){if(p===null)return;p=null;g.classList.remove('held');rot=Math.round(rot/3.75)*3.75;up()})});s.addEventListener('touchmove',function(e){if(p!==null)e.preventDefault()},{passive:false});up()})();