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
(function(){var b=document.querySelector('[data-rk]');if(!b)return;var q=function(s){return b.querySelector(s)},D=[["sleeve","Aluminum racks get a stainless steel sleeve, locked and bonded in place. The maker said it couldn't be done. Arc worked out how."],["seals","Every pressure seal, PTFE ring and O-ring is new and fitted tight."],["shaft","The rack shaft is polished and checked along its whole length for straightness."],["valve","Tested before it goes in, so the steering is balanced and comes back to the middle."]],PR=40,MX=78,s=0,v=0,rr=q('[data-rr]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function bell(x0,x1,n){var w=(x1-x0)/n,a='M'+x0+' 276',z='',i;for(i=0;i<n;i++){a+='L'+(x0+w*(i+.5)).toFixed(1)+' '+(264-Math.max(0,8-Math.abs(w)*.3)).toFixed(1)+'L'+(x0+w*(i+1)).toFixed(1)+' 276';z='L'+(x0+w*(i+.5)).toFixed(1)+' '+(336+Math.max(0,8-Math.abs(w)*.3)).toFixed(1)+'L'+(x0+w*i).toFixed(1)+' 324'+z}return a+'L'+x1+' 324'+z+'Z'}
function mix(k){k=Math.max(0,Math.min(1,k));var A=[244,200,182],B=[240,82,31];return'rgb('+A.map(function(x,i){return Math.round(x+(B[i]-x)*k)}).join(',')+')'}
/* u is -1 full left to 1 full right; the arms stand behind the hubs, so the rack goes the other way */
function draw(u){s=-MX*u;var th=-s/PR,a=Math.asin(-s/150),dg=a*57.296;q('[data-bar]').setAttribute('transform','translate('+s.toFixed(2)+' 0)');q('[data-pis]').setAttribute('transform','translate('+s.toFixed(2)+' 0)');q('[data-pin]').setAttribute('transform','rotate('+(th*57.296).toFixed(2)+')');q('[data-swr]').setAttribute('transform','rotate('+(th*57.296).toFixed(2)+')');
b.querySelectorAll('[data-tire]').forEach(function(t){t.setAttribute('transform','rotate('+dg.toFixed(2)+')')});
var L=[60+38*Math.cos(a)-150*Math.sin(a),150+38*Math.sin(a)+150*Math.cos(a)],R=[940-38*Math.cos(a)-150*Math.sin(a),150-38*Math.sin(a)+150*Math.cos(a)],l=[156+s,300],r=[884+s,300];
['','2'].forEach(function(k){q('[data-tl'+k+']').setAttribute('d','M'+L+'L'+l);q('[data-tr'+k+']').setAttribute('d','M'+R+'L'+r)});q('[data-jl]').setAttribute('cx',l[0]);q('[data-jl]').setAttribute('cy',300);q('[data-jr]').setAttribute('cx',r[0]);q('[data-jr]').setAttribute('cy',300);
q('[data-bl]').setAttribute('d',bell(166+s,234,9));q('[data-br]').setAttribute('d',bell(814,874+s,9));
var x=402+s;q('[data-fl]').setAttribute('d','M250 262H'+x+'V338H250Z');q('[data-fr]').setAttribute('d','M'+x+' 262H556V338H'+x+'Z');var p=Math.min(1,Math.abs(u)*1.6),kr=mix(u>0?p:0),kl=mix(u<0?p:0);q('[data-fr]').style.fill=kr;q('[data-fl]').style.fill=kl;q('[data-pr]').style.stroke=kr;q('[data-pq]').style.stroke=kl}
function put(u){v=Math.max(-1,Math.min(1,u));rr.value=Math.round(v*100);draw(v)}
rr.addEventListener('input',function(){v=rr.value/100;draw(v)});
var sw=q('[data-sw]'),dn=false,la=0;function an(e){var o=sw.querySelector('circle').getBoundingClientRect();return Math.atan2(e.clientY-o.top-o.height/2,e.clientX-o.left-o.width/2)}
sw.addEventListener('pointerdown',function(e){dn=true;la=an(e);if(sw.setPointerCapture)sw.setPointerCapture(e.pointerId);e.preventDefault()});sw.addEventListener('pointermove',function(e){if(!dn)return;var a=an(e),d=a-la;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;la=a;put(v+d*PR/MX)});['pointerup','pointercancel'].forEach(function(k){sw.addEventListener(k,function(){dn=false})});
var B=document.querySelectorAll('[data-pt]');function part(i){B.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)});D.forEach(function(x){b.classList.remove('on-'+x[0])});b.classList.add('on-'+D[i][0]);document.querySelector('[data-pd]').textContent=D[i][1]}
B.forEach(function(x,i){x.addEventListener('click',function(){part(i)})});part(0);put(.38);
if(!still){var t0=0,go=true;['pointerdown','keydown'].forEach(function(k){b.addEventListener(k,function(){go=false},true)});requestAnimationFrame(function f(t){if(!go)return;if(!t0)t0=t;var e=(t-t0)/2600;if(e>=1)return;put(.38+Math.sin(e*6.2832)*.62*(1-e*.2));requestAnimationFrame(f)})}})();