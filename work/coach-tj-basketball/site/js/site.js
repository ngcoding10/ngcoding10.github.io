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
(function(){var h=document.querySelector('[data-court]');if(h){var sv=h.querySelector('.co'),q=function(s){return h.querySelector(s)},ball=q('[data-ball]'),sh=q('[data-sh]'),gun=q('[data-gun]'),marks=q('[data-marks]'),say=q('[data-say]'),N=q('[data-n]'),O=q('[data-of]'),rim=q('[data-rim]'),made=0,took=0,first=1,ang=0,busy=0,next=null,still=matchMedia('(prefers-reduced-motion:reduce)').matches,HX=250,HY=72.5;
function name(x,y,ft){var dx=x-HX,dy=y-HY,s=dx<0?'Left ':'Right ';if(ft<5)return 'Right under it';if(x>190&&x<310&&y<205)return 'In the paint';if(x>190&&x<310&&y<232)return 'Free throw line';if(y>470)return 'From half court';if(Math.abs(dx)<62)return 'Top of the key';if(dy<62)return (s+'corner').replace(/^./,function(c){return c.toUpperCase()});return s+(ft>13?'wing':'elbow')}
function mark(x,y,ok){var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=ok?'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#e3bf4d" stroke="#1f3478" stroke-width="2.500"/>':'<path d="M'+(x-6)+' '+(y-6)+'l12 12M'+(x+6)+' '+(y-6)+'l-12 12" stroke="#b5230f" stroke-width="3.600" stroke-linecap="round"/>';marks.appendChild(g);if(marks.children.length>40)marks.removeChild(marks.firstChild)}
function put(x,y,z,o,rot){ball.setAttribute('transform','translate('+x.toFixed(1)+' '+(y-z*10).toFixed(1)+') scale('+(1+z).toFixed(3)+') rotate('+rot+')');ball.setAttribute('opacity',o);sh.setAttribute('cx',x+z*16);sh.setAttribute('cy',y+z*22+4);sh.setAttribute('rx',8+z*4);sh.setAttribute('opacity',o*.32)}
function tw(ms,f,done){var t0=0;requestAnimationFrame(function s(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/ms);f(k);k<1?requestAnimationFrame(s):done&&done()})}
function shoot(x,y){if(busy){next=[x,y];return}if(first){first=0;marks.innerHTML='';made=took=0}var ft=Math.hypot(x-HX,y-HY)/10,three=(y<HY?Math.abs(x-HX)>197.5:ft>19.75),ok=!took||Math.random()<Math.max(.36,1-ft*.013);busy=1;
function end(){took++;if(ok)made++;mark(x,y,ok);N.textContent=made;O.textContent=took;say.textContent=name(x,y,ft)+', '+Math.max(1,Math.round(ft))+' ft. '+(ok?(three?'That’s three.':'That’s two.'):'Off the rim. Again.');busy=0;if(next){var p=next;next=null;shoot(p[0],p[1])}}
if(still){end();return}var a1=Math.atan2(y-104,x-250)*57.296-90,a0=ang;while(a1-a0>180)a1-=360;while(a1-a0<-180)a1+=360;tw(220,function(k){ang=a0+(a1-a0)*k*(2-k);gun.setAttribute('transform','rotate('+ang.toFixed(1)+')')},function(){tw(180+ft*9,function(k){put(250+(x-250)*k,104+(y-104)*k,.25*Math.sin(k*3.14),1,k*220)},function(){tw(560+ft*17,function(k){put(x+(HX-x)*k,y+(HY-y)*k,(.55+ft*.034)*4*k*(1-k)*.6+.28*k,1,-k*500)},function(){if(ok){rim.setAttribute('stroke-width','4.500');tw(260,function(k){put(HX,HY+k*16,.28*(1-k)-.35*k,1-k*k,k*90)},function(){rim.setAttribute('stroke-width','2.600');put(0,0,0,0,0);end()})}else{var b=Math.random()*6.28;tw(420,function(k){put(HX+Math.cos(b)*38*k,HY+Math.sin(b)*38*k,.28+.5*Math.sin(k*3.14)-.28*k,1-k*k*k,k*300)},function(){put(0,0,0,0,0);end()})}})})})}
sv.addEventListener('click',function(e){var m=sv.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);shoot(Math.max(12,Math.min(488,p.x)),Math.max(30,Math.min(530,p.y)))});
var S=[[34,66],[86,208],[250,284],[414,208],[466,66]];h.querySelectorAll('[data-s]').forEach(function(b){b.addEventListener('click',function(){var p=S[+b.dataset.s];shoot(p[0]+Math.random()*12-6,p[1]+Math.random()*12-6)})})}
var n=document.querySelector('[data-rent]');if(n){var v=1,rate=+n.dataset.rate,up=function(){n.querySelector('[data-h]').textContent=v;n.querySelector('[data-tot]').textContent='$'+v*rate};n.querySelector('[data-less]').addEventListener('click',function(){v=Math.max(1,v-1);up()});n.querySelector('[data-more]').addEventListener('click',function(){v=Math.min(6,v+1);up()});n.querySelectorAll('[data-u]').forEach(function(b){b.addEventListener('click',function(){n.querySelectorAll('[data-u]').forEach(function(o){o.setAttribute('aria-pressed',o===b)})})})}})();