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

window.Q1S=(function(){
function rng(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return function(){h+=0x6D2B79F5;var t=h;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function hex(c){c=c.replace('#','');return[0,2,4].map(function(i){return parseInt(c.substr(i,2),16)})}
function mx(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function cr(a,b,c,d,t){var t2=t*t,t3=t2*t;return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3)}
function along(g,t){var n=g.length-1,x=Math.max(0,Math.min(.99999,t))*n,i=x|0,f=x-i,p=g[Math.max(0,i-1)],q=g[i],r=g[i+1],s=g[Math.min(n,i+2)];return[cr(p[0],q[0],r[0],s[0],f),cr(p[1],q[1],r[1],s[1],f)]}
function at(G,u,t){var n=G.length-1,x=Math.max(0,Math.min(.99999,u))*n,i=x|0,f=x-i,a=along(G[Math.max(0,i-1)],t),b=along(G[i],t),c=along(G[i+1],t),d=along(G[Math.min(n,i+2)],t);return[cr(a[0],b[0],c[0],d[0],f),cr(a[1],b[1],c[1],d[1],f)]}
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function ramp(D,t){return t<.5?mx(D[0],D[1],sm(.02,.5,t)):mx(D[1],D[2],sm(.5,.96,t))}
function hair(x,o){
 var r=rng(o.seed||'h'),G=o.guides,N=o.locks||120,per=o.per||18,seg=o.seg||22,L=o.len||[.86,1],dy=o.dye,B=dy.base.map(hex),H=dy.hi&&hex(dy.hi),LO=dy.lo&&hex(dy.lo),gl=dy.gloss==null?.8:dy.gloss,K=[],i,j,k;
 for(i=0;i<N;i++){var z=i/N;K.push({u:o.even?(i*0.61803399)%1:r(),z:z,ln:L[0]+(L[1]-L[0])*r(),ph:r()*6.28,am:(o.amp==null?6:o.amp)*(.5+r()),fr:(o.wave||2.4)*(.8+r()*.4),sp:(o.sp||.05)*(.6+r()*.9),h:r(),t:r(),g:.7+r()*.6,o:(r()-.5)*.05})}
 x.lineCap='round';x.lineJoin='round';
 K.forEach(function(c){
  var light=H&&c.h<(dy.hiP||0),low=LO&&!light&&c.t<(dy.loP||0),back=.52+.52*c.z;
  for(j=0;j<per;j++){var a=(j+r())/per*2-1,tone=back*(.74+r()*.5),ln=c.ln*(.93+r()*.09),px,py,w=(o.w||1.5)*(.6+r()*.7),t0=o.root?r()*o.root:0;
   for(k=0;k<=seg;k++){var q=k/seg,t=t0+(ln-t0)*q,tight=o.tip==null?.12:o.tip,sp=c.sp*a*(1-(1-tight)*Math.pow(q,2.6))*(.55+.45*sm(0,.25,q)),p=at(G,c.u+sp,t),n=at(G,c.u+sp,Math.min(1,t+.012)),dx=n[0]-p[0],dyy=n[1]-p[1],m=Math.sqrt(dx*dx+dyy*dyy)||1,wv=Math.sin(q*c.fr*6.28+c.ph+a*.5)*c.am*sm(.12,.6,q);
    var X=p[0]-dyy/m*wv,Y=p[1]+dx/m*wv;
    if(k&&q>=(o.from||0)&&q<=(o.to||1)){
     var col=ramp(B,t);if(light)col=mx(col,H,sm((dy.hiFrom||0),(dy.hiFrom||0)+.22,t)*(.75+.25*r()));if(low)col=mx(col,LO,sm(.05,.25,t)*.85);
     var s=tone,gb=0;(o.bands||[.22,.6]).forEach(function(b,ix){var e=(t-b-c.o)/(ix?.085:.07);gb+=Math.exp(-e*e)*(ix?.7:1)});
     s*=1+(.55*gb)*c.g*gl;col=[col[0]*s,col[1]*s,col[2]*s];var wh=Math.min(.62,gb*gl*.34*c.g*(.3+c.z*.7));col=mx(col,[255,244,226],wh*(r()*.5+.5));
     if(o.shade){var sh=o.shade(X,Y,t,c.u);col=[col[0]*sh,col[1]*sh,col[2]*sh]}
     x.strokeStyle='rgb('+(col[0]|0)+','+(col[1]|0)+','+(col[2]|0)+')';x.lineWidth=w*(1-.55*sm(.55,1,q));x.beginPath();x.moveTo(px,py);x.lineTo(X,Y);x.stroke()}
    px=X;py=Y}}
 })}
return{lift:function(h,t){var c=mx(hex(h),[255,246,230],t);return'#'+c.map(function(v){return(v|0).toString(16).padStart(2,'0')}).join('')},rng:rng,hex:hex,mx:mx,at:at,sm:sm,hair:hair}})();

(function(){var box=document.querySelector('.q1oc-f');if(!box)return;var c=box.querySelector('canvas'),x=c.getContext('2d'),T=[["Black","#1a1311","#2a1f1b","#33261f","#4a352a"],["Chestnut","#3a1c0c","#7a3d1a","#9a5524","#bf7a3c"],["Red","#4a1408","#96321a","#b8472a","#d06a3c"],["Honey","#573617","#a67636","#c4954f","#e3c07c"],["Blonde","#7c5b2c","#c9a463","#e2c68c","#f4deab"]],R=document.querySelector('[data-grow]'),B=document.querySelectorAll('[data-tone]'),on=1,g=1,W=0,SIL=new Path2D("M420 32l-25 3-26 7-20 8-11 6-25 16-13 11-10 10-13 16-10 20-10 28-5 25-4 15 1 4 7 9 4 9-5 9-8 12 3 4-2 2-1 3 2 8-9 20-1 6 3 5 11 5 5 5 2 19-5 8 0 2 3 4-2 4 0 2 3 5 6 6 2 4 0 7-1 21 2 10 3 4 5 3 12 5 12 3 22 2 13 5 5 3 5 6 1 4 0 8-6 27-6 19-12 6-8 6-13 19-8 18-6 25-1 21 3 23 7 31-1 2-19 14-6 6-4 7 0 4 1 3-16 15-6 9-2 7-1 5 1 5 2 7-6 16-1 6 1 8-5 13-1 5 0 6 2 5 3 5 11 9 1 7 2 5 3 5 5 5 0 11 1 6 2 4 8 7 18 9 13 18-1 14 2 16 4 14 7 11 3 18-4 20 0 14 3 10 5 9 2 12 356 0 3-8 1-5 0-12 1-9 0-6-3-11-1-13 4-14 1-9-2-8-4-10-1-10-4-10-1-9 0-8 3-15 1-12-1-5-3-8-2-8-4-12-1-7 0-10 2-10 0-9 2-12-5-18-5-13-1-11 2-15-1-8 3-18-1-10-5-12-1-6 1-12 3-12 0-12 4-17 0-8-3-5-8-8-4-12-2-10-2-6 3-9 0-4-2-4-5-5-7-3-11-2-13 0-25-19-6-7-44-64-32-44-5-10-3-11 0-16 2-8 4-10 5-7 6-6 19-15 17-17 13-19 10-21 7-24 3-26-1-20-4-21-8-23-12-21-18-22-18-16-13-8-13-7-24-9-23-5z");
var G=[[[288,90],[318,132],[384,196],[430,292],[430,410],[412,560],[392,700],[396,850],[374,985]],[[298,70],[350,110],[430,178],[470,284],[468,410],[452,560],[432,710],[438,860],[422,1002]],[[326,50],[390,80],[472,154],[512,272],[514,402],[508,560],[492,720],[496,870],[480,1012]],[[366,34],[440,55],[524,130],[554,262],[558,402],[566,560],[552,720],[556,880],[542,1012]],[[406,25],[492,42],[570,122],[596,250],[602,400],[622,552],[616,720],[620,870],[606,1004]],[[438,22],[532,46],[602,128],[626,250],[640,400],[676,556],[676,720],[676,860],[656,985]]];
function size(){W=box.clientWidth;var k=Math.min(2,window.devicePixelRatio||1)*W/800;k=Math.min(k,1.7);c.width=800*k;c.height=1000*k;x.setTransform(k,0,0,k,0,0)}
function draw(q){if(!W)return;var t=T[on],len=.40+.59*g,i,p;x.clearRect(0,0,800,1000);
x.save();x.clip(SIL);x.shadowColor='rgba(38,33,12,.62)';x.shadowBlur=26*(c.width/800);x.shadowOffsetX=-9*(c.width/800);x.shadowOffsetY=8*(c.width/800);x.fillStyle=t[1];x.beginPath();for(i=0;i<=24;i++){p=Q1S.at(G,.02,(len-.03)*i/24);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}for(i=24;i>=0;i--){p=Q1S.at(G,.97,(len-.03)*i/24);x.lineTo(p[0],p[1])}x.closePath();x.fill();x.restore();
Q1S.hair(x,{guides:G,seed:'olivia',locks:q?80:150,per:q?7:15,seg:q?14:26,w:q?3:1.45,len:[len-.075,len],wave:2.1,amp:9,sp:.05,tip:.1,even:1,bands:[.17,.5],dye:{base:[t[1],t[2],t[3]],hi:t[4],hiP:.2,hiFrom:0,lo:t[1],loP:.2,gloss:.78},shade:function(X,Y,t,u){return .74+.34*Math.sin(Math.PI*Math.min(1,.12+u*.86))-(t<.05?.22*(1-t/.05):0)}})}
var raf=0,idle=0;function soon(){if(!raf)raf=requestAnimationFrame(function(){raf=0;draw(1)});clearTimeout(idle);idle=setTimeout(function(){draw(0)},140)}
R.addEventListener('input',function(){g=+R.value/100;soon()});B.forEach(function(b){b.addEventListener('click',function(){on=+b.dataset.tone;B.forEach(function(z){z.setAttribute('aria-pressed',z===b)});draw(0)})});
var lw=0;function fit(){if(box.clientWidth!==lw){lw=box.clientWidth;size();draw(0)}}window.addEventListener('resize',fit);fit()})();
(function(){var box=document.querySelector('.q1oc-pb');if(!box)return;var c=box.querySelector('canvas'),x=c.getContext('2d'),r=document.querySelector('[data-part]'),say=document.querySelector('[data-say]'),S=JSON.parse(say.dataset.say),tone=["Chestnut","#3a1c0c","#7a3d1a","#9a5524","#bf7a3c"],o=0,W=0,H=0,D=1,seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}function mx(a,b,t){a=Q1S.hex(a);b=Q1S.hex(b);return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})+')'}
function tn(a,h,l){return [mx(a,'#0b0504',.45),mx(a,h,.3),mx(h,a,.12),mx(h,l,.42),mx(h,l,.8)]}
var cover=[],under=[];(function(){for(var i=0;i<2300;i++){var u=rnd()*2-1,lk=Math.sin(u*17)*.5+.5+.3*Math.sin(u*41);cover.push({u:u,c:i<240?0:i<700?1:rnd()<.16?1:lk>.6+rnd()*.4?3:rnd()<.07?4:2,w:i<240?7:i<700?3:.7+rnd()*1.1,p:rnd()*6.28,a:rnd()})}for(i=0;i<900;i++){var v=rnd();under.push({u:v*2-1,c:i<170?0:i<380?1:rnd()<.42?3:rnd()<.12?4:2,w:i<170?6:i<380?2.8:.8+rnd()*1.2,p:rnd()*6.28,a:rnd()})}})();
function size(){D=Math.min(2,window.devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;c.width=W*D;c.height=H*D}
function line(p){x.beginPath();x.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length-1;i++){var m=[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];x.quadraticCurveTo(p[i][0],p[i][1],m[0],m[1])}x.lineTo(p[p.length-1][0],p[p.length-1][1]);x.stroke()}
function draw(){if(W<60||H<60)return;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.lineCap='round';var cx=W*.5,yb=H*.42,t=tn(tone[1],tone[2],tone[4]),i,j,p,y,q,k2,k=Math.min(1.25,Math.max(.8,W/560)),arc=function(u){return yb+u*u*26*k};x.fillStyle=t[0];x.fillRect(0,0,W,H);
if(o>.01){under.forEach(function(s){x.strokeStyle=t[s.c>3?3:s.c];x.lineWidth=s.w*k*.8;p=[];for(j=0;j<=5;j++){y=-12+(arc(s.u)+12)*j/5;p.push([cx+s.u*W*.44+Math.sin(j+s.p)*1.2,y])}x.globalAlpha=.9;line(p)});
var n=Math.round(W*.88/(15*k));under.forEach(function(s){x.strokeStyle=t[s.c];x.lineWidth=s.w*k;var g=Math.round((s.u*.5+.5)*n)/n*2-1,x0=cx+g*W*.44,x1=cx+s.u*W*.46;p=[];for(j=0;j<=10;j++){var q=j/10,m=Math.min(1,q*3.2);m=m*m*(3-2*m);p.push([x0+(s.a-.5)*4*k*(1-m)+(x1-x0)*m+Math.sin(q*7+s.u*5)*5*q,arc(g)+(H+20-arc(g))*q])}line(p)});x.globalAlpha=1;
for(i=0;i<=n;i++){var g=i/n*2-1,bx=cx+g*W*.44,by=arc(g),w=9.4*k,h=15*k,gr=x.createLinearGradient(bx-w/2,0,bx+w/2,0);gr.addColorStop(0,'#5e2f14');gr.addColorStop(.3,'#ffe3c4');gr.addColorStop(.55,'#c77d49');gr.addColorStop(1,'#5e2f14');x.fillStyle='rgba(0,0,0,.5)';x.fillRect(bx-w/2+1.5,by-h/2+3,w+1,h);x.fillStyle=gr;x.beginPath();x.roundRect?x.roundRect(bx-w/2,by-h/2,w,h,2.4*k):x.rect(bx-w/2,by-h/2,w,h);x.fill();x.beginPath();x.moveTo(bx-w/2+1,by);x.lineTo(bx+w/2-1,by);x.strokeStyle='rgba(60,25,8,.55)';x.lineWidth=.8;x.stroke()}}
var half=W*.53,om=o*W*.35;function open(y){var z=(y-yb)/(y<yb?H*.27:H*.42);return om*Math.exp(-z*z*1.5)}
if(o>.01)for(var sd=-1;sd<=1;sd+=2){for(k2=0;k2<8;k2++){x.beginPath();for(y=-10;y<=H+10;y+=H/26){q=cx+sd*(open(y)-k2*2.6);y<0?x.moveTo(q,y):x.lineTo(q,y)}x.strokeStyle='rgba(10,4,2,.13)';x.lineWidth=16;x.stroke()}}
cover.forEach(function(s){var a=Math.abs(s.u),sg=s.u<0?-1:1;x.strokeStyle=t[s.c];x.lineWidth=s.w*k;p=[];for(j=0;j<=20;j++){y=-12+(H+30)*j/20;var op=open(y),d=op+a*(half-op*.86);p.push([cx+sg*d+Math.sin(y/H*5+s.p*.25+a*3*sg)*7*(.4+a),y])}line(p)});
var gd=x.createLinearGradient(0,0,0,H);[[0,'0,0,0,.26'],[.14,'255,226,180,.10'],[.22,'255,232,196,.34'],[.32,'255,226,180,.05'],[.5,'0,0,0,.2'],[.64,'255,226,180,.06'],[.73,'255,232,196,.24'],[.84,'255,226,180,.02'],[1,'0,0,0,.3']].forEach(function(z){gd.addColorStop(z[0],'rgba('+z[1]+')')});x.globalCompositeOperation='soft-light';x.fillStyle=gd;x.fillRect(0,0,W,H);x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
x.globalAlpha=1}
function up(){say.textContent=S[o>.3?1:0];draw()}r.addEventListener('input',function(){o=+r.value/100;up()});
var dn=null;box.addEventListener('pointerdown',function(ev){dn=[ev.clientX,o];try{box.setPointerCapture(ev.pointerId)}catch(z){}});box.addEventListener('pointermove',function(ev){if(!dn)return;var b=box.getBoundingClientRect(),s=dn[0]<b.left+b.width/2?-1:1;o=Math.max(0,Math.min(1,dn[1]+s*(ev.clientX-dn[0])/(b.width*.35)));r.value=o*100;up()});['pointerup','pointercancel'].forEach(function(n){box.addEventListener(n,function(){dn=null})});
var lw=0;function fit(){if(box.clientWidth!==lw){lw=box.clientWidth;size();draw()}}window.addEventListener('resize',fit);fit()})();