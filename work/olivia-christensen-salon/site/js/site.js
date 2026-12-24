window.HOURS = [null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","18:00"]],[["10:00","18:00"]]];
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
(function(){var box=document.querySelector('.pt');if(!box)return;var c=box.querySelector('canvas'),x=c.getContext('2d'),r=document.querySelector('[data-part]'),say=document.querySelector('[data-say]'),S=JSON.parse(say.dataset.say),B=document.querySelectorAll('[data-t]'),top_='#5a3622',ext='#86522d',o=+r.value/100,W=0,H=0,D=1,seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}function hx(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}function mx(a,b,t){a=hx(a);b=hx(b);return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})+')'}
function tn(h){return [mx(h,'#0b0504',.72),mx(h,'#140906',.46),mx(h,'#000000',.08),mx(h,'#ffe6c2',.26),mx(h,'#fff6e6',.55)]}
var cover=[],under=[];(function(){for(var i=0;i<1150;i++){var u=rnd()*2-1,lk=Math.sin(u*17)*.5+.5;cover.push({u:u,c:i<240?0:i<560?1:lk>.55+rnd()*.35?3:rnd()<.1?4:2,w:i<240?7:i<560?3.4:.8+rnd()*1.5,p:rnd()*6.28,a:rnd()})}for(i=0;i<760;i++){var v=rnd();under.push({u:v*2-1,c:i<170?0:i<380?1:rnd()<.42?3:rnd()<.12?4:2,w:i<170?6:i<380?2.8:.8+rnd()*1.3,p:rnd()*6.28,a:rnd()})}})();
function size(){D=Math.min(2,window.devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;c.width=W*D;c.height=H*D}
function line(p){x.beginPath();x.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length-1;i++){var m=[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];x.quadraticCurveTo(p[i][0],p[i][1],m[0],m[1])}x.lineTo(p[p.length-1][0],p[p.length-1][1]);x.stroke()}
function draw(){if(W<60||H<60)return;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.lineCap='round';var cx=W*.5,yb=H*(W>520?.4:.42),t=tn(top_),e=tn(ext),i,j,s,p,k=Math.min(1.25,Math.max(.8,W/560));
x.fillStyle=t[0];x.fillRect(0,0,W,H);
var arc=function(u){return yb+u*u*26*k};
under.forEach(function(s){x.strokeStyle=t[s.c>3?3:s.c];x.lineWidth=s.w*k*.8;p=[];for(j=0;j<=5;j++){var y=-12+(arc(s.u)+12)*j/5;p.push([cx+s.u*W*.44+Math.sin(j+s.p)*1.2+(j<5?0:0),y])}x.globalAlpha=.9;line(p)});
var n=Math.round(W*.88/(15*k));under.forEach(function(s){x.strokeStyle=e[s.c];x.lineWidth=s.w*k;var g=Math.round((s.u*.5+.5)*n)/n*2-1,x0=cx+g*W*.44,x1=cx+s.u*W*.46;p=[];for(j=0;j<=10;j++){var q=j/10,m=Math.min(1,q*3.2);m=m*m*(3-2*m);p.push([x0+(s.a-.5)*4*k*(1-m)+(x1-x0)*m+Math.sin(q*7+s.u*5)*5*q,arc(g)+(H+20-arc(g))*q])}line(p)});x.globalAlpha=1;
for(i=0;i<=n;i++){var g=i/n*2-1,bx=cx+g*W*.44,by=arc(g),w=9.4*k,h=15*k,gr=x.createLinearGradient(bx-w/2,0,bx+w/2,0);gr.addColorStop(0,'#5e2f14');gr.addColorStop(.3,'#ffe3c4');gr.addColorStop(.55,'#c77d49');gr.addColorStop(1,'#5e2f14');x.fillStyle='rgba(0,0,0,.5)';x.fillRect(bx-w/2+1.5,by-h/2+3,w+1,h);x.fillStyle=gr;x.beginPath();x.roundRect?x.roundRect(bx-w/2,by-h/2,w,h,2.4*k):x.rect(bx-w/2,by-h/2,w,h);x.fill();x.strokeStyle='#5e2f14';x.lineWidth=.8;x.stroke();x.beginPath();x.moveTo(bx-w/2+1,by);x.lineTo(bx+w/2-1,by);x.strokeStyle='rgba(60,25,8,.55)';x.stroke()}
var half=W*.52,om=o*W*.35;function open(y){var z=(y-yb)/(y<yb?H*.27:H*.42);return om*Math.exp(-z*z*1.5)}
if(o>.01)for(var sd=-1;sd<=1;sd+=2){for(k2=0;k2<8;k2++){x.beginPath();for(y=-10;y<=H+10;y+=H/26){var q=cx+sd*(open(y)-k2*2.6);y<0?x.moveTo(q,y):x.lineTo(q,y)}x.strokeStyle='rgba(10,4,2,.13)';x.lineWidth=16;x.stroke()}}
cover.forEach(function(s){var a=Math.abs(s.u),sg=s.u<0?-1:1;x.strokeStyle=t[s.c];x.lineWidth=s.w*k;p=[];for(j=0;j<=20;j++){var y=-12+(H+30)*j/20,op=open(y),d=op+a*(half-op*.86);p.push([cx+sg*d+Math.sin(y/H*5+s.p*.25+a*3)*4*(.3+a),y])}line(p)});
x.globalAlpha=.5;cover.forEach(function(s,i){if(i%4)return;var a=Math.abs(s.u),sg=s.u<0?-1:1;x.strokeStyle=t[4];x.lineWidth=1.1*k;[.16,.74].forEach(function(b,m){p=[];for(j=0;j<=4;j++){var y=H*(b+.03*Math.sin(a*9)+(s.a-.5)*.06+j*.018),op=open(y),d=op+a*(half-op*.86);p.push([cx+sg*d+Math.sin(y/H*5+s.p*.25+a*3)*4*(.3+a),y])}line(p)})});x.globalAlpha=1}
var y,k2,q;function up(){say.textContent=S[o>.35?1:0];draw()}r.addEventListener('input',function(){o=+r.value/100;up()});B.forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.t.split(',');top_=v[0];ext=v[1];B.forEach(function(z){z.setAttribute('aria-pressed',z===b)});draw()})});
var dn=null;box.addEventListener('pointerdown',function(ev){dn=[ev.clientX,o];try{box.setPointerCapture(ev.pointerId)}catch(z){}});box.addEventListener('pointermove',function(ev){if(!dn)return;var b=box.getBoundingClientRect(),s=dn[0]<b.left+b.width/2?-1:1;o=Math.max(0,Math.min(1,dn[1]+s*(ev.clientX-dn[0])/(b.width*.35)));r.value=o*100;up()});['pointerup','pointercancel'].forEach(function(n){box.addEventListener(n,function(){dn=null})});
var lw=0;function fit(){if(box.clientWidth!==lw){lw=box.clientWidth;size();draw()}}window.addEventListener('resize',fit);fit()})();