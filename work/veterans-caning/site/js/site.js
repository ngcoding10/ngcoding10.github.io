window.HOURS = [null,[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]],null];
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
window.OH={cloth:function(c,S,b,fn){var x0=Math.floor(b[0]*S),y0=Math.floor(b[1]*S),w=Math.max(1,Math.ceil(b[2]*S)-x0),h=Math.max(1,Math.ceil(b[3]*S)-y0),k=document.createElement('canvas');k.width=w;k.height=h;var g=k.getContext('2d'),im=g.createImageData(w,h),d=im.data,i=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++,i+=4){var p=fn((x+x0+.5)/S,(y+y0+.5)/S);if(p&&p[3]>0){d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=p[3]*255}}g.putImageData(im,0,0);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,x0,y0);c.restore()},
fit:function(cv,W,H,draw){var last=0,c=cv.getContext('2d');function go(force){var w=cv.clientWidth||W,S=Math.max(.7,Math.min(1.7,w*Math.min(2,window.devicePixelRatio||1)/W));S=Math.round(S*20)/20;if(!force&&S===last)return;if(S!==last){last=S;cv.width=Math.round(W*S);cv.height=Math.round(H*S)}c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);draw(c,S)}go(true);window.addEventListener('resize',function(){go(false)});return function(){go(true)}},
picks:function(root,fn){var B=[].slice.call(root.querySelectorAll('[data-p]'));function hit(b){B.forEach(function(x){if(x.dataset.p===b.dataset.p)x.setAttribute('aria-pressed',x===b)});var s=root.querySelector('[data-say="'+b.dataset.p+'"]');if(s)s.textContent=b.getAttribute('aria-label')||b.textContent}B.forEach(function(b){b.addEventListener('click',function(){hit(b);fn(b.dataset.p,b.dataset.v,b)})});return function(n,v){B.forEach(function(b){if(b.dataset.p===n&&b.dataset.v===String(v))hit(b)})}},
soft:function(c,S,blur,col,fn){c.save();c.shadowColor=col;c.shadowBlur=blur*S*2;c.shadowOffsetX=6000;c.fillStyle=c.strokeStyle='#000';c.translate(-6000/S,0);fn();c.restore()},
sat:function(a){return a<0?0:a>1?1:a},g:function(a){return Math.exp(-a*a)},rgb:function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}};

