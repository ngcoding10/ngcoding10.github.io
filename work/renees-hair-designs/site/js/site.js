window.HOURS = [null,null,[["11:00","18:00"]],[["11:00","18:00"]],null,[["11:00","18:00"]],[["11:00","18:00"]]];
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
(function(){var C={"wood":"#efe3c6","rim":"#4a2a1b","stitch":"#e9d9b4","iron":"#3a3a3d"},H=["#120b09","#432b20","#c08d68"],G="#d9a441",T=6.28318530718;
function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}function mix(a,b,t){a=rgb(a);b=rgb(b);return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join()+')'}
function R(i){var s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)}
/* one lock of a plait: from the outer edge in across the middle, drawn hair by hair. dir 1 or -1, x runs along the braid */
function lobe(x,w,s,dir,full){var h=w/2,X=function(u,v){return 0},n=Math.max(6,Math.round(w/3.4)),L=full?s*2.3:s*2.75;function e(v){/* v 0 outer hair .. 1 inner hair */return full?[-s*.05+v*s*.7,-h*.93*dir,s*.15+v*s*1.35,-h*1.0*dir,L*.42+v*s*1.35,h*1.0*dir,L*.62+v*s*.7,h*.93*dir]:[-s*.55+v*s*1.25,-h*.62*dir-(1-v)*0,-s*.1+v*s*.75,-h*1.32*dir*(1-v*.34),L*.62,-h*.72*dir*(1-v*.9),L,h*(.16+.1*v)*dir]}
var a=e(0),b=e(1);x.beginPath();x.moveTo(a[0],a[1]);x.bezierCurveTo(a[2],a[3],a[4],a[5],a[6],a[7]);x.lineTo(b[6],b[7]);x.bezierCurveTo(b[4],b[5],b[2],b[3],b[0],b[1]);x.closePath();x.fillStyle=H[0];x.fill();x.lineWidth=Math.max(1,w*.045);x.strokeStyle=H[0];x.stroke();
x.lineCap='round';for(var i=0;i<n;i++){var v=(i+.5)/n,c=e(v),k=Math.pow(Math.sin(Math.PI*Math.min(1,v*1.08)),1.6);x.beginPath();x.moveTo(c[0],c[1]);x.bezierCurveTo(c[2],c[3],c[4],c[5],c[6],c[7]);x.lineWidth=w/n*.62;x.strokeStyle=mix(H[0],H[1],.35+k*.65);x.stroke();
if(i%2===0||w>40){x.save();x.beginPath();x.moveTo(c[0],c[1]);x.bezierCurveTo(c[2],c[3],c[4],c[5],c[6],c[7]);x.setLineDash([w*(.5+.12*R(i+7)),w*9]);x.lineDashOffset=-w*(.14+.1*R(i+n));x.lineWidth=w/n*.4;x.strokeStyle=mix(H[1],H[2],k*(.5+.5*R(i*3+1)));x.stroke();x.restore()}}}
function sprite(w,s,dir,full,q){var c=document.createElement('canvas'),m=w*1.2,W=s*4+m*2;c.width=Math.ceil(W*q);c.height=Math.ceil((w*1.6)*q);var x=c.getContext('2d');x.scale(q,q);x.translate(m,w*.8);lobe(x,w,s,dir,full);return{c:c,x:m,y:w*.8,w:W,h:w*1.6}}
/* lay a braid along a list of points [x,y,angle] spaced ds apart */
function lay(x,at,len,st,q,from,to){var w=st.w;from=from||0;to=to==null?len:to;
if(st.k==='loc'){var ds=w*.16,p;for(var z=from;z<=to;z+=ds){p=at(z);var i=Math.round(z/ds),ww=w*(.9+.13*Math.sin(i*.31)+.07*Math.sin(i*.83+1));x.save();x.translate(p[0],p[1]);x.rotate(p[2]);var g=x.createLinearGradient(0,-ww/2,0,ww/2);g.addColorStop(0,H[0]);g.addColorStop(.3,mix(H[1],H[2],.42+.2*R(i)));g.addColorStop(.55,H[1]);g.addColorStop(1,H[0]);x.fillStyle=g;x.beginPath();x.ellipse(0,0,ds*1.5,ww/2,0,0,T);x.fill();x.strokeStyle=R(i+9)>.45?mix(H[0],H[1],.2):mix(H[1],H[2],.4);x.lineWidth=.9;x.beginPath();x.moveTo(-ds*1.4,-ww*.42);x.quadraticCurveTo(ds*(R(i)*3-1),0,ds*(R(i+5)*2),ww*.42);x.stroke();if(R(i+30)>.72){x.beginPath();x.strokeStyle=H[0];x.lineWidth=.8;var sd=R(i+2)>.5?1:-1;x.moveTo(0,sd*ww*.46);x.quadraticCurveTo(ds*2,sd*ww*.66,ds*4,sd*ww*.56);x.stroke()}x.restore()}return}
var full=st.k==='twist',n=Math.round(len/(w*(full?.46:.36))/2)*2,s=len/n,offs=st.k==='singles'?[-1,1]:[0];offs.forEach(function(o){var ww=st.k==='singles'?w*.47:w,nn=st.k==='singles'?Math.round(len/(ww*.42)/2)*2:n,ss=len/nn,A=sprite(ww,ss,1,full,q),B=full?A:sprite(ww,ss,-1,full,q);
for(var i=Math.floor(from/ss)-4;i<=Math.ceil(to/ss)+4;i++){var p=at(((i*ss)%len+len)%len),S=(i%2+2)%2?A:B;x.save();x.translate(p[0]-Math.sin(p[2])*o*w*.27,p[1]+Math.cos(p[2])*o*w*.27);x.rotate(p[2]);x.drawImage(S.c,-S.x,-S.y,S.w,S.h);x.restore()}})}
/* ---- the knot */
var box=document.querySelector('.kn__c'),cv=box&&box.querySelector('canvas');
if(cv){var K=["rings","plait","twist","loc","singles"],cur=0,N=2411,P=3,Q=8,E=.27,pts=[],cum=[0],cr=[];
(function(){for(var i=0;i<=N;i++){var t=i/N*T*P,r=.319*(1+E*Math.cos(Q*t/P));pts.push([r*Math.cos(t-Math.PI/2),r*Math.sin(t-Math.PI/2)])}for(i=1;i<=N;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
var hit=[];for(i=0;i<N;i++)for(var j=i+20;j<N;j++){if(i===0&&j>N-20)continue;var a=pts[i],b=pts[i+1],c=pts[j],d=pts[j+1];if(Math.abs(a[0]-c[0])+Math.abs(a[1]-c[1])>.01)continue;var x1=b[0]-a[0],y1=b[1]-a[1],x2=d[0]-c[0],y2=d[1]-c[1],den=x1*y2-y1*x2;if(!den)continue;var u=((c[0]-a[0])*y2-(c[1]-a[1])*x2)/den,v=((c[0]-a[0])*y1-(c[1]-a[1])*x1)/den;if(u>=0&&u<1&&v>=0&&v<1){hit.push(cum[i]+(cum[i+1]-cum[i])*u,cum[j]+(cum[j+1]-cum[j])*v)}}
hit.sort(function(a,b){return a-b});cr=hit.filter(function(h,i){return i%2===0})})();
function at0(S){var len=cum[N];return function(z){z=((z/S)%len+len)%len;var a=0,b=N;while(b-a>1){var m=(a+b)>>1;if(cum[m]>z)b=m;else a=m}var k=(z-cum[a])/(cum[b]-cum[a]),p=pts[a],n=pts[b],o=pts[(a+3)%N],r=pts[(a-2+N)%N];return[(p[0]+(n[0]-p[0])*k)*S,(p[1]+(n[1]-p[1])*k)*S,Math.atan2(o[1]-r[1],o[0]-r[0])]}}
function shield(x,S){var r=S*.478;x.translate(0,-S*.008);x.save();x.shadowColor='rgba(40,4,2,.55)';x.shadowBlur=S*.04;x.shadowOffsetY=S*.012;x.fillStyle=C.rim;x.beginPath();x.arc(0,0,r,0,T);x.fill();x.restore();
var g=x.createRadialGradient(-r*.3,-r*.4,r*.2,0,0,r);g.addColorStop(0,mix(C.rim,'#ffffff',.2));g.addColorStop(1,C.rim);x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,T);x.fill();
x.save();x.beginPath();x.arc(0,0,r*.915,0,T);x.clip();var n=8,w=r*1.84/n;for(var i=0;i<n;i++){var X=-r*.92+i*w;x.fillStyle=mix(C.wood,'#b88d57',.06+.17*R(i+2));x.fillRect(X,-r,w+1,2*r);x.lineWidth=1;for(var k=0;k<11;k++){x.strokeStyle='rgba(112,72,34,'+(.1+.16*R(i*20+k))+')';x.beginPath();var o=X+w*(k+.5)/11,ph=R(i*9)*9;x.moveTo(o,-r);for(var y=-r;y<=r;y+=r/9)x.lineTo(o+Math.sin(y/r*4+ph+k*.18)*w*.06,y);x.stroke()}x.fillStyle='rgba(60,32,12,.55)';x.fillRect(X-1,-r,2,2*r);x.fillStyle='rgba(255,250,232,.5)';x.fillRect(X+1.2,-r,1.2,2*r)}
g=x.createRadialGradient(-r*.25,-r*.35,r*.3,0,0,r);g.addColorStop(0,'rgba(255,248,224,.35)');g.addColorStop(.7,'rgba(90,50,20,0)');g.addColorStop(1,'rgba(60,28,10,.42)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore();
x.strokeStyle=C.stitch;x.lineWidth=Math.max(1.6,S*.0046);x.lineCap='round';for(i=0;i<64;i++){var a=i/64*T;x.beginPath();x.moveTo(Math.cos(a)*r*.895,Math.sin(a)*r*.895);x.lineTo(Math.cos(a+.035)*r*.955,Math.sin(a+.035)*r*.955);x.stroke()}}
function boss(x,S){var r=S*.162;x.save();x.shadowColor='rgba(20,8,2,.6)';x.shadowBlur=S*.022;x.shadowOffsetY=S*.008;x.fillStyle=C.iron;x.beginPath();x.arc(0,0,r,0,T);x.fill();x.restore();var g=x.createRadialGradient(-r*.35,-r*.5,r*.05,0,0,r);g.addColorStop(0,mix(C.iron,'#ffffff',.34));g.addColorStop(.45,C.iron);g.addColorStop(1,'#141416');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,T);x.fill();
x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=1.4;x.beginPath();x.arc(0,0,r*.83,0,T);x.stroke();x.strokeStyle='rgba(0,0,0,.6)';x.beginPath();x.arc(0,0,r*.85,0,T);x.stroke();for(var i=0;i<12;i++){var a=i/12*T,cx=Math.cos(a)*r*.925,cy=Math.sin(a)*r*.925,q=r*.045;x.fillStyle='#0c0c0d';x.beginPath();x.arc(cx+q*.3,cy+q*.4,q,0,T);x.fill();x.fillStyle=mix(C.iron,'#ffffff',.42);x.beginPath();x.arc(cx,cy,q,0,T);x.fill()}}
function ring(x,p,w){x.save();x.translate(p[0],p[1]);x.rotate(p[2]);var g=x.createLinearGradient(0,-w*.56,0,w*.56);g.addColorStop(0,mix(G,'#5a3300',.5));g.addColorStop(.28,mix(G,'#ffffff',.6));g.addColorStop(.5,G);g.addColorStop(1,mix(G,'#4a2800',.62));[-w*.17,w*.13].forEach(function(o){x.fillStyle='rgba(20,6,2,.5)';x.beginPath();x.roundRect(o-w*.1,-w*.58,w*.26,w*1.2,w*.09);x.fill();x.fillStyle=g;x.beginPath();x.roundRect(o-w*.12,-w*.6,w*.23,w*1.2,w*.09);x.fill()});x.restore()}
function draw(){var S=cv.clientWidth,q=Math.min(window.devicePixelRatio||1,2)*(S<500?1:1);if(!S)return;cv.width=cv.height=Math.round(S*q);var x=cv.getContext('2d');x.setTransform(q,0,0,q,S/2*q,S/2*q);shield(x,S);var k=K[cur],st={k:k,w:S*({plait:.07,rings:.081,twist:.07,loc:.066,singles:.09}[k])},at=at0(S),len=cum[N]*S;
function band(a,b,w){x.beginPath();for(var z=a;z<=b;z+=3){var p=at(z);x[z===a?'moveTo':'lineTo'](p[0]-Math.sin(p[2])*w,p[1]+Math.cos(p[2])*w)}for(z=b;z>=a;z-=3){p=at(z);x.lineTo(p[0]+Math.sin(p[2])*w,p[1]-Math.cos(p[2])*w)}x.closePath()}
x.save();x.shadowColor='rgba(50,22,6,.6)';x.shadowBlur=S*.016;x.shadowOffsetX=S*.004*q;x.shadowOffsetY=S*.009*q;x.strokeStyle=H[0];x.lineWidth=st.w*.78;x.beginPath();for(var z=0;z<=len;z+=3){var p=at(z);x[z?'lineTo':'moveTo'](p[0],p[1])}x.closePath();if(k!=='singles')x.stroke();else[-1,1].forEach(function(o){x.lineWidth=st.w*.36;x.beginPath();for(var z=0;z<=len;z+=3){var p=at(z);x[z?'lineTo':'moveTo'](p[0]-Math.sin(p[2])*o*st.w*.27,p[1]+Math.cos(p[2])*o*st.w*.27)}x.closePath();x.stroke()});x.restore();
x.save();if(k==='twist'){band(0,len,st.w*.45);x.clip()}lay(x,at,len,st,q);x.restore();
var X_=cr.map(function(c){return c*S});X_.forEach(function(c){var h=st.w*1.25;x.save();band(c-h,c+h,st.w*.62);x.clip();x.restore();x.save();band(c-h*.78,c+h*.78,st.w*.5);x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=st.w*.24*q;x.fillStyle=H[0];x.fill();x.restore();x.save();band(c-h,c+h,st.w*(k==='twist'?.45:.66));x.clip();lay(x,at,len,st,q,c-h,c+h);x.restore()});
if(k==='rings'){for(var i=0;i<X_.length;i++){var a=X_[i],b=i+1<X_.length?X_[i+1]:X_[0]+len;if(i%2)ring(x,at(a+(b-a)*.27),st.w*.94)}}
boss(x,S)}
var B=document.querySelectorAll('.kn [data-k]'),TX=document.querySelectorAll('.kn__s p'),D=[["Call","for a price"],["$75","for men"],["Call","for a price"],["Call","for a price"],["$275","and up"]];B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===b)});TX.forEach(function(p,k){p.hidden=k!==i});cur=i;document.querySelector('[data-kp]').textContent=D[i][0];document.querySelector('[data-ks]').textContent=D[i][1];draw()})});draw();var W=innerWidth;addEventListener('resize',function(){if(innerWidth!==W){W=innerWidth;draw();document.querySelectorAll('[data-inches]').forEach(function(e){e.draw()})}})}
/* ---- a braid along a tape measure */
document.querySelectorAll('[data-inches]').forEach(function(e){var o=JSON.parse(e.dataset.inches),cv=e.querySelector('canvas'),r=e.querySelector('input'),out=e.querySelector('output'),b=e.querySelector('.in__o b'),s=e.querySelector('.in__o span');
e.draw=function(){var W=cv.clientWidth,Hh=210,q=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(W*q);cv.height=Hh*q;var x=cv.getContext('2d');x.setTransform(q,0,0,q,0,0);var n=o.max,u=(W-26)/n,y0=112;x.fillStyle='#f3c94a';x.fillRect(0,y0,W,58);x.fillStyle='rgba(60,30,0,.22)';x.fillRect(0,y0+54,W,4);x.fillStyle='#c9ccd0';x.fillRect(0,y0-3,13,64);x.fillStyle='#8f9399';x.fillRect(11,y0-3,2,64);x.fillStyle='#1a1210';x.textAlign='center';x.font='700 '+(W<600?14:18)+'px '+getComputedStyle(document.documentElement).getPropertyValue('--fb');
for(var i=1;i<=n*2;i++){var X=13+i*u/2,full=i%2===0;x.fillRect(X-.6,y0,1.2,full?(i%12===0?22:16):8);if(full&&(W>=760||i/2%6===0)&&X<W-10)x.fillText(i/2,X,y0+44)}x.fillStyle='#b01e1a';x.fillRect(13+o.cut*u-1.5,y0-20,3,44);
var len=Math.max(30,+r.value*u),wd=W<600?26:44,yb=62;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=10*q;x.shadowOffsetY=5*q;x.strokeStyle=H[0];x.lineWidth=wd*.7;x.lineCap='round';x.beginPath();x.moveTo(8,yb);x.lineTo(13+len-wd*.7,yb);x.stroke();x.restore();var st={k:'plait',w:wd};x.save();x.beginPath();x.rect(0,0,13+len-wd*.55,Hh);x.clip();var tl=Math.ceil(len/(wd*.72))*wd*.72;lay(x,function(z){return[z+4,yb,0]},tl,st,q,0,tl);x.restore();
for(i=0;i<16;i++){x.strokeStyle=mix(H[1],H[2],R(i)*.8);x.lineWidth=1.6;x.beginPath();x.moveTo(13+len-wd*.7,yb+(i/15-.5)*wd*.42);x.quadraticCurveTo(13+len-wd*.2,yb+(i/15-.5)*wd*.9,13+len+wd*.02*(R(i)*8-6),yb+(i/15-.5)*wd*.66);x.stroke()}ring(x,[13+len-wd*.8,yb,0],wd*.86)};
function up(){var v=+r.value,k=v>o.cut?o.high:o.low;out.textContent=v+' inches';b.textContent=k[0];s.textContent=k[1];e.draw()}r.addEventListener('input',up);up();if(document.fonts)document.fonts.ready.then(e.draw)})})();