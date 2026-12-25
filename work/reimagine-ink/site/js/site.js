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
(function(){var R=document.querySelector('[data-dots]');if(!R)return;var cv=R.querySelector('canvas'),x=cv.getContext('2d'),hc=document.createElement('canvas'),hx=hc.getContext('2d'),r=R.querySelector('input'),N=R.querySelector('[data-n]'),T=R.querySelector('.dt__t'),D=[{"id":"patch","l":"Thin patch","t":"The hair stays. The dots go in between, so less scalp shows through.","e":"The same hair, with the gaps filled in."},{"id":"line","l":"Hairline","t":"The hair stops where it stops. The dots bring the line back down.","e":"Softer at the very front, so it doesn’t look drawn on."},{"id":"scar","l":"Scar","t":"A line where nothing grows, left by a hair transplant.","e":"Now it reads like the stubble around it."}],C=[["Fair","#f0d6c1","#4a2f22"],["Light","#e2bb98","#3a241a"],["Medium","#c79468","#2a1811"],["Brown","#9a6540","#1d100a"],["Deep","#6b4029","#120906"]],m=0,c=1,W=0,H=0,dp=1,P=[],raf=0,cur=14;
function rnd(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function sm(a,b,v){v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)}
/* a head from straight above: middle 0,0, forehead at the bottom, 330 wide each way and 400 long */
function low(u){var k=u/330;return 262-215*Math.pow(Math.abs(k),2.600)}
function high(u){var k=Math.abs(u)/330;return 196-262*Math.exp(-Math.pow((k-.6)/.25,2))-120*Math.pow(k,3)}
function scar(u){return -246+92*Math.pow(u/330,2)}
function inn(u,v,g){var q=Math.hypot(u/(330-g),v/(400-g));return q<1}
function hairs(u,v,id){if(id==='patch'){var e=Math.hypot(u/210,(v+112)/196);return (.07+.93*sm(.46,1.120,e))*sm(12,-34,v-low(u))}if(id==='line')return sm(10,-44,v-high(u));return Math.abs(u)<236?sm(9,14,Math.abs(v-scar(u)))*sm(12,-34,v-low(u)):sm(12,-34,v-low(u))}
function need(u,v,id){if(id==='patch')return (1-.93*sm(.5,1.220,Math.hypot(u/210,(v+112)/196)))*sm(6,-30,v-low(u));if(id==='line')return sm(8,-40,v-low(u))*(1-.9*sm(-6,-70,v-high(u)));return Math.abs(u)<240?sm(20,11,Math.abs(v-scar(u))):0}
function make(){var b=cv.getBoundingClientRect();if(!b.width)return;dp=Math.min(2,window.devicePixelRatio||1);W=cv.width=hc.width=Math.round(b.width*dp);H=cv.height=hc.height=Math.round(b.height*dp);var id=D[m].id,k=Math.min(W/800,H/900),X=W/2,Y=H/2-6*k,q=rnd(77+m),sml=k/dp<.62,z=sml?1.350:1,st=(sml?11.500:8.800),i,u,v,a,o;hx.setTransform(1,0,0,1,0,0);hx.clearRect(0,0,W,H);hx.setTransform(k,0,0,k,X,Y);hx.lineJoin=hx.lineCap='round';var G=C[c][1],I=C[c][2];
hx.strokeStyle='#2a1b15';hx.lineWidth=5;hx.fillStyle=G;[-1,1].forEach(function(s){hx.beginPath();hx.ellipse(s*336,6,30,64,s*.12,0,6.283);hx.fill();hx.stroke();hx.beginPath();hx.ellipse(s*344,6,14,38,s*.12,0,6.283);hx.lineWidth=3;hx.stroke();hx.lineWidth=5});hx.beginPath();hx.moveTo(-34,390);hx.quadraticCurveTo(-22,434,0,434);hx.quadraticCurveTo(22,434,34,390);hx.fill();hx.stroke();
hx.beginPath();hx.ellipse(0,0,330,400,0,0,6.283);hx.fill();var g=hx.createRadialGradient(-90,-120,40,0,0,420);g.addColorStop(0,'rgba(255,255,255,.26)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(50,15,0,.2)');hx.fillStyle=g;hx.fill();
if(id==='scar'){hx.strokeStyle='rgba(255,244,236,.5)';hx.lineWidth=13;hx.beginPath();for(i=-228;i<=228;i+=8)hx[i===-228?'moveTo':'lineTo'](i,scar(i));hx.stroke()}
hx.strokeStyle=I;for(v=-400;v<400;v+=st)for(u=-332;u<332;u+=st){a=u+(q()-.5)*st*1.200;o=v+(q()-.5)*st*1.200;if(!inn(a,o,8)||q()>hairs(a,o,id))continue;var dx=a-26,dy=o+138,L=Math.hypot(dx,dy)||1,t=.75-.45*Math.min(1,L/300)+(q()-.5)*.3,l=(12+q()*15)*z*(id==='scar'?.8:1),ux=dx/L,uy=dy/L,vx=ux*Math.cos(t)-uy*Math.sin(t),vy=ux*Math.sin(t)+uy*Math.cos(t),ex=a+vx*l,ey=o+vy*l;if(!inn(ex,ey,2))continue;hx.globalAlpha=.6+q()*.4;hx.lineWidth=(1.1+q()*1.1)*z;hx.beginPath();hx.moveTo(a,o);hx.lineTo(ex,ey);hx.stroke()}hx.globalAlpha=1;
hx.strokeStyle='#2a1b15';hx.lineWidth=5;hx.beginPath();hx.ellipse(0,0,330,400,0,0,6.283);hx.stroke();
if(id==='line'){hx.strokeStyle='#94472d';hx.lineWidth=4;hx.setLineDash([11,12]);hx.beginPath();for(i=-300;i<=300;i+=8)hx[i===-300?'moveTo':'lineTo'](i,low(i)+13);hx.stroke();hx.setLineDash([])}
P=[];q=rnd(911+m);var s2=(id==='scar'?4.600:6.600)*(sml?1.250:1);for(v=-396;v<396;v+=s2)for(u=-328;u<328;u+=s2){a=u+(q()-.5)*s2;o=v+(q()-.5)*s2;if(inn(a,o,7)&&q()<need(a,o,id))P.push([X+a*k,Y+o*k,(1.250+q()*.7)*k*z,q()])}P.sort(function(a,b){return a[3]-b[3]});draw(cur)}
function draw(p){cur=p;x.clearRect(0,0,W,H);x.drawImage(hc,0,0);var n=Math.round(P.length*p/100);x.fillStyle=C[c][2];x.globalAlpha=.82;x.beginPath();for(var i=0;i<n;i++){var q=P[i];x.moveTo(q[0]+q[2],q[1]);x.arc(q[0],q[1],q[2],0,6.283)}x.fill();x.globalAlpha=1;N.innerHTML=n.toLocaleString('en-US')+'<br>'+(n===1?'dot':'dots')+' placed';T.textContent=p>82?D[m].e:D[m].t}
r.addEventListener('input',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){draw(+r.value)})});
R.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){m=+b.dataset.m;R.querySelectorAll('[data-m]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});r.value=cur=14;make()})});
R.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){c=+b.dataset.c;R.querySelectorAll('[data-c]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});make()})});
var lw=0,lh=0;function fit(){var b=cv.getBoundingClientRect();if(Math.abs(b.width-lw)>2||Math.abs(b.height-lh)>40){lw=b.width;lh=b.height;make()}}fit();window.addEventListener('resize',fit);window.addEventListener('load',fit)})();