window.HOURS = [[["10:00","18:00"]],[["10:00","19:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","19:00"]]];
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

/* hair engine for RH Plus: a head seen from the front, every strand worked out in the page */
window.Q1RH=(function(){
var T=Math.PI*2;
function R(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function lerp(a,b,t){return a+(b-a)*t}
function cl(v){return v<0?0:v>1?1:v}
function hex(c){return[1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
function ramp(c,v){v=cl(v)*(c.length-1);var i=Math.min(c.length-2,v|0),f=v-i,a=c[i],b=c[i+1];return'rgb('+(a[0]+(b[0]-a[0])*f|0)+','+(a[1]+(b[1]-a[1])*f|0)+','+(a[2]+(b[2]-a[2])*f|0)+')'}
var DYE={black:['#0b090b','#1c181c','#3a3439','#8b8388','#f1ecec'],copper:['#2b0a05','#6e1f0c','#b4431a','#e98a4c','#ffe2c0'],light:['#3a2413','#7d5630','#bb8c56','#e8c48f','#fff4dc']};
for(var k in DYE)DYE[k]=DYE[k].map(hex);
/* len: how far down (design units), curl: size of the curl, turns: how many, from: where the curl starts, vol: width at the ends, fringe 0..1, flick, halo */
var ST={
 cut:{len:640,curl:0,pitch:300,from:600,vol:1.0,fringe:1,flick:-34,halo:1,blunt:1,wild:0,band:0,loop:0,dye:0,hi:0},
 blow:{len:800,curl:17,pitch:330,from:430,vol:1.2,fringe:0,flick:52,halo:1.05,blunt:.75,wild:.25,band:.05,loop:0,dye:0,hi:0},
 color:{len:820,curl:15,pitch:300,from:420,vol:1.12,fringe:0,flick:-18,halo:.8,blunt:.8,wild:.3,band:.05,loop:0,dye:1,hi:.26},
 perm:{len:740,curl:17,pitch:66,from:270,vol:1.42,fringe:0,flick:0,halo:.35,blunt:.35,wild:1,band:.26,loop:.5,dye:0,hi:0},
 digital:{len:880,curl:30,pitch:190,from:420,vol:1.24,fringe:0,flick:0,halo:.85,blunt:.6,wild:.32,band:.17,loop:.22,dye:0,hi:0},
 straight:{len:930,curl:0,pitch:300,from:600,vol:.96,fringe:0,flick:0,halo:1.2,blunt:1,wild:0,band:0,loop:0,dye:0,hi:0}
};
function mix(a,b,t){var o={};for(var k in a)o[k]=lerp(a[k],b[k],t);return o}
/* one lock: u 0 beside the face .. 1 outside, s side. o: place of the strand inside its lock */
function path(u,s,S,rnd,n,o,back){
 var p=[],L=S.len*(1-(1-S.blunt)*rnd.l*.13)+(S.blunt>.9?rnd.l*5:0),ph=(S.wild*rnd.p+(1-S.wild)*(u*.42+(s>0?.5:.05)))*T+(o||0)*S.band,v=S.vol,P=[],i;
 if(back){var X0=500+s*lerp(6,190,u);P=[[X0,300],[X0,420],[500+s*lerp(10,210,u)*lerp(1,v,.6),580],[500+s*lerp(14,214,u)*v,L-40]]}
 else{var rx=lerp(127,207,u),ry=lerp(100,198,u),cy=lerp(364,362,u);for(i=0;i<=5;i++){var th=(.004+i/5*.996)*Math.PI/2;P.push([500+s*rx*Math.sin(th)*(1+.03*Math.sin(th*2)),cy-ry*Math.cos(th)])}
 P.push([500+s*lerp(131,212,u)*lerp(1,v,.35),470],[500+s*lerp(124,214,u)*lerp(1,v,.75),lerp(470,L,.45)],[500+s*lerp(108,220,u)*v,L])}
 var ln=[0];for(i=1;i<P.length;i++)ln.push(ln[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));var all=ln[ln.length-1],j=0;
 for(i=0;i<=n;i++){var t=i/n,q=t*all;while(j<P.length-2&&ln[j+1]<q)j++;var f=(q-ln[j])/(ln[j+1]-ln[j]),a=P[Math.max(0,j-1)],b=P[j],c=P[j+1],d=P[Math.min(P.length-1,j+2)];
  var X=.5*(2*b[0]+(c[0]-a[0])*f+(2*a[0]-5*b[0]+4*c[0]-d[0])*f*f+(3*b[0]-a[0]-3*c[0]+d[0])*f*f*f),Y=.5*(2*b[1]+(c[1]-a[1])*f+(2*a[1]-5*b[1]+4*c[1]-d[1])*f*f+(3*b[1]-a[1]-3*c[1]+d[1])*f*f*f);
  var g=cl((Y-S.from)/140);g=g*g*(3-2*g);var w=ph+T*Math.max(0,Y-S.from)/S.pitch,am=S.curl*g*(.85+rnd.a*.3),z=Math.cos(w),e=cl((t-.74)/.26);
  X+=s*S.flick*e*e*(1+rnd.a*.3)*(back?u:1)+am*Math.sin(w)*s;Y+=am*S.loop*z;
  p.push([500+(X-500),Y,z*g*cl(S.curl/14),t]);}
 return p}
function strand(c,p,w,col,base,halo,hy,front,sh,edge){
 for(var i=1;i<p.length;i++){var a=p[i-1],b=p[i],z=b[2];if(front===1?z<0:front===0?z>=0:0)continue;
  var h=(b[1]-hy)/34,v=base*(1-.35*(z<0?-z:0))+halo*Math.exp(-h*h)*.6+(z>0?z*z*z*(edge==null?.4:.56*(1-edge*edge)):0)+sh*Math.exp(-Math.pow((b[1]-560)/80,2))*.14;
  c.strokeStyle=ramp(col,v);c.lineWidth=w*(b[3]>.9?Math.max(.2,(1-b[3])*8+.2):1);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
function hair(c,S,layer,q){
 var back=layer==='back',rnd=R(back?7:19),locks=[],n=back?26:S.wild>.9?30:34,i,s,u,seg=S.pitch<100?118:60;c.lineCap='round';c.lineJoin='round';
 for(i=0;i<n;i++)for(s=-1;s<=1;s+=2){u=(i+.2+rnd()*.6)/n;locks.push({u:u,s:s,r:{l:rnd()*2-1,p:rnd(),a:rnd()*2-1},k:rnd(),o:u+rnd()*(S.curl>14?.5:.3)})}
 locks.sort(function(a,b){return a.o-b.o});
 var D=DYE.black.map(function(a,i){return a.map(function(v,j){return lerp(v,DYE.copper[i][j],S.dye)})}),H=DYE.light,cut=S.blunt>.9?0:3;
 locks.forEach(function(l){var p=path(l.u,l.s,S,l.r,seg,0,back);c.strokeStyle=ramp(D,back?.02:.1);c.lineWidth=back?30:S.curl>14?13:15;c.beginPath();p.forEach(function(e,i){i<p.length-1-cut&&(i?c.lineTo(e[0],e[1]):c.moveTo(e[0],e[1]))});c.stroke()});
 var m=q?(back?5:S.pitch<100?8:S.curl>14?11:9):3;
 locks.forEach(function(l){l.j=[];for(var j=0;j<m;j++){var o=j-(m-1)/2,k=rnd(),rr={l:l.r.l+(k-.5)*.3,p:l.r.p,a:l.r.a+(rnd()-.5)*.2},p=path(cl(l.u+o*(S.band>.1?.0022:.0045)),l.s,S,rr,seg,o,back),hiS=S.hi>.02&&k<S.hi;
   l.j.push([p,hiS?H:D,(back?.0:.13)+k*.17+l.k*.09,lerp(318,236,l.u)+(k-.5)*44,S.band>.1?o/(m/2):null])}});
 var one=function(l,f){l.j.forEach(function(a){strand(c,a[0],q?2.5:5,a[1],a[2],back?0:S.halo,a[3],f,back?0:S.curl<2?S.halo:0,a[4])})};
 if(S.curl>14&&S.band>.1)locks.forEach(function(l){one(l,0);one(l,1)});else locks.forEach(function(l){one(l,2)});
}
function fringe(c,S,q){if(S.fringe<.02)return;var r=R(5),D=DYE.black.map(function(a,i){return a.map(function(v,j){return lerp(v,DYE.copper[i][j],S.dye)})}),n=q?230:90;
 var one=function(i,w,col,front){var x=(i+r())/n*2-1,k=r(),ex=500+x*139+(r()-.5)*5,ey=lerp(262,372+(k-.5)*9+x*x*10,S.fringe),sx=500+x*46+(r()-.5)*6,sy=188+Math.abs(x)*12;c.beginPath();
  var P=[];for(var j=0;j<=16;j++){var t=j/16,uu=1-t;P.push([uu*uu*uu*sx+3*uu*uu*t*(500+x*98)+3*uu*t*t*(500+x*136)+t*t*t*ex,uu*uu*uu*sy+3*uu*uu*t*(sy+6)+3*uu*t*t*(sy+86)+t*t*t*ey,0,t*.9])}return[P,k]};
 var i,L=[];for(i=0;i<n;i++)L.push(one(i));for(i=L.length;i--;){var j=r()*(i+1)|0,t=L[i];L[i]=L[j];L[j]=t}
 L.forEach(function(l){c.strokeStyle=ramp(D,.08);c.lineWidth=q?8:12;c.beginPath();l[0].forEach(function(p,i){i<16&&(i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))});c.stroke()});
 L.forEach(function(l){strand(c,l[0],q?2.4:4,D,.12+l[1]*.24,S.halo,262+(l[1]-.5)*30,1,0)})}
function face(c,S,skin){
 var g;c.lineCap='round';c.lineJoin='round';
 // top, neck
 c.fillStyle=skin.top;c.beginPath();c.moveTo(20,1130);c.bezierCurveTo(60,900,150,836,300,792);c.bezierCurveTo(372,768,424,752,434,716);c.lineTo(566,716);c.bezierCurveTo(576,752,628,768,700,792);c.bezierCurveTo(850,836,940,900,980,1130);c.fill();
 c.fillStyle=skin.neck;c.beginPath();c.moveTo(442,540);c.bezierCurveTo(446,650,448,700,416,742);c.bezierCurveTo(396,762,376,768,370,770);c.bezierCurveTo(410,880,590,880,630,770);c.bezierCurveTo(624,768,604,762,584,742);c.bezierCurveTo(552,700,554,650,558,540);c.fill();
 g=c.createLinearGradient(0,600,0,706);g.addColorStop(0,'rgba(120,52,36,.50)');g.addColorStop(1,'rgba(120,52,36,0)');c.fillStyle=g;c.beginPath();c.moveTo(442,560);c.lineTo(558,560);c.lineTo(556,660);c.bezierCurveTo(540,712,460,712,444,660);c.fill();
 c.strokeStyle='rgba(120,52,36,.28)';c.lineWidth=5;c.beginPath();c.moveTo(422,790);c.quadraticCurveTo(462,794,486,812);c.moveTo(578,790);c.quadraticCurveTo(538,794,514,812);c.stroke();
 // face
 c.beginPath();c.moveTo(372,330);c.bezierCurveTo(366,230,430,196,500,196);c.bezierCurveTo(570,196,634,230,628,330);c.bezierCurveTo(630,420,622,480,596,540);c.bezierCurveTo(572,592,536,626,500,626);c.bezierCurveTo(464,626,428,592,404,540);c.bezierCurveTo(378,480,370,420,372,330);c.closePath();c.fillStyle=skin.face;c.fill();c.save();c.clip();
 g=c.createLinearGradient(372,0,628,0);g.addColorStop(0,'rgba(160,72,48,.34)');g.addColorStop(.24,'rgba(160,72,48,0)');g.addColorStop(.76,'rgba(160,72,48,0)');g.addColorStop(1,'rgba(160,72,48,.34)');c.fillStyle=g;c.fillRect(360,180,280,460);
 [[430,474],[570,474]].forEach(function(p){g=c.createRadialGradient(p[0],p[1],4,p[0],p[1],52);g.addColorStop(0,'rgba(226,70,60,.20)');g.addColorStop(1,'rgba(226,70,60,0)');c.fillStyle=g;c.fillRect(360,400,280,160)});
 g=c.createLinearGradient(0,230,0,400);g.addColorStop(0,'rgba(120,52,36,.42)');g.addColorStop(1,'rgba(120,52,36,0)');c.fillStyle=g;c.fillRect(360,180,280,230);
 c.restore();
 // eyes, closed, looking down
 [-1,1].forEach(function(s){c.save();c.translate(500+s*62,410);c.scale(s,1);
  c.fillStyle='rgba(150,70,56,.22)';c.beginPath();c.moveTo(-34,8);c.bezierCurveTo(-24,-24,22,-28,38,2);c.bezierCurveTo(22,20,-16,24,-34,8);c.fill();
  c.strokeStyle='#1a1013';c.lineWidth=5.4;c.beginPath();c.moveTo(-33,7);c.bezierCurveTo(-18,24,18,24,39,3);c.stroke();
  c.lineWidth=3;for(var i=0;i<9;i++){var t=.16+i*.1,x=-33*(1-t)*(1-t)*(1-t)+3*-18*(1-t)*(1-t)*t+3*18*(1-t)*t*t+39*t*t*t,y=7*(1-t)*(1-t)*(1-t)+3*24*(1-t)*(1-t)*t+3*24*(1-t)*t*t+3*t*t*t,l=9+t*12;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2+t*3,y+l*.6,x+3+t*12,y+l*.86);c.stroke()}
  c.strokeStyle='#2a1a1c';c.lineWidth=8;c.globalAlpha=.9;c.beginPath();c.moveTo(-36,-44);c.bezierCurveTo(-14,-60,18,-60,44,-40);c.stroke();c.restore()});
 // nose
 c.strokeStyle='rgba(150,66,48,.75)';c.lineWidth=4;c.beginPath();c.moveTo(482,497);c.quadraticCurveTo(488,504,495,500);c.moveTo(518,497);c.quadraticCurveTo(512,504,505,500);c.stroke();
 // lips
 c.fillStyle=skin.lip;c.beginPath();c.moveTo(456,548);c.bezierCurveTo(472,538,486,530,493,533);c.quadraticCurveTo(500,538,507,533);c.bezierCurveTo(514,530,528,538,544,548);c.bezierCurveTo(530,576,470,576,456,548);c.fill();
 c.strokeStyle='rgba(70,0,8,.75)';c.lineWidth=2.6;c.beginPath();c.moveTo(458,548);c.quadraticCurveTo(480,551,500,548);c.quadraticCurveTo(520,551,542,548);c.stroke();
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;c.beginPath();c.moveTo(486,559);c.quadraticCurveTo(500,563,514,559);c.stroke();
}
/* one tress on its own, tied at the top */
function lock(cv,S,seed){var c=cv.getContext('2d'),k=cv.width/300,r=R(seed||3),D=DYE.black,L=[],i,j,seg=S.pitch<100?110:70,n=S.pitch<100?13:16;c.setTransform(k,0,0,k,0,0);c.lineCap='round';c.lineJoin='round';
 function P(u,ph,o,a,l){var p=[];for(var i=0;i<=seg;i++){var t=i/seg,Y=26+t*(l-26),sp=cl(t/.3),g=cl((Y-S.from)/90);sp=sp*sp*(3-2*sp);g=g*g*(3-2*g);var w=ph+o+T*Math.max(0,Y-S.from)/S.pitch,z=Math.cos(w);p.push([150+u*lerp(17,S.vol,sp)+S.curl*g*a*Math.sin(w)+S.lean*Math.sin(t*3.1),Y+S.curl*g*S.loop*z,z*g*cl(S.curl/14),t])}return p}
 for(i=0;i<n;i++){var u=(i+.5)/n*2-1;L.push({u:u,ph:S.wild*r()*T+(1-S.wild)*u*1.5,a:.85+r()*.3,l:S.len-(1-S.blunt)*r()*60-(S.blunt>.9?0:Math.abs(u)*14),k:r(),o:Math.abs(u)*-.4+r()*.5})}L.sort(function(a,b){return a.o-b.o});
 L.forEach(function(l){var p=P(l.u,l.ph,0,l.a,l.l);c.strokeStyle=ramp(D,.08);c.lineWidth=S.pitch<100?13:15;c.beginPath();p.forEach(function(e,i){i<seg-3&&(i?c.lineTo(e[0],e[1]):c.moveTo(e[0],e[1]))});c.stroke()});
 L.forEach(function(l){var A=[];for(j=0;j<11;j++){var o=(j-5)/5,q=r();A.push([P(l.u+o*(S.band>.1?.05:.09),l.ph,o*S.band*4.4,l.a*(1+(q-.5)*.08),l.l+(q-.5)*8),.12+q*.17+l.k*.1,110+(q-.5)*30,S.band>.1?o:null])}(S.band>.1?[0,1]:[2]).forEach(function(f){A.forEach(function(a){strand(c,a[0],2.3,D,a[1],S.halo,a[2],f,0,a[3])})})});
 c.fillStyle='#d3202b';c.beginPath();c.roundRect(126,14,48,26,6);c.fill();c.fillStyle='rgba(255,255,255,.28)';c.fillRect(130,17,40,5);c.fillStyle='rgba(60,0,6,.3)';c.fillRect(126,33,48,5);c.strokeStyle='#1c181c';c.lineWidth=3.2;c.beginPath();c.arc(150,8,8,.6,Math.PI*2+.1);c.stroke()}
var LK={digital:{len:430,curl:24,pitch:150,from:120,vol:44,blunt:.5,wild:.22,band:.17,loop:.2,halo:.8,lean:0},perm:{len:372,curl:15,pitch:52,from:66,vol:62,blunt:.3,wild:1,band:.26,loop:.5,halo:.3,lean:0},straight:{len:470,curl:0,pitch:300,from:600,vol:42,blunt:1,wild:0,band:0,loop:0,halo:1.2,lean:0}};
function draw(cv,S,q){var c=cv.getContext('2d'),W=cv.width,H=cv.height,k=H/920;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.setTransform(k,0,0,k,W/2-500*k,-130*k);
 hair(c,S,'back',q);face(c,S,{face:'#f6d6c2',neck:'#eec5ad',top:'#d3202b',lip:'#cf1626'});
 c.fillStyle=ramp(DYE.black,.1);c.beginPath();c.ellipse(500,262,60,96,0,Math.PI,0);c.fill();c.strokeStyle='#d9b09a';c.lineWidth=5;c.beginPath();c.moveTo(500,166);c.lineTo(500,264);c.stroke();
 hair(c,S,'front',q);fringe(c,S,q)}
return{ST:ST,LK:LK,lock:lock,mix:mix,draw:draw,ramp:ramp,DYE:DYE,strand:strand,R:R}
})();

(function(){var h=document.querySelector('[data-q1rh]');if(!h)return;var L=JSON.parse(h.dataset.q1rh),cv=h.querySelectorAll('canvas'),on=0,cur=+h.dataset.on||0,box=h.querySelector('.q1rh__c'),pan=h.querySelector('.q1rh__p'),W=0;
function size(){var w=box.clientWidth,t=box.clientHeight,k=Math.min(devicePixelRatio||1,2,1500/t);if(innerWidth>=900)h.style.setProperty('--q1rh-b',pan.offsetHeight+'px');if(Math.abs(w-W)<2&&cv[on].height>200)return;W=w;cv.forEach(function(c){c.width=w*k|0;c.height=t*k|0});paint(on)}
function paint(i){Q1RH.draw(cv[i],Q1RH.ST[L[cur][0]],1)}
function pick(i){cur=i;h.querySelectorAll('[data-i]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.i===i)});var r=h.querySelector('.q1rh__r'),x=L[i];r.children[0].textContent=x[1];r.children[1].textContent=x[2];r.children[2].textContent=x[3];
 setTimeout(function(){var n=1-on;paint(n);cv[n].classList.add('on');cv[on].classList.remove('on');on=n;if(innerWidth>=900)h.style.setProperty('--q1rh-b',pan.offsetHeight+'px')},16)}
h.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b)pick(+b.dataset.i)});
size();cv[0].classList.add('on');addEventListener('resize',size);if(document.fonts)document.fonts.ready.then(size);
var T=[].slice.call(document.querySelectorAll('[data-q1rh-l]')),go=function(c){Q1RH.lock(c,Q1RH.LK[c.dataset.q1rhL],4)};
(function next(){var c=T.shift();if(c){go(c);setTimeout(next,60)}})()})();