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
window.ASK=function(body){document.querySelectorAll('[data-ask]').forEach(function(a){if(a.dataset.ask)a.href='mailto:'+a.dataset.ask+'?subject='+encodeURIComponent(a.dataset.subj)+'&body='+encodeURIComponent(body)})};
(function(){document.querySelectorAll('[data-ah]').forEach(function(r){var i=r.querySelector('[data-ahd]');function up(){if(!i.value)return;var p=i.value.split('-'),now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));now.setHours(0,0,0,0);r.querySelectorAll('[data-ahn]').forEach(function(b){var d=new Date(+p[0],p[1]-1,+p[2]);d.setDate(d.getDate()-b.dataset.ahn);var late=d<now;b.className=late?'late':'';b.textContent=late?'Call first':'by '+d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})})}
var t=new Date();t.setDate(t.getDate()+21);i.value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);i.addEventListener('input',up);i.addEventListener('change',up);up()})})();
(function(){var V=document.querySelector('[data-bv]');if(!V)return;var J=JSON.parse(document.querySelector('[data-bj]').textContent),st=V.querySelector('[data-st]'),R=document.querySelector('[data-bend]'),cur=0,t=1,raf=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,SC=[1,.7];if(still)V.classList.add('still');
function pts(B,t,k){var q=k<1?B.o:[0,0,1];k=q[2];var n=B.a.length,x=0,y=0,P=[[0,0]],sx=0,sy=0,i;for(i=0;i<n;i++){var a=B.a[i]*t;x+=Math.cos(a)*B.l*k;y+=Math.sin(a)*B.l*k;P.push([x,y]);sx+=x;sy+=y}var e=1-t,ox=450-sx/(n+1)+B.c[0]*k*t,oy=370+B.c[1]*k*t+e*e*(k<1?262:300)-sy/(n+1);ox+=q[0]*t;oy+=q[1]*t;return P.map(function(p){return [p[0]+ox,p[1]+oy]})}
function D(P,a,b){var s='M';for(var i=a;i<=b;i++)s+=(i>a?'L':'')+P[i][0].toFixed(1)+' '+P[i][1].toFixed(1);return s}
function draw(){var B=J.B[cur],E=[];V.querySelectorAll('[data-t]').forEach(function(g){var k=SC[+g.dataset.t],P=pts(B,t,k),n=P.length-1,d=D(P,0,n),w=k<1?.86:1;g.querySelectorAll('[data-p]').forEach(function(p){p.setAttribute('d',d)});g.querySelector('[data-e]').setAttribute('d',D(P,0,5)+D(P,n-5,n));g.querySelector('[data-m]').setAttribute('d',D(P,0,1)+D(P,n-1,n));g.querySelector('[data-heat]').setAttribute('opacity',(t<1?Math.min(.85,3.4*t*(1-t)+.12):0).toFixed(2));if(k===1)E=[P[0],P[n]]});
V.querySelectorAll('[data-k]').forEach(function(p,i){p.setAttribute('d',B.d);if(i)p.setAttribute('transform','translate('+B.o[0]+' '+B.o[1]+') scale('+B.o[2]+')')});
V.querySelector('[data-w]').setAttribute('d','M'+E[0][0]+' '+E[0][1]+'C'+(E[0][0]-10)+' '+(E[0][1]+60)+' 392 640 392 712M'+E[1][0]+' '+E[1][1]+'C'+(E[1][0]+10)+' '+(E[1][1]+60)+' 508 640 508 712');
st.setAttribute('class',t>=1?'on':'');R.value=Math.round(t*100)}
function set(v){t=v>.985?1:v;draw()}
function go(a,b,ms){cancelAnimationFrame(raf);if(still){set(b);return}var t0=0;raf=requestAnimationFrame(function f(n){t0=t0||n;var k=Math.min(1,(n-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;set(a+(b-a)*e);if(k<1)raf=requestAnimationFrame(f)})}
R.addEventListener('input',function(){cancelAnimationFrame(raf);set(R.value/100)});
var S=document.querySelectorAll('[data-b]');S.forEach(function(b,i){b.addEventListener('click',function(){S.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cur=i;go(0,1,2300)})});
function color(i){V.style.setProperty('--g',J.G[i]);document.querySelectorAll('[data-g]').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.g===i)});document.querySelectorAll('[data-c]').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.c===i)});var n=document.querySelector('[data-rkn]');if(n)n.textContent=J.M[i]}
document.querySelectorAll('[data-g],.rk [data-c]').forEach(function(b){b.addEventListener('click',function(){color(+(b.dataset.g||b.dataset.c));if(t<1)go(t,1,900)})});
draw();if(!still)setTimeout(function(){go(0,1,2800)},500)})();