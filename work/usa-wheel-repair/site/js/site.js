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
(function(){var cv=document.querySelector('[data-cv]');if(cv){var S=800,dpr=Math.min(2,window.devicePixelRatio||1),px=Math.round(Math.min(1500,Math.max(700,cv.getBoundingClientRect().width*dpr)));cv.width=cv.height=px;var c=cv.getContext('2d'),C=[["silver","#c3c9ce",0.8],["gunmetal","#5a6168",0.7],["gloss black","#1d1f22",0.95],["matte black","#2b2c2d",0.05],["bronze","#9a6b3a",0.6],["red","#c4201d",0.6]],say={"start":"Somebody parked too close. Turn the wheel past the pad.","half":"Coming off. Keep turning.","done":"Clean all the way round. Now pick a color.","coat":"Coated in #. Or have it matched to the factory color."},sy=document.querySelector('[data-sy]'),ww=document.querySelector('[data-ww]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var N=180,TAU=6.283185,dm=[],i,PAD=2.46,a=2.3,w=0,left=0,tot=0,cur=0,nxt=-1,sw=0,auto=0,spin=0,sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}
for(i=0;i<N;i++){var t=i/N*TAU,v=Math.max(0,Math.sin(t*1+.6)*.5+Math.sin(t*3+2)*.6+Math.sin(t*7+1)*.35-.25);v=Math.min(1,v*1.5);dm.push(v);tot+=v}left=tot;var mk=[];for(i=0;i<620;i++){mk.push([rnd()*TAU,273+Math.pow(rnd(),.6)*25,.012+rnd()*.05,(rnd()-.5)*6,rnd(),rnd()])}
function rgb(h){return[1,3,5].map(function(k){return parseInt(h.substr(k,2),16)})}
function tone(col,l,sh){/* l 0..1 how much light the face catches */var b=.2+.95*l,g=sh*Math.pow(Math.max(0,l-.45)/.55,2.4);return 'rgb('+col.map(function(v){return Math.round(Math.min(255,(v*b)*(1-g)+255*g))}).join(',')+')'}
var LA=-2.2;function lit(ang){return .5+.5*Math.cos(ang-LA)}
function P(r,t){return[Math.cos(t)*r,Math.sin(t)*r]}
function poly(p,f){c.beginPath();p.forEach(function(q,k){c[k?'lineTo':'moveTo'](q[0],q[1])});c.closePath();c.fillStyle=f;c.fill()}
function face(col,sh){var k,t,g;
/* barrel */g=c.createRadialGradient(0,0,60,0,0,272);g.addColorStop(0,'#0d0c0b');g.addColorStop(.72,'#1b1a19');g.addColorStop(.93,'#4a4846');g.addColorStop(1,'#141312');c.fillStyle=g;c.beginPath();c.arc(0,0,273,0,TAU);c.fill();
c.save();c.globalAlpha=.8;for(k=0;k<3;k++){c.beginPath();c.arc(0,0,262-k*13,LA+.7,LA+3.6);c.strokeStyle='rgba(255,255,255,'+(.2-k*.06)+')';c.lineWidth=5;c.stroke()}c.restore();
/* spokes, five pairs, each with a flat top and two sloped sides */
for(k=0;k<10;k++){t=a+Math.floor(k/2)*TAU/5+(k%2?.215:-.215);var ir=62,or=279,cs=Math.cos(t),sn=Math.sin(t);function q(r,o){return[cs*r-sn*o,sn*r+cs*o]}var bend=(k%2?-1:1);
var o1=[ir,bend*7],o2=[or,0];function off(f){return bend*7*(1-f)}var wi=17,wo=25,ti=9,to=15;
poly([q(ir,off(0)-wi-7),q(or,-wo-9),q(or,wo+9),q(ir,off(0)+wi+7)],'rgba(0,0,0,.45)');
poly([q(ir,off(0)-wi),q(or,-wo),q(or,-to),q(ir,off(0)-ti)],tone(col,lit(t-1.57)*.8,sh));poly([q(ir,off(0)+wi),q(or,wo),q(or,to),q(ir,off(0)+ti)],tone(col,lit(t+1.57)*.8,sh));
var gm=c.createLinearGradient(cs*ir,sn*ir,cs*or,sn*or),L=.55+.3*Math.cos((t-LA)*2);gm.addColorStop(0,tone(col,L*.8,sh));gm.addColorStop(.55,tone(col,Math.min(1,L+.12),sh));gm.addColorStop(1,tone(col,L*.86,sh));poly([q(ir,off(0)-ti),q(or,-to),q(or,to),q(ir,off(0)+ti)],gm)}
/* hub */g=c.createRadialGradient(-34,-46,8,0,0,104);g.addColorStop(0,tone(col,.98,sh));g.addColorStop(.6,tone(col,.6,sh));g.addColorStop(1,tone(col,.3,sh));c.fillStyle=g;c.beginPath();for(k=0;k<60;k++){t=a+k/60*TAU;var rr=84+12*Math.cos((t-a)*5);c[k?'lineTo':'moveTo'](Math.cos(t)*rr,Math.sin(t)*rr)}c.closePath();c.fill();
for(k=0;k<5;k++){t=a+k*TAU/5+TAU/10;var p=P(60,t);c.fillStyle='#0c0b0a';c.beginPath();c.arc(p[0],p[1],13,0,TAU);c.fill();c.fillStyle='#9aa0a4';c.beginPath();for(i=0;i<6;i++){var h=P(8.5,t+i*TAU/6);c[i?'lineTo':'moveTo'](p[0]+h[0],p[1]+h[1])}c.closePath();c.fill();c.fillStyle='#d9dde0';c.beginPath();c.arc(p[0]-1,p[1]-1.500,4.500,0,TAU);c.fill()}
c.fillStyle='#15130f';c.beginPath();c.arc(0,0,33,0,TAU);c.fill();g=c.createLinearGradient(-24,-28,24,28);g.addColorStop(0,'#5c5752');g.addColorStop(1,'#1d1a17');c.fillStyle=g;c.beginPath();c.arc(0,0,28,0,TAU);c.fill();c.strokeStyle='#ff7f24';c.lineWidth=4;c.beginPath();c.arc(0,0,17,a,a+4.7);c.stroke();
/* lip */if(c.createConicGradient){g=c.createConicGradient(LA,0,0);[[0,1],[.1,.72],[.25,.45],[.42,.3],[.52,.62],[.6,.34],[.78,.5],[.92,.8],[1,1]].forEach(function(s){g.addColorStop(s[0],tone(col,s[1],sh))})}else g=tone(col,.6,sh);c.strokeStyle=g;c.lineWidth=27;c.beginPath();c.arc(0,0,286,0,TAU);c.stroke();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.beginPath();c.arc(0,0,273,0,TAU);c.stroke();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.arc(0,0,297,LA-1.3,LA+1.3);c.stroke()}
function tire(){var g=c.createRadialGradient(0,0,296,0,0,384);g.addColorStop(0,'#080807');g.addColorStop(.12,'#262321');g.addColorStop(.5,'#322f2c');g.addColorStop(.86,'#1c1a18');g.addColorStop(1,'#0d0c0b');c.fillStyle=g;c.beginPath();c.arc(0,0,384,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.09)';c.lineWidth=3;[318,362].forEach(function(r){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()});c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=2.500;for(var k=0;k<4;k++)for(var j=0;j<13;j++){var t=a+k*TAU/4+j*.04,p=P(j%3?330:326,t),q=P(j%4?350:354,t+(j%2?.012:0));c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
c.strokeStyle='#0a0908';c.lineWidth=5;for(k=0;k<64;k++){t=a+k*TAU/64;p=P(374,t);q=P(386,t+.02);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=5;c.beginPath();c.arc(0,0,372,LA-.7,LA+.9);c.stroke()}
function rash(){mk.forEach(function(m){var n=Math.floor(m[0]/TAU*N)%N,v=dm[n];if(v<m[4]*.8+.04)return;var t=a+m[0];c.strokeStyle=m[5]>.62?'rgba(250,248,245,.9)':m[5]>.3?'rgba(70,62,56,.9)':'rgba(140,128,118,.95)';c.lineWidth=1.2+m[4]*3.4;c.beginPath();var p=P(m[1],t),q=P(Math.min(299,m[1]+m[3]),t+m[2]);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();if(m[5]>.86){c.fillStyle='#0c0b0a';var e=P(299,t);c.beginPath();c.arc(e[0],e[1],3+v*4,0,TAU);c.fill()}})}
function pad(){var p=P(286,PAD),on=Math.abs(w)>.12&&left>.5;c.save();c.translate(p[0],p[1]);
if(on&&!still)for(var k=0;k<16;k++){var s=Math.random(),t=PAD+(w>0?1.57:-1.57)+(Math.random()-.5)*.7,r=20+s*92;c.strokeStyle='rgba(255,'+Math.round(230-90*s)+',120,'+(1-s*.8)+')';c.lineWidth=2.4;c.beginPath();c.moveTo(Math.cos(t)*r,Math.sin(t)*r);c.lineTo(Math.cos(t)*(r+12),Math.sin(t)*(r+12)+s*4);c.stroke()}
c.rotate(PAD);c.fillStyle='#17130f';c.fillRect(34,-13,120,26);c.fillStyle='#f4efe9';c.fillRect(66,-26,150,52);c.fillStyle='#d9d0c6';c.fillRect(66,10,150,16);c.fillStyle='#17130f';c.fillRect(92,-26,12,52);c.rotate(spin);c.fillStyle='#17130f';c.beginPath();c.arc(0,0,39,0,TAU);c.fill();for(k=0;k<18;k++){c.rotate(TAU/18);c.fillStyle=k%2?'#c8321c':'#e4573d';c.beginPath();c.moveTo(6,0);c.lineTo(36,-7);c.lineTo(36,6);c.closePath();c.fill()}c.fillStyle='#f4efe9';c.beginPath();c.arc(0,0,9,0,TAU);c.fill();c.restore()}
function draw(){c.setTransform(px/S,0,0,px/S,px/2,px/2);c.clearRect(-400,-400,800,800);c.scale(.985,.985);
c.fillStyle='rgba(23,19,15,.16)';c.beginPath();c.arc(14,18,384,0,TAU);c.fill();tire();var A=C[cur];face(rgb(A[1]),A[2]);if(nxt>=0){c.save();c.beginPath();c.moveTo(0,0);c.arc(0,0,301,PAD,PAD+sw,false);c.closePath();c.clip();face(rgb(C[nxt][1]),C[nxt][2]);c.restore()}
rash();c.strokeStyle='#0a0908';c.lineWidth=4;c.beginPath();c.arc(0,0,301,0,TAU);c.stroke();if(nxt<0&&(left>.5||auto))pad()}
function clean(from,to){/* everything that passed under the pad between two angles */var lo=Math.min(from,to),hi=Math.max(from,to),st=TAU/N;for(var x=lo;x<=hi+st;x+=st){var n=Math.floor((((PAD-x)%TAU)+TAU)%TAU/TAU*N)%N;for(var k=-1;k<2;k++){var j=(n+k+N)%N;left-=dm[j]*.55;dm[j]*=.45;if(dm[j]<.05){left-=dm[j];dm[j]=0}}}left=dm.reduce(function(p,q){return p+q},0)}
var st0='';function tell(){var t=nxt>=0||cur?say.coat.replace('#',C[nxt>=0?nxt:cur][0]):left<.5?say.done:left<tot*.6?say.half:say.start;if(t!==st0){st0=t;sy.textContent=t}}
var raf=0,last=0,drag=null,vis=true;function wake(){if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function tick(ts){raf=0;var dt=Math.min(.04,last?(ts-last)/1000:.016);last=ts;spin+=dt*16;if(auto>0){auto-=dt;w+=(3.4-w)*Math.min(1,dt*3)}else if(!drag)w*=Math.pow(.32,dt);if(!drag){var b=a;a+=w*dt;if(Math.abs(w)>.02)clean(b,a)}if(nxt>=0){sw+=dt*4.6;if(sw>=TAU){cur=nxt;nxt=-1;sw=0}}tell();draw();if(drag||auto>0||nxt>=0||Math.abs(w)>.03)raf=requestAnimationFrame(tick);else{w=0;draw()}}
function an(e){var r=ww.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)}
ww.addEventListener('pointerdown',function(e){drag={t:an(e),at:e.timeStamp};auto=0;w=0;try{ww.setPointerCapture(e.pointerId)}catch(z){}wake()});ww.addEventListener('pointermove',function(e){if(!drag)return;var t=an(e),q=t-drag.t;if(q>3.1416)q-=TAU;if(q<-3.1416)q+=TAU;var b=a;a+=q;clean(b,a);var ms=Math.max(8,e.timeStamp-drag.at);w=w*.6+Math.max(-9,Math.min(9,q/ms*1000))*.4;drag.t=t;drag.at=e.timeStamp});
['pointerup','pointercancel'].forEach(function(n){ww.addEventListener(n,function(){drag=null;wake()})});
document.querySelector('[data-go]').addEventListener('click',function(){if(still){dm=dm.map(function(){return 0});left=0;tell();draw();return}if(left<.5){sd=7;dm.forEach(function(v,i){var t=i/N*TAU;dm[i]=Math.min(1,Math.max(0,Math.sin(t+.6)*.5+Math.sin(t*3+2)*.6+Math.sin(t*7+1)*.35-.25)*1.5)});left=tot;cur=0;nxt=-1;B.forEach(function(x,k){x.setAttribute('aria-pressed',!k)})}auto=3.6;wake()});
var B=document.querySelectorAll('[data-c]');B.forEach(function(b,k){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});dm=dm.map(function(){return 0});left=0;if(still){cur=k;tell();draw();return}if(nxt>=0)cur=nxt;if(k===cur){tell();draw();return}nxt=k;sw=0;auto=1.200;wake()})});tell();draw()}
var bn=document.querySelector('[data-bn]');if(bn){var am=1,to=1,ph=0,q$=function(s){return bn.querySelector(s)},R0=128,CX=380,GY=350,seen=true,rf=0,lt=0,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
function rad(t,R,b){t=((t%6.2832)+6.2832)%6.2832;if(t>3.1416)t-=6.2832;return R-b*Math.exp(-t*t*5)}
function ring(R,b,cy){var s='';for(var i=0;i<=72;i++){var t=i/72*6.2832,r=rad(t-ph,R,b);s+=(i?'L':'M')+(CX+Math.cos(t)*r).toFixed(1)+' '+(cy+Math.sin(t)*r).toFixed(1)}return s+'Z'}
function pic(){var low=function(p){return rad(1.5708-p,R0+26,26*am)};var cy=GY-low(ph);q$('[data-rt]').setAttribute('d',ring(R0+26,26*am,cy));q$('[data-rm]').setAttribute('d',ring(R0,28*am,cy));q$('[data-ri]').setAttribute('d',ring(R0-16,26*am,cy));var s='';for(var i=0;i<5;i++){var t=ph+i*1.2566+.63;s+='<path d="M'+(CX+Math.cos(t-.24)*24).toFixed(1)+' '+(cy+Math.sin(t-.24)*24).toFixed(1)+'L'+(CX+Math.cos(t-.1)*(R0-10)).toFixed(1)+' '+(cy+Math.sin(t-.1)*(R0-10)).toFixed(1)+'L'+(CX+Math.cos(t+.1)*(R0-10)).toFixed(1)+' '+(cy+Math.sin(t+.1)*(R0-10)).toFixed(1)+'L'+(CX+Math.cos(t+.24)*24).toFixed(1)+' '+(cy+Math.sin(t+.24)*24).toFixed(1)+'Z" fill="#d9dde0"/>'}q$('[data-sp]').innerHTML=s+'<circle cx="'+CX+'" cy="'+cy.toFixed(1)+'" r="26" fill="#d9dde0"/><circle cx="'+CX+'" cy="'+cy.toFixed(1)+'" r="9" fill="#33393d"/>';
var p='';for(var x=0;x<=CX;x+=4){var back=(CX-x)/25;p+=(x?'L':'M')+x+' '+(GY-(R0+26)+((R0+26)-low(ph-back))*1.5-0).toFixed(1)}q$('[data-tr]').setAttribute('d',p)}
function loop(ts){rf=0;var dt=Math.min(.04,lt?(ts-lt)/1000:.016);lt=ts;ph+=dt*2.6;am+=(to-am)*Math.min(1,dt*4);pic();if(seen)rf=requestAnimationFrame(loop)}
bn.querySelectorAll('[data-b]').forEach(function(b){b.addEventListener('click',function(){to=+b.dataset.b;bn.querySelectorAll('[data-b]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(red){am=to;pic()}})});ph=1.1;pic();if(!red&&'IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen&&!rf){lt=0;rf=requestAnimationFrame(loop)}}).observe(bn)}
})();