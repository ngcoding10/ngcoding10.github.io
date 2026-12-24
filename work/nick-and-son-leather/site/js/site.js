window.HOURS = [[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]]];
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
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();(function(){document.querySelectorAll('[data-fur]').forEach(function(g){var o=JSON.parse(g.dataset.fur),P=o.p,h=2166136261;(o.s+'').split('').forEach(function(c){h=Math.imul(h^c.charCodeAt(0),16777619)});function r(){h+=0x6D2B79F5;var t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
var S=[],T=0;for(var i=1;i<P.length;i++){var l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push(l);T+=l}function at(q){var d=q*T,i=0;while(i<S.length-1&&d>S[i])d-=S[i++];var t=d/S[i],a=P[i],b=P[i+1];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/S[i],(b[1]-a[1])/S[i]]}
function f(x){return x.toFixed(1)}function lay(c,m,sw,op,lit){var s='';for(var i=0;i<m;i++){var q=at(r()),k=r()*2-1,nx=-q[3],ny=q[2],X=q[0]+nx*k*o.w,Y=q[1]+ny*k*o.w,u=k*1.1+(r()-.5)*.55,v=(r()-.5)*.55,dx=nx*u+q[2]*v,dy=ny*u+q[3]*v+o.d,m2=Math.hypot(dx,dy)||1,L=o.l*(.5+.6*r());dx=dx/m2*L;dy=dy/m2*L;var g1=(nx*k*-.55+ny*k*-.83);if(lit>0&&g1<-.12+(r()-.5)*.7)continue;if(lit<0&&g1>.12+(r()-.5)*.7)continue;s+='M'+f(X)+' '+f(Y)+'q'+f(dx*.62)+' '+f(dy*.36)+' '+f(dx)+' '+f(dy)}
var e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',s);e.setAttribute('fill','none');e.setAttribute('stroke',c);e.setAttribute('stroke-width',sw);e.setAttribute('stroke-linecap','round');e.setAttribute('opacity',op);g.appendChild(e)}
var k=o.l/40;lay(o.c[0],o.n*.7,1.2+1.6*k,.85,0);lay(o.c[1],o.n*1.1,1+1.3*k,1,0);lay(o.c[0],o.n*.7,.7+.8*k,.8,-1);lay(o.c[2],o.n*.9,.6+.8*k,.85,1);lay(o.c[2],o.n*.2,.6+.6*k,.5,0)})})();
(function(){var S=document.querySelector('[data-co]');if(!S)return;var C=[{"f":50,"bg":"#6b3517"},{"f":34,"bg":"#3f4a4c"},{"f":18,"bg":"#1d3350"},{"f":0,"bg":"#122240"}],t=28,cur=2,q=function(x){return document.querySelector(x)},H=q('.hero'),L=document.querySelectorAll('[data-coat]'),I=document.querySelectorAll('[data-info]');
function set(v,s){t=Math.max(0,Math.min(65,Math.round(v)));var y=300-(t-0)/65*262;q('[data-co-m]').setAttribute('d','M45 340V'+y.toFixed(1));q('[data-co-h]').style.transform='translateY('+y.toFixed(1)+'px)';q('[data-co-n]').textContent=t;S.setAttribute('aria-valuenow',t);S.setAttribute('aria-valuetext',t+' degrees');var i=C.length-1;for(var k=0;k<C.length;k++)if(t>=C[k].f){i=k;break}if(i!==cur){cur=i;L.forEach(function(e,k){e.classList.toggle('on',k===i)});I.forEach(function(e,k){e.hidden=k!==i});H.style.setProperty('--sky',C[i].bg);H.classList.toggle('cold',i===C.length-1)}}
function at(e){var r=S.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*390;set((300-y)/262*65+0)}var on=false;S.addEventListener('pointerdown',function(e){on=true;try{S.setPointerCapture(e.pointerId)}catch(x){}at(e)});S.addEventListener('pointermove',function(e){if(on)at(e)});['pointerup','pointercancel'].forEach(function(n){S.addEventListener(n,function(){on=false})});
S.addEventListener('keydown',function(e){var k={ArrowUp:2,ArrowRight:2,ArrowDown:-2,ArrowLeft:-2,PageUp:15,PageDown:-15}[e.key];if(k){e.preventDefault();set(t+k)}});
document.querySelectorAll('[data-deg]').forEach(function(b){b.addEventListener('click',function(){var a=t,z=+b.dataset.deg,n=0;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return set(z);(function f(){n++;set(a+(z-a)*(1-Math.pow(1-n/18,3)));if(n<18)requestAnimationFrame(f)})()})})})();