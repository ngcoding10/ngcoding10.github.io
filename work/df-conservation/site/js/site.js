window.HOURS = [null,[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],null];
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
(function(){var H=document.querySelector('[data-grime]');if(!H)return;var T=JSON.parse(H.dataset.grime),cv=H.querySelector('canvas'),x=cv.getContext('2d'),W=1040,N=940,st=H.querySelector('.gr__s'),sw=H.querySelector('.gr__w'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function mk(){var c=document.createElement('canvas');c.width=W;c.height=N;return c}var clean=mk(),dirty=mk(),film=mk(),c=clean.getContext('2d'),f=film.getContext('2d');
// noise from a table, quick enough for a phone
var TB=new Float32Array(65536),sd=7;for(var i=0;i<65536;i++){sd=(sd*16807)%2147483647;TB[i]=sd/2147483647}
function n2(a,b){var X=Math.floor(a),Y=Math.floor(b),u=a-X,v=b-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=TB[((Y&255)<<8)|(X&255)],q=TB[((Y&255)<<8)|((X+1)&255)],r=TB[(((Y+1)&255)<<8)|(X&255)],s=TB[(((Y+1)&255)<<8)|((X+1)&255)];return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v}
function fb(a,b){return n2(a,b)*.55+n2(a*2.1+9,b*2.1)*.28+n2(a*4.3,b*4.3+5)*.17}
var P=T.map(function(h){return[1,3,5].map(function(k){return parseInt(h.substr(k,2),16)})});
function ramp(t){t=Math.max(0,Math.min(.999,t))*3;var i=t|0,u=t-i,a=P[i],b=P[i+1];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}
var L=64,Rr=1230,mid=(L+Rr)/2; // the chest runs off the right
var Y=[[92,150],[258,176],[450,204],[670,232]]; // drawers
var im=c.createImageData(W,N),D=im.data,px,py;
function shine(X){var u=(X-L)/(Rr-L);return .74+.46*Math.exp(-Math.pow((u-.27)/.20,2))-.20*Math.pow(Math.max(0,(u-.6)/.4),1.5)-.22*Math.exp(-u*26)}
for(py=0;py<N;py++)for(px=0;px<W;px++){var e=(py*W+px)*4;if(px<L-22||py<22||(px<L&&py>=66)){D[e+3]=0;continue}var t,kx=Math.abs(px-mid),b=shine(px),dr=-1,j;
 for(j=0;j<4;j++)if(py>=Y[j][0]&&py<Y[j][0]+Y[j][1]&&px>L+28)dr=j;
 if(dr>=0){var y0=Y[dr][0],h=Y[dr][1],dx=px-L-28,dy=Math.min(py-y0,y0+h-py),m=Math.min(dx,dy);
  if(m<30){var ho=dx<dy;t=.40+.34*fb(ho?py*.05+dr*7:px*.05,ho?px*.004:py*.004)+.22*n2(ho?py*.42:px*.42,(ho?px:py)*.03)} // cross-banding, grain across
  else{var yy=(py-y0)/h,q=fb(kx*.0042+dr*3.1,py*.0065+dr*11),v=kx*.0105+(1-yy)*1.9*Math.exp(-kx*.0032)+q*4.6,fl=.5+.5*Math.sin(v*3.1+n2(kx*.02,py*.03+dr*9)*1.5);t=.18+.50*fl*(.55+.6*q)+.16*fb(kx*.013,py*.05+dr*5)+.17*n2(v*13,kx*.012+dr)+.07*n2(v*40,kx*.03)-.09+.07*n2(kx*.05+py*.11,py*.55)}
 }else{t=.30+.30*fb(px*.0035,py*.11)+.16*n2(px*.02,py*.75)}
 if(py<66){b*=py<40?1.12:.84}
 var C=ramp(t),pore=n2(px*.9,py*.12+3)>.86?.88:1;b*=pore;D[e]=Math.min(255,C[0]*b+b*b*14);D[e+1]=Math.min(255,C[1]*b+b*b*9);D[e+2]=Math.min(255,C[2]*b+b*b*5);D[e+3]=255}
c.putImageData(im,0,0);
function ln(g,X,Yy,w,h,col){g.fillStyle=col;g.fillRect(X,Yy,w,h)}
// top edge, shadows under it, carcase edge
var g=c.createLinearGradient(0,22,0,66);g.addColorStop(0,'rgba(255,225,180,.55)');g.addColorStop(.1,'rgba(255,220,170,.10)');g.addColorStop(.42,'rgba(0,0,0,.05)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(.62,'rgba(255,210,160,.22)');g.addColorStop(1,'rgba(0,0,0,.30)');c.fillStyle=g;c.fillRect(L-22,22,W,44);
g=c.createLinearGradient(0,66,0,92);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(L,66,W,26);
g=c.createLinearGradient(L,0,L+28,0);g.addColorStop(0,'rgba(255,220,180,.35)');g.addColorStop(.16,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.18)');c.fillStyle=g;c.fillRect(L,66,28,N);
Y.forEach(function(q){var X=L+28,y=q[0],h=q[1];
 ln(c,X-3,y-3,W,3,'rgba(12,3,0,.85)');ln(c,X-3,y-3,3,h+6,'rgba(12,3,0,.8)');ln(c,X-3,y+h,W,4,'rgba(12,3,0,.9)');
 ln(c,X,y,W,2.5,'rgba(255,226,180,.55)');ln(c,X,y,2.5,h,'rgba(255,226,180,.40)');ln(c,X,y+h-3,W,3,'rgba(0,0,0,.38)');
 [[28,3.2,'#ecd09a'],[31.4,1.3,'#2a1207'],[26.6,1.2,'#2a1207']].forEach(function(s){c.strokeStyle=s[2];c.lineWidth=s[1];c.strokeRect(X+s[0],y+s[0],1400,h-2*s[0])})});
// brass
function brass(g,old){Y.forEach(function(q,i){[[330,1],[1010,1]].forEach(function(p){pull(p[0],q[0]+q[1]*.5,old)});key(670,q[0]+q[1]*.46,old)});
 function met(X,Yy,r,old){var a=g.createLinearGradient(X-r,Yy-r,X+r*.7,Yy+r);(old?[[0,'#5a4a24'],[.4,'#3d3118'],[1,'#1f180b']]:[[0,'#fff3bf'],[.26,'#e6bd5a'],[.55,'#a8762a'],[.8,'#d9ac4c'],[1,'#7c531a']]).forEach(function(s){a.addColorStop(s[0],s[1])});return a}
 function pull(X,Yy,old){g.fillStyle='rgba(10,2,0,.45)';g.beginPath();g.ellipse(X+4,Yy+7,64,37,0,0,7);g.fill();g.fillStyle=met(X,Yy,56,old);g.beginPath();g.ellipse(X,Yy,63,36,0,0,7);g.fill();g.lineWidth=2;g.strokeStyle=old?'#2a210f':'#8a5d1e';g.stroke();g.strokeStyle=old?'#6a5629':'#fbe39a';g.lineWidth=1.6;g.beginPath();g.ellipse(X,Yy,54,28.5,0,0,7);g.stroke();
  for(var k=0;k<28;k++){var a=k/28*6.283;g.strokeStyle=old?'rgba(20,14,4,.7)':'rgba(110,70,20,.75)';g.lineWidth=1.3;g.beginPath();g.moveTo(X+Math.cos(a)*44,Yy+Math.sin(a)*21);g.lineTo(X+Math.cos(a)*51,Yy+Math.sin(a)*26);g.stroke()}
  g.lineCap='round';g.strokeStyle='rgba(20,6,0,.5)';g.lineWidth=9;g.beginPath();g.moveTo(X-42,Yy-1);g.bezierCurveTo(X-46,Yy+44,X+52,Yy+44,X+46,Yy-1);g.stroke();g.strokeStyle=met(X,Yy+16,40,old);g.lineWidth=8;g.beginPath();g.moveTo(X-43,Yy-6);g.bezierCurveTo(X-48,Yy+36,X+48,Yy+36,X+43,Yy-6);g.stroke();g.strokeStyle=old?'rgba(150,125,70,.35)':'rgba(255,248,210,.9)';g.lineWidth=1.8;g.beginPath();g.moveTo(X-41,Yy+2);g.bezierCurveTo(X-40,Yy+28,X+24,Yy+29,X+34,Yy+16);g.stroke();
  [-43,43].forEach(function(o){g.fillStyle=met(X+o,Yy-7,9,old);g.beginPath();g.arc(X+o,Yy-7,9,0,7);g.fill();g.strokeStyle='rgba(40,20,0,.6)';g.lineWidth=1;g.stroke()})}
 function key(X,Yy,old){g.fillStyle=old?'#3a2f18':'#dcb256';g.beginPath();g.moveTo(X,Yy-22);g.bezierCurveTo(X+20,Yy-18,X+13,Yy+8,X,Yy+25);g.bezierCurveTo(X-13,Yy+8,X-20,Yy-18,X,Yy-22);g.fill();g.strokeStyle=old?'#1d160a':'#8a5d1e';g.lineWidth=1.5;g.stroke();g.fillStyle='#120700';g.beginPath();g.arc(X,Yy-6,5,0,7);g.fill();g.beginPath();g.moveTo(X-3,Yy-5);g.lineTo(X+3,Yy-5);g.lineTo(X+4.500,Yy+11);g.lineTo(X-4.500,Yy+11);g.fill()}}
// the same front under old wax and soot
var dg=dirty.getContext('2d');dg.drawImage(clean,0,0);brass(c,false);brass(dg,true);var di=dg.getImageData(0,0,W,N),E=di.data;
for(py=0;py<N;py++)for(px=0;px<W;px++){var k=(py*W+px)*4;if(!E[k+3])continue;var gm=fb(px*.006,py*.009),st2=n2(px*.05,py*.006),sp=n2(px*.6,py*.6)>.9?.82:1,lo=.30+.13*gm-.05*st2,edge=1;for(var j2=0;j2<4;j2++){var dd=Y[j2][0]+Y[j2][1]-py;if(dd>0&&dd<22)edge=.72+.28*dd/22}lo*=edge*sp;var hz=10+14*gm*edge;E[k]=E[k]*lo*1.02+hz*1.05;E[k+1]=E[k+1]*lo*.98+hz*.80;E[k+2]=E[k+2]*lo*.86+hz*.55}
dg.putImageData(di,0,0);dg.strokeStyle='rgba(190,160,120,.17)';dg.lineWidth=1;for(var s2=0;s2<26;s2++){var a1=TB[s2*7]*W+L,b1=80+TB[s2*13+3]*820,l1=30+TB[s2*3]*140;dg.beginPath();dg.moveTo(a1,b1);dg.quadraticCurveTo(a1+l1*.5,b1+TB[s2]*18-9,a1+l1,b1+TB[s2+50]*30-15);dg.stroke()}
dg.globalCompositeOperation='destination-in';dg.drawImage(clean,0,0);dg.globalCompositeOperation='source-over';
function show(){x.clearRect(0,0,W,N);x.drawImage(clean,0,0);x.drawImage(film,0,0)}
function reset(){f.globalCompositeOperation='source-over';f.globalAlpha=1;f.clearRect(0,0,W,N);f.drawImage(dirty,0,0);f.globalCompositeOperation='destination-out';f.fillStyle='#000';f.fillRect(440,300,170,112);show()}
var br=document.createElement('canvas');br.width=br.height=180;(function(){var b=br.getContext('2d'),r=b.createRadialGradient(90,90,8,90,90,90);r.addColorStop(0,'rgba(0,0,0,.62)');r.addColorStop(.55,'rgba(0,0,0,.40)');r.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=r;b.fillRect(0,0,180,180)})();
var last=null,rf=0;function rub(X,Yy){f.globalCompositeOperation='destination-out';var a=last||[X,Yy],d2=Math.hypot(X-a[0],Yy-a[1]),n=Math.max(1,Math.ceil(d2/16));for(var i=1;i<=n;i++)f.drawImage(br,a[0]+(X-a[0])*i/n-90,a[1]+(Yy-a[1])*i/n-90);last=[X,Yy];if(!rf)rf=requestAnimationFrame(function(){rf=0;show()})}
function pos(e){var r=cv.getBoundingClientRect(),sc=Math.max(r.width/W,r.height/N);return[(e.clientX-r.left)/sc,(e.clientY-r.top)/sc,e.clientX-r.left,e.clientY-r.top]}
function put(l,t,a){sw.style.transform='translate('+l+'px,'+t+'px) rotate('+(a||0)+'deg)'}
function rest(){var r=cv.getBoundingClientRect(),sc=Math.max(r.width/W,r.height/N);put(600*sc,392*sc,24)}
st.addEventListener('pointermove',function(e){var p=pos(e);put(p[2],p[3],24+Math.sin(p[0]*.03)*4);if(e.pointerType==='mouse'?true:e.pressure>0||e.buttons)rub(p[0],p[1])});st.addEventListener('pointerdown',function(e){stop=1;last=null;var p=pos(e);put(p[2],p[3],24);rub(p[0],p[1]);if(e.pointerType==='mouse')return;try{st.setPointerCapture(e.pointerId)}catch(q){}});
['pointerup','pointercancel','pointerleave'].forEach(function(n){st.addEventListener(n,function(){last=null})});var stop=0;
H.querySelector('[data-all]').addEventListener('click',function(){stop=1;if(still){f.clearRect(0,0,W,N);f.globalCompositeOperation='source-over';show();return}var t0=null;stop=2;requestAnimationFrame(function z(n){if(stop!==2)return;if(t0==null)t0=n;var u=Math.min(1,(n-t0)/1700);f.globalCompositeOperation='destination-out';for(var k=0;k<9;k++){var X=u*(W+160)-80+Math.sin(k*2.2+u*30)*24;f.drawImage(br,X-90,k*N/8.2-100)}var r=cv.getBoundingClientRect(),sc=Math.max(r.width/W,r.height/N);put((u*W)*sc,(420+Math.sin(u*40)*170)*sc,24);if(u===1)f.clearRect(0,0,W,N);show();if(u<1)requestAnimationFrame(z);else{last=null;rest()}})});
H.querySelector('[data-back]').addEventListener('click',function(){stop=1;reset();rest();last=null});
reset();rest();addEventListener('resize',rest);
if(!still)setTimeout(function(){if(stop||scrollY>200)return;var t0=null;requestAnimationFrame(function z(n){if(stop)return;if(t0==null)t0=n;var u=Math.min(1,(n-t0)/2600),X=250+u*330,Yy=520+Math.sin(u*25)*70,r=cv.getBoundingClientRect(),sc=Math.max(r.width/W,r.height/N);rub(X,Yy);put(X*sc,Yy*sc,24);if(u<1)requestAnimationFrame(z);else last=null})},1100)})();