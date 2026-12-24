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
(function(){var cv=document.querySelector('[data-gb]');if(!cv)return;var dpr=Math.min(2,window.devicePixelRatio||1),W=2200,OX=460,H=410;cv.width=W*dpr;cv.height=H*dpr;var c=cv.getContext('2d');c.scale(dpr,dpr);c.translate(OX,0);
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,M=2.25,Y1=150,Y2=Y1+60*M,say={"n":"Nothing is locked to the shaft, so nothing comes out.","r":"A third gear in between turns the shaft the other way."};
/* x, width, teeth on the top shaft, teeth on the lower one, which gear */
var G=[[236,46,24,36,4],[372,42,29,31,3],[430,46,35,25,2],[584,52,42,18,1],[652,38,40,16,6],[716,42,21,39,5]];
var COL=[{x:327,on:{4:-22,3:22}},{x:530,on:{2:-30,1:30}},{x:792,on:{5:-22}}],col=[0,0,0],colT=[0,0,0];
var R={1:36/24*42/18,2:36/24*35/25,3:36/24*29/31,4:1,5:36/24*21/39,6:-36/24*40/16},NAME=['Neutral','First','Second','Third','Fourth','Fifth','Reverse'],g=0,aIn=0,aOut=0,wOut=0,last=0,vis=true;
function cyl(x,y,w,r,cols){var q=c.createLinearGradient(0,y-r,0,y+r);cols.forEach(function(k,i){q.addColorStop(i/(cols.length-1),k)});c.fillStyle=q;c.fillRect(x,y-r,w,r*2)}
var ST=['#59645f','#d9e0db','#f7faf7','#b5c0ba','#7c8983','#39433e'],DK=['#2a322e','#7f8c86','#a9b5af','#78857f','#4a5651','#1d2421'];
function gear(x,w,y,n,a,hx,hot){var r=n*M+3,i,p=6.2832/n,t0,t1,s;cyl(x,y,w,r-7,DK);for(i=0;i<n;i++){var t=(a+i*p)%6.2832;if(t<0)t+=6.2832;t0=t;t1=t+p*.52;var h=hx*w/r*.42;function Y(q,rr){return y-rr*Math.cos(Math.max(0,Math.min(3.1416,q)))}
if(t1+Math.abs(h)<0||t0-Math.abs(h)>3.1416)continue;s=Math.sin(Math.max(.05,Math.min(3.09,(t0+t1)/2)));var up=Math.cos((t0+t1)/2);var L=Math.max(0,Math.min(1,.28+.5*s+.32*up));var A=hot?[255,196,64]:[232,238,234],B=hot?[120,62,8]:[52,62,57];c.fillStyle='rgb('+A.map(function(v,k){return Math.round(B[k]+(v-B[k])*L)}).join(',')+')';
c.beginPath();c.moveTo(x,Y(t0,r));c.lineTo(x+w,Y(t0+h,r));c.lineTo(x+w,Y(t1+h,r));c.lineTo(x,Y(t1,r));c.closePath();c.fill()}
c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x,y-r+5,2,r*2-10);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x+w-3,y-r+5,3,r*2-10)}
function shaft(x,w,y,r,a){cyl(x,y,w,r,ST);var i;for(i=0;i<9;i++){var t=(a+i*.698)%6.2832;if(t<0)t+=6.2832;if(t<3.1416){c.fillStyle='rgba(20,29,25,'+(.12+.22*Math.sin(t))+')';c.fillRect(x,y-r*Math.cos(t)-1,w,2.2)}}}
function bearing(x,y,r,R2,w,a){c.fillStyle='#66736c';c.fillRect(x,y-R2,w,R2*2);[-1,1].forEach(function(s){var m=(r+R2)/2;c.fillStyle='#1d2622';c.fillRect(x,y+s*m-(R2-r)/2+4,w,(R2-r)-8);var q=c.createRadialGradient(x+w/2-4,y+s*m-4,1,x+w/2,y+s*m,w/2);q.addColorStop(0,'#fff');q.addColorStop(1,'#77847d');c.fillStyle=q;c.beginPath();c.arc(x+w/2,y+s*m,Math.min(w/2-1,(R2-r)/2-2),0,7);c.fill()})}
function path(p){c.beginPath();p.forEach(function(q,i){if(q.length===2)c[i?'lineTo':'moveTo'](q[0],q[1]);else c.quadraticCurveTo(q[0],q[1],q[2],q[3])});c.closePath()}
var OUT=[[40,8],[150,8],[176,14,186,28],[206,30],[840,30],[868,32,890,60],[1010,100],[1090,104],[1090,192],[1010,196],[900,236],[872,262,872,300],[868,404,836,407],[212,407],[192,407,186,380],[150,402],[40,402]],INN=[[62,30],[142,30],[162,36,168,50],[176,56],[828,54],[850,58,866,78],[1000,122],[1068,124],[1068,172],[1000,174],[880,218],[846,246,846,296],[844,380,826,383],[222,383],[206,381,200,350],[168,350],[150,380],[62,380]];
function draw(){c.clearRect(-OX,0,W,H);
/* far wall of the case */
path(OUT);var q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#8a9a92');q.addColorStop(1,'#66766e');c.fillStyle=q;c.fill();path(INN);q=c.createLinearGradient(0,40,0,380);q.addColorStop(0,'#2c3833');q.addColorStop(.6,'#3c4a44');q.addColorStop(1,'#1c2521');c.fillStyle=q;c.fill();
c.save();path(INN);c.clip();c.fillStyle='rgba(255,255,255,.05)';[250,420,640,790].forEach(function(x){c.fillRect(x,40,14,340)});c.fillStyle='#8a5a12';c.globalAlpha=.55;c.fillRect(200,356,650,34);c.globalAlpha=.8;c.fillStyle='#e0a53a';c.fillRect(200,356,650,3);c.globalAlpha=1;c.restore();
/* web between bell and case */
c.fillStyle='#d6352a';c.fillRect(176,40,24,64);c.fillRect(176,192,24,72);c.fillRect(176,330,24,56);c.fillRect(836,56,20,50);c.fillRect(836,190,20,64);c.fillRect(836,344,14,24);
var a2=-aIn*24/36,hot={};if(g)hot[g]=1;
/* shafts */
shaft(-OX,250+OX,Y1,17,aIn);for(var i=0;i<6;i++){cyl(14+i*0,Y1,0,0,ST)}shaft(236,1010,Y1,14,aOut);shaft(168,690,Y2,20,a2);
bearing(174,Y1,18,46,28,aIn);bearing(174,Y2,21,42,28,a2);bearing(834,Y1,15,44,26,aOut);bearing(834,Y2,21,40,22,a2);bearing(1040,Y1,15,30,20,aOut);
/* splines on the way in */
var k;for(k=0;k<9;k++){var t=(aIn+k*.349*2)%6.2832;if(t<0)t+=6.2832;if(t<3.1416){c.fillStyle='rgba(20,29,25,.5)';c.fillRect(-OX,Y1-17*Math.cos(t)-1.5,OX+74,3.2)}}
cyl(204,68,628,5,ST);COL.forEach(function(e,i){var x=e.x+col[i];cyl(x-12,68,24,10,ST);c.fillStyle='#93a19a';c.fillRect(x-5,76,10,40);c.fillStyle='#5f6d66';c.fillRect(x+2,76,3,40)});
G.forEach(function(e){var f=e[4],on=g===f||(f===4&&g>0);var ang=f===4?aIn:f===6?-a2*16/40:-a2*e[3]/e[2];
gear(e[0],e[1],Y2,e[3],a2+.05,-1,on&&(g!==4));if(f===6){gear(e[0]+5,e[1]-14,Y1+40*M*.5+30,13,a2*1.4,1,g===6)}gear(e[0],e[1],Y1,e[2],ang+Math.PI/e[2],1,on)});
/* collars */
COL.forEach(function(e,i){var x=e.x+col[i],eng=Math.abs(col[i])>16;cyl(e.x-15,Y1,30,30,DK);cyl(x-13,Y1,26,44,eng?['#6b3c05','#f0b23c','#ffe3a0','#d18f1c','#6b3c05']:['#4b3a22','#c3a068','#f0ddb5','#a98549','#4b3a22']);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x-5,Y1-44,10,88);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x-13,Y1-44,2,88);
});
/* flange out */
cyl(1090,Y1,46,40,ST);cyl(1136,Y1,18,62,ST);for(k=0;k<6;k++){var tt=(aOut+k*1.047)%6.2832;if(tt<0)tt+=6.2832;if(tt<3.1416){c.fillStyle='#39433e';c.fillRect(1154,Y1-48*Math.cos(tt)-6,12,12)}}cyl(1166,Y1,W-OX-1166,22,ST);var tm=aOut%6.2832;if(tm<0)tm+=6.2832;if(tm<3.1416){c.fillStyle='#d6352a';c.fillRect(1166,Y1-22*Math.cos(tm)-3,W-OX-1166,6)}
/* cut faces, painted */
c.fillStyle='#d6352a';c.beginPath();[OUT,INN].forEach(function(p,j){(j?p.slice().reverse():p).forEach(function(){})});path(OUT);var P2=new Path2D();function add(p){p.forEach(function(q,i){if(q.length===2)P2[i?'lineTo':'moveTo'](q[0],q[1]);else P2.quadraticCurveTo(q[0],q[1],q[2],q[3])});P2.closePath()}add(OUT);add(INN);c.fill(P2,'evenodd');c.strokeStyle='#7d140d';c.lineWidth=2;c.stroke(P2);
/* bearings and shafts pass through the cut */
shaft(-OX,64+OX,Y1,17,aIn);c.fillStyle='#d6352a';
c.fillStyle='#17231e';[[90,19],[90,391],[470,42],[700,42],[330,395],[620,395]].forEach(function(b){c.beginPath();c.arc(b[0],b[1],5,0,7);c.fill()})}
var bt=document.querySelectorAll('[data-g]'),kn=document.querySelector('[data-kn]'),gate=document.querySelector('[data-gate]'),PX=[[140,100],[60,44],[60,156],[140,44],[140,156],[220,44],[220,156]],kp=[140,100],kt=[[140,100]];
function put(){kn.setAttribute('transform','translate('+kp[0].toFixed(1)+' '+kp[1].toFixed(1)+')')}
function set(n,quiet){g=n;colT=COL.map(function(e){return e.on[n]||0});if(n===6)colT[2]=0;bt.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.g===n)});document.querySelector('[data-gn]').textContent=NAME[n];var r=Math.abs(R[n]||0);document.querySelector('[data-gt]').textContent=!n?say.n:n===6?say.r:n===4?'Straight through. One turn in, one turn out.':(n===5?'Overdrive. ':'')+'The engine turns '+r.toFixed(2)+' times for one turn out.';
var to=PX[n];if(!quiet){kt=[];if(kp[0]!==to[0]||n===0)kt.push([kp[0],100],[to[0],100]);kt.push(to)}else kt=[to];if(still){kp=to.slice();kt=[];put();col=colT.slice();wOut=0;aIn=.3;draw()}else wake()}
var raf=0;function wake(){if(!raf&&vis){last=0;raf=requestAnimationFrame(tick)}}
function tick(ts){raf=0;var dt=Math.min(.05,last?(ts-last)/1000:.016);last=ts;var wi=2.1;aIn+=wi*dt;var tw=g?wi/R[g]:0;wOut+=(tw-wOut)*Math.min(1,dt*6);aOut+=wOut*dt;col=col.map(function(v,i){return v+(colT[i]-v)*Math.min(1,dt*9)});
if(!drag&&kt.length){var t=kt[0],dx=t[0]-kp[0],dy=t[1]-kp[1],D=Math.sqrt(dx*dx+dy*dy),st=900*dt;if(D<=st){kp=t.slice();kt.shift()}else{kp[0]+=dx/D*st;kp[1]+=dy/D*st}put()}
draw();if(vis)raf=requestAnimationFrame(tick)}
var drag=false,moved=false;bt.forEach(function(b){b.addEventListener('click',function(){if(!moved)set(+b.dataset.g)})});document.querySelector('[data-n]').addEventListener('click',function(){set(0)});
gate.addEventListener('pointerdown',function(e){moved=false;var p=pt(e);if(Math.hypot(p[0]-kp[0],p[1]-kp[1])<40){drag=true}});
function pt(e){var r=gate.getBoundingClientRect();return[(e.clientX-r.left)/r.width*280,(e.clientY-r.top)/r.height*200]}
window.addEventListener('pointermove',function(e){if(!drag)return;var p=pt(e);if(!moved&&Math.hypot(p[0]-kp[0],p[1]-kp[1])<8)return;moved=true;var lane=[60,140,220].reduce(function(a,b){return Math.abs(b-kp[0])<Math.abs(a-kp[0])?b:a});
if(Math.abs(kp[1]-100)>10){kp[0]=lane;kp[1]=Math.max(44,Math.min(156,p[1]))}else{var x=Math.max(60,Math.min(220,p[0]));if(Math.abs(p[1]-100)>18&&Math.abs(x-lane)<26){kp[0]=lane;kp[1]=Math.max(44,Math.min(156,p[1]))}else{kp[0]=x;kp[1]=100}}put()});
window.addEventListener('pointerup',function(){if(!drag)return;drag=false;if(moved){var b=0,bd=1e9;PX.forEach(function(q,i){var D=Math.hypot(q[0]-kp[0],q[1]-kp[1]);if(D<bd){bd=D;b=i}});set(b,true);setTimeout(function(){moved=false},50)}});
if('IntersectionObserver' in window&&!still)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)wake()}).observe(cv);
kp=PX[2].slice();put();set(2);draw()})();