(function(){var h=document.querySelector('.hero--wv');if(!h)return;var KD=["hand","sheet","fiber","rush","splint","cord"],cur=0,W=1000,sd=7;function R(){sd=(sd*16807)%2147483647;return sd/2147483647}
function mix(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'}
function band(c,x0,y0,x1,y1,w,A,o){o=o||{};var L=Math.hypot(x1-x0,y1-y0);c.save();c.translate(x0,y0);c.rotate(Math.atan2(y1-y0,x1-x0));if(o.sh!==0){c.fillStyle='rgba(20,8,0,'+(o.sh||.3)+')';c.fillRect(0,-w/2+2.5,L,w+2.5)}var l=c.createLinearGradient(0,-w/2,0,w/2);l.addColorStop(0,mix(A,[70,36,8],.42));l.addColorStop(.2,mix(A,[255,250,225],.3));l.addColorStop(.42,mix(A,[255,252,235],.5));l.addColorStop(.7,mix(A,A,0));l.addColorStop(1,mix(A,[60,28,4],.55));c.fillStyle=l;c.fillRect(0,-w/2,L,w);
if(o.g){c.strokeStyle='rgba(110,66,16,.22)';c.lineWidth=.9;for(var i=0;i<o.g;i++){var y=-w/2+w*(i+.7)/(o.g+.4);c.beginPath();c.moveTo(0,y);c.lineTo(L,y+(R()-.5)*2);c.stroke()}}
if(o.tw){c.strokeStyle='rgba(52,26,2,.5)';c.lineWidth=o.lw||1.5;c.beginPath();for(var x=-w;x<L+w;x+=o.tw){c.moveTo(x,w/2);c.lineTo(x+w*.9,-w/2)}c.save();c.beginPath();c.rect(0,-w/2,L,w);c.clip();c.beginPath();for(x=-w+R()*o.tw;x<L+w;x+=o.tw){c.moveTo(x,w/2);c.lineTo(x+w*.9,-w/2)}c.stroke();c.strokeStyle='rgba(255,246,214,.34)';c.lineWidth=1;c.beginPath();for(x=-w+R()*o.tw;x<L+w;x+=o.tw){c.moveTo(x+2,w/2);c.lineTo(x+2+w*.9,-w/2)}c.stroke();c.restore()}c.restore()}
function rr(c,x,y,w,q,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+q,r);c.arcTo(x+w,y+q,x,y+q,r);c.arcTo(x,y+q,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wood(c,x,y,w,q,v){var l=v?c.createLinearGradient(x,0,x+w,0):c.createLinearGradient(0,y,0,y+q);l.addColorStop(0,'#5d2f14');l.addColorStop(.16,'#b06a35');l.addColorStop(.4,'#d79a5d');l.addColorStop(.62,'#b06a35');l.addColorStop(1,'#5d2f14');c.save();c.fillStyle=l;c.fillRect(x,y,w,q);c.beginPath();c.rect(x,y,w,q);c.clip();for(var i=0;i<26;i++){c.strokeStyle='rgba(50,18,2,'+(.06+R()*.16)+')';c.lineWidth=.6+R()*1.8;var a=R(),b=a+(R()-.5)*.14;c.beginPath();if(v){c.moveTo(x+a*w,y);c.bezierCurveTo(x+b*w+6,y+q*.3,x+a*w-6,y+q*.7,x+b*w,y+q)}else{c.moveTo(x,y+a*q);c.bezierCurveTo(x+w*.3,y+b*q+6,x+w*.7,y+a*q-6,x+w,y+b*q)}c.stroke()}c.restore()}
var SS=1;function floorShadow(c,x,y,w,q){OH.soft(c,SS,22,'rgba(0,0,0,.62)',function(){rr(c,x+16,y+34,w,q,60);c.fill()})}
var X0=92,X1=908,Y0=112,Y1=928;
function rails(c,rl){var ol=[X0,Y0,X1-X0,Y1-Y0];c.save();rr(c,ol[0],ol[1],ol[2],ol[3],64);c.clip();wood(c,X0,Y0,rl,Y1-Y0,1);wood(c,X1-rl,Y0,rl,Y1-Y0,1);c.save();c.beginPath();c.moveTo(X0,Y0);c.lineTo(X1,Y0);c.lineTo(X1-rl,Y0+rl);c.lineTo(X0+rl,Y0+rl);c.closePath();c.clip();wood(c,X0,Y0,X1-X0,rl,0);c.restore();c.save();c.beginPath();c.moveTo(X0,Y1);c.lineTo(X1,Y1);c.lineTo(X1-rl,Y1-rl);c.lineTo(X0+rl,Y1-rl);c.closePath();c.clip();wood(c,X0,Y1-rl,X1-X0,rl,0);c.restore();c.strokeStyle='rgba(35,12,0,.6)';c.lineWidth=2.4;[[X0,Y0,1,1],[X1,Y0,-1,1],[X0,Y1,1,-1],[X1,Y1,-1,-1]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+q[2]*rl,q[1]+q[3]*rl);c.stroke()});c.restore()}
function hole(c,x0,y0,x1,y1){c.save();rr(c,x0,y0,x1-x0,y1-y0,16);c.clip();c.clearRect(x0,y0,x1-x0,y1-y0);c.fillStyle='rgba(8,12,16,.62)';c.fillRect(x0,y0,x1-x0,y1-y0);var l=c.createLinearGradient(0,y0,0,y0+60);l.addColorStop(0,'rgba(0,0,0,.6)');l.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=l;c.fillRect(x0,y0,x1-x0,60);c.restore();c.strokeStyle='rgba(30,10,0,.7)';c.lineWidth=3;rr(c,x0,y0,x1-x0,y1-y0,16);c.stroke()}
function cane(c,sheet){var rl=118,n=sheet?17:12,a=X0+rl-(sheet?22:28),b=X1-rl+(sheet?22:28),t=Y0+rl-(sheet?22:28),e=Y1-rl+(sheet?22:28),g=(b-a)/n,w=sheet?6.6:10,C=sheet?[226,190,120]:[232,197,126],o={g:1,sh:.28},i,k;rails(c,rl);hole(c,X0+rl,Y0+rl,X1-rl,Y1-rl);
if(!sheet){for(i=0;i<=n;i++)[[a+i*g,t],[a+i*g,e],[a,t+i*g],[b,t+i*g]].forEach(function(q){c.fillStyle='rgba(255,210,150,.35)';c.beginPath();c.arc(q[0],q[1]+2,10,0,7);c.fill();c.fillStyle='#1a0a03';c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill()})}
var of=g*.235;function v(j,s){return a+j*g+s*of}function ho(j,s){return t+j*g+s*of}var lo=1,hi=n-1;
for(i=lo;i<=hi;i++)[-1,1].forEach(function(s){band(c,a,ho(i,s),b,ho(i,s),w,C,o)});
for(k=-n+1;k<n;k++){var x0=Math.max(0,k),y0=Math.max(0,-k),m=n-Math.abs(k);if(m<1)continue;band(c,a+x0*g,t+y0*g,a+(x0+m)*g,t+(y0+m)*g,w*1.05,C,o)}
for(i=lo;i<=hi;i++)[-1,1].forEach(function(s){band(c,v(i,s),t,v(i,s),e,w,C,o)});
for(i=lo;i<=hi;i++)for(k=lo;k<=hi;k++)band(c,v(i,1)-w*.9,ho(k,-1),v(i,1)+w*.9,ho(k,-1),w,C,{g:1,sh:.12});
for(k=1;k<2*n;k++){x0=Math.max(0,k-n);var x1=Math.min(n,k);if(x1<=x0)continue;band(c,a+x0*g,t+(k-x0)*g,a+x1*g,t+(k-x1)*g,w*1.05,C,o);for(i=x0+1;i<x1;i++){var yy=k-i;if(yy>0&&yy<n)[-1,1].forEach(function(s){var q=ho(yy,s),cx=a+i*g-s*of;band(c,cx-w*1.15,q,cx+w*1.15,q,w,C,{g:1,sh:.12})})}}
if(sheet){var sp=9;c.lineJoin='round';[['rgba(24,8,0,.6)',21,3],['#a87732',17,0],['#e2bd78',10,-1.5],['#fae6b6',3.5,-3]].forEach(function(q){c.strokeStyle=q[0];c.lineWidth=q[1];rr(c,a-sp+4,t-sp+4+q[2],b-a+2*sp-8,e-t+2*sp-8,22);c.stroke()})}
else for(i=0;i<=n;i++)[[a+i*g,t],[a+i*g,e],[a,t+i*g],[b,t+i*g]].forEach(function(q,j){if(i%2===0){c.fillStyle='#cfa05a';c.beginPath();c.arc(q[0],q[1],6.4,0,7);c.fill();c.fillStyle='#f0d39a';c.beginPath();c.arc(q[0]-1.5,q[1]-1.8,2.6,0,7);c.fill()}})}
function posts(c){[[X0-6,Y0-6],[X1-74,Y0-6],[X0-6,Y1-74],[X1-74,Y1-74]].forEach(function(p){c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.arc(p[0]+43,p[1]+47,44,0,7);c.fill();var l=c.createRadialGradient(p[0]+30,p[1]+26,4,p[0]+40,p[1]+40,44);l.addColorStop(0,'#e3a868');l.addColorStop(.5,'#b06a35');l.addColorStop(1,'#5d2f14');c.fillStyle=l;c.beginPath();c.arc(p[0]+40,p[1]+40,40,0,7);c.fill();c.strokeStyle='rgba(50,18,2,.4)';c.lineWidth=1.6;[12,20,28].forEach(function(r){c.beginPath();c.arc(p[0]+37,p[1]+39,r,.3,6);c.stroke()})})}
function roll(c,x0,y0,x1,y1){c.save();var z=70;[[x0,y0,x0+z,y0,x0,y0,z,y1-y0],[x1,y0,x1-z,y0,x1-z,y0,z,y1-y0],[x0,y0,x0,y0+z,x0,y0,x1-x0,z],[x0,y1,x0,y1-z,x0,y1-z,x1-x0,z]].forEach(function(q){var l=c.createLinearGradient(q[0],q[1],q[2],q[3]);l.addColorStop(0,'rgba(24,8,0,.72)');l.addColorStop(.3,'rgba(24,8,0,.2)');l.addColorStop(.55,'rgba(255,240,200,.14)');l.addColorStop(1,'rgba(24,8,0,0)');c.fillStyle=l;c.fillRect(q[4],q[5],q[6],q[7])});c.restore()}
function rush(c,real){var a=X0+14,b=X1-14,t=Y0+14,e=Y1-14,L=b-a,x=0,M=L/2;c.save();rr(c,a,t,L,e-t,14);c.fillStyle='#3a2410';c.fill();c.clip();var A=[];while(x<M){var w=real?12+R()*6:12.4;A.push([x+w/2,w,R()]);x+=w-.6}
var G=[[176,142,74],[150,136,72],[196,160,92],[132,112,56]],F=[196,152,92];
A.forEach(function(q){var s=q[0],w=q[1],C=real?G[Math.floor(q[2]*4)]:F,l=s+w*.5;function col(){if(!real)return F.map(function(v){return v*(.96+R()*.07)});var z=.9+R()*.18;return C.map(function(v){return v*z})}var o={tw:real?9:7,lw:real?1.6:1.3,sh:.36};
[[a+s,t,a+s,t+l],[b-s,t,b-s,t+l],[a+s,e,a+s,e-l],[b-s,e,b-s,e-l],[a,t+s,a+l,t+s],[b,t+s,b-l,t+s],[a,e-s,a+l,e-s],[b,e-s,b-l,e-s]].forEach(function(p){band(c,p[0],p[1],p[2],p[3],w,col(),o)})});
OH.soft(c,SS,2.5,'rgba(36,18,4,.6)',function(){c.lineWidth=5;c.beginPath();c.moveTo(a,t);c.lineTo(b,e);c.moveTo(b,t);c.lineTo(a,e);c.stroke()});
var l=c.createRadialGradient(500,520,20,500,520,380);l.addColorStop(0,'rgba(20,8,0,.3)');l.addColorStop(.5,'rgba(20,8,0,.02)');l.addColorStop(1,'rgba(255,240,200,.05)');c.fillStyle=l;c.fillRect(a,t,L,e-t);roll(c,a,t,b,e);c.restore();posts(c)}
function splint(c){var a=X0+14,b=X1-14,t=Y0+14,e=Y1-14,n=21,g=(b-a)/n,mid=10;c.save();rr(c,a,t,b-a,e-t,14);c.fillStyle='#4a3014';c.fill();c.clip();var V=[],H=[],i,j;for(i=0;i<n;i++){V.push(.9+R()*.16);H.push(.9+R()*.16)}
for(i=0;i<n;i++)band(c,a+(i+.5)*g,t,a+(i+.5)*g,e,g-2.5,[206,164,104].map(function(v){return v*V[i]}),{g:4,sh:.2});
for(j=0;j<n;j++){var st=-1;for(i=0;i<=n;i++){var ii=i<=mid?i:2*mid-i,on=i<n&&(((ii+j)%4)+4)%4<2;if(on&&st<0)st=i;if((!on)&&st>=0){var x=a+st*g+1.5,x1=a+i*g-1.5,y=t+(j+.5)*g;c.fillStyle='rgba(26,10,0,.42)';c.fillRect(x-3,y-g/2+3,x1-x+6,g);band(c,x,y,x1,y,g-2.5,[226,186,124].map(function(v){return v*H[j]}),{g:4,sh:.2});var l=c.createLinearGradient(x,0,x1,0);l.addColorStop(0,'rgba(50,22,0,.5)');l.addColorStop(.16,'rgba(50,22,0,0)');l.addColorStop(.84,'rgba(50,22,0,0)');l.addColorStop(1,'rgba(50,22,0,.5)');c.fillStyle=l;c.fillRect(x,y-g/2+1,x1-x,g-2.5);st=-1}}}
roll(c,a,t,b,e);c.restore();posts(c)}
function cord(c){var a=X0+14,b=X1-14,t=Y0+14,e=Y1-14,n=13,g=(b-a)/n,w=10.6,m=Math.floor((e-t)/w),i,j,C=[222,190,136];c.save();rr(c,a,t,b-a,e-t,14);c.fillStyle='#4d3315';c.fill();c.clip();
for(j=0;j<=m;j++)band(c,a,t+(j+.5)*w,b,t+(j+.5)*w,w+.4,C.map(function(v){return v*(.95+R()*.08)}),{tw:7,lw:1.2,sh:0});
for(i=0;i<n;i++)for(j=0;j<=m;j++){var x=a+(i+.5)*g,y=t+j*w,on=((j>>1)+i)%2===0;if(on&&j%2===0){c.fillStyle='rgba(30,12,0,.46)';c.fillRect(x-15,y-1,31,w*2+4);[-6.6,6.6].forEach(function(s){band(c,x+s,y+.5,x+s,y+w*2-.5,12.6,[236,206,152],{tw:7,lw:1.2,sh:.2})})}else if(!on&&j%2===0){var l=c.createLinearGradient(x-24,0,x+24,0);l.addColorStop(0,'rgba(40,18,0,.32)');l.addColorStop(.5,'rgba(255,244,214,.26)');l.addColorStop(1,'rgba(40,18,0,.32)');c.fillStyle=l;c.fillRect(x-24,y,48,w*2)}}
roll(c,a,t,b,e);c.restore();posts(c)}
function back(c){OH.soft(c,SS,8,'rgba(0,0,0,.4)',function(){c.fillRect(80,96,840,34)});c.save();c.beginPath();c.moveTo(50,86);c.quadraticCurveTo(500,16,950,86);c.lineTo(944,128);c.quadraticCurveTo(500,62,56,128);c.closePath();c.clip();var l=c.createLinearGradient(0,40,0,128);l.addColorStop(0,'#5d2f14');l.addColorStop(.3,'#dfa466');l.addColorStop(.6,'#b06a35');l.addColorStop(1,'#5d2f14');c.fillStyle=l;c.fillRect(40,10,920,130);for(var i=0;i<14;i++){c.strokeStyle='rgba(50,18,2,.2)';c.lineWidth=1+R();var y=i*7;c.beginPath();c.moveTo(50,86+y-40);c.quadraticCurveTo(500,16+y-40,950,86+y-40);c.stroke()}c.restore()}
var F={hand:function(c){cane(c,0)},sheet:function(c){cane(c,1)},fiber:function(c){rush(c,0)},rush:function(c){rush(c,1)},splint:splint,cord:cord},memo={};
function pic(k,S){var id=k+S;if(memo[id])return memo[id];sd=11;var v=document.createElement('canvas');v.width=v.height=Math.round(W*S);var c=v.getContext('2d');c.scale(S,S);SS=S;floorShadow(c,X0,Y0,X1-X0,Y1-Y0);F[k](c);back(c);return memo[id]=v}
var cv=h.querySelector('.wv__c canvas'),redo=OH.fit(cv,W,W,function(c,S){var p=pic(KD[cur],S);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(p,0,0);c.restore()});
var B=h.querySelectorAll('[data-wv]'),T=h.querySelectorAll('.wv__s p');B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});T.forEach(function(p,j){p.hidden=j!==i});redo();if(b.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)cv.animate([{opacity:.25},{opacity:1}],{duration:320})})});
B.forEach(function(b,i){setTimeout(function(){var c=b.querySelector('canvas').getContext('2d');c.drawImage(pic(KD[i],.7),62,77,330,330,0,0,220,220)},30+i*40)})})();