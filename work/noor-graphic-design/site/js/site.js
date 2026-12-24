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
(function(){var box=document.querySelector('[data-cd]');if(!box)return;var cv=box.querySelector('canvas'),g=cv.getContext('2d'),C=[{"k":"suede","n":"Suede","d":"A soft, dry coating with no shine. People tend to rub it."},{"k":"silk","n":"Silk","d":"Smooth and satiny, so colors stay rich without the glare."},{"k":"uv","n":"Raised spot UV","d":"Clear gloss you can feel, laid only on the parts you choose. Move the light over it."},{"k":"edge","n":"Edge","d":"A thick card with color down the sides. A stack of them does the talking."},{"k":"foil","n":"Foil","d":"Metal foil on your name or logo. It goes dark and bright as the card turns."},{"k":"rfoil","n":"Raised foil","d":"The same metal, built up so it stands above the paper."},{"k":"aku","n":"Akuafoil","d":"Ink printed over a foil layer, so almost any color can turn metallic."},{"k":"kraft","n":"Brown kraft","d":"Plain brown stock with the fibers showing. Dark ink looks best on it."},{"k":"standard","n":"Standard","d":"The everyday card. Full color on white stock."},{"k":"natural","n":"Natural","d":"Uncoated off-white paper that you can write on."},{"k":"fold","n":"Fold over","d":"A card with a crease and twice the room, for a map, a menu or appointment times."},{"k":"magnet","n":"Magnet","d":"The card that ends up on the refrigerator."},{"k":"leaf","n":"Leaf","d":"Two opposite corners cut to a curve."},{"k":"oval","n":"Oval","d":"No corners at all."},{"k":"plastic","n":"Plastic card","d":"Won’t tear or go soft in a wallet."}],LINE="73rd Street, Jackson Heights",W=760,H=434,OX=50,OY=58,cur=4,L=[.62,.2],q=function(s){return document.querySelector(s)};
var F='"'+getComputedStyle(document.documentElement).getPropertyValue('--fd').split('"')[1]+'"';
/* base paper, ink of the name, ink of the pattern, tooth, sheen, how tight, thickness, edge, finish on pattern, finish on name */
var S={suede:{b:[48,52,64],n:[236,238,245],p:[30,33,43],t:5,g:.05,q:1,h:7,e:'#1b1e27'},silk:{b:[246,247,250],n:[20,34,84],p:[176,190,222],t:.6,g:.42,q:2.6,h:6,e:'#c6ccd8'},
uv:{b:[27,34,60],n:[255,255,255],p:[34,43,74],t:.8,g:.05,q:1,h:7,e:'#0d1226',P:'uv',N:'uv',r:3.2},edge:{b:[252,252,250],n:[20,24,40],p:[230,232,238],t:1.2,g:.04,q:1,h:20,e:'#ff5c39'},
foil:{b:[22,28,46],n:[255,255,255],p:[0,0,0],t:1,g:.05,q:1,h:7,e:'#0c101d',P:'foil',N:'foil',m:[212,166,74]},rfoil:{b:[250,244,238],n:[0,0,0],p:[0,0,0],t:1,g:.05,q:1,h:8,e:'#cbbfb2',P:'foil',N:'foil',m:[206,112,88],r:3},
aku:{b:[244,246,250],n:[20,34,84],p:[0,0,0],t:.4,g:.2,q:2,h:6,e:'#b9c1cf',P:'aku'},kraft:{b:[190,150,102],n:[38,26,16],p:[160,120,74],t:13,g:.02,q:1,h:9,e:'#8f6c40'},
standard:{b:[255,255,255],n:[20,34,84],p:[255,157,46],t:.8,g:.12,q:1.6,h:5,e:'#c9cfdb'},natural:{b:[241,233,214],n:[60,40,30],p:[206,186,150],t:4.5,g:.02,q:1,h:8,e:'#c4b590'},
fold:{b:[255,255,255],n:[20,34,84],p:[196,53,28],t:.8,g:.1,q:1.6,h:5,e:'#c9cfdb',s:'fold'},magnet:{b:[255,255,255],n:[196,53,28],p:[255,214,150],t:.4,g:.4,q:2.6,h:13,e:'#090b12'},
leaf:{b:[238,247,240],n:[18,72,52],p:[120,186,146],t:.8,g:.12,q:1.6,h:6,e:'#b4cbbb',s:'leaf'},oval:{b:[255,250,240],n:[120,28,44],p:[232,190,176],t:.8,g:.12,q:1.6,h:6,e:'#d5c7b4',s:'oval'},
plastic:{b:[226,234,250],n:[8,18,66],p:[20,34,84],t:0,g:.8,q:5,h:4,e:'#8fa3d6',s:'clear'}};
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
var off=mk(W,H),og=off.getContext('2d'),img=og.createImageData(W,H),mP=new Float32Array(W*H),mN=new Float32Array(W*H),NX=new Float32Array(W*H),NY=new Float32Array(W*H),TX=new Float32Array(W*H);
(function(){var s=7;for(var i=0;i<W*H;i++){s=(s*16807)%2147483647;TX[i]=s/2147483647-.5}for(var k=0;k<2600;k++){s=(s*16807)%2147483647;var x=s%W;s=(s*16807)%2147483647;var y=s%H,l=4+s%13,a=(s%628)/100,v=(s%2?1:-1)*.55;for(var j=0;j<l;j++){var xx=(x+Math.cos(a)*j)|0,yy=(y+Math.sin(a)*j)|0;if(xx>=0&&xx<W&&yy>=0&&yy<H)TX[yy*W+xx]+=v}}})();
function mask(fn,out){var c=mk(W,H),x=c.getContext('2d',{willReadFrequently:true});fn(x);var a=x.getImageData(0,0,W,H).data;for(var i=0;i<out.length;i++)out[i]=a[i*4+3]/255;return out}
function shape(x,k,w,h){x.beginPath();if(k==='oval')x.ellipse(w/2,h/2,w/2,h/2,0,0,7);else{var a=k==='leaf'?6:9,b=k==='leaf'?150:9;x.moveTo(a,0);x.lineTo(w-b,0);x.quadraticCurveTo(w,0,w,b);x.lineTo(w,h-a);x.quadraticCurveTo(w,h,w-a,h);x.lineTo(b,h);x.quadraticCurveTo(0,h,0,h-b);x.lineTo(0,a);x.quadraticCurveTo(0,0,a,0);x.closePath()}}
var B=new Float32Array(W*H),T2=new Float32Array(W*H);
function blur(a,r){for(var p=0;p<2;p++){for(var y=0;y<H;y++){var o=y*W,s=0,x;for(x=-r;x<=r;x++)s+=a[o+Math.max(0,x)];for(x=0;x<W;x++){T2[o+x]=s/(2*r+1);s+=a[o+Math.min(W-1,x+r+1)]-a[o+Math.max(0,x-r)]}}for(x=0;x<W;x++){s=0;for(y=-r;y<=r;y++)s+=T2[Math.max(0,y)*W+x];for(y=0;y<H;y++){a[y*W+x]=s/(2*r+1);s+=T2[Math.min(H-1,y+r+1)*W+x]-T2[Math.max(0,y-r)*W+x]}}}}
function prep(){var o=S[C[cur].k],ov=o.s==='oval',nm=q('[data-nm]').value.trim()||C[cur].n;
mask(function(x){x.lineWidth=o.P?3.4:2.6;x.translate(ov?W*.5:W*.78,ov?H*.5:H*.42);for(var i=0;i<30;i++){x.save();x.rotate(i*Math.PI/30);x.beginPath();x.ellipse(0,0,ov?360:250,ov?96:74,0,0,7);x.stroke();x.restore()}if(!ov){x.beginPath();x.arc(0,0,30,0,7);x.fill()}},mP);
mask(function(x){x.textBaseline='alphabetic';var fs=112;x.font='700 '+fs+'px '+F;var w=x.measureText(nm).width,max=ov?460:560;if(w>max)fs=fs*max/w;x.font='700 '+fs+'px '+F;x.textAlign=ov?'center':'left';var bx=ov?W/2:40,by=ov?H/2+18:H-92;x.fillText(nm,bx,by);x.font='600 25px '+F;x.fillText(LINE,ov?bx:bx+3,by+44)},mN);
/* keep the pattern off the words */
var pad=mk(W,H),pg=pad.getContext('2d',{willReadFrequently:true});for(var i=0;i<W*H;i++)B[i]=mN[i];blur(B,9);for(i=0;i<W*H;i++)if(B[i]>.012)mP[i]*=Math.max(0,1-B[i]*26);
for(i=0;i<W*H;i++)B[i]=Math.max(o.P?mP[i]:0,o.N?mN[i]:0);blur(B,o.r?2:1);var r=o.r||.8;for(var y=1;y<H-1;y++)for(var x=1;x<W-1;x++){i=y*W+x;NX[i]=(B[i-1]-B[i+1])*r;NY[i]=(B[i-W]-B[i+W])*r}draw()}
function draw(){var o=S[C[cur].k],D=img.data,lx=L[0]*W,ly=L[1]*H,b=o.b,pi=o.p,ni=o.n,m=o.m||[190,198,212],i=0,hot=o.b[0]+o.b[1]+o.b[2]<330?.55:.16;
for(var y=0;y<H;y++)for(var x=0;x<W;x++,i++){var ux=(x-lx)/210,uy=(y-ly)/210,dd=ux*ux+uy*uy,nx=NX[i],ny=NY[i],P=mP[i],N=mN[i],t=TX[i]*o.t,R,G,Q,k=i*4;
var lit=.86+hot/(1+dd)-(nx*ux+ny*uy)*.55/(1+dd*.4),sh=o.g/(1+dd*o.q*2);
R=b[0]+t*2;G=b[1]+t*2;Q=b[2]+t*2;
var a=P*(o.P?1:1);if(a>0){var pr=pi[0],pg2=pi[1],pb=pi[2];if(o.P==='foil'||o.P==='aku'){var qv=.5+.5*Math.sin((ux*1.5+uy*1.1-(nx*2.2+ny*2.2))*3.1+1.2),mm=m;if(o.P==='aku'){var hh=(x/W*1.5+y/H*.5)*6.283;mm=[150+105*Math.cos(hh),140+90*Math.cos(hh-2.1),165+90*Math.cos(hh-4.2)]}qv=qv*qv;pr=mm[0]*(.42+qv*.75)+qv*qv*70;pg2=mm[1]*(.42+qv*.75)+qv*qv*70;pb=mm[2]*(.42+qv*.75)+qv*qv*62}
if(o.P==='uv'){var vx=ux-nx*1.5,vy=uy-ny*1.5,z=1/(1+(vx*vx+vy*vy)*7);z=z*z*1.3;pr+=z*215;pg2+=z*222;pb+=z*235}R+=(pr-R)*a;G+=(pg2-G)*a;Q+=(pb-Q)*a}
if(N>0){var nr=ni[0],ng=ni[1],nb=ni[2];if(o.N==='foil'){var qw=.5+.5*Math.sin((ux*1.7+uy*1.3-(nx*2.4+ny*2.4))*3.1+.4);qw=qw*qw;nr=m[0]*(.5+qw*.75)+qw*qw*70;ng=m[1]*(.5+qw*.75)+qw*qw*70;nb=m[2]*(.5+qw*.75)+qw*qw*62}if(o.N==='uv'){nr=ni[0]*.93;ng=ni[1]*.93;nb=ni[2]*.95}R+=(nr-R)*N;G+=(ng-G)*N;Q+=(nb-Q)*N}
R=R*lit+sh*150;G=G*lit+sh*152;Q=Q*lit+sh*156;D[k]=R;D[k+1]=G;D[k+2]=Q;D[k+3]=255}
og.putImageData(img,0,0);
g.clearRect(0,0,cv.width,cv.height);g.save();g.translate(OX,OY);var sk=o.s==='leaf'||o.s==='oval'?o.s:'';
g.save();g.shadowColor='rgba(3,7,26,.62)';g.shadowBlur=34;g.shadowOffsetY=24;g.fillStyle=o.e;g.translate(0,o.h);shape(g,sk,W,H);if(o.s==='clear')g.globalAlpha=.4;g.fill();g.restore();
if(o.s==='fold'){g.save();g.fillStyle='#cdd5e4';g.beginPath();g.moveTo(8,4);g.lineTo(40,-42);g.lineTo(W-14,-42);g.lineTo(W-6,4);g.closePath();g.fill();g.fillStyle='#e9edf5';g.beginPath();g.moveTo(40,-42);g.lineTo(W-14,-42);g.lineTo(W-13,-36);g.lineTo(36,-36);g.closePath();g.fill();g.restore()}
for(var e=o.h;e>0;e--){g.save();g.translate(0,e);shape(g,sk,W,H);g.fillStyle=o.e;g.fill();g.restore()}
g.save();shape(g,sk,W,H);g.clip();if(o.s==='clear'){g.globalAlpha=1;g.fillStyle='#33498f';g.fillRect(0,0,W,H);g.globalAlpha=.66}g.drawImage(off,0,0);g.globalAlpha=1;g.restore();
shape(g,sk,W,H);g.lineWidth=1.6;g.strokeStyle='rgba(255,255,255,'+(b[0]>150?.75:.26)+')';g.stroke();if(o.s==='fold'){g.fillStyle='rgba(16,26,60,.16)';g.fillRect(6,0,W-12,3)}g.restore()}
function pick(i){cur=i;document.querySelectorAll('[data-c]').forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});q('[data-cn]').textContent=C[i].n;q('[data-ct]').textContent=C[i].d;prep()}
document.querySelectorAll('[data-c]').forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});var tm;q('[data-nm]').addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(prep,60)});
var raf=0,used=false;function ask(){if(!raf)raf=requestAnimationFrame(function(){raf=0;draw()})}function mv(e){var r=box.getBoundingClientRect();L[0]=(e.clientX-r.left)/r.width;L[1]=(e.clientY-r.top)/r.height;used=true;ask()}box.addEventListener('pointermove',mv);box.addEventListener('pointerdown',mv);
prep();if(document.fonts)document.fonts.load('700 40px '+F).then(prep,prep);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var t0=performance.now();(function sway(t){if(used||t-t0>9000)return;if(box.getBoundingClientRect().bottom>0){L[0]=.62+Math.sin((t-t0)/1300)*.3;L[1]=.2+Math.sin((t-t0)/1900)*.16;draw()}requestAnimationFrame(sway)})(t0)}
})